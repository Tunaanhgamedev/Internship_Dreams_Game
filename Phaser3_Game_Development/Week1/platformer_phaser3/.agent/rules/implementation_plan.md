# Kế hoạch Triển khai: Shadow Metroidvania — Platformer 2D với Phaser 3

Xây dựng trọn gói tựa game **Shadow Metroidvania** (kết hợp liền mạch **Lab 1 · §3.1** và **Capstone 2 · §6.1**) từ tài liệu thiết kế `Thiet-ke-Platformer-Phaser-3.md` trên nền **Vite + TypeScript (`strict`) + Phaser 3 + `phaser3-rex-plugins`**, tuân thủ tuyệt đối cấu trúc **14 tệp trong `src/`**, tối ưu hiệu năng **60 FPS** (không cấp phát mới trong `update`) và tổng gói `dist/` dưới **2 MB**.

---

## User Review Required

> [!IMPORTANT]
> **Các quyết định thiết kế đã chốt cùng bạn qua bước phỏng vấn (`/grill-me`):**
> - **Phạm vi**: Triển khai hoàn chỉnh cả 4 mốc tuần (Lab 1 + Capstone 2: 4 phòng liên thông, FSM Nhân vật & Boss 3 giai đoạn, Hit-stop/Shake/Hạt, Audio Sprite, Lưu/Tải `localStorage`, HUD + Minimap + Cần ảo).
> - **Khung hình & Camera**: Màn dọc đa nền tảng **`720 × 1280 px` (9:16)** với `Phaser.Scale.FIT` + `CENTER_BOTH`, `pixelArt: true`, kết hợp **Camera Zoom `1.5x`** (vùng nhìn thực trong thế giới `480 × 853 px` ≈ `15 × 26.6` ô `32 px`, luôn thấy rõ bục đáp trước khi rời mép).
> - **Tài nguyên (`public/assets/`)**: Xây dựng script `scripts/generate-assets.mjs` sinh trực tiếp các tệp vật lý chuẩn xác (Texture Atlas `characters.png` + `characters.json`, ảnh địa hình `terrain_extruded.png` đã đệm viền 1px, bản đồ Tiled `level1.json` 4 phòng, và Audio Sprite `.wav` + `.json`).
> - **Cơ chế & Cân bằng**: Mở sẵn Chạy / Nhảy / Lướt (`Shift`, `180 ms` i-frames) / Chém (`J`) + phím phụ `WASD`; Player **3 Tim** (hồi đầy & lưu tại Checkpoint; rơi bẫy/hố trừ 1 tim + hồi vị trí đất chắc gần nhất kèm `1s` bất tử); Quái thường **2 HP** (`+50` điểm); Boss **9 HP** chia 3 giai đoạn × 3 HP (`+500` điểm); Xu **`+20` điểm** (6 xu đầu đạt `SCORE: 120` đúng Hình 1).
> - **Giao diện & Cây thư mục**: Giữ nguyên **đúng 14 tệp trong `src/`**; mọi màn hình (`Start`, `HUD + Minimap`, `Pause`, `Game Over`, `Victory`, `Boss Bar`, `Virtual Joystick + 3 nút cảm ứng`) vận hành trong `UIScene.ts`, có nút bật/tắt thử cần ảo ngay trên máy tính.

---

## Định hướng Thiết kế Thẩm mỹ (`/frontend-design` & `/ui-ux-pro-max`)

### 1. Design Direction Summary
- **Aesthetic Name**: *Crimson Scarf: Emerald Valley to Obsidian Peak* (Pixel-Art Tactile Sanctuary)
- **DFII Score**: **14 / 15** (`Impact: 4 + Fit: 5 + Feasibility: 5 + Performance: 5 − Consistency Risk: 1`)
- **Differentiation Callout**: *“Giao diện tránh hoàn toàn kiểu khung web AI đại trà bằng cách dựng một buồng máy Arcade đá đen viền pixel sắc cạnh bên ngoài Canvas 9:16, đồng bộ bảng màu ngọc lục bảo — khăn đỏ thẫm — vàng hổ phách xuyên suốt từ Parallax 3 lớp, HUD tim/minimap pixel cho đến hiệu ứng báo đòn đỏ rực của Shadow Boss, không dùng bất kỳ emoji nào làm icon.”*

