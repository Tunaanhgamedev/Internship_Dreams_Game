import Phaser from "phaser";
import { Pool, emit, tone, best, type Mode, type Ship } from "./systems";
import { WIDTH, HEIGHT, setupCamera } from "./viewport";
import { BossManager } from "./BossManager";
import { EnemyManager, type Enemy, type HostileShot } from "./EnemyManager";
import { EvolutionSystem } from "./EvolutionSystem";
import { StageManager, BOSS_REWARD, CAMPAIGN_LENGTH } from "./StageManager";
import {
  freshRun,
  saveCheckpoint,
  threshold,
  type Checkpoint,
} from "./SaveManager";

type Shot = Ship & {
  expires: number;
  damage: number;
  plasma: boolean;
  lightning: boolean;
  first?: Ship;
  second?: Ship;
};

export class Game extends Phaser.Scene {
  constructor() {
    super("Game");
  }
  player!: Ship;
  enemies!: EnemyManager;
  shots!: Pool<Shot>;
  boss!: BossManager;
  stage!: StageManager;
  build!: EvolutionSystem;
  checkpoint!: Checkpoint;
  fx!: Phaser.GameObjects.Particles.ParticleEmitter;
  keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private arcs!: Phaser.GameObjects.Graphics;
  private readonly chain: Ship[] = [];
  private arcUntil = 0;
  mode: Mode = "play";
  score = 0;
  hp = 5;
  nextShot = 0;
  immune = 0;
  freeze = 0;
  nextLevel = 100;
  stickX = 0;
  stickY = 0;

  create(data: { checkpoint?: Checkpoint }) {
    this.checkpoint = data.checkpoint ?? freshRun();
    this.stage = new StageManager(this.checkpoint.stage);
    this.build = new EvolutionSystem(this.checkpoint.ranks);
    this.score = this.checkpoint.score;
    this.nextLevel = threshold(this.build.level);
    this.hp = this.build.maxHp;
    this.mode = "play";
    this.nextShot = this.immune = this.freeze = this.arcUntil = 0;
    this.stickX = this.stickY = 0;
    this.chain.length = 0;
    saveCheckpoint(this.checkpoint);
    const { x: skyX, y: skyY } = this.stage.sector;
    this.physics.resume();
    const camera = setupCamera(this);
    // Tile just beyond the viewport to cover camera shake, even in negative space.
    const layer = (key: string) =>
      this.add.tileSprite(0, 0, WIDTH + 32, HEIGHT + 32, key, "__BASE");
    const sky = layer("sky").setTileScale(2).setAlpha(0.42);
    const stars = layer("stars");
    this.player = this.physics.add.sprite(0, 0, "atlas", "ship");
    this.player.setCircle(13, 8, 8);
    camera
      .startFollow(this.player, true, 0.14, 0.14, 0, 36)
      .setDeadzone(320, 150);
    // Use the final camera position for parallax and game time for idle drift.
    const scrollSpace = () => {
      const { x, y } = camera.midPoint;
      const seconds = this.stage.elapsed / 1000;
      // Keep the sector's landmark in view during a stationary boss fight.
      const drift = this.stage.number === 1 ? seconds : seconds * 0.12;
      sky
        .setPosition(x, y)
        .setTilePosition(
          skyX + x * 0.22 + drift * 2,
          skyY + y * 0.22 - drift * 3,
        );
      stars
        .setPosition(x, y)
        .setTilePosition(x * 0.85 + seconds * 16, y * 0.85 - seconds * 32);
    };
    camera.on(Phaser.Cameras.Scene2D.Events.FOLLOW_UPDATE, scrollSpace);
    this.events.once("shutdown", () =>
      camera.off(Phaser.Cameras.Scene2D.Events.FOLLOW_UPDATE, scrollSpace),
    );
    this.enemies = new EnemyManager(this, this.stage);
    this.shots = new Pool<Shot>(this, "shot", 180);
    this.boss = new BossManager(this, this.stage, this.enemies);
    this.arcs = this.add.graphics().setDepth(2);
    this.fx = this.add.particles(0, 0, "atlas", {
      frame: "spark",
      speed: { min: 50, max: 190 },
      lifespan: 360,
      scale: { start: 1.6, end: 0 },
      emitting: false,
      maxParticles: 300,
    });
    this.keys = this.input.keyboard!.addKeys(
      "W,A,S,D,UP,DOWN,LEFT,RIGHT",
    ) as typeof this.keys;
    this.physics.add.overlap(this.shots, this.enemies.bugs, (b, e) =>
      this.hit(b as Shot, e as Enemy),
    );
    // Arcade passes the sprite first for a sprite / group overlap.
    this.physics.add.overlap(this.boss.ship, this.shots, (_, b) =>
      this.hit(b as Shot, this.boss.ship),
    );
    this.physics.add.overlap(this.player, this.enemies.bugs, (_, e) =>
      this.hurt(e as Enemy, this.stage.enemyDamage),
    );
    this.physics.add.overlap(this.player, this.enemies.bullets, (_, b) =>
      this.hurt(b as HostileShot, (b as HostileShot).damage),
    );
    this.physics.add.overlap(this.player, this.boss.ship, () =>
      this.hurt(this.boss.ship, this.stage.bossDamage),
    );
    this.scene.launch("UI");
  }

