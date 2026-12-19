import Phaser from 'phaser';
import {
  ASSET_KEYS,
  BULLET_LIFESPAN_MS,
  BULLET_POOL_MAX,
  BULLET_SPEED,
  ENEMY_MAX_HP,
  ENEMY_PATROL_SPEED,
  HIT_FLASH_MS,
} from '../config/constants';

/**
 * Lớp bọc cơ sở quanh Phaser.Physics.Arcade.Group để tái sử dụng thực thể,
 * hướng tới 60 FPS ổn định mà không cấp phát mới trong vòng lặp update.
 */
export class ObjectPool<T extends Phaser.Physics.Arcade.Sprite> {
  public readonly group: Phaser.Physics.Arcade.Group;

  constructor(
    scene: Phaser.Scene,
    classType: new (scene: Phaser.Scene, x: number, y: number) => T,
    maxSize: number,
    runChildUpdate = false,
    allowGravity = false,
  ) {
    this.group = scene.physics.add.group({
      classType,
      maxSize,
      runChildUpdate,
      allowGravity,
    });
  }

  public preallocate(count: number): void {
    for (let i = 0; i < count; i++) {
      const item = this.group.create(0, 0, ASSET_KEYS.ATLAS_CHARACTERS) as T | null;
      if (item) {
        this.release(item);
      }
    }
  }

  public acquire(x: number, y: number): T | null {
    const item = this.group.get(x, y) as T | null;
    if (!item) {
      return null;
    }
    item.setActive(true);
    item.setVisible(true);
    if (item.body) {
      item.body.enable = true;
      (item.body as Phaser.Physics.Arcade.Body).reset(x, y);
    }
    return item;
  }

  public release(item: T): void {
    this.group.killAndHide(item);
    item.setActive(false);
    item.setVisible(false);
    if (item.body) {
      const arcadeBody = item.body as Phaser.Physics.Arcade.Body;
      arcadeBody.stop();
      arcadeBody.enable = false;
    }
  }

  public releaseAll(): void {
    const children = this.group.getChildren();
    for (let i = 0; i < children.length; i++) {
      this.release(children[i] as T);
    }
  }

  public countActive(): number {
    return this.group.countActive(true);
  }
}

// ============================================================================
// 1. CoinItem & CoinPool (Đánh dấu đã lấy ngay lần chạm đầu tiên)
// ============================================================================
export class CoinItem extends Phaser.Physics.Arcade.Sprite {
  public coinId = '';
  public collected = false;
  private baseY = 0;
  private bobPhase = 0;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, ASSET_KEYS.ATLAS_CHARACTERS, 'coin_0');
  }

  public spawn(id: string, x: number, y: number): void {
    this.coinId = id;
    this.collected = false;
    this.baseY = y;
    this.bobPhase = (x * 0.05) % (Math.PI * 2);
    this.setPosition(x, y);
    this.clearTint();
    this.setAlpha(1);
    if (this.body) {
      const body = this.body as Phaser.Physics.Arcade.Body;
      body.setAllowGravity(false);
      body.setSize(14, 14);
      body.setOffset(1, 1);
      body.reset(x, y);
      body.enable = true;
    }
    this.play('coin_spin', true);
  }

  protected override preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta);
    if (!this.active || this.collected) {
      return;
    }
    this.bobPhase += delta * 0.0045;
    this.y = Math.round(this.baseY + Math.sin(this.bobPhase) * 3);
  }
}

// ============================================================================
// 2. PatrolEnemy (Quái thường tuần tra ở Phòng 02 & Phòng 03)
// ============================================================================
export class PatrolEnemy extends Phaser.Physics.Arcade.Sprite {
  public hp = ENEMY_MAX_HP;
  private minX = 0;
  private maxX = 0;
  private dir: -1 | 1 = -1;
  private flashRemainingMs = 0;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, ASSET_KEYS.ATLAS_CHARACTERS, 'enemy_walk_0');
  }

  public spawn(x: number, y: number, minX: number, maxX: number): void {
    this.hp = ENEMY_MAX_HP;
    this.minX = minX;
    this.maxX = maxX;
    this.dir = -1;
    this.flashRemainingMs = 0;
    this.setPosition(x, y);
    this.clearTint();
    this.setFlipX(true);
    if (this.body) {
      const body = this.body as Phaser.Physics.Arcade.Body;
      body.setAllowGravity(true);
      body.setSize(22, 20);
      body.setOffset(5, 10);
      body.reset(x, y);
      body.enable = true;
      body.setVelocityX(this.dir * ENEMY_PATROL_SPEED);
    }
    this.play('enemy_walk', true);
  }

  public applyDamage(amount: number): boolean {
    if (!this.active || this.hp <= 0) {
      return false;
    }
    this.hp -= amount;
    this.flashRemainingMs = HIT_FLASH_MS;
    this.setTintFill(0xffffff);
    return this.hp <= 0;
  }

  protected override preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta);
    if (!this.active) {
      return;
    }

    if (this.flashRemainingMs > 0) {
      this.flashRemainingMs -= delta;
      if (this.flashRemainingMs <= 0) {
        this.clearTint();
      }
    }

    const body = this.body as Phaser.Physics.Arcade.Body | null;
    if (!body || !body.enable) {
      return;
    }

    if (
      (this.dir === -1 && (this.x <= this.minX || body.blocked.left)) ||
      (this.dir === 1 && (this.x >= this.maxX || body.blocked.right))
    ) {
      this.dir = this.dir === -1 ? 1 : -1;
    }

    body.setVelocityX(this.dir * ENEMY_PATROL_SPEED);
    this.setFlipX(this.dir < 0);
  }
}

