export const SCENE_KEYS = {
  BOOT: 'BootScene',
  PRELOAD: 'PreloadScene',
  GAME: 'GameScene',
  UI: 'UIScene',
} as const;

export const ASSET_KEYS = {
  ATLAS_CHARACTERS: 'characters',
  MAP_LEVEL1: 'level1',
  TILESET_NAME_IN_TILED: 'terrain',
  TILESET_IMAGE: 'terrain_img',
  BG_SKY: 'bg_sky',
  BG_MOUNTAINS: 'bg_mountains',
  BG_FOREST: 'bg_forest',
  AUDIO_SPRITE: 'game_audio',
} as const;

// Typography & HiDPI Text Rendering (Chống mờ/đứt nét dấu tiếng Việt khi bật pixelArt)
export const UI_FONT_FAMILY =
  '"Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, Roboto, sans-serif';
export const TEXT_HIDPI_RESOLUTION = 3;

// Scale Manager & Chế độ khung màn hình linh hoạt
export const GAME_WIDTH = 720;
export const GAME_HEIGHT = 1280;
export const WIDESCREEN_WIDTH = 1280;
export const WIDESCREEN_HEIGHT = 720;
export const FIT_LANDSCAPE_BASE_HEIGHT = 820;
export const TILE_SIZE = 32;

export type ViewportMode = 'fit-screen' | 'widescreen' | 'portrait';

export const VIEWPORT_MODE_LABELS: Readonly<Record<ViewportMode, string>> = {
  'fit-screen': 'VỪA MÀN',
  widescreen: '16:9 NGANG',
  portrait: '9:16 DỌC',
};

export const CAMERA_ZOOM_STEPS: readonly number[] = [
  1.0, 1.25, 1.5, 1.75, 2.0, 2.25,
];
export const DEFAULT_CAMERA_ZOOM = 1.5;

/**
 * Tính kích thước logic của Canvas dựa trên chế độ khung hình người chơi chọn
 * để Phaser.Scale.FIT + CENTER_BOTH luôn đặt khung game ở chính giữa màn hình.
 */
export function resolveViewportDimensions(mode: ViewportMode): {
  width: number;
  height: number;
} {
  if (mode === 'portrait') {
    return { width: GAME_WIDTH, height: GAME_HEIGHT };
  }
  if (mode === 'widescreen') {
    return { width: WIDESCREEN_WIDTH, height: WIDESCREEN_HEIGHT };
  }
  // Chế độ 'fit-screen': tự động khớp tỷ lệ cửa sổ trình duyệt thực tế
  const winW = typeof window !== 'undefined' ? Math.max(360, window.innerWidth) : WIDESCREEN_WIDTH;
  const winH = typeof window !== 'undefined' ? Math.max(480, window.innerHeight) : WIDESCREEN_HEIGHT;
  const aspect = winW / winH;

  if (aspect >= 1) {
    const height = FIT_LANDSCAPE_BASE_HEIGHT;
    const width = Math.round(Math.min(1720, Math.max(920, height * aspect)));
    return { width, height };
  }
  const width = GAME_WIDTH;
  const height = Math.round(Math.min(1560, Math.max(980, width / Math.max(0.42, aspect))));
  return { width, height };
}

// World Map Dimensions (80 x 48 tiles = 2560 x 1536 px, 2x2 Room Grid)
export const ROOM_WIDTH_PX = 40 * TILE_SIZE; // 1280 px
export const ROOM_HEIGHT_PX = 24 * TILE_SIZE; // 768 px

export type RoomId = 1 | 2 | 3 | 4;

export const ROOM_NAMES: Readonly<Record<RoomId, string>> = {
  1: '01 · Thung lũng',
  2: '02 · Vách đá',
  3: '03 · Sườn núi',
  4: '04 · Đỉnh núi',
};

// Camera Settings (Trang 5 & Phỏng vấn thiết kế)
export const CAMERA_ZOOM = DEFAULT_CAMERA_ZOOM;
export const CAMERA_LERP_X = 0.1;
export const CAMERA_LERP_Y = 0.1;

// Arcade Physics & Player Feel (Trang 6: hai khoảng 100 ms)
export const GRAVITY_Y = 1150;
export const MAX_FALL_SPEED = 620;

export const PLAYER_SPEED = 225;
export const PLAYER_JUMP_VELOCITY = -515;
export const PLAYER_JUMP_CUT_MULTIPLIER = 0.52;
export const COYOTE_TIME_MS = 100;
export const JUMP_BUFFER_MS = 100;

export const PLAYER_DASH_SPEED = 540;
export const PLAYER_DASH_DURATION_MS = 180;
export const PLAYER_DASH_COOLDOWN_MS = 520;

export const PLAYER_ATTACK_DURATION_MS = 220;
export const PLAYER_ATTACK_COOLDOWN_MS = 280;
export const PLAYER_ATTACK_RANGE_X = 36;
export const PLAYER_ATTACK_RANGE_Y = 28;

export const PLAYER_MAX_HP = 3;
export const PLAYER_HURT_INVULN_MS = 1000;
export const PLAYER_KNOCKBACK_X = 190;
export const PLAYER_KNOCKBACK_Y = -260;

// Patrol Enemy & Bullet Pool (Trang 7 - 8)
export const ENEMY_MAX_HP = 2;
export const ENEMY_PATROL_SPEED = 78;
export const BULLET_POOL_MAX = 200;
export const BULLET_LIFESPAN_MS = 2000;
export const BULLET_SPEED = 270;

// Shadow Boss 3 Phases & 4 States (Trang 6: Mục 4.2 & Capstone 2)
export const BOSS_MAX_HP = 9; // 3 giai đoạn: 9..7, 6..4, 3..1
export const BOSS_DETECT_RADIUS = 250;
export const BOSS_PATROL_SPEED = 72;
export const BOSS_CHASE_SPEED = 135;
export const BOSS_TELEGRAPH_MS = 500; // Nháy đỏ 0.5 giây chốt hướng trước khi lao
export const BOSS_CHARGE_SPEED_P1 = 420;
export const BOSS_CHARGE_SPEED_P2 = 470;
export const BOSS_CHARGE_SPEED_P3 = 510;
export const BOSS_CHARGE_DURATION_MS = 430;
export const BOSS_COOLDOWN_P1_MS = 2000;
export const BOSS_COOLDOWN_P2_MS = 1100;
export const BOSS_COOLDOWN_P3_MS = 1350;

// Combat Juice / Hit Feedback (Trang 6: 60 ms hit-stop, 80 ms flash, 120 ms / 0.008 shake)
export const HIT_STOP_MS = 60;
export const HIT_FLASH_MS = 80;
export const CAMERA_SHAKE_MS = 120;
export const CAMERA_SHAKE_INTENSITY = 0.008;

// Scoring Table (Hình 1: 6 xu = 120; Hình 2: Quái = 50)
export const SCORE_COIN = 20;
export const SCORE_ENEMY = 50;
export const SCORE_BOSS = 500;

// Storage Key
export const SAVE_STORAGE_KEY = 'shadow_metroidvania_save_v1';
export const SAVE_SCHEMA_VERSION = 1;
