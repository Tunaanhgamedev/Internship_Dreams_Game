import Phaser from "phaser";
import { paint } from "./art";
import { Game } from "./Game";
import { Menu, UI } from "./UI";
import { WIDTH, HEIGHT, renderScale, setupCamera } from "./viewport";
class Boot extends Phaser.Scene {
  constructor() {
    super("Boot");
  }
  create() {
    this.scene.start("Preload");
  }
}
class Preload extends Phaser.Scene {
  constructor() {
    super("Preload");
  }
  create() {
    setupCamera(this);
    const bar = this.add.rectangle(400, 338, 0, 8, 0x58ffe0).setOrigin(0);
    this.time.delayedCall(30, () => {
      paint(this);
      bar.width = 300;
      const stars = this.textures.createCanvas("stars", 512, 512)!;
      stars.context.fillStyle = "#92bddd";
      for (let i = 0; i < 90; i++)
        stars.context.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
      stars.refresh();
      for (const key of ["atlas", "sky", "stars"])
        this.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
      bar.width = 400;
      this.time.delayedCall(90, () => this.scene.start("Menu"));
    });
  }
}
const initialScale = renderScale();
const game = new Phaser.Game({
  type: Phaser.AUTO,
  backgroundColor: "#060b22",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: WIDTH * initialScale,
    height: HEIGHT * initialScale,
  },
  physics: { default: "arcade" },
  scene: [Boot, Preload, Menu, Game, UI],
});

function resizeCanvas() {
  const scale = renderScale();
  if (game.scale.width !== WIDTH * scale) {
    game.scale.getParentBounds();
    game.scale.setGameSize(WIDTH * scale, HEIGHT * scale);
  }
}
window.addEventListener("resize", resizeCanvas);
game.events.once("destroy", () =>
  window.removeEventListener("resize", resizeCanvas),
);

if (import.meta.env.DEV) Object.assign(window, { astro: game });