// ============================================================================
// 3. Bullet & BulletPool (Giới hạn 200 viên, tuổi thọ 2.000 ms theo Trang 8)
// ============================================================================
export class Bullet extends Phaser.Physics.Arcade.Sprite {
  private remainingLifeMs = 0;
  private ownerPool: ObjectPool<Bullet> | null = null;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, ASSET_KEYS.ATLAS_CHARACTERS, 'bullet_0');
  }

  public fire(
    pool: ObjectPool<Bullet>,
    x: number,
    y: number,
    dirX: number,
    dirY: number,
  ): void {
    this.ownerPool = pool;
    this.remainingLifeMs = BULLET_LIFESPAN_MS;
    this.setPosition(x, y);
    if (this.body) {
      const body = this.body as Phaser.Physics.Arcade.Body;
      body.setAllowGravity(false);
      body.setCircle(5, 3, 3);
      body.reset(x, y);
      body.enable = true;
      const len = Math.hypot(dirX, dirY) || 1;
      body.setVelocity((dirX / len) * BULLET_SPEED, (dirY / len) * BULLET_SPEED);
    }
    this.play('bullet_pulse', true);
  }

  public recycle(): void {
    if (this.ownerPool) {
      this.ownerPool.release(this);
    }
  }

  protected override preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta);
    if (!this.active) {
      return;
    }
    this.remainingLifeMs -= delta;
    if (this.remainingLifeMs <= 0) {
      this.recycle();
    }
  }
}

export class BulletPool extends ObjectPool<Bullet> {
  constructor(scene: Phaser.Scene) {
    super(scene, Bullet, BULLET_POOL_MAX, true, false);
  }

  public spawnBullet(x: number, y: number, dirX: number, dirY: number): Bullet | null {
    const bullet = this.acquire(x, y);
    if (!bullet) {
      return null;
    }
    bullet.fire(this, x, y, dirX, dirY);
    return bullet;
  }
}

// ============================================================================
// 4. Pooled Hit/Coin Particles (Không cấp phát mới trong update)
// ============================================================================
export class PooledParticle extends Phaser.Physics.Arcade.Sprite {
  private lifeMs = 0;
  private maxLifeMs = 1;
  private ownerPool: ObjectPool<PooledParticle> | null = null;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, ASSET_KEYS.ATLAS_CHARACTERS, 'particle_gold');
  }

  public launch(
    pool: ObjectPool<PooledParticle>,
    x: number,
    y: number,
    frameName: string,
    vx: number,
    vy: number,
    durationMs: number,
  ): void {
    this.ownerPool = pool;
    this.lifeMs = durationMs;
    this.maxLifeMs = durationMs;
    this.setFrame(frameName);
    this.setPosition(x, y);
    this.setAlpha(1);
    this.setScale(1);
    if (this.body) {
      const body = this.body as Phaser.Physics.Arcade.Body;
      body.setAllowGravity(false);
      body.reset(x, y);
      body.enable = true;
      body.setVelocity(vx, vy);
    }
  }

  protected override preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta);
    if (!this.active) {
      return;
    }
    this.lifeMs -= delta;
    if (this.lifeMs <= 0) {
      if (this.ownerPool) {
        this.ownerPool.release(this);
      }
      return;
    }
    const ratio = this.lifeMs / this.maxLifeMs;
    this.setAlpha(ratio);
  }
}

export class ParticleBurstPool extends ObjectPool<PooledParticle> {
  constructor(scene: Phaser.Scene, maxParticles = 72) {
    super(scene, PooledParticle, maxParticles, true, false);
    this.preallocate(36);
  }

  public emitBurst(
    x: number,
    y: number,
    frameName: 'particle_gold' | 'particle_crimson' | 'particle_cyan' | 'particle_dust',
    count: number,
    speed: number,
    durationMs = 340,
  ): void {
    const stepAngle = (Math.PI * 2) / Math.max(1, count);
    for (let i = 0; i < count; i++) {
      const p = this.acquire(x, y);
      if (!p) {
        // Nếu bể đầy, bỏ qua hiệu ứng phụ đúng theo đề xuất Trang 8
        return;
      }
      const angle = i * stepAngle + 0.35;
      p.launch(
        this,
        x,
        y,
        frameName,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed - 30,
        durationMs,
      );
    }
  }
}
