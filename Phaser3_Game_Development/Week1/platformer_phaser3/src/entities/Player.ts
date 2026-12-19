import Phaser from 'phaser';
import {
  ASSET_KEYS,
  COYOTE_TIME_MS,
  JUMP_BUFFER_MS,
  MAX_FALL_SPEED,
  PLAYER_ATTACK_COOLDOWN_MS,
  PLAYER_ATTACK_DURATION_MS,
  PLAYER_ATTACK_RANGE_X,
  PLAYER_ATTACK_RANGE_Y,
  PLAYER_DASH_COOLDOWN_MS,
  PLAYER_DASH_DURATION_MS,
  PLAYER_DASH_SPEED,
  PLAYER_HURT_INVULN_MS,
  PLAYER_JUMP_CUT_MULTIPLIER,
  PLAYER_JUMP_VELOCITY,
  PLAYER_KNOCKBACK_X,
  PLAYER_KNOCKBACK_Y,
  PLAYER_MAX_HP,
  PLAYER_SPEED,
} from '../config/constants';
import { VirtualInput } from '../core/EventBus';
import { StateMachine, type IState } from '../core/StateMachine';
import { AudioManager } from '../systems/AudioManager';

export const PLAYER_STATE = {
  IDLE: 'idle',
  RUN: 'run',
  JUMP: 'jump',
  FALL: 'fall',
  DASH: 'dash',
  ATTACK: 'attack',
} as const;

interface InputSnapshot {
  moveDir: -1 | 0 | 1;
  jumpHeld: boolean;
  jumpJustPressed: boolean;
  dashJustPressed: boolean;
  attackJustPressed: boolean;
}

interface PlayerKeyMap {
  left: Phaser.Input.Keyboard.Key;
  right: Phaser.Input.Keyboard.Key;
  up: Phaser.Input.Keyboard.Key;
  space: Phaser.Input.Keyboard.Key;
  shift: Phaser.Input.Keyboard.Key;
  a: Phaser.Input.Keyboard.Key;
  d: Phaser.Input.Keyboard.Key;
  w: Phaser.Input.Keyboard.Key;
  j: Phaser.Input.Keyboard.Key;
  k: Phaser.Input.Keyboard.Key;
  z: Phaser.Input.Keyboard.Key;
  l: Phaser.Input.Keyboard.Key;
  x: Phaser.Input.Keyboard.Key;
}

export class Player extends Phaser.Physics.Arcade.Sprite {
  public readonly fsm = new StateMachine();
  public hp = PLAYER_MAX_HP;
  public facing: -1 | 1 = 1;
  public controlsLocked = true;

  // Lưu tọa độ đất chắc an toàn gần nhất để hồi phục khi vấp bẫy / hố
  public lastSafeX = 0;
  public lastSafeY = 0;

  // Hai bộ đếm 100 ms theo Trang 6
  public coyoteTimerMs = 0;
  public jumpBufferTimerMs = 0;

  public dashCooldownMs = 0;
  public attackCooldownMs = 0;
  public canAirDash = true;
  public invulnerableMs = 0;
  public isDashInvulnerable = false;
  public isAttackHitboxActive = false;

