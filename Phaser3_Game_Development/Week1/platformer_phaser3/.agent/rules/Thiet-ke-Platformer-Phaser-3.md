# Platformer 2D với Phaser 3

*Giáo trình trang 1–2, 5 và 9  •  Hình 1, mục 3.1 và 6.1*

**Ý tưởng đề xuất**  Một nhà thám hiểm đeo khăn đỏ chạy qua thung lũng. Đồng xu lơ lửng đánh dấu đỉnh cú nhảy, hai đồng kế tiếp chỉ nơi đáp. Nếu hụt chân, nhân vật rơi xuống đường cỏ phía dưới, vẫn nhặt được một đồng và có cơ hội leo trở lại.

### Khung cảnh mẫu

**Hình 1, trang 2**  Đồ họa pixel nhìn ngang. Phía xa là trời xanh, mây vàng, núi và rừng. Ở gần là đất phủ cỏ, các bục đá có dây leo và xu vàng. Góc trên trái hiển thị `SCORE: 120` cùng ba tim đỏ.

Đây là một thời điểm trong hình minh họa. PDF không ấn định điểm lúc bắt đầu, số máu tối đa hay số xu của cả màn. Việc dùng xu để chỉ đường là đề xuất thiết kế.

### Hai mốc của cùng một dự án

| Mốc | Phạm vi theo giáo trình | Kết quả cần thấy |
|---|---|---|
| Lab 1 · §3.1 | Platformer nâng cao với Tiled Map và camera. | Đọc bản đồ, sinh nhân vật và xu, đứng trên đất, nhảy qua bục. Camera bám theo và dừng ở biên. |
| Capstone 2 · §6.1 | **Shadow Metroidvania** có 4 phòng liên thông, Boss 3 giai đoạn và lưu, tải tiến trình bằng `localStorage`. | Có thể đi qua 4 phòng, đối mặt Boss và tiếp tục từ dữ liệu đã lưu. |

> **Cách đọc**  “Giáo trình” chỉ nội dung ghi trong bài. “Hình” và “ví dụ” cho biết chi tiết minh họa. “Đề xuất” là những lựa chọn để biến bài tập thành một game có thể triển khai. Việc nối Lab 1 với Capstone 2 cũng là một đề xuất.

### Tra cứu nhanh

**02** Bốn phòng  ·  **03** Cây thư mục  ·  **04** Khởi động  ·  **05** Bản đồ  ·  **06** Nhân vật và Boss  ·  **07** Sự kiện và lưu game  ·  **08** Hiệu năng  ·  **09** Nghiệm thu  ·  **10** Đối chiếu nguồn

---

## 02. Đường đi qua bốn phòng

*Giáo trình trang 2–3, 5, 8–9  •  Hình 1, 2, 4 và Capstone 2*

> **Đề xuất bố trí**  Chia bản đồ `level1.json` thành bốn khu liền nhau, cho phép quay lại theo lối cũ. Tên phòng, hướng đi, vị trí xu, điều khiển và điều kiện kết thúc dưới đây là các lựa chọn thiết kế để cụ thể hóa Capstone 2.

**Sơ đồ đường đi**  01 Thung lũng ↔ 02 Vách đá ↔ 03 Sườn núi ↔ 04 Đỉnh núi. Phòng 03 nằm trên 02. Phòng 04 nằm bên trái 03.

### Cách từng phòng chuẩn bị cho trận cuối

| Phòng | Người chơi làm gì | Bố trí trong Tiled |
|---|---|---|
| 01 · Thung lũng | Tập chạy, nhảy và đọc đường xu theo Hình 1. Trượt chân vẫn còn đường đi. | Đặt điểm đầu bên trái, đường đất thấp liên tục và các bục cỏ cao dần về bên phải. Chừa lối từ đường thấp lên cửa ra. |
| 02 · Vách đá | Quan sát quái, chọn nhảy qua hoặc chém. Sau đó nhảy xuyên bục từ dưới để leo lên. | Tách quái khỏi điểm đáp đầu tiên. Đặt bẫy có thể thấy trước khi nhảy, nối các bục một chiều lên phòng 03. |
| 03 · Sườn núi | Chạy về trái, tập lướt qua khoảng trống. Chạm điểm lưu trước trận Boss. | Đặt xu ở mép xuất phát và nơi đáp. Chừa đường quay về phòng 02. Điểm lưu nằm trên đất chắc, ngoài vùng tấn công. |
| 04 · Đỉnh núi | Nhận ra tín hiệu đỏ, né cú lao rồi phản công lúc Boss hồi chiêu. | Lặp lại đường thấp và bục cao của phòng 01. Đường thấp để lướt, bục cao để né. Chừa khoảng trống ở cửa vào. |

