# Đảo Sáng Chế — Xây cầu sau bão
## Game giáo dục 3D dành cho học sinh lớp 1–9

### 1. Mục tiêu và phạm vi

Phát triển game web 3D Low Poly theo [spec.md](E:/Internship_Dreams_Game/Phaser3_Game_Development/Week1/Creative_Island-Building_Bridges_After_the_Storm/spec.md), với nội dung học tập riêng cho từng lớp.

Người chơi trở thành kỹ sư nhí, khôi phục hòn đảo sau cơn bão thông qua việc xây cầu, vận chuyển hàng hóa, lắp mạch điện và giải quyết các tình huống thực tế.

- **15 màn chơi**, bao gồm 7 môn học, Đố mẹo và Tổng hợp.
- **120 phiên bản nhiệm vụ** theo lớp, gồm 12 màn cho mỗi lớp 1–5 và 15 màn cho mỗi lớp 6–9.
- Giao diện tiếng Việt, hỗ trợ đọc đề bằng giọng máy, minh họa trực quan và phụ đề.
- Chơi trên điện thoại, máy tính bảng và máy tính.
- Không giới hạn thời gian, không trừ sao khi làm sai, khuyến khích thử nghiệm.

### 2. Thiết kế trải nghiệm theo từng lớp

Nội dung được phân chia theo kỹ năng và khả năng tiếp nhận của học sinh. Mỗi lớp có dữ liệu nhiệm vụ, lời hướng dẫn, mục tiêu phụ và gợi ý riêng.

| Lớp | Kỹ năng trọng tâm | Ví dụ nhiệm vụ |
|---|---|---|
| **1** | Đếm, nhận biết hình, so sánh | Ghép các miếng gỗ vừa 6 ô theo hình mẫu |
| **2** | Cộng trừ, đo độ dài, thứ tự | Chọn ván để lấp khoảng trống 10 ô |
| **3** | Nhân chia, tiền, đơn vị đo | Mua đủ số ván với ngân sách cho trước |
| **4** | Phân số, đối xứng, đọc sơ đồ | Ghép hai nửa hoặc các phần tư của cây cầu |
| **5** | Số thập phân, tỉ lệ, suy luận | Ghép ván dài 0,5 m và 0,25 m để hoàn thành cầu |
| **6** | Phân số, số nguyên, tư duy thuật toán | Tìm nhiều cách ghép cầu với kho vật liệu giới hạn |
| **7** | Tỉ lệ, phần trăm, cân bằng | Điều chỉnh đối trọng và tối ưu chi phí |
| **8** | Hình học, lực, mạch điện | Tính chiều dài dây trượt và lắp đèn độc lập |
| **9** | Suy luận nhiều bước, tối ưu hóa | Thiết kế tuyến cầu đáp ứng ngân sách, tải trọng và vận hành |

**Điều chỉnh trải nghiệm**

- Lớp 1–2 có hình bàn tay hướng dẫn, nút lớn, câu ngắn, đọc đề và thao tác mẫu.
- Lớp 3–5 có thước đo, sơ đồ, hoạt ảnh minh họa và phép tính sau khi thử.
- Lớp 6–9 có công cụ đo, bảng dữ liệu, nhiều điều kiện và cơ hội tối ưu thiết kế.
- Các kiến thức nâng cao như định lý Pythagore được minh họa bằng đo đạc trực quan cho học sinh chưa học công thức.
- Cho phép đổi lớp và chọn chủ đề đã học bất cứ lúc nào, bảo toàn tiến trình cũ.

### 3. Nội dung và giao diện game

#### Bản đồ thế giới

Xây dựng hòn đảo 3D với ba khu vực Cầu đường, Chợ đảo, Trạm điện và địa điểm trung tâm Bến thuyền. Công trình đã hoàn thành sẽ xuất hiện trên đảo khi người chơi quay lại.

