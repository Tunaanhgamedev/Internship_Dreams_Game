import Phaser from 'phaser';
import {
  ASSET_KEYS,
  CAMERA_LERP_X,
  CAMERA_LERP_Y,
  CAMERA_SHAKE_INTENSITY,
  CAMERA_SHAKE_MS,
  DEFAULT_CAMERA_ZOOM,
  HIT_STOP_MS,
  PLAYER_MAX_HP,
  ROOM_HEIGHT_PX,
  ROOM_NAMES,
  ROOM_WIDTH_PX,
  SCENE_KEYS,
  SCORE_BOSS,
  SCORE_COIN,
  SCORE_ENEMY,
  type RoomId,
} from '../config/constants';
import {
  EventBus,
  GameEvents,
  resetVirtualInput,
  type BossStatusPayload,
  type DisplaySettingsPayload,
  type EnemyKilledPayload,
  type RoomChangedPayload,
  type SessionCommand,
} from '../core/EventBus';
import {
  Bullet,
  BulletPool,
  CoinItem,
  ObjectPool,
  ParticleBurstPool,
  PatrolEnemy,
} from '../core/ObjectPool';
import { Boss } from '../entities/Boss';
import { Player } from '../entities/Player';
import { AudioManager } from '../systems/AudioManager';
import { SaveManager } from '../systems/SaveManager';

interface CoinSpawnSpec {
  id: string;
  x: number;
  y: number;
}

interface EnemySpawnSpec {
  x: number;
  y: number;
  minX: number;
  maxX: number;
}

interface CheckpointNode {
  sprite: Phaser.Physics.Arcade.Sprite;
  x: number;
  y: number;
  roomId: RoomId;
  activated: boolean;
}

/**
 * GameScene: Dựng thế giới Tiled 4 phòng, nền Parallax 3 lớp tự động co giãn theo khung màn hình
 * và mức thu phóng Camera, thực thể tái sử dụng, bục một chiều, phản hồi Hit-stop / Camera Shake.
 */
export class GameScene extends Phaser.Scene {
  private bgSky!: Phaser.GameObjects.TileSprite;
  private bgMountains!: Phaser.GameObjects.TileSprite;
  private bgForest!: Phaser.GameObjects.TileSprite;

  private map!: Phaser.Tilemaps.Tilemap;
  private groundLayer!: Phaser.Tilemaps.TilemapLayer;
  private hazardsLayer!: Phaser.Tilemaps.TilemapLayer;

  private player!: Player;
  private boss!: Boss;

  private coinPool!: ObjectPool<CoinItem>;
  private enemyPool!: ObjectPool<PatrolEnemy>;
  private bulletPool!: BulletPool;
  private particlePool!: ParticleBurstPool;

  private readonly coinSpecs: CoinSpawnSpec[] = [];
  private readonly enemySpecs: EnemySpawnSpec[] = [];
  private readonly checkpoints: CheckpointNode[] = [];
  private readonly collectedCoinIds = new Set<string>();

  private defaultPlayerSpawnX = 112;
  private defaultPlayerSpawnY = 1340;
  private activeCheckpointX = 112;
  private activeCheckpointY = 1340;
  private hasReachedCheckpoint = false;

  private currentCameraZoom = DEFAULT_CAMERA_ZOOM;
  private score = 0;
  private currentRoom: RoomId = 1;
  private bossDefeated = false;
  private sessionRunning = false;
  private isPaused = false;
  private gameOverTriggered = false;
  private hitStopRemainingMs = 0;

  // Payload tạo sẵn để tránh cấp phát mới trong vòng lặp update()
  private readonly tempEnemyRect = new Phaser.Geom.Rectangle(0, 0, 1, 1);
  private readonly roomPayload: RoomChangedPayload = {
    roomId: 1,
    roomName: ROOM_NAMES[1],
  };
  private readonly bossPayload: BossStatusPayload = {
    visible: false,
    hp: 0,
    maxHp: 9,
    phase: 1,
  };
  private readonly enemyKilledPayload: EnemyKilledPayload = {
    x: 0,
    y: 0,
    points: SCORE_ENEMY,
    isBoss: false,
  };

  private lastPauseToggleAt = 0;

  private readonly onPauseHotKey = (): void => {
    const now = performance.now();
    if (now - this.lastPauseToggleAt < 120) {
      return;
    }
    if (this.sessionRunning && !this.gameOverTriggered) {
      this.lastPauseToggleAt = now;
      this.togglePauseState();
    }
  };

  private readonly onWindowKeyDown = (ev: KeyboardEvent): void => {
    if (ev.key === 'Escape' || ev.code === 'Escape') {
      this.onPauseHotKey();
    }
  };

