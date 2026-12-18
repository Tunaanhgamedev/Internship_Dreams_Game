import Phaser from "phaser";
import { Pool, emit, tone, best, type Mode } from "./systems";
import { setupCamera } from "./viewport";
type Ship = Phaser.Physics.Arcade.Sprite;
export const upgrades = [
  ["Song pháo", "Thêm một tia mỗi loạt"],
  ["Siêu tốc", "Bắn nhanh hơn 20%"],
  ["Xuyên giáp", "Tăng 1 sát thương"],
  ["Lõi năng lượng", "Thêm 1 máu tối đa và hồi đầy"],
  ["Động cơ", "Tăng tốc bay 15%"],
];
export class Game extends Phaser.Scene {
  constructor() {
    super("Game");
  }
  player!: Ship;
  bugs!: Pool;
  shots!: Pool;
  boss!: Ship;
  fx!: Phaser.GameObjects.Particles.ParticleEmitter;
  keys!: Record<string, Phaser.Input.Keyboard.Key>;
  mode: Mode = "play";
  elapsed = 0;
  score = 0;
  level = 1;
  hp = 5;
  maxHp = 5;
  damage = 1;
  speed = 270;
  rate = 260;
  guns = 1;
  nextShot = 0;
  nextSpawn = 0;
  immune = 0;
  freeze = 0;
  nextLevel = 100;
  bossHp = 300;
  phase: "patrol" | "chase" | "warning" | "charge" | "rest" = "patrol";
  until = 0;
  stickX = 0;
  stickY = 0;
  create() {
    Object.assign(this, {
      mode: "play",
      elapsed: 0,
      score: 0,
      level: 1,
      hp: 5,
      maxHp: 5,
      damage: 1,
      speed: 270,
      rate: 260,
      guns: 1,
      nextShot: 0,
      nextSpawn: 0,
      immune: 0,
      freeze: 0,
      nextLevel: 100,
      bossHp: 300,
      phase: "patrol",
      until: 0,
      stickX: 0,
      stickY: 0,
    });
    this.physics.resume();
    this.add
      .image(600, 338, "sky")
      .setScale(2)
      .setScrollFactor(0)
      .setAlpha(0.42);
    this.add.tileSprite(0, 0, 4800, 4800, "stars").setOrigin(0);
    this.player = this.physics.add
      .sprite(2400, 2400, "atlas", "ship")
      .setCollideWorldBounds(true);
    this.player.setCircle(13, 8, 8);
    this.physics.world.setBounds(0, 0, 4800, 4800);
    setupCamera(this)
      .setBounds(0, 0, 4800, 4800)
      .startFollow(this.player, true, 0.14, 0.14);
    this.bugs = new Pool(this, "bug", 520);
    this.shots = new Pool(this, "shot", 180);
    this.boss = this.physics.add
      .sprite(0, 0, "atlas", "boss")
      .setScale(5)
      .disableBody(true, true);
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
    this.physics.add.overlap(this.shots, this.bugs, (b, e) =>
      this.hit(b as Ship, e as Ship),
    );
    this.physics.add.overlap(this.shots, this.boss, (b) =>
      this.hit(b as Ship, this.boss),
    );
    this.physics.add.overlap(this.player, this.bugs, (_, e) =>
      this.hurt(e as Ship),
    );
    this.physics.add.overlap(this.player, this.boss, () =>
      this.hurt(this.boss),
    );
    this.scene.launch("UI");
  }
  change(mode: Mode) {
    this.mode = mode;
    if (mode === "play") this.physics.resume();
    else this.physics.pause();
    if (mode === "won" || mode === "lost") {
      best(this.score);
      tone(mode === "won" ? 1200 : 110, 0.7);
    }
    emit("mode", mode);
  }
  upgrade(i: number) {
    if (this.mode !== "cards") return;
    if (i === 0) this.guns++;
    if (i === 1) this.rate = Math.max(65, this.rate / 1.2);
    if (i === 2) this.damage++;
    if (i === 3) {
      this.hp = ++this.maxHp;
      emit("hp", this.hp);
    }
    if (i === 4) this.speed *= 1.15;
    tone(950);
    this.change("play");
  }
  hurt(e: Ship) {
    if (this.mode !== "play" || this.elapsed < this.immune) return;
    if (e !== this.boss) e.disableBody(true, true);
    this.immune = this.elapsed + 1250;
    this.freeze = 60;
    this.physics.pause();
    this.cameras.main.shake(120, 0.008);
    tone(130, 0.24);
    emit("hp", --this.hp);
    if (!this.hp) this.change("lost");
  }
  hit(b: Ship, e: Ship) {
    if (this.mode !== "play" || !b.active || !e.active) return;
    b.disableBody(true, true);
    if (e === this.boss) {
      this.bossHp -= this.damage;
      emit("boss", Math.max(0, this.bossHp));
      e.setTintFill(0xffffff);
      this.time.delayedCall(80, () => e.clearTint());
      if (this.bossHp > 0) return;
    } else {
      e.setData("hp", e.getData("hp") - this.damage);
      if (e.getData("hp") > 0) return;
    }
    this.fx.explode(9, e.x, e.y);
    e.disableBody(true, true);
    this.score += e === this.boss ? 1000 : 10;
    emit("score", this.score);
    if (e === this.boss) {
      this.change("won");
      return;
    }
    if (this.score >= this.nextLevel) {
      emit("level", ++this.level);
      this.nextLevel += 50 + 30 * this.level;
      this.change("cards");
    }
  }
  steerBoss(dist: number, angle: number) {
    const b = this.boss,
      t = this.elapsed;
    if (this.phase === "patrol") {
      b.setVelocity(120 * Math.cos(angle + 0.45), 120 * Math.sin(angle + 0.45));
      if (dist < 250) this.phase = "chase";
    } else if (this.phase === "chase") {
      b.setVelocity(185 * Math.cos(angle), 185 * Math.sin(angle));
      if (dist < 190) {
        this.phase = "warning";
        this.until = t + 500;
        b.setVelocity(0);
      }
    } else if (this.phase === "warning") {
      b.setTint(t % 160 < 80 ? 0xff1122 : 0xffffff);
      if (t >= this.until) {
        b.clearTint();
        b.setVelocity(650 * Math.cos(angle), 650 * Math.sin(angle));
        this.phase = "charge";
        this.until = t + 530;
      }
    } else if (this.phase === "charge" && t >= this.until) {
      b.setVelocity(0);
      this.phase = "rest";
      this.until = t + 1200;
    } else if (this.phase === "rest" && t >= this.until) this.phase = "patrol";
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
      t = (this.elapsed += dt);
    if (Math.floor(t / 1000) !== Math.floor((t - dt) / 1000))
      emit("clock", Math.floor(t / 1000));
    const x =
      this.stickX +
      Number(k.D.isDown || k.RIGHT.isDown) -
      Number(k.A.isDown || k.LEFT.isDown);
    const y =
      this.stickY +
      Number(k.S.isDown || k.DOWN.isDown) -
      Number(k.W.isDown || k.UP.isDown);
    const speed = this.speed / Math.max(1, Math.hypot(x, y));
    p.setVelocity(x * speed, y * speed).setAlpha(
      t < this.immune && t % 180 < 90 ? 0.3 : 1,
    );
    if (t >= this.nextSpawn) {
      this.nextSpawn =
        t + (t >= 180000 ? 490 : Math.max(220, 780 - t * 0.0035));
      const a = Math.random() * Math.PI * 2;
      const e = this.bugs.take(
        p.x + Math.cos(a) * 710,
        p.y + Math.sin(a) * 430,
      );
      e?.setScale(1.65).setData("hp", 1 + Math.min(2, Math.floor(t / 75000)));
    }
    let nearest = Infinity,
      aim = 0;
    if (t >= 180000) {
      if (!this.boss.active) {
        this.boss.enableBody(true, p.x + 460, p.y, true, true);
        emit("boss", this.bossHp);
        tone(95, 0.8);
      }
      aim = Math.atan2(this.boss.y - p.y, this.boss.x - p.x);
      nearest = Math.hypot(this.boss.x - p.x, this.boss.y - p.y);
      this.steerBoss(nearest, aim + Math.PI);
    }
    for (const e of this.bugs.getChildren() as Ship[]) {
      if (!e.active) continue;
      const dx = e.x - p.x,
        dy = e.y - p.y,
        d = Math.hypot(dx, dy);
      if (d > 1050) {
        e.disableBody(true, true);
        continue;
      }
      const v = -(88 + Math.min(100, t / 1550)) / Math.max(1, d);
      e.setVelocity(dx * v, dy * v);
      if (d < nearest) {
        nearest = d;
        aim = Math.atan2(dy, dx);
      }
    }
    for (const b of this.shots.getChildren() as Ship[])
      if (b.active && t > b.getData("end")) b.disableBody(true, true);
    if (nearest === Infinity) return;
    p.rotation = aim + Math.PI / 2;
    if (t < this.nextShot) return;
    this.nextShot = t + this.rate;
    tone(530, 0.055);
    for (let i = 0; i < this.guns; i++) {
      const a = aim + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.09;
      this.shots
        .take(p.x, p.y)
        ?.setVelocity(Math.cos(a) * 740, Math.sin(a) * 740)
        .setRotation(a + Math.PI / 2)
        .setScale(1.7)
        .setData("end", t + 1500);
    }
  }
}
