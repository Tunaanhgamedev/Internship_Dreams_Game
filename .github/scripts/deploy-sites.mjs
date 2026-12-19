import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const repoRoot = process.cwd();
const outRoot = path.join(repoRoot, "_site");
const configPath = path.join(repoRoot, "sites.json");
const skipInstall = process.argv.includes("--skip-install");

const rawPrefix = process.env.BASE_PREFIX ?? "/Internship_Dreams_Game";
const basePrefix = normalizePrefix(rawPrefix);
const repoUrl = (
  process.env.REPO_URL ??
  "https://github.com/Tunaanhgamedev/Internship_Dreams_Game"
).replace(/\/+$/, "");
const branchName = process.env.BRANCH_NAME ?? "main";

const IGNORED_STATIC_DIRS = new Set([
  "node_modules",
  ".git",
  ".agent",
  ".github",
  ".vscode",
]);

function normalizePrefix(prefix) {
  const trimmed = prefix.trim().replace(/^\/+|\/+$/g, "");
  if (!trimmed || /\.github\.io$/i.test(trimmed)) {
    return "";
  }
  return `/${trimmed}`;
}

function normalizeSitePath(rawPath) {
  const cleaned = rawPath
    .trim()
    .replace(/\\/g, "/")
    .replace(/^\.\//, "")
    .replace(/^\/+|\/+$/g, "");
  if (!cleaned || cleaned.split("/").some((seg) => seg === "" || seg === "..")) {
    throw new Error(`Invalid site path: "${rawPath}"`);
  }
  return cleaned;
}

function encodeUrlPath(sitePath) {
  return sitePath.split("/").map(encodeURIComponent).join("/");
}

function runCommand(command, args, cwd) {
  const isWin = process.platform === "win32";
  const result = isWin
    ? spawnSync(
        "cmd.exe",
        [
          "/d",
          "/s",
          "/c",
          [command, ...args]
            .map((part) => (/[\s"&|<>^]/.test(part) ? `"${part}"` : part))
            .join(" "),
        ],
        { cwd, stdio: "inherit", shell: false },
      )
    : spawnSync(command, args, { cwd, stdio: "inherit" });

  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(
      `Command "${command} ${args.join(" ")}" failed in "${cwd}" (exit ${result.status})`,
    );
  }
}

function extractHtmlTitle(htmlPath) {
  if (!fs.existsSync(htmlPath)) {
    return null;
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  return match ? match[1].trim() : null;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveBuildOutput(srcDir, explicitOutput) {
  if (explicitOutput) {
    const target = path.join(srcDir, explicitOutput);
    if (!fs.existsSync(target)) {
      throw new Error(`Configured output directory not found: ${target}`);
    }
    return target;
  }

  for (const candidate of ["dist", "build", "out"]) {
    const target = path.join(srcDir, candidate);
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      return target;
    }
  }

  throw new Error(
    `Could not locate build output folder (checked dist, build, out) in ${srcDir}`,
  );
}

function buildOrCopySite(entry) {
  const normalized =
    typeof entry === "string" ? { path: entry } : { ...entry };
  const sitePath = normalizeSitePath(normalized.path);
  const srcDir = path.join(repoRoot, sitePath);
  const targetDir = path.join(outRoot, sitePath);

  if (!fs.existsSync(srcDir) || !fs.statSync(srcDir).isDirectory()) {
    throw new Error(`Site directory does not exist: ${sitePath}`);
  }

  const pkgPath = path.join(srcDir, "package.json");
  const encodedPath = encodeUrlPath(sitePath);
  const siteBase = `${basePrefix}/${encodedPath}/`;

  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    const buildScript = pkg.scripts?.build;

    if (buildScript) {
      console.log(`\n==> Building Node/Vite site: ${sitePath} (base: ${siteBase})`);

      if (!skipInstall) {
        const hasLock = fs.existsSync(path.join(srcDir, "package-lock.json"));
        runCommand("npm", [hasLock ? "ci" : "install"], srcDir);
      }

      const usesVite =
        Boolean(pkg.dependencies?.vite || pkg.devDependencies?.vite) ||
        /\bvite\s+build\b/.test(buildScript);
      const viteIsLast = /(?:^|&&|;)\s*vite\s+build(?:\s+[^&;|]*)?$/.test(
        buildScript.trim(),
      );

      if (normalized.base !== false && usesVite && viteIsLast) {
        runCommand("npm", ["run", "build", "--", `--base=${siteBase}`], srcDir);
      } else {
        runCommand("npm", ["run", "build"], srcDir);
      }

      const buildOutDir = resolveBuildOutput(srcDir, normalized.output);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.cpSync(buildOutDir, targetDir, { recursive: true });
    } else {
      copyStaticSite(srcDir, targetDir, normalized.output);
    }
  } else {
    copyStaticSite(srcDir, targetDir, normalized.output);
  }

  const deployedIndex = path.join(targetDir, "index.html");
  const fallbackTitle =
    extractHtmlTitle(deployedIndex) ?? path.posix.basename(sitePath);

  return {
    path: sitePath,
    title: normalized.title ?? fallbackTitle,
    description: normalized.description ?? "",
  };
}

function copyStaticSite(srcDir, targetDir, explicitOutput) {
  const staticRoot = explicitOutput ? path.join(srcDir, explicitOutput) : srcDir;
  const indexFile = path.join(staticRoot, "index.html");

  if (!fs.existsSync(indexFile)) {
    throw new Error(
      `No build script and no index.html found in ${path.relative(repoRoot, staticRoot)}`,
    );
  }

  console.log(`\n==> Copying static site: ${path.relative(repoRoot, staticRoot)}`);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.cpSync(staticRoot, targetDir, {
    recursive: true,
    filter: (source) => {
      const name = path.basename(source);
      return !IGNORED_STATIC_DIRS.has(name);
    },
  });
}

function renderPortalHtml(deployedSites) {
  const repoTitle = basePrefix
    ? basePrefix.slice(1).replace(/[_-]+/g, " ")
    : "Web Projects";

  const cardsHtml = deployedSites
    .map((site) => {
      const encodedPath = encodeUrlPath(site.path);
      const href = `./${encodedPath}/`;
      const sourceUrl = `${repoUrl}/tree/${encodeURIComponent(branchName)}/${encodedPath}`;
      const desc = site.description
        ? `<p class="desc">${escapeHtml(site.description)}</p>`
        : "";

      return `      <article class="card">
        <div class="card-body">
          <div class="path">${escapeHtml(site.path)}</div>
          <h2>${escapeHtml(site.title)}</h2>
          ${desc}
        </div>
        <div class="actions">
          <a class="btn primary" href="${href}">Mở Web / Chơi ngay →</a>
          <a class="btn secondary" href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener">GitHub</a>
        </div>
      </article>`;
    })
    .join("\n");

  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(repoTitle)} · Web Hub</title>
    <style>
      :root {
        color-scheme: dark;
        --bg: #070b18;
        --panel: #10182d;
        --border: #243256;
        --text: #eef3ff;
        --muted: #9ab0d9;
        --accent: #58ffe0;
        --accent-ink: #04131f;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
        background: radial-gradient(circle at top, #132046 0%, var(--bg) 55%);
        color: var(--text);
        padding: 40px 20px 64px;
      }
      .wrap {
        max-width: 980px;
        margin: 0 auto;
      }
      header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: flex-end;
        gap: 16px;
        margin-bottom: 28px;
        padding-bottom: 20px;
        border-bottom: 1px solid var(--border);
      }
      h1 {
        margin: 0 0 6px;
        font-size: clamp(1.5rem, 3vw, 2.2rem);
        letter-spacing: -0.02em;
      }
      .subtitle {
        margin: 0;
        color: var(--muted);
        font-size: 0.95rem;
      }
      .badge {
        display: inline-block;
        padding: 6px 12px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: rgba(16, 24, 45, 0.8);
        color: var(--accent);
        font-size: 0.85rem;
        font-weight: 600;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
        gap: 18px;
      }
      .card {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 18px;
        padding: 20px;
        border-radius: 14px;
        border: 1px solid var(--border);
        background: rgba(16, 24, 45, 0.86);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
      }
      .path {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 0.76rem;
        color: var(--accent);
        word-break: break-word;
        margin-bottom: 8px;
      }
      h2 {
        margin: 0 0 8px;
        font-size: 1.2rem;
      }
      .desc {
        margin: 0;
        color: var(--muted);
        font-size: 0.92rem;
        line-height: 1.45;
      }
      .actions {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 9px 14px;
        border-radius: 9px;
        font-size: 0.88rem;
        font-weight: 600;
        text-decoration: none;
        transition: transform 0.12s ease, opacity 0.12s ease;
      }
      .btn:hover { transform: translateY(-1px); }
      .btn.primary {
        background: var(--accent);
        color: var(--accent-ink);
      }
      .btn.secondary {
        border: 1px solid var(--border);
        color: var(--text);
        background: rgba(255, 255, 255, 0.04);
      }
    </style>
  </head>
  <body>
    <div class="wrap">
      <header>
        <div>
          <h1>${escapeHtml(repoTitle)}</h1>
          <p class="subtitle">Danh sách các web / game được deploy chung từ repository GitHub.</p>
        </div>
        <span class="badge">${deployedSites.length} project${deployedSites.length === 1 ? "" : "s"}</span>
      </header>
      <main class="grid">
${cardsHtml}
      </main>
    </div>
  </body>
</html>
`;
}

function main() {
  if (!fs.existsSync(configPath)) {
    throw new Error(`Missing sites.json at ${configPath}`);
  }

  const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  if (!Array.isArray(config.sites) || config.sites.length === 0) {
    throw new Error("sites.json must contain a non-empty 'sites' array.");
  }

  fs.rmSync(outRoot, { recursive: true, force: true });
  fs.mkdirSync(outRoot, { recursive: true });

  const seenPaths = new Set();
  const deployedSites = config.sites.map((entry) => {
    const rawPath = typeof entry === "string" ? entry : entry?.path;
    const normalizedPath = normalizeSitePath(String(rawPath ?? ""));
    if (seenPaths.has(normalizedPath)) {
      throw new Error(`Duplicate site path in sites.json: ${normalizedPath}`);
    }
    seenPaths.add(normalizedPath);
    return buildOrCopySite(entry);
  });

  // Prevent GitHub Pages Jekyll processing so files/folders starting with '_' stay intact.
  fs.writeFileSync(path.join(outRoot, ".nojekyll"), "");

  const customRootIndex = path.join(repoRoot, "index.html");
  if (fs.existsSync(customRootIndex)) {
    fs.copyFileSync(customRootIndex, path.join(outRoot, "index.html"));
  } else {
    fs.writeFileSync(
      path.join(outRoot, "index.html"),
      renderPortalHtml(deployedSites),
    );
  }

  console.log(`\nDone! Assembled ${deployedSites.length} site(s) into ${outRoot}`);
}

main();
