import Phaser from 'phaser';
import VirtualJoyStick from 'phaser3-rex-plugins/plugins/virtualjoystick.js';
import {
  ASSET_KEYS,
  BOSS_MAX_HP,
  CAMERA_ZOOM_STEPS,
  PLAYER_MAX_HP,
  ROOM_NAMES,
  SCENE_KEYS,
  TEXT_HIDPI_RESOLUTION,
  UI_FONT_FAMILY,
  VIEWPORT_MODE_LABELS,
  resolveViewportDimensions,
  type RoomId,
  type ViewportMode,
} from '../config/constants';
import {
  EventBus,
  GameEvents,
  VirtualInput,
  resetVirtualInput,
  type BossStatusPayload,
  type CheckpointSavedPayload,
  type EnemyKilledPayload,
  type GameOverPayload,
  type GameVictoryPayload,
  type RoomChangedPayload,
  type SessionCommand,
} from '../core/EventBus';
import { AudioManager } from '../systems/AudioManager';
import { SaveManager } from '../systems/SaveManager';

interface ModalButton {
  container: Phaser.GameObjects.Container;
  bg: Phaser.GameObjects.Rectangle;
  label: Phaser.GameObjects.Text;
  setEnabled: (enabled: boolean) => void;
}

interface CrispTextOptions {
  fontSize?: string;
  color?: string;
  align?: 'left' | 'center' | 'right';
  lineSpacing?: number;
  strokeThickness?: number;
}

const VIEWPORT_CYCLE: readonly ViewportMode[] = [
  'fit-screen',
  'widescreen',
  'portrait',
];

/**
 * UIScene: Giao diện chạy song song với GameScene.
 * - Toàn bộ văn bản tiếng Việt kết xuất HiDPI (resolution: 3, font Segoe UI Bold, viền tối sắc nét).
 * - Đáp ứng linh hoạt mọi kích thước khung hình (Vừa màn / 16:9 / 9:16 / Fullscreen).
 * - Tích hợp thanh công cụ Thu phóng Camera (- / %) / +), đổi Khung màn hình và Toàn màn hình ngay trên HUD.
 */
export class UIScene extends Phaser.Scene {
  // Khối HUD góc trên trái
  private leftHudContainer!: Phaser.GameObjects.Container;
  private readonly heartIcons: Phaser.GameObjects.Image[] = [];
  private scoreText!: Phaser.GameObjects.Text;
  private roomLabelText!: Phaser.GameObjects.Text;

  // Khối Minimap 4 phòng
  private minimapContainer!: Phaser.GameObjects.Container;
  private readonly minimapCells: Record<RoomId, Phaser.GameObjects.Rectangle> =
    {} as Record<RoomId, Phaser.GameObjects.Rectangle>;
  private readonly visitedRooms = new Set<RoomId>([1]);
  private minimapPlayerDot!: Phaser.GameObjects.Arc;
  private minimapBossSkull!: Phaser.GameObjects.Image;

  // Khối nút công cụ nhanh (Âm thanh, Cần ảo, Tạm dừng) - đặt depth 60 để bấm được cả trên màn Start
  private quickToolsContainer!: Phaser.GameObjects.Container;
  private muteIcon!: Phaser.GameObjects.Image;
  private touchToggleBg!: Phaser.GameObjects.Rectangle;

  // Thanh điều khiển Thu Phóng & Chế Độ Khung Màn Hình (depth 60 - hoạt động mọi lúc)
  private displayBarContainer!: Phaser.GameObjects.Container;
  private zoomValueText!: Phaser.GameObjects.Text;
  private viewportModeText!: Phaser.GameObjects.Text;
  private fullscreenBtnText!: Phaser.GameObjects.Text;

  private viewportMode: ViewportMode = 'fit-screen';
  private cameraZoom = 1.5;

  // Thanh máu Boss 3 khúc (3 giai đoạn x 3 HP)
  private bossBarContainer!: Phaser.GameObjects.Container;
  private bossTitleText!: Phaser.GameObjects.Text;
  private readonly bossSegmentFills: Phaser.GameObjects.Rectangle[] = [];

  // Thông báo Toast dùng lại (0 cấp phát mới khi chơi)
  private toastContainer!: Phaser.GameObjects.Container;
  private toastText!: Phaser.GameObjects.Text;
  private toastRemainingMs = 0;

  // 4 Màn hình phủ tạo sẵn 1 lần duy nhất
  private overlayBackdrop!: Phaser.GameObjects.Rectangle;
  private startOverlay!: Phaser.GameObjects.Container;
  private continueBtn!: ModalButton;
  private savedInfoText!: Phaser.GameObjects.Text;

  private pauseOverlay!: Phaser.GameObjects.Container;
  private gameOverOverlay!: Phaser.GameObjects.Container;
  private gameOverScoreText!: Phaser.GameObjects.Text;
  private gameOverRetryBtn!: ModalButton;

  private victoryOverlay!: Phaser.GameObjects.Container;
  private victorySummaryText!: Phaser.GameObjects.Text;

  // Cần ảo cảm ứng (phaser3-rex-plugins VirtualJoyStick + 3 nút hành động phải)
  private virtualJoystick: VirtualJoyStick | null = null;
  private joystickVisualContainer!: Phaser.GameObjects.Container;
  private rightTouchButtonsContainer!: Phaser.GameObjects.Container;
  private touchControlsVisible = false;

  private readonly onWindowResize = (): void => {
    if (this.viewportMode === 'fit-screen') {
      const dims = resolveViewportDimensions('fit-screen');
      if (
        Math.abs(this.scale.width - dims.width) > 2 ||
        Math.abs(this.scale.height - dims.height) > 2
      ) {
        this.scale.setGameSize(dims.width, dims.height);
        return;
      }
    }
    this.scale.refresh();
    this.relayoutUi();
  };

  private readonly onDisplayShortcutKey = (ev: KeyboardEvent): void => {
    if (ev.repeat) return;
    if (ev.key === '-' || ev.key === '_') {
      this.stepCameraZoom(-1);
    } else if (ev.key === '=' || ev.key === '+') {
      this.stepCameraZoom(1);
    } else if (ev.key === 'v' || ev.key === 'V') {
      this.cycleViewportMode();
    } else if (ev.key === 'f' || ev.key === 'F') {
      this.toggleFullscreenMode();
    }
  };