### Điều khiển và nhịp một lượt chơi

**Máy tính**  Mũi tên trái, phải để chạy. Space để nhảy, Shift để lướt, J để chém, Esc để tạm dừng. **Cảm ứng**  Dùng cần ảo bên trái và ba nút nhảy, lướt, chém bên phải. Cả hai cách điều khiển đều chuyển lệnh về Player.

**Luồng chơi**  Start → chơi mới hoặc tiếp tục → qua các phòng → đấu Boss. Hết máu thì hiện Game Over và cho thử lại từ điểm lưu gần nhất. Hạ Boss ở giai đoạn ba thì lưu kết quả, hiện tổng điểm và cho phép chơi lại.

**Đường quay lại**  Xếp các bục giữa phòng 02 và 03 so le để có thể nhảy lên rồi thả mình xuống qua khoảng trống. Khi trở về phòng 01, người chơi có thể dùng cú lướt vừa luyện để lấy những đồng xu cao đã bỏ lỡ.

---

## 03. Cây thư mục và trách nhiệm

*Giáo trình trang 1–2, 4–5 và 7–8  •  Mục 1.1–1.3, 2.2, 3.1 và 4.1–4.2*

**Giữ nguyên 14 tệp trong** `src/` **theo mục 1.2.** Cột bên phải giải thích phần việc khi triển khai. Sơ đồ này chỉ mô tả cấu trúc dự kiến.

```text
src/
├── config/
│   ├── gameConfig.ts      Scale, Physics, PixelArt
│   └── constants.ts       PLAYER_SPEED, GRAVITY và thông số cân bằng
├── core/
│   ├── EventBus.ts        Sự kiện giữa GameScene và UIScene
│   ├── StateMachine.ts    Máy trạng thái dùng chung
│   └── ObjectPool.ts      Lớp bọc Phaser.Physics.Arcade.Group
├── entities/
│   ├── Player.ts          Arcade.Sprite, điều khiển và FSM nhân vật
│   └── Boss.ts            Hành vi, giai đoạn và FSM của Boss
├── systems/
│   ├── AudioManager.ts    Nhạc nền, hiệu ứng âm thanh, tắt tiếng
│   └── SaveManager.ts     Đọc và ghi localStorage an toàn
├── scenes/
│   ├── BootScene.ts       Khởi tạo, đọc tiến trình
│   ├── PreloadScene.ts    Tải tài nguyên, hiển thị tiến độ
│   ├── GameScene.ts       Bản đồ, thực thể, vật lý và camera
│   └── UIScene.ts         Giao diện chạy song song
└── main.ts                Điểm vào, khởi tạo game theo cấu hình
```

### Các đường dẫn ngoài src

| Đường dẫn trong dự án | Công dụng và căn cứ |
|---|---|
| `tsconfig.json` | Bật cả `strict` và `noUnusedLocals` theo mục 1.1. |
| `.agent/rules/phaser-ts.md` | Năm quy tắc cho Antigravity IDE ở mục 1.3. |
| `public/assets/atlas/` | Đặt `characters.png` và `characters.json` để khớp đường tải ở mục 2.2. Thư mục gốc `public/` là cách bố trí đề xuất cho Vite. |
| `public/assets/maps/` | Chứa `level1.json` và ảnh tileset. Mục 3.1 đặt tên khóa ảnh là `terrain_img`, chưa chỉ định tên tệp ảnh. |
| `dist/` | Kiểm tra dung lượng bản đóng gói theo mục 5.1. |