  // Cấp phát sẵn 1 lần để tránh rác GC trong update()
  public readonly inputFrame: InputSnapshot = {
    moveDir: 0,
    jumpHeld: false,
    jumpJustPressed: false,
    dashJustPressed: false,
    attackJustPressed: false,
  };
  public readonly slashHitbox = new Phaser.Geom.Rectangle(
    0,
    0,
    PLAYER_ATTACK_RANGE_X,
    PLAYER_ATTACK_RANGE_Y,
  );
  private readonly hitTargetsThisSwing = new Set<object>();
  private readonly slashFxSprite: Phaser.GameObjects.Sprite;
  private readonly keys: PlayerKeyMap | null;
  private onDustBurst: ((x: number, y: number, kind: 'dust' | 'dash') => void) | null = null;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    onDustBurst?: (x: number, y: number, kind: 'dust' | 'dash') => void,
  ) {
    super(scene, x, y, ASSET_KEYS.ATLAS_CHARACTERS, 'player_idle_0');
    this.onDustBurst = onDustBurst ?? null;
    this.lastSafeX = x;
    this.lastSafeY = y;

    scene.add.existing(this);
    scene.physics.add.existing(this);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(16, 26);
    body.setOffset(8, 5);
    body.setMaxVelocity(PLAYER_DASH_SPEED, MAX_FALL_SPEED);
    body.setCollideWorldBounds(true);

    this.setDepth(20);

    // Tạo sẵn hiệu ứng vệt chém 1 lần duy nhất
    this.slashFxSprite = scene.add
      .sprite(x, y, ASSET_KEYS.ATLAS_CHARACTERS, 'slash_fx_0')
      .setDepth(22)
      .setVisible(false);

    if (scene.input.keyboard) {
      const kb = scene.input.keyboard;
      this.keys = {
        left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        space: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        shift: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT),
        a: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        d: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        j: kb.addKey(Phaser.Input.Keyboard.KeyCodes.J),
        k: kb.addKey(Phaser.Input.Keyboard.KeyCodes.K),
        z: kb.addKey(Phaser.Input.Keyboard.KeyCodes.Z),
        l: kb.addKey(Phaser.Input.Keyboard.KeyCodes.L),
        x: kb.addKey(Phaser.Input.Keyboard.KeyCodes.X),
      };
    } else {
      this.keys = null;
    }

    // Đăng ký trước toàn bộ 6 trạng thái FSM (0 cấp phát mới khi chuyển trạng thái)
    this.fsm
      .addState(new PlayerIdleState(this))
      .addState(new PlayerRunState(this))
      .addState(new PlayerJumpState(this))
      .addState(new PlayerFallState(this))
      .addState(new PlayerDashState(this))
      .addState(new PlayerAttackState(this));

    this.fsm.setState(PLAYER_STATE.IDLE);
  }

  public get arcadeBody(): Phaser.Physics.Arcade.Body {
    return this.body as Phaser.Physics.Arcade.Body;
  }

  public isGrounded(): boolean {
    return this.arcadeBody.blocked.down || this.arcadeBody.touching.down;
  }

  public isInvulnerable(): boolean {
    return this.isDashInvulnerable || this.invulnerableMs > 0;
  }

  public resetForSpawn(x: number, y: number, hp: number): void {
    this.hp = hp;
    this.facing = 1;
    this.setFlipX(false);
    this.lastSafeX = x;
    this.lastSafeY = y;
    this.coyoteTimerMs = 0;
    this.jumpBufferTimerMs = 0;
    this.dashCooldownMs = 0;
    this.attackCooldownMs = 0;
    this.canAirDash = true;
    this.invulnerableMs = 0;
    this.isDashInvulnerable = false;
    this.isAttackHitboxActive = false;
    this.slashFxSprite.setVisible(false);
    this.clearTint();
    this.setAlpha(1);
    this.setActive(true);
    this.setVisible(true);
    this.arcadeBody.enable = true;
    this.arcadeBody.setAllowGravity(true);
    this.arcadeBody.reset(x, y);
    this.fsm.setState(PLAYER_STATE.IDLE);
  }

  public stepUpdate(time: number, delta: number): void {
    if (!this.active) {
      return;
    }

    this.captureInput();

    // Cập nhật bộ đếm thời gian hồi chiêu & bất tử
    if (this.dashCooldownMs > 0) {
      this.dashCooldownMs = Math.max(0, this.dashCooldownMs - delta);
    }
    if (this.attackCooldownMs > 0) {
      this.attackCooldownMs = Math.max(0, this.attackCooldownMs - delta);
    }
    if (this.invulnerableMs > 0) {
      this.invulnerableMs = Math.max(0, this.invulnerableMs - delta);
      // Nhấp nháy alpha nhẹ báo hiệu đang bất tử sau khi trúng đòn
      this.setAlpha(Math.floor(this.invulnerableMs / 75) % 2 === 0 ? 0.45 : 1);
      if (this.invulnerableMs === 0) {
        this.setAlpha(1);
      }
    }

    // Cập nhật Coyote Time (100 ms) & vị trí đất chắc
    if (this.isGrounded()) {
      this.coyoteTimerMs = COYOTE_TIME_MS;
      this.canAirDash = true;
      if (Math.abs(this.arcadeBody.velocity.y) < 5) {
        this.lastSafeX = this.x;
        this.lastSafeY = this.y;
      }
    } else if (this.coyoteTimerMs > 0) {
      this.coyoteTimerMs = Math.max(0, this.coyoteTimerMs - delta);
    }

    // Cập nhật Jump Buffering (100 ms)
    if (this.inputFrame.jumpJustPressed) {
      this.jumpBufferTimerMs = JUMP_BUFFER_MS;
    } else if (this.jumpBufferTimerMs > 0) {
      this.jumpBufferTimerMs = Math.max(0, this.jumpBufferTimerMs - delta);
    }

    this.fsm.update(time, delta);

    // Đồng bộ tọa độ vệt chém & vùng va chạm đòn đánh khi đang chém
    if (this.slashFxSprite.visible) {
      this.slashFxSprite.setPosition(this.x + this.facing * 22, this.y + 1);
      this.slashFxSprite.setFlipX(this.facing < 0);
    }
    if (this.isAttackHitboxActive) {
      const boxX =
        this.facing > 0
          ? this.x + 6
          : this.x - 6 - PLAYER_ATTACK_RANGE_X;
      this.slashHitbox.setPosition(boxX, this.y - PLAYER_ATTACK_RANGE_Y * 0.5);
    }
  }

  public tryConsumeBufferedJump(): boolean {
    if (this.jumpBufferTimerMs > 0 && this.coyoteTimerMs > 0) {
      // Xóa cả hai bộ đếm ngay khi nhảy để chống nhảy kép (Trang 6)
      this.jumpBufferTimerMs = 0;
      this.coyoteTimerMs = 0;
      this.arcadeBody.setVelocityY(PLAYER_JUMP_VELOCITY);
      AudioManager.playSfx(this.scene, 'jump');
      this.emitParticles('dust');
      this.fsm.setState(PLAYER_STATE.JUMP);
      return true;
    }
    return false;
  }

  public tryEnterDashOrAttack(): boolean {
    if (
      this.inputFrame.dashJustPressed &&
      this.dashCooldownMs <= 0 &&
      (this.isGrounded() || this.canAirDash)
    ) {
      if (!this.isGrounded()) {
        this.canAirDash = false;
      }
      this.fsm.setState(PLAYER_STATE.DASH);
      return true;
    }

    if (this.inputFrame.attackJustPressed && this.attackCooldownMs <= 0) {
      this.fsm.setState(PLAYER_STATE.ATTACK);
      return true;
    }

    return false;
  }

  public applyHorizontalControl(speedMultiplier = 1): void {
    const dir = this.inputFrame.moveDir;
    if (dir !== 0) {
      this.facing = dir;
      this.setFlipX(dir < 0);
    }
    this.arcadeBody.setVelocityX(dir * PLAYER_SPEED * speedMultiplier);
  }

  public transitionToLocomotionState(): void {
    if (this.isGrounded()) {
      this.fsm.setState(
        this.inputFrame.moveDir !== 0 ? PLAYER_STATE.RUN : PLAYER_STATE.IDLE,
      );
    } else {
      this.fsm.setState(
        this.arcadeBody.velocity.y < 0 ? PLAYER_STATE.JUMP : PLAYER_STATE.FALL,
      );
    }
  }

  public beginSwing(): void {
    this.hitTargetsThisSwing.clear();
    this.isAttackHitboxActive = true;
    this.slashFxSprite.setPosition(this.x + this.facing * 22, this.y + 1);
    this.slashFxSprite.setFlipX(this.facing < 0);
    this.slashFxSprite.setVisible(true);
    this.slashFxSprite.play('slash_wave', true);
    AudioManager.playSfx(this.scene, 'slash');
  }

  public endSwing(): void {
    this.isAttackHitboxActive = false;
    this.slashFxSprite.setVisible(false);
  }

  public canDamageInCurrentSwing(target: object): boolean {
    if (!this.isAttackHitboxActive || this.hitTargetsThisSwing.has(target)) {
      return false;
    }
    this.hitTargetsThisSwing.add(target);
    return true;
  }

  public receiveDamage(sourceX: number, relocateToSafeTile: boolean): boolean {
    if (this.isInvulnerable() || this.hp <= 0) {
      return false;
    }
    this.hp = Math.max(0, this.hp - 1);
    this.invulnerableMs = PLAYER_HURT_INVULN_MS;
    AudioManager.playSfx(this.scene, 'player_hurt');

    if (this.hp <= 0) {
      this.controlsLocked = true;
      this.endSwing();
      this.arcadeBody.setAllowGravity(true);
      this.arcadeBody.setVelocity(0, 0);
      this.setAlpha(0.6);
      return true;
    }

    if (relocateToSafeTile) {
      this.arcadeBody.reset(this.lastSafeX, this.lastSafeY - 4);
      this.arcadeBody.setVelocity(0, -140);
    } else {
      const pushDir = this.x < sourceX ? -1 : 1;
      this.arcadeBody.setVelocity(pushDir * PLAYER_KNOCKBACK_X, PLAYER_KNOCKBACK_Y);
    }
    return true;
  }

  public emitParticles(kind: 'dust' | 'dash'): void {
    if (this.onDustBurst) {
      this.onDustBurst(this.x, this.y + 12, kind);
    }
  }

  public override destroy(fromScene?: boolean): void {
    this.slashFxSprite.destroy();
    super.destroy(fromScene);
  }

  private captureInput(): void {
    if (this.controlsLocked) {
      this.inputFrame.moveDir = 0;
      this.inputFrame.jumpHeld = false;
      this.inputFrame.jumpJustPressed = false;
      this.inputFrame.dashJustPressed = false;
      this.inputFrame.attackJustPressed = false;
      VirtualInput.jumpJustPressed = false;
      VirtualInput.dashJustPressed = false;
      VirtualInput.attackJustPressed = false;
      return;
    }

    const k = this.keys;
    const kbLeft = k ? k.left.isDown || k.a.isDown : false;
    const kbRight = k ? k.right.isDown || k.d.isDown : false;
    const left = kbLeft || VirtualInput.left;
    const right = kbRight || VirtualInput.right;

    this.inputFrame.moveDir = left === right ? 0 : left ? -1 : 1;

    const kbJumpHeld = k ? k.space.isDown || k.up.isDown || k.w.isDown : false;
    const kbJumpJust = k
      ? Phaser.Input.Keyboard.JustDown(k.space) ||
        Phaser.Input.Keyboard.JustDown(k.up) ||
        Phaser.Input.Keyboard.JustDown(k.w)
      : false;

    const kbDashJust = k
      ? Phaser.Input.Keyboard.JustDown(k.shift) ||
        Phaser.Input.Keyboard.JustDown(k.l) ||
        Phaser.Input.Keyboard.JustDown(k.x)
      : false;

    const kbAttackJust = k
      ? Phaser.Input.Keyboard.JustDown(k.j) ||
        Phaser.Input.Keyboard.JustDown(k.k) ||
        Phaser.Input.Keyboard.JustDown(k.z)
      : false;

    this.inputFrame.jumpHeld = kbJumpHeld || VirtualInput.jumpHeld;
    this.inputFrame.jumpJustPressed = kbJumpJust || VirtualInput.jumpJustPressed;
    this.inputFrame.dashJustPressed = kbDashJust || VirtualInput.dashJustPressed;
    this.inputFrame.attackJustPressed = kbAttackJust || VirtualInput.attackJustPressed;

    // Tiêu thụ cờ nhấn 1 lần của cần ảo cảm ứng
    VirtualInput.jumpJustPressed = false;
    VirtualInput.dashJustPressed = false;
    VirtualInput.attackJustPressed = false;
  }
}

