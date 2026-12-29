import { toanQuestions } from './seed'
import { GradeQuestionCollector, gcd, lcm } from './helpers'
import type { Question } from '../types'

function buildGrade6Questions(): readonly Question[] {
  const reserved = toanQuestions.filter(q => q.grade === 6).map(q => q.question)
  const col = new GradeQuestionCollector(6, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 6)

  // ============================================================================
  // EASY (Lũy thừa, số nguyên âm/dương, số nguyên tố, ƯCLN, đối xứng trục & tâm, số đối)
  // ============================================================================
  const staticEasyG6: [string, string, [string, string, string], string][] = [
    ['Số nguyên tố nhỏ nhất và cũng là số nguyên tố chẵn duy nhất là số nào?', '2', ['1', '3', '0'], 'Số 2 là số nguyên tố nhỏ nhất và là số nguyên tố chẵn duy nhất.'],
    ['Số 0 và số 1 được phân loại như thế nào đối với số nguyên tố và hợp số?', 'Không là số nguyên tố, cũng không là hợp số', ['Đều là số nguyên tố', 'Đều là hợp số', '0 là hợp số, 1 là số nguyên tố'], 'Theo định nghĩa, số nguyên tố và hợp số đều phải là số tự nhiên lớn hơn 1.'],
    ['Hình vuông có tất cả bao nhiêu trục đối xứng?', '4 trục đối xứng', ['2 trục đối xứng', '1 trục đối xứng', '8 trục đối xứng'], 'Hình vuông có 4 trục đối xứng (2 đường chéo và 2 đường nối trung điểm cặp cạnh đối).'],
    ['Hình chữ nhật (không phải hình vuông) có bao nhiêu trục đối xứng?', '2 trục đối xứng', ['4 trục đối xứng', '1 trục đối xứng', 'Không có trục đối xứng'], 'Hình chữ nhật có 2 trục đối xứng đi qua trung điểm các cặp cạnh đối diện.'],
    ['Hình tam giác đều có bao nhiêu trục đối xứng?', '3 trục đối xứng', ['1 trục đối xứng', '2 trục đối xứng', '6 trục đối xứng'], 'Tam giác đều có 3 trục đối xứng đi qua mỗi đỉnh và trung điểm cạnh đối diện.'],
    ['Hình lục giác đều có bao nhiêu trục đối xứng?', '6 trục đối xứng', ['3 trục đối xứng', '4 trục đối xứng', '12 trục đối xứng'], 'Hình lục giác đều có 6 trục đối xứng.'],
    ['Hình nào sau đây có tâm đối xứng nhưng KHÔNG có trục đối xứng (trong trường hợp tổng quát)?', 'Hình bình hành', ['Hình thang cân', 'Hình tam giác đều', 'Hình chữ nhật'], 'Hình bình hành tổng quát có tâm đối xứng là giao điểm hai đường chéo nhưng không có trục đối xứng.'],
    ['Tập hợp tất cả các số nguyên được kí hiệu là gì?', 'ℤ', ['ℕ', 'ℕ*', 'ℚ'], 'Tập hợp các số nguyên (âm, 0, dương) được kí hiệu là ℤ.'],
    ['Với mọi số tự nhiên a ≠ 0, quy ước giá trị của a⁰ bằng bao nhiêu?', '1', ['0', 'a', 'Không xác định'], 'Theo quy ước lũy thừa, với mọi a ≠ 0 thì a⁰ = 1.'],
    ['Số nào sau đây là số nguyên tố?', '37', ['39', '51', '57'], '39 = 3×13, 51 = 3×17, 57 = 3×19; chỉ có 37 là số nguyên tố.']
  ]
  for (const [q, ans, wr, exp] of staticEasyG6) {
    if (col.count('easy') < TARGET_NEW) col.addText('easy', q, ans, wr, exp)
  }

  // Lũy thừa cơ bản
  const powerCases: [number, number][] = [
    [2, 3], [2, 4], [2, 6], [2, 7], [3, 2], [3, 3], [3, 4], [4, 3], [5, 2], [5, 3], [6, 2], [7, 2], [8, 2], [9, 2], [10, 3], [11, 2], [12, 2], [13, 2]
  ]
  for (const [base, exp] of powerCases) {
    if (col.count('easy') < TARGET_NEW) {
      const val = base ** exp
      col.addNumeric('easy', `Tính giá trị của lũy thừa: ${base}^${exp} = ?`, val, `${base}^${exp} = ${val}.`)
    }
  }

  // Phép cộng & trừ số nguyên
  const intAddSub: [number, number, '+' | '-'][] = [
    [-15, 8, '+'], [-9, -14, '+'], [18, -25, '+'], [-32, 20, '+'], [-17, -13, '+'],
    [24, -19, '+'], [-40, 15, '+'], [-26, 26, '+'], [12, -30, '+'], [-45, 18, '+'],
    [10, 24, '-'], [-12, 8, '-'], [15, -9, '-'], [-20, -14, '-'], [-8, -25, '-'],
    [7, 19, '-'], [-30, 12, '-'], [22, -18, '-'], [-16, -16, '-'], [5, -27, '-']
  ]
  for (const [a, b, op] of intAddSub) {
    if (col.count('easy') < TARGET_NEW) {
      const res = op === '+' ? a + b : a - b
      const aStr = a < 0 ? `(${a})` : String(a)
      const bStr = b < 0 ? `(${b})` : String(b)
      col.addNumeric(
        'easy',
        `Tính kết quả phép tính số nguyên: ${aStr} ${op} ${bStr} = ?`,
        res,
        `Thực hiện quy tắc ${op === '+' ? 'cộng' : 'trừ'} số nguyên: kết quả bằng ${res}.`,
        '',
        1,
        -200
      )
    }
  }

  // Nhân & chia số nguyên
  const intMulDiv: [number, number, '×' | ':'][] = [
    [-6, 7, '×'], [-8, -5, '×'], [9, -4, '×'], [-12, -3, '×'], [-15, 4, '×'],
    [-7, -9, '×'], [11, -6, '×'], [-14, 5, '×'], [-9, -8, '×'], [13, -3, '×'],
    [-36, 4, ':'], [-48, -6, ':'], [54, -9, ':'], [-72, -8, ':'], [-60, 12, ':'],
    [84, -7, ':'], [-90, -15, ':'], [-63, 9, ':']
  ]
  for (const [a, b, op] of intMulDiv) {
    if (col.count('easy') < TARGET_NEW) {
      const res = op === '×' ? a * b : a / b
      const aStr = a < 0 ? `(${a})` : String(a)
      const bStr = b < 0 ? `(${b})` : String(b)
      col.addNumeric(
        'easy',
        `Tính: ${aStr} ${op} ${bStr} = ?`,
        res,
        `Hai số nguyên ${a * b > 0 ? 'cùng dấu kết quả dương' : 'khác dấu kết quả âm'}: bằng ${res}.`,
        '',
        1,
        -200
      )
    }
  }

  // ƯCLN của hai số tự nhiên
  const gcdPairs: [number, number][] = [
    [12, 18], [16, 24], [20, 30], [24, 36], [28, 42], [15, 25], [18, 27],
    [32, 48], [35, 49], [36, 60], [45, 75], [21, 35], [40, 56], [54, 72]
  ]
  for (const [a, b] of gcdPairs) {
    if (a === 18 && b === 24) continue // seed
    if (col.count('easy') < TARGET_NEW) {
      const g = gcd(a, b)
      col.addNumeric('easy', `Tìm ước chung lớn nhất ƯCLN(${a}, ${b})?`, g, `Phân tích thừa số nguyên tố ta tìm được ƯCLN(${a}, ${b}) = ${g}.`, '', 1, 1)
    }
  }

  // Số đối & nhân chia hai lũy thừa cùng cơ số
  for (const n of [-25, 18, -42, 37, -100, 64, -75, 53, -19, 88, -61]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Số đối của số nguyên ${n} là số nào?`, -n, `Số đối của ${n} là ${-n} vì tổng của chúng bằng 0.`, '', 1, -200)
    }
  }
  const expRules: [number, number, number, boolean][] = [
    [2, 3, 2, true], [3, 2, 2, true], [5, 1, 2, true], [2, 7, 3, false], [3, 6, 3, false], [4, 5, 3, false], [5, 6, 4, false], [6, 5, 3, false]
  ]
  for (const [base, m, n, isMul] of expRules) {
    if (col.count('easy') < TARGET_NEW) {
      const resExp = isMul ? m + n : m - n
      const val = base ** resExp
      col.addNumeric(
        'easy',
        `Tính giá trị của biểu thức lũy thừa: ${base}^${m} ${isMul ? '×' : ':'} ${base}^${n} = ?`,
        val,
        `${base}^${m} ${isMul ? '×' : ':'} ${base}^${n} = ${base}^${resExp} = ${val}.`
      )
    }
  }

  // ============================================================================
  // MEDIUM (BCNN, tìm x nguyên, thứ tự phép tính ℤ, giá trị phân số & tìm một số biết phân số, hình học đoạn thẳng & góc, xác suất thực nghiệm)
  // ============================================================================
  // BCNN của hai số
  const lcmPairs: [number, number][] = [
    [6, 8], [8, 12], [10, 15], [9, 12], [14, 21], [15, 20], [16, 24],
    [18, 24], [12, 15], [20, 25], [9, 15], [8, 10], [12, 20], [15, 18]
  ]
  for (const [a, b] of lcmPairs) {
    if (col.count('medium') < TARGET_NEW) {
      const l = lcm(a, b)
      col.addNumeric('medium', `Tìm bội chung nhỏ nhất BCNN(${a}, ${b})?`, l, `Phân tích ra thừa số nguyên tố ta có BCNN(${a}, ${b}) = ${l}.`, '', 2, 1)
    }
  }

  // Tìm số nguyên x trong ax + b = c
  const intEquations: [number, number, number][] = [
    [3, 7, -4], [2, -9, -3], [4, 5, -6], [5, -8, -2], [3, -11, 5],
    [6, 13, -3], [4, -7, -5], [5, 12, -4], [2, 15, -9], [7, -6, -2],
    [3, 14, -7], [4, -15, 6], [6, -5, -4], [5, 18, -6], [8, -9, -3],
    [3, -16, -2], [7, 11, -3], [9, -4, -2]
  ]
  for (const [a, b, xVal] of intEquations) {
    if (col.count('medium') < TARGET_NEW) {
      const rhs = a * xVal + b
      const opStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`
      col.addNumeric(
        'medium',
        `Tìm số nguyên x biết: ${a}x ${opStr} = ${rhs}`,
        xVal,
        `Chuyển vế: ${a}x = ${rhs - b}, suy ra x = ${rhs - b} : ${a} = ${xVal}.`,
        '',
        1,
        -100
      )
    }
  }

  // Biểu thức số nguyên có lũy thừa, ngoặc, quy tắc dấu ngoặc
  const intExprs: [string, number, string][] = [
    ['Tính giá trị biểu thức: (-3)² + 4 × (-5) = ?', -11, '(-3)² = 9; 4 × (-5) = -20; 9 + (-20) = -11.'],
    ['Tính giá trị biểu thức: (-2)³ - 3 × (-4) = ?', 4, '(-2)³ = -8; -8 - (-12) = -8 + 12 = 4.'],
    ['Tính giá trị biểu thức: 5 × (-2)² - 28 = ?', -8, '(-2)² = 4; 5 × 4 - 28 = 20 - 28 = -8.'],
    ['Tính giá trị biểu thức: (-4)² - (-3)² + (-10) = ?', -3, '16 - 9 - 10 = -3.'],
    ['Tính nhanh bằng quy tắc dấu ngoặc: (135 - 48) - (135 + 52) = ?', -100, '135 - 48 - 135 - 52 = -(48 + 52) = -100.'],
    ['Tính nhanh: (247 + 63) - (247 - 37) = ?', 100, '247 + 63 - 247 + 37 = 63 + 37 = 100.'],
    ['Tính nhanh: (-25) × 17 × 4 = ?', -1700, '((-25) × 4) × 17 = (-100) × 17 = -1 700.'],
    ['Tính nhanh: (-125) × (-9) × 8 = ?', 9000, '((-125) × 8) × (-9) = (-1 000) × (-9) = 9 000.'],
    ['Tính nhanh: (-37) × 64 + (-37) × 36 = ?', -3700, '(-37) × (64 + 36) = (-37) × 100 = -3 700.'],
    ['Tính nhanh: 45 × (-72) + 45 × (-28) = ?', -4500, '45 × (-72 - 28) = 45 × (-100) = -4 500.'],
    ['Tính giá trị biểu thức: 100 - [60 - (9 - 3)²] = ?', 76, '(9 - 3)² = 36; 60 - 36 = 24; 100 - 24 = 76.'],
    ['Tính giá trị biểu thức: 80 - [130 - (12 - 4)²] = ?', 14, '(12 - 4)² = 64; 130 - 64 = 66; 80 - 66 = 14.'],
    ['Tính tổng các số nguyên x thỏa mãn -4 ≤ x ≤ 5?', 5, 'Các cặp đối nhau từ -4 đến 4 triệt tiêu hết, chỉ còn lại 5.'],
    ['Tính tổng các số nguyên x thỏa mãn -6 ≤ x ≤ 4?', -11, 'Từ -4 đến 4 tổng bằng 0, còn lại (-6) + (-5) = -11.'],
    ['Có tất cả bao nhiêu số nguyên x thỏa mãn -5 ≤ x ≤ 6?', 12, 'Số các số nguyên = 6 - (-5) + 1 = 12 số.'],
    ['Có tất cả bao nhiêu số nguyên x thỏa mãn -8 < x < 7?', 14, 'x từ -7 đến 6 có: 6 - (-7) + 1 = 14 số.']
  ]
  for (const [q, ans, exp] of intExprs) {
    if (col.count('medium') < TARGET_NEW) col.addNumeric('medium', q, ans, exp, '', 1, -10000)
  }

  // Tìm một số biết giá trị phân số của nó (dạng chuẩn lớp 6)
  const reverseFracG6: [number, number, number, string][] = [
    [2, 5, 30, 'kg'], [3, 4, 45, 'm'], [5, 7, 35, 'lít'], [4, 9, 36, 'trang'], [3, 8, 27, 'học sinh'],
    [5, 6, 50, 'nghìn đồng'], [7, 10, 84, 'km'], [2, 9, 18, 'quả'], [4, 5, 64, 'cây'], [3, 7, 42, 'tấn'],
    [5, 8, 75, 'm'], [7, 12, 63, 'phút']
  ]
  for (const [p, q, partVal, unit] of reverseFracG6) {
    if (col.count('medium') < TARGET_NEW) {
      const whole = (partVal / p) * q
      col.addNumeric(
        'medium',
        `Tìm một số biết ${p}/${q} của nó bằng ${partVal} (${unit})?`,
        whole,
        `Số đó bằng ${partVal} : (${p}/${q}) = (${partVal} : ${p}) × ${q} = ${whole} (${unit}).`,
        unit
      )
    }
  }

  // Phép tính phân số âm – dương lớp 6
  const signedFracs: [number, number, number, number, '+' | '-' | '×'][] = [
    [-2, 3, 1, 6, '+'], [-3, 4, 5, 8, '+'], [2, 5, -7, 10, '+'], [-5, 6, 1, 4, '+'],
    [-1, 3, 1, 2, '-'], [-3, 5, -1, 10, '-'], [-3, 4, 8, 9, '×'], [-5, 6, -9, 10, '×'],
    [4, 7, -14, 12, '×'], [-7, 8, 16, 21, '×']
  ]
  for (const [a, b, c, d, op] of signedFracs) {
    if (col.count('medium') < TARGET_NEW) {
      const num = op === '+' ? a * d + c * b : op === '-' ? a * d - c * b : a * c
      const den = op === '×' ? b * d : b * d
      col.addFraction(
        'medium',
        `Tính và rút gọn phân số: (${a}/${b}) ${op} (${c}/${d}) = ?`,
        num,
        den,
        'Áp dụng quy tắc phép tính phân số có dấu và rút gọn đến tối giản.',
        true
      )
    }
  }

  // Đoạn thẳng, trung điểm & xác suất thực nghiệm lớp 6
  const geoProbMedG6: [string, number, string, string][] = [
    ['Cho điểm M nằm giữa hai điểm A và B. Biết AB = 18 cm và AM = 7 cm. Độ dài đoạn MB là bao nhiêu cm?', 11, 'cm', 'Vì M nằm giữa A và B nên MB = AB - AM = 18 - 7 = 11 cm.'],
    ['Trên tia Ox lấy hai điểm A và B sao cho OA = 4 cm, OB = 10 cm. Độ dài đoạn thẳng AB là bao nhiêu cm?', 6, 'cm', 'Vì OA < OB nên A nằm giữa O và B => AB = 10 - 4 = 6 cm.'],
    ['Cho đoạn thẳng AB = 16 cm, I là trung điểm của AB, K là trung điểm của AI. Độ dài đoạn AK là bao nhiêu cm?', 4, 'cm', 'AI = 16 : 2 = 8 cm; K là trung điểm AI nên AK = 8 : 2 = 4 cm.'],
    ['Cho I là trung điểm của đoạn thẳng MN. Biết IN = 9 cm. Độ dài đoạn thẳng MN là bao nhiêu cm?', 18, 'cm', 'MN = 2 × IN = 2 × 9 = 18 cm.'],
    ['Trên tia Ox lấy OA = 5 cm, OB = 10 cm. Khi đó điểm A là trung điểm của đoạn OB vì OA = AB bằng mấy cm?', 5, 'cm', 'AB = 10 - 5 = 5 cm = OA và A nằm giữa O, B.'],
    ['Gieo một con xúc xắc 50 lần thấy mặt 6 chấm xuất hiện 10 lần. Xác suất thực nghiệm xuất hiện mặt 6 chấm bằng bao nhiêu phần trăm?', 20, '%', '10 / 50 = 0,2 = 20%.'],
    ['Tung một đồng xu 40 lần thấy mặt Ngửa xuất hiện 18 lần. Hỏi mặt Sấp xuất hiện bao nhiêu lần?', 22, 'lần', '40 - 18 = 22 lần.'],
    ['Tung một đồng xu 60 lần thấy mặt Sấp xuất hiện 27 lần. Xác suất thực nghiệm của mặt Ngửa là bao nhiêu phần trăm?', 55, '%', 'Số lần Ngửa = 60 - 27 = 33 lần; 33 / 60 = 0,55 = 55%.'],
    ['Một hộp có các quả bóng xanh và đỏ. Lấy ngẫu nhiên 1 quả (rồi trả lại) lặp lại 80 lần, thấy 24 lần ra bóng đỏ. Xác suất thực nghiệm ra bóng đỏ là bao nhiêu %?', 30, '%', '24 / 80 = 0,3 = 30%.'],
    ['Làm tròn số 34,672 đến hàng phần mười (chữ số thập phân thứ nhất) rồi nhân với 10 ta được số nguyên nào?', 347, '', '34,672 làm tròn đến hàng phần mười được 34,7; nhân 10 được 347.'],
    ['Số tự nhiên x nhỏ nhất khác 0 chia hết cho cả 4, 6 và 10 là số nào?', 60, '', 'BCNN(4, 6, 10) = 60.'],
    ['Số ước tự nhiên (nguyên dương) của số 12 là bao nhiêu ước?', 6, 'ước', 'Các ước dương của 12 là 1, 2, 3, 4, 6, 12 — tất cả 6 ước.'],
    ['Số ước nguyên (cả âm và dương) của số 6 là bao nhiêu ước?', 8, 'ước', 'Gồm ±1, ±2, ±3, ±6 — tất cả 8 ước nguyên.'],
    ['Một quyển sách giá 80 nghìn đồng được giảm giá 1/5 giá bìa. Số tiền được giảm là bao nhiêu nghìn đồng?', 16, 'nghìn đồng', '80 × 1/5 = 16 nghìn đồng.'],
    ['Biết 3/5 số học sinh của lớp 6A là 24 bạn. Lớp 6A có tất cả bao nhiêu học sinh?', 40, 'học sinh', '24 : 3 × 5 = 40 học sinh.'],
    ['Một bể chứa đầy được 180 lít nước. Hiện bể đang có 5/9 dung tích bể. Cần đổ thêm bao nhiêu lít nước để đầy bể?', 80, 'lít', 'Phần còn trống là 4/9 bể: 180 × 4/9 = 80 lít.'],
    ['Tìm số tự nhiên n biết 2^n = 64?', 6, '', 'Vì 2⁶ = 64 nên n = 6.'],
    ['Tìm số tự nhiên n biết 3^n = 81?', 4, '', 'Vì 3⁴ = 81 nên n = 4.'],
    ['Tìm số tự nhiên n biết 5^(n - 1) = 125?', 4, '', '125 = 5³ => n - 1 = 3 => n = 4.'],
    ['Tìm số tự nhiên n biết (n - 2)² = 25 và n > 2?', 7, '', 'n - 2 = 5 => n = 7.'],
    ['Tìm số tự nhiên n biết 2^(n + 1) = 32?', 4, '', '32 = 2⁵ => n + 1 = 5 => n = 4.'],
    ['Tìm số tự nhiên n biết 4^n = 256?', 4, '', '4⁴ = 256 nên n = 4.'],
    ['Tìm số tự nhiên n biết 7^n = 343?', 3, '', '7³ = 343 nên n = 3.'],
    ['Số góc tạo bởi 4 tia chung gốc đôi một phân biệt là bao nhiêu góc?', 6, 'góc', '4 × 3 : 2 = 6 góc.'],
    ['Số góc tạo bởi 5 tia chung gốc đôi một phân biệt là bao nhiêu góc?', 10, 'góc', '5 × 4 : 2 = 10 góc.'],
    ['Một lớp có 45 học sinh, trong đó 2/5 số học sinh đạt loại Tốt. Số học sinh đạt loại Tốt là bao nhiêu em?', 18, 'em', '45 × 2/5 = 18 em.'],
    ['Quãng đường AB dài 120 km, ô tô đã đi được 3/4 quãng đường. Ô tô còn cách B bao nhiêu km?', 30, 'km', 'Còn lại 1/4 quãng đường: 120 × 1/4 = 30 km.'],
    ['Tìm số nguyên x biết: -3x + 10 = 25?', -5, '', '-3x = 15 => x = -5.']
  ]
  for (const [q, ans, unit, exp] of geoProbMedG6) {
    if (col.count('medium') < TARGET_NEW) col.addNumeric('medium', q, ans, exp, unit)
  }

  // ============================================================================
  // HARD (Ứng dụng ƯCLN/BCNN có dư, tổng dãy phân số quy luật, tính chia hết số nguyên, đếm đường thẳng/đoạn thẳng)
  // ============================================================================
  // Bài toán thực tế ƯCLN (chia nhiều nhất bao nhiêu phần quà / tổ)
  const gcdWordCases: [string, number, number, string][] = [
    ['Có {a} quyển vở và {b} chiếc bút muốn chia đều vào các phần quà như nhau. Có thể chia được nhiều nhất bao nhiêu phần quà?', 48, 36, 'phần quà'],
    ['Đội y tế có {a} bác sĩ và {b} điều dưỡng muốn chia đều vào các tổ công tác. Chia được nhiều nhất bao nhiêu tổ?', 24, 60, 'tổ'],
    ['Lớp có {a} nam và {b} nữ muốn chia đều vào các nhóm học tập sao cho số nam và số nữ ở mỗi nhóm như nhau. Chia được nhiều nhất mấy nhóm?', 18, 24, 'nhóm'],
    ['Một tấm bìa hình chữ nhật dài {a} cm, rộng {b} cm được cắt hết thành các hình vuông bằng nhau lớn nhất. Cạnh hình vuông lớn nhất là bao nhiêu cm?', 75, 45, 'cm'],
    ['Có {a} quả cam và {b} quả xoài chia đều vào các đĩa. Chia được nhiều nhất bao nhiêu đĩa?', 56, 42, 'đĩa'],
    ['Nhà trường có {a} bóng đèn trắng và {b} bóng đèn vàng lắp đều cho các phòng. Lắp được nhiều nhất bao nhiêu phòng như nhau?', 90, 60, 'phòng'],
    ['Có {a} viên bi đỏ và {b} viên bi xanh chia đều vào các túi. Chia được tối đa bao nhiêu túi?', 64, 48, 'túi'],
    ['Một căn phòng dài {a} dm, rộng {b} dm muốn lát kín bằng gạch vuông nguyên viên lớn nhất không cắt gạch. Cạnh viên gạch là bao nhiêu dm?', 54, 36, 'dm']
  ]
  for (const [tpl, a, b, unit] of gcdWordCases) {
    if (col.count('hard') < TARGET_NEW) {
      const g = gcd(a, b)
      const q = tpl.replace('{a}', String(a)).replace('{b}', String(b))
      col.addNumeric('hard', q, g, `Số cần tìm là ƯCLN(${a}, ${b}) = ${g} (${unit}).`, unit, 1, 1)
    }
  }

  // Bài toán thực tế BCNN & chia có cùng số dư
  const lcmWordCases: [string, number, string, string][] = [
    ['Hai bạn An và Bình cùng trực nhật hôm nay. An cứ 6 ngày trực một lần, Bình cứ 8 ngày trực một lần. Ít nhất sau bao nhiêu ngày hai bạn lại cùng trực nhật?', 24, 'ngày', 'BCNN(6, 8) = 24 ngày.'],
    ['Ba xe buýt cùng rời bến lúc 6 giờ sáng. Xe 1 cứ 10 phút quay lại bến, xe 2 cứ 12 phút, xe 3 cứ 15 phút. Ít nhất sau bao nhiêu phút cả ba xe lại cùng gặp nhau tại bến?', 60, 'phút', 'BCNN(10, 12, 15) = 60 phút.'],
    ['Số sách của thư viện khi xếp thành từng bó 10 quyển, 12 quyển hoặc 15 quyển đều vừa đủ. Biết số sách từ 150 đến 200 quyển. Tìm số sách đó?', 180, 'quyển', 'BCNN(10, 12, 15) = 60. Bội của 60 trong khoảng 150..200 là 180 quyển.'],
    ['Khối 6 có số học sinh từ 300 đến 400 em. Khi xếp hàng 12, hàng 15 hoặc hàng 18 đều vừa đủ. Khối 6 có bao nhiêu học sinh?', 360, 'em', 'BCNN(12, 15, 18) = 180. Bội của 180 trong khoảng 300..400 là 360 em.'],
    ['Một số tự nhiên nhỏ nhất lớn hơn 1 khi chia cho 4, cho 5, cho 6 đều dư 1 là số nào?', 61, '', 'BCNN(4, 5, 6) = 60, nên số nhỏ nhất lớn hơn 1 chia cho 4, 5, 6 đều dư 1 là 60 + 1 = 61.'],
    ['Tìm số tự nhiên nhỏ nhất khác 0 biết rằng khi chia số đó cho 6, cho 8, cho 9 đều dư 2 (và số đó lớn hơn 10)?', 74, '', 'BCNN(6, 8, 9) = 72 => số cần tìm là 72 + 2 = 74.'],
    ['Tìm số tự nhiên từ 100 đến 150 biết khi chia cho 8, 10, 12 đều thiếu 1 (tức cộng thêm 1 sẽ chia hết)?', 119, '', 'BCNN(8, 10, 12) = 120 => x + 1 = 120 => x = 119.'],
    ['Số học sinh một trường từ 400 đến 450 em, khi xếp hàng 8, hàng 9, hàng 12 đều thừa 3 em. Trường đó có bao nhiêu học sinh?', 435, 'em', 'BCNN(8, 9, 12) = 72. 72 × 6 = 432 => 432 + 3 = 435 em.']
  ]

  for (const [q, ans, unit, exp] of lcmWordCases) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, unit)
  }

  // Tổng phân số quy luật (Telescopic) 1/(1×2) + 1/(2×3) + ... + 1/(n(n+1)) = n/(n+1)
  for (const n of [6, 7, 8, 9, 10, 12, 15, 19, 20, 24, 49, 99]) {
    if (col.count('hard') < TARGET_NEW) {
      col.addFraction(
        'hard',
        `Tính tổng S = 1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(${n}×${n + 1})?`,
        n,
        n + 1,
        `Dùng công thức 1/(k(k+1)) = 1/k - 1/(k+1), khử liên tiếp còn S = 1 - 1/${n + 1} = ${n}/${n + 1}.`
      )
    }
  }

  // Tổng quy luật bước 2: 2/(1×3) + 2/(3×5) + ... + 2/((2n-1)(2n+1)) = 1 - 1/(2n+1) = 2n/(2n+1)
  for (const n of [4, 5, 6, 7, 8, 9, 10, 12, 15]) {
    if (col.count('hard') < TARGET_NEW) {
      const lastA = 2 * n - 1
      const lastB = 2 * n + 1
      col.addFraction(
        'hard',
        `Tính tổng A = 2/(1×3) + 2/(3×5) + 2/(5×7) + ... + 2/(${lastA}×${lastB})?`,
        2 * n,
        2 * n + 1,
        `Tách 2/((2k-1)(2k+1)) = 1/(2k-1) - 1/(2k+1), rút gọn còn 1 - 1/${lastB} = ${2 * n}/${lastB}.`
      )
    }
  }

  // Đếm đường thẳng qua n điểm phân biệt không có 3 điểm nào thẳng hàng: n(n-1)/2
  for (const n of [4, 5, 6, 7, 8, 9, 10, 12, 15, 20]) {
    if (col.count('hard') < TARGET_NEW) {
      const lines = (n * (n - 1)) / 2
      col.addNumeric(
        'hard',
        `Cho ${n} điểm phân biệt trong đó không có 3 điểm nào thẳng hàng. Vẽ các đường thẳng đi qua các cặp điểm thì được tất cả bao nhiêu đường thẳng?`,
        lines,
        `Áp dụng công thức n(n - 1) : 2 = ${n} × ${n - 1} : 2 = ${lines} đường thẳng.`,
        'đường thẳng'
      )
    }
  }

  // Chia hết trong tập số nguyên: tìm số giá trị nguyên của n để k / (n + a) là số nguyên
  const divisorCountCases: [number, number, number][] = [
    // [prime p, a, numDivisors = 4] or [composite c, a, numIntDivisors]
    [3, 1, 4], [5, 2, 4], [7, -1, 4], [11, 3, 4],
    [4, 1, 6], [6, 2, 8], [8, -3, 8], [9, 1, 6], [10, -2, 8], [12, 5, 12], [15, -1, 8], [16, 2, 10]
  ]
  for (const [k, a, totalDivs] of divisorCountCases) {
    if (col.count('hard') < TARGET_NEW) {
      const denomStr = a >= 0 ? `n + ${a}` : `n - ${Math.abs(a)}`
      col.addNumeric(
        'hard',
        `Có bao nhiêu số nguyên n để phân số ${k}/(${denomStr}) nhận giá trị là một số nguyên?`,
        totalDivs,
        `Để phân số nguyên thì (${denomStr}) phải là ước nguyên của ${k}. Số ${k} có ${totalDivs / 2} ước dương nên có ${totalDivs} ước nguyên (cả âm và dương), cho ${totalDivs} giá trị n.`,
        'giá trị'
      )
    }
  }

  // Dãy số nguyên đan dấu, chữ số tận cùng lũy thừa, tổng cấp số & hình học trung điểm kép lớp 6
  const extraHardG6: [string, number, string, string][] = [
    ['Tính tổng S = 2 - 4 + 6 - 8 + ... + 98 - 100?', -50, '', 'Có 25 cặp, mỗi cặp (2 - 4), (6 - 8)... bằng -2 => S = 25 × (-2) = -50.'],
    ['Tính tổng S = 1 - 3 + 5 - 7 + ... + 49 - 51?', -26, '', 'Từ 1 đến 51 (số lẻ) có 26 số chia làm 13 cặp, mỗi cặp bằng -2 => S = 13 × (-2) = -26.'],
    ['Tính tổng các số tự nhiên liên tiếp từ 1 đến 50: S = 1 + 2 + 3 + ... + 50?', 1275, '', 'S = 50 × 51 : 2 = 1 275.'],
    ['Tính tổng các số tự nhiên liên tiếp từ 1 đến 100: S = 1 + 2 + 3 + ... + 100?', 5050, '', 'S = 100 × 101 : 2 = 5 050.'],
    ['Tính tổng các số lẻ: S = 1 + 3 + 5 + ... + 39?', 400, '', 'Có (39 - 1):2 + 1 = 20 số hạng. Tổng = (1 + 39) × 20 : 2 = 400.'],
    ['Tính tổng các số lẻ: S = 1 + 3 + 5 + ... + 59?', 900, '', 'Có 30 số lẻ đầu tiên => S = 30² = 900.'],
    ['Tính giá trị của tổng lũy thừa: A = 1 + 2 + 2² + 2³ + 2⁴ + 2⁵?', 63, '', '2A - A = 2⁶ - 1 = 64 - 1 = 63.'],
    ['Tính giá trị của tổng lũy thừa: B = 1 + 2 + 2² + ... + 2⁷?', 255, '', 'B = 2⁸ - 1 = 256 - 1 = 255.'],
    ['Tính giá trị của tổng lũy thừa: C = 1 + 3 + 3² + 3³ + 3⁴?', 121, '', '2C = 3⁵ - 1 = 242 => C = 121.'],
    ['Chữ số tận cùng của lũy thừa 2025²⁰²⁶ là chữ số nào?', 5, '', 'Số có tận cùng là 5 nâng lên lũy thừa nguyên dương bất kì luôn tận cùng bằng 5.'],
    ['Chữ số tận cùng của lũy thừa 2026²⁰²⁷ là chữ số nào?', 6, '', 'Số có tận cùng là 6 nâng lên lũy thừa nguyên dương bất kì luôn tận cùng bằng 6.'],
    ['Chữ số tận cùng của hiệu 9⁹⁹ - 4⁴⁴ là chữ số nào?', 3, '', '9 mũ lẻ tận cùng là 9; 4 mũ chẵn tận cùng là 6 => hiệu tận cùng là 9 - 6 = 3.'],
    ['Cho đoạn thẳng AB = 24 cm và điểm C bất kì nằm giữa A và B. Gọi M, N lần lượt là trung điểm của AC và CB. Độ dài đoạn MN luôn bằng bao nhiêu cm?', 12, 'cm', 'MN = MC + CN = AC/2 + CB/2 = (AC + CB)/2 = AB/2 = 12 cm.'],
    ['Cho đoạn thẳng AB = 30 cm, điểm C nằm giữa A và B. Gọi I, K lần lượt là trung điểm của AC và CB. Độ dài đoạn IK là bao nhiêu cm?', 15, 'cm', 'IK = AC/2 + CB/2 = AB/2 = 30 : 2 = 15 cm (không phụ thuộc vị trí C).'],
    ['Cho đoạn thẳng MN = 40 cm, điểm P nằm giữa M và N. Khoảng cách giữa hai trung điểm của MP và PN bằng bao nhiêu cm?', 20, 'cm', 'Khoảng cách giữa hai trung điểm bằng nửa độ dài MN = 40 : 2 = 20 cm.'],
    ['Tìm số nguyên x biết (x + 3)² = 36 và x < 0?', -9, '', 'x + 3 = 6 (x = 3 > 0 loại) hoặc x + 3 = -6 => x = -9.'],
    ['Tìm số nguyên x âm biết (2x - 1)² = 49?', -3, '', '2x - 1 = 7 (x = 4) hoặc 2x - 1 = -7 => 2x = -6 => x = -3.'],
    ['Tìm giá trị nhỏ nhất của biểu thức A = (x - 5)² - 12 với x ∈ ℤ?', -12, '', 'Vì (x - 5)² ≥ 0 nên A ≥ -12, đạt được khi x = 5.'],
    ['Tìm giá trị lớn nhất của biểu thức B = 25 - (x + 4)² với x ∈ ℤ?', 25, '', 'Vì (x + 4)² ≥ 0 nên B ≤ 25, đạt được khi x = -4.'],
    ['Biết hai số tự nhiên a, b có ƯCLN(a, b) = 6 và BCNN(a, b) = 36. Tích a × b bằng bao nhiêu?', 216, '', 'Với hai số tự nhiên bất kì: a × b = ƯCLN(a, b) × BCNN(a, b) = 6 × 36 = 216.'],
    ['Hai số tự nhiên a, b có tích a × b = 180 và ƯCLN(a, b) = 6. Khi đó BCNN(a, b) bằng bao nhiêu?', 30, '', 'BCNN(a, b) = (a × b) : ƯCLN(a, b) = 180 : 6 = 30.'],
    ['Một học sinh đọc một cuốn sách trong 3 ngày: ngày 1 đọc 1/4 cuốn, ngày 2 đọc 2/3 số trang CÒN LẠI, ngày 3 đọc nốt 30 trang. Cuốn sách có bao nhiêu trang?', 120, 'trang', 'Sau ngày 1 còn 3/4 cuốn; ngày 2 đọc (2/3)×(3/4) = 1/2 cuốn; còn lại 1/4 cuốn ứng với 30 trang => 120 trang.'],
    ['Có tất cả bao nhiêu số nguyên tố nhỏ hơn 20?', 8, 'số', 'Các số nguyên tố nhỏ hơn 20 là: 2, 3, 5, 7, 11, 13, 17, 19 — có 8 số.'],
    ['Tổng của tất cả các số nguyên tố có một chữ số bằng bao nhiêu?', 17, '', 'Các số nguyên tố có một chữ số là 2, 3, 5, 7 => tổng = 2 + 3 + 5 + 7 = 17.'],
    ['Có tất cả bao nhiêu số nguyên tố nhỏ hơn 30?', 10, 'số', 'Gồm 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — có 10 số.'],
    ['Tìm số tự nhiên n sao cho 2n + 7 chia hết cho n + 1 (chọn giá trị n lớn nhất)?', 4, '', '2n + 7 = 2(n + 1) + 5, để chia hết cho n + 1 thì n + 1 là ước của 5 => n + 1 ≤ 5 => n lớn nhất = 4.'],
    ['Tìm số tự nhiên n lớn nhất sao cho 3n + 11 chia hết cho n + 2?', 3, '', '3n + 11 = 3(n + 2) + 5 => n + 2 là ước của 5 => n + 2 = 5 => n = 3.'],
    ['Tìm số tự nhiên n lớn nhất sao cho 2n + 9 chia hết cho n + 1?', 6, '', '2n + 9 = 2(n + 1) + 7 => n + 1 là ước của 7 => n + 1 = 7 => n = 6.'],
    ['Cho 25 điểm phân biệt trong đó không có 3 điểm nào thẳng hàng. Kẻ các đường thẳng qua các cặp điểm được tất cả bao nhiêu đường thẳng?', 300, 'đường thẳng', '25 × 24 : 2 = 300 đường thẳng.'],
    ['Cho 16 điểm phân biệt không có 3 điểm nào thẳng hàng. Số đường thẳng đi qua các cặp điểm là bao nhiêu?', 120, 'đường thẳng', '16 × 15 : 2 = 120 đường thẳng.'],
    ['Cho n tia chung gốc đôi một phân biệt tạo thành tất cả 28 góc. Giá trị của n bằng bao nhiêu?', 8, 'tia', 'n(n - 1) : 2 = 28 => n(n - 1) = 56 = 8 × 7 => n = 8.'],
    ['Cho n điểm phân biệt (không có 3 điểm thẳng hàng) kẻ được tất cả 45 đường thẳng. Giá trị của n bằng bao nhiêu?', 10, 'điểm', 'n(n - 1) : 2 = 45 => n(n - 1) = 90 = 10 × 9 => n = 10.'],
    ['Tính tổng các chữ số của số A = 10²⁰ + 8?', 9, '', '10²⁰ gồm chữ số 1 và 20 chữ số 0, cộng 8 được 100...08 => tổng các chữ số = 1 + 8 = 9.'],
    ['Số tự nhiên A = 10¹⁵ + 17 có chia hết cho 9 không? Nếu chia cho 9 thì số dư là bao nhiêu?', 0, '', 'Tổng các chữ số của A là 1 + 1 + 7 = 9 chia hết cho 9 nên số dư là 0.'],
    ['Khi chia số A = 10³⁰ + 5 cho 9 thì số dư bằng bao nhiêu?', 6, '', 'Tổng các chữ số của A là 1 + 5 = 6, nên A chia 9 dư 6.'],
    ['Tìm số nguyên x biết: (x - 1) + (x - 2) + (x - 3) + (x - 4) = 14?', 6, '', '4x - 10 = 14 => 4x = 24 => x = 6.'],
    ['Tìm số tự nhiên x biết: 1 + 2 + 3 + ... + x = 55?', 10, '', 'x(x + 1) : 2 = 55 => x(x + 1) = 110 = 10 × 11 => x = 10.'],
    ['Tìm số tự nhiên x biết: 1 + 2 + 3 + ... + x = 78?', 12, '', 'x(x + 1) : 2 = 78 => x(x + 1) = 156 = 12 × 13 => x = 12.'],
    ['Một vòi nước A chảy một mình đầy bể trong 4 giờ, vòi B chảy một mình đầy bể trong 6 giờ. Mở cả hai vòi cùng lúc chảy trong 1 giờ được mấy phần mười hai của bể? (Điền tử số khi mẫu số là 12)', 5, '', 'Trong 1 giờ hai vòi chảy được 1/4 + 1/6 = 5/12 bể (tử số là 5).']
  ]
  for (const [q, ans, unit, exp] of extraHardG6) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, unit, 1, -1000)
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade6Questions()