### 2. Design System Snapshot
- **Bảng màu chủ đạo (CSS Variables & Canvas Palette)**:
  - `--bg-obsidian: #090d16` (Nền khung sân khấu tối sâu làm nổi khung game 9:16)
  - `--panel-slate: #131b2e` / `--border-rune: #2c3e66` (Khung bảng HUD, Pause, Start, Minimap)
  - `--accent-crimson: #e11d48` (Khăn quàng nhân vật, tim máu, viền cảnh báo Boss lao)
  - `--accent-gold: #fbbf24` (Đồng xu chỉ đường, điểm số, hiệu ứng Checkpoint)
  - `--accent-sky: #38bdf8` (Thanh tiến độ `PreloadScene` đúng mã `0x38bdf8` tài liệu, vệt Dash gió)
- **Typography & Tương tác**:
  - Font hiển thị kiểu Pixel/Monospace sắc nét (`"Courier New", Consolas, monospace` kết hợp vẽ pixel bitmap/text có stroke đậm `4.5:1+` contrast).
  - Tất cả nút bấm tương tác trong `UIScene` (`CHƠI MỚI`, `TIẾP TỤC`, `TẠM DỪNG`, `ÂM THANH`, `CẦN ẢO`, và 3 nút cảm ứng `JUMP` / `DASH` / `SLASH`) đều đạt kích thước vùng chạm tối thiểu **`>= 56 × 56 px`** (vượt ngưỡng chuẩn `44 × 44 px` của `ui-ux-pro-max`), có phản hồi hover/press rõ ràng và tôn trọng `prefers-reduced-motion` ở lớp vỏ HTML.

---

## Sơ đồ Kiến trúc & Bố cục Bốn Phòng Liên Thông

### 1. Bản đồ Thế giới `level1.json` (`80 × 48` ô = `2560 × 1536 px`)

Bố cục khớp nguyên bản sơ đồ trang 2 của tài liệu (`04 ↔ 03` ở tầng trên, `01 ↔ 02` ở tầng dưới, trục leo/thả so le `02 ↕ 03` bên phải):

```mermaid
flowchart TD
    subgraph Upper["Tầng Trên (y: 0..768 px)"]
        direction RL
        R03["03 · Sườn núi (x: 1280..2560)\nChạy về trái, lướt qua vực rộng\nĐiểm lưu (Checkpoint) an toàn trước cửa Boss"]
        R04["04 · Đỉnh núi (x: 0..1280)\nĐấu trường Shadow Boss 3 giai đoạn\nSàn thấp để lướt + Bục cao để né"]
        R03 <-->|"Cửa đỉnh núi"| R04
    end

    subgraph Lower["Tầng Dưới (y: 768..1536 px)"]
        direction LR
        R01["01 · Thung lũng (x: 0..1280)\nPlayerSpawn bên trái, đường cỏ thấp an toàn\nĐường xu chỉ đỉnh nhảy + Cụm xu cao thưởng khi quay lại"]
        R02["02 · Vách đá (x: 1280..2560)\nQuái tuần tra tách khỏi bục đáp đầu\nBẫy gai nhìn thấy trước + Bục 1 chiều leo lên"]
        R01 <-->|"Lối thông thung lũng"| R02
    end

    R02 <-->|"Giếng bục 1 chiều so le\n(Nhảy xuyên từ dưới lên / Thả rơi về)"| R03
```

### 2. Luồng Dữ liệu & Vòng đời Bốn Scene

```mermaid
sequenceDiagram
    participant Boot as BootScene
    participant Save as SaveManager
    participant Preload as PreloadScene
    participant Game as GameScene
    participant UI as UIScene
    participant Bus as EventBus

    Boot->>Save: load() kiểm tra JSON localStorage
    Boot->>Preload: scene.start('PreloadScene')
    Preload->>Preload: Thanh tiến độ 0x38bdf8 + Nạp Atlas, Extruded Tileset, Tiled JSON, AudioSprite
    Preload->>Game: scene.start('GameScene')
    Game->>UI: scene.launch('UIScene') chạy song song
    UI->>Bus: Đăng ký SCORE_CHANGED, PLAYER_HP_CHANGED, ENEMY_KILLED, GAME_OVER (+ gỡ ở SHUTDOWN)
    UI-->>Game: Người chơi chọn CHƠI MỚI hoặc TIẾP TỤC
    Game->>Bus: emit('score:changed' | 'player:hp-changed' | 'enemy:killed' | 'game:over')
    Game->>Save: save() khi chạm Checkpoint hoặc hạ Boss giai đoạn 3
```

