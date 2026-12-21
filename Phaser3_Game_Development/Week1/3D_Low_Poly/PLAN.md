# Robo Hạt Mầm – Web 3D và Godot 4

## 1. Tổng quan

Xây dựng hai phiên bản game hoàn chỉnh theo `spec.md`, cùng 12 màn chơi, giao diện tiếng Việt và trải nghiệm thống nhất, ưu tiên điện thoại màn hình dọc.

Đã xác nhận Godot trên máy là **4.8.stable.official.6b1d9928d**, có thể sử dụng trực tiếp tại [Godot 4.8](F:/Downloads/Godot_v4.8-stable_win64.exe/Godot_v4.8-stable_win64.exe).

```text
3D_Low_Poly/
├── spec.md
├── Web3D/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
└── Godot4/
    ├── project.godot
    ├── scenes/
    ├── scripts/
    ├── assets/
    ├── levels/
    └── README.md
```

Hai thư mục hoạt động độc lập, có thể sao chép và phát triển riêng.

## 2. Công nghệ và thiết kế

| Thành phần | Web3D | Godot4 |
|---|---|---|
| Công nghệ | Three.js, React, TypeScript, Vite | Godot 4.8, GDScript |
| Đồ họa | WebGL | Compatibility renderer |
| Giao diện | React, CSS responsive | Control, Container, Theme |
| Hoạt ảnh | Nội suy theo thời gian | Tween, AnimationPlayer |
| Lưu tiến trình | localStorage | ConfigFile trong `user://` |
| Dữ liệu màn | JSON | JSON |
| Khởi chạy | `npm run dev` | Mở `project.godot`, nhấn F5 |

### Phong cách mỹ thuật

- Robot trắng xanh đáng yêu, mắt LED lớn, có hai lá mầm trên đầu và mũi tên chỉ hướng.
- Bàn cờ dạng đảo nổi, mặt cỏ xanh, đất nhiều lớp, cây và đá low poly.
- Hố nước xanh, thùng gỗ, pin vàng phát sáng, cổng laser và đích có cờ.
- Camera trực giao góc 3/4, tự căn chỉnh theo kích thước bản đồ và màn hình.
- Tạo mô hình 3D nguyên bản bằng hình học đơn giản trong từng nền tảng, có bóng giả và ánh sáng nhẹ.
- Giao diện bo tròn, màu sắc tươi sáng, biểu tượng lớn, phù hợp trẻ em 6–11 tuổi.

### Bố cục màn hình

```text
┌─────────────────────────────┐
│ ☰   Màn 01     ★★★      🔊 │
│                             │
│         BÀN CỜ 3D           │
│                             │
│       Robot và đích         │
│                             │
├─────────────────────────────┤
│ Chương trình         Xóa hết│
│ [↑] [↱] [↑] [ ] [ ] [ ]    │
│                             │
│ Kho thẻ                     │
│ [↑] [↰] [↱] [Nhảy] [Đẩy]   │
│         [Công tắc]          │
│                             │
│ [Đặt lại] [Từng bước] [Chạy]│
└─────────────────────────────┘
```

Khu vực 3D chiếm khoảng 55%, điều khiển chiếm 45%. Trên desktop, giao diện tự căn giữa và giới hạn chiều rộng để giữ bố cục dễ chơi.

## 3. Gameplay và 12 màn chơi

| Màn | Tên màn | Lưới | Nội dung |
|---|---|---|---|
| 01 | Bước chân đầu tiên | 4×4 | Đi thẳng |
| 02 | Ngã rẽ nhỏ | 4×4 | Rẽ phải |
| 03 | Con đường xanh | 4×4 | Rẽ trái và phải |
| 04 | Viên pin đầu tiên | 5×5 | Thu thập pin, tránh tường |
| 05 | Nhảy qua suối | 5×5 | Làm quen với nhảy |
| 06 | Những hòn đảo | 5×5 | Nhảy kết hợp đổi hướng |
| 07 | Người vận chuyển | 5×5 | Đẩy thùng |
| 08 | Chiếc cầu gỗ | 6×6 | Đẩy thùng lấp hố |
| 09 | Cánh cửa bí mật | 6×6 | Công tắc và cổng |
| 10 | Nhà máy năng lượng | 6×6 | Mở cổng và thu thập pin |
| 11 | Mê cung xanh | 7×7 | Nhảy, đẩy thùng, công tắc |
| 12 | Sứ mệnh Hạt Mầm | 7×7 | Tổng hợp toàn bộ kỹ năng |

