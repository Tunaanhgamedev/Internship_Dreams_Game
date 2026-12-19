import {
  CAMERA_ZOOM_STEPS,
  DEFAULT_CAMERA_ZOOM,
  PLAYER_MAX_HP,
  SAVE_SCHEMA_VERSION,
  SAVE_STORAGE_KEY,
  type RoomId,
  type ViewportMode,
} from '../config/constants';

export interface SaveData {
  version: number;
  hasProgress: boolean;
  roomId: RoomId;
  checkpointX: number;
  checkpointY: number;
  score: number;
  hp: number;
  collectedCoins: string[];
  bossDefeated: boolean;
  muted: boolean;
  viewportMode: ViewportMode;
  cameraZoom: number;
}

export interface SaveWriteResult {
  ok: boolean;
  storageBlocked: boolean;
}

function createDefaultSave(
  muted = false,
  viewportMode: ViewportMode = 'fit-screen',
  cameraZoom = DEFAULT_CAMERA_ZOOM,
): SaveData {
  return {
    version: SAVE_SCHEMA_VERSION,
    hasProgress: false,
    roomId: 1,
    checkpointX: 0,
    checkpointY: 0,
    score: 0,
    hp: PLAYER_MAX_HP,
    collectedCoins: [],
    bossDefeated: false,
    muted,
    viewportMode,
    cameraZoom,
  };
}

function isValidRoomId(val: unknown): val is RoomId {
  return val === 1 || val === 2 || val === 3 || val === 4;
}

function isValidViewportMode(val: unknown): val is ViewportMode {
  return val === 'fit-screen' || val === 'widescreen' || val === 'portrait';
}

function sanitizeCameraZoom(val: unknown): number {
  if (typeof val !== 'number' || !Number.isFinite(val)) {
    return DEFAULT_CAMERA_ZOOM;
  }
  const minZ = CAMERA_ZOOM_STEPS[0];
  const maxZ = CAMERA_ZOOM_STEPS[CAMERA_ZOOM_STEPS.length - 1];
  return Math.max(minZ, Math.min(maxZ, Number(val.toFixed(2))));
}

function parseAndValidate(raw: string | null): SaveData | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return null;
    }
    const rec = parsed as Record<string, unknown>;
    if (
      rec.version !== SAVE_SCHEMA_VERSION ||
      typeof rec.hasProgress !== 'boolean' ||
      !isValidRoomId(rec.roomId) ||
      typeof rec.checkpointX !== 'number' ||
      !Number.isFinite(rec.checkpointX) ||
      typeof rec.checkpointY !== 'number' ||
      !Number.isFinite(rec.checkpointY) ||
      typeof rec.score !== 'number' ||
      !Number.isFinite(rec.score) ||
      typeof rec.hp !== 'number' ||
      !Number.isFinite(rec.hp) ||
      !Array.isArray(rec.collectedCoins) ||
      typeof rec.bossDefeated !== 'boolean' ||
      typeof rec.muted !== 'boolean'
    ) {
      return null;
    }

    const cleanCoins: string[] = [];
    for (let i = 0; i < rec.collectedCoins.length; i++) {
      const item = rec.collectedCoins[i];
      if (typeof item === 'string' && item.length > 0) {
        cleanCoins.push(item);
      }
    }

    const viewportMode = isValidViewportMode(rec.viewportMode)
      ? rec.viewportMode
      : 'fit-screen';
    const cameraZoom = sanitizeCameraZoom(rec.cameraZoom);

    return {
      version: SAVE_SCHEMA_VERSION,
      hasProgress: rec.hasProgress,
      roomId: rec.roomId,
      checkpointX: rec.checkpointX,
      checkpointY: rec.checkpointY,
      score: Math.max(0, Math.floor(rec.score)),
      hp: Math.max(1, Math.min(PLAYER_MAX_HP, Math.floor(rec.hp))),
      collectedCoins: cleanCoins,
      bossDefeated: rec.bossDefeated,
      muted: rec.muted,
      viewportMode,
      cameraZoom,
    };
  } catch {
    return null;
  }
}

/**
 * Đọc và ghi localStorage an toàn theo Trang 7, đồng thời ghi nhớ
 * chế độ khung màn hình (Vừa màn / 16:9 / 9:16) và mức thu phóng Camera của người chơi.
 */
class SaveSystem {
  private cache: SaveData = createDefaultSave();
  private storageBlocked = false;

  public load(): SaveData {
    try {
      const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
      const valid = parseAndValidate(raw);
      if (valid) {
        this.cache = valid;
      } else {
        this.cache = createDefaultSave(
          this.cache.muted,
          this.cache.viewportMode,
          this.cache.cameraZoom,
        );
      }
    } catch {
      this.storageBlocked = true;
      this.cache = createDefaultSave(
        this.cache.muted,
        this.cache.viewportMode,
        this.cache.cameraZoom,
      );
    }
    return this.cache;
  }

  public getCurrent(): SaveData {
    return this.cache;
  }

  public hasSavedGame(): boolean {
    return this.cache.hasProgress;
  }

  public isStorageBlocked(): boolean {
    return this.storageBlocked;
  }

  public saveProgress(patch: {
    roomId: RoomId;
    checkpointX: number;
    checkpointY: number;
    score: number;
    hp: number;
    collectedCoins: Iterable<string>;
    bossDefeated: boolean;
    muted: boolean;
  }): SaveWriteResult {
    this.cache = {
      ...this.cache,
      version: SAVE_SCHEMA_VERSION,
      hasProgress: true,
      roomId: patch.roomId,
      checkpointX: Math.round(patch.checkpointX),
      checkpointY: Math.round(patch.checkpointY),
      score: Math.max(0, Math.floor(patch.score)),
      hp: Math.max(1, Math.min(PLAYER_MAX_HP, Math.floor(patch.hp))),
      collectedCoins: Array.from(patch.collectedCoins),
      bossDefeated: patch.bossDefeated,
      muted: patch.muted,
    };
    return this.persistToDisk();
  }

  public saveMutePreference(muted: boolean): SaveWriteResult {
    this.cache = {
      ...this.cache,
      muted,
    };
    return this.persistToDisk();
  }

  public saveDisplaySettings(
    viewportMode: ViewportMode,
    cameraZoom: number,
  ): SaveWriteResult {
    this.cache = {
      ...this.cache,
      viewportMode,
      cameraZoom: sanitizeCameraZoom(cameraZoom),
    };
    return this.persistToDisk();
  }

  public resetProgress(muted: boolean): SaveWriteResult {
    this.cache = createDefaultSave(
      muted,
      this.cache.viewportMode,
      this.cache.cameraZoom,
    );
    return this.persistToDisk();
  }

  private persistToDisk(): SaveWriteResult {
    try {
      window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(this.cache));
      this.storageBlocked = false;
      return { ok: true, storageBlocked: false };
    } catch {
      this.storageBlocked = true;
      return { ok: false, storageBlocked: true };
    }
  }
}

export const SaveManager = new SaveSystem();