---

## Proposed Changes

### 1. Cấu hình Dự án, Dependencies & Quy tắc Antigravity

Cài đặt `phaser` (nhánh v3 ổn định `^3.88.2`) và `phaser3-rex-plugins` (`^1.80.16`), đồng thời thiết lập `tsconfig.json` bật `strict: true` + `noUnusedLocals: true` tương thích với TypeScript 7 (`erasableSyntaxOnly: true` — dùng `as const` thay cho `enum` và khai báo thuộc tính tường minh).

#### [MODIFY] [package.json](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/package.json)
- Thêm `"dependencies"` gồm `"phaser"` và `"phaser3-rex-plugins"`.
- Thêm script `"generate:assets": "node scripts/generate-assets.mjs"` và nối vào `"predev"` / `"prebuild"` để tài nguyên luôn đồng bộ.

#### [MODIFY] [tsconfig.json](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/tsconfig.json)
- Bật `"strict": true` bên cạnh `"noUnusedLocals": true` và `"noUnusedParameters": true` theo Mục 1.1.

#### [NEW] [phaser-ts.md](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/.agent/rules/phaser-ts.md)
- Ghi đầy đủ 5 quy tắc bắt buộc cho Antigravity IDE theo Mục 1.3 / Trang 9:
  1. Không cấp phát đối tượng mới (`new`, mảng tạm, closure rác) trong vòng lặp `update` / `preUpdate`.
  2. Gỡ mọi listener `EventBus` khi Scene phát sự kiện `SHUTDOWN`.
  3. Tách biệt hoàn toàn vật lý thế giới (`GameScene`) và giao diện (`UIScene`).
  4. Ưu tiên cặp PNG + JSON của Texture Atlas.
  5. Kiểm thử qua Browser Subagent ở `localhost:5173` (Console, FPS, thao tác nhập) sau thay đổi lớn.

#### [MODIFY] [index.html](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/index.html)
#### [MODIFY] [style.css](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/style.css)
#### [DELETE] [counter.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/counter.ts)
- Dọn tệp mẫu `src/counter.ts` (và các ảnh mẫu không dùng trong `src/assets/`) để thư mục `src/` chỉ giữ đúng 14 tệp kiến trúc + `style.css` cho khung trang.
- Thiết kế lớp vỏ HTML/CSS tối giản sắc sảo: nền đá đen `--bg-obsidian`, căn giữa khung Canvas `720 × 1280`, khóa cuộn cảm ứng (`touch-action: none`, `overscroll-behavior: none`) để chơi mượt trên cả mobile lẫn desktop.

---

### 2. Pipeline Sinh Tài Nguyên Pixel-Art, Extruded Tileset, Tiled JSON & Audio Sprite

Sử dụng script Node thuần (dùng `zlib` có sẵn của Node.js để nén PNG chuẩn CRC32/Deflate và sinh PCM WAV chuẩn xác — không cần cài thư viện native nặng dễ lỗi trên Windows).

#### [NEW] [generate-assets.mjs](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/scripts/generate-assets.mjs)
Sinh tự động ra thư mục `public/assets/`:
1. **`public/assets/atlas/characters.png` & `characters.json`** (Texture Atlas JSON Hash chuẩn Phaser 3, khóa `characters`):
   - `player_idle_0..3`, `player_run_0..5`, `player_jump_0..1`, `player_fall_0..1`, `player_dash_0..1`, `player_attack_0..2` (Nhà thám hiểm đeo khăn đỏ bay theo chuyển động, kích thước frame `32 × 32 px`).
   - `slash_fx_0..2` (Vệt kiếm hình lưỡi liềm).
   - `enemy_walk_0..3`, `enemy_hit_0` (Quái đá bóng tối tuần tra `32 × 32 px`).
   - `boss_idle_0..3`, `boss_move_0..3`, `boss_charge_0..1`, `boss_cooldown_0..1` (Shadow Boss giáp gai `64 × 64 px`).
   - `coin_0..3` (Đồng xu vàng xoay lấp lánh `16 × 16 px`).
   - `checkpoint_idle_0`, `checkpoint_active_0..1` (Đài đá cổ ngữ lưu game `32 × 48 px`).
   - `heart_full`, `heart_empty`, `particle_gold`, `particle_crimson`, `particle_dust`, `icon_sound_on`, `icon_sound_off`, `icon_pause`, `icon_gamepad`.
