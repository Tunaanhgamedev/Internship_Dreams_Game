import Phaser from "phaser";
import type { Game } from "./Game";
import { recipes, upgrades } from "./EvolutionSystem";
import { freshRun, loadCheckpoint, type Checkpoint } from "./SaveManager";
import { CAMPAIGN_LENGTH, STAGE_TIME } from "./StageManager";
import { setupCamera } from "./viewport";
import { best, tone, muted, toggle, listen, type Mode } from "./systems";
const mint = "#58ffe0",
  white = "#f4f8ff",
  gold = "#ffdb62";
function label(
  s: Phaser.Scene,
  x: number,
  y: number,
  str: string,
  size = 22,
  color = white,
) {
  return s.add
    .text(x, y, str, {
      fontFamily: "Arial",
      fontSize: size + "px",
      fontStyle: "bold",
      resolution: 2,
      color,
    })
    .setOrigin(0, 0.5);
}
function button(
  s: Phaser.Scene,
  x: number,
  y: number,
  str: string,
  action: () => void,
  w = 280,
) {
  const shadow = s.add.rectangle(0, 6, w, 62, 0xb9792d);
  const box = s.add
    .rectangle(0, 0, w, 62, 0xffda60)
    .setInteractive({ useHandCursor: true });
  box
    .on("pointerover", () => box.setFillStyle(0xffed9b))
    .on("pointerout", () => box.setFillStyle(0xffda60))
    .on("pointerdown", action);
  return s.add.container(x, y, [
    shadow,
    box,
    label(s, 0, 0, str, 23, "#101832").setOrigin(0.5),
  ]);
}
function sound(s: Phaser.Scene, x: number) {
  const msg = () => (muted ? "SOUND: OFF" : "SOUND: ON");
  const btn = label(s, x, 46, msg(), 16, mint)
    .setOrigin(1, 0.5)
    .setPadding(12)
    .setInteractive({ useHandCursor: true });
  btn.on("pointerdown", () => {
    toggle();
    btn.setText(msg());
  });
}
export class Menu extends Phaser.Scene {
  constructor() {
    super("Menu");
  }
  create() {
    setupCamera(this);
    this.add.image(600, 338, "sky", "menu").setScale(2);
    const shade = this.add.graphics();
    for (let i = 0; i < 76; i++)
      shade
        .fillStyle(0x05091f, 0.78 * (1 - i / 76))
        .fillRect(i * 10, 0, 10, 676);
    const ship = this.add
      .image(800, 356, "atlas", "ship")
      .setScale(5)
      .setAngle(38);
    this.tweens.add({
      targets: ship,
      y: 337,
      yoyo: true,
      repeat: -1,
      duration: 1900,
      ease: "Sine.inOut",
    });
    this.add.image(83, 46, "atlas", "ship").setScale(0.8);
    label(this, 116, 46, "BEST   " + String(best()).padStart(6, "0"), 17);
    sound(this, 1150);
    label(this, 78, 151, "S P A C E    /    S U R V I V A L", 17, mint);
    for (const [word, y, size, color] of [
      ["ASTRO", 230, 118, white],
      ["SURVIVORS", 329, 91, mint],
    ] as const) {
      label(this, 65, y, word, size, color)
        .setFontStyle("bold italic")
        .setShadow(0, 7, "#263878", 0, true, true)
        .setLetterSpacing(-4);
    }
    label(this, 78, 410, "Survive 3 minutes, then destroy the mothership.", 23);
    const keyboard = this.input.keyboard!;
    const launch = (checkpoint: Checkpoint) => {
      keyboard.off("keydown-ENTER", start);
      tone(880, 0.22);
      this.scene.start("Game", { checkpoint });
    };
    const start = () => {
      const save = loadCheckpoint();
      if (!save) return launch(freshRun());
      const tag = save.stage > CAMPAIGN_LENGTH ? "ENDLESS" : "STAGE";
      const panel = this.add.container(0, 0, [
        this.add
          .rectangle(600, 338, 1200, 676, 0x04081b, 0.91)
          .setInteractive(),
        label(this, 600, 192, "RESUME FLIGHT", 55, mint).setOrigin(0.5),
        label(
          this,
          600,
          269,
          tag + "  " + save.stage + "     /     SCORE  " + save.score,
          24,
        ).setOrigin(0.5),
        button(this, 430, 365, "CONTINUE", () => launch(save)),
        button(this, 770, 365, "NEW GAME", () => launch(freshRun())),
        label(
          this,
          600,
          447,
          "A new game replaces your saved flight.",
          18,
          "#b5c8e7",
        ).setOrigin(0.5),
      ]);
      const resume = () => launch(save);
      const back = () => {
        panel.destroy();
        keyboard.off("keydown-ESC", back);
        keyboard.off("keydown-ENTER", resume);
        keyboard.once("keydown-ENTER", start);
      };
      panel.add(
        label(this, 600, 520, "BACK", 20)
          .setOrigin(0.5)
          .setPadding(15)
          .setInteractive({ useHandCursor: true })
          .on("pointerdown", back),
      );
      keyboard.off("keydown-ENTER", start);
      keyboard.once("keydown-ENTER", resume);
      keyboard.once("keydown-ESC", back);
    };
    button(this, 219, 496, "▶    START", start);
    keyboard.once("keydown-ENTER", start);
    label(
      this,
      76,
      621,
      this.sys.game.device.input.touch
        ? "Drag to move     /     Auto-aim and auto-fire"
        : "WASD  /  ↑ ← ↓ →    Move       •       Auto-aim and auto-fire       •       ESC    Pause",
      18,
      "#b5c8e7",
    );
  }
}
export class UI extends Phaser.Scene {
  constructor() {
    super("UI");
  }
  create() {
    const camera = setupCamera(this);
    const g = this.scene.get("Game") as Game;
    this.add.rectangle(600, 44, 1200, 88, 0x05091f, 0.86);
    const hp = label(this, 32, 31, "♥  " + g.hp, 26, "#ff7889");
    const score = label(this, 163, 31, "SCORE  " + g.score);
    const levelText = (n: number) =>
      "LEVEL  " +
      n +
      "     •     " +
      (g.stage.endless ? "ENDLESS  " : "STAGE  ") +
      g.stage.number;
    const level = label(this, 32, 65, levelText(g.build.level), 16, mint);
    const clock = label(this, 600, 33, "03:00", 32, gold).setOrigin(0.5);
    const bossName = g.stage.sector.boss.toUpperCase();
    const hint = label(this, 600, 67, bossName + " ARRIVES IN", 14).setOrigin(
      0.5,
    );
    listen(this, "score", (n) => score.setText("SCORE  " + n));
    listen(this, "hp", (n) => hp.setText("♥  " + n));
    listen(this, "level", (n) => level.setText(levelText(n)));
    listen(this, "clock", (n) => {
      const left = STAGE_TIME / 1000 - n;
      if (left > 0)
        clock.setText(
          "0" +
            Math.floor(left / 60) +
            ":" +
            String(left % 60).padStart(2, "0"),
        );
    });
    listen(this, "boss", ({ hp, max, enraged }) => {
      clock.setText(hp + " / " + max);
      hint.setText(bossName + (enraged ? "   •   ENRAGED" : ""));
      hint.setColor(enraged ? "#ff7889" : white);
    });
    const notice = label(this, 600, 142, "", 24, mint)
      .setOrigin(0.5)
      .setShadow(0, 2, "#04081b", 4, true, true);
    const announce = (text: string, color: string) => {
      this.tweens.killTweensOf(notice);
      notice.setText(text).setColor(color).setAlpha(1);
      this.tweens.add({
        targets: notice,
        alpha: 0,
        delay: 1700,
        duration: 550,
      });
    };
    listen(this, "stage", ({ number, name, wave }) =>
      announce(
        wave === 1
          ? "STAGE " + number + "   /   " + name.toUpperCase()
          : "WAVE " + wave + "   /   3",
        mint,
      ),
    );
    listen(this, "evolution", (names) =>
      announce("EVOLVED   •   " + names.join("   +   "), gold),
    );
    g.announceStage();
    sound(this, 1080);
    const pause = () => {
      if (g.mode === "play") g.change("pause");
      else if (g.mode === "pause") g.change("play");
    };
    label(this, 1110, 43, "Ⅱ", 31)
      .setPadding(12)
      .setInteractive({ useHandCursor: true })
      .on("pointerdown", pause);
    const key = this.input.keyboard!;
    key.on("keydown-ESC", pause);
    this.events.once("shutdown", () => key.off("keydown-ESC", pause));
    const base = this.add.circle(0, 0, 65, 0x62ffe8, 0.16).setVisible(false);
    const knob = this.add.circle(0, 0, 25, 0x62ffe8, 0.7).setVisible(false);
    let pointer = -1;
    const reset = () => {
      pointer = -1;
      g.stickX = g.stickY = 0;
      base.setVisible(false);
      knob.setVisible(false);
    };
    this.input.on(
      "pointerdown",
      (p: Phaser.Input.Pointer, objects: Phaser.GameObjects.GameObject[]) => {
        const { x, y } = camera.getWorldPoint(p.x, p.y);
        if (g.mode !== "play" || y < 90 || objects.length) return;
        pointer = p.id;
        base.setPosition(x, y).setVisible(true);
        knob.setPosition(x, y).setVisible(true);
      },
    );
    this.input.on("pointermove", (p: Phaser.Input.Pointer) => {
      if (p.id !== pointer || !p.isDown) return;
      const { x, y } = camera.getWorldPoint(p.x, p.y);
      const dx = x - base.x,
        dy = y - base.y,
        d = Math.max(55, Math.hypot(dx, dy));
      g.stickX = dx / d;
      g.stickY = dy / d;
      knob.setPosition(base.x + 55 * g.stickX, base.y + 55 * g.stickY);
    });
    this.input.on("pointerup", reset).on("pointerupoutside", reset);
    const overlay = this.add.container();
    listen(this, "mode", (mode: Mode) => {
      reset();
      overlay.removeAll(true);
      if (mode === "play") return;
      overlay.add(
        this.add
          .rectangle(600, 338, 1200, 676, 0x04081b, 0.91)
          .setInteractive(),
      );
      const title = {
        cards: "CHOOSE AN UPGRADE",
        pause: "PAUSED",
        clear: "STAGE CLEAR",
        won: "VICTORY",
        lost: "SHIP DESTROYED",
      }[mode];
      overlay.add(label(this, 600, 190, title, 55, mint).setOrigin(0.5));
      if (mode === "cards") {
        const choices = Phaser.Utils.Array.Shuffle(g.build.choices());
        choices.slice(0, 3).forEach((id, i) => {
          const x = 240 + 360 * i;
          const rank = g.build.ranks[id];
          overlay.add(
            label(
              this,
              x,
              276,
              id === 5 ? "TEMPORARY" : "LV " + rank + "  →  " + (rank + 1),
              16,
              mint,
            ).setOrigin(0.5),
          );
          overlay.add(
            button(this, x, 342, upgrades[id][0], () => g.upgrade(id), 314),
          );
          overlay.add(label(this, x, 425, upgrades[id][1], 20).setOrigin(0.5));
        });
        recipes.forEach(({ name, needs, effect }, i) => {
          const active = g.build.active.has(name);
          const formula = needs
            .map(
              ([id, amount]) =>
                upgrades[id][0] +
                " " +
                Math.min(amount, g.build.ranks[id]) +
                "/" +
                amount,
            )
            .join("  +  ");
          const x = 330 + (i % 2) * 540,
            y = 500 + Math.floor(i / 2) * 65;
          overlay.add(
            label(
              this,
              x,
              y,
              name + (active ? "  ✓" : ""),
              17,
              active ? gold : mint,
            ).setOrigin(0.5),
          );
          overlay.add(
            label(
              this,
              x,
              y + 23,
              active ? effect : formula,
              16,
              "#b5c8e7",
            ).setOrigin(0.5),
          );
        });
      } else {
        overlay.add(
          label(
            this,
            600,
            275,
            "Score: " + g.score + "     /     Best: " + best(),
            24,
          ).setOrigin(0.5),
        );
        overlay.add(
          button(
            this,
            600,
            367,
            {
              pause: "RESUME",
              lost: "RETRY STAGE",
              clear: "NEXT STAGE",
              won: "PLAY ENDLESS",
            }[mode],
            () => {
              if (mode === "pause") pause();
              else {
                this.scene.stop();
                g.scene.restart({ checkpoint: g.checkpoint });
              }
            },
          ),
        );
        overlay.add(
          label(this, 600, 465, "MAIN MENU", 20)
            .setOrigin(0.5)
            .setPadding(15)
            .setInteractive({ useHandCursor: true })
            .on("pointerdown", () => {
              this.scene.stop("Game");
              this.scene.start("Menu");
            }),
        );
      }
    });
    this.game.events.on("blur", blurGame);
    function blurGame() {
      if (g.mode === "play") pause();
    }
    this.events.once("shutdown", () => this.game.events.off("blur", blurGame));
  }
}
