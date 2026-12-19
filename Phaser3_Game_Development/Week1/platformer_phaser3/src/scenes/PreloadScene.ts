import Phaser from 'phaser';
import {
  ASSET_KEYS,
  SCENE_KEYS,
  TEXT_HIDPI_RESOLUTION,
  UI_FONT_FAMILY,
} from '../config/constants';

/**
 * PreloadScene: Hiển thị thanh tiến độ chuẩn quy ước (rộng 0 -> 400 px, cao 20 px, màu 0x38bdf8),
 * nạp Texture Atlas, ảnh địa hình đã extrude 1px, Tiled JSON 4 phòng, nền Parallax và Audio Sprite,
 * sau đó khóa lọc NEAREST riêng cho toàn bộ texture đồ họa Pixel-Art.
 */
export class PreloadScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.PRELOAD);
  }

  public preload(): void {
    this.cameras.main.setBackgroundColor(0x090d16);

    const centerX = this.scale.width * 0.5;
    const barCenterY = this.scale.height * 0.5;
    const barMaxWidth = 400;
    const barHeight = 20;
    const barLeft = centerX - barMaxWidth * 0.5;

    this.add
      .text(centerX, barCenterY - 72, 'SHADOW METROIDVANIA', {
        fontFamily: UI_FONT_FAMILY,
        fontSize: '30px',
        fontStyle: 'bold',
        color: '#f8fafc',
        stroke: '#050811',
        strokeThickness: 4,
        resolution: TEXT_HIDPI_RESOLUTION,
        padding: { left: 6, right: 6, top: 6, bottom: 6 },
      })
      .setOrigin(0.5);

    const statusText = this.add
      .text(centerX, barCenterY - 32, 'ĐANG NẠP TÀI NGUYÊN... 0%', {
        fontFamily: UI_FONT_FAMILY,
        fontSize: '16px',
        fontStyle: 'bold',
        color: '#cbd5e1',
        stroke: '#050811',
        strokeThickness: 3,
        resolution: TEXT_HIDPI_RESOLUTION,
        padding: { left: 6, right: 6, top: 6, bottom: 6 },
      })
      .setOrigin(0.5);

    // Khung viền ngoài cho thanh tiến độ
    this.add
      .rectangle(centerX, barCenterY, barMaxWidth + 8, barHeight + 8, 0x131b2e)
      .setStrokeStyle(2, 0x2c3e66);

    // Thanh tiến độ: cao 20 px, rộng ban đầu 0 px, màu 0x38bdf8, nhân với phần đã tải (Trang 4)
    const progressBar = this.add
      .rectangle(barLeft, barCenterY, 0, barHeight, 0x38bdf8)
      .setOrigin(0, 0.5);

    const onProgress = (value: number): void => {
      progressBar.width = barMaxWidth * value;
      statusText.setText(`ĐANG NẠP TÀI NGUYÊN... ${Math.round(value * 100)}%`);
    };

    this.load.on(Phaser.Loader.Events.PROGRESS, onProgress);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.load.off(Phaser.Loader.Events.PROGRESS, onProgress);
    });

    // 1. Texture Atlas nhân vật, quái, Boss, xu, biểu tượng và hạt
    this.load.atlas(
      ASSET_KEYS.ATLAS_CHARACTERS,
      'assets/atlas/characters.png',
      'assets/atlas/characters.json',
    );

    // 2. Ảnh địa hình extruded 1px (terrain_img) + 3 lớp nền Parallax 2.5D
    this.load.image(ASSET_KEYS.TILESET_IMAGE, 'assets/maps/terrain_extruded.png');
    this.load.image(ASSET_KEYS.BG_SKY, 'assets/maps/bg_sky.png');
    this.load.image(ASSET_KEYS.BG_MOUNTAINS, 'assets/maps/bg_mountains.png');
    this.load.image(ASSET_KEYS.BG_FOREST, 'assets/maps/bg_forest.png');

    // 3. Bản đồ Tiled JSON 4 phòng
    this.load.tilemapTiledJSON(ASSET_KEYS.MAP_LEVEL1, 'assets/maps/level1.json');

    // 4. Audio Sprite (BGM + 11 SFX)
    this.load.audioSprite(ASSET_KEYS.AUDIO_SPRITE, 'assets/audio/game_audio.json', [
      'assets/audio/game_audio.wav',
    ]);
  }

  public create(): void {
    this.lockNearestFilterForPixelArtAssets();
    this.registerAnimationsOnce();
    this.scene.start(SCENE_KEYS.GAME);
  }

  private lockNearestFilterForPixelArtAssets(): void {
    const pixelKeys = [
      ASSET_KEYS.ATLAS_CHARACTERS,
      ASSET_KEYS.TILESET_IMAGE,
      ASSET_KEYS.BG_SKY,
      ASSET_KEYS.BG_MOUNTAINS,
      ASSET_KEYS.BG_FOREST,
    ];
    for (let i = 0; i < pixelKeys.length; i++) {
      const key = pixelKeys[i];
      if (this.textures.exists(key)) {
        this.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
      }
    }
  }

  private registerAnimationsOnce(): void {
    if (this.anims.exists('player_idle')) {
      return;
    }

    const atlas = ASSET_KEYS.ATLAS_CHARACTERS;

    this.anims.create({
      key: 'player_idle',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'player_idle_',
        start: 0,
        end: 3,
      }),
      frameRate: 6,
      repeat: -1,
    });

    this.anims.create({
      key: 'player_run',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'player_run_',
        start: 0,
        end: 5,
      }),
      frameRate: 12,
      repeat: -1,
    });

    this.anims.create({
      key: 'player_jump',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'player_jump_',
        start: 0,
        end: 1,
      }),
      frameRate: 8,
      repeat: -1,
    });

    this.anims.create({
      key: 'player_fall',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'player_fall_',
        start: 0,
        end: 1,
      }),
      frameRate: 8,
      repeat: -1,
    });

    this.anims.create({
      key: 'player_dash',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'player_dash_',
        start: 0,
        end: 1,
      }),
      frameRate: 14,
      repeat: -1,
    });

    this.anims.create({
      key: 'player_attack',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'player_attack_',
        start: 0,
        end: 2,
      }),
      frameRate: 16,
      repeat: 0,
    });

    this.anims.create({
      key: 'slash_wave',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'slash_fx_',
        start: 0,
        end: 2,
      }),
      frameRate: 18,
      repeat: 0,
    });

    this.anims.create({
      key: 'enemy_walk',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'enemy_walk_',
        start: 0,
        end: 3,
      }),
      frameRate: 8,
      repeat: -1,
    });

    this.anims.create({
      key: 'boss_idle',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'boss_idle_',
        start: 0,
        end: 3,
      }),
      frameRate: 6,
      repeat: -1,
    });

    this.anims.create({
      key: 'boss_move',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'boss_move_',
        start: 0,
        end: 3,
      }),
      frameRate: 8,
      repeat: -1,
    });

    this.anims.create({
      key: 'boss_charge',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'boss_charge_',
        start: 0,
        end: 1,
      }),
      frameRate: 14,
      repeat: -1,
    });

    this.anims.create({
      key: 'boss_cooldown',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'boss_cooldown_',
        start: 0,
        end: 1,
      }),
      frameRate: 4,
      repeat: -1,
    });

    this.anims.create({
      key: 'coin_spin',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'coin_',
        start: 0,
        end: 3,
      }),
      frameRate: 8,
      repeat: -1,
    });

    this.anims.create({
      key: 'bullet_pulse',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'bullet_',
        start: 0,
        end: 1,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: 'checkpoint_glow',
      frames: this.anims.generateFrameNames(atlas, {
        prefix: 'checkpoint_active_',
        start: 0,
        end: 1,
      }),
      frameRate: 5,
      repeat: -1,
    });
  }
}
