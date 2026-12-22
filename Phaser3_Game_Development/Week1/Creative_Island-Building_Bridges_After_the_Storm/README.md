# Đảo Sáng Chế — Xây cầu sau bão

Game giải đố 3D bằng tiếng Việt cho học sinh lớp 1–9. Mỗi lớp có chỉ dẫn, số liệu hoặc cách hỗ trợ phù hợp với kỹ năng. Nội dung chưa được thẩm định theo chương trình GDPT 2018.

## Chạy trên máy

Dùng Node.js 22.12 trở lên và npm. Mở terminal trong thư mục chứa README này.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra trong trình duyệt có WebGL 2. Để chơi trên điện thoại cùng mạng riêng, chạy `npm run dev -- --host 0.0.0.0` và mở địa chỉ LAN trên điện thoại. Chỉ chia sẻ máy chủ phát triển trong mạng tin cậy.

Chạy `npm run build` để kiểm tra TypeScript và tạo thư mục `dist`. Dùng `npm run preview` để xem bản phát hành qua HTTP. Khi đưa lên máy chủ tĩnh, dùng toàn bộ nội dung của `dist`.

## Cách chơi

1. Chọn **Chơi theo môn**, nhấn vào môn muốn chơi rồi chọn lớp 1–9. Chọn mức trên bản đồ. Lớp 1–5 có 36 màn chơi được, lớp 6–9 có đủ 45 màn. **Đố mẹo** và **Tổng hợp** cũng cho chọn lớp trước khi vào bản đồ. Màn đầu của từng môn mở sẵn.
2. Xem mục tiêu phụ trước khi bắt đầu. Chạm dụng cụ để lắp, chọn **Từng bước** để xem từng sự kiện hoặc **Chạy thử** để xem toàn bộ. Trên điện thoại, cuộn khay hoặc bấm mũi tên hướng lên để xem thêm dụng cụ.
3. Khi gặp lỗi, chọn **Dừng** nếu đang chạy rồi sửa thiết kế. **Gợi ý** có ba mức, dùng miễn phí. **Hoàn tác** lùi một thao tác, **Xóa hết** gỡ phần đang làm ở chặng hiện tại. **Đặt lại** cần xác nhận và giữ sao.
4. Một sao mở màn tiếp theo trong môn. Hai sao cần thêm mục tiêu phụ. Để đạt ba sao, hoàn thành mục tiêu phụ ít nhất một lần và thắng bằng hai thiết kế khác nhau. Nhật ký giữ hai thiết kế thắng để mở lại và cải tiến.
5. **Đảo của em** dùng gỗ và vật liệu riêng. Lần đầu vượt một mã màn nhận 3 gỗ. Mỗi sao bổ sung nhận một vật liệu trang trí. Đổi lớp giữ đảo và vật liệu, lưu riêng sao và bản nháp. Chơi lại cùng mã màn ở lớp khác chỉ nhận phần thưởng cao hơn chưa nhận.
6. **Công trình lớp** cộng một đoạn cho mỗi cặp hồ sơ và mã màn đã qua. Các mốc 10, 20, 30 đoạn lần lượt mở trụ, mặt cầu và đèn.

Dùng Tab, Enter hoặc phím cách để thao tác trên máy tính. Ctrl+Z hoàn tác, Esc đóng cửa sổ hoặc dừng chạy thử. Nút loa trong khay đọc lại đề bằng giọng Việt hoặc Anh có sẵn trên máy. Khi thiếu giọng, xem chữ và hình minh họa. Cài đặt có tắt âm, nhạc nền và giảm chuyển động.

**Lưu ý khi dùng chung máy**. Dữ liệu lưu trong localStorage với khóa `dao-sang-che:v1`, riêng cho từng trình duyệt và địa chỉ web, kể cả cổng. Chọn **Thêm bạn** để tạo hồ sơ mới. Không có đồng bộ nhiều thiết bị. Xóa dữ liệu trang sẽ xóa tiến trình.

## Ba mức độ khó

| Mức | Mã màn | Điều kiện qua màn |
|---|---|---|
| Dễ | 01–15 | Hoàn thành công trình gốc |
| Trung bình | 16–30 | Giải một bài vận dụng và hoàn thành công trình |
| Khó | 31–45 | Giải thêm bài nâng cao sau câu vận dụng rồi hoàn thành công trình |

