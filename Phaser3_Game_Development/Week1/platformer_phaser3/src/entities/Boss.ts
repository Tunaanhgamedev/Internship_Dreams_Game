import Phaser from 'phaser';
import {
  ASSET_KEYS,
  BOSS_CHARGE_DURATION_MS,
  BOSS_CHARGE_SPEED_P1,
  BOSS_CHARGE_SPEED_P2,
  BOSS_CHARGE_SPEED_P3,
  BOSS_CHASE_SPEED,
  BOSS_COOLDOWN_P1_MS,
  BOSS_COOLDOWN_P2_MS,
  BOSS_COOLDOWN_P3_MS,
  BOSS_DETECT_RADIUS,
  BOSS_MAX_HP,
  BOSS_PATROL_SPEED,
  BOSS_TELEGRAPH_MS,
  HIT_FLASH_MS,
} from '../config/constants';
import { StateMachine, type IState } from '../core/StateMachine';
import { AudioManager } from '../systems/AudioManager';
import type { Player } from './Player';

export const BOSS_STATE = {
  PATROL: 'patrol',
  CHASE: 'chase',
  CHARGE: 'charge',
  COOLDOWN: 'cooldown',
} as const;

export type BossPhase = 1 | 2 | 3;

/**
 * Shadow Boss — 4 trạng thái FSM (Mục 4.2) kết hợp 3 giai đoạn trận đấu (Capstone 2, Trang 6):
 * - Giai đoạn 1 (9..7 HP): Lao 1 lần, hồi chiêu dài (2.0s) để người chơi tập phản công.
 * - Giai đoạn 2 (6..4 HP): Lao 1 lần nhanh hơn, rút ngắn hồi chiêu (1.1s).
 * - Giai đoạn 3 (3..1 HP): Lao 2 lượt liên tiếp, mỗi lượt đều nháy đỏ đủ 0.5 giây khóa hướng, sau đó mới hồi chiêu.
 */
export class Boss extends Phaser.Physics.Arcade.Sprite {
  public readonly fsm = new StateMachine();
  public hp = BOSS_MAX_HP;
  public readonly maxHp = BOSS_MAX_HP;

  // Độ khó mới áp dụng từ chu kỳ ra đòn kế tiếp đúng theo Trang 6
  public activePhase: BossPhase = 1;
  public pendingPhase: BossPhase = 1;

  public spawnX = 0;
  public spawnY = 0;
  public arenaMinX = 128;
  public arenaMaxX = 1120;
  public targetPlayer: Player | null = null;

  public isTelegraphing = false;
  public isChargingActive = false;
  private telegraphBlinkTickMs = 0;
  private telegraphRedOn = false;
  private hitFlashMs = 0;