2. **`public/assets/maps/terrain_extruded.png`** (Khóa `terrain_img`):
   - Ô gốc `32 × 32 px`, xuất kèm **viền đệm extrude `1 px`** quanh từng ô (`34 × 34 px` mỗi slot → **`margin: 1`, `spacing: 2`** đúng thông số trang 5!), triệt tiêu 100% lỗi hở vạch trắng (tile bleeding) khi camera nội suy `0.1`.
   - Gồm các tile: Đất phủ cỏ mặt trên, đất sâu, tường đá vách núi, đá phủ dây leo, bục đá nổi, **bục gỗ/đá một chiều** (`oneWay: true`), gai nhọn bẫy (`Hazards`), cỏ hoa/dây leo/cột đá cổ (`Decor`), và 3 dải màu/họa tiết nền Parallax.
3. **`public/assets/maps/level1.json`** (Khóa `level1`, chuẩn Tiled JSON `1.10`):
   - Nhúng định nghĩa tileset `terrain` (`tilewidth: 32, tileheight: 32, margin: 1, spacing: 2`, thuộc tính tile `collides: true` cho đất/tường và `oneWay: true` cho bục xuyên một chiều).
   - 3 Tile Layers tại `(0, 0)`: `Decor`, `Ground`, `Hazards`.
   - 1 Object Layer `Spawns` chứa đầy đủ:
     - `PlayerSpawn` (`name: "PlayerSpawn"` tại đầu trái Phòng 01).
     - ~35 đối tượng `Coin` (giữ đúng cả `name: "coin_01".."coin_35"` để lưu danh sách xu đã nhặt và `type: "Coin"` theo ví dụ trang 5).
     - Các `EnemySpawn` (`name: "EnemySpawn"`) ở Phòng 02 và Phòng 03, cộng với 1 `EnemySpawn` có thuộc tính Tiled `properties: [{ name: "isBoss", type: "bool", value: true }]` tại Phòng 04.
     - 2 `Checkpoint` (`name: "Checkpoint"`): một ở cuối Phòng 02 trước giếng leo và một ở cuối Phòng 03 trên đất chắc ngay trước cửa vào Boss Phòng 04.
4. **`public/assets/audio/game_audio.wav` & `game_audio.json`** (Audio Sprite tổng < 450 KB):
   - Chứa đoạn loop nhạc nền phiêu lưu chiptune (`bgm_loop`) và các hiệu ứng âm thanh tách mốc thời gian chuẩn (`coin`, `jump`, `dash`, `slash`, `hit_enemy`, `hit_boss`, `player_hurt`, `boss_telegraph`, `checkpoint`, `gameover`, `victory`).

---

### 3. Cấu hình & Hằng số (`src/config/`)

#### [NEW] [constants.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/config/constants.ts)
Tập trung toàn bộ thông số vật lý, thời gian và cân bằng:
```typescript
export const GAME_WIDTH = 720;
export const GAME_HEIGHT = 1280;
export const CAMERA_ZOOM = 1.5;
export const CAMERA_LERP = 0.1;

export const GRAVITY_Y = 1100;
export const PLAYER_SPEED = 210;
export const PLAYER_JUMP_VELOCITY = -460;
export const PLAYER_DASH_SPEED = 520;
export const PLAYER_DASH_DURATION_MS = 180;
export const PLAYER_DASH_COOLDOWN_MS = 550;
export const PLAYER_ATTACK_DURATION_MS = 220;
export const PLAYER_INVULNERABLE_MS = 1000;

export const COYOTE_TIME_MS = 100;
export const JUMP_BUFFER_MS = 100;

export const PLAYER_MAX_HP = 3;
export const ENEMY_MAX_HP = 2;
export const BOSS_MAX_HP = 9; // 3 giai đoạn: 9-7, 6-4, 3-1

export const BOSS_DETECT_RADIUS = 250;
export const BOSS_TELEGRAPH_MS = 500;
export const HIT_STOP_MS = 60;
export const HIT_FLASH_MS = 80;
export const SHAKE_DURATION_MS = 120;
export const SHAKE_INTENSITY = 0.008;

export const SCORE_COIN = 20;
export const SCORE_ENEMY = 50;
export const SCORE_BOSS = 500;
```

