import Phaser from "phaser";

// Draw on a low-resolution grid so the sky and ship share the same pixel scale.
export function paint(scene: Phaser.Scene) {
  let seed = 312;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // One seamless 3 x 3 panorama: only repeat after three different sectors.
  const width = 2048;
  const height = 1024;
  const sky = scene.textures.createCanvas("sky", width, height)!;
  const c = sky.context;
  c.fillStyle = "#060b22";
  c.fillRect(0, 0, width, height);
  function glow(x: number, y: number, radius: number, color: string) {
    const g = c.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
  // Wrap clouds at both edges so the bands cross sector boundaries naturally.
  const clouds = ["#446bd027", "#ba477e24", "#288f9a25", "#694cc32a"];
  for (let i = 0; i < 520; i++) {
    const x = rand() * width;
    const y = Phaser.Math.Wrap(
      310 - x * 0.5 + (i % 2) * 512 + rand() * 150 - 75,
      0,
      height,
    );
    const color = clouds[(Math.floor(x / 512) + (i % 2)) % clouds.length];
    const wrapX = x < 90 ? width : x > width - 90 ? -width : 0;
    const wrapY = y < 90 ? height : y > height - 90 ? -height : 0;
    glow(x, y, 90, color);
    if (wrapX) glow(x + wrapX, y, 90, color);
    if (wrapY) glow(x, y + wrapY, 90, color);
    if (wrapX && wrapY) glow(x + wrapX, y + wrapY, 90, color);
  }
  for (let i = 0; i < 11000; i++) {
    const x = (rand() * width) | 0,
      y = (rand() * height) | 0;
    c.fillStyle = ["#354465", "#55729e", "#a5dff9", "#7463af"][i % 4];
    c.fillRect(x, y, 1, 1);
    if (i % 38 === 0) {
      c.fillStyle = "#bafaff";
      c.fillRect(x - 2, y, 5, 1);
      c.fillRect(x, y - 2, 1, 5);
    }
  }
  function planet(
    x: number,
    y: number,
    radius: number,
    hue: number,
    tilt: number,
    ringed = false,
  ) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    c.scale(radius / 94, radius / 94);
    drawPlanet(c, rand, ringed, hue);
    c.restore();
  }
  // Top row: home planet, binary system, asteroid belt.
  planet(461, 151, 94, 0, -0.34, true);
  planet(920, 212, 74, 195, 0.3);
  planet(1030, 144, 27, 155, -0.6);
  for (let i = 0; i < 82; i++) {
    const x = 1430 + rand() * 540;
    const y = 260 - (x - 1430) * 0.33 + rand() * 90 - 45;
    const r = 2 + rand() ** 4 * 13;
    c.fillStyle = "#636184";
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#242442";
    c.beginPath();
    c.arc(x + r * 0.25, y + r * 0.25, r * 0.88, 0, Math.PI * 2);
    c.fill();
  }
  // Middle row: ice moons, accretion disk, violet gas giant.
  planet(172, 464, 47, 32, -0.9);
  planet(314, 536, 23, 45, 0.15);
  planet(379, 580, 12, 12, 0);
  glow(1100, 510, 165, "#ff8652");
  c.save();
  c.translate(1100, 510);
  c.rotate(-0.25);
  c.fillStyle = "#010319";
  c.beginPath();
  c.arc(0, 0, 55, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "#ffe5b4";
  c.lineWidth = 3;
  c.stroke();
  for (let i = 0; i < 25; i++) {
    c.beginPath();
    c.ellipse(0, 0, 75 + i * 4, 12 + i, 0, 0, Math.PI * 2);
    c.strokeStyle = i % 3 ? "#ff955b77" : "#ffdfadbb";
    c.lineWidth = 1 + rand() * 2;
    c.stroke();
  }
  c.restore();
  planet(1760, 525, 106, 87, 0.6, true);
  // Bottom row: red dwarf, jade planet, distant paired moons.
  glow(320, 847, 158, "#ff5533");
  glow(320, 847, 86, "#ffb348");
  c.fillStyle = "#fff1bd";
  c.beginPath();
  c.arc(320, 847, 34, 0, Math.PI * 2);
  c.fill();
  planet(855, 883, 108, -48, -0.55);
  planet(1590, 812, 48, 138, -0.64, true);
  planet(1800, 910, 36, 215, 0.5);
  sky.refresh();
  sky.add("menu", 0, 0, 0, 600, 338);
  paintAtlas(scene);
}

function drawPlanet(
  c: CanvasRenderingContext2D,
  rand: () => number,
  ringed: boolean,
  hue: number,
) {
  function rings(start: number) {
    for (const [r, w, color] of [
      [151, 1, "#53bbca"],
      [142, 8, "#35739b"],
      [134, 3, "#94fcef"],
      [127, 2, "#286390"],
      [117, 1, "#77bcdc"],
    ] as const) {
      c.beginPath();
      c.ellipse(0, 0, r, r * 0.22, 0, start, start + Math.PI);
      c.strokeStyle = color;
      c.lineWidth = w;
      c.stroke();
    }
  }
  if (ringed) rings(Math.PI);
  const colors = [14, 21, 28, 36, 41, 48, 70, 90].map(
    (light, i) => `hsl(${226 + hue - i * 9}, ${55 + i * 4}%, ${light}%)`,
  );
  for (let y = -94; y <= 94; y++) {
    const edge = Math.sqrt(94 ** 2 - y * y);
    const stripe =
      Math.sin(y * 0.17) + Math.sin(y * 0.42) * 0.5 + rand() * 0.55;
    for (let x = -edge; x <= edge; x++) {
      const z = Math.sqrt(Math.max(0, 94 ** 2 - x * x - y * y));
      const light = (-x * 0.8 - y * 0.65 + z * 0.24) / 94;
      c.fillStyle =
        colors[
          z < 14 && light > 0.1
            ? 7
            : Phaser.Math.Clamp(
                Math.floor(light * 4 + 1.65 + stripe * 0.8),
                0,
                6,
              )
        ];
      c.fillRect(x, y, 1.5, 1.5);
    }
  }
  if (ringed) rings(0);
}

function paintAtlas(scene: Phaser.Scene) {
  const atlas = scene.textures.createCanvas("atlas", 512, 64)!;
  const a = atlas.context;
  const palette: Record<string, string> = {
    w: "#f5fcff",
    b: "#718ec4",
    n: "#202857",
    t: "#30fada",
    d: "#1688ae",
    o: "#ff853d",
    y: "#ffdc66",
    r: "#ff4766",
    p: "#922963",
    v: "#ab83ff",
  };
  function sprite(name: string, x: number, rows: string[]) {
    rows.forEach((row, j) =>
      [...row].forEach((key, i) => {
        if (palette[key]) {
          a.fillStyle = palette[key];
          a.fillRect(x + i * 2, j * 2, 2, 2);
        }
      }),
    );
    atlas.add(name, 0, x, 0, rows[0].length * 2, rows.length * 2);
  }
  sprite("ship", 0, [
    "..........w..........",
    ".........www.........",
    ".........www.........",
    "........bwwwb........",
    "........wwwww........",
    "....o...wwwww...o....",
    "....w..bwnnnwb..w....",
    "....w..wntttnw..w....",
    "...bw.bwntwdnwb.wb...",
    "...wwwwbnttdnbwwww...",
    "..bwwwwbnndnnbwwwwb..",
    "..wwobwwwbbbwwwboww..",
    ".wwwooowwwwwww ooowww.".replaceAll(" ", ""),
    ".wwbbbnwwowwwbnbbbww.",
    "wbbnnnbboooobbnnnnbbw",
    "bn..ddnnbbbbnndd...nb",
    "....tt..dtttd..tt....",
    "....tw..twwwt..wt....",
    "....d...ttwtt...d....",
    ".........ttt.........",
    "..........t..........",
  ]);
  sprite("bug", 48, [
    "r.........r",
    "pr..rrr..rp",
    "prrrrrrrrrp",
    ".rwwrrrwwr.",
    "..pnnynnp..",
    ".rpnnonnpr.",
    "r..prrrp..r",
    "....p.p....",
  ]);
  sprite("boss", 80, [
    "v.....o.....v",
    "vv...oyo...vv",
    "pvvrrooorrvvp",
    "ppvrrrrrrrvpp",
    ".ppnnnnnnnpp.",
    "..rnnywynrr..",
    ".rrnnoyonnrr.",
    "rvvrrnnnrrvvr",
    "v..ppvvvpp..v",
    "...v.....v...",
  ]);
  sprite("shot", 112, ["twt", "www", "twt", "dtd"]);
  sprite("spark", 124, ["ww", "ww"]);
  sprite("hazard", 132, [".rrr.", "royor", "rywyr", "royor", ".rrr."]);
  sprite("dasher", 146, [
    "o....y....o",
    ".oo.oyo.oo.",
    ".poorwroop.",
    "..poryrop..",
    "...poyop...",
    "....oro....",
    ".....o.....",
    ".....y.....",
  ]);
  sprite("splitter", 172, [
    "..vv...vv..",
    ".vwwv.vwwv.",
    "vvpvvvvvpvv",
    "vpwnvpvnwpv",
    ".vpnnnnnpv.",
    ".vppvvvppv.",
    "..vv...vv..",
    "...p...p...",
  ]);
  sprite("shooter", 198, [
    "...bwwwb...",
    ".bvvnnnvvb.",
    "bvnnooonnvb",
    "vnnowwwonnv",
    "bvnnooonnvb",
    ".bbnnvnnbb.",
    "..b.vvv.b..",
    "....ror....",
  ]);
  sprite("tank", 224, [
    ".bbwwwwwbb.",
    "bwbbbnbbbwb",
    "bnnyyyyynnb",
    "bnnrorornnb",
    "bppnnnnnppb",
    "bbbooooobbb",
    ".bbnnnnnbb.",
    ".oo.....oo.",
  ]);
  sprite("shard", 250, [
    ".....v.....",
    "....vwv....",
    "...vwpwv...",
    "..vpnynpv..",
    "...vpnpv...",
    "....pvp....",
    ".....p.....",
    "...........",
  ]);
  sprite("crusher", 276, [
    "..bb..ooo..bb..",
    ".bwwbooyoobwwb.",
    "bwbbbnnbnnbbbwb",
    "bbboobbbbboobbb",
    "bnonnnrrrnnnonb",
    "bboonrowornoobb",
    "bbbonnrrrnnobbb",
    ".bbboonnnoobbb.",
    ".obbbooyoobbbo.",
    "..ob..oyo..bo..",
    "...o...y...o...",
  ]);
  sprite("reaper", 314, [
    "t......w......t",
    "wt....twt....tw",
    "dwt..tdwdt..twd",
    ".dwttdvvvdttwd.",
    ".tdwdvnnnvdwdt.",
    "..tdvnwtwnvdt..",
    ".ddtbnntnnbtdd.",
    ".d..tbdndbt..d.",
    "t....dtwtd....t",
    "......dtd......",
    ".......t.......",
  ]);
  sprite("titan", 352, [
    ".o...rr.rr...o.",
    ".ro.rrryrrr.or.",
    ".proopprppoorp.",
    "rprrprrrrrprrpr",
    "rrrnnonnnonnrrr",
    "rppnnyoyoynnppr",
    "prrpnnrrrnnprrp",
    ".prrronynorrrp.",
    "..pprprrrprpp..",
    "..r..pryrp..r..",
    "......oro......",
  ]);
  sprite("emperor", 390, [
    "v.......y.......v",
    "pv..v..oyo..v..vp",
    ".vv.pvoyyyovp.vv.",
    ".vpvvppvvvppvvpv.",
    "v.pvnvvnnnvvnvp.v",
    "vvvnnpvwwwvpnnvvv",
    ".pvnnvwynywvnnvp.",
    "..pvnpvwwwvpnvp..",
    ".vppvvpnnnpvvppv.",
    "vp..pvvoyovvp..pv",
    "v....p.vyv.p....v",
    ".......pvp.......",
    "........v........",
  ]);
  atlas.refresh();
}