  private onShockBurst: ((x: number, y: number) => void) | null = null;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    arenaMinX: number,
    arenaMaxX: number,
    onShockBurst?: (x: number, y: number) => void,
  ) {
    super(scene, x, y, ASSET_KEYS.ATLAS_CHARACTERS, 'boss_idle_0');
    this.spawnX = x;
    this.spawnY = y;
    this.arenaMinX = arenaMinX;
    this.arenaMaxX = arenaMaxX;
    this.onShockBurst = onShockBurst ?? null;

    scene.add.existing(this);
    scene.physics.add.existing(this);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(34, 52);
    body.setOffset(15, 10);
    body.setCollideWorldBounds(true);

    this.setDepth(19);

    this.fsm
      .addState(new BossPatrolState(this))
      .addState(new BossChaseState(this))
      .addState(new BossChargeAttackState(this))
      .addState(new BossCooldownState(this));

    this.fsm.setState(BOSS_STATE.PATROL);
  }

  public get arcadeBody(): Phaser.Physics.Arcade.Body {
    return this.body as Phaser.Physics.Arcade.Body;
  }

  public resetBoss(defeatedAlready: boolean): void {
    if (defeatedAlready) {
      this.hp = 0;
      this.setActive(false);
      this.setVisible(false);
      this.arcadeBody.enable = false;
      return;
    }

    this.hp = BOSS_MAX_HP;
    this.activePhase = 1;
    this.pendingPhase = 1;
    this.isTelegraphing = false;
    this.isChargingActive = false;
    this.hitFlashMs = 0;
    this.clearTint();
    this.setAlpha(1);
    this.setActive(true);
    this.setVisible(true);
    this.arcadeBody.enable = true;
    this.arcadeBody.reset(this.spawnX, this.spawnY);
    this.fsm.setState(BOSS_STATE.PATROL);
  }

  public distanceToPlayer(): number {
    if (!this.targetPlayer || !this.targetPlayer.active) {
      return Number.POSITIVE_INFINITY;
    }
    return Phaser.Math.Distance.Between(
      this.x,
      this.y,
      this.targetPlayer.x,
      this.targetPlayer.y,
    );
  }

  public commitPendingPhase(): void {
    this.activePhase = this.pendingPhase;
  }

  public getChargeSpeed(): number {
    if (this.activePhase === 1) return BOSS_CHARGE_SPEED_P1;
    if (this.activePhase === 2) return BOSS_CHARGE_SPEED_P2;
    return BOSS_CHARGE_SPEED_P3;
  }

  public getCooldownDurationMs(): number {
    if (this.activePhase === 1) return BOSS_COOLDOWN_P1_MS;
    if (this.activePhase === 2) return BOSS_COOLDOWN_P2_MS;
    return BOSS_COOLDOWN_P3_MS;
  }

  public applyDamage(amount: number): { killed: boolean; phaseForHud: BossPhase } {
    if (!this.active || this.hp <= 0) {
      return { killed: false, phaseForHud: this.pendingPhase };
    }

    this.hp = Math.max(0, this.hp - amount);
    this.pendingPhase = this.computePhaseFromHp(this.hp);

    // Lóe trắng 0xffffff trong 80 ms rồi xóa màu (Trang 6)
    this.hitFlashMs = HIT_FLASH_MS;
    this.setTintFill(0xffffff);

    if (this.hp <= 0) {
      this.isTelegraphing = false;
      this.isChargingActive = false;
      this.arcadeBody.stop();
      this.arcadeBody.enable = false;
      this.setActive(false);
      this.setVisible(false);
      return { killed: true, phaseForHud: 3 };
    }

    return { killed: false, phaseForHud: this.pendingPhase };
  }

  public setTelegraphVisual(enabled: boolean): void {
    this.isTelegraphing = enabled;
    this.telegraphBlinkTickMs = 0;
    this.telegraphRedOn = enabled;
    if (this.hitFlashMs <= 0) {
      if (enabled) {
        this.setTint(0xff2a2a);
      } else {
        this.clearTint();
      }
    }
  }

  public emitChargeBurst(): void {
    if (this.onShockBurst) {
      this.onShockBurst(this.x, this.y + 18);
    }
  }

  public stepUpdate(time: number, delta: number): void {
    if (!this.active || this.hp <= 0) {
      return;
    }

    // Xử lý ưu tiên lóe trắng 80 ms khi bị chém trúng
    if (this.hitFlashMs > 0) {
      this.hitFlashMs -= delta;
      if (this.hitFlashMs <= 0) {
        if (this.isTelegraphing) {
          this.setTint(this.telegraphRedOn ? 0xff2a2a : 0xff9494);
        } else {
          this.clearTint();
        }
      }
    } else if (this.isTelegraphing) {
      // Nháy đỏ liên tục trong 0.5 giây cảnh báo trước khi lao
      this.telegraphBlinkTickMs += delta;
      if (this.telegraphBlinkTickMs >= 65) {
        this.telegraphBlinkTickMs = 0;
        this.telegraphRedOn = !this.telegraphRedOn;
        this.setTint(this.telegraphRedOn ? 0xff1e38 : 0xff9ea8);
      }
    }

    this.fsm.update(time, delta);
  }

  private computePhaseFromHp(currentHp: number): BossPhase {
    if (currentHp > 6) return 1;
    if (currentHp > 3) return 2;
    return 3;
  }
}

