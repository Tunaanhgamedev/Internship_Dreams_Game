---
description: Strict Conventional Commits, UI/3D preservation, next-level navigation, and 8-subject question bank invariants for Dao Sang Che (Internship_Dreams_Game).
---

# Git Commit Conventions (`Internship_Dreams_Game`)

Follow these rules strictly for every `git commit` in this repository.

## 1. Subject Line
- Write in English only (keep game proper nouns such as `Dao Sang Che`, `Robo Hat Mam`).
- Format: `<type>: <imperative description>`
- Lowercase the first letter immediately after `: `.
- Use imperative base verbs (`add`, `fix`, `expand`, `vary`, `keep`, `point`, `explain`, `configure`, `refactor`, etc.).
- No trailing period (`.`).
- Keep concise (~72 characters max).

## 2. Allowed Types
- `feat:` New features, levels, question banks, or exercises.
- `fix:` Bug fixes in gameplay, question filtering, UI layout/animations, or GitHub Pages config.
- `docs:` README, setup guides, or level design notes.
- `build:` Project/tool/engine config or GitHub Pages/CI setup.
- `refactor:` / `chore:` Internal code refactoring with no behavior change, or validation/maintenance scripts.
- Exception: Adding a completely new standalone game project uses `Add <Game Name> ...` without a prefix.

## 3. Commit Body
- Leave one blank line after the subject line.
- Write 2–4 concise English bullet points explaining:
  - What changed and the scope.
  - Why it changed (for `fix`, briefly state the root cause).

## 4. Atomic Commits & Pre-Commit Checks
- Split changes into independent atomic commits by purpose (never mix UI fixes, question bank data, scripts, and docs in one commit).
- Inspect `git status` and `git diff` before staging; never commit temp, junk, or unrelated files.
- Run required validation/build commands (e.g., `npm run validate:questions` and `npm run build`) and confirm they pass before committing so GitHub CI (`2/2`) stays green.

## 5. Commit Execution Workflow
1. Analyze changed files and propose the list of atomic commits (file groups, subject lines, and bodies).
2. Confirm validation/build passes.
3. Stage each group with `git add` and commit with the standardized message.

---

# Quy tắc dự án Đảo Sáng Chế (Creative Island)

## 1. Bảo toàn giao diện & cơ chế gameplay 3D
- **Không tự ý thay đổi CSS, layout, hoạt ảnh UI, cảnh đảo 3D (`src/world.ts`) hoặc cơ chế lắp ráp (`src/Workshop.tsx`)** khi sửa dữ liệu, luồng chọn màn hay ngân hàng câu hỏi, trừ khi người dùng yêu cầu trực tiếp.
- Các câu hỏi thử thách phải hiển thị tích hợp trong khay công cụ của màn chơi (`challenges(mission)` kết hợp `Workshop` và `simulate()`), không thay thế màn chơi xây cầu bằng màn trắc nghiệm thuần túy.

## 2. Luồng điều hướng & chuyển màn
- Luôn dùng chung một mảng `filteredLevels` đã lọc theo `[subject, grade, difficulty]` cho cả danh sách hiển thị, kiểm tra khóa màn `locked(l)`, đánh số thứ tự hiển thị (`01, 02...`) và nút chuyển màn.
- **Cấm** tìm màn kế tiếp bằng `id + 1` hoặc `number + 1` (do ID màn có thể nhảy cóc như `01 -> 02 -> 11 -> 12`). Bắt buộc lấy `filteredLevels[currentLevelIndex + 1]`; khi hết độ khó hiện tại thì chuyển sang màn đầu của độ khó kế tiếp trong **cùng môn và cùng lớp** (hoặc về `map` khi hết mức Khó), không đẩy người chơi văng ra `topics`.
- Khóa lưu tiến độ/sao trong `localStorage` phải định danh duy nhất theo `${subjectId}_lop${grade}_${difficulty}_bai${id}`.

## 3. Chuẩn ngân hàng câu hỏi 8 môn & cách ly dữ liệu
- 8 mã môn chuẩn hóa: `toan`, `tieng_viet`, `tieng_anh`, `mi_thuat`, `khoa_hoc_vat_li`, `dia_li`, `tin_hoc`, `do_meo`.
- **7 môn học thuật**: Bắt buộc lọc khớp chính xác cả 3 khóa `[subjectId, grade (1..9), difficulty (easy|medium|hard)]`. Cấm dùng `grade: 'all'`, cấm fallback sang lớp khác hoặc môn khác. Chỉ tiêu: `>= 100` câu hỏi duy nhất / mỗi độ khó / mỗi lớp (`>= 300` câu/lớp, `>= 2.700` câu/môn).
- **Riêng môn `do_meo`**: Được phép gộp chung Lớp 1–9 (`grade: 'all'`), chia theo 3 độ khó (`>= 100` câu duy nhất/độ khó), nhưng **khóa cứng `q.subjectId === 'do_meo'`** — tuyệt đối không trộn hay fallback với 7 môn học thuật.
- **Chất lượng câu hỏi & đáp án**:
  - Đủ các trường `{ id, subjectId, grade, difficulty, question, options, correctAnswer, explanation }`.
  - Đúng 4 phương án phân biệt, cùng phạm trù ngữ pháp/ngữ nghĩa và độ dài tương đương; **cấm** mọi phương án phụ thuộc vị trí như `"Cả A và C đều đúng"`, `"Tất cả các đáp án trên"`, `"Các ý trên đều đúng"`, `"Không có ý nào ở trên"` (vì `challenges.ts` xáo trộn thứ tự `options`).
  - Với môn ngôn ngữ & xã hội (đặc biệt là `tieng_viet`), **cấm** sinh câu hỏi bằng cách ghép chuỗi khuôn mẫu cơ học (`"<Tên> đang <hoạt động> ở <nơi chốn>"`) dùng lại giữa các lớp; câu hỏi phải đúng phân phối chương trình GDPT 2018 của từng lớp 1–9.
  - Phân bổ đều `correctAnswer` giữa `0, 1, 2, 3` (~25% mỗi vị trí) trong file nguồn; không nhân bản câu mẫu, không để comment giữ chỗ.
  - Dữ liệu từng lớp/độ khó phải tách file nạp động (lazy-load qua `import()` / `import.meta.glob`) để không làm nặng gói JS chính.