  constructor() {
    super(SCENE_KEYS.UI);
  }

  public create(): void {
    this.heartIcons.length = 0;
    this.bossSegmentFills.length = 0;
    this.visitedRooms.clear();
    this.visitedRooms.add(1);
    this.toastRemainingMs = 0;

    const saved = SaveManager.getCurrent();
    this.viewportMode = saved.viewportMode;
    this.cameraZoom = saved.cameraZoom;

    this.buildTopHud();
    this.buildDisplayAndZoomToolbar();
    this.buildBossHealthBar();
    this.buildReusableToast();
    this.buildVirtualTouchControls();
    this.buildModalOverlays();

    // Bật sẵn Cần ảo nếu thiết bị hỗ trợ cảm ứng (Mục 5.1)
    const isTouchDevice =
      this.sys.game.device.input.touch ||
      (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
    this.setTouchControlsVisible(isTouchDevice);

    this.registerEventBusListeners();
    this.syncDisplayToolbarLabels();
    this.relayoutUi();
    this.showStartScreen();
  }

  public override update(_time: number, delta: number): void {
    if (this.touchControlsVisible && this.virtualJoystick) {
      VirtualInput.left = this.virtualJoystick.left;
      VirtualInput.right = this.virtualJoystick.right;
    } else {
      VirtualInput.left = false;
      VirtualInput.right = false;
    }

    if (this.toastRemainingMs > 0) {
      this.toastRemainingMs -= delta;
      if (this.toastRemainingMs <= 0) {
        this.toastContainer.setVisible(false);
      } else if (this.toastRemainingMs < 350) {
        this.toastContainer.setAlpha(this.toastRemainingMs / 350);
      }
    }
  }

  /**
   * Tạo đối tượng chữ tiếng Việt độ phân giải cao (HiDPI 3x), font nét dày,
   * đủ đệm trên/dưới cho dấu mũ tiếng Việt và viền tối tương phản cao (> 7:1).
   */
  private makeCrispText(
    x: number,
    y: number,
    content: string,
    opts: CrispTextOptions = {},
  ): Phaser.GameObjects.Text {
    return this.add.text(x, y, content, {
      fontFamily: UI_FONT_FAMILY,
      fontSize: opts.fontSize ?? '16px',
      fontStyle: 'bold',
      color: opts.color ?? '#f8fafc',
      align: opts.align ?? 'left',
      lineSpacing: opts.lineSpacing ?? 6,
      stroke: '#050811',
      strokeThickness: opts.strokeThickness ?? 3,
      resolution: TEXT_HIDPI_RESOLUTION,
      padding: { left: 6, right: 6, top: 6, bottom: 6 },
    });
  }

  // ==========================================================================
  // 1. Top HUD: Hearts, Score, 4-Room Minimap & Quick Action Buttons
  // ==========================================================================
  private buildTopHud(): void {
    // A. Khối HUD trái (290 x 86)
    this.leftHudContainer = this.add.container(16, 14).setDepth(30);
    const hudBg = this.add
      .rectangle(0, 0, 292, 86, 0x0d1322, 0.92)
      .setOrigin(0, 0)
      .setStrokeStyle(2, 0x2c3e66);
    this.leftHudContainer.add(hudBg);

    for (let i = 0; i < PLAYER_MAX_HP; i++) {
      const heart = this.add
        .image(28 + i * 38, 27, ASSET_KEYS.ATLAS_CHARACTERS, 'heart_full')
        .setScale(1.45);
      this.heartIcons.push(heart);
      this.leftHudContainer.add(heart);
    }

    this.scoreText = this.makeCrispText(144, 12, 'SCORE: 0', {
      fontSize: '20px',
      color: '#fbbf24',
      strokeThickness: 3.5,
    });

    this.roomLabelText = this.makeCrispText(14, 51, ROOM_NAMES[1], {
      fontSize: '15px',
      color: '#7dd3fc',
    });

    this.leftHudContainer.add([this.scoreText, this.roomLabelText]);

    // B. Khối Minimap 2x2 bốn phòng (200 x 86)
    this.minimapContainer = this.add.container(320, 14).setDepth(30);
    const mapCard = this.add
      .rectangle(0, 0, 200, 86, 0x0d1322, 0.92)
      .setOrigin(0, 0)
      .setStrokeStyle(2, 0x2c3e66);

    const mapTitle = this.makeCrispText(10, 3, 'BẢN ĐỒ 4 PHÒNG', {
      fontSize: '12px',
      color: '#cbd5e1',
      strokeThickness: 2.5,
    });

    const cellW = 64;
    const cellH = 23;
    const leftColX = 52;
    const rightColX = 144;
    const topRowY = 39;
    const botRowY = 69;

    const bridgeTop = this.add.rectangle((leftColX + rightColX) * 0.5, topRowY, 28, 4, 0x475569);
    const bridgeBot = this.add.rectangle((leftColX + rightColX) * 0.5, botRowY, 28, 4, 0x475569);
    const bridgeVert = this.add.rectangle(rightColX + 14, (topRowY + botRowY) * 0.5, 4, 12, 0x475569);

    this.minimapContainer.add([mapCard, mapTitle, bridgeTop, bridgeBot, bridgeVert]);

    const cellCoords: Readonly<Record<RoomId, { x: number; y: number; code: string }>> = {
      4: { x: leftColX, y: topRowY, code: '04' },
      3: { x: rightColX, y: topRowY, code: '03' },
      1: { x: leftColX, y: botRowY, code: '01' },
      2: { x: rightColX, y: botRowY, code: '02' },
    };

    for (const rid of [1, 2, 3, 4] as const) {
      const c = cellCoords[rid];
      const rect = this.add
        .rectangle(c.x, c.y, cellW, cellH, 0x1e293b)
        .setStrokeStyle(1.5, 0x334155);
      this.minimapCells[rid] = rect;

      const roomNum = this.makeCrispText(c.x - 27, c.y - 11, c.code, {
        fontSize: '12px',
        color: '#f1f5f9',
        strokeThickness: 2.5,
      });
      this.minimapContainer.add([rect, roomNum]);
    }

    this.minimapBossSkull = this.add
      .image(cellCoords[4].x + 14, cellCoords[4].y, ASSET_KEYS.ATLAS_CHARACTERS, 'icon_skull')
      .setScale(1.05);

    this.minimapPlayerDot = this.add.circle(
      cellCoords[1].x + 12,
      cellCoords[1].y,
      4.5,
      0xfbbf24,
    );
    this.minimapContainer.add([this.minimapBossSkull, this.minimapPlayerDot]);
    this.highlightMinimapRoom(1);

    // C. Khối 3 nút công cụ nhanh (Âm thanh, Cần ảo, Tạm dừng) - depth 60
    this.quickToolsContainer = this.add.container(0, 14).setDepth(60);

    this.addQuickIconButton(27, 43, 'icon_sound_on', (img) => {
      this.muteIcon = img;
      this.syncMuteIcon();
    }, () => {
      const muted = AudioManager.toggleMute();
      SaveManager.saveMutePreference(muted);
      this.syncMuteIcon();
    });

    this.addQuickIconButton(89, 43, 'icon_gamepad', (_img, bg) => {
      this.touchToggleBg = bg;
    }, () => {
      this.setTouchControlsVisible(!this.touchControlsVisible);
    });

    this.addQuickIconButton(151, 43, 'icon_pause', undefined, () => {
      EventBus.emit(GameEvents.SESSION_COMMAND, 'toggle-pause');
    });
  }

  private addQuickIconButton(
    localX: number,
    localY: number,
    frameName: string,
    onCreated: ((icon: Phaser.GameObjects.Image, bg: Phaser.GameObjects.Rectangle) => void) | undefined,
    onClick: () => void,
  ): void {
    const bg = this.add
      .rectangle(localX, localY, 54, 54, 0x131b2e, 0.94)
      .setStrokeStyle(2, 0x2c3e66)
      .setInteractive({ useHandCursor: true });

    const icon = this.add
      .image(localX, localY, ASSET_KEYS.ATLAS_CHARACTERS, frameName)
      .setScale(1.35);

    bg.on(Phaser.Input.Events.POINTER_OVER, () => {
      bg.setStrokeStyle(2, 0x38bdf8);
    });
    bg.on(Phaser.Input.Events.POINTER_OUT, () => {
      const isActiveGamepad =
        bg === this.touchToggleBg && this.touchControlsVisible;
      bg.setStrokeStyle(2, isActiveGamepad ? 0x38bdf8 : 0x2c3e66);
    });
    bg.on(Phaser.Input.Events.POINTER_DOWN, () => {
      onClick();
    });

    this.quickToolsContainer.add([bg, icon]);
    if (onCreated) {
      onCreated(icon, bg);
    }
  }

  // ==========================================================================
  // 2. Thanh Công Cụ Thu Phóng & Đổi Chế Độ Khung Hình (Depth 60)
  // ==========================================================================
  private buildDisplayAndZoomToolbar(): void {
    // Tổng bề rộng thanh: 416 px, cao 46 px
    this.displayBarContainer = this.add.container(0, 0).setDepth(60);

    const panel = this.add
      .rectangle(0, 0, 424, 48, 0x0d1322, 0.94)
      .setOrigin(0, 0)
      .setStrokeStyle(2, 0x2c3e66);
    this.displayBarContainer.add(panel);

    // Nút Thu nhỏ [-]
    const minusBtn = this.createSmallPillButton(28, 24, 38, 34, '−', 0x1e293b, () => {
      this.stepCameraZoom(-1);
    });

    // Hiển thị % Zoom
    this.zoomValueText = this.makeCrispText(88, 24, '150%', {
      fontSize: '15px',
      color: '#fbbf24',
      align: 'center',
    }).setOrigin(0.5);

    // Nút Phóng to [+]
    const plusBtn = this.createSmallPillButton(148, 24, 38, 34, '+', 0x1e293b, () => {
      this.stepCameraZoom(1);
    });

    // Nút chuyển chế độ khung hình: VỪA MÀN / 16:9 NGANG / 9:16 DỌC
    const modeBg = this.add
      .rectangle(244, 24, 128, 34, 0x0284c7, 0.92)
      .setStrokeStyle(1.5, 0x7dd3fc)
      .setInteractive({ useHandCursor: true });
    this.viewportModeText = this.makeCrispText(244, 24, 'VỪA MÀN', {
      fontSize: '14px',
      color: '#ffffff',
      align: 'center',
    }).setOrigin(0.5);

    modeBg.on(Phaser.Input.Events.POINTER_OVER, () => modeBg.setStrokeStyle(2, 0xfbbf24));
    modeBg.on(Phaser.Input.Events.POINTER_OUT, () => modeBg.setStrokeStyle(1.5, 0x7dd3fc));
    modeBg.on(Phaser.Input.Events.POINTER_DOWN, () => {
      this.cycleViewportMode();
    });

    // Nút Toàn màn hình (Fullscreen)
    const fsBg = this.add
      .rectangle(366, 24, 98, 34, 0x334155, 0.94)
      .setStrokeStyle(1.5, 0x94a3b8)
      .setInteractive({ useHandCursor: true });
    this.fullscreenBtnText = this.makeCrispText(366, 24, 'TOÀN MÀN', {
      fontSize: '13px',
      color: '#f8fafc',
      align: 'center',
    }).setOrigin(0.5);

    fsBg.on(Phaser.Input.Events.POINTER_OVER, () => fsBg.setStrokeStyle(2, 0x38bdf8));
    fsBg.on(Phaser.Input.Events.POINTER_OUT, () => fsBg.setStrokeStyle(1.5, 0x94a3b8));
    fsBg.on(Phaser.Input.Events.POINTER_DOWN, () => {
      this.toggleFullscreenMode();
    });

    this.displayBarContainer.add([
      minusBtn,
      this.zoomValueText,
      plusBtn,
      modeBg,
      this.viewportModeText,
      fsBg,
      this.fullscreenBtnText,
    ]);
  }

  private createSmallPillButton(
    x: number,
    y: number,
    w: number,
    h: number,
    caption: string,
    fillHex: number,
    onClick: () => void,
  ): Phaser.GameObjects.Container {
    const c = this.add.container(x, y);
    const bg = this.add
      .rectangle(0, 0, w, h, fillHex, 0.95)
      .setStrokeStyle(1.5, 0x475569)
      .setInteractive({ useHandCursor: true });
    const txt = this.makeCrispText(0, 0, caption, {
      fontSize: '20px',
      color: '#f8fafc',
      align: 'center',
    }).setOrigin(0.5);

    bg.on(Phaser.Input.Events.POINTER_OVER, () => bg.setStrokeStyle(2, 0x38bdf8));
    bg.on(Phaser.Input.Events.POINTER_OUT, () => bg.setStrokeStyle(1.5, 0x475569));
    bg.on(Phaser.Input.Events.POINTER_DOWN, onClick);

    c.add([bg, txt]);
    return c;
  }

  private stepCameraZoom(deltaStep: -1 | 1): void {
    let bestIdx = 0;
    let bestDiff = Number.POSITIVE_INFINITY;
    for (let i = 0; i < CAMERA_ZOOM_STEPS.length; i++) {
      const diff = Math.abs(CAMERA_ZOOM_STEPS[i] - this.cameraZoom);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
    }
    const nextIdx = Phaser.Math.Clamp(
      bestIdx + deltaStep,
      0,
      CAMERA_ZOOM_STEPS.length - 1,
    );
    const nextZoom = CAMERA_ZOOM_STEPS[nextIdx];
    if (nextZoom === this.cameraZoom) {
      return;
    }
    this.cameraZoom = nextZoom;
    this.applyAndPersistDisplaySettings(false);
  }

  private cycleViewportMode(): void {
    const idx = VIEWPORT_CYCLE.indexOf(this.viewportMode);
    const nextMode = VIEWPORT_CYCLE[(idx + 1) % VIEWPORT_CYCLE.length];
    this.viewportMode = nextMode;
    this.applyAndPersistDisplaySettings(true);
    this.showToast(
      `CHẾ ĐỘ KHUNG HÌNH: ${VIEWPORT_MODE_LABELS[nextMode]}`,
      0x38bdf8,
    );
  }

  private toggleFullscreenMode(): void {
    if (this.scale.isFullscreen) {
      this.scale.stopFullscreen();
    } else {
      this.scale.startFullscreen();
    }
  }

  private applyAndPersistDisplaySettings(resizeViewport: boolean): void {
    SaveManager.saveDisplaySettings(this.viewportMode, this.cameraZoom);
    this.syncDisplayToolbarLabels();

    if (resizeViewport) {
      const dims = resolveViewportDimensions(this.viewportMode);
      this.scale.setGameSize(dims.width, dims.height);
    }

    EventBus.emit(GameEvents.DISPLAY_SETTINGS_CHANGED, {
      viewportMode: this.viewportMode,
      cameraZoom: this.cameraZoom,
    });
    this.relayoutUi();
  }

  private syncDisplayToolbarLabels(): void {
    this.zoomValueText.setText(`${Math.round(this.cameraZoom * 100)}%`);
    this.viewportModeText.setText(VIEWPORT_MODE_LABELS[this.viewportMode]);
    this.fullscreenBtnText.setText(
      this.scale.isFullscreen ? 'THOÁT FULL' : 'TOÀN MÀN',
    );
  }

  // ==========================================================================
  // 3. Boss 3-Phase Segmented Health Bar & Toast
  // ==========================================================================
  private buildBossHealthBar(): void {
    this.bossBarContainer = this.add
      .container(this.scale.width * 0.5, 146)
      .setDepth(30)
      .setVisible(false);

    const panel = this.add
      .rectangle(0, 0, 524, 58, 0x0d111f, 0.94)
      .setStrokeStyle(2, 0x9f1239);

    this.bossTitleText = this.makeCrispText(
      0,
      -14,
      'SHADOW WARDEN · GIAI ĐOẠN 1/3',
      {
        fontSize: '15px',
        color: '#fda4af',
        align: 'center',
      },
    ).setOrigin(0.5);

    this.bossBarContainer.add([panel, this.bossTitleText]);

    const segW = 152;
    const gap = 10;
    const totalW = segW * 3 + gap * 2;
    const startLeft = -totalW * 0.5;

    for (let s = 0; s < 3; s++) {
      const sx = startLeft + s * (segW + gap);
      const track = this.add
        .rectangle(sx, 12, segW, 14, 0x1e293b)
        .setOrigin(0, 0.5)
        .setStrokeStyle(1, 0x475569);
      const fill = this.add
        .rectangle(sx + 1, 12, segW - 2, 12, 0xe11d48)
        .setOrigin(0, 0.5);
      this.bossSegmentFills.push(fill);
      this.bossBarContainer.add([track, fill]);
    }
  }

  private buildReusableToast(): void {
    this.toastContainer = this.add
      .container(this.scale.width * 0.5, 208)
      .setDepth(65)
      .setVisible(false);

    const bg = this.add
      .rectangle(0, 0, 500, 44, 0x0f172a, 0.95)
      .setStrokeStyle(2, 0x38bdf8);

    this.toastText = this.makeCrispText(0, 0, '', {
      fontSize: '15px',
      color: '#e0f2fe',
      align: 'center',
    }).setOrigin(0.5);

    this.toastContainer.add([bg, this.toastText]);
  }

  private showToast(message: string, borderHex = 0x38bdf8): void {
    const bg = this.toastContainer.list[0] as Phaser.GameObjects.Rectangle;
    bg.setStrokeStyle(2, borderHex);
    this.toastText.setText(message);
    this.toastContainer.setAlpha(1);
    this.toastContainer.setVisible(true);
    this.toastRemainingMs = 2400;
  }

  // ==========================================================================
  // 4. Rex VirtualJoyStick + 3 Action Touch Buttons (Responsive Bottom Corners)
  // ==========================================================================
  private buildVirtualTouchControls(): void {
    this.joystickVisualContainer = this.add.container(0, 0).setDepth(40);
    this.rightTouchButtonsContainer = this.add.container(0, 0).setDepth(40);

    const joyX = 126;
    const joyY = this.scale.height - 142;

    const baseCircle = this.add
      .circle(joyX, joyY, 64, 0x0f172a, 0.62)
      .setStrokeStyle(3, 0x38bdf8, 0.88);
    const thumbCircle = this.add
      .circle(joyX, joyY, 31, 0x38bdf8, 0.9)
      .setStrokeStyle(2, 0xe0f2fe, 1);

    this.virtualJoystick = new VirtualJoyStick(this, {
      x: joyX,
      y: joyY,
      radius: 62,
      base: baseCircle,
      thumb: thumbCircle,
      dir: 'left&right',
      forceMin: 12,
      fixed: true,
    });

    this.joystickVisualContainer.add([baseCircle, thumbCircle]);

    // Tọa độ tương đối tính từ góc dưới phải (0, 0) = (scale.width, scale.height)
    this.createTouchActionButton(
      -196,
      -114,
      44,
      0x16a34a,
      'NHẢY',
      () => {
        VirtualInput.jumpHeld = true;
        VirtualInput.jumpJustPressed = true;
      },
      () => {
        VirtualInput.jumpHeld = false;
      },
    );

    this.createTouchActionButton(
      -184,
      -222,
      40,
      0x0284c7,
      'LƯỚT',
      () => {
        VirtualInput.dashJustPressed = true;
      },
    );

    this.createTouchActionButton(
      -84,
      -168,
      44,
      0xe11d48,
      'CHÉM',
      () => {
        VirtualInput.attackJustPressed = true;
      },
    );
  }

  private createTouchActionButton(
    offsetX: number,
    offsetY: number,
    radius: number,
    accentColor: number,
    caption: string,
    onPress: () => void,
    onRelease?: () => void,
  ): void {
    const circle = this.add
      .circle(offsetX, offsetY, radius, 0x0f172a, 0.78)
      .setStrokeStyle(3, accentColor, 0.95)
      .setInteractive();

    const txt = this.makeCrispText(offsetX, offsetY, caption, {
      fontSize: '15px',
      color: '#f8fafc',
      align: 'center',
    }).setOrigin(0.5);

    circle.on(Phaser.Input.Events.POINTER_DOWN, () => {
      circle.setFillStyle(accentColor, 0.68);
      onPress();
    });

    const handleUp = (): void => {
      circle.setFillStyle(0x0f172a, 0.78);
      if (onRelease) {
        onRelease();
      }
    };

    circle.on(Phaser.Input.Events.POINTER_UP, handleUp);
    circle.on(Phaser.Input.Events.POINTER_OUT, handleUp);

    this.rightTouchButtonsContainer.add([circle, txt]);
  }

  private setTouchControlsVisible(visible: boolean): void {
    this.touchControlsVisible = visible;
    this.joystickVisualContainer.setVisible(visible);
    this.rightTouchButtonsContainer.setVisible(visible);
    if (this.virtualJoystick) {
      this.virtualJoystick.setEnable(visible);
      this.virtualJoystick.setVisible(visible);
    }
    if (this.touchToggleBg) {
      this.touchToggleBg.setStrokeStyle(2, visible ? 0x38bdf8 : 0x2c3e66);
    }
    if (!visible) {
      resetVirtualInput();
    }
  }

  // ==========================================================================
  // 5. Modal Screens (Start, Pause, Game Over, Victory - Crisp Vietnamese UI)
  // ==========================================================================
  private buildModalOverlays(): void {
    const cx = this.scale.width * 0.5;
    const cy = this.scale.height * 0.5;

    this.overlayBackdrop = this.add
      .rectangle(cx, cy, this.scale.width, this.scale.height, 0x05070d, 0.72)
      .setDepth(50)
      .setInteractive();

    // --- A. START OVERLAY ---
    this.startOverlay = this.add.container(cx, cy).setDepth(51);
    const startCard = this.add
      .rectangle(0, 0, 620, 590, 0x0f172a, 0.96)
      .setStrokeStyle(3, 0x38bdf8, 0.75);

    const badge = this.makeCrispText(0, -246, 'PHASER 3 · CAPSTONE EDITION', {
      fontSize: '15px',
      color: '#38bdf8',
      align: 'center',
    }).setOrigin(0.5);

    const title = this.makeCrispText(0, -198, 'SHADOW METROIDVANIA', {
      fontSize: '36px',
      color: '#ffffff',
      align: 'center',
      strokeThickness: 4.5,
    }).setOrigin(0.5);

    const subtitle = this.makeCrispText(
      0,
      -150,
      'Nhà Thám Hiểm Khăn Đỏ · Bốn Phòng Đỉnh Núi',
      {
        fontSize: '18px',
        color: '#fbbf24',
        align: 'center',
      },
    ).setOrigin(0.5);

    this.savedInfoText = this.makeCrispText(0, -108, '', {
      fontSize: '15px',
      color: '#cbd5e1',
      align: 'center',
    }).setOrigin(0.5);

    const newGameBtn = this.createModalButton(0, -44, 'CHƠI MỚI', 0xe11d48, () => {
      this.hideAllOverlays();
      this.visitedRooms.clear();
      this.visitedRooms.add(1);
      this.minimapBossSkull.setVisible(true);
      this.highlightMinimapRoom(1);
      this.sendSessionCommand('start-new');
    });

    this.continueBtn = this.createModalButton(
      0,
      26,
      'TIẾP TỤC TỪ BẢN LƯU',
      0x0284c7,
      () => {
        if (!SaveManager.hasSavedGame()) return;
        this.hideAllOverlays();
        this.sendSessionCommand('continue-save');
      },
    );

    const controlsBox = this.add
      .rectangle(0, 178, 556, 188, 0x090d16, 0.94)
      .setStrokeStyle(1.5, 0x2c3e66);

    const controlsHeading = this.makeCrispText(
      0,
      106,
      'HƯỚNG DẪN ĐIỀU KHIỂN & THU PHÓNG',
      {
        fontSize: '15px',
        color: '#7dd3fc',
        align: 'center',
      },
    ).setOrigin(0.5);

    const controlsLeftCol = this.makeCrispText(
      -254,
      130,
      [
        'Mũi tên Trái/Phải (A / D)',
        'Phím SPACE (hoặc W)',
        'Phím SHIFT (hoặc L)',
        'Phím J (hoặc K)',
        'Phím − / + · V · F · ESC',
      ].join('\n'),
      {
        fontSize: '15px',
        color: '#fbbf24',
        lineSpacing: 7,
      },
    );

    const controlsRightCol = this.makeCrispText(
      -22,
      130,
      [
        ': Chạy qua thung lũng',
        ': Nhảy (Coyote & Buffer 100ms)',
        ': Lướt gió xuyên đòn (180ms)',
        ': Chém kiếm cận chiến',
        ': Thu phóng · Đổi khung · Toàn màn · Dừng',
      ].join('\n'),
      {
        fontSize: '15px',
        color: '#f1f5f9',
        lineSpacing: 7,
      },
    );

    this.startOverlay.add([
      startCard,
      badge,
      title,
      subtitle,
      this.savedInfoText,
      newGameBtn.container,
      this.continueBtn.container,
      controlsBox,
      controlsHeading,
      controlsLeftCol,
      controlsRightCol,
    ]);

    // --- B. PAUSE OVERLAY ---
    this.pauseOverlay = this.add.container(cx, cy).setDepth(51).setVisible(false);
    const pauseCard = this.add
      .rectangle(0, 0, 510, 396, 0x0f172a, 0.96)
      .setStrokeStyle(3, 0x38bdf8);
    const pauseTitle = this.makeCrispText(0, -132, 'TẠM DỪNG TRÒ CHƠI', {
      fontSize: '30px',
      color: '#ffffff',
      align: 'center',
      strokeThickness: 4,
    }).setOrigin(0.5);

    const resumeBtn = this.createModalButton(
      0,
      -42,
      'TIẾP TỤC CHƠI (ESC)',
      0x16a34a,
      () => {
        this.sendSessionCommand('resume');
      },
    );
    const retryPauseBtn = this.createModalButton(
      0,
      30,
      'VỀ ĐIỂM LƯU GẦN NHẤT',
      0x0284c7,
      () => {
        this.hideAllOverlays();
        this.sendSessionCommand('retry-checkpoint');
      },
    );
    const restartPauseBtn = this.createModalButton(
      0,
      102,
      'CHƠI MỚI TỪ ĐẦU',
      0x475569,
      () => {
        this.hideAllOverlays();
        this.sendSessionCommand('start-new');
      },
    );

    this.pauseOverlay.add([
      pauseCard,
      pauseTitle,
      resumeBtn.container,
      retryPauseBtn.container,
      restartPauseBtn.container,
    ]);

    // --- C. GAME OVER OVERLAY ---
    this.gameOverOverlay = this.add.container(cx, cy).setDepth(51).setVisible(false);
    const goCard = this.add
      .rectangle(0, 0, 520, 380, 0x160b14, 0.96)
      .setStrokeStyle(3, 0xe11d48);
    const goTitle = this.makeCrispText(0, -124, 'GAME OVER', {
      fontSize: '36px',
      color: '#f43f5e',
      align: 'center',
      strokeThickness: 4.5,
    }).setOrigin(0.5);

    this.gameOverScoreText = this.makeCrispText(0, -66, 'ĐIỂM HIỆN TẠI: 0', {
      fontSize: '20px',
      color: '#fbbf24',
      align: 'center',
    }).setOrigin(0.5);

    this.gameOverRetryBtn = this.createModalButton(
      0,
      8,
      'THỬ LẠI TỪ ĐIỂM LƯU',
      0xe11d48,
      () => {
        this.hideAllOverlays();
        this.sendSessionCommand('retry-checkpoint');
      },
    );
    const goNewBtn = this.createModalButton(
      0,
      82,
      'CHƠI MỚI TỪ ĐẦU',
      0x334155,
      () => {
        this.hideAllOverlays();
        this.sendSessionCommand('start-new');
      },
    );

    this.gameOverOverlay.add([
      goCard,
      goTitle,
      this.gameOverScoreText,
      this.gameOverRetryBtn.container,
      goNewBtn.container,
    ]);

    // --- D. VICTORY OVERLAY ---
    this.victoryOverlay = this.add.container(cx, cy).setDepth(51).setVisible(false);
    const vicCard = this.add
      .rectangle(0, 0, 548, 424, 0x0d1924, 0.96)
      .setStrokeStyle(3, 0xfbbf24);
    const vicBadge = this.makeCrispText(0, -152, 'CHIẾN THẮNG CAPSTONE 2', {
      fontSize: '15px',
      color: '#38bdf8',
      align: 'center',
    }).setOrigin(0.5);
    const vicTitle = this.makeCrispText(0, -106, 'HẠ GỤC SHADOW BOSS!', {
      fontSize: '32px',
      color: '#fbbf24',
      align: 'center',
      strokeThickness: 4,
    }).setOrigin(0.5);

    this.victorySummaryText = this.makeCrispText(0, -16, '', {
      fontSize: '18px',
      color: '#f8fafc',
      align: 'center',
      lineSpacing: 10,
    }).setOrigin(0.5);

    const playAgainBtn = this.createModalButton(
      0,
      108,
      'CHƠI LẠI LƯỢT MỚI',
      0x16a34a,
      () => {
        this.hideAllOverlays();
        this.visitedRooms.clear();
        this.visitedRooms.add(1);
        this.minimapBossSkull.setVisible(true);
        this.highlightMinimapRoom(1);
        this.sendSessionCommand('start-new');
      },
    );

    this.victoryOverlay.add([
      vicCard,
      vicBadge,
      vicTitle,
      this.victorySummaryText,
      playAgainBtn.container,
    ]);
  }

  private createModalButton(
    x: number,
    y: number,
    text: string,
    accentHex: number,
    onClick: () => void,
  ): ModalButton {
    const container = this.add.container(x, y);
    const bg = this.add
      .rectangle(0, 0, 376, 56, accentHex, 0.95)
      .setStrokeStyle(2, 0xf8fafc, 0.9)
      .setInteractive({ useHandCursor: true });

    const label = this.makeCrispText(0, 0, text, {
      fontSize: '18px',
      color: '#ffffff',
      align: 'center',
      strokeThickness: 3,
    }).setOrigin(0.5);

    let enabled = true;

    bg.on(Phaser.Input.Events.POINTER_OVER, () => {
      if (enabled) bg.setStrokeStyle(3, 0xfbbf24, 1);
    });
    bg.on(Phaser.Input.Events.POINTER_OUT, () => {
      if (enabled) bg.setStrokeStyle(2, 0xf8fafc, 0.9);
    });
    bg.on(Phaser.Input.Events.POINTER_DOWN, () => {
      if (enabled) onClick();
    });

    container.add([bg, label]);

    return {
      container,
      bg,
      label,
      setEnabled: (flag: boolean) => {
        enabled = flag;
        bg.setAlpha(flag ? 0.95 : 0.38);
        label.setAlpha(flag ? 1 : 0.5);
      },
    };
  }

  // ==========================================================================
  // 6. Responsive Layout Engine (Widescreen / Auto / 9:16 Portrait)
  // ==========================================================================
  private relayoutUi(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    const cx = w * 0.5;

    this.leftHudContainer.setPosition(16, 14);
    this.minimapContainer.setPosition(318, 14);
    this.quickToolsContainer.setPosition(w - 194, 14);

    // Ở khung rộng (>= 1160 px): đặt thanh Thu Phóng & Khung Hình ngay trên hàng đầu;
    // Ở khung dọc / hẹp (< 1160 px): xếp gọn ở hàng thứ hai ngay dưới HUD trên, không bao giờ đè nhau.
    let bossBarY = 136;
    if (w >= 1160) {
      this.displayBarContainer.setPosition(w - 194 - 436, 33);
      bossBarY = 138;
    } else {
      this.displayBarContainer.setPosition(Math.max(16, cx - 212), 108);
      bossBarY = 192;
    }

    this.bossBarContainer.setPosition(cx, bossBarY);
    this.toastContainer.setPosition(cx, bossBarY + 56);

    // Cập nhật vị trí Cần ảo góc dưới trái & 3 nút góc dưới phải
    if (this.virtualJoystick) {
      this.virtualJoystick.setPosition(126, h - 142);
    }
    this.rightTouchButtonsContainer.setPosition(w, h);

    // Căn giữa tuyệt đối các bảng Modal Start / Pause / Game Over / Victory
    this.overlayBackdrop.setPosition(cx, h * 0.5).setSize(w, h);

    const topSafeClearance = w >= 1160 ? 110 : 164;
    const availModalH = Math.max(360, h - topSafeClearance - 24);
    const modalScale = Math.min(1, availModalH / 600);
    const modalCenterY = topSafeClearance + availModalH * 0.5;

    this.startOverlay.setPosition(cx, modalCenterY).setScale(modalScale);
    this.pauseOverlay.setPosition(cx, modalCenterY).setScale(modalScale);
    this.gameOverOverlay.setPosition(cx, modalCenterY).setScale(modalScale);
    this.victoryOverlay.setPosition(cx, modalCenterY).setScale(modalScale);
  }

  private showStartScreen(): void {
    const saved = SaveManager.getCurrent();
    const canContinue = saved.hasProgress && !saved.bossDefeated;
    this.continueBtn.setEnabled(canContinue);

    if (canContinue) {
      this.savedInfoText.setText(
        `Bản lưu: ${ROOM_NAMES[saved.roomId]} · Điểm ${saved.score} · Máu ${saved.hp}/${PLAYER_MAX_HP}`,
      );
    } else if (saved.bossDefeated) {
      this.savedInfoText.setText(
        `Kỷ lục gần nhất: Đã hạ Boss · Tổng điểm ${saved.score}`,
      );
    } else {
      this.savedInfoText.setText('Chưa có điểm lưu · Hãy bắt đầu hành trình mới');
    }

    this.overlayBackdrop.setVisible(true);
    this.startOverlay.setVisible(true);
    this.pauseOverlay.setVisible(false);
    this.gameOverOverlay.setVisible(false);
    this.victoryOverlay.setVisible(false);
  }

  private hideAllOverlays(): void {
    this.overlayBackdrop.setVisible(false);
    this.startOverlay.setVisible(false);
    this.pauseOverlay.setVisible(false);
    this.gameOverOverlay.setVisible(false);
    this.victoryOverlay.setVisible(false);
  }

  private sendSessionCommand(cmd: SessionCommand): void {
    EventBus.emit(GameEvents.SESSION_COMMAND, cmd);
  }

  // ==========================================================================
  // 7. EventBus, Scale & Wheel Subscriptions + Strict SHUTDOWN Cleanup
  // ==========================================================================
  private registerEventBusListeners(): void {
    EventBus.on(GameEvents.SCORE_CHANGED, this.onScoreChanged, this);
    EventBus.on(GameEvents.PLAYER_HP_CHANGED, this.onPlayerHpChanged, this);
    EventBus.on(GameEvents.ENEMY_KILLED, this.onEnemyKilled, this);
    EventBus.on(GameEvents.GAME_OVER, this.onGameOver, this);
    EventBus.on(GameEvents.ROOM_CHANGED, this.onRoomChanged, this);
    EventBus.on(GameEvents.BOSS_STATUS_CHANGED, this.onBossStatusChanged, this);
    EventBus.on(GameEvents.CHECKPOINT_SAVED, this.onCheckpointSaved, this);
    EventBus.on(GameEvents.GAME_VICTORY, this.onGameVictory, this);
    EventBus.on(GameEvents.PAUSE_CHANGED, this.onPauseChanged, this);
    EventBus.on(GameEvents.AUDIO_MUTE_CHANGED, this.syncMuteIcon, this);

    this.scale.on(Phaser.Scale.Events.RESIZE, this.relayoutUi, this);
    this.scale.on(
      Phaser.Scale.Events.ENTER_FULLSCREEN,
      this.syncDisplayToolbarLabels,
      this,
    );
    this.scale.on(
      Phaser.Scale.Events.LEAVE_FULLSCREEN,
      this.syncDisplayToolbarLabels,
      this,
    );

    this.input.on(
      Phaser.Input.Events.POINTER_WHEEL,
      this.handlePointerWheelZoom,
      this,
    );

    window.addEventListener('resize', this.onWindowResize);
    window.addEventListener('keydown', this.onDisplayShortcutKey);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.cleanupListeners, this);
  }