| Màn | Tên nhiệm vụ | Môn học | Lớp |
|---|---|---|---|
| 01 | Xe sách | Toán | 1–9 |
| 02 | Chuyến gỗ | Toán | 1–9 |
| 03 | Hai bờ | Tiếng Việt | 1–9 |
| 04 | The Blue Crane | Tiếng Anh | 1–9 |
| 05 | Gương nước | Mĩ thuật | 1–9 |
| 06 | Đèn sương | Khoa học | 1–9 |
| 07 | Đường tránh lũ | Địa lí | 1–9 |
| 08 | Nhường thuyền | Tin học | 1–9 |
| 09 | Ván quá ngắn | Đố mẹo | 1–9 |
| 10 | Cầu bập bênh | Khoa học / Vật lí | 1–9 |
| 11 | Dây trượt | Toán | 6–9 |
| 12 | Quầy vật liệu | Toán | 6–9 |
| 13 | Hai đèn độc lập | Vật lí | 6–9 |
| 14 | Qua sông một lượt | Đố mẹo | 1–9 |
| 15 | Lễ hội nối đảo | Tổng hợp | 1–9 |

Màn 15 kết hợp toàn bộ các môn trong ba chặng chọn tuyến, dựng cầu và khai hội. Các quyết định ở chặng trước ảnh hưởng đến chặng sau, có tự động lưu và cho phép quay lại sửa.

#### Trải nghiệm người chơi

- Màn hình chính có cảnh đảo chuyển động nhẹ, ba nút Chơi theo môn, Tổng hợp, Đố mẹo cùng các mục Tiếp tục, Đảo của em và Công trình lớp.
- Chọn hồ sơ bằng biểu tượng nhân vật, chọn lớp, môn học rồi chọn nhiệm vụ.
- Dùng mô hình 3D nguyên bản với nước xanh ngọc, mái nhà cam, cầu gỗ, xe sách, thuyền, cây cối và nhân vật dân đảo.
- Trên điện thoại, cảnh 3D chiếm khoảng 55% phía trên, bảng thao tác chiếm 45% phía dưới. Máy tính sử dụng bảng công cụ bên cạnh.
- Hỗ trợ chạm chọn, chạm đặt, kéo thả tùy chọn, chuột và bàn phím. Vùng chạm tối thiểu 44 × 44 CSS px.
- Có Chạy thử, Từng bước, Dừng, Hoàn tác, Xóa hết và Đặt lại.
- Khi làm sai, hoạt ảnh thể hiện nguyên nhân, giữ nguyên thiết kế và cung cấp ba mức gợi ý.
- Hỗ trợ tắt âm, đọc lại đề, phụ đề và giảm chuyển động. Khi thiết bị thiếu giọng đọc phù hợp, sử dụng hình minh họa và văn bản.

#### Phần thưởng và động lực

- Một sao cho nhiệm vụ chính, hai sao khi đạt mục tiêu phụ, ba sao khi tìm được thêm một thiết kế thắng khác biệt.
- Thưởng 3 gỗ khi hoàn thành màn lần đầu và 1 vật liệu trang trí cho mỗi sao bổ sung.
- Đảo của em cho phép đặt, di chuyển và thu hồi ghế, quầy kem, nhà cây, hải đăng.
- Nhật ký sáng chế lưu hai thiết kế thành công để xem lại và cải tiến.
- Công trình lớp sử dụng hồ sơ cục bộ trên cùng thiết bị, đóng góp một lần cho mỗi học sinh và mã màn, không xếp hạng cá nhân.

### 4. Kiến trúc và trình tự triển khai

Thư mục dự án hiện chỉ có file đặc tả. Khởi tạo dự án độc lập ngay trong thư mục hiện tại, sử dụng **TypeScript, Vite, React và Three.js**, tương thích với cách tổ chức dự án Web3D hiện có trong kho.