  constructor() {
    super(SCENE_KEYS.GAME);
  }

  public create(): void {
    this.coinSpecs.length = 0;
    this.enemySpecs.length = 0;
    this.checkpoints.length = 0;
    this.collectedCoinIds.clear();
    this.hitStopRemainingMs = 0;
    this.isPaused = false;
    this.sessionRunning = false;
    this.gameOverTriggered = false;
    this.currentCameraZoom = SaveManager.getCurrent().cameraZoom;

    this.createParallaxBackground();
    this.createTilemapWorld();
    this.createObjectPoolsAndEntities();
    this.setupCollisions();
    this.setupCamera();
    this.refreshCameraAndParallaxViewport();

    if (this.input.keyboard) {
      this.input.keyboard.on('keydown-ESC', this.onPauseHotKey);
      this.input.keyboard.on('keydown-P', this.onPauseHotKey);
    }
    window.addEventListener('keydown', this.onWindowKeyDown);

    // Lắng nghe thay đổi kích thước khung hình & mức thu phóng từ UIScene
    this.scale.on(Phaser.Scale.Events.RESIZE, this.handleScaleResize, this);
    EventBus.on(GameEvents.SESSION_COMMAND, this.handleSessionCommand, this);
    EventBus.on(
      GameEvents.DISPLAY_SETTINGS_CHANGED,
      this.handleDisplaySettingsChanged,
      this,
    );
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.handleShutdown, this);