  change(mode: Mode) {
    this.mode = mode;
    if (mode === "play" && this.freeze <= 0) this.physics.resume();
    else this.physics.pause();
    if (mode === "won" || mode === "clear" || mode === "lost") {
      best(this.score);
      tone(mode === "lost" ? 110 : 1200, 0.7);
    }
    emit("mode", mode);
  }

  private finishStage() {
    this.checkpoint = {
      stage: this.stage.number + 1,
      score: this.score,
      ranks: this.build.ranks.slice(),
    };
    saveCheckpoint(this.checkpoint);
    this.change(this.stage.number === CAMPAIGN_LENGTH ? "won" : "clear");
  }

  upgrade(id: number) {
    if (this.mode !== "cards" || !this.build.choices().includes(id)) return;
    const names = this.build.upgrade(id, this.stage.elapsed);
    if (id === 3) {
      this.hp = this.build.maxHp;
      emit("hp", this.hp);
    }
    tone(950);
    if (this.boss.hp === 0) this.finishStage();
    else this.change("play");
    if (names.length) emit("evolution", names);
  }

  hurt(e: Ship, damage: number) {
    const t = this.stage.elapsed;
    if (this.mode !== "play" || !e.active || t < this.immune) return;
    if (e !== this.boss.ship) e.disableBody(true, true);
    this.immune = t + 1250;
    if (this.build.hasShield(t)) {
      this.build.shieldReady = t + 20_000;
      this.fx.explode(15, this.player.x, this.player.y);
      tone(780, 0.16);
      return;
    }
    this.freeze = 60;
    this.physics.pause();
    this.cameras.main.shake(120, 0.008);
    tone(130, 0.24);
    this.hp = Math.max(0, this.hp - damage);
    emit("hp", this.hp);
    if (this.hp === 0) this.change("lost");
  }

  private damageTarget(e: Ship, damage: number) {
    const boss = e === this.boss.ship;
    if (boss) {
      this.boss.hit(damage);
      if (this.boss.hp > 0) return;
    } else {
      const enemy = e as Enemy;
      enemy.hp -= damage;
      if (enemy.hp > 0) return;
      this.enemies.split(enemy);
    }
    this.fx.explode(boss ? 45 : 9, e.x, e.y);
    e.disableBody(true, true);
    this.score += boss ? BOSS_REWARD : 10;
    emit("score", this.score);
  }

  private lightning(origin: Ship, damage: number) {
    // Trace first so splitter fragments cannot be selected midway through a chain.
    this.chain.length = 0;
    this.chain.push(origin);
    this.arcs.clear().lineStyle(3, 0x97fbff);
    this.arcUntil = this.stage.elapsed + 120;
    let from = origin;
    for (let i = 0; i < 3; i++) {
      let nearest = 295,
        next: Ship | undefined;
      const candidates = this.enemies.bugs.items;
      for (let j = 0; j <= candidates.length; j++) {
        const e = j === candidates.length ? this.boss.ship : candidates[j];
        if (!e.active || this.chain.includes(e)) continue;
        const distance = Math.hypot(e.x - from.x, e.y - from.y);
        if (distance < nearest) {
          nearest = distance;
          next = e;
        }
      }
      if (!next) break;
      this.arcs.lineBetween(from.x, from.y, next.x, next.y);
      this.chain.push(next);
      from = next;
    }
    for (let i = 1; i < this.chain.length; i++)
      this.damageTarget(this.chain[i], damage);
  }