#### [NEW] [gameConfig.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/config/gameConfig.ts)
- Cấu hình `Phaser.Types.Core.GameConfig`:
  - `type: Phaser.AUTO`, `parent: 'app'`, `width: 720`, `height: 1280`
  - `pixelArt: true`, `roundPixels: true`
  - `scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }`
  - `physics: { default: 'arcade', arcade: { gravity: { x: 0, y: GRAVITY_Y }, debug: false } }`
  - `scene: [BootScene, PreloadScene, GameScene, UIScene]`

---

### 4. Lõi Kiến trúc Dùng Chung (`src/core/`)

#### [NEW] [EventBus.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/core/EventBus.ts)
- Giữ nguyên 4 sự kiện gốc theo Mục 2.1 (`SCORE_CHANGED: 'score:changed'`, `PLAYER_HP_CHANGED: 'player:hp-changed'`, `ENEMY_KILLED: 'enemy:killed'`, `GAME_OVER: 'game:over'`) và bổ sung sự kiện đồng bộ điều phối UI (`ROOM_CHANGED`, `BOSS_HP_CHANGED`, `CHECKPOINT_SAVED`, `GAME_VICTORY`, `UI_ACTION`).
- Cung cấp `TypedEventBus` bọc `Phaser.Events.EventEmitter` ràng buộc kiểu payload chặt chẽ cho từng `on` / `off` / `emit`.

#### [NEW] [StateMachine.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/core/StateMachine.ts)
- Giao diện `IState` gồm `readonly name: string`, `enter(): void`, `update(time: number, delta: number): void`, `exit(): void`.
- `StateMachine` lưu bảng các state được khởi tạo **1 lần duy nhất** lúc tạo thực thể; khi `changeState(nextName)` sẽ gọi `current.exit()` rồi `next.enter()`, và mỗi khung hình chỉ gọi `current.update(time, delta)` — cam kết **0 cấp phát bộ nhớ** trong vòng lặp.

#### [NEW] [ObjectPool.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/core/ObjectPool.ts)
- Đặt lớp bọc `ObjectPool<T extends Phaser.Physics.Arcade.Sprite>` dựa trên `Phaser.Physics.Arcade.Group`, kèm các thực thể dùng lại theo đúng đề xuất trang 3 & trang 8:
  - `CoinItem` (lưu `coinId`, đánh dấu `collected` ngay chạm đầu tiên, tắt `body.enable = false` và `killAndHide`).
  - `PatrolEnemy` (quái tuần tra qua lại trên bục, tự quay đầu ở mép vực/tường, `2 HP`, nháy trắng khi trúng đòn, thu hồi khi hết máu).
  - `Bullet` & `BulletPool` (`maxSize: 200`, `runChildUpdate: true`, tuổi thọ `2000 ms` trừ theo `delta` trong `preUpdate`, sẵn sàng cho hiệu ứng tia bóng tối hoặc mở rộng).
  - `SparkPool` / chữ nổi điểm thưởng tái sử dụng `Phaser.GameObjects.Text` & `Sprite` tạo sẵn, tuyệt đối không `new` khi chiến đấu.

---

### 5. Hệ thống Âm thanh & Lưu Tiến Trình (`src/systems/`)

#### [NEW] [AudioManager.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/systems/AudioManager.ts)
- Phát BGM vòng lặp và SFX từ Audio Sprite `game_audio`.
- Lưu bảng `lastPlayedAt` cho từng khóa SFX với khoảng nghỉ riêng (`coin: 55 ms`, `slash: 90 ms`, `hit_enemy: 70 ms`, `jump: 80 ms`...) để âm thanh không chồng chéo chói tai.
- Tự động mở khóa Web Audio trên thao tác nhấn đầu tiên và đồng bộ trạng thái `muted`.