// ============================================================================
// 4 Concrete Boss States (PatrolState, ChaseState, ChargeAttackState, CooldownState)
// ============================================================================
class BossPatrolState implements IState {
  public readonly name = BOSS_STATE.PATROL;
  private readonly boss: Boss;
  private dir: -1 | 1 = -1;

  constructor(boss: Boss) {
    this.boss = boss;
  }

  public enter(): void {
    this.boss.isChargingActive = false;
    this.boss.setTelegraphVisual(false);
    this.boss.play('boss_move', true);
  }

  public update(_time: number, _delta: number): void {
    const minPatrol = Math.max(this.boss.arenaMinX + 32, this.boss.spawnX - 150);
    const maxPatrol = Math.min(this.boss.arenaMaxX - 32, this.boss.spawnX + 150);
    const body = this.boss.arcadeBody;

    if (
      (this.dir === -1 && (this.boss.x <= minPatrol || body.blocked.left)) ||
      (this.dir === 1 && (this.boss.x >= maxPatrol || body.blocked.right))
    ) {
      this.dir = this.dir === -1 ? 1 : -1;
    }

    body.setVelocityX(this.dir * BOSS_PATROL_SPEED);
    this.boss.setFlipX(this.dir < 0);

    // Bán kính phát hiện 250 px giữ nguyên ở cả 3 giai đoạn (Trang 6)
    if (this.boss.distanceToPlayer() <= BOSS_DETECT_RADIUS) {
      this.boss.commitPendingPhase();
      this.boss.fsm.setState(BOSS_STATE.CHASE);
    }
  }

  public exit(): void {}
}

class BossChaseState implements IState {
  public readonly name = BOSS_STATE.CHASE;
  private readonly boss: Boss;
  private chaseElapsedMs = 0;

  constructor(boss: Boss) {
    this.boss = boss;
  }

  public enter(): void {
    this.chaseElapsedMs = 0;
    this.boss.commitPendingPhase();
    this.boss.isChargingActive = false;
    this.boss.setTelegraphVisual(false);
    this.boss.play('boss_move', true);
  }

  public update(_time: number, delta: number): void {
    this.chaseElapsedMs += delta;
    const player = this.boss.targetPlayer;
    if (!player || !player.active) {
      this.boss.fsm.setState(BOSS_STATE.PATROL);
      return;
    }

    const dist = this.boss.distanceToPlayer();
    if (dist > BOSS_DETECT_RADIUS * 1.45) {
      this.boss.fsm.setState(BOSS_STATE.PATROL);
      return;
    }

    const dir: -1 | 1 = player.x < this.boss.x ? -1 : 1;
    this.boss.setFlipX(dir < 0);

    if (Math.abs(player.x - this.boss.x) > 22) {
      this.boss.arcadeBody.setVelocityX(dir * BOSS_CHASE_SPEED);
    } else {
      this.boss.arcadeBody.setVelocityX(0);
    }

    // Điều kiện chuẩn bị lao: hai bên cùng tầm mặt sàn và đường trước mặt thông thoáng
    const sameFloorElevation = Math.abs(player.y - this.boss.y) <= 58;
    const runwayAhead =
      dir < 0
        ? this.boss.x - this.boss.arenaMinX >= 96 && !this.boss.arcadeBody.blocked.left
        : this.boss.arenaMaxX - this.boss.x >= 96 && !this.boss.arcadeBody.blocked.right;

    if (
      runwayAhead &&
      this.chaseElapsedMs >= 320 &&
      (sameFloorElevation || this.chaseElapsedMs >= 1500)
    ) {
      this.boss.fsm.setState(BOSS_STATE.CHARGE);
    }
  }

  public exit(): void {}
}

