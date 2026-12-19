import { defineConfig } from "vite";

export default defineConfig({
  // Relative base works locally; CI overrides --base to match each site's GitHub Pages subpath.
  base: "./",
});
