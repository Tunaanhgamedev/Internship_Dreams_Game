import type Phaser from "phaser";
import { emit, tone, type Ship } from "./systems";
import type { EnemyManager } from "./EnemyManager";
import type { StageManager } from "./StageManager";

const patterns = {
  boss: ["charge"],
  crusher: ["double", "summon"],
  reaper: ["fan", "frost"],
  titan: ["ring", "charge"],
  emperor: ["spiral", "summon", "triple"],
} as const;
type Move = (typeof patterns)[keyof typeof patterns][number];

export class BossManager {
  readonly ship: Ship;
  hp: number;
  private readonly stage: StageManager;
  private readonly enemies: EnemyManager;
  private phase: "patrol" | "chase" | "warning" | "charge" | "spiral" | "rest" =
    "patrol";
  private move: Move = "charge";
  private turn = 0;
  private heading = 0;
  private remaining = 0;
  private until = 0;
  private flashUntil = 0;
  private iceX = 0;
  private iceY = 0;
  private iceUntil = 0;

  constructor(scene: Phaser.Scene, stage: StageManager, enemies: EnemyManager) {
    this.stage = stage;
    this.enemies = enemies;
    this.hp = stage.bossMax;
    this.ship = scene.physics.add
      .sprite(0, 0, "atlas", stage.sector.frame)
      .setScale(5)
      .disableBody(true, true);
  }

  get enraged() {
    return this.stage.number >= 2 && this.hp <= this.stage.bossMax / 2;
  }

  private report() {
    emit("boss", {
      hp: this.hp,
      max: this.stage.bossMax,
      enraged: this.enraged,
    });
  }

  spawn(player: Ship) {
    const side = player.x > player.scene.cameras.main.midPoint.x ? -1 : 1;
    this.ship.enableBody(true, player.x + side * 460, player.y, true, true);
    this.report();
    tone(95, 0.8);
  }

  hit(damage: number) {
    this.hp = Math.max(0, this.hp - damage);
    this.report();
    this.flashUntil = this.stage.elapsed + 45;
  }

  private rest() {
    this.ship.setVelocity(0);
    this.phase = "rest";
    this.until = this.stage.elapsed + (this.enraged ? 960 : 1200);
  }

  private prepare(player: Ship, angle: number) {
    this.ship.setVelocity(0);
    this.heading = angle;
    this.phase = "warning";
    this.until = this.stage.elapsed + (this.stage.number === 1 ? 500 : 700);
    if (this.move === "frost") {
      this.iceX = player.x;
      this.iceY = player.y;
    }
    this.telegraph();
  }

  private attack(now: number) {
    const b = this.ship;
    switch (this.move) {
      case "charge":
      case "double":
      case "triple": {
        const speed = 650 * this.stage.speed;
        b.setVelocity(
          speed * Math.cos(this.heading),
          speed * Math.sin(this.heading),
        );
        this.phase = "charge";
        this.until = now + 530;
        break;
      }
      case "fan":
      case "ring": {
        const fan = this.move === "fan";
        const count = fan ? 7 : 16;
        for (let i = 0; i < count; i++) {
          const a =
            this.heading + (fan ? (i - 3) * 0.19 : (i * 2 * Math.PI) / count);
          this.enemies.fire(b, a, 250 * this.stage.speed);
        }
        this.rest();
        break;
      }
      case "summon":
        this.enemies.summon(this.stage.sector.frame === "emperor");
        this.rest();
        break;
      case "frost":
        this.iceUntil = now + 4500;
        this.rest();
        break;
      case "spiral":
        this.phase = "spiral";
        this.remaining = 12;
        this.until = now;
    }
  }

  private telegraph() {
    const b = this.ship,
      g = this.enemies.warnings;
    switch (this.move) {
      case "frost":
        g.lineStyle(4, 0x88ebff).strokeCircle(this.iceX, this.iceY, 130);
        break;
      case "fan":
        for (let i = -3; i <= 3; i++)
          this.enemies.warn(b, this.heading + i * 0.19, 350);
        break;
      case "ring":
      case "spiral":
        g.lineStyle(3, 0xff727b).strokeCircle(b.x, b.y, 90);
        for (let i = 0; i < 16; i++)
          this.enemies.warn(b, this.heading + (i * Math.PI) / 8, 126);
        break;
      case "summon":
        g.lineStyle(4, 0xffda60).strokeCircle(b.x, b.y, 98);
        break;
      default:
        this.enemies.warn(b, this.heading, 345 * this.stage.speed, 7);
    }
  }

  slowed(p: Ship) {
    return (
      this.stage.elapsed < this.iceUntil &&
      Math.hypot(p.x - this.iceX, p.y - this.iceY) <= 130
    );
  }

  update(p: Ship) {
    const b = this.ship,
      t = this.stage.elapsed;
    const dx = p.x - b.x,
      dy = p.y - b.y;
    const angle = Math.atan2(dy, dx),
      dist = Math.hypot(dx, dy);
    if (t < this.iceUntil) {
      this.enemies.warnings
        .fillStyle(0x64cfff, 0.22)
        .fillCircle(this.iceX, this.iceY, 130)
        .lineStyle(2, 0x88ebff, 0.9)
        .strokeCircle(this.iceX, this.iceY, 130);
    }
    if (this.phase === "warning" && t % 160 < 80) b.setTint(0xff6868);
    else if (t < this.flashUntil) b.setTint(0xbbffff);
    else if (this.enraged) b.setTint(0xff9188);
    else b.clearTint();

    if (this.phase === "patrol" || this.phase === "chase") {
      const cycle = patterns[this.stage.sector.frame];
      this.move = cycle[this.turn % cycle.length];
      const close =
        this.move === "charge" ||
        this.move === "double" ||
        this.move === "triple";
      const patrol = this.phase === "patrol";
      // Catch up beyond the viewport so a fast ship cannot lose the boss forever.
      const speed = dist > 720 ? 580 : (patrol ? 120 : 185) * this.stage.speed;
      const bearing = angle + (patrol && dist <= 720 ? 0.45 : 0);
      b.setVelocity(speed * Math.cos(bearing), speed * Math.sin(bearing));
      if (dist < 250) this.phase = "chase";
      if (dist < (close ? 190 : 420)) {
        this.turn++;
        this.remaining =
          this.move === "triple" ? 3 : this.move === "double" ? 2 : 1;
        this.prepare(p, angle);
      }
    } else if (this.phase === "warning") {
      this.telegraph();
      if (t >= this.until) this.attack(t);
    } else if (this.phase === "charge" && t >= this.until) {
      if (--this.remaining > 0) this.prepare(p, angle);
      else this.rest();
    } else if (this.phase === "spiral" && t >= this.until) {
      for (let i = 0; i < 3; i++)
        this.enemies.fire(b, this.heading + (i * 2 * Math.PI) / 3, 260);
      this.heading += 0.23;
      this.until = t + 110;
      if (--this.remaining === 0) this.rest();
    } else if (this.phase === "rest" && t >= this.until) this.phase = "patrol";
  }
}