> **Đề xuất giữ đúng cây mẫu**  Đặt các trạng thái cụ thể trong `Player.ts` và `Boss.ts`. Đặt phần dùng lại cho xu, quái trong `ObjectPool.ts`. Nếu làm bài tập đạn, có thể đặt Bullet và BulletPool tại đây. Giáo trình chưa quy định tệp riêng cho các lớp này.

---
 
## 04. Khởi động và nạp tài nguyên

*Giáo trình trang 1–4  •  Mục 1.1–1.3, 2.1–2.2 và Hình 2–3*

### Thiết lập trước khi làm màn chơi

**Theo mục 1.1**  Dùng Node.js LTS từ v20 theo mốc của tài liệu, Vite với mẫu `vanilla-ts`, TypeScript và Phaser 3. Tên dự án mẫu là `phaser-pro-starter`. Bật kiểm tra kiểu chặt và báo biến cục bộ không dùng. Môi trường phát triển có HMR tại `localhost:5173`.

**Đề xuất**  Khi chọn phiên bản thư viện, giữ đúng nhánh Phaser 3. Để `main.ts` khởi tạo game, `gameConfig.ts` khai báo cấu hình và danh sách Scene. Chuyển các giá trị cần tinh chỉnh về `constants.ts`.

### Vòng đời bốn Scene

**BootScene → PreloadScene → GameScene ↔ UIScene**

| Scene | Việc cần làm | Khi chuyển bước |
|---|---|---|
| BootScene | Khởi tạo Scale Manager, đọc bản lưu, cấu hình âm thanh. | Có cấu hình và dữ liệu hợp lệ hoặc giá trị mặc định. |
| PreloadScene | Hiện thanh tiến độ. Nạp atlas, tilemap, ảnh địa hình và audio sprite. | Các khóa tài nguyên cần cho màn đầu đã sẵn sàng. |
| GameScene | Dựng thế giới, tạo nhân vật và các nhóm tái sử dụng, nối va chạm, đặt camera. | Chạy song song với UIScene. Chờ Start trước khi nhận điều khiển chơi. |
| UIScene | Hiện HP, điểm, minimap, menu tạm dừng, Start và Game Over. | Nhận dữ liệu từ game, làm mới HUD và gỡ đăng ký khi tắt. |

**Đề xuất phối hợp**  Khởi động giao diện trước khi công bố điểm và máu đầu tiên, hoặc để giao diện đọc trạng thái hiện tại khi mở. Giữ vật lý trong GameScene. Dùng UIScene cho cả Start, tạm dừng và Game Over để giữ nguyên cây tệp.

**Khi bắt đầu chơi**  Đề xuất để GameScene đọc vị trí từ bản đồ, tạo Player và Boss, rồi lấy quái thường từ nhóm Arcade Sprite có sẵn. Player xử lý lệnh và chuyển trạng thái. Boss tự quyết định hành vi. GameScene chỉ kết nối các đối tượng với bản đồ, va chạm và camera.

### Quy ước nạp trong ví dụ trang 4

- **Thanh tiến độ** đặt tại (400, 300), cao 20 px, rộng ban đầu 0 px, màu `0x38bdf8`. Chiều rộng bằng 400 px nhân với phần đã tải. Khi tải một nửa, thanh rộng 200 px.
- **Atlas** gom hình nhân vật, quái, đạn và vật phẩm bằng TexturePacker hoặc Free Texture Packer. Phần chữ gọi chung là `atlas.png` và `atlas.json`. Ví dụ dùng khóa `characters` với `assets/atlas/characters.png` và `assets/atlas/characters.json`.
- **Bản đồ** dùng khóa `level1` cho `assets/maps/level1.json`. Trang 5 cần thêm khóa `terrain_img`. Đề xuất nạp ảnh này ngay tại PreloadScene vì ví dụ trang 4 chưa có bước đó.

---

## 05. Từ Tiled đến cú nhảy đầu tiên

*Giáo trình trang 1 và 5–6  •  Lộ trình tuần 2, Hình 4 và Lab 1*