  private handlePointerWheelZoom(
    _pointer: Phaser.Input.Pointer,
    _currentlyOver: Phaser.GameObjects.GameObject[],
    _deltaX: number,
    deltaY: number,
  ): void {
    if (deltaY < -4) {
      this.stepCameraZoom(1);
    } else if (deltaY > 4) {
      this.stepCameraZoom(-1);
    }
  }

  private cleanupListeners(): void {
    EventBus.off(GameEvents.SCORE_CHANGED, this.onScoreChanged, this);
    EventBus.off(GameEvents.PLAYER_HP_CHANGED, this.onPlayerHpChanged, this);
    EventBus.off(GameEvents.ENEMY_KILLED, this.onEnemyKilled, this);
    EventBus.off(GameEvents.GAME_OVER, this.onGameOver, this);
    EventBus.off(GameEvents.ROOM_CHANGED, this.onRoomChanged, this);
    EventBus.off(GameEvents.BOSS_STATUS_CHANGED, this.onBossStatusChanged, this);
    EventBus.off(GameEvents.CHECKPOINT_SAVED, this.onCheckpointSaved, this);
    EventBus.off(GameEvents.GAME_VICTORY, this.onGameVictory, this);
    EventBus.off(GameEvents.PAUSE_CHANGED, this.onPauseChanged, this);
    EventBus.off(GameEvents.AUDIO_MUTE_CHANGED, this.syncMuteIcon, this);

    this.scale.off(Phaser.Scale.Events.RESIZE, this.relayoutUi, this);
    this.scale.off(
      Phaser.Scale.Events.ENTER_FULLSCREEN,
      this.syncDisplayToolbarLabels,
      this,
    );
    this.scale.off(
      Phaser.Scale.Events.LEAVE_FULLSCREEN,
      this.syncDisplayToolbarLabels,
      this,
    );
    this.input.off(
      Phaser.Input.Events.POINTER_WHEEL,
      this.handlePointerWheelZoom,
      this,
    );

    window.removeEventListener('resize', this.onWindowResize);
    window.removeEventListener('keydown', this.onDisplayShortcutKey);

    if (this.virtualJoystick) {
      this.virtualJoystick.destroy();
      this.virtualJoystick = null;
    }
    resetVirtualInput();
  }

