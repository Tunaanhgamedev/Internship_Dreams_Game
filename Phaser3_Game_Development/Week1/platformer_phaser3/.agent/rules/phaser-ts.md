# Quy tắc phát triển Phaser 3 + TypeScript cho Antigravity IDE

Tuân thủ nghiêm ngặt 5 quy tắc cốt lõi sau trong toàn bộ dự án **Shadow Metroidvania**:

1. **Không cấp phát mới trong vòng cập nhật (`update` / `preUpdate`)**: Tạo sẵn đối tượng trạng thái (FSM), sprite, vùng va chạm, bộ phát hạt, mảng/Set tạm và đối tượng chữ HUD để tái sử dụng xuyên suốt vòng chơi. Không gọi `new`, không tạo closure hay object literal rác trên mỗi khung hình.
2. **Gỡ mọi đăng ký `EventBus` của Scene khi Scene tắt hoặc khởi động lại**: Mỗi Scene gắn hàm lắng nghe sự kiện khi khởi tạo bắt buộc phải đăng ký `this.events.once(Phaser.Scenes.Events.SHUTDOWN, ...)` để tháo đúng tham chiếu hàm đã gắn, triệt tiêu rò rỉ bộ nhớ và lỗi nhân đôi HUD.
3. **Tách thế giới và vật lý ở `GameScene` khỏi giao diện chạy song song ở `UIScene`**: Toàn bộ bản đồ Tiled, va chạm Arcade Physics, thực thể (`Player`, `Boss`, `ObjectPool`) và Camera nằm ở `GameScene`. Toàn bộ HUD, Minimap, màn hình Start / Pause / Game Over / Victory và Cần ảo cảm ứng nằm ở `UIScene`, giao tiếp một chiều/rõ ràng qua `EventBus`.
4. **Ưu tiên cặp ảnh PNG và dữ liệu JSON của Texture Atlas**: Gom nhân vật, quái, Boss, xu, biểu tượng HUD và hạt hiệu ứng vào một Texture Atlas (`public/assets/atlas/characters.png` + `characters.json`) kết hợp ảnh địa hình đã đệm viền (`tile-extruder` 1px) để giảm số lần gọi vẽ (draw calls) và tránh hở khe trắng khi cuộn camera.
5. **Tự động kiểm thử bằng Browser Subagent**: Sau mỗi thay đổi lớn, mở `http://localhost:5173` qua Browser Subagent để kiểm tra lỗi Console, tốc độ khung hình (hướng tới 60 FPS), trạng thái Canvas/Scene và thao tác nhập liệu thực tế.