### 1 · Thiết kế dữ liệu ở Tiled Map Editor

| Lớp hoặc đối tượng | Cách đọc đúng tài liệu |
|---|---|
| `Ground` | Tile Layer cho đất. Đặt thuộc tính boolean `collides` bằng `true` trên các ô đất trong tileset. Tạo lớp tại gốc (0, 0). |
| `Decor` và `Hazards` | Hình 4 tách trang trí và bẫy. Đề xuất cho nhân vật đi xuyên trang trí, chỉ xử lý sát thương ở bẫy. |
| `Spawns` | Object Layer chứa các điểm sinh. GameScene duyệt đối tượng và dùng tọa độ x, y lấy từ bản đồ. |
| `PlayerSpawn` | Ví dụ trang 5 đọc trường **name** để tạo Player. |
| `Coin` | Ví dụ đọc trường **type** để lấy xu từ nhóm tái sử dụng. Khi xuất JSON, giữ đúng cả **name** và **type**. |
| `EnemySpawn` và `Checkpoint` | Mục 3.1 có EnemySpawn, Hình 4 có Checkpoint. Đề xuất nhận cả hai theo **name**. Dùng một EnemySpawn có thuộc tính riêng để đánh dấu Boss trong phòng 04. |

### 2 · Nối bản đồ với hình địa hình

**Thông số mẫu**  Xuất `level1.json`. Giáo trình nêu lựa chọn Embed Tilesets hoặc chép ảnh vào `public/assets/maps/`. Để triển khai, đề xuất nhúng định nghĩa tileset vào JSON và bảo đảm Phaser tải được ảnh riêng.

**Tên và kích thước**  Tên tileset trong Tiled là `terrain`. Khóa ảnh Phaser là `terrain_img`. Kích thước ô 32 × 32 px, lề 1 px và khoảng cách 2 px. Bật `pixelArt`, dùng `tile-extruder` thêm viền đệm 1 px trước khi nạp để hạn chế hở đường trắng khi camera chạy.

### 3 · Va chạm, điểm sinh và camera

- **Đất và xu**  Đặt va chạm theo thuộc tính của Ground cho Player và Enemy. Dùng vùng chồng lấp để nhặt xu. Đánh dấu xu đã lấy ngay lần chạm đầu tiên.
- **Bục một chiều**  Tuần 2 có nội dung này. Đề xuất cho nhân vật đi lên xuyên bục, chỉ đỡ khi đang rơi và chân vừa đi từ trên xuống qua mặt bục. Không chặn khi chạm cạnh.
- **Camera**  Giới hạn từ (0, 0) đến chiều rộng và chiều cao bản đồ tính theo pixel. Theo Player, bật làm tròn pixel, hệ số bám ngang và dọc đều là 0.1. Hình 4 gợi ý nền cuộn 3 lớp tạo chiều sâu 2.5D.

> **Kiểm tra bằng mắt**  Đi từ đầu đến cuối bản đồ, nhảy lên rồi rơi xuống cùng một bục. Camera phải dừng ở biên, HUD đứng yên và các ô đất liền nét trong lúc cuộn.

---

## 06. Nhân vật và Boss

*Giáo trình trang 3, 7–9  •  Hình 2, mục 4.2–4.3 và Capstone 2*

**Máy trạng thái hữu hạn (FSM)**  Player và Boss là các Arcade Sprite, mỗi thực thể có máy trạng thái riêng dùng chung thiết kế trong `StateMachine.ts`. Giao diện `IState` có ba thao tác. Khi đổi trạng thái, thoát trạng thái cũ (exit) rồi vào trạng thái mới (enter). Mỗi khung hình chỉ cập nhật trạng thái hiện tại (update) với thời gian và độ dài khung hình.

### Nhân vật và hai khoảng 100 ms

**Hình 2** minh họa IdleState, RunState, DashState và AttackState. **Đề xuất** dùng thêm JumpState và FallState để tách lúc bay lên và rơi xuống. Khi đứng trên đất, có hướng thì chạy, thả hướng thì đứng. Sau khi lướt hoặc chém, kiểm tra chân và hướng để trở về trạng thái phù hợp.

