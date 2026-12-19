import Phaser from 'phaser';
import type { RoomId, ViewportMode } from '../config/constants';

export const GameEvents = {
  // 4 sự kiện gốc bắt buộc theo Mục 2.1 (Trang 7)
  SCORE_CHANGED: 'score:changed',
  PLAYER_HP_CHANGED: 'player:hp-changed',
  ENEMY_KILLED: 'enemy:killed',
  GAME_OVER: 'game:over',

  // Sự kiện điều phối song song GameScene <-> UIScene
  ROOM_CHANGED: 'room:changed',
  BOSS_STATUS_CHANGED: 'boss:status-changed',
  CHECKPOINT_SAVED: 'checkpoint:saved',
  GAME_VICTORY: 'game:victory',
  PAUSE_CHANGED: 'pause:changed',
  AUDIO_MUTE_CHANGED: 'audio:mute-changed',
  SESSION_COMMAND: 'session:command',
  DISPLAY_SETTINGS_CHANGED: 'display:settings-changed',
} as const;

export type SessionCommand =
  | 'start-new'
  | 'continue-save'
  | 'retry-checkpoint'
  | 'toggle-pause'
  | 'resume';

export interface EnemyKilledPayload {
  x: number;
  y: number;
  points: number;
  isBoss: boolean;
}

export interface GameOverPayload {
  score: number;
  hasCheckpoint: boolean;
}

export interface RoomChangedPayload {
  roomId: RoomId;
  roomName: string;
}

export interface BossStatusPayload {
  visible: boolean;
  hp: number;
  maxHp: number;
  phase: 1 | 2 | 3;
}

export interface CheckpointSavedPayload {
  roomId: RoomId;
  storageBlocked: boolean;
}

export interface GameVictoryPayload {
  score: number;
  coinsCollected: number;
  totalCoins: number;
}

export interface DisplaySettingsPayload {
  viewportMode: ViewportMode;
  cameraZoom: number;
}

export interface GameEventMap {
  [GameEvents.SCORE_CHANGED]: number;
  [GameEvents.PLAYER_HP_CHANGED]: number;
  [GameEvents.ENEMY_KILLED]: EnemyKilledPayload;
  [GameEvents.GAME_OVER]: GameOverPayload;
  [GameEvents.ROOM_CHANGED]: RoomChangedPayload;
  [GameEvents.BOSS_STATUS_CHANGED]: BossStatusPayload;
  [GameEvents.CHECKPOINT_SAVED]: CheckpointSavedPayload;
  [GameEvents.GAME_VICTORY]: GameVictoryPayload;
  [GameEvents.PAUSE_CHANGED]: boolean;
  [GameEvents.AUDIO_MUTE_CHANGED]: boolean;
  [GameEvents.SESSION_COMMAND]: SessionCommand;
  [GameEvents.DISPLAY_SETTINGS_CHANGED]: DisplaySettingsPayload;
}

type EventKey = keyof GameEventMap;
type EventListener<K extends EventKey> = (payload: GameEventMap[K]) => void;

class TypedEventBus {
  private readonly emitter = new Phaser.Events.EventEmitter();

  public on<K extends EventKey>(
    event: K,
    fn: EventListener<K>,
    context?: unknown,
  ): this {
    this.emitter.on(event, fn, context);
    return this;
  }

  public once<K extends EventKey>(
    event: K,
    fn: EventListener<K>,
    context?: unknown,
  ): this {
    this.emitter.once(event, fn, context);
    return this;
  }

  public off<K extends EventKey>(
    event: K,
    fn: EventListener<K>,
    context?: unknown,
  ): this {
    this.emitter.off(event, fn, context);
    return this;
  }

  public emit<K extends EventKey>(event: K, payload: GameEventMap[K]): boolean {
    return this.emitter.emit(event, payload);
  }
}

export const EventBus = new TypedEventBus();

/**
 * Bộ đệm trạng thái cần ảo dùng chung (cấp phát 1 lần duy nhất).
 * UIScene ghi trực tiếp và Player đọc trực tiếp mỗi khung hình -> 0 cấp phát rác trong update().
 */
export interface SharedVirtualInput {
  left: boolean;
  right: boolean;
  jumpHeld: boolean;
  jumpJustPressed: boolean;
  dashJustPressed: boolean;
  attackJustPressed: boolean;
}

export const VirtualInput: SharedVirtualInput = {
  left: false,
  right: false,
  jumpHeld: false,
  jumpJustPressed: false,
  dashJustPressed: false,
  attackJustPressed: false,
};

export function resetVirtualInput(): void {
  VirtualInput.left = false;
  VirtualInput.right = false;
  VirtualInput.jumpHeld = false;
  VirtualInput.jumpJustPressed = false;
  VirtualInput.dashJustPressed = false;
  VirtualInput.attackJustPressed = false;
}