### Quy tắc thực thi

- Đi thẳng tiến một ô. Rẽ trái/phải xoay tại chỗ 90°.
- Nhảy vượt một ô hố và tiếp đất trên ô hợp lệ.
- Đẩy di chuyển thùng phía trước một ô, robot tiến vào vị trí cũ của thùng. Thùng rơi xuống hố sẽ tạo mặt đường.
- Bấm công tắc khi robot đứng trên ô công tắc để mở cổng liên kết.
- Pin được thu thập tự động khi robot đi vào ô chứa pin.
- Chạy thực thi liên tục, Từng bước thực thi một lệnh mỗi lần nhấn.
- Khóa chỉnh sửa trong lúc chạy. Khi chỉnh sửa sau khi chạy từng bước, đưa bàn cờ về trạng thái ban đầu và giữ chuỗi đã chỉnh.
- Đặt lại khôi phục bản đồ và giữ chương trình. Xóa hết đồng thời xóa chương trình.
- Khi thất bại, robot lắc đầu, phát âm thanh và tô đỏ thẻ lỗi. Khi thắng, robot nhảy mừng và hiện bảng kết quả.

### Chấm điểm

- ⭐ Đến đích.
- ⭐⭐ Đến đích và thu thập hết pin.
- ⭐⭐⭐ Đạt hai sao và không vượt ngưỡng số thẻ tối ưu.

Lưu thành tích tốt nhất, màn đã mở khóa và tùy chọn âm thanh. Cho phép chơi lại để cải thiện số sao.

## 4. Triển khai

1. **Xây dựng logic và dữ liệu** — Thiết kế cấu trúc JSON thống nhất cho 12 màn, gồm ma trận địa hình, vị trí và hướng robot, vật thể, liên kết công tắc, thẻ được phép và ngưỡng ba sao. Mỗi dự án giữ một bản dữ liệu giống nhau.
2. **Hoàn thiện Web3D** — Xây dựng logic TypeScript độc lập với renderer, mô hình Three.js, giao diện React, hoạt ảnh, âm thanh và lưu tiến trình.
3. **Hoàn thiện Godot4** — Xây dựng scene 3D, GDScript xử lý logic tương đương, giao diện Control, hoạt ảnh Tween và lưu dữ liệu. Sử dụng trực tiếp Godot 4.8 đã tìm thấy trên máy.
4. **Đồng bộ trải nghiệm** — Đảm bảo cùng một chuỗi lệnh trên cùng một màn cho kết quả giống nhau ở cả hai phiên bản.
5. **Bàn giao** — Viết README riêng, hướng dẫn khởi chạy, cấu trúc mã nguồn và cách thêm màn mới. Mở dự án Godot bằng editor và chạy thử cả hai phiên bản.

## 5. Kiểm thử và nghiệm thu

- Xác minh cả 12 màn đều có lời giải đạt ba sao. Dùng tìm kiếm đường đi trên trạng thái trò chơi để kiểm tra ngưỡng tối ưu.
- Kiểm tra va chạm, nhảy sai, đẩy thùng bị chặn, lấp hố, công tắc, cổng và tính điểm.
- Kiểm tra reset giữa hoạt ảnh, nhấn liên tục, giữ chuỗi sau lỗi và khôi phục tiến trình sau khi mở lại.
- Chạy `npm run build`, kiểm tra trình duyệt và chạy Godot headless để phát hiện lỗi script, scene và tài nguyên.
- Kiểm tra bố cục tại 360×640, 390×844, 412×915 và desktop. Mục tiêu đạt tối thiểu 30 FPS trên thiết bị di động thử nghiệm.
- Tuân thủ quy trình ARTEMIS trước khi viết mã kiểm thử. Hiện máy có emulator `Pixel_5`, nhưng ARTEMIS thiếu khóa API và chưa có thiết bị hoạt động. Cần cấu hình khóa trong `E:\android-automation-studio\.env` và khởi động lại MCP để kiểm thử Android qua ARTEMIS.

**Phạm vi đã chốt:** 12 màn hoàn chỉnh trên cả hai nền tảng, đầy đủ chức năng bắt buộc trong `spec.md`. Chưa bao gồm thẻ lặp, sàn băng, băng chuyền hoặc xuất APK/EXE.

Hiện phiên làm việc đang ở Plan Mode nên chưa tạo mã nguồn hay chỉnh sửa dự án. Godot đã được xác minh phiên bản thành công.