| Kỹ thuật | Thời điểm nhận lệnh | Cách xử lý đề xuất |
|---|---|---|
| Coyote Time | Trong 100 ms sau khi bước hụt khỏi mép. | Cho phép nhảy một lần. Xóa quyền này khi đã nhảy để tránh nhảy kép. |
| Jump Buffering | Trong 100 ms trước khi chạm đất. | Nhớ lần nhấn sớm. Thực hiện ngay khi đủ điều kiện và xóa lệnh sau khi dùng. |

### Bốn trạng thái hành vi của Boss · mục 4.2

| Trạng thái | Hành động và điều kiện chuyển |
|---|---|
| `PatrolState` | Tuần tra. Khi Player vào bán kính 250 px, chuyển sang đuổi. |
| `ChaseState` | Bám theo Player. Đề xuất bắt đầu chuẩn bị lao khi hai bên cùng mặt sàn và đường trước mặt thông thoáng. |
| `ChargeAttackState` | Nháy đỏ 0,5 giây rồi lao tới. Đề xuất chốt hướng khi bắt đầu báo đỏ để người chơi có thể né. |
| `CooldownState` | Hồi chiêu. Đề xuất sau đó đuổi nếu còn mục tiêu trong vùng, còn lại trở về tuần tra. |

### Ba giai đoạn trận đấu · Capstone 2

**Đề xuất**  Dùng cùng bốn trạng thái trong cả ba giai đoạn. Chia thanh máu Boss thành ba phần. Khi mất một phần, áp dụng độ khó mới từ lần ra đòn kế tiếp.

**Giai đoạn 1**  Lao một lần, hồi đủ lâu để người chơi tập phản công. **Giai đoạn 2**  Rút ngắn hồi chiêu. **Giai đoạn 3**  Lao hai lượt, mỗi lượt đều báo đỏ đủ 0,5 giây, sau đó mới hồi chiêu. Giữ bán kính 250 px ở cả ba giai đoạn.

> **Phản hồi khi chém trúng Boss**  Tạm dừng thế giới vật lý 60 ms rồi cho chạy lại. Mục tiêu lóe trắng `0xffffff` trong 80 ms rồi xóa màu. Camera rung 120 ms với cường độ 0.008. Hình 2 còn gợi ý hiệu ứng hạt. Các mốc trên có thể chạy đồng thời.

---

## 07. Điểm, âm thanh và tiến trình

*Giáo trình trang 2–4 và 9  •  Hình 2–3, mục 2.1 và Capstone 2*

### Một lần nhặt xu đi qua những tệp nào?

**Đề xuất luồng xử lý**  GameScene xác nhận Player chạm xu chưa lấy. ObjectPool thu hồi xu và tắt thân va chạm. GameScene cập nhật tổng điểm đúng một lần rồi báo cho EventBus. UIScene nhận tổng mới để vẽ điểm. AudioManager phát tiếng nhặt xu. SaveManager ghi lại tiến trình khi đến điểm lưu.

### Bốn sự kiện gốc trong EventBus.ts

**Theo mục 2.1**  Các Scene giao tiếp qua `Phaser.Events.EventEmitter` và tập tên `GameEvents`. Hai cột đầu giữ nguyên theo trang 3. Cột cuối nêu cách dùng đề xuất và ví dụ từ giáo trình.

| Tên | Chuỗi sự kiện | Dữ liệu và bên nhận |
|---|---|---|
| `SCORE_CHANGED` | `score:changed` | Tổng điểm mới dạng số. UIScene thay số đang hiển thị. |
| `PLAYER_HP_CHANGED` | `player:hp-changed` | Máu hiện tại. UIScene cập nhật dãy tim. |
| `ENEMY_KILLED` | `enemy:killed` | Thông tin quái bị hạ và điểm thưởng. Hình 2 minh họa 50 điểm. |
| `GAME_OVER` | `game:over` | Kết thúc lượt. UIScene hiện Game Over và lựa chọn thử lại. |