| Thành phần | Trách nhiệm |
|---|---|
| `LevelDefinition` | Dữ liệu 15 màn, môn học, khu vực, luật và phần thưởng |
| `GradeVariant` | Số liệu, công cụ, mục tiêu, hướng dẫn và gợi ý riêng từng lớp |
| `SimulationEngine` | Kiểm tra thiết kế, tính kết quả, xác định lỗi và chuỗi sự kiện |
| `IslandRenderer` | Dựng đảo, công trình, phương tiện và hoạt ảnh 3D |
| `ProgressStore` | Lưu hồ sơ, lớp, sao, bản nháp, vật liệu và công trình |
| `AudioManager` | Nhạc nền, hiệu ứng và đọc đề tiếng Việt, tiếng Anh |

Mỗi màn sử dụng một tệp JSON chứa cấu hình chung và các biến thể theo lớp. Logic mô phỏng dùng đơn vị nguyên, tách khỏi hiển thị và dùng chung kết quả cho Chạy thử lẫn Từng bước.

Lưu dữ liệu bằng `localStorage` có phiên bản. Sao và bản nháp được lưu riêng theo hồ sơ, lớp và màn. Đảo cá nhân dùng chung trong hồ sơ, kiểm soát thưởng để tránh nhận lặp khi đổi lớp.

**Trình tự thực hiện**

1. Khởi tạo dự án, hệ thống giao diện, chọn lớp, bản đồ 3D và lưu tiến trình.
2. Hoàn thiện ba màn mẫu 01, 09, 11 để xác nhận cơ chế ghép ván, neo vật nổi và cắt dây.
3. Hoàn thiện các màn 02–08, 10, 12–14 và toàn bộ biến thể theo lớp.
4. Xây dựng màn Tổng hợp 15 với kho vật liệu liên thông và ba chặng tự lưu.
5. Hoàn thiện trang trí đảo, nhật ký, công trình lớp, giọng đọc và hoạt ảnh.
6. Tối ưu hiệu năng, kiểm thử, tạo bản build và hướng dẫn chạy game.

### 5. Kiểm thử và tiêu chí nghiệm thu

- Kiểm tra đủ 120 phiên bản nhiệm vụ, mỗi phiên bản có ít nhất hai thiết kế thắng khác nhau và một trường hợp sai có phản hồi cụ thể.
- Xác nhận màn 01 phân biệt thiếu, vừa, thừa ván. Màn 09 chấp nhận phao và bè. Màn 11 phân biệt dây 9, 10 và 11 m theo cấu hình mẫu.
- Kiểm tra không xuất hiện màn 11–13 trong lộ trình tiểu học.
- Kiểm tra ba sao, mở khóa màn, chuyển lớp, khôi phục bản nháp, lưu trang trí và chống nhận thưởng trùng.
- Kiểm tra màn Tổng hợp khi đổi bến, thiếu vật liệu, đấu sai mạch và vận hành cầu.
- Kiểm tra giao diện ở kích thước 360 × 640, 390 × 844, máy tính bảng và desktop. Mục tiêu tối thiểu 30 FPS trên thiết bị Android thử nghiệm.
- Tuân thủ quy trình ARTEMIS trong `AGENTS.md`, khám phá tương tác thực tế trước khi viết mã kiểm thử và sử dụng điều kiện chờ xác định.

**Điều kiện kiểm thử thiết bị:** ARTEMIS hiện thiếu khóa API và chưa có Android đang hoạt động. Đã phát hiện máy ảo `Pixel_5`. Khi triển khai kiểm thử, cần cấu hình khóa trong `E:\android-automation-studio\.env`, tải lại MCP server và khởi động máy ảo qua ARTEMIS.

**Giả định đã thống nhất:** Nội dung phân hóa theo kỹ năng từng lớp, chưa tuyên bố bám sát toàn bộ chương trình GDPT 2018. Bản này sử dụng lưu trữ cục bộ, chưa triển khai máy chủ đồng bộ lớp học nhiều thiết bị hoặc xuất bản công khai.
