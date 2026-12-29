import { toanQuestions } from './seed'
import { GradeQuestionCollector, formatViDecimal } from './helpers'
import type { Question } from '../types'

function buildGrade7Questions(): readonly Question[] {
  const reserved = toanQuestions.filter(q => q.grade === 7).map(q => q.question)
  const col = new GradeQuestionCollector(7, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 7)

  // ============================================================================
  // EASY (Số hữu tỉ, giá trị tuyệt đối, căn bậc hai số chính phương, góc kề bù/đối đỉnh/song song, bậc đa thức, lăng trụ)
  // ============================================================================
  const staticEasyG7: [string, string, [string, string, string], string][] = [
    ['Tập hợp các số hữu tỉ được kí hiệu là gì?', 'ℚ', ['ℤ', 'ℕ', 'ℝ'], 'Tập hợp các số hữu tỉ (viết được dưới dạng a/b với a, b ∈ ℤ, b ≠ 0) kí hiệu là ℚ.'],
    ['Tập hợp các số thực được kí hiệu là gì?', 'ℝ', ['ℚ', 'ℤ', 'ℕ*'], 'Tập hợp số thực gồm số hữu tỉ và số vô tỉ, kí hiệu là ℝ.'],
    ['Số nào dưới đây là số vô tỉ?', '√2', ['0,75', '-3/5', '√9'], '√2 là số thập phân vô hạn không tuần hoàn (số vô tỉ), còn √9 = 3 là số hữu tỉ.'],
    ['Hai góc kề bù có tổng số đo bằng bao nhiêu độ?', '180°', ['90°', '360°', '120°'], 'Hai góc kề bù luôn có tổng số đo bằng 180°.'],
    ['Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong có tính chất gì?', 'Bằng nhau', ['Bù nhau (tổng 180°)', 'Phụ nhau (tổng 90°)', 'Gấp đôi nhau'], 'Hai đường thẳng song song tạo các cặp góc so le trong bằng nhau.'],
    ['Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc trong cùng phía có tính chất gì?', 'Bù nhau (tổng bằng 180°)', ['Luôn bằng nhau', 'Phụ nhau (tổng bằng 90°)', 'Luôn bằng 60°'], 'Hai góc trong cùng phía tạo bởi đường thẳng cắt hai đường song song có tổng bằng 180°.'],
    ['Hình lăng trụ đứng tam giác có tất cả bao nhiêu mặt?', '5 mặt (2 mặt đáy tam giác và 3 mặt bên chữ nhật)', ['4 mặt', '6 mặt', '3 mặt'], 'Lăng trụ đứng tam giác có 2 đáy tam giác và 3 mặt bên là hình chữ nhật, tổng cộng 5 mặt.'],
    ['Hình lăng trụ đứng tam giác có tất cả bao nhiêu cạnh và bao nhiêu đỉnh?', '9 cạnh và 6 đỉnh', ['6 cạnh và 6 đỉnh', '12 cạnh và 8 đỉnh', '8 cạnh và 5 đỉnh'], 'Mỗi đáy có 3 đỉnh, 3 cạnh và có 3 cạnh bên => 6 đỉnh và 9 cạnh.'],
    ['Trong một tam giác vuông, hai góc nhọn luôn có tổng số đo bằng bao nhiêu độ?', '90° (phụ nhau)', ['180°', '45°', '100°'], 'Tổng 3 góc bằng 180°, trừ góc vuông 90° còn lại tổng hai góc nhọn bằng 90°.'],
    ['Mỗi góc của một tam giác đều có số đo bằng bao nhiêu độ?', '60°', ['45°', '90°', '30°'], 'Tam giác đều có 3 góc bằng nhau: 180° : 3 = 60°.'],
    ['Giao điểm của ba đường trung tuyến trong một tam giác gọi là gì?', 'Trọng tâm của tam giác', ['Trực tâm của tam giác', 'Tâm đường tròn ngoại tiếp', 'Tâm đường tròn nội tiếp'], 'Ba đường trung tuyến của tam giác đồng quy tại trọng tâm.'],
    ['Giao điểm của ba đường cao trong một tam giác gọi là gì?', 'Trực tâm của tam giác', ['Trọng tâm của tam giác', 'Tâm đường tròn nội tiếp', 'Trung điểm cạnh đáy'], 'Ba đường cao của tam giác đồng quy tại trực tâm.']
  ]
  for (const [q, ans, wr, exp] of staticEasyG7) {
    if (col.count('easy') < TARGET_NEW) col.addText('easy', q, ans, wr, exp)
  }

  // Căn bậc hai số học của số chính phương
  for (const k of [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 25]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Căn bậc hai số học của ${k * k} (tức √${k * k}) bằng bao nhiêu?`,
        k,
        `Vì ${k} > 0 và ${k}² = ${k * k} nên √${k * k} = ${k}.`
      )
    }
  }

  // Giá trị tuyệt đối của số thực / số hữu tỉ
  const absCases: [number, number][] = [
    [-4.5, 1.5], [-7.2, 2.8], [-12, 5], [-8.5, 3.5], [-6.4, -1.6],
    [-9.5, 4.5], [-15, -5], [-3.25, 1.75], [-11.5, 2.5], [-18, 7],
    [-5.6, 4.4], [-13.5, 6.5], [-20, 8], [-2.75, 2.25]
  ]
  for (const [a, b] of absCases) {
    if (col.count('easy') < TARGET_NEW) {
      const res = Number((Math.abs(a) + b).toFixed(2))
      col.addDecimal(
        'easy',
        `Tính giá trị biểu thức: |${formatViDecimal(a)}| + (${formatViDecimal(b)}) = ?`,
        res,
        2,
        `|${formatViDecimal(a)}| = ${formatViDecimal(Math.abs(a))}, cộng với ${formatViDecimal(b)} được ${formatViDecimal(res)}.`,
        '',
        0.5,
        -50
      )
    }
  }

  // Góc kề bù, đối đỉnh, tia phân giác, góc thứ 3 của tam giác
  for (const ang of [35, 42, 50, 65, 72, 85, 105, 118, 125, 136, 148, 155]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Cho góc xOy và góc yOz là hai góc kề bù. Biết góc xOy = ${ang}°, số đo góc yOz là bao nhiêu độ?`,
        180 - ang,
        `Hai góc kề bù có tổng 180° nên góc yOz = 180° - ${ang}° = ${180 - ang}°.`,
        '°',
        5,
        1
      )
    }
  }

  for (const ang of [48, 64, 76, 92, 110, 128, 140, 156]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Tia Ot là tia phân giác của góc xOy có số đo ${ang}°. Số đo góc xOt bằng bao nhiêu độ?`,
        ang / 2,
        `Tia phân giác chia góc thành hai góc bằng nhau: ${ang}° : 2 = ${ang / 2}°.`,
        '°',
        2,
        1
      )
    }
  }

  const triAngles: [number, number][] = [
    [40, 60], [45, 75], [50, 65], [35, 85], [55, 70], [48, 62],
    [30, 110], [42, 78], [58, 64], [36, 74], [65, 65], [25, 95]
  ]
  for (const [a, b] of triAngles) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Tam giác ABC có góc A = ${a}° và góc B = ${b}°. Số đo góc C bằng bao nhiêu độ?`,
        180 - a - b,
        `Tổng ba góc trong tam giác bằng 180° => góc C = 180° - (${a}° + ${b}°) = ${180 - a - b}°.`,
        '°',
        5,
        1
      )
    }
  }

  // Bậc và hệ số của đa thức một biến
  const polyBasic: [string, number, string][] = [
    ['Bậc của đa thức P(x) = 5x⁴ - 3x² + 7x - 2 là bao nhiêu?', 4, 'Số mũ cao nhất của biến x là 4.'],
    ['Bậc của đa thức A(x) = -2x⁶ + 4x³ - x + 9 là bao nhiêu?', 6, 'Hạng tử có bậc cao nhất là -2x⁶ nên bậc là 6.'],
    ['Bậc của đa thức B(x) = 3x² - 7x⁷ + 5x⁴ + 1 là bao nhiêu?', 7, 'Số mũ cao nhất của biến x trong đa thức là 7.'],
    ['Hệ số cao nhất của đa thức P(x) = 4x³ - 9x⁵ + 2x - 1 là bao nhiêu?', -9, 'Hạng tử bậc cao nhất là -9x⁵ nên hệ số cao nhất là -9.'],
    ['Hệ số tự do của đa thức Q(x) = 3x⁴ - 5x² + 8x - 12 là bao nhiêu?', -12, 'Hạng tử không chứa biến x là -12.'],
    ['Hệ số tự do của đa thức M(x) = x³ - 4x + 15 là bao nhiêu?', 15, 'Hệ số tự do (hệ số bậc 0) là 15.'],
    ['Sau khi thu gọn đa thức P(x) = 3x⁴ + 2x² - 3x⁴ + 5x - 1, bậc của P(x) là bao nhiêu?', 2, '3x⁴ - 3x⁴ = 0, còn lại 2x² + 5x - 1 có bậc là 2.'],
    ['Sau khi thu gọn đa thức Q(x) = 5x³ - 2x + 4 - 5x³ + 7x, bậc của Q(x) là bao nhiêu?', 1, '5x³ - 5x³ = 0, còn lại 5x + 4 có bậc là 1.'],
    ['Giá trị của đa thức P(x) = 2x² - 3x + 1 tại x = 0 bằng bao nhiêu?', 1, 'P(0) = 2·0 - 3·0 + 1 = 1.'],
    ['Giá trị của đa thức Q(x) = x³ + 2x - 5 tại x = 2 bằng bao nhiêu?', 7, 'Q(2) = 8 + 4 - 5 = 7.'],
    ['Giá trị của lũy thừa (-3)³ bằng bao nhiêu?', -27, '(-3) × (-3) × (-3) = -27.'],
    ['Giá trị của lũy thừa (-2)⁴ bằng bao nhiêu?', 16, 'Số mũ chẵn của số âm cho kết quả dương: (-2)⁴ = 16.'],
    ['Giá trị của biểu thức (1/2)⁻² viết theo lũy thừa dương 2² bằng bao nhiêu?', 4, 'Nghịch đảo của (1/2)² = 1/4 là 4.'],
    ['Tính tích lũy thừa hữu tỉ: (0,5)³ × 2³ bằng bao nhiêu?', 1, '(0,5 × 2)³ = 1³ = 1.'],
    ['Tính tích lũy thừa: (0,25)⁴ × 4⁴ bằng bao nhiêu?', 1, '(0,25 × 4)⁴ = 1⁴ = 1.'],
    ['Tính thương lũy thừa: 6³ : 2³ bằng bao nhiêu?', 27, '(6 : 2)³ = 3³ = 27.'],
    ['Tính thương lũy thừa: 15² : 3² bằng bao nhiêu?', 25, '(15 : 3)² = 5² = 25.'],
    ['Hai góc đối đỉnh mà tổng số đo của chúng bằng 100° thì mỗi góc có số đo bao nhiêu độ?', 50, 'Hai góc đối đỉnh bằng nhau nên mỗi góc bằng 100° : 2 = 50°.']
  ]
  for (const [q, ans, exp] of polyBasic) {
    if (col.count('easy') < TARGET_NEW) col.addNumeric('easy', q, ans, exp, '', 1, -100)
  }

  // ============================================================================
  // MEDIUM (Tỉ lệ thức, tỉ lệ thuận/nghịch, đa thức 1 biến & nghiệm, tam giác cân, thể tích lăng trụ đứng, xác suất)
  // ============================================================================
  // Giải tỉ lệ thức x/a = b/c
  const propCases: [number, number, number][] = [
    [8, 9, 12], [12, 10, 15], [15, 14, 21], [18, 8, 12], [20, 9, 15],
    [14, 15, 10], [16, 9, 12], [21, 10, 14], [24, 7, 8], [25, 12, 15],
    [9, -8, 6], [12, -15, 9], [10, -14, 7], [18, -10, 15]
  ]
  for (const [a, b, c] of propCases) {
    if (col.count('medium') < TARGET_NEW) {
      const xVal = (a * b) / c
      col.addNumeric(
        'medium',
        `Tìm x trong tỉ lệ thức: x/${a} = ${b}/${c}`,
        xVal,
        `Từ tỉ lệ thức suy ra x = (${a} × (${b})) / ${c} = ${xVal}.`,
        '',
        1,
        -100
      )
    }
  }

  // Bài toán tỉ lệ thuận & tỉ lệ nghịch
  const directInverseStories: [string, number, string, string][] = [
    ['Biết y tỉ lệ thuận với x theo hệ số tỉ lệ k = 3. Khi x = 8 thì giá trị của y là bao nhiêu?', 24, '', 'y = k·x = 3 × 8 = 24.'],
    ['Biết y tỉ lệ thuận với x và khi x = 4 thì y = 20. Khi x = 7 thì y bằng bao nhiêu?', 35, '', 'Hệ số tỉ lệ k = 20 : 4 = 5 => khi x = 7 thì y = 5 × 7 = 35.'],
    ['Biết x và y là hai đại lượng tỉ lệ nghịch, khi x = 6 thì y = 10. Khi x = 12 thì y bằng bao nhiêu?', 5, '', 'Hệ số a = x·y = 60 => khi x = 12 thì y = 60 : 12 = 5.'],
    ['Biết x và y tỉ lệ nghịch với nhau, khi x = 8 thì y = 9. Khi x = 6 thì y bằng bao nhiêu?', 12, '', 'x·y = 72 => y = 72 : 6 = 12.'],
    ['4 máy cày cùng năng suất cày xong cánh đồng trong 15 giờ. Hỏi 6 máy cày như thế cày xong cánh đồng đó trong mấy giờ?', 10, 'giờ', 'Số máy và thời gian tỉ lệ nghịch: (4 × 15) : 6 = 10 giờ.'],
    ['8 công nhân sửa xong đoạn đường trong 9 ngày. Hỏi 12 công nhân (cùng năng suất) sửa xong đoạn đường đó trong mấy ngày?', 6, 'ngày', 'Tỉ lệ nghịch: (8 × 9) : 12 = 6 ngày.'],
    ['6 vòi nước cùng chảy đầy bể trong 8 giờ. Hỏi muốn chảy đầy bể đó trong 4 giờ thì cần bao nhiêu vòi nước như thế?', 12, 'vòi', 'Tỉ lệ nghịch: (6 × 8) : 4 = 12 vòi nước.'],
    ['Một ô tô đi từ A đến B với vận tốc 45 km/h hết 4 giờ. Nếu đi với vận tốc 60 km/h thì hết mấy giờ?', 3, 'giờ', 'Quãng đường = 45 × 4 = 180 km; thời gian mới = 180 : 60 = 3 giờ.'],
    ['Mua 5 quyển sổ cùng loại hết 75 nghìn đồng. Mua 8 quyển sổ như thế hết bao nhiêu nghìn đồng?', 120, 'nghìn đồng', 'Tỉ lệ thuận: (75 : 5) × 8 = 120 nghìn đồng.'],
    ['Dùng 8 kg thóc xay được 5 kg gạo. Hỏi dùng 48 kg thóc thì xay được bao nhiêu kg gạo?', 30, 'kg', 'Tỉ lệ thuận: (48 : 8) × 5 = 30 kg gạo.'],
    ['Một dây chuyền đóng gói 120 hộp sữa trong 15 phút. Trong 45 phút dây chuyền đó đóng gói được bao nhiêu hộp sữa?', 360, 'hộp', '45 gấp 15 là 3 lần => 120 × 3 = 360 hộp.'],
    ['3 máy bơm hút cạn hồ nước trong 10 giờ. Hỏi 5 máy bơm cùng công suất hút cạn hồ đó trong mấy giờ?', 6, 'giờ', 'Tỉ lệ nghịch: (3 × 10) : 5 = 6 giờ.']
  ]
  for (const [q, ans, unit, exp] of directInverseStories) {
    if (col.count('medium') < TARGET_NEW) col.addNumeric('medium', q, ans, exp, unit)
  }

  // Đa thức một biến: tính P(x₀), tìm nghiệm đa thức bậc nhất, cộng trừ đa thức
  const polyEvalCases: [number, number, number, number][] = [
    [2, -3, 5, 2], [3, 1, -4, 2], [1, -5, 6, 3], [2, 4, -1, -2],
    [1, -2, -3, -1], [4, -1, 2, 2], [3, -5, 2, 3], [2, -7, 3, 4],
    [1, 3, -10, 2], [5, -2, 1, -1], [2, 3, -5, -3], [1, -4, 4, 5]
  ]
  for (const [a, b, c, x0] of polyEvalCases) {
    if (col.count('medium') < TARGET_NEW) {
      const bStr = b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`
      const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`
      const val = a * x0 * x0 + b * x0 + c
      col.addNumeric(
        'medium',
        `Cho đa thức P(x) = ${a === 1 ? '' : a}x² ${bStr} ${cStr}. Giá trị của P(${x0}) bằng bao nhiêu?`,
        val,
        `Thay x = ${x0} vào P(x) ta tính được P(${x0}) = ${val}.`,
        '',
        1,
        -100
      )
    }
  }

  const linearRoots: [number, number][] = [
    [2, -8], [4, 12], [5, -20], [3, 15], [6, -18], [7, -21], [4, -28], [8, 24], [9, -36], [5, 35]
  ]
  for (const [a, b] of linearRoots) {
    if (col.count('medium') < TARGET_NEW) {
      const root = -b / a
      const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`
      col.addNumeric(
        'medium',
        `Nghiệm của đa thức P(x) = ${a}x ${bStr} là x bằng bao nhiêu?`,
        root,
        `Cho ${a}x ${bStr} = 0 => ${a}x = ${-b} => x = ${root}.`,
        '',
        1,
        -100
      )
    }
  }

  // Hình học lớp 7: Tam giác cân (biết góc ở đỉnh tìm góc đáy, biết góc đáy tìm góc đỉnh, góc ngoài)
  for (const topAng of [40, 46, 56, 64, 70, 76, 80, 90, 100, 110]) {
    if (col.count('medium') < TARGET_NEW) {
      const baseAng = (180 - topAng) / 2
      col.addNumeric(
        'medium',
        `Tam giác ABC cân tại A có số đo góc ở đỉnh A = ${topAng}°. Số đo góc ở đáy B bằng bao nhiêu độ?`,
        baseAng,
        `Tam giác cân tại A có góc B = góc C = (180° - ${topAng}°) : 2 = ${baseAng}°.`,
        '°',
        2,
        1
      )
    }
  }

  for (const baseAng of [35, 42, 48, 52, 55, 65, 68, 72, 75]) {
    if (col.count('medium') < TARGET_NEW) {
      const topAng = 180 - 2 * baseAng
      col.addNumeric(
        'medium',
        `Tam giác MNP cân tại M có góc ở đáy N = ${baseAng}°. Số đo góc ở đỉnh M bằng bao nhiêu độ?`,
        topAng,
        `Góc N = góc P = ${baseAng}° => góc M = 180° - 2 × ${baseAng}° = ${topAng}°.`,
        '°',
        2,
        1
      )
    }
  }

  // Hình lăng trụ đứng tam giác / tứ giác & xác suất đồng khả năng lớp 7
  const prismAndProbG7: [string, number, string, string][] = [
    ['Hình lăng trụ đứng tam giác có diện tích đáy là 24 cm² và chiều cao là 10 cm. Thể tích của hình lăng trụ là bao nhiêu cm³?', 240, 'cm³', 'V = S_đáy × h = 24 × 10 = 240 cm³.'],
    ['Hình lăng trụ đứng có đáy là tam giác vuông hai cạnh góc vuông 6 cm, 8 cm và chiều cao lăng trụ 12 cm. Thể tích lăng trụ là bao nhiêu cm³?', 288, 'cm³', 'S_đáy = (6 × 8) : 2 = 24 cm²; V = 24 × 12 = 288 cm³.'],
    ['Hình lăng trụ đứng tam giác có ba cạnh đáy là 5 cm, 6 cm, 7 cm và chiều cao 10 cm. Diện tích xung quanh của hình lăng trụ là bao nhiêu cm²?', 180, 'cm²', 'Sxq = C_đáy × h = (5 + 6 + 7) × 10 = 180 cm².'],
    ['Hình lăng trụ đứng tứ giác có chu vi đáy 32 cm và chiều cao 9 cm. Diện tích xung quanh của hình lăng trụ là bao nhiêu cm²?', 288, 'cm²', 'Sxq = C_đáy × h = 32 × 9 = 288 cm².'],
    ['Một lều vải dạng lăng trụ đứng tam giác có đáy là tam giác rộng 3 m, cao 2 m và chiều dài lều 5 m. Thể tích không gian trong lều là bao nhiêu m³?', 15, 'm³', 'S_đáy = (3 × 2) : 2 = 3 m²; V = 3 × 5 = 15 m³.'],
    ['Một bể bơi hình hộp chữ nhật dài 20 m, rộng 8 m, sâu 1,5 m. Thể tích của bể bơi là bao nhiêu m³?', 240, 'm³', 'V = 20 × 8 × 1,5 = 240 m³.'],
    ['Gieo ngẫu nhiên một con xúc xắc cân đối. Xác suất của biến cố "Số chấm xuất hiện là số chẵn" bằng bao nhiêu phần trăm?', 50, '%', 'Có 3 kết quả thuận lợi {2; 4; 6} trên 6 kết quả đồng khả năng: 3/6 = 50%.'],
    ['Rút ngẫu nhiên 1 thẻ từ hộp có 10 thẻ đánh số 1 đến 10. Xác suất rút được thẻ ghi số nguyên tố là bao nhiêu phần trăm?', 40, '%', 'Từ 1 đến 10 có 4 số nguyên tố {2; 3; 5; 7}: xác suất = 4/10 = 40%.'],
    ['Rút ngẫu nhiên 1 thẻ từ 20 thẻ đánh số 1 đến 20. Xác suất rút được thẻ ghi số chia hết cho 5 là bao nhiêu phần trăm?', 20, '%', 'Có 4 số chia hết cho 5 {5; 10; 15; 20}: xác suất = 4/20 = 20%.'],
    ['Gieo một con xúc xắc cân đối. Xác suất của biến cố không thể "Xuất hiện mặt 7 chấm" bằng bao nhiêu?', 0, '', 'Biến cố không thể luôn có xác suất bằng 0.'],
    ['Gieo một con xúc xắc cân đối. Xác suất của biến cố chắc chắn "Số chấm xuất hiện nhỏ hơn 7" bằng bao nhiêu?', 1, '', 'Biến cố chắc chắn luôn có xác suất bằng 1.'],
    ['Cho ΔABC = ΔDEF biết AB = 7 cm, BC = 9 cm, DF = 8 cm. Chu vi của tam giác ABC là bao nhiêu cm?', 24, 'cm', 'Vì ΔABC = ΔDEF nên AC = DF = 8 cm. Chu vi = 7 + 9 + 8 = 24 cm.'],
    ['Cho ΔMNP = ΔHKI biết góc M = 55°, góc K = 65°. Số đo góc P bằng bao nhiêu độ?', 60, '°', 'Góc N = góc K = 65° => góc P = 180° - (55° + 65°) = 60°.'],
    ['Góc ngoài tại đỉnh C của ΔABC bằng bao nhiêu độ nếu góc A = 48° và góc B = 67°?', 115, '°', 'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó: 48° + 67° = 115°.'],
    ['Tìm hệ số của hạng tử x² trong tích (x + 3)(x + 4)? (Mở rộng: hệ số của x trong (x + 3)(x + 4))', 7, '', '(x + 3)(x + 4) = x² + 7x + 12 nên hệ số của x là 7.'],
    ['Trong tích (x - 2)(x + 5) sau khi thu gọn, hệ số tự do bằng bao nhiêu?', -10, '', '(x - 2)(x + 5) = x² + 3x - 10 nên hệ số tự do là -10.'],
    ['Trong tổng hai đa thức P(x) = 3x² - 4x + 5 và Q(x) = 2x² + 4x - 1, giá trị P(2) + Q(2) bằng bao nhiêu?', 24, '', 'P(x) + Q(x) = 5x² + 4 => tại x = 2 giá trị bằng 5 × 4 + 4 = 24.']
  ]
  for (const [q, ans, unit, exp] of prismAndProbG7) {
    if (col.count('medium') < TARGET_NEW) col.addNumeric('medium', q, ans, exp, unit, 1, -100)
  }

  // ============================================================================
  // HARD (Dãy tỉ số bằng nhau 2 và 3 biến, bất đẳng thức tam giác, trọng tâm, giá trị tuyệt đối, đa thức có tham số)
  // ============================================================================
  // Dãy tỉ số bằng nhau 2 biến: x/a = y/b và x + y = S hoặc y - x = D
  const ratio2Cases: [number, number, number, boolean][] = [
    [2, 5, 6, true], [3, 7, 5, true], [4, 9, 4, true], [3, 5, 9, false],
    [2, 7, 8, false], [5, 8, 7, true], [4, 7, 11, false], [5, 9, 6, false],
    [3, 8, 7, true], [5, 11, 4, true], [2, 9, 6, false], [7, 10, 5, true]
  ]
  for (const [a, b, k, useSum] of ratio2Cases) {
    if (col.count('hard') < TARGET_NEW) {
      const xVal = a * k
      const yVal = b * k
      if (useSum) {
        const s = xVal + yVal
        col.addNumeric(
          'hard',
          `Biết x/${a} = y/${b} và x + y = ${s}. Giá trị của y bằng bao nhiêu?`,
          yVal,
          `Áp dụng dãy tỉ số bằng nhau: x/${a} = y/${b} = (x + y)/(${a} + ${b}) = ${s}/${a + b} = ${k} => y = ${b} × ${k} = ${yVal}.`
        )
      } else {
        const d = yVal - xVal
        col.addNumeric(
          'hard',
          `Biết x/${a} = y/${b} và y - x = ${d}. Giá trị của x bằng bao nhiêu?`,
          xVal,
          `x/${a} = y/${b} = (y - x)/(${b} - ${a}) = ${d}/${b - a} = ${k} => x = ${a} × ${k} = ${xVal}.`
        )
      }
    }
  }

  // Dãy tỉ số bằng nhau 3 biến: x/a = y/b = z/c và x + y + z = S
  const ratio3Cases: [number, number, number, number][] = [
    [2, 3, 4, 5], [2, 3, 5, 6], [3, 4, 5, 7], [2, 5, 7, 4], [3, 5, 7, 6],
    [1, 3, 5, 8], [2, 4, 7, 5], [3, 4, 8, 6], [4, 5, 6, 8], [2, 5, 8, 7],
    [3, 5, 9, 4], [4, 7, 9, 5]
  ]
  for (const [a, b, c, k] of ratio3Cases) {
    if (col.count('hard') < TARGET_NEW) {
      const s = (a + b + c) * k
      const zVal = c * k
      col.addNumeric(
        'hard',
        `Cho ba số x, y, z tỉ lệ với ${a} : ${b} : ${c} và x + y + z = ${s}. Tìm giá trị lớn nhất z trong ba số đó?`,
        zVal,
        `x/${a} = y/${b} = z/${c} = ${s}/${a + b + c} = ${k}, suy ra số lớn nhất z = ${c} × ${k} = ${zVal}.`
      )
    }
  }

  // Dãy tỉ số có hệ số: x/a = y/b và 2x + 3y = K
  const weightedRatio: [number, number, number][] = [
    [2, 3, 4], [3, 4, 3], [2, 5, 5], [4, 3, 6], [5, 2, 4], [3, 5, 2], [4, 5, 3], [5, 4, 5]
  ]
  for (const [a, b, k] of weightedRatio) {
    if (col.count('hard') < TARGET_NEW) {
      const rhs = (2 * a + 3 * b) * k
      const xVal = a * k
      col.addNumeric(
        'hard',
        `Tìm x biết x/${a} = y/${b} và 2x + 3y = ${rhs}?`,
        xVal,
        `x/${a} = y/${b} = (2x + 3y)/(2·${a} + 3·${b}) = ${rhs}/${2 * a + 3 * b} = ${k} => x = ${a} × ${k} = ${xVal}.`
      )
    }
  }

  // Bất đẳng thức tam giác (chu vi tam giác cân biết 2 cạnh lệch lớn -> cạnh bên bắt buộc là cạnh lớn!)
  const isoIneqCases: [number, number][] = [
    [2, 5], [3, 7], [4, 9], [3, 8], [5, 11], [4, 10], [6, 13], [5, 12], [2, 6], [7, 15]
  ]
  for (const [small, big] of isoIneqCases) {
    if (col.count('hard') < TARGET_NEW) {
      const perim = big + big + small
      col.addNumeric(
        'hard',
        `Một tam giác cân có độ dài hai cạnh là ${small} cm và ${big} cm. Chu vi của tam giác cân đó bằng bao nhiêu cm?`,
        perim,
        `Vì ${small} + ${small} = ${2 * small} ≤ ${big} (vi phạm bất đẳng thức tam giác) nên cạnh bên bắt buộc phải là ${big} cm. Chu vi = ${big} + ${big} + ${small} = ${perim} cm.`,
        'cm'
      )
    }
  }

  // Trọng tâm tam giác G (AG = 2/3 AM, GM = 1/3 AM, AG = 2 GM)
  const centroidCases: [number, 'AG' | 'GM' | 'AM_from_AG'][] = [
    [12, 'AG'], [15, 'AG'], [18, 'AG'], [21, 'GM'], [24, 'GM'], [27, 'AG'],
    [30, 'GM'], [10, 'AM_from_AG'], [14, 'AM_from_AG'], [16, 'AM_from_AG']
  ]
  for (const [val, mode] of centroidCases) {
    if (col.count('hard') < TARGET_NEW) {
      if (mode === 'AG') {
        col.addNumeric(
          'hard',
          `Cho ΔABC có đường trung tuyến AM = ${val} cm và trọng tâm G. Độ dài đoạn AG bằng bao nhiêu cm?`,
          (val * 2) / 3,
          `Trọng tâm G cách đỉnh bằng 2/3 độ dài trung tuyến: AG = 2/3 × ${val} = ${(val * 2) / 3} cm.`,
          'cm'
        )
      } else if (mode === 'GM') {
        col.addNumeric(
          'hard',
          `Cho ΔABC có đường trung tuyến AM = ${val} cm và trọng tâm G. Độ dài đoạn GM bằng bao nhiêu cm?`,
          val / 3,
          `GM = 1/3 × AM = ${val} : 3 = ${val / 3} cm.`,
          'cm'
        )
      } else {
        col.addNumeric(
          'hard',
          `Cho ΔABC có trọng tâm G nằm trên đường trung tuyến AM. Biết AG = ${val} cm, độ dài cả đường trung tuyến AM là bao nhiêu cm?`,
          (val * 3) / 2,
          `Vì AG = 2/3 AM nên AM = 3/2 × AG = 3/2 × ${val} = ${(val * 3) / 2} cm.`,
          'cm'
        )
      }
    }
  }

  // Đa thức có tham số (tìm a để đa thức có nghiệm cho trước), phương trình |x - a| = b, GTNN/GTLN, chia đa thức lớp 7
  const hardAlgebraGeoG7: [string, number, string, string][] = [
    ['Tìm hệ số a biết đa thức P(x) = 2x² + ax - 6 nhận x = 2 làm một nghiệm?', -1, '', 'P(2) = 0 => 2·4 + 2a - 6 = 0 => 2a + 2 = 0 => a = -1.'],
    ['Tìm hệ số a biết đa thức P(x) = x² - 3x + a nhận x = 4 làm một nghiệm?', -4, '', 'P(4) = 0 => 16 - 12 + a = 0 => a = -4.'],
    ['Tìm hệ số m biết đa thức Q(x) = 3x² - mx + 5 nhận x = 1 làm một nghiệm?', 8, '', 'Q(1) = 0 => 3 - m + 5 = 0 => m = 8.'],
    ['Tìm hệ số m biết đa thức Q(x) = x³ + mx - 6 nhận x = 2 làm một nghiệm?', -1, '', 'Q(2) = 0 => 8 + 2m - 6 = 0 => 2m = -2 => m = -1.'],
    ['Tìm hệ số k biết đa thức A(x) = 2x² + 5x + k nhận x = -2 làm một nghiệm?', 2, '', 'A(-2) = 0 => 8 - 10 + k = 0 => k = 2.'],
    ['Tìm số dư trong phép chia đa thức P(x) = x³ - 2x² + 3x + 1 cho nhị thức (x - 1)?', 3, '', 'Theo định lí số dư (hoặc chia trực tiếp), số dư bằng P(1) = 1 - 2 + 3 + 1 = 3.'],
    ['Tìm số dư trong phép chia đa thức P(x) = x³ + x² - 4x + 5 cho (x - 2)?', 9, '', 'Số dư bằng P(2) = 8 + 4 - 8 + 5 = 9.'],
    ['Tìm số dư khi chia đa thức Q(x) = 2x³ - 3x² + x - 4 cho (x + 1)?', -10, '', 'Số dư bằng Q(-1) = -2 - 3 - 1 - 4 = -10.'],
    ['Tìm m để đa thức P(x) = x³ - 3x + m chia hết cho (x - 2)?', -2, '', 'Chia hết khi số dư P(2) = 0 => 8 - 6 + m = 0 => m = -2.'],
    ['Tổng hai nghiệm của phương trình |x - 5| = 3 bằng bao nhiêu?', 10, '', 'x - 5 = 3 (x = 8) hoặc x - 5 = -3 (x = 2) => tổng hai nghiệm là 8 + 2 = 10.'],
    ['Tổng hai nghiệm của phương trình |x + 4| = 7 bằng bao nhiêu?', -8, '', 'x = 3 hoặc x = -11 => tổng hai nghiệm là 3 + (-11) = -8.'],
    ['Nghiệm lớn nhất của phương trình |2x - 3| = 9 là x bằng bao nhiêu?', 6, '', '2x - 3 = 9 => x = 6 (nghiệm kia là 2x - 3 = -9 => x = -3).'],
    ['Nghiệm nhỏ nhất của phương trình |3x + 1| = 8 là x bằng bao nhiêu?', -3, '', '3x + 1 = -8 => 3x = -9 => x = -3 (nghiệm kia là 7/3).'],
    ['Giá trị nhỏ nhất của biểu thức A = |x - 4| + 7 là bao nhiêu?', 7, '', 'Vì |x - 4| ≥ 0 với mọi x nên A ≥ 7, đạt được khi x = 4.'],
    ['Giá trị nhỏ nhất của biểu thức B = (2x - 6)² - 5 là bao nhiêu?', -5, '', 'Vì (2x - 6)² ≥ 0 nên B ≥ -5, đạt được khi x = 3.'],
    ['Giá trị lớn nhất của biểu thức C = 12 - |x + 3| là bao nhiêu?', 12, '', 'Vì |x + 3| ≥ 0 nên C ≤ 12, đạt được khi x = -3.'],
    ['Giá trị nhỏ nhất của biểu thức D = |x - 1| + |x - 5| là bao nhiêu?', 4, '', '|x - 1| + |5 - x| ≥ |x - 1 + 5 - x| = 4, đạt dấu bằng khi 1 ≤ x ≤ 5.'],
    ['Giá trị nhỏ nhất của biểu thức E = |x + 2| + |x - 6| là bao nhiêu?', 8, '', '|x + 2| + |6 - x| ≥ |x + 2 + 6 - x| = 8, đạt dấu bằng khi -2 ≤ x ≤ 6.'],
    ['Cho tam giác có hai cạnh dài 5 cm và 9 cm. Độ dài cạnh thứ ba là một số nguyên lớn nhất có thể bằng bao nhiêu cm?', 13, 'cm', 'Cạnh thứ ba c < 5 + 9 = 14 cm, nên giá trị nguyên lớn nhất của c là 13 cm.'],
    ['Cho tam giác có hai cạnh dài 4 cm và 10 cm. Độ dài cạnh thứ ba là một số nguyên nhỏ nhất có thể bằng bao nhiêu cm?', 7, 'cm', 'Cạnh thứ ba c > 10 - 4 = 6 cm, nên giá trị nguyên nhỏ nhất của c là 7 cm.'],
    ['Cho tam giác có hai cạnh dài 3 cm và 8 cm. Có tất cả bao nhiêu giá trị nguyên cho độ dài cạnh thứ ba?', 5, 'giá trị', '8 - 3 < c < 8 + 3 <=> 5 < c < 11 => c ∈ {6; 7; 8; 9; 10}, có 5 giá trị nguyên.'],
    ['Cho tam giác ABC có góc A = 70°. Hai tia phân giác trong của góc B và góc C cắt nhau tại I. Số đo góc BIC bằng bao nhiêu độ?', 125, '°', 'Góc B + góc C = 110° => (B + C)/2 = 55° => góc BIC = 180° - 55° = 125°.'],
    ['Cho tam giác ABC có góc A = 80°. Hai tia phân giác trong của góc B và góc C cắt nhau tại I. Số đo góc BIC bằng bao nhiêu độ?', 130, '°', 'Góc BIC = 90° + A/2 = 90° + 40° = 130°.'],
    ['Cho tam giác ABC có góc A = 60°. Hai tia phân giác trong của góc B và góc C cắt nhau tại I. Số đo góc BIC bằng bao nhiêu độ?', 120, '°', 'Góc BIC = 90° + 60°/2 = 120°.'],
    ['Ba đội máy cày cày ba cánh đồng cùng diện tích. Đội 1 hoàn thành trong 4 ngày, đội 2 trong 6 ngày, đội 3 trong 8 ngày. Biết tổng số máy cả ba đội là 26 máy (cùng năng suất). Đội 1 có bao nhiêu máy?', 12, 'máy', '4x = 6y = 8z => x/6 = y/4 = z/3 = 26/13 = 2 => đội 1 có x = 12 máy.'],
    ['Ba lớp 7A, 7B, 7C trồng được tất cả 120 cây xanh, số cây tỉ lệ với 3 : 4 : 5. Lớp 7C trồng nhiều hơn lớp 7A bao nhiêu cây?', 20, 'cây', '1 phần = 120 : (3+4+5) = 10 cây. Lớp 7C hơn 7A là (5 - 3) × 10 = 20 cây.'],
    ['Ba cạnh của một tam giác tỉ lệ với 3 : 4 : 5 và chu vi tam giác là 48 cm. Độ dài cạnh lớn nhất của tam giác là bao nhiêu cm?', 20, 'cm', '1 phần = 48 : 12 = 4 cm => cạnh lớn nhất = 5 × 4 = 20 cm.'],
    ['Số tiền thưởng chia cho ba bạn An, Bình, Chi tỉ lệ với 2 : 3 : 4. Biết Chi nhận nhiều hơn An 60 nghìn đồng. Tổng số tiền thưởng cả ba bạn là bao nhiêu nghìn đồng?', 270, 'nghìn đồng', '1 phần = 60 : (4 - 2) = 30 nghìn. Tổng 9 phần = 9 × 30 = 270 nghìn đồng.'],
    ['Tìm số tự nhiên n biết 2^n + 2^(n + 2) = 40?', 3, '', '2^n · (1 + 4) = 40 => 5 · 2^n = 40 => 2^n = 8 => n = 3.'],
    ['Tìm số tự nhiên n biết 3^n + 3^(n + 1) = 108?', 3, '', '3^n · (1 + 3) = 108 => 4 · 3^n = 108 => 3^n = 27 => n = 3.'],
    ['Cho đa thức P(x) thỏa mãn P(x) = ax + b, biết P(1) = 5 và P(2) = 8. Giá trị của P(5) bằng bao nhiêu?', 17, '', 'a + b = 5 và 2a + b = 8 => a = 3, b = 2 => P(5) = 3·5 + 2 = 17.'],
    ['Tổng các hệ số của đa thức P(x) = (2x - 1)⁵ sau khi khai triển và thu gọn bằng bao nhiêu?', 1, '', 'Tổng các hệ số của đa thức P(x) luôn bằng P(1) = (2·1 - 1)⁵ = 1⁵ = 1.'],
    ['Tổng các hệ số của đa thức Q(x) = (3x - 1)⁴ sau khi khai triển bằng bao nhiêu?', 16, '', 'Tổng các hệ số bằng Q(1) = (3 - 1)⁴ = 2⁴ = 16.'],
    ['Cho x/2 = y/3 và x·y = 54 (với x, y > 0). Giá trị của x + y bằng bao nhiêu?', 15, '', 'Đặt x = 2k, y = 3k (k > 0) => 6k² = 54 => k² = 9 => k = 3 => x + y = 5k = 15.'],
    ['Cho x/3 = y/4 và x² + y² = 100 (với x, y > 0). Giá trị của x + y bằng bao nhiêu?', 14, '', 'Đặt x = 3k, y = 4k (k > 0) => 25k² = 100 => k = 2 => x + y = 7k = 14.']
  ]
  for (const [q, ans, unit, exp] of hardAlgebraGeoG7) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, unit, 1, -200)
  }

  // Top-off easy (+6), medium (+15), hard (+12) to guarantee exact 96 new + 4 seed = 100 per difficulty
  for (const k of [21, 22, 24, 26, 30, 35, 40]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Căn bậc hai số học của ${k * k} bằng bao nhiêu?`, k, `Vì ${k} > 0 và ${k}² = ${k * k} nên √${k * k} = ${k}.`)
    }
  }

  for (const [a, b] of [[3, -18], [4, 20], [5, -45], [6, 42], [7, -35], [8, -40], [9, 27], [10, -70], [11, -33], [12, 48], [13, -26], [14, -42], [15, 60], [16, -32]]) {
    if (col.count('medium') < TARGET_NEW) {
      const root = -b / a
      const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`
      col.addNumeric('medium', `Tìm nghiệm của đa thức bậc nhất H(x) = ${a}x ${bStr}?`, root, `Cho ${a}x ${bStr} = 0 => x = ${root}.`, '', 1, -100)
    }
  }

  for (const [small, big] of [[3, 9], [4, 11], [5, 13], [6, 14], [7, 16], [8, 17], [6, 15], [7, 18], [4, 12], [5, 14], [8, 19], [9, 20]]) {
    if (col.count('hard') < TARGET_NEW) {
      const perim = big + big + small
      col.addNumeric(
        'hard',
        `Một tam giác cân có độ dài hai cạnh là ${small} cm và ${big} cm. Tính chu vi tam giác cân đó?`,
        perim,
        `Vì ${small} + ${small} ≤ ${big} nên cạnh bên bắt buộc là ${big} cm => chu vi = ${big} + ${big} + ${small} = ${perim} cm.`,
        'cm'
      )
    }
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade7Questions()