**Tránh nhân đôi**  Gắn hàm nhận sự kiện khi tạo Scene. Khi Scene phát `SHUTDOWN`, gỡ đúng hàm đã gắn, kể cả lúc khởi động lại. Đề xuất ràng buộc kiểu dữ liệu cho từng sự kiện và chỉ để GameScene cộng điểm. HUD chỉ hiển thị tổng đã nhận.

**Đề xuất xử lý đòn đánh**  Chỉ xét vùng chém khi đòn đang có hiệu lực. Mỗi mục tiêu chỉ mất máu một lần trong cùng nhát chém. Khi quái hết máu, báo hạ quái một lần rồi thu hồi. Khi Player hết máu, khóa điều khiển và báo Game Over một lần.

### AudioManager.ts và SaveManager.ts

**Âm thanh**  Quản lý nhạc nền (BGM), hiệu ứng (SFX) và trạng thái tắt tiếng. Hình 2 nêu khoảng nghỉ giữa những lần phát SFX để hạn chế âm thanh chồng lên nhau. Đề xuất áp dụng riêng cho từng loại tiếng, như nhặt xu và chém trúng.

**Bản lưu đề xuất**  Lưu JSON trong `localStorage` gồm phiên bản dữ liệu, phòng, điểm lưu an toàn, điểm số, HP, mã các xu đã nhặt và cờ đã hạ Boss. Ghi khi chạm checkpoint hoặc thắng. Dùng cùng một thời điểm lưu cho điểm và danh sách xu.

> **Khi tải lại**  Đọc ở BootScene, dựng nhân vật tại điểm lưu và bỏ qua xu đã lấy. Nếu dữ liệu thiếu hoặc hỏng, cho phép chơi mới. Nếu trình duyệt chặn ghi, thông báo chưa lưu được và vẫn cho chơi. PDF chưa quy định định dạng dữ liệu hay thời điểm lưu cụ thể.

---

## 08. Hiệu năng và màn hình

*Giáo trình trang 1–4, 6–9  •  Hình 2, mục 4.1, 5.1 và 6.2*

### Tái sử dụng đối tượng để hướng tới 60 FPS

**Theo giáo trình**  Dùng `Phaser.Physics.Arcade.Group` làm nền cho nhóm đối tượng tái sử dụng. Hình 2 nhắc đến đạn, quái và chữ báo sát thương, cùng thao tác lấy phần tử (`get`) và ẩn để dùng lại (`killAndHide`). Mục 3.1 dùng nhóm xu.

**Đề xuất**  Chuẩn bị trước các phần tử khi dựng màn. Lúc cần, lấy phần tử rảnh, đặt lại vị trí, vận tốc và trạng thái rồi kích hoạt. Khi thu hồi, tắt va chạm, ẩn và đánh dấu không hoạt động. Nếu hết chỗ, có thể bỏ qua hiệu ứng phụ. Dành đủ chỗ cho toàn bộ xu đã đặt trong màn.

| Ba con số dễ nhầm | Ý nghĩa trong tài liệu |
|---|---|
| **500+** thực thể | Chủ đề luyện tối ưu ở tuần 3 và mục 4.1. Đây cũng là quy mô quái riêng của Astro Survivors. Shadow Metroidvania không quy định mật độ đó. |
| **200** viên đạn | Giới hạn của BulletPool trong ví dụ trang 7. Nhóm dùng lớp Bullet, bật `runChildUpdate`. Khi hết chỗ, ví dụ chỉ bắn nếu lấy được phần tử. |
| **2.000 ms** | Tuổi thọ ví dụ của mỗi viên đạn. Kích hoạt thân và đặt vận tốc khi bắn. Trừ thời gian theo delta trong `preUpdate`. Hết hạn thì tắt thân, trả về nhóm để tái sử dụng. |

**Trong vòng cập nhật**  Mục tiêu là không cấp phát mới. Tái sử dụng trạng thái, sprite, chữ HUD và bộ phát hạt. Mục 2.2 nêu mức 1–2 lần gọi vẽ khi gộp atlas. Đây là mục tiêu minh họa, cần đo lại trên cảnh thật.