#### [NEW] [SaveManager.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/systems/SaveManager.ts)
- Cấu trúc `SaveData` (`version: 1`, `roomId: 1 | 2 | 3 | 4`, `checkpointX: number`, `checkpointY: number`, `score: number`, `hp: number`, `collectedCoins: string[]`, `bossDefeated: boolean`, `muted: boolean`).
- Bọc toàn bộ `localStorage.getItem` / `setItem` / `removeItem` trong `try/catch` kèm hàm kiểm định schema `isValidSaveData()`; nếu dữ liệu hỏng thì trả về mặc định an toàn, nếu trình duyệt chặn ghi thì trả cờ `storageBlocked` để `UIScene` báo nhẹ mà vẫn cho chơi bình thường.

---

### 6. Thực thể Nhân vật & Shadow Boss (`src/entities/`)

#### [NEW] [Player.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/entities/Player.ts)
- Kế thừa `Phaser.Physics.Arcade.Sprite`, nhận lệnh trừu tượng thống nhất từ cả **Bàn phím** (`Left/Right` hoặc `A/D`, `Space/W/Up`, `Shift/L`, `J/K`) và **Cần ảo cảm ứng** (`VirtualInputState`).
- **6 Trạng thái FSM** đặt gọn trong `Player.ts`:
  - `IdleState`, `RunState`, `JumpState`, `FallState`, `DashState` (`180 ms` lướt ngang không chịu trọng lực + **bất tử i-frames** để lướt xuyên cú lao Boss), `AttackState` (`220 ms` kích hoạt vùng chém phía trước mặt).
- **Coyote Time `100 ms` & Jump Buffering `100 ms`**:
  - Đếm ngược `coyoteTimerMs` khi vừa rời mặt đất mà chưa nhảy; đếm ngược `jumpBufferTimerMs` khi bấm nhảy trên không và thực thi tức thì ngay khung hình chạm đất.
- **Xử lý Đòn chém không trùng sát thương**:
  - Dùng `swingHitTargets: Set<unknown>` cấp phát sẵn một lần trong `Player`, gọi `.clear()` mỗi khi bắt đầu `AttackState`, đảm bảo mỗi quái/Boss chỉ nhận tối đa **1 lần sát thương** trong cùng một nhát chém.

#### [NEW] [Boss.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/entities/Boss.ts)
- Kế thừa `Phaser.Physics.Arcade.Sprite`, `9 HP` chia làm **3 giai đoạn** (`GĐ 1: 9..7 HP`, `GĐ 2: 6..4 HP`, `GĐ 3: 3..1 HP`), áp dụng độ khó mới từ chu kỳ ra đòn kế tiếp.
- **4 Trạng thái FSM** theo Mục 4.2:
  1. `PatrolState`: Tuần tra nhịp nhàng ở khu vực Đỉnh núi; khi khoảng cách tới Player `<= 250 px` thì chuyển sang `ChaseState`.
  2. `ChaseState`: Bám theo Player; khi hai bên cùng tầm mặt sàn và đường lao thông thoáng thì chuyển sang `ChargeAttackState`.
  3. `ChargeAttackState`: **Chốt hướng lao ngay khi bắt đầu**, nháy đỏ cảnh báo đúng **`500 ms`** để người chơi đọc tín hiệu (nhảy lên bục cao hoặc lướt qua), sau đó phóng tốc độ cao. Ở **Giai đoạn 3**, Boss thực hiện **2 lượt lao liên tiếp** (mỗi lượt đều nháy đỏ đủ `500 ms` khóa hướng mới) rồi mới sang hồi chiêu!
  4. `CooldownState`: Đứng thở hồi chiêu để người chơi phản công (`GĐ 1: 2000 ms`, `GĐ 2: 1100 ms`, `GĐ 3: 1350 ms`); hết hồi chiêu nếu Player còn trong `250 px` thì `ChaseState`, ngược lại về `PatrolState`.

---

### 7. Vòng đời Bốn Scene & Điểm vào (`src/scenes/` & `src/main.ts`)

#### [NEW] [BootScene.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/scenes/BootScene.ts)
- Khởi tạo Scale Manager, đọc dữ liệu lưu qua `SaveManager.load()`, đồng bộ trạng thái tắt tiếng ban đầu và chuyển sang `PreloadScene`.