    // Khởi chạy giao diện song song UIScene
    if (this.scene.isActive(SCENE_KEYS.UI)) {
      this.scene.stop(SCENE_KEYS.UI);
    }
    this.scene.launch(SCENE_KEYS.UI);
  }

  public override update(time: number, delta: number): void {
    // Cập nhật Parallax 2.5D mượt theo Camera
    const cam = this.cameras.main;
    this.bgSky.tilePositionX = cam.scrollX * 0.05;
    this.bgMountains.tilePositionX = cam.scrollX * 0.14;
    this.bgForest.tilePositionX = cam.scrollX * 0.26;

    if (!this.sessionRunning || this.isPaused) {
      return;
    }

    // Xử lý Hit-stop 60 ms không tạo closure mới
    if (this.hitStopRemainingMs > 0) {
      this.hitStopRemainingMs -= delta;
      if (this.hitStopRemainingMs <= 0) {
        this.hitStopRemainingMs = 0;
        if (!this.isPaused) {
          this.physics.world.resume();
        }
      } else {
        return;
      }
    }

    this.player.stepUpdate(time, delta);
    if (this.boss.active) {
      this.boss.stepUpdate(time, delta);
    }

    this.evaluateMeleeHits();
    this.evaluateTileHazards();
    this.updateCurrentRoomTracking();
  }

  private createParallaxBackground(): void {
    this.bgSky = this.add
      .tileSprite(0, 0, 512, 512, ASSET_KEYS.BG_SKY)
      .setScrollFactor(0)
      .setDepth(-30);

    this.bgMountains = this.add
      .tileSprite(0, 0, 512, 300, ASSET_KEYS.BG_MOUNTAINS)
      .setOrigin(0.5, 1)
      .setTileScale(1.6, 1.6)
      .setScrollFactor(0)
      .setDepth(-20);

    this.bgForest = this.add
      .tileSprite(0, 0, 512, 240, ASSET_KEYS.BG_FOREST)
      .setOrigin(0.5, 1)
      .setTileScale(1.5, 1.5)
      .setScrollFactor(0)
      .setDepth(-10);
  }

  private refreshCameraAndParallaxViewport(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    const z = this.currentCameraZoom;

    const cam = this.cameras.main;
    cam.setViewport(0, 0, w, h);
    cam.setZoom(z);

    // Kích thước vùng nhìn thực trong tọa độ scrollFactor(0) quanh tâm (w/2, h/2)
    const viewW = Math.ceil(w / z) + 32;
    const viewH = Math.ceil(h / z) + 32;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const viewBottom = cy + viewH * 0.5;
    const skyScaleY = Math.max(1.2, (viewH + 32) / 256);

    this.bgSky
      .setPosition(cx, cy)
      .setSize(viewW, viewH)
      .setTileScale(2.0, skyScaleY);

    this.bgMountains
      .setPosition(cx, viewBottom - 84)
      .setSize(viewW, 300);

    this.bgForest
      .setPosition(cx, viewBottom + 4)
      .setSize(viewW, 240);
  }

  private handleScaleResize(): void {
    this.refreshCameraAndParallaxViewport();
  }

  private handleDisplaySettingsChanged(payload: DisplaySettingsPayload): void {
    this.currentCameraZoom = payload.cameraZoom;
    this.refreshCameraAndParallaxViewport();
  }

  private createTilemapWorld(): void {
    this.map = this.make.tilemap({ key: ASSET_KEYS.MAP_LEVEL1 });
    // Kích thước ô 32 x 32 px, margin 1 px, spacing 2 px (Trang 5)
    const tileset = this.map.addTilesetImage(
      ASSET_KEYS.TILESET_NAME_IN_TILED,
      ASSET_KEYS.TILESET_IMAGE,
      32,
      32,
      1,
      2,
    );
    if (!tileset) {
      throw new Error('Không thể nối tileset terrain với khóa ảnh terrain_img');
    }

    const decor = this.map.createLayer('Decor', tileset, 0, 0);
    if (decor) {
      decor.setDepth(5);
    }

    const ground = this.map.createLayer('Ground', tileset, 0, 0);
    const hazards = this.map.createLayer('Hazards', tileset, 0, 0);
    if (!ground || !hazards) {
      throw new Error('Thiếu lớp Ground hoặc Hazards trong level1.json');
    }

    this.groundLayer = ground.setDepth(10);
    this.hazardsLayer = hazards.setDepth(11);

    // Đặt va chạm 4 hướng cho đất rắn (collides: true)
    this.groundLayer.setCollisionByProperty({ collides: true });

    // Đặt va chạm 1 chiều (chỉ mặt trên) cho các ô bục xuyên (oneWay: true)
    this.groundLayer.forEachTile((tile) => {
      const props = tile.properties as Record<string, unknown> | undefined;
      if (props && props.oneWay === true) {
        tile.setCollision(false, false, true, false, false);
      }
    });

    this.physics.world.setBounds(
      0,
      0,
      this.map.widthInPixels,
      this.map.heightInPixels,
    );
  }

  private createObjectPoolsAndEntities(): void {
    const spawnsLayer = this.map.getObjectLayer('Spawns');
    const objects = spawnsLayer ? spawnsLayer.objects : [];

    let bossX = 528;
    let bossY = 560;
    let bossArenaMinX = 128;
    let bossArenaMaxX = 1120;

    for (let i = 0; i < objects.length; i++) {
      const obj = objects[i];
      const ox = obj.x ?? 0;
      const oy = obj.y ?? 0;

      // Ví dụ trang 5: đọc trường type === 'Coin' cho xu, trường name cho PlayerSpawn / EnemySpawn / Checkpoint
      if (obj.type === 'Coin') {
        this.coinSpecs.push({
          id: obj.name || `coin_${i}`,
          x: ox,
          y: oy,
        });
        continue;
      }

      if (obj.name === 'PlayerSpawn') {
        this.defaultPlayerSpawnX = ox;
        this.defaultPlayerSpawnY = oy;
        continue;
      }

      if (obj.name === 'Checkpoint') {
        const roomProp = this.getTiledNumberProp(obj.properties, 'roomId', 2);
        const roomId: RoomId =
          roomProp === 1 || roomProp === 2 || roomProp === 3 || roomProp === 4
            ? roomProp
            : 2;
        const cpSprite = this.physics.add
          .sprite(ox, oy + 4, ASSET_KEYS.ATLAS_CHARACTERS, 'checkpoint_idle_0')
          .setDepth(9);
        const cpBody = cpSprite.body as Phaser.Physics.Arcade.Body;
        cpBody.setAllowGravity(false);
        cpBody.setImmovable(true);
        cpBody.setSize(26, 44);
        this.checkpoints.push({
          sprite: cpSprite,
          x: ox,
          y: oy,
          roomId,
          activated: false,
        });
        continue;
      }

      if (obj.name === 'EnemySpawn') {
        const isBoss = this.getTiledBoolProp(obj.properties, 'isBoss');
        if (isBoss) {
          bossX = ox;
          bossY = oy - 12;
          bossArenaMinX = this.getTiledNumberProp(obj.properties, 'arenaMinX', 128);
          bossArenaMaxX = this.getTiledNumberProp(obj.properties, 'arenaMaxX', 1120);
        } else {
          const minX = this.getTiledNumberProp(obj.properties, 'patrolMinX', ox - 96);
          const maxX = this.getTiledNumberProp(obj.properties, 'patrolMaxX', ox + 96);
          this.enemySpecs.push({ x: ox, y: oy, minX, maxX });
        }
      }
    }

    // Chuẩn bị trước đủ phần tử tái sử dụng cho toàn bộ màn chơi (Trang 8)
    this.particlePool = new ParticleBurstPool(this, 84);
    this.particlePool.group.setDepth(25);

    this.coinPool = new ObjectPool<CoinItem>(
      this,
      CoinItem,
      Math.max(16, this.coinSpecs.length + 4),
      true,
      false,
    );
    this.coinPool.preallocate(this.coinSpecs.length);
    this.coinPool.group.setDepth(14);

    this.enemyPool = new ObjectPool<PatrolEnemy>(
      this,
      PatrolEnemy,
      Math.max(8, this.enemySpecs.length + 2),
      true,
      true,
    );
    this.enemyPool.preallocate(this.enemySpecs.length);
    this.enemyPool.group.setDepth(18);

    this.bulletPool = new BulletPool(this);
    this.bulletPool.preallocate(16);
    this.bulletPool.group.setDepth(21);

    // Khởi tạo Player và Boss
    const saved = SaveManager.getCurrent();
    const previewX = saved.hasProgress ? saved.checkpointX : this.defaultPlayerSpawnX;
    const previewY = saved.hasProgress ? saved.checkpointY : this.defaultPlayerSpawnY;

    this.player = new Player(this, previewX, previewY, (px, py, kind) => {
      this.particlePool.emitBurst(
        px,
        py,
        kind === 'dash' ? 'particle_cyan' : 'particle_dust',
        kind === 'dash' ? 7 : 5,
        kind === 'dash' ? 115 : 70,
        260,
      );
    });
    this.player.controlsLocked = true;

    this.boss = new Boss(
      this,
      bossX,
      bossY,
      bossArenaMinX,
      bossArenaMaxX,
      (bx, by) => {
        this.particlePool.emitBurst(bx, by, 'particle_crimson', 10, 145, 320);
      },
    );
    this.boss.targetPlayer = this.player;

    // Dựng cảnh nền xem trước phía sau màn hình Start
    this.populateWorldEntities(false);
  }

  private setupCollisions(): void {
    // Player & Ground (hỗ trợ nhảy xuyên bục 1 chiều từ dưới lên)
    this.physics.add.collider(
      this.player,
      this.groundLayer,
      undefined,
      this.processPlayerOneWayPlatform,
      this,
    );

    // Quái thường & Boss với Ground
    this.physics.add.collider(this.enemyPool.group, this.groundLayer);
    this.physics.add.collider(this.boss, this.groundLayer);

    // Nhặt xu qua vùng chồng lấp (overlap)
    this.physics.add.overlap(
      this.player,
      this.coinPool.group,
      this.handlePlayerTouchCoin,
      undefined,
      this,
    );

    // Chạm quái thường
    this.physics.add.overlap(
      this.player,
      this.enemyPool.group,
      this.handlePlayerTouchEnemy,
      undefined,
      this,
    );

    // Chạm Shadow Boss
    this.physics.add.overlap(
      this.player,
      this.boss,
      this.handlePlayerTouchBoss,
      undefined,
      this,
    );

    // Chạm đạn (nếu có bắn từ BulletPool)
    this.physics.add.overlap(
      this.player,
      this.bulletPool.group,
      this.handlePlayerTouchBullet,
      undefined,
      this,
    );

    // Chạm các Đài Lưu Tiến Trình (Checkpoint)
    for (let i = 0; i < this.checkpoints.length; i++) {
      const cp = this.checkpoints[i];
      this.physics.add.overlap(
        this.player,
        cp.sprite,
        () => {
          this.activateCheckpoint(cp);
        },
        undefined,
        this,
      );
    }
  }

  private setupCamera(): void {
    const cam = this.cameras.main;
    cam.setBounds(0, 0, this.map.widthInPixels, this.map.heightInPixels);
    cam.setZoom(this.currentCameraZoom);
    cam.setRoundPixels(true);
    cam.startFollow(this.player, true, CAMERA_LERP_X, CAMERA_LERP_Y);
  }

  private processPlayerOneWayPlatform(
    obj1:
      | Phaser.Types.Physics.Arcade.GameObjectWithBody
      | Phaser.Tilemaps.Tile
      | Phaser.Physics.Arcade.Body
      | Phaser.Physics.Arcade.StaticBody,
    obj2:
      | Phaser.Types.Physics.Arcade.GameObjectWithBody
      | Phaser.Tilemaps.Tile
      | Phaser.Physics.Arcade.Body
      | Phaser.Physics.Arcade.StaticBody,
  ): boolean {
    const tile = (
      obj2 instanceof Phaser.Tilemaps.Tile ? obj2 : obj1
    ) as Phaser.Tilemaps.Tile;
    const props = tile.properties as Record<string, unknown> | undefined;
    if (props && props.oneWay === true) {
      const body = this.player.arcadeBody;
      const prevBottom = body.prev.y + body.height;
      return body.velocity.y >= -1 && prevBottom <= tile.pixelY + 10;
    }
    return true;
  }

  private handleSessionCommand(command: SessionCommand): void {
    if (command === 'start-new') {
      SaveManager.resetProgress(AudioManager.isMuted());
      this.beginPlaySession('new');
      return;
    }
    if (command === 'continue-save') {
      this.beginPlaySession(SaveManager.hasSavedGame() ? 'continue' : 'new');
      return;
    }
    if (command === 'retry-checkpoint') {
      this.beginPlaySession(this.hasReachedCheckpoint ? 'retry' : 'new');
      return;
    }
    if (command === 'toggle-pause') {
      if (this.sessionRunning && !this.gameOverTriggered) {
        this.togglePauseState();
      }
      return;
    }
    if (command === 'resume') {
      if (this.isPaused) {
        this.setPausedState(false);
      }
    }
  }

  private beginPlaySession(mode: 'new' | 'continue' | 'retry'): void {
    resetVirtualInput();
    this.setPausedState(false);
    this.hitStopRemainingMs = 0;
    this.physics.world.resume();
    this.gameOverTriggered = false;

    const saved = SaveManager.getCurrent();
    this.collectedCoinIds.clear();

    if ((mode === 'continue' || mode === 'retry') && saved.hasProgress) {
      this.score = saved.score;
      this.bossDefeated = saved.bossDefeated;
      this.hasReachedCheckpoint = true;
      this.activeCheckpointX = saved.checkpointX;
      this.activeCheckpointY = saved.checkpointY;
      for (let i = 0; i < saved.collectedCoins.length; i++) {
        this.collectedCoinIds.add(saved.collectedCoins[i]);
      }
      const spawnHp = mode === 'retry' ? PLAYER_MAX_HP : saved.hp;
      this.player.resetForSpawn(this.activeCheckpointX, this.activeCheckpointY, spawnHp);
    } else {
      this.score = 0;
      this.bossDefeated = false;
      this.hasReachedCheckpoint = false;
      this.activeCheckpointX = this.defaultPlayerSpawnX;
      this.activeCheckpointY = this.defaultPlayerSpawnY;
      this.player.resetForSpawn(
        this.defaultPlayerSpawnX,
        this.defaultPlayerSpawnY,
        PLAYER_MAX_HP,
      );
    }

    this.populateWorldEntities(true);
    this.player.controlsLocked = false;
    this.sessionRunning = true;

    this.cameras.main.centerOn(this.player.x, this.player.y);
    AudioManager.startBgm(this);

    // Phát trạng thái khởi đầu đồng bộ sang UIScene
    this.currentRoom = this.computeRoomFromCoords(this.player.x, this.player.y);
    EventBus.emit(GameEvents.SCORE_CHANGED, this.score);
    EventBus.emit(GameEvents.PLAYER_HP_CHANGED, this.player.hp);
    this.emitRoomChanged(this.currentRoom);
    this.emitBossStatus();
  }

  private populateWorldEntities(markSavedCheckpointGlow: boolean): void {
    this.coinPool.releaseAll();
    this.enemyPool.releaseAll();
    this.bulletPool.releaseAll();

    // Sinh xu chưa nhặt từ nhóm tái sử dụng (Trang 7: bỏ qua xu đã lấy khi tải lại)
    for (let i = 0; i < this.coinSpecs.length; i++) {
      const spec = this.coinSpecs[i];
      if (this.collectedCoinIds.has(spec.id)) {
        continue;
      }
      const coin = this.coinPool.acquire(spec.x, spec.y);
      if (coin) {
        coin.spawn(spec.id, spec.x, spec.y);
      }
    }

    // Sinh quái thường từ nhóm tái sử dụng
    for (let i = 0; i < this.enemySpecs.length; i++) {
      const spec = this.enemySpecs[i];
      const enemy = this.enemyPool.acquire(spec.x, spec.y);
      if (enemy) {
        enemy.spawn(spec.x, spec.y, spec.minX, spec.maxX);
      }
    }

    // Đặt lại trạng thái các Đài Lưu Tiến Trình
    for (let i = 0; i < this.checkpoints.length; i++) {
      const cp = this.checkpoints[i];
      const isSavedHere =
        markSavedCheckpointGlow &&
        this.hasReachedCheckpoint &&
        Math.hypot(cp.x - this.activeCheckpointX, cp.y - this.activeCheckpointY) < 40;
      cp.activated = isSavedHere;
      if (isSavedHere) {
        cp.sprite.play('checkpoint_glow', true);
      } else {
        cp.sprite.stop();
        cp.sprite.setFrame('checkpoint_idle_0');
      }
    }

    // Khởi tạo lại Shadow Boss
    this.boss.resetBoss(this.bossDefeated);
  }

  private handlePlayerTouchCoin(
    _playerObj:
      | Phaser.Types.Physics.Arcade.GameObjectWithBody
      | Phaser.Tilemaps.Tile
      | Phaser.Physics.Arcade.Body
      | Phaser.Physics.Arcade.StaticBody,
    coinObj:
      | Phaser.Types.Physics.Arcade.GameObjectWithBody
      | Phaser.Tilemaps.Tile
      | Phaser.Physics.Arcade.Body
      | Phaser.Physics.Arcade.StaticBody,
  ): void {
    if (!this.sessionRunning) {
      return;
    }
    const coin = coinObj as CoinItem;
    // Xác nhận xu chưa lấy, đánh dấu ngay lần chạm đầu tiên (Trang 5 & Trang 7)
    if (!coin.active || coin.collected) {
      return;
    }
    coin.collected = true;
    this.collectedCoinIds.add(coin.coinId);
    const cx = coin.x;
    const cy = coin.y;
    this.coinPool.release(coin);

    this.particlePool.emitBurst(cx, cy, 'particle_gold', 6, 95, 300);
    AudioManager.playSfx(this, 'coin');

    this.score += SCORE_COIN;
    EventBus.emit(GameEvents.SCORE_CHANGED, this.score);
  }

  private handlePlayerTouchEnemy(
    _playerObj:
      | Phaser.Types.Physics.Arcade.GameObjectWithBody
      | Phaser.Tilemaps.Tile
      | Phaser.Physics.Arcade.Body
      | Phaser.Physics.Arcade.StaticBody,
    enemyObj:
      | Phaser.Types.Physics.Arcade.GameObjectWithBody
      | Phaser.Tilemaps.Tile
      | Phaser.Physics.Arcade.Body
      | Phaser.Physics.Arcade.StaticBody,
  ): void {
    if (!this.sessionRunning || this.gameOverTriggered) {
      return;
    }
    const enemy = enemyObj as PatrolEnemy;
    if (!enemy.active || enemy.hp <= 0) {
      return;
    }
    this.damagePlayer(enemy.x, false);
  }

  private handlePlayerTouchBoss(): void {
    if (!this.sessionRunning || this.gameOverTriggered || !this.boss.active) {
      return;
    }
    this.damagePlayer(this.boss.x, false);
  }

  private handlePlayerTouchBullet(
    _playerObj:
      | Phaser.Types.Physics.Arcade.GameObjectWithBody
      | Phaser.Tilemaps.Tile
      | Phaser.Physics.Arcade.Body
      | Phaser.Physics.Arcade.StaticBody,
    bulletObj:
      | Phaser.Types.Physics.Arcade.GameObjectWithBody
      | Phaser.Tilemaps.Tile
      | Phaser.Physics.Arcade.Body
      | Phaser.Physics.Arcade.StaticBody,
  ): void {
    if (!this.sessionRunning || this.gameOverTriggered || !(bulletObj instanceof Bullet)) {
      return;
    }
    if (!bulletObj.active) {
      return;
    }
    const bx = bulletObj.x;
    bulletObj.recycle();
    this.damagePlayer(bx, false);
  }

  private evaluateMeleeHits(): void {
    if (!this.player.isAttackHitboxActive) {
      return;
    }

    const slashRect = this.player.slashHitbox;

    // 1. Xét va chạm nhát chém với nhóm quái thường (mỗi mục tiêu chỉ mất máu 1 lần / nhát chém)
    const enemies = this.enemyPool.group.getChildren();
    for (let i = 0; i < enemies.length; i++) {
      const enemy = enemies[i] as PatrolEnemy;
      if (!enemy.active || enemy.hp <= 0 || !enemy.body) {
        continue;
      }
      const eb = enemy.body as Phaser.Physics.Arcade.Body;
      this.tempEnemyRect.setTo(eb.x, eb.y, eb.width, eb.height);

      if (
        Phaser.Geom.Intersects.RectangleToRectangle(slashRect, this.tempEnemyRect) &&
        this.player.canDamageInCurrentSwing(enemy)
      ) {
        const killed = enemy.applyDamage(1);
        const ex = enemy.x;
        const ey = enemy.y;
        this.particlePool.emitBurst(ex, ey, 'particle_crimson', 7, 120, 280);
        AudioManager.playSfx(this, 'hit_enemy');

        if (killed) {
          this.enemyPool.release(enemy);
          this.score += SCORE_ENEMY;
          EventBus.emit(GameEvents.SCORE_CHANGED, this.score);

          this.enemyKilledPayload.x = ex;
          this.enemyKilledPayload.y = ey;
          this.enemyKilledPayload.points = SCORE_ENEMY;
          this.enemyKilledPayload.isBoss = false;
          EventBus.emit(GameEvents.ENEMY_KILLED, this.enemyKilledPayload);
        }
      }
    }

    // 2. Xét va chạm nhát chém với Shadow Boss
    if (this.boss.active && this.boss.hp > 0 && this.boss.body) {
      const bb = this.boss.arcadeBody;
      this.tempEnemyRect.setTo(bb.x, bb.y, bb.width, bb.height);

      if (
        Phaser.Geom.Intersects.RectangleToRectangle(slashRect, this.tempEnemyRect) &&
        this.player.canDamageInCurrentSwing(this.boss)
      ) {
        const bx = this.boss.x;
        const by = this.boss.y;
        const result = this.boss.applyDamage(1);

        // Phản hồi khi chém trúng Boss: Hit-stop 60 ms + Flash trắng 80 ms + Shake 120 ms (0.008) + Hạt
        this.triggerHitStopAndShake();
        this.particlePool.emitBurst(bx, by, 'particle_crimson', 12, 165, 360);
        AudioManager.playSfx(this, 'hit_boss');
        this.emitBossStatus();

        if (result.killed) {
          this.handleBossDefeated(bx, by);
        }
      }
    }
  }

  private triggerHitStopAndShake(): void {
    this.hitStopRemainingMs = HIT_STOP_MS;
    this.physics.world.pause();
    this.cameras.main.shake(CAMERA_SHAKE_MS, CAMERA_SHAKE_INTENSITY, true);
  }

  private evaluateTileHazards(): void {
    if (this.player.isInvulnerable() || this.gameOverTriggered) {
      return;
    }

    const footTile = this.hazardsLayer.getTileAtWorldXY(
      this.player.x,
      this.player.y + 10,
    );
    if (footTile && footTile.index > 0) {
      this.damagePlayer(footTile.pixelX + 16, true);
    }
  }

  private damagePlayer(sourceX: number, relocateToSafeTile: boolean): void {
    const tookDamage = this.player.receiveDamage(sourceX, relocateToSafeTile);
    if (!tookDamage) {
      return;
    }

    this.cameras.main.shake(CAMERA_SHAKE_MS, CAMERA_SHAKE_INTENSITY, true);
    this.particlePool.emitBurst(
      this.player.x,
      this.player.y,
      'particle_crimson',
      8,
      130,
      320,
    );
    EventBus.emit(GameEvents.PLAYER_HP_CHANGED, this.player.hp);

    if (this.player.hp <= 0 && !this.gameOverTriggered) {
      // Khóa điều khiển và báo Game Over đúng một lần (Trang 7)
      this.gameOverTriggered = true;
      this.sessionRunning = false;
      AudioManager.playSfx(this, 'gameover');
      EventBus.emit(GameEvents.GAME_OVER, {
        score: this.score,
        hasCheckpoint: this.hasReachedCheckpoint,
      });
    }
  }

  private activateCheckpoint(cp: CheckpointNode): void {
    if (!this.sessionRunning || this.gameOverTriggered) {
      return;
    }

    const alreadyActiveAndFullHp =
      cp.activated &&
      this.player.hp === PLAYER_MAX_HP &&
      Math.abs(this.activeCheckpointX - cp.x) < 8 &&
      Math.abs(this.activeCheckpointY - cp.y) < 8;

    if (alreadyActiveAndFullHp) {
      return;
    }

    for (let i = 0; i < this.checkpoints.length; i++) {
      this.checkpoints[i].activated = false;
      this.checkpoints[i].sprite.stop();
      this.checkpoints[i].sprite.setFrame('checkpoint_idle_0');
    }

    cp.activated = true;
    cp.sprite.play('checkpoint_glow', true);

    this.hasReachedCheckpoint = true;
    this.activeCheckpointX = cp.x;
    this.activeCheckpointY = cp.y;

    // Hồi đầy 3 Tim đỏ tại điểm lưu + Ghi đồng thời điểm & danh sách xu (Trang 7)
    if (this.player.hp < PLAYER_MAX_HP) {
      this.player.hp = PLAYER_MAX_HP;
      EventBus.emit(GameEvents.PLAYER_HP_CHANGED, this.player.hp);
    }

    const writeResult = SaveManager.saveProgress({
      roomId: cp.roomId,
      checkpointX: cp.x,
      checkpointY: cp.y,
      score: this.score,
      hp: this.player.hp,
      collectedCoins: this.collectedCoinIds,
      bossDefeated: this.bossDefeated,
      muted: AudioManager.isMuted(),
    });

    this.particlePool.emitBurst(cp.x, cp.y - 8, 'particle_cyan', 10, 110, 380);
    AudioManager.playSfx(this, 'checkpoint');
    EventBus.emit(GameEvents.CHECKPOINT_SAVED, {
      roomId: cp.roomId,
      storageBlocked: writeResult.storageBlocked,
    });
  }

  private handleBossDefeated(bx: number, by: number): void {
    this.bossDefeated = true;
    this.score += SCORE_BOSS;
    EventBus.emit(GameEvents.SCORE_CHANGED, this.score);

    this.enemyKilledPayload.x = bx;
    this.enemyKilledPayload.y = by;
    this.enemyKilledPayload.points = SCORE_BOSS;
    this.enemyKilledPayload.isBoss = true;
    EventBus.emit(GameEvents.ENEMY_KILLED, this.enemyKilledPayload);

    this.particlePool.emitBurst(bx, by, 'particle_gold', 18, 180, 520);
    AudioManager.playSfx(this, 'victory');

    // Lưu kết quả chiến thắng vào localStorage (Trang 2 & Trang 7)
    SaveManager.saveProgress({
      roomId: 4,
      checkpointX: this.hasReachedCheckpoint
        ? this.activeCheckpointX
        : this.defaultPlayerSpawnX,
      checkpointY: this.hasReachedCheckpoint
        ? this.activeCheckpointY
        : this.defaultPlayerSpawnY,
      score: this.score,
      hp: this.player.hp,
      collectedCoins: this.collectedCoinIds,
      bossDefeated: true,
      muted: AudioManager.isMuted(),
    });

    this.player.controlsLocked = true;
    this.sessionRunning = false;
    this.emitBossStatus();

    EventBus.emit(GameEvents.GAME_VICTORY, {
      score: this.score,
      coinsCollected: this.collectedCoinIds.size,
      totalCoins: this.coinSpecs.length,
    });
  }

  private updateCurrentRoomTracking(): void {
    const nextRoom = this.computeRoomFromCoords(this.player.x, this.player.y);
    if (nextRoom !== this.currentRoom) {
      this.currentRoom = nextRoom;
      this.emitRoomChanged(nextRoom);
      this.emitBossStatus();
    }
  }

  private computeRoomFromCoords(x: number, y: number): RoomId {
    const isRightHalf = x >= ROOM_WIDTH_PX;
    const isLowerHalf = y >= ROOM_HEIGHT_PX;
    if (isLowerHalf) {
      return isRightHalf ? 2 : 1;
    }
    return isRightHalf ? 3 : 4;
  }

  private emitRoomChanged(roomId: RoomId): void {
    this.roomPayload.roomId = roomId;
    this.roomPayload.roomName = ROOM_NAMES[roomId];
    EventBus.emit(GameEvents.ROOM_CHANGED, this.roomPayload);
  }

  private emitBossStatus(): void {
    this.bossPayload.visible =
      this.currentRoom === 4 && this.boss.active && this.boss.hp > 0;
    this.bossPayload.hp = this.boss.hp;
    this.bossPayload.maxHp = this.boss.maxHp;
    this.bossPayload.phase = this.boss.pendingPhase;
    EventBus.emit(GameEvents.BOSS_STATUS_CHANGED, this.bossPayload);
  }

  private togglePauseState(): void {
    this.setPausedState(!this.isPaused);
  }

  private setPausedState(paused: boolean): void {
    this.isPaused = paused;
    if (paused) {
      this.physics.world.pause();
    } else if (this.hitStopRemainingMs <= 0) {
      this.physics.world.resume();
    }
    EventBus.emit(GameEvents.PAUSE_CHANGED, paused);
  }

  private handleShutdown(): void {
    this.scale.off(Phaser.Scale.Events.RESIZE, this.handleScaleResize, this);
    EventBus.off(GameEvents.SESSION_COMMAND, this.handleSessionCommand, this);
    EventBus.off(
      GameEvents.DISPLAY_SETTINGS_CHANGED,
      this.handleDisplaySettingsChanged,
      this,
    );
    if (this.input.keyboard) {
      this.input.keyboard.off('keydown-ESC', this.onPauseHotKey);
      this.input.keyboard.off('keydown-P', this.onPauseHotKey);
    }
    window.removeEventListener('keydown', this.onWindowKeyDown);
    resetVirtualInput();
  }

  private getTiledBoolProp(props: unknown, propName: string): boolean {
    if (!Array.isArray(props)) return false;
    for (let i = 0; i < props.length; i++) {
      const p = props[i] as { name?: string; value?: unknown };
      if (p.name === propName && typeof p.value === 'boolean') {
        return p.value;
      }
    }
    return false;
  }

  private getTiledNumberProp(
    props: unknown,
    propName: string,
    fallback: number,
  ): number {
    if (!Array.isArray(props)) return fallback;
    for (let i = 0; i < props.length; i++) {
      const p = props[i] as { name?: string; value?: unknown };
      if (p.name === propName && typeof p.value === 'number') {
        return p.value;
      }
    }
    return fallback;
  }
}
