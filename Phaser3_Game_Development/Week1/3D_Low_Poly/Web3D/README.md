# Robo Hạt Mầm · Web 3D

Trong thư mục Web3D, dùng Node.js 24 và chạy `npm ci`, sau đó `npm run dev`. Mở địa chỉ Vite hiển thị. Để thử trên điện thoại cùng mạng riêng, chạy `npm run dev -- --host 0.0.0.0` và mở địa chỉ LAN. Dùng `npm run build` để tạo dist và `npm run preview` để xem bản build. Phục vụ qua HTTP từ gốc website.

Luật chơi trong src/game.ts, Three.js trong src/board.ts, giao diện React trong src/main.tsx. Lưu vào localStorage với khóa robo-v1 theo địa chỉ web. Để thêm màn, thêm JSON trong public/levels và tăng length trong phần tải màn của main.tsx.

## Cách chơi

Chọn thẻ theo thứ tự. Đi tiến một ô theo mũi tên đỏ. Trái và Phải chỉ xoay tại chỗ. Nhảy vượt đúng một ô nước. Đẩy đưa thùng tới ô đất trống hoặc xuống nước để tạo cầu, Robo bước vào vị trí cũ của thùng. Mở hoạt động khi đứng trên công tắc và mở mọi cổng của màn.

Chọn Chạy hoặc Từng bước. Chạm một thẻ trong chương trình để xóa. Khi sửa, bàn cờ sẽ trở về ban đầu. Đặt lại giữ thẻ, Xóa hết xóa chương trình. Chọn màn ở góc trái, bật tắt âm thanh ở góc phải.

Chạm cờ để nhận một sao, lấy hết pin để nhận hai sao, dùng tối đa số lệnh mục tiêu để nhận ba sao. Chỉ lệnh đã chạy đến lúc chạm cờ được tính. Điểm cao nhất của mỗi màn được giữ lại.

## Dữ liệu

Mỗi màn là một tệp JSON đánh số từ 1. Các trường gồm tên `name`, hướng dẫn `hint`, thẻ cho phép `cards`, lưới vuông `grid`, điểm xuất phát `start` và số thẻ tối ưu `par`. Tọa độ [x, y, hướng] tính từ góc trái trên, bắt đầu bằng 0. Hướng 0, 1, 2, 3 lần lượt là bắc, đông, nam, tây trên lưới.

Ký hiệu `.` là đất, `#` đá, `~` nước, `C` thùng, `S` công tắc, `D` cổng, `B` pin, `G` đích. Mỗi màn hiện dùng tối đa một thùng và một nhóm cổng. Giữ cùng nội dung JSON cho hai dự án khi sửa màn.

## Gợi ý cho giáo viên

F đi, L trái, R phải, J nhảy, P đẩy, A mở. Các chuỗi sau lấy hết pin trong số lệnh mục tiêu.

| Màn | Số thẻ | Lời giải |
|---|---:|---|
| 1. Bước chân đầu tiên | 3 | `FFF` |
| 2. Ngã rẽ nhỏ | 5 | `FFRFF` |
| 3. Con đường xanh | 11 | `FLFRFLFRFLF` |
| 4. Viên pin đầu tiên | 15 | `LFFFRFFRFLFFLFF` |
| 5. Nhảy qua suối | 3 | `FJF` |
| 6. Những hòn đảo | 8 | `FJRFJFLF` |
| 7. Người vận chuyển | 5 | `FPLFF` |
| 8. Chiếc cầu gỗ | 12 | `FPFFLFFRFLFF` |
| 9. Cánh cửa bí mật | 13 | `FFFRAFFFFFLFF` |
| 10. Nhà máy năng lượng | 22 | `FRFRAFRFFFJLLJLFFFJLFF` |
| 11. Mê cung xanh | 26 | `LJLLJLFPFFFLLAFRJFFRFLFFRF` |
| 12. Sứ mệnh Hạt Mầm | 30 | `FFFJRAFFRFFPFFLFJFLLFRFFFRFLFF` |