  private onScoreChanged(newScore: number): void {
    this.scoreText.setText(`SCORE: ${newScore}`);
  }

  private onPlayerHpChanged(currentHp: number): void {
    for (let i = 0; i < this.heartIcons.length; i++) {
      this.heartIcons[i].setFrame(i < currentHp ? 'heart_full' : 'heart_empty');
    }
  }

  private onEnemyKilled(payload: EnemyKilledPayload): void {
    if (payload.isBoss) {
      this.minimapBossSkull.setVisible(false);
    }
  }

  private onGameOver(payload: GameOverPayload): void {
    this.gameOverScoreText.setText(`TỔNG ĐIỂM: ${payload.score}`);
    this.gameOverRetryBtn.label.setText(
      payload.hasCheckpoint ? 'THỬ LẠI TỪ ĐIỂM LƯU' : 'THỬ LẠI TỪ ĐẦU MÀN',
    );
    this.overlayBackdrop.setVisible(true);
    this.pauseOverlay.setVisible(false);
    this.gameOverOverlay.setVisible(true);
  }

  private onRoomChanged(payload: RoomChangedPayload): void {
    this.visitedRooms.add(payload.roomId);
    this.roomLabelText.setText(payload.roomName);
    this.highlightMinimapRoom(payload.roomId);
  }