// ============================================================================
// 6 Concrete Player FSM States (Idle, Run, Jump, Fall, Dash, Attack)
// ============================================================================
class PlayerIdleState implements IState {
  public readonly name = PLAYER_STATE.IDLE;
  private readonly player: Player;

  constructor(player: Player) {
    this.player = player;
  }

  public enter(): void {
    this.player.arcadeBody.setVelocityX(0);
    this.player.play('player_idle', true);
  }

  public update(_time: number, _delta: number): void {
    if (this.player.tryEnterDashOrAttack()) return;
    if (this.player.tryConsumeBufferedJump()) return;

    if (!this.player.isGrounded()) {
      this.player.fsm.setState(PLAYER_STATE.FALL);
      return;
    }

    if (this.player.inputFrame.moveDir !== 0) {
      this.player.fsm.setState(PLAYER_STATE.RUN);
    }
  }

  public exit(): void {}
}

class PlayerRunState implements IState {
  public readonly name = PLAYER_STATE.RUN;
  private readonly player: Player;

  constructor(player: Player) {
    this.player = player;
  }

  public enter(): void {
    this.player.play('player_run', true);
  }

  public update(_time: number, _delta: number): void {
    if (this.player.tryEnterDashOrAttack()) return;
    if (this.player.tryConsumeBufferedJump()) return;

    if (!this.player.isGrounded()) {
      this.player.fsm.setState(PLAYER_STATE.FALL);
      return;
    }

    this.player.applyHorizontalControl(1);
    if (this.player.inputFrame.moveDir === 0) {
      this.player.fsm.setState(PLAYER_STATE.IDLE);
    }
  }