  hit(b: Shot, e: Ship) {
    if (
      this.mode !== "play" ||
      !b.active ||
      !e.active ||
      b.first === e ||
      b.second === e
    )
      return;
    if (!b.plasma || b.second) b.disableBody(true, true);
    else if (b.first) b.second = e;
    else b.first = e;
    if (b.lightning) {
      b.lightning = false;
      this.lightning(e, b.damage);
    }
    this.damageTarget(e, b.damage);
    const cleared = this.stage.number - 1 + Number(this.boss.hp === 0);
    if (this.score - cleared * BOSS_REWARD >= this.nextLevel) {
      const level = this.build.level + 1;
      emit("level", level);
      this.nextLevel = threshold(level);
      this.change("cards");
    } else if (this.boss.hp === 0) this.finishStage();
  }

  private volley(aim: number, echo = false) {
    const { player: p, build, stage } = this;
    const t = stage.elapsed;
    if (!echo) {
      build.volleys++;
      if (build.volleys % 4 === 0 && build.active.has("Echo Barrage"))
        build.echoAt = t + 100;
    }
    const lightning =
      !echo && build.volleys % 6 === 0 && build.active.has("Lightning Core");
    const damage =
      t < build.overdriveUntil ? Math.ceil(build.damage * 1.5) : build.damage;
    tone(echo ? 690 : 530, 0.055);
    for (let i = 0; i < build.guns; i++) {
      const a = aim + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.09;
      const b = this.shots.take(p.x, p.y);
      if (!b) break;
      b.first = b.second = undefined;
      b.plasma = i === 0 && build.active.has("Plasma Cannon");
      b.lightning = i === 0 && lightning;
      b.damage = damage;
      b.expires = t + 1500;
      b.setVelocity(Math.cos(a) * 740, Math.sin(a) * 740)
        .setRotation(a + Math.PI / 2)
        .setScale(b.plasma ? 2.2 : 1.7)
        .clearTint();
      if (b.lightning) b.setTintFill(0x99ffff);
      else if (b.plasma) b.setTintFill(0xb399ff);
      else if (echo) b.setTintFill(0xffda60);
    }
  }

  announceStage() {
    const { number, wave, sector, endless } = this.stage;
    emit("stage", {
      number,
      wave,
      name: endless ? "Endless Space" : sector.name,
    });
  }

  update(_: number, dt: number) {
    if (this.mode !== "play") return;
    if (this.freeze > 0) {
      this.freeze -= dt;
      if (this.freeze <= 0) this.physics.resume();
      return;
    }
    const p = this.player,
      k = this.keys,
      s = this.stage;
    const wave = s.wave;
    const t = (s.elapsed += dt);
    if (s.wave !== wave) this.announceStage();
    if (!s.bossTime && Math.floor(t / 1000) !== Math.floor((t - dt) / 1000))
      emit("clock", Math.floor(t / 1000));
    const x =
      this.stickX +
      Number(k.D.isDown || k.RIGHT.isDown) -
      Number(k.A.isDown || k.LEFT.isDown);
    const y =
      this.stickY +
      Number(k.S.isDown || k.DOWN.isDown) -
      Number(k.W.isDown || k.UP.isDown);
    const speed =
      (this.build.speed * (this.boss.slowed(p) ? 0.55 : 1)) /
      Math.max(1, Math.hypot(x, y));
    p.setVelocity(x * speed, y * speed).setAlpha(
      t < this.immune && t % 180 < 90 ? 0.3 : 1,
    );
    if (s.bossTime && !this.boss.ship.active) this.boss.spawn(p);
    const target = this.enemies.update(p, this.boss.ship);
    if (this.boss.ship.active) this.boss.update(p);
    if (this.build.hasShield(t))
      this.enemies.warnings
        .lineStyle(2, 0x58ffe0, 0.9)
        .strokeCircle(p.x, p.y, 31);
    if (t < this.build.overdriveUntil)
      this.enemies.warnings.lineStyle(3, 0xffda60).strokeCircle(p.x, p.y, 26);
    if (this.arcUntil && t >= this.arcUntil) {
      this.arcs.clear();
      this.arcUntil = 0;
    }
    for (const b of this.shots.items)
      if (b.active && t > b.expires) b.disableBody(true, true);
    if (t >= this.build.echoAt) {
      this.build.echoAt = Infinity;
      this.volley(p.rotation - Math.PI / 2, true);
    }
    if (!target) return;
    const aim = Math.atan2(target.y - p.y, target.x - p.x);
    p.rotation = aim + Math.PI / 2;
    if (t < this.nextShot) return;
    this.nextShot = t + this.build.rate;
    this.volley(aim);
  }
}