class BossChargeAttackState implements IState {
  public readonly name = BOSS_STATE.CHARGE;
  private readonly boss: Boss;
  private subStep: 'telegraph' | 'lunge' = 'telegraph';
  private timerMs = 0;
  private lockedDir: -1 | 1 = -1;
  private remainingLaps = 1;

  constructor(boss: Boss) {
    this.boss = boss;
  }

  public enter(): void {
    // Áp dụng độ khó giai đoạn mới từ đầu lần ra đòn này
    this.boss.commitPendingPhase();
    // Giai đoạn 3 lao 2 lượt liên tiếp, mỗi lượt đều báo đỏ đủ 0.5 giây!
    this.remainingLaps = this.boss.activePhase === 3 ? 2 : 1;
    this.startTelegraphLap();
  }

  public update(_time: number, delta: number): void {
    this.timerMs -= delta;
    const body = this.boss.arcadeBody;

    if (this.subStep === 'telegraph') {
      body.setVelocityX(0);
      if (this.timerMs <= 0) {
        // Bắt đầu phóng lao theo hướng đã chốt
        this.subStep = 'lunge';
        this.timerMs = BOSS_CHARGE_DURATION_MS;
        this.boss.setTelegraphVisual(false);
        this.boss.isChargingActive = true;
        this.boss.play('boss_charge', true);
        this.boss.emitChargeBurst();
        AudioManager.playSfx(this.boss.scene, 'dash');
      }
      return;
    }

    // Đang lao tốc độ cao
    const speed = this.boss.getChargeSpeed();
    body.setVelocityX(this.lockedDir * speed);

    const hitArenaEdge =
      (this.lockedDir === -1 &&
        (this.boss.x <= this.boss.arenaMinX + 28 || body.blocked.left)) ||
      (this.lockedDir === 1 &&
        (this.boss.x >= this.boss.arenaMaxX - 28 || body.blocked.right));

    if (this.timerMs <= 0 || hitArenaEdge) {
      body.setVelocityX(0);
      this.boss.isChargingActive = false;
      this.remainingLaps -= 1;

      if (this.remainingLaps > 0) {
        this.startTelegraphLap();
      } else {
        this.boss.fsm.setState(BOSS_STATE.COOLDOWN);
      }
    }
  }

  public exit(): void {
    this.boss.isChargingActive = false;
    this.boss.setTelegraphVisual(false);
    this.boss.arcadeBody.setVelocityX(0);
  }

  private startTelegraphLap(): void {
    this.subStep = 'telegraph';
    this.timerMs = BOSS_TELEGRAPH_MS; // Đúng 500 ms (0.5 giây)
    this.boss.isChargingActive = false;

    const player = this.boss.targetPlayer;
    if (player && player.active) {
      this.lockedDir = player.x < this.boss.x ? -1 : 1;
    }
    this.boss.setFlipX(this.lockedDir < 0);
    this.boss.arcadeBody.setVelocityX(0);
    this.boss.play('boss_idle', true);
    this.boss.setTelegraphVisual(true);
    AudioManager.playSfx(this.boss.scene, 'boss_telegraph');
  }
}

class BossCooldownState implements IState {
  public readonly name = BOSS_STATE.COOLDOWN;
  private readonly boss: Boss;
  private remainingMs = 0;

  constructor(boss: Boss) {
    this.boss = boss;
  }

  public enter(): void {
    this.remainingMs = this.boss.getCooldownDurationMs();
    this.boss.arcadeBody.setVelocityX(0);
    this.boss.play('boss_cooldown', true);
  }

  public update(_time: number, delta: number): void {
    this.remainingMs -= delta;
    this.boss.arcadeBody.setVelocityX(0);

    if (this.remainingMs <= 0) {
      if (this.boss.distanceToPlayer() <= BOSS_DETECT_RADIUS) {
        this.boss.fsm.setState(BOSS_STATE.CHASE);
      } else {
        this.boss.fsm.setState(BOSS_STATE.PATROL);
      }
    }
  }

  public exit(): void {}
}