**Cách đo đề xuất**  Ghi FPS ở ba thời điểm gồm lúc chạy qua phòng 01, lúc Boss lao và lúc nhiều hiệu ứng cùng xuất hiện. Sau vài lần chơi lại, so sánh số phần tử đang hoạt động và số hàm nhận sự kiện. Nếu các con số tăng đều dù trở về cùng một phòng, rà bước thu hồi và tắt Scene.

### Khung hình dọc theo mục 5.1

| Hạng mục | Cấu hình hoặc mục tiêu |
|---|---|
| Scale Manager | 720 × 1280 px, tỉ lệ 9:16. Dùng `Phaser.Scale.FIT` và `Phaser.Scale.CENTER_BOTH`. |
| Điện thoại | Bật VirtualJoystick của `phaser3-rex-plugins` khi thiết bị hỗ trợ cảm ứng. |
| Đóng gói | Kiểm tra `dist/` sau khi build. Mục tiêu tài nguyên khởi đầu dưới 2 MB và thời gian tải dưới 2 giây trên 4G. |

> **Hình ngang và màn dọc**  Hình 1 minh họa bố cục ngang, mục 5.1 cho cấu hình dọc. Đề xuất giữ khung 9:16 của bài đa nền tảng. Khi sắp các bục, luôn để người chơi thấy chỗ đáp trước khi rời mép. Kiểm tra lại vùng nhìn ở cả hai loại màn hình.

---

## 09. Lộ trình và cách nghiệm thu

*Giáo trình trang 1–4 và 9  •  Lộ trình 4 tuần, mục 1.3, Hình 2–3 và mục 6.2*

### Thứ tự triển khai đề xuất theo bốn tuần

| Tuần | Làm theo thứ tự | Mốc tự kiểm tra |
|---|---|---|
| 1 · Kiến trúc | Cấu hình Vite và TypeScript → quy tắc Antigravity → bốn Scene → EventBus → atlas. | Tải xong vào Start. Chạy lại nhiều lần, HUD vẫn chỉ nhận một lần mỗi thay đổi. |
| 2 · Bản đồ | Tiled → Ground và Spawns → Arcade → bục một chiều → camera → bốn phòng. Học Matter.js ở bài riêng. | Đi được hai chiều giữa các phòng, xu chỉ tính một lần, không có khe trắng khi cuộn. |
| 3 · Cảm giác chơi | Nhóm tái sử dụng → FSM → Boss ba giai đoạn → hiệu ứng trúng đòn, hạt và âm thanh. | Thử nhảy sớm, nhảy muộn, né cú lao và phản công. Đo FPS ở đoạn nhiều đối tượng. |
| 4 · Hoàn thiện | Co giãn khung hình → cần ảo → lưu và tải → đóng gói → trình diễn Capstone. | Tiếp tục đúng điểm lưu sau khi tải lại. Kiểm tra dung lượng và thời gian tải thực tế. |

### Năm quy tắc cho .agent/rules/phaser-ts.md

1. Không cấp phát mới trong vòng cập nhật. Tạo sẵn đối tượng, sprite và chữ để dùng lại.
2. Gỡ mọi đăng ký EventBus của Scene khi Scene tắt hoặc khởi động lại.
3. Tách thế giới và vật lý ở GameScene khỏi giao diện chạy song song ở UIScene.
4. Ưu tiên cặp ảnh PNG và dữ liệu JSON của Texture Atlas.
5. Sau thay đổi lớn, dùng Browser Subagent mở `localhost:5173`, rà lỗi Console, FPS và thao tác nhập.

### Bảng đánh giá theo mục 6.2

