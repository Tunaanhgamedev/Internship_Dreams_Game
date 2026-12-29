---
name: question-bank-expansion
description: >-
  Use this skill when adding, expanding, or auditing subject question banks in
  Creative Island (src/data/questions/) toward the 100 unique questions per
  difficulty quota across Grades 1-9.
---

# Mở rộng & Kiểm định Ngân hàng Câu hỏi (19.200+ câu)

## Nguyên tắc thực hiện theo đợt
0. **Đọc & cập nhật hồ sơ bàn giao tiến độ**: Luôn đọc [QUESTION_BANK_HANDOFF.md](../../QUESTION_BANK_HANDOFF.md) trước khi bắt đầu để biết chính xác môn/lớp nào đã xong, đợt nào kế tiếp trong hàng đợi, và cập nhật lại file đó ngay sau khi kiểm định xong.
1. **Không nhồi toàn bộ 9 lớp vào 1 lượt trả lời**: Thực hiện theo từng cụm **1–3 lớp mỗi lượt** (ví dụ: Lớp 1–3, Lớp 4–6, Lớp 7–9) hoặc riêng 3 file độ khó của `do_meo` để đảm bảo 100% câu hỏi được viết đầy đủ, chuẩn kiến thức lớp đó và không bị cắt cụt.
2. **Đặt đúng vị trí file lazy-load** (tự động được `import.meta.glob` tách chunk riêng):
   - 7 môn học thuật (`toan`, `tieng_viet`, `tieng_anh`, `mi_thuat`, `khoa_hoc_vat_li`, `dia_li`, `tin_hoc`): tạo `src/data/questions/<subjectId>/grade<1..9>.ts` xuất `export const questions: readonly Question[]`.
   - Môn `do_meo`: tạo `src/data/questions/do_meo/easy.pool.ts`, `medium.pool.ts`, `hard.pool.ts` xuất `export const questions: readonly Question[]` với `subjectId: 'do_meo'` và `grade: 'all'`.
   - **Đồng bộ với `loadBucket()` (`src/data/questions/buckets/`)**: Ngay khi `grade<G>.ts` của một môn đã đạt đủ `100` câu duy nhất cho từng mức `easy`, `medium`, `hard`, cập nhật 3 file `src/data/questions/buckets/<subjectId>/<G>-easy.ts`, `<G>-medium.ts`, `<G>-hard.ts` sang `export default []` (thay cho `practice(...)`) để loại bỏ hoàn toàn câu mẫu sinh tự động ra khỏi màn chơi thực tế.

## Quy trình tạo dữ liệu cho mỗi lớp
1. **Đọc `seed.ts` của môn đó trước** để nạp danh sách câu hỏi đã có vào tập `reservedPrompts` (sử dụng `normalizeQuestionText`), tránh trùng nội dung với 4 câu/độ khó sẵn có trong `seed.ts`.
2. **Thiết kế nội dung bám sát chương trình phổ thông Việt Nam của đúng lớp**:
   - Với các môn tính toán / quy tắc (`toan`, `khoa_hoc_vat_li`, `tin_hoc`, cấu trúc ngữ pháp `tieng_anh`): kết hợp câu hỏi tình huống/lý thuyết tĩnh với bộ sinh tham số tất định (deterministic, không dùng `Math.random()`) phủ tối thiểu 8–10 dạng bài khác nhau cho mỗi độ khó.
   - Với các môn ngôn ngữ, xã hội, nghệ thuật, đố mẹo: biên soạn bộ câu hỏi tĩnh đa dạng chủ đề, kiểm tra chặt không trùng câu và không trùng 4 đáp án.
   - **Riêng môn Tiếng Việt (`tieng_viet`)**: Bắt buộc đọc tài liệu tham chiếu [tieng-viet-curriculum.md](./references/tieng-viet-curriculum.md) và dùng `TiengVietQuestionCollector` (`src/data/questions/tieng_viet/helpers.ts`) trước khi biên soạn.
3. **Cân bằng đáp án & loại bỏ meta-option**:
   - Xoay vòng chỉ số `correctAnswer` đều qua `0, 1, 2, 3`.
   - Không viết đáp án phụ thuộc vị trí dạng `"Cả A và B"`, `"Tất cả các đáp án trên"`, `"Các ý trên đều đúng"`.

## Bước kiểm định bắt buộc sau mỗi đợt
Chạy lần lượt hai lệnh sau và báo cáo bảng số lượng câu duy nhất thực tế vừa đạt được:
1. `node scripts/validateQuestions.js` — xác nhận `LEAK = 0`, `SCHEMA = 0` và các tổ hợp vừa nạp đạt đủ `100/100` câu duy nhất.
2. `npm run build` — xác nhận `tsc --noEmit` không lỗi kiểu và Vite tách chunk `dist/assets/grade*.js` gọn nhẹ.
