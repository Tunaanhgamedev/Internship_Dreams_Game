import Phaser from "phaser";
import { Pool, type Ship } from "./systems";
import type { StageManager } from "./StageManager";
import { WIDTH, HEIGHT } from "./viewport";

type Kind = "bug" | "dasher" | "splitter" | "shooter" | "tank" | "shard";
export type Enemy = Ship & {
  kind: Kind;
  hp: number;
  elite: boolean;
  action: "pursue" | "aim" | "dash";
  until: number;
  heading: number;
};
export type HostileShot = Ship & { expires: number; damage: number };
const specials = ["dasher", "splitter", "shooter", "tank"] as const;
const speedFactor = {
  bug: 1,
  dasher: 1.1,
  splitter: 0.86,
  shooter: 0.88,
  tank: 0.55,
  shard: 1.25,
};

export class EnemyManager {
  readonly bugs: Pool<Enemy>;
  readonly bullets: Pool<HostileShot>;
  readonly warnings: Phaser.GameObjects.Graphics;
  private readonly stage: StageManager;
  private readonly camera: Phaser.Cameras.Scene2D.Camera;

  constructor(scene: Phaser.Scene, stage: StageManager) {
    this.stage = stage;
    this.camera = scene.cameras.main;
    this.warnings = scene.add.graphics().setDepth(1);
    this.bugs = new Pool<Enemy>(scene, "bug", 520);
    this.bullets = new Pool<HostileShot>(scene, "hazard", 160);
  }

  private spawn(x: number, y: number, kind: Kind, elite = false) {
    const e = this.bugs.take(x, y);
    if (!e) return;
    e.kind = kind;
    e.elite = elite;
    e.action = "pursue";
    e.until = this.stage.elapsed + 550;
    const hp = this.stage.enemyHp;
    e.hp =
      kind === "shard"
        ? Math.ceil(hp / 3)
        : hp * (kind === "tank" ? 3 : 1) * (elite ? 2 : 1);
    const scale = kind === "tank" ? 2.3 : kind === "shard" ? 1.05 : 1.65;
    e.setFrame(kind)
      .setScale(scale * (elite ? 1.25 : 1))
      .setVelocity(0)
      .clearTint();
    if (elite) e.setTint(0xffce78);
  }

  // Spawn outside the camera, even when the ship is off-center.
  private spawnWave() {
    const { wave, number } = this.stage;
    const a = Math.random() * Math.PI * 2;
    const dx = Math.cos(a),
      dy = Math.sin(a);
    const distance = Math.min(
      (WIDTH / 2 + 48) / Math.abs(dx),
      (HEIGHT / 2 + 48) / Math.abs(dy),
    );
    const { x, y } = this.camera.midPoint;
    const special = number >= 2 && Math.random() < 0.09 + wave * 0.09;
    const kind = special
      ? specials[Math.floor(Math.random() * Math.min(4, number))]
      : "bug";
    this.spawn(
      x + dx * distance,
      y + dy * distance,
      kind,
      number >= 5 && Math.random() < wave * 0.035,
    );
  }

  split(e: Enemy) {
    if (e.kind !== "splitter") return;
    const { x, y } = e;
    this.spawn(x - 18, y, "shard");
    this.spawn(x + 18, y, "shard");
  }

  summon(elite: boolean) {
    const { midPoint } = this.camera;
    for (let i = 0; i < 4; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      this.spawn(
        midPoint.x + side * (WIDTH / 2 + 54),
        midPoint.y + (i < 2 ? 180 : -180),
        i < 2 ? "bug" : "dasher",
        elite,
      );
    }
  }

  fire(from: Ship, angle: number, speed: number, boss = true) {
    const shot = this.bullets.take(from.x, from.y);
    if (!shot) return;
    shot.damage = boss ? this.stage.bossDamage : this.stage.enemyDamage;
    shot.expires = this.stage.elapsed + 4300;
    shot
      .setScale(boss ? 1.6 : 1.2)
      .setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
  }

  warn(from: Ship, angle: number, range: number, width = 2) {
    this.warnings
      .lineStyle(width, 0xff6d68, 0.72)
      .lineBetween(
        from.x,
        from.y,
        from.x + Math.cos(angle) * range,
        from.y + Math.sin(angle) * range,
      );
  }

  update(player: Ship, boss: Ship) {
    const t = this.stage.elapsed;
    this.warnings.clear();
    if (this.stage.spawnDue()) this.spawnWave();
    for (const b of this.bullets.items)
      if (
        b.active &&
        (t > b.expires || Math.hypot(b.x - player.x, b.y - player.y) > 1050)
      )
        b.disableBody(true, true);

    let target: Ship | undefined = boss.active ? boss : undefined;
    let nearest = target
      ? Math.hypot(boss.x - player.x, boss.y - player.y)
      : Infinity;
    const base = (88 + Math.min(100, t / 1550)) * this.stage.speed;
    for (const e of this.bugs.items) {
      if (!e.active) continue;
      const dx = player.x - e.x,
        dy = player.y - e.y;
      const d = Math.hypot(dx, dy);
      if (d > 1050) {
        e.disableBody(true, true);
        continue;
      }
      if (d < nearest) {
        nearest = d;
        target = e;
      }
      if (e.elite)
        this.warnings
          .lineStyle(2, 0xffda60, 0.85)
          .strokeCircle(e.x, e.y, e.displayWidth * 0.62);
      if (e.action === "dash") {
        if (t < e.until) continue;
        e.action = "pursue";
        e.until = t + 2200;
      }
      if (e.action === "aim") {
        const dash = e.kind === "dasher";
        if (t < e.until) {
          this.warn(e, e.heading, dash ? 280 : 510);
          continue;
        }
        if (dash) {
          e.action = "dash";
          e.until = t + 400;
          e.setVelocity(Math.cos(e.heading) * 680, Math.sin(e.heading) * 680);
          continue;
        }
        this.fire(e, e.heading, 255, false);
        e.action = "pursue";
        e.until = t + 2400;
      }
      if (
        t >= e.until &&
        ((e.kind === "dasher" && d < 260) || (e.kind === "shooter" && d < 430))
      ) {
        e.action = "aim";
        e.until = t + 600;
        e.heading = Math.atan2(dy, dx);
        e.setVelocity(0);
        continue;
      }
      const pace = e.kind === "shooter" && d < 320 ? (d < 235 ? -0.6 : 0) : 1;
      const v =
        (base * speedFactor[e.kind] * (e.elite ? 1.12 : 1) * pace) /
        Math.max(1, d);
      e.setVelocity(dx * v, dy * v);
    }
    return target;
  }
}