  public exit(): void {}
}

class PlayerJumpState implements IState {
  public readonly name = PLAYER_STATE.JUMP;
  private readonly player: Player;
  private jumpCutApplied = false;

  constructor(player: Player) {
    this.player = player;
  }

  public enter(): void {
    this.jumpCutApplied = false;
    this.player.play('player_jump', true);
  }

  public update(_time: number, _delta: number): void {
    if (this.player.tryEnterDashOrAttack()) return;

    this.player.applyHorizontalControl(1);

    // Nhả phím nhảy sớm -> cắt bớt vận tốc bay lên giúp nhảy thấp linh hoạt
    if (
      !this.jumpCutApplied &&
      !this.player.inputFrame.jumpHeld &&
      this.player.arcadeBody.velocity.y < 0
    ) {
      this.jumpCutApplied = true;
      this.player.arcadeBody.setVelocityY(
        this.player.arcadeBody.velocity.y * PLAYER_JUMP_CUT_MULTIPLIER,
      );
    }

    if (this.player.arcadeBody.velocity.y >= 0) {
      this.player.fsm.setState(PLAYER_STATE.FALL);
    }
  }

  public exit(): void {}
}

class PlayerFallState implements IState {
  public readonly name = PLAYER_STATE.FALL;
  private readonly player: Player;