| Tiêu chí | Đạt chuẩn | Xuất sắc |
|---|---|---|
| Kiến trúc TypeScript | Tách mô-đun, bật strict, build không lỗi. | Typed EventBus, FSM, không rò rỉ hàm nhận sự kiện khi chơi lại. |
| Hiệu năng | Tái sử dụng qua Arcade.Group, duy trì 60 FPS. | Atlas, ô bản đồ có viền đệm, không cấp phát mới trong vòng cập nhật. |
| Cảm giác chơi | Âm thanh, HUD, Start, Game Over, camera bám theo. | Hit-stop, rung màn hình, Coyote Time, hạt và giao diện thích ứng trên điện thoại. |
| Antigravity | Có quy tắc, biết dùng Agent để viết FSM và tái cấu trúc. | Tự động kiểm tra qua Browser Subagent và sửa lỗi dựa vào Console. |

**Quy trình trong Hình 3**  Chạy trình duyệt có hoặc không có cửa sổ, kiểm tra DOM và Canvas, đối chiếu trạng thái Scene rồi kiểm tra lại các chức năng cũ. Đây là kế hoạch nghiệm thu cho giai đoạn lập trình.

---

## 10. Phạm vi và đối chiếu nguồn

*Đối chiếu cả 9 trang của giao_trinh_game_phaser_antigravity.pdf*

### Khi tài liệu đưa ra nhiều ví dụ

| Vị trí | Cách áp dụng cho bản thiết kế |
|---|---|
| Trang 1–2 · Hình 1, §1.2 | Lấy hình để tham chiếu phong cách. Dùng cây 14 tệp ở §1.2 để chia trách nhiệm, kể cả khi cửa sổ IDE trong hình chỉ hiện một phần dự án. |
| Trang 3–4 · Hình 2–3 | Dùng đủ bốn Scene. Giữ bốn sự kiện ở §2.1. Tách phần tải tài nguyên sang PreloadScene theo §2.2. |
| Trang 5–6 · Hình 4, §3.1 | Arcade là lựa chọn cho bài platformer. Giữ cách đặt tên lớp, trường name và type, kích thước ô, viền đệm và thông số camera. |
| Trang 6–8 · Chương 4 | Học nguyên tắc tái sử dụng qua ví dụ đạn. Tách bốn hành vi Boss ở §4.2 khỏi ba giai đoạn Capstone. Giữ các mốc thời gian ở §4.3. |
| Trang 8–9 · Chương 5–6 | Tách cấu hình dọc và mục tiêu tải ban đầu ở §5.1 khỏi giới hạn riêng của TeleTap. Đối chiếu sản phẩm với cả bốn hàng tiêu chí ở §6.2. |

### Các bài riêng trong cùng giáo trình

- **Lab 2 · Matter.js, trang 6**  Bài về vật lý đa giác, dây và khớp nối, với cầu treo đung đưa và xe hai bánh có phuộc nhún. Ví dụ dùng trọng lực (0, 1) và hiển thị khung va chạm khi phát triển.
- **Astro Survivors · đề tài 1**  Nhóm tái sử dụng cho 500+ quái, tự ngắm, nâng cấp bằng thẻ ngẫu nhiên và đợt Boss ở phút thứ 3.
- **Demolition Physics · đề tài 3**  Bắn đá phá công trình đa giác bằng Matter.js, dự đoán quỹ đạo và tính điểm phá hủy.
- **Arena Blitz · đề tài 4**  Đấu trường 2–4 người qua Colyseus WebSocket. Mục 5.2 mô tả Node.js, GameRoom, đồng bộ x, y, hp bằng Schema nhị phân ở 20 tick/giây và nội suy giữa hai gói tin bằng Phaser.Math.Linear qua máy khách colyseus.js.
- **TeleTap Arcade · đề tài 5**  Telegram Mini App 9:16, cần ảo, bảng xếp hạng API và gói dưới 1,5 MB. Các tính năng riêng của bốn đề tài này nằm ngoài phạm vi Capstone 2.

> **Phần còn để ngỏ**  PDF chưa cung cấp tệp Tiled gốc, bộ sprite và âm thanh rời, tọa độ từng bục, tốc độ chạy, trọng lực Arcade, lực nhảy, sát thương, bảng điểm hay kịch bản từng giai đoạn. Một số dòng ở trang 2 và 5 bị cắt mép phải. Bản thiết kế chỉ diễn giải phần đọc được và đánh dấu các lựa chọn bổ sung.