#### [NEW] [PreloadScene.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/scenes/PreloadScene.ts)
- Hiển thị khung nền tải cùng thanh tiến độ màu `0x38bdf8`, cao `20 px`, rộng từ `0 → 400 * progress px` theo đúng quy ước trang 4.
- Nạp `characters` (`assets/atlas/characters.png` + `.json`), `terrain_img` (`assets/maps/terrain_extruded.png`), `level1` (`assets/maps/level1.json`), và Audio Sprite `game_audio`, tạo toàn bộ animation clip một lần trước khi mở `GameScene`.

#### [NEW] [GameScene.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/scenes/GameScene.ts)
- Dựng nền Parallax 3 lớp 2.5D, nạp bản đồ `level1`, nối tileset `terrain` với `terrain_img` (`margin: 1, spacing: 2`).
- Cấu hình va chạm `Ground`: các ô `collides: true` chặn cả 4 hướng; các ô **bục một chiều (`oneWay: true`)** dùng callback kiểm tra chỉ đỡ khi thực thể đang rơi (`velocity.y >= 0`) và đáy thân ở khung trước nằm phía trên mặt bục (cho phép nhảy xuyên từ dưới lên và không kẹt cạnh bên!).
- Duyệt lớp `Spawns`: tạo `Player` (tại điểm lưu nếu chọn *Tiếp tục*, hoặc tại `PlayerSpawn` nếu *Chơi mới*), khởi tạo `ObjectPool` cho toàn bộ `Coin` (bỏ qua các mã xu đã có trong `collectedCoins` khi tải game), sinh `PatrolEnemy`, `Checkpoint` và `Boss`.
- Thiết lập Camera giới hạn `(0, 0, map.widthInPixels, map.heightInPixels)`, bám theo `Player` với `lerp (0.1, 0.1)`, `roundPixels = true`, `zoom = 1.5`, tính toán phòng hiện tại (`01..04`) theo tọa độ để báo về Minimap.
- Thực thi **Phản hồi khi chém trúng Boss / Quái**: tạm dừng `this.physics.world.pause()` trong **`60 ms`**, nhuộm trắng `0xffffff` **`80 ms`**, rung camera **`120 ms`** cường độ **`0.008`**, và bung hạt từ bể hạt tạo sẵn.
- Khởi chạy song song `UIScene`, tạm dừng nhận điều khiển cho tới khi người chơi nhấn bắt đầu trên `UIScene`, và gỡ sạch mọi đăng ký sự kiện trong `SHUTDOWN`.

#### [NEW] [UIScene.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/scenes/UIScene.ts)
- **HUD cố định góc trên**:
  - Bên trái: Dãy **3 Tim đỏ** + bộ đếm `SCORE: 000` (cập nhật mượt trên đối tượng `Text` tạo sẵn).
  - Chính giữa / dưới thanh trên: **Thanh máu Shadow Boss chia 3 khúc rõ rệt** (chỉ trượt ra khi vào Phòng 04).
  - Bên phải: **Minimap 4 Phòng 2×2** sáng đèn phòng đang đứng & ký hiệu đầu lâu phòng Boss + các nút `48 × 48 px` cho **Âm thanh**, **Bật/Tắt Cần ảo**, và **Tạm dừng (`Esc`)**.
- **Các Màn hình Phủ (Overlays)**:
  - **Start Screen**: Tiêu đề *SHADOW METROIDVANIA*, nút `CHƠI MỚI`, nút `TIẾP TỤC` (hiển thị phòng & điểm đã lưu nếu có bản lưu hợp lệ), bảng tóm tắt phím điều khiển.
  - **Pause Menu (`Esc`)**: `TIẾP TỤC CHƠI`, `CHƠI LẠI TỪ ĐIỂM LƯU`, `BẬT/TẮT ÂM THANH`.
  - **Game Over**: Hiện điểm hiện tại, nút `THỬ LẠI TỪ ĐIỂM LƯU` và `CHƠI MỚI TỪ ĐẦU`.
  - **Victory Screen** (khi hạ Boss ở giai đoạn 3): Lưu cờ chiến thắng, hiển thị tổng điểm chung cuộc, lượng xu thu thập và nút `CHƠI LẠI`.
