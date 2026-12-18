import Phaser from "phaser";

// Draw on a low-resolution grid so the sky and ship share the same pixel scale.
export function paint(scene: Phaser.Scene) {
  let seed = 312;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sky = scene.textures.createCanvas("sky", 600, 338)!;
  const c = sky.context;
  c.fillStyle = "#060b22";
  c.fillRect(0, 0, 600, 338);
  for (let i = 0; i < 90; i++) {
    const x = rand() * 650,
      y = 310 - x * 0.42 + rand() * 105 - 52;
    const g = c.createRadialGradient(x, y, 0, x, y, 90);
    g.addColorStop(0, i % 2 ? "#503ba022" : "#1465aa26");
    g.addColorStop(1, "#12135700");
    c.fillStyle = g;
    c.fillRect(x - 90, y - 90, 180, 180);
  }
  for (let i = 0; i < 1100; i++) {
    const x = (rand() * 600) | 0,
      y = (rand() * 338) | 0;
    c.fillStyle = ["#354465", "#55729e", "#a5dff9", "#7463af"][i % 4];
    c.fillRect(x, y, 1, 1);
    if (i % 38 === 0) {
      c.fillStyle = "#bafaff";
      c.fillRect(x - 2, y, 5, 1);
      c.fillRect(x, y - 2, 1, 5);
    }
  }
  c.save();
  c.translate(461, 151);
  c.rotate(-0.34);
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
  rings(Math.PI);
  const colors = [
    "#101838",
    "#162653",
    "#1c4174",
    "#226398",
    "#258ba9",
    "#38babc",
    "#76edd8",
    "#caffee",
  ];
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
  rings(0);
  c.restore();
  sky.refresh();
  const atlas = scene.textures.createCanvas("atlas", 256, 64)!;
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
  atlas.refresh();
}
