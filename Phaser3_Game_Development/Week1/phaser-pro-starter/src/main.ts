import Phaser from "phaser";
import { paint } from "./art";
import { Game } from "./Game";
import { Menu, UI } from "./UI";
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
    const bar = this.add.rectangle(400, 338, 0, 8, 0x58ffe0).setOrigin(0);
    this.time.delayedCall(30, () => {
      paint(this);
      bar.width = 300;
      const stars = this.textures.createCanvas("stars", 512, 512)!;
      stars.context.fillStyle = "#92bddd";
      for (let i = 0; i < 90; i++)
        stars.context.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
      stars.refresh();
      bar.width = 400;
      this.time.delayedCall(90, () => this.scene.start("Menu"));
    });
  }
}
const game = new Phaser.Game({
  type: Phaser.AUTO,
  pixelArt: true,
  backgroundColor: "#060b22",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1200,
    height: 676,
  },
  physics: { default: "arcade" },
  scene: [Boot, Preload, Menu, Game, UI],
});

if (import.meta.env.DEV) Object.assign(window, { astro: game });