- **Điều khiển Cảm ứng**:
  - Tích hợp `VirtualJoystick` từ `phaser3-rex-plugins` ở góc dưới trái và 3 nút lớn (`JUMP`, `DASH`, `ATK`) ở góc dưới phải; tự động bật trên thiết bị cảm ứng hoặc khi người chơi bật nút thử nghiệm cần ảo trên máy tính.
- Gỡ đúng tất cả hàm nhận `EventBus` khi `UIScene` phát `SHUTDOWN` (chống nhân đôi HUD khi chơi lại nhiều lần).

#### [MODIFY] [main.ts](file:///e:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/platformer_phaser3/src/main.ts)
- Nhập `style.css` và `gameConfig`, khởi tạo `new Phaser.Game(gameConfig)`.

---

## Verification Plan

### 1. Kiểm tra Kiểu, Build & Dung lượng Gói (`Automated Build Checks`)
Chạy trong thư mục dự án:
```powershell
node scripts/generate-assets.mjs
npm run build
```
- Xác nhận `tsc && vite build` biên dịch **0 lỗi, 0 cảnh báo** dưới cờ `strict: true` và `noUnusedLocals: true`.
- Đo tổng dung lượng thư mục `dist/` (bao gồm mã nguồn đóng gói + toàn bộ `assets/atlas`, `assets/maps`, `assets/audio`) đảm bảo **dưới 2 MB** theo Mục 5.1.
- Kiểm tra cây thư mục `src/` giữ đúng danh sách 14 tệp chuẩn kiến trúc.

### 2. Nghiệm thu Trực tiếp qua Browser Subagent (Quy tắc 5 — `.agent/rules/phaser-ts.md`)
Khởi chạy `npm run dev` tại `http://localhost:5173` và điều phối **Browser Subagent** thực hiện chuỗi kiểm thử:
1. **Console & Khởi động**: Xác nhận `PreloadScene` nạp đủ tài nguyên không có lỗi 404 hay lỗi WebGL/Console, vào màn hình Start trong `UIScene`.
2. **Luồng Chơi & Chống rò rỉ EventBus**: Bắt đầu chơi, nhặt xu ở Phòng 01 (điểm tăng đúng `+20`/xu một lần duy nhất), thử tạm dừng/chơi lại nhiều lượt để xác nhận HUD không bị nhân đôi listener.
3. **Vật lý, Bục 1 chiều & Camera**: Di chuyển sang Phòng 02, kiểm tra nhảy xuyên bục 1 chiều từ dưới lên phòng 03, kiểm tra không hở đường trắng giữa các ô đất khi camera cuộn, và thử bật Cần ảo cảm ứng ngay trên giao diện.
4. **Checkpoint, Lưu/Tải `localStorage` & Đấu Boss**: Kiểm tra kích hoạt điểm lưu ở Phòng 03, tải lại trang (`reload`), xác nhận nút `TIẾP TỤC` đưa nhân vật về đúng điểm lưu và các đồng xu đã nhặt không xuất hiện lại; tiến vào Phòng 04 xác nhận thanh máu Boss 3 giai đoạn và tín hiệu nháy đỏ `0.5s`.
5. **Đo FPS**: Kiểm tra `game.loop.actualFps` duy trì ổn định quanh mốc 60 FPS.

### 3. Hướng dẫn Kiểm thử Thủ công cho Bạn (`Manual Verification`)
- Mở `http://localhost:5173`:
  - Dùng `Mũi tên Trái/Phải` (hoặc `A/D`) để chạy, `Space` để cảm nhận **Coyote Time** (nhảy trễ nhẹ ở mép vực) và **Jump Buffer** (bấm nhảy trước khi chạm đất).
  - Sang Phòng 02 chém quái (`J`), nhảy xuyên các bục một chiều leo lên Phòng 03, dùng `Shift` lướt qua khe vực và chạm Đài Cổ Ngữ để lưu game.
  - Bước sang trái vào Phòng 04 đối đầu **Shadow Boss**: quan sát nhịp nháy đỏ `0.5s`, nhảy lên bục cao hoặc bấm `Shift` lướt xuyên đòn rồi phản công khi Boss hồi chiêu (cảm nhận `Hit-stop 60ms` + lóe trắng + rung camera, đặc biệt ở Giai đoạn 3 khi Boss lao 2 lượt liên tiếp!).