  constructor(player: Player) {
    this.player = player;
  }

  public enter(): void {
    this.player.play('player_fall', true);
  }

  public update(_time: number, _delta: number): void {
    if (this.player.tryEnterDashOrAttack()) return;
    // Cho phép Coyote Time nhảy trong 100 ms sau khi vừa trượt khỏi mép bục!
    if (this.player.tryConsumeBufferedJump()) return;

    this.player.applyHorizontalControl(1);

    if (this.player.isGrounded()) {
      // Nếu người chơi đã bấm nhảy sớm trong 100 ms trước khi chạm đất -> bật nhảy ngay!
      if (this.player.tryConsumeBufferedJump()) return;
      this.player.emitParticles('dust');
      this.player.transitionToLocomotionState();
    }
  }

  public exit(): void {}
}

class PlayerDashState implements IState {
  public readonly name = PLAYER_STATE.DASH;
  private readonly player: Player;
  private remainingMs = 0;
  private dashDir: -1 | 1 = 1;

  constructor(player: Player) {
    this.player = player;
  }

  public enter(): void {
    this.remainingMs = PLAYER_DASH_DURATION_MS;
    this.player.dashCooldownMs = PLAYER_DASH_COOLDOWN_MS;
    this.dashDir =
      this.player.inputFrame.moveDir !== 0
        ? this.player.inputFrame.moveDir
        : this.player.facing;
    this.player.facing = this.dashDir;
    this.player.setFlipX(this.dashDir < 0);

    // Lướt không trọng lực + cấp 180 ms bất tử (i-frames) để né cú lao Boss
    this.player.isDashInvulnerable = true;
    this.player.arcadeBody.setAllowGravity(false);
    this.player.arcadeBody.setVelocity(this.dashDir * PLAYER_DASH_SPEED, 0);
    this.player.play('player_dash', true);
    AudioManager.playSfx(this.player.scene, 'dash');
    this.player.emitParticles('dash');
  }

  public update(_time: number, delta: number): void {
    this.remainingMs -= delta;
    this.player.arcadeBody.setVelocity(this.dashDir * PLAYER_DASH_SPEED, 0);
    if (this.remainingMs <= 0) {
      this.player.transitionToLocomotionState();
    }
  }

  public exit(): void {
    this.player.isDashInvulnerable = false;
    this.player.arcadeBody.setAllowGravity(true);
    this.player.arcadeBody.setVelocityX(
      this.player.inputFrame.moveDir * PLAYER_SPEED,
    );
  }
}

class PlayerAttackState implements IState {
  public readonly name = PLAYER_STATE.ATTACK;
  private readonly player: Player;
  private elapsedMs = 0;

  constructor(player: Player) {
    this.player = player;
  }

  public enter(): void {
    this.elapsedMs = 0;
    this.player.attackCooldownMs = PLAYER_ATTACK_COOLDOWN_MS;
    this.player.play('player_attack', true);
    this.player.beginSwing();
  }

  public update(_time: number, delta: number): void {
    this.elapsedMs += delta;

    // Vẫn cho phép điều hướng nhẹ trên không hoặc giảm trơn trên mặt đất khi chém
    if (this.player.isGrounded()) {
      this.player.applyHorizontalControl(0.45);
      if (this.player.tryConsumeBufferedJump()) return;
    } else {
      this.player.applyHorizontalControl(0.9);
    }

    if (this.elapsedMs >= PLAYER_ATTACK_DURATION_MS) {
      this.player.transitionToLocomotionState();
    }
  }

  public exit(): void {
    this.player.endSwing();
  }
}