Ba mức dùng chung 15 cảnh, có tiến trình riêng và mở màn đầu độc lập theo môn. Các màn 11–13, 26–28 và 41–43 dành cho THCS. Thành tích cũ nằm ở mức Dễ. Mỗi mức có 120 cấu hình theo lớp, tổng cộng 360. Xem bài bổ sung trong `src/challenges.ts`.

## Gợi ý dành cho giáo viên

Cho học sinh dự đoán kết quả trước khi chạy rồi tự chỉ ra chỗ cần sửa. Mỗi hàng dưới đây dùng lớp ghi trong ngoặc. Các ô trên lưới được đếm từ 1 theo hàng từ trái sang phải. Chữ A và B trong bảng là hai phương án mẫu.

| Màn | Phương án A | Phương án B | Tình huống để thảo luận |
|---|---|---|---|
| 01 (1) | 3 + 3 | 3 + 2 + 1 | 3 + 2 còn hở 1 vạch, 3 + 2 + 2 thừa 1 vạch |
| 02 (3) | Bốn gói đơn | Hai gói đôi | Một gói đôi còn thiếu 2 m |
| 03 (1) | Trụ trái, biển đầu đường | Trụ trái, biển gần chân dốc, mái che trước dốc | Xe gặp biển quá muộn nếu đặt sau dốc |
| 04 (3) | Nhãn West bên trái, East bên phải. Cẩu tại cầu giao 2 ván ngắn sang phải | Qua bến phà, cùng đơn hàng và thêm dây sang trái | Ván dài sai loại |
| 05 (1) | Lá, sóng, sóng, lá | Hoa, lá, lá, hoa | So hai ô ngoài cùng khi bị lệch |
| 06 (1) | 1–2–5–6–9 | 1–4–5–8–9 | 1–2–3–6–9 bỏ qua công tắc |
| 07 (3) | Từ A đi lên, sang phải 4 lần, xuống B | Đi xuống, sang phải 4 lần, lên B | Tuyến thẳng đi qua vùng ngập |
| 08 (2) | Hạ chắn, bật còi, chờ trống, nâng, hạ, mở chắn | Bật còi trước khi hạ chắn, giữ các bước sau và chọn cảm biến thuyền | Nâng sớm khi xe chưa rời cầu |
| 09 (2) | Hai ván và phao | Hai ván và bè | Thiếu điểm tựa ở giữa |
| 10 (3) | 4 kg ở ô 2 | 2 kg ở ô 4 | Đặt 1 kg ở ô 1 khiến cầu nghiêng |
| 11 (8) | Cắt 10 m, làm tay vịn 3 m | Đổi bến sau khi thắng rồi cắt 10 m | So sánh dây 9 m và 11 m |
| 12 (8) | Mua A, lãi 12 nghìn | Mua B, lãi 10 nghìn | Chưa chọn nhà cung cấp thì chưa thể giao dịch |
| 13 (8) | Hai đèn nối trực tiếp | Một đèn qua thanh dẫn, đèn kia trực tiếp, có công tắc tổng | Nối qua đèn kia sẽ mất điện khi tháo đèn |
| 14 (3) | 1 + 4 và 2 + 3 | 1 + 3 và 2 + 4 | 3 + 4 quá tải |
| 15 (1) | Bến đông, 4 + 4, trụ gỗ | Bến tây, 4 + 5, trụ bè | Đổi bến mà quên chuyển gỗ |

Ở màn 15, đặt trụ đối diện bến, biển trước dốc, giao hàng đúng nhãn. Dùng mạch của màn 06, họa tiết của màn 05 và lệnh màn 08 với cảm biến thuyền. THCS mua tối đa 12 gỗ với 72 nghìn, dùng mạch độc lập như màn 13. Có thể quay về chặng trước, các phần đã lắp ở chặng sau được giữ để kiểm tra lại.

## Cấu trúc

- `src/levels` có 15 tệp JSON với 120 cấu hình theo lớp. Mỗi luật sử dụng tham số nguyên trong trường `args`.
- `src/game.ts` là bộ mô phỏng chung. Kết quả gồm chuỗi sự kiện, lỗi đầu tiên, mục tiêu phụ và mã nhận dạng thiết kế.
- `src/world.ts` dựng đảo bằng Three.js. `src/Workshop.tsx` chứa dụng cụ tương tác. `src/main.tsx` điều phối giao diện và chạy sự kiện.
- `src/progress.ts` quản lý hồ sơ, sao và vật liệu. `src/audio.ts` dùng âm thanh tổng hợp và giọng đọc trên thiết bị.