  private highlightMinimapRoom(activeRoom: RoomId): void {
    for (const rid of [1, 2, 3, 4] as const) {
      const cell = this.minimapCells[rid];
      if (!cell) continue;
      if (rid === activeRoom) {
        cell.setFillStyle(0x0284c7, 1);
        cell.setStrokeStyle(2, 0x7dd3fc);
        this.minimapPlayerDot.setPosition(cell.x + 14, cell.y);
      } else if (this.visitedRooms.has(rid)) {
        cell.setFillStyle(0x1e3a5f, 0.9);
        cell.setStrokeStyle(1.5, 0x38bdf8);
      } else {
        cell.setFillStyle(0x1e293b, 0.85);
        cell.setStrokeStyle(1.5, 0x334155);
      }
    }
  }

  private onBossStatusChanged(payload: BossStatusPayload): void {
    this.bossBarContainer.setVisible(payload.visible);
    if (!payload.visible) {
      return;
    }

    this.bossTitleText.setText(`SHADOW WARDEN · GIAI ĐOẠN ${payload.phase}/3`);
    const hpPerSegment = BOSS_MAX_HP / 3; // 3 HP mỗi khúc
    const segMaxPx = 150;

    for (let s = 0; s < 3; s++) {
      const segHp = Phaser.Math.Clamp(payload.hp - s * hpPerSegment, 0, hpPerSegment);
      const ratio = segHp / hpPerSegment;
      const fill = this.bossSegmentFills[s];
      fill.width = Math.round(segMaxPx * ratio);
      fill.setVisible(ratio > 0);
    }
  }

  private onCheckpointSaved(payload: CheckpointSavedPayload): void {
    if (payload.storageBlocked) {
      this.showToast('ĐÃ HỒI MÁU (TRÌNH DUYỆT CHẶN GHI LƯU)', 0xf59e0b);
    } else {
      this.showToast(
        `ĐÃ LƯU TIẾN TRÌNH TẠI PHÒNG 0${payload.roomId} & HỒI ĐẦY TIM`,
        0x38bdf8,
      );
    }
  }

  private onGameVictory(payload: GameVictoryPayload): void {
    this.victorySummaryText.setText(
      [
        `TỔNG ĐIỂM CHUNG CUỘC: ${payload.score}`,
        `ĐỒNG XU ĐÃ THU THẬP : ${payload.coinsCollected} / ${payload.totalCoins}`,
        'Tiến trình chiến thắng đã được ghi lưu!',
      ].join('\n'),
    );
    this.overlayBackdrop.setVisible(true);
    this.victoryOverlay.setVisible(true);
  }

  private onPauseChanged(paused: boolean): void {
    if (
      this.startOverlay.visible ||
      this.gameOverOverlay.visible ||
      this.victoryOverlay.visible
    ) {
      return;
    }
    this.overlayBackdrop.setVisible(paused);
    this.pauseOverlay.setVisible(paused);
  }

  private syncMuteIcon(): void {
    if (!this.muteIcon) return;
    this.muteIcon.setFrame(
      AudioManager.isMuted() ? 'icon_sound_off' : 'icon_sound_on',
    );
  }
}
