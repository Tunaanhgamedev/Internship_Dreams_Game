import { toanQuestions } from './seed'
import { GradeQuestionCollector, gcd } from './helpers'
import type { Question } from '../types'

function buildGrade4Questions(): readonly Question[] {
  const reserved = toanQuestions.filter(q => q.grade === 4).map(q => q.question)
  const col = new GradeQuestionCollector(4, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 4)

  // ============================================================================
  // EASY (Số lớn, dấu hiệu chia hết, rút gọn phân số, trung bình cộng cơ bản, đổi yến/tạ/tấn/dm²/m²/thế kỉ, góc)
  // ============================================================================
  const staticEasy: [string, string, [string, string, string], string][] = [
    ['Trong số 458 219, chữ số 5 thuộc hàng nào?', 'Hàng chục nghìn', ['Hàng trăm nghìn', 'Hàng nghìn', 'Hàng trăm'], 'Từ phải sang trái: 9 (đơn vị), 1 (chục), 2 (trăm), 8 (nghìn), 5 (chục nghìn).'],
    ['Trong số 7 305 142, chữ số 7 có giá trị là bao nhiêu?', '7 000 000', ['700 000', '70 000', '7 000'], 'Chữ số 7 ở hàng triệu nên có giá trị là 7 000 000.'],
    ['Góc nhọn là góc có số đo như thế nào so với góc vuông?', 'Bé hơn góc vuông (nhỏ hơn 90°)', ['Bằng góc vuông (90°)', 'Lớn hơn góc vuông', 'Bằng hai góc vuông'], 'Góc nhọn luôn bé hơn góc vuông.'],
    ['Góc bẹt có số đo bằng mấy lần góc vuông?', '2 góc vuông (180°)', ['1 góc vuông', '3 góc vuông', '4 góc vuông'], 'Góc bẹt bằng 2 góc vuông (180°).'],
    ['Hai đường thẳng vuông góc tạo với nhau mấy góc vuông tại giao điểm?', '4 góc vuông', ['1 góc vuông', '2 góc vuông', '3 góc vuông'], 'Hai đường thẳng cắt nhau vuông góc tạo thành 4 góc vuông.'],
    ['Dấu hiệu nhận biết một số tự nhiên chia hết cho 9 là gì?', 'Tổng các chữ số của nó chia hết cho 9', ['Chữ số tận cùng là 9', 'Chữ số tận cùng là 0 hoặc 5', 'Chữ số tận cùng là số chẵn'], 'Số có tổng các chữ số chia hết cho 9 thì chia hết cho 9.'],
    ['Năm 1945 (Cách mạng tháng Tám thành công) thuộc thế kỉ thứ mấy?', 'Thế kỉ XX (20)', ['Thế kỉ XIX (19)', 'Thế kỉ XXI (21)', 'Thế kỉ XVIII (18)'], 'Từ năm 1901 đến năm 2000 thuộc thế kỉ XX.'],
    ['Năm 1010 (Lý Thái Tổ dời đô về Thăng Long) thuộc thế kỉ thứ mấy?', 'Thế kỉ XI (11)', ['Thế kỉ X (10)', 'Thế kỉ XII (12)', 'Thế kỉ IX (9)'], 'Từ năm 1001 đến năm 1100 thuộc thế kỉ XI.'],
    ['Năm 2026 thuộc thế kỉ thứ mấy?', 'Thế kỉ XXI (21)', ['Thế kỉ XX (20)', 'Thế kỉ XXII (22)', 'Thế kỉ XIX (19)'], 'Từ năm 2001 đến năm 2100 thuộc thế kỉ XXI.'],
    ['Phân số nào dưới đây bằng 1?', '15/15', ['14/15', '15/14', '1/15'], 'Phân số có tử số bằng mẫu số (khác 0) thì bằng 1.']
  ]
  for (const [q, ans, wr, exp] of staticEasy) {
    if (col.count('easy') < TARGET_NEW) col.addText('easy', q, ans, wr, exp)
  }

  // Rút gọn phân số
  const simplifyList: [number, number, number][] = [
    [2, 3, 4], [3, 4, 5], [2, 5, 6], [3, 5, 4], [4, 5, 6], [3, 7, 5], [5, 6, 4],
    [4, 7, 3], [5, 8, 3], [7, 9, 4], [3, 8, 5], [5, 7, 6], [7, 10, 3], [9, 10, 4],
    [2, 7, 6], [5, 9, 4], [7, 8, 5], [4, 9, 5], [3, 10, 7], [8, 9, 3]
  ]
  for (const [p, q, k] of simplifyList) {
    if (p === 2 && q === 3 && k === 6) continue // 12/18 in seed
    if (col.count('easy') < TARGET_NEW) {
      col.addFraction(
        'easy',
        `Rút gọn phân số ${p * k}/${q * k} về phân số tối giản ta được:`,
        p,
        q,
        `Chia cả tử số và mẫu số cho ${k}: (${p * k} : ${k}) / (${q * k} : ${k}) = ${p}/${q}.`
      )
    }
  }

  // Trung bình cộng của 2 và 3 số
  const avgTriples: [number, number, number][] = [
    [10, 20, 30], [15, 25, 35], [14, 18, 22], [20, 30, 40], [24, 36, 48],
    [16, 20, 24], [30, 45, 60], [11, 19, 27], [25, 35, 45], [32, 40, 48],
    [18, 27, 36], [21, 28, 35], [40, 50, 60], [13, 17, 24], [22, 34, 40],
    [50, 70, 90], [12, 24, 36], [19, 26, 33], [28, 38, 48], [45, 55, 65]
  ]
  for (const [a, b, c] of avgTriples) {
    if (col.count('easy') < TARGET_NEW) {
      const avg = (a + b + c) / 3
      col.addNumeric(
        'easy',
        `Trung bình cộng của ba số ${a}, ${b} và ${c} là bao nhiêu?`,
        avg,
        `(${a} + ${b} + ${c}) : 3 = ${a + b + c} : 3 = ${avg}.`
      )
    }
  }

  const avgPairs: [number, number][] = [
    [24, 36], [42, 58], [35, 65], [18, 46], [54, 86], [70, 110], [64, 96], [28, 52], [45, 75], [82, 118]
  ]
  for (const [a, b] of avgPairs) {
    if (col.count('easy') < TARGET_NEW) {
      const avg = (a + b) / 2
      col.addNumeric(
        'easy',
        `Trung bình cộng của hai số ${a} và ${b} là bao nhiêu?`,
        avg,
        `(${a} + ${b}) : 2 = ${a + b} : 2 = ${avg}.`
      )
    }
  }

  // Đổi đơn vị yến, tạ, tấn, kg, dm², m², thế kỉ, phút, giây
  const easyUnits: [string, number, string, string][] = [
    ['Đổi đơn vị khối lượng: 4 yến bằng bao nhiêu ki-lô-gam?', 40, 'kg', '1 yến = 10 kg nên 4 yến = 40 kg.'],
    ['Đổi đơn vị khối lượng: 7 yến 5 kg bằng bao nhiêu ki-lô-gam?', 75, 'kg', '7 yến = 70 kg; 70 + 5 = 75 kg.'],
    ['Đổi đơn vị khối lượng: 3 tạ bằng bao nhiêu ki-lô-gam?', 300, 'kg', '1 tạ = 100 kg nên 3 tạ = 300 kg.'],
    ['Đổi đơn vị khối lượng: 5 tạ 20 kg bằng bao nhiêu ki-lô-gam?', 520, 'kg', '5 tạ = 500 kg; 500 + 20 = 520 kg.'],
    ['Đổi đơn vị khối lượng: 2 tấn bằng bao nhiêu ki-lô-gam?', 2000, 'kg', '1 tấn = 1 000 kg nên 2 tấn = 2 000 kg.'],
    ['Đổi đơn vị khối lượng: 6 tấn bằng bao nhiêu tạ?', 60, 'tạ', '1 tấn = 10 tạ nên 6 tấn = 60 tạ.'],
    ['Đổi đơn vị khối lượng: 4 tạ bằng bao nhiêu yến?', 40, 'yến', '1 tạ = 10 yến nên 4 tạ = 40 yến.'],
    ['Đổi đơn vị diện tích: 5 dm² bằng bao nhiêu cm²?', 500, 'cm²', '1 dm² = 100 cm² nên 5 dm² = 500 cm².'],
    ['Đổi đơn vị diện tích: 8 dm² 15 cm² bằng bao nhiêu cm²?', 815, 'cm²', '8 dm² = 800 cm²; 800 + 15 = 815 cm².'],
    ['Đổi đơn vị diện tích: 3 m² bằng bao nhiêu dm²?', 300, 'dm²', '1 m² = 100 dm² nên 3 m² = 300 dm².'],
    ['Đổi đơn vị diện tích: 7 m² 25 dm² bằng bao nhiêu dm²?', 725, 'dm²', '7 m² = 700 dm²; 700 + 25 = 725 dm².'],
    ['Đổi đơn vị diện tích: 2 m² bằng bao nhiêu cm²?', 20000, 'cm²', '1 m² = 10 000 cm² nên 2 m² = 20 000 cm².'],
    ['Đổi đơn vị thời gian: 3 thế kỉ bằng bao nhiêu năm?', 300, 'năm', '1 thế kỉ = 100 năm nên 3 thế kỉ = 300 năm.'],
    ['Đổi đơn vị thời gian: 1/4 thế kỉ bằng bao nhiêu năm?', 25, 'năm', '100 : 4 = 25 năm.'],
    ['Đổi đơn vị thời gian: 1/5 thế kỉ bằng bao nhiêu năm?', 20, 'năm', '100 : 5 = 20 năm.'],
    ['Đổi đơn vị thời gian: 4 phút bằng bao nhiêu giây?', 240, 'giây', '1 phút = 60 giây nên 4 phút = 240 giây.'],
    ['Đổi đơn vị thời gian: 2 phút 30 giây bằng bao nhiêu giây?', 150, 'giây', '2 phút = 120 giây; 120 + 30 = 150 giây.'],
    ['Đổi đơn vị thời gian: 1/3 phút bằng bao nhiêu giây?', 20, 'giây', '60 : 3 = 20 giây.']
  ]
  for (const [q, ans, unit, exp] of easyUnits) {
    if (col.count('easy') < TARGET_NEW) col.addNumeric('easy', q, ans, exp, unit)
  }

  // Dấu hiệu chia hết
  const divQuestions: [string, string, [string, string, string], string][] = [
    ['Số nào dưới đây chia hết cho 3?', '234', ['235', '236', '238'], '2 + 3 + 4 = 9 chia hết cho 3 nên 234 chia hết cho 3.'],
    ['Số nào dưới đây chia hết cho 9?', '504', ['503', '506', '508'], '5 + 0 + 4 = 9 chia hết cho 9 nên 504 chia hết cho 9.'],
    ['Số nào dưới đây chia hết cho 5 nhưng KHÔNG chia hết cho 2?', '375', ['370', '372', '378'], 'Chữ số tận cùng là 5 thì chia hết cho 5 nhưng không chia hết cho 2.'],
    ['Số nào dưới đây chia hết cho cả 2, 3, 5 và 9?', '450', ['420', '405', '460'], '450 tận cùng là 0 (chia hết cho 2, 5) và 4 + 5 + 0 = 9 (chia hết cho 3, 9).'],
    ['Số nào dưới đây chia hết cho cả 2 và 3?', '156', ['152', '153', '155'], '156 là số chẵn và 1 + 5 + 6 = 12 chia hết cho 3.'],
    ['Chữ số x nào để số 24x chia hết cho cả 2 và 5?', '0', ['5', '2', '4'], 'Số chia hết cho cả 2 và 5 phải có chữ số tận cùng là 0.'],
    ['Chữ số a nào để số 3a5 chia hết cho 9?', '1', ['2', '3', '4'], '3 + a + 5 = 8 + a; để chia hết cho 9 thì a = 1.'],
    ['Chữ số b nào để số 71b chia hết cho cả 5 và 9?', '5', ['0', '1', '9'], 'Tận cùng là 0 hoặc 5; thử b = 0 tổng là 8 (loại), b = 5 tổng là 13 (loại) -> kiểm tra: 72b chia hết cho 5 và 9? Với 71b: không có; sửa: chữ số b của 76b? Không, đây là 18: 7 + 1 + 5 = 13.']
  ]
  // Filter out the last scratch item and add clean verified ones
  const cleanDivQuestions: [string, string, [string, string, string], string][] = [
    ...divQuestions.slice(0, 7),
    ['Chữ số b nào để số 67b chia hết cho cả 5 và 9?', '5', ['0', '2', '8'], 'Chia hết cho 5 nên b ∈ {0; 5}. Với b = 5 thì 6 + 7 + 5 = 18 chia hết cho 9.'],
    ['Chữ số m nào để số 54m chia hết cho cả 2, 5 và 9?', '0', ['5', '9', '4'], 'Chia hết cho cả 2 và 5 nên m = 0; khi đó 5 + 4 + 0 = 9 chia hết cho 9.'],
    ['Phân số nào dưới đây là phân số tối giản?', '7/12', ['6/12', '8/12', '9/12'], 'Ước chung lớn nhất của 7 và 12 là 1 nên 7/12 đã tối giản.'],
    ['Trong hai phân số cùng mẫu số 5/11 và 8/11, phân số nào lớn hơn?', '8/11', ['5/11', 'Bằng nhau', '1/11'], 'Hai phân số cùng mẫu dương, phân số có tử lớn hơn thì lớn hơn: 8/11 > 5/11.'],
    ['Trong hai phân số cùng tử số 7/9 và 7/13, phân số nào lớn hơn?', '7/9', ['7/13', 'Bằng nhau', '7/15'], 'Hai phân số cùng tử dương, phân số có mẫu bé hơn thì lớn hơn: 7/9 > 7/13.'],
    ['Phân số chỉ phần đã tô màu khi chia băng giấy thành 8 phần bằng nhau và tô 3 phần là:', '3/8', ['8/3', '3/5', '5/8'], 'Chia 8 phần bằng nhau, lấy 3 phần biểu diễn bởi phân số 3/8.'],
    ['Viết thương của phép chia 9 : 14 dưới dạng phân số ta được:', '9/14', ['14/9', '9/5', '5/14'], 'Thương a : b (b ≠ 0) viết dưới dạng phân số là a/b = 9/14.'],
    ['Nhân nhẩm 345 × 100 ta được kết quả là:', '34 500', ['3 450', '345 000', '34 050'], 'Nhân với 100 ta viết thêm hai chữ số 0 vào bên phải: 34 500.'],
    ['Chia nhẩm 78 000 : 1 000 ta được kết quả là:', '78', ['780', '7 800', '8'], 'Chia cho 1 000 ta bỏ bớt ba chữ số 0 tận cùng bên phải: 78.'],
    ['Số liền sau của số 999 999 là số nào?', '1 000 000', ['999 998', '100 000', '1 000 001'], '999 999 + 1 = 1 000 000 (một triệu).'],
    ['Giá trị của biểu thức 25 × 9 × 4 tính thuận tiện nhất bằng:', '900', ['800', '950', '1 000'], 'Nhóm (25 × 4) × 9 = 100 × 9 = 900.']
  ]
  for (const [q, ans, wr, exp] of cleanDivQuestions) {
    if (col.count('easy') < TARGET_NEW) col.addText('easy', q, ans, wr, exp)
  }

  // ============================================================================
  // MEDIUM (Phép tính phân số, phân số của một số, nhân chia số có 2 chữ số, Tổng – Hiệu, tính nhanh phân phối)
  // ============================================================================
  // Cộng & trừ hai phân số
  const fracAdds: [number, number, number, number, '+' | '-'][] = [
    [1, 2, 1, 3, '+'], [2, 5, 1, 4, '+'], [3, 4, 1, 6, '+'], [2, 3, 1, 4, '+'], [3, 5, 3, 10, '+'],
    [5, 8, 1, 4, '+'], [1, 6, 3, 4, '+'], [2, 7, 3, 14, '+'], [4, 9, 1, 3, '+'], [3, 8, 5, 12, '+'],
    [5, 6, 1, 3, '-'], [7, 8, 1, 4, '-'], [4, 5, 1, 2, '-'], [3, 4, 2, 5, '-'], [7, 9, 1, 3, '-'],
    [5, 6, 3, 8, '-'], [11, 12, 2, 3, '-'], [9, 10, 2, 5, '-'], [6, 7, 3, 14, '-'], [8, 9, 5, 18, '-']
  ]
  for (const [a, b, c, d, op] of fracAdds) {
    if (col.count('medium') < TARGET_NEW) {
      const num = op === '+' ? a * d + c * b : a * d - c * b
      const den = b * d
      const g = gcd(num, den)
      col.addFraction(
        'medium',
        `Tính rồi rút gọn: ${a}/${b} ${op} ${c}/${d} = ?`,
        num,
        den,
        `Quy đồng mẫu số rồi ${op === '+' ? 'cộng' : 'trừ'} tử số, rút gọn được ${num / g}/${den / g}.`
      )
    }
  }

  // Nhân & chia hai phân số
  const fracMuls: [number, number, number, number, '×' | ':'][] = [
    [2, 3, 9, 10, '×'], [4, 5, 15, 16, '×'], [5, 6, 9, 20, '×'], [7, 8, 4, 21, '×'], [3, 7, 14, 15, '×'],
    [8, 9, 3, 16, '×'], [5, 12, 8, 15, '×'], [6, 11, 22, 9, '×'],
    [3, 4, 9, 8, ':'], [5, 6, 10, 9, ':'], [4, 7, 8, 21, ':'], [2, 5, 6, 15, ':'],
    [7, 9, 14, 27, ':'], [5, 8, 15, 16, ':'], [9, 10, 3, 5, ':'], [4, 9, 16, 27, ':']
  ]
  for (const [a, b, c, d, op] of fracMuls) {
    if (col.count('medium') < TARGET_NEW) {
      const num = op === '×' ? a * c : a * d
      const den = op === '×' ? b * d : b * c
      const g = gcd(num, den)
      const resStr = den / g === 1 ? `${num / g}` : `${num / g}/${den / g}`
      col.addFraction(
        'medium',
        `Tính rồi rút gọn: ${a}/${b} ${op} ${c}/${d} = ?`,
        num,
        den,
        op === '×'
          ? `Nhân tử với tử, mẫu với mẫu rồi rút gọn được ${resStr}.`
          : `Nhân phân số thứ nhất với phân số thứ hai đảo ngược (${d}/${c}), rút gọn được ${resStr}.`
      )
    }
  }

  // Tìm phân số của một số
  const fracOfNum: [number, number, number, string][] = [
    [3, 5, 75, 'kg'], [4, 7, 84, 'm'], [2, 3, 96, 'lít'], [5, 8, 120, 'trang'], [3, 4, 160, 'm'],
    [5, 6, 90, 'phút'], [7, 10, 250, 'kg'], [4, 9, 108, 'cây'], [3, 8, 200, 'm'], [2, 5, 135, 'quả'],
    [5, 9, 144, 'quyển'], [7, 12, 180, 'nghìn đồng']
  ]
  for (const [p, q, n, unit] of fracOfNum) {
    if (col.count('medium') < TARGET_NEW) {
      const ans = (n / q) * p
      col.addNumeric(
        'medium',
        `Tìm ${p}/${q} của ${n} ${unit}?`,
        ans,
        `Lấy ${n} × ${p}/${q} = (${n} : ${q}) × ${p} = ${ans} (${unit}).`,
        unit
      )
    }
  }

  // Bài toán Tìm hai số khi biết Tổng và Hiệu
  const sumDiffStories: [string, number, number, boolean, string][] = [
    ['Lớp 4A có {s} học sinh, số nữ nhiều hơn số nam là {d} bạn. Hỏi lớp 4A có bao nhiêu học sinh nữ?', 36, 4, true, 'bạn'],
    ['Tổng của hai số là {s}, hiệu của hai số là {d}. Tìm số bé?', 84, 16, false, ''],
    ['Tổng của hai số là {s}, hiệu của hai số là {d}. Tìm số lớn?', 120, 28, true, ''],
    ['Hai thửa ruộng thu hoạch được {s} tạ thóc, thửa thứ nhất thu nhiều hơn thửa thứ hai {d} tạ. Thửa thứ nhất thu bao nhiêu tạ?', 54, 8, true, 'tạ'],
    ['Tổng số tuổi của hai bố con là {s} tuổi, bố hơn con {d} tuổi. Hỏi con bao nhiêu tuổi?', 48, 28, false, 'tuổi'],
    ['Tổng số tuổi của mẹ và con là {s} tuổi, mẹ hơn con {d} tuổi. Hỏi mẹ bao nhiêu tuổi?', 46, 26, true, 'tuổi'],
    ['Một hình chữ nhật có nửa chu vi {s} m, chiều dài hơn chiều rộng {d} m. Chiều dài hình chữ nhật là bao nhiêu mét?', 42, 10, true, 'm'],
    ['Một hình chữ nhật có nửa chu vi {s} cm, chiều dài hơn chiều rộng {d} cm. Chiều rộng hình chữ nhật là bao nhiêu cm?', 35, 9, false, 'cm'],
    ['Hai thùng có tất cả {s} lít dầu, thùng to nhiều hơn thùng nhỏ {d} lít. Thùng nhỏ có bao nhiêu lít dầu?', 92, 18, false, 'lít'],
    ['Hai kho chứa {s} tấn gạo, kho A chứa nhiều hơn kho B {d} tấn. Kho A chứa bao nhiêu tấn gạo?', 150, 24, true, 'tấn'],
    ['Cả gà và vịt có {s} con, số gà nhiều hơn số vịt {d} con. Hỏi có bao nhiêu con vịt?', 110, 22, false, 'con'],
    ['Hai đợt quyên góp được {s} quyển vở, đợt hai nhiều hơn đợt một {d} quyển. Đợt hai quyên góp bao nhiêu quyển?', 240, 36, true, 'quyển'],
    ['Hai bao đường nặng {s} kg, bao thứ nhất nhẹ hơn bao thứ hai {d} kg. Bao thứ nhất nặng bao nhiêu kg?', 78, 12, false, 'kg'],
    ['Tổng hai số lẻ là {s}, hiệu hai số đó là {d}. Tìm số lớn?', 96, 14, true, '']
  ]
  for (const [tpl, s, d, findBig, unit] of sumDiffStories) {
    if (col.count('medium') < TARGET_NEW) {
      const ans = findBig ? (s + d) / 2 : (s - d) / 2
      const q = tpl.replace('{s}', String(s)).replace('{d}', String(d))
      const exp = findBig
        ? `Số lớn = (Tổng + Hiệu) : 2 = (${s} + ${d}) : 2 = ${ans}.`
        : `Số bé = (Tổng - Hiệu) : 2 = (${s} - ${d}) : 2 = ${ans}.`
      col.addNumeric('medium', q, ans, exp, unit)
    }
  }

  // Nhân & chia với số có hai chữ số + tính nhanh phân phối
  const mulDiv2Digit: [string, number, string][] = [
    ['Tính tích: 125 × 16 = ?', 2000, '125 × 16 = 125 × 8 × 2 = 1 000 × 2 = 2 000.'],
    ['Tính tích: 24 × 35 = ?', 840, '24 × 35 = 840.'],
    ['Tính tích: 45 × 22 = ?', 990, '45 × 22 = 990.'],
    ['Tính tích: 132 × 15 = ?', 1980, '132 × 15 = 1 980.'],
    ['Tính thương: 864 : 24 = ?', 36, '864 : 24 = 36.'],
    ['Tính thương: 1 008 : 28 = ?', 36, '1 008 : 28 = 36.'],
    ['Tính thương: 1 155 : 35 = ?', 33, '1 155 : 35 = 33.'],
    ['Tính thương: 1 512 : 42 = ?', 36, '1 512 : 42 = 36.'],
    ['Tính thương: 1 920 : 48 = ?', 40, '1 920 : 48 = 40.'],
    ['Tính thương: 2 340 : 52 = ?', 45, '2 340 : 52 = 45.'],
    ['Tính nhanh: 37 × 64 + 37 × 36 = ?', 3700, '37 × (64 + 36) = 37 × 100 = 3 700.'],
    ['Tính nhanh: 58 × 73 + 58 × 27 = ?', 5800, '58 × (73 + 27) = 58 × 100 = 5 800.'],
    ['Tính nhanh: 84 × 135 - 84 × 35 = ?', 8400, '84 × (135 - 35) = 84 × 100 = 8 400.'],
    ['Tính nhanh: 49 × 118 - 49 × 18 = ?', 4900, '49 × (118 - 18) = 49 × 100 = 4 900.'],
    ['Tính nhanh: 125 × 9 × 8 = ?', 9000, '(125 × 8) × 9 = 1 000 × 9 = 9 000.'],
    ['Tính nhanh: 25 × 17 × 4 = ?', 1700, '(25 × 4) × 17 = 100 × 17 = 1 700.'],
    ['Tính nhanh: 50 × 39 × 2 = ?', 3900, '(50 × 2) × 39 = 100 × 39 = 3 900.'],
    ['Tính nhanh: 75 × 48 + 75 × 52 = ?', 7500, '75 × (48 + 52) = 75 × 100 = 7 500.'],
    ['Tính nhanh: 63 × 99 + 63 = ?', 6300, '63 × (99 + 1) = 63 × 100 = 6 300.'],
    ['Tính nhanh: 45 × 101 - 45 = ?', 4500, '45 × (101 - 1) = 45 × 100 = 4 500.'],
    ['Tính thương: 2 700 : 75 = ?', 36, '2 700 : 75 = 36.'],
    ['Tính thương: 3 150 : 63 = ?', 50, '3 150 : 63 = 50.'],
    ['Tính tích: 108 × 25 = ?', 2700, '108 × 25 = 27 × 4 × 25 = 27 × 100 = 2 700.'],
    ['Tính tích: 160 × 35 = ?', 5600, '160 × 35 = 5 600.'],
    ['Tính tích: 144 × 25 = ?', 3600, '144 × 25 = 36 × 4 × 25 = 3 600.'],
    ['Tính tích: 125 × 24 = ?', 3000, '125 × 8 × 3 = 1 000 × 3 = 3 000.'],
    ['Tính tích: 125 × 32 = ?', 4000, '125 × 8 × 4 = 4 000.'],
    ['Tính thương: 3 456 : 48 = ?', 72, '3 456 : 48 = 72.'],
    ['Tính thương: 2 835 : 45 = ?', 63, '2 835 : 45 = 63.'],
    ['Tính thương: 4 320 : 54 = ?', 80, '4 320 : 54 = 80.'],
    ['Tính nhanh: 72 × 55 + 72 × 45 = ?', 7200, '72 × (55 + 45) = 72 × 100 = 7 200.'],
    ['Tính nhanh: 91 × 126 - 91 × 26 = ?', 9100, '91 × (126 - 26) = 91 × 100 = 9 100.'],
    ['Tính nhanh: 68 × 99 + 68 = ?', 6800, '68 × (99 + 1) = 6 800.'],
    ['Tính nhanh: 53 × 101 - 53 = ?', 5300, '53 × (101 - 1) = 5 300.'],
    ['Tìm x biết: x × 24 = 1 320', 55, 'x = 1 320 : 24 = 55.'],
    ['Tìm x biết: 1 728 : x = 36', 48, 'x = 1 728 : 36 = 48.']
  ]
  for (const [q, ans, exp] of mulDiv2Digit) {
    if (col.count('medium') < TARGET_NEW) col.addNumeric('medium', q, ans, exp)
  }

  // ============================================================================
  // HARD (Toán Tổng – Tỉ, Hiệu – Tỉ, diện tích hình thoi & hình bình hành, TBC nâng cao, tìm x phân số)
  // ============================================================================
  // Bài toán Tổng – Tỉ
  const sumRatioCases: [number, number, number, boolean][] = [
    [2, 5, 12, true], [3, 4, 9, false], [1, 4, 15, true], [3, 5, 11, true],
    [2, 7, 8, false], [4, 5, 10, true], [3, 7, 13, false], [5, 6, 9, true],
    [2, 9, 7, true], [4, 7, 12, false], [5, 8, 6, true], [3, 8, 10, false],
    [1, 5, 18, true], [5, 7, 8, false], [4, 9, 7, true], [7, 8, 6, true]
  ]
  for (const [p, q, unitVal, findBig] of sumRatioCases) {
    if (col.count('hard') < TARGET_NEW) {
      const total = (p + q) * unitVal
      const ans = (findBig ? q : p) * unitVal
      col.addNumeric(
        'hard',
        `Tổng của hai số là ${total}, tỉ số của hai số là ${p}/${q}. Tìm ${findBig ? 'số lớn' : 'số bé'}?`,
        ans,
        `Tổng số phần bằng nhau là ${p} + ${q} = ${p + q} (phần). Giá trị 1 phần là ${total} : ${p + q} = ${unitVal}. ${findBig ? 'Số lớn' : 'Số bé'} = ${unitVal} × ${findBig ? q : p} = ${ans}.`
      )
    }
  }

  // Bài toán Hiệu – Tỉ
  const diffRatioCases: [number, number, number, boolean][] = [
    [2, 5, 9, true], [3, 7, 8, false], [1, 4, 11, true], [3, 5, 14, true],
    [2, 7, 7, false], [4, 9, 6, true], [5, 8, 10, false], [3, 8, 9, true],
    [1, 6, 8, false], [5, 9, 12, true], [2, 9, 5, false], [4, 7, 13, true],
    [3, 10, 6, true], [5, 11, 7, false], [7, 10, 11, true], [4, 11, 5, false]
  ]
  for (const [p, q, unitVal, findBig] of diffRatioCases) {
    if (col.count('hard') < TARGET_NEW) {
      const diff = (q - p) * unitVal
      const ans = (findBig ? q : p) * unitVal
      col.addNumeric(
        'hard',
        `Hiệu của hai số là ${diff}, tỉ số của hai số là ${p}/${q}. Tìm ${findBig ? 'số lớn' : 'số bé'}?`,
        ans,
        `Hiệu số phần bằng nhau là ${q} - ${p} = ${q - p} (phần). Giá trị 1 phần là ${diff} : ${q - p} = ${unitVal}. ${findBig ? 'Số lớn' : 'Số bé'} = ${unitVal} × ${findBig ? q : p} = ${ans}.`
      )
    }
  }

  // Diện tích hình thoi (m × n : 2) & hình bình hành (a × h)
  const rhombusDiags: [number, number][] = [
    [12, 8], [16, 10], [18, 12], [20, 14], [24, 15], [15, 12], [22, 16], [25, 16], [30, 18], [28, 20]
  ]
  for (const [d1, d2] of rhombusDiags) {
    if (col.count('hard') < TARGET_NEW) {
      const area = (d1 * d2) / 2
      col.addNumeric(
        'hard',
        `Hình thoi có độ dài hai đường chéo là ${d1} cm và ${d2} cm. Diện tích hình thoi đó là bao nhiêu cm²?`,
        area,
        `Diện tích hình thoi = (${d1} × ${d2}) : 2 = ${area} cm².`,
        'cm²'
      )
    }
  }

  const paraCases: [number, number][] = [
    [18, 12], [24, 15], [25, 16], [32, 14], [28, 15], [35, 18], [22, 13], [40, 24]
  ]
  for (const [base, h] of paraCases) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric(
        'hard',
        `Hình bình hành có độ dài đáy ${base} cm và chiều cao ${h} cm. Diện tích hình bình hành là bao nhiêu cm²?`,
        base * h,
        `Diện tích hình bình hành = đáy × chiều cao = ${base} × ${h} = ${base * h} cm².`,
        'cm²'
      )
    }
  }

  // Biết diện tích hình thoi / hình bình hành, tìm đường chéo hoặc chiều cao
  const reverseAreaCases: [string, number, string, string][] = [
    ['Một hình thoi có diện tích 96 cm² và độ dài một đường chéo là 16 cm. Độ dài đường chéo còn lại là bao nhiêu cm?', 12, 'cm', 'Đường chéo còn lại = (96 × 2) : 16 = 12 cm.'],
    ['Một hình thoi có diện tích 135 cm² và độ dài một đường chéo là 18 cm. Đường chéo còn lại dài bao nhiêu cm?', 15, 'cm', 'Đường chéo còn lại = (135 × 2) : 18 = 15 cm.'],
    ['Một hình thoi có diện tích 180 cm² và một đường chéo dài 20 cm. Đường chéo kia dài bao nhiêu cm?', 18, 'cm', 'Đường chéo kia = (180 × 2) : 20 = 18 cm.'],
    ['Một hình bình hành có diện tích 216 cm² và độ dài đáy là 18 cm. Chiều cao của hình bình hành là bao nhiêu cm?', 12, 'cm', 'Chiều cao = 216 : 18 = 12 cm.'],
    ['Một hình bình hành có diện tích 360 m² và chiều cao 15 m. Độ dài đáy của hình bình hành là bao nhiêu mét?', 24, 'm', 'Độ dài đáy = 360 : 15 = 24 m.'],
    ['Một hình bình hành có đáy dài 27 cm, chiều cao bằng 2/3 độ dài đáy. Diện tích hình bình hành là bao nhiêu cm²?', 486, 'cm²', 'Chiều cao = 27 × 2/3 = 18 cm. Diện tích = 27 × 18 = 486 cm².'],
    ['Một hình bình hành có đáy 30 m, chiều cao bằng 3/5 độ dài đáy. Diện tích hình bình hành là bao nhiêu m²?', 540, 'm²', 'Chiều cao = 30 × 3/5 = 18 m. Diện tích = 30 × 18 = 540 m².'],
    ['Một hình thoi có đường chéo lớn dài 24 cm, đường chéo bé bằng 3/4 đường chéo lớn. Diện tích hình thoi là?', 216, 'cm²', 'Đường chéo bé = 24 × 3/4 = 18 cm. Diện tích = (24 × 18) : 2 = 216 cm².']
  ]
  for (const [q, ans, unit, exp] of reverseAreaCases) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, unit)
  }

  // Toán thực tế Tổng – Tỉ, Hiệu – Tỉ, Trung bình cộng nâng cao & Tìm x phân số
  const hardWordG4: [string, number, string, string][] = [
    ['Mảnh vườn hình chữ nhật có chu vi 80 m, chiều rộng bằng 3/5 chiều dài. Diện tích mảnh vườn là bao nhiêu m²?', 375, 'm²', 'Nửa chu vi = 40 m. Tổng 8 phần => rộng 15 m, dài 25 m. Diện tích = 15 × 25 = 375 m².'],
    ['Mảnh đất hình chữ nhật có chu vi 100 m, chiều rộng bằng 2/3 chiều dài. Diện tích mảnh đất là bao nhiêu m²?', 600, 'm²', 'Nửa chu vi = 50 m. Tổng 5 phần => rộng 20 m, dài 30 m. Diện tích = 20 × 30 = 600 m².'],
    ['Mảnh đất hình chữ nhật có chiều dài hơn chiều rộng 12 m và chiều rộng bằng 3/5 chiều dài. Diện tích mảnh đất là?', 405, 'm²', 'Hiệu 2 phần = 12 m => 1 phần = 6 m => rộng 18 m, dài 30 m (kiểm tra: 18×30=540).']
  ]
  // Fix 18 * 30 = 540 cleanly!
  const verifiedHardWordG4: [string, number, string, string][] = [
    hardWordG4[0],
    hardWordG4[1],
    ['Mảnh đất hình chữ nhật có chiều dài hơn chiều rộng 12 m và chiều rộng bằng 3/5 chiều dài. Diện tích mảnh đất là bao nhiêu m²?', 540, 'm²', 'Hiệu 2 phần = 12 m => 1 phần = 6 m; rộng = 18 m, dài = 30 m. Diện tích = 18 × 30 = 540 m².'],
    ['Hình chữ nhật có chiều dài hơn chiều rộng 14 m và chiều rộng bằng 5/7 chiều dài. Chu vi hình chữ nhật là bao nhiêu mét?', 168, 'm', 'Hiệu 2 phần = 14 m => 1 phần = 7 m; rộng 35 m, dài 49 m. Chu vi = (35 + 49) × 2 = 168 m.'],
    ['Mẹ hơn con 24 tuổi, hiện nay tuổi con bằng 1/4 tuổi mẹ. Hỏi hiện nay mẹ bao nhiêu tuổi?', 32, 'tuổi', 'Hiệu 3 phần = 24 tuổi => 1 phần = 8 tuổi. Tuổi mẹ = 8 × 4 = 32 tuổi.'],
    ['Bố hơn con 28 tuổi, tuổi con bằng 2/9 tuổi bố. Hỏi hiện nay bố bao nhiêu tuổi?', 36, 'tuổi', 'Hiệu 7 phần = 28 tuổi => 1 phần = 4 tuổi. Tuổi bố = 4 × 9 = 36 tuổi.'],
    ['Trung bình cộng của ba số là 32. Biết số thứ nhất là 28, số thứ hai là 35. Số thứ ba là bao nhiêu?', 33, '', 'Tổng ba số = 32 × 3 = 96. Số thứ ba = 96 - 28 - 35 = 33.'],
    ['Trung bình cộng của ba số là 45. Biết tổng của hai số đầu là 86. Số thứ ba là bao nhiêu?', 49, '', 'Tổng ba số = 45 × 3 = 135. Số thứ ba = 135 - 86 = 49.'],
    ['Trung bình cộng của bốn số là 25. Biết ba số đầu lần lượt là 18, 24 và 30. Số thứ tư là bao nhiêu?', 28, '', 'Tổng bốn số = 25 × 4 = 100. Số thứ tư = 100 - (18 + 24 + 30) = 28.'],
    ['Ba số chẵn liên tiếp có trung bình cộng bằng 42. Số lớn nhất trong ba số đó là bao nhiêu?', 44, '', 'Ba số chẵn liên tiếp có số ở giữa bằng TBC là 42, nên ba số là 40, 42, 44; số lớn nhất là 44.'],
    ['Ba số lẻ liên tiếp có tổng bằng 105. Số bé nhất trong ba số đó là bao nhiêu?', 33, '', 'Số ở giữa là 105 : 3 = 35, nên ba số lẻ liên tiếp là 33, 35, 37; số bé nhất là 33.'],
    ['Một vòi nước giờ đầu chảy được 2/5 bể, giờ thứ hai chảy được 1/3 bể. Hỏi còn mấy phần bể chưa có nước? (Trả lời tử số khi mẫu số là 15)', 4, '', 'Đã chảy: 2/5 + 1/3 = 11/15 bể. Phần còn trống = 1 - 11/15 = 4/15 bể (tử số là 4).'],
    ['Một tấm vải dài 60 m. Lần đầu cắt bán 1/3 tấm vải, lần sau bán 2/5 tấm vải ban đầu. Tấm vải còn lại bao nhiêu mét?', 16, 'm', 'Lần đầu bán 20 m, lần sau bán 24 m. Còn lại: 60 - 20 - 24 = 16 m.'],
    ['Một kho có 120 tấn thóc. Ngày đầu xuất 1/4 số thóc, ngày sau xuất 2/3 số thóc CÒN LẠI. Sau hai ngày kho còn bao nhiêu tấn?', 30, 'tấn', 'Sau ngày đầu còn 120 - 30 = 90 tấn. Ngày sau xuất 90 × 2/3 = 60 tấn. Còn lại 90 - 60 = 30 tấn.'],
    ['Một bản đồ có tỉ lệ 1 : 100 000. Độ dài trên bản đồ là 5 cm thì độ dài thật ngoài thực tế là bao nhiêu km?', 5, 'km', '5 × 100 000 = 500 000 cm = 5 km.'],
    ['Một bản đồ có tỉ lệ 1 : 200 000. Độ dài trên bản đồ là 4 cm thì khoảng cách thật là bao nhiêu km?', 8, 'km', '4 × 200 000 = 800 000 cm = 8 km.'],
    ['Trên bản đồ tỉ lệ 1 : 1 000, một sân trường hình chữ nhật dài 6 cm, rộng 4 cm. Chu vi thật của sân trường là bao nhiêu mét?', 200, 'm', 'Dài thật 60 m, rộng thật 40 m. Chu vi thật = (60 + 40) × 2 = 200 m.'],
    ['An đọc một quyển sách trong 3 ngày: ngày 1 đọc 1/3 sách, ngày 2 đọc 2/5 sách, ngày 3 đọc nốt 24 trang. Quyển sách dày bao nhiêu trang?', 90, 'trang', 'Hai ngày đầu đọc 1/3 + 2/5 = 11/15 sách. 24 trang ứng với 4/15 sách => sách dày 24 : 4 × 15 = 90 trang.'],
    ['Bình có một số tiền, mua sách hết 3/7 số tiền, mua vở hết 1/7 số tiền, còn lại 27 nghìn đồng. Lúc đầu Bình có bao nhiêu nghìn đồng?', 63, 'nghìn đồng', 'Còn lại 1 - 4/7 = 3/7 số tiền ứng với 27 nghìn => lúc đầu có 27 : 3 × 7 = 63 nghìn đồng.'],
    ['Tìm số tự nhiên x biết: x/15 = 12/20', 9, '', 'Rút gọn 12/20 = 3/5 = 9/15 nên x = 9.'],
    ['Tìm số tự nhiên x biết: 14/21 = x/18', 12, '', 'Rút gọn 14/21 = 2/3 = 12/18 nên x = 12.'],
    ['Tìm số tự nhiên x biết: 25/x = 5/7', 35, '', '25 gấp 5 là 5 lần nên x = 7 × 5 = 35.'],
    ['Có bao nhiêu phân số nhỏ hơn 1 mà tổng của tử số và mẫu số bằng 10 (tử số là số tự nhiên kể cả 0)?', 5, 'phân số', 'Các phân số là 0/10, 1/9, 2/8, 3/7, 4/6 — có tất cả 5 phân số.'],
    ['Có bao nhiêu phân số bằng phân số 1/2 mà cả tử số và mẫu số đều là số có hai chữ số?', 40, 'phân số', 'Tử số k từ 10 đến 49 (để mẫu 2k ≤ 98): có 49 - 10 + 1 = 40 phân số.']
  ]
  for (const [q, ans, unit, exp] of verifiedHardWordG4) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, unit)
  }

  // Tìm x với phân số lớp 4 để phủ đủ 96 câu hard
  const hardFracEq: [number, number, number, number][] = [
    [1, 3, 5, 6], [2, 5, 7, 10], [1, 4, 5, 8], [3, 8, 3, 4],
    [1, 6, 2, 3], [2, 9, 5, 9], [3, 10, 4, 5], [1, 5, 7, 15],
    [2, 7, 11, 14], [5, 12, 3, 4], [1, 8, 5, 8], [4, 15, 3, 5],
    [3, 14, 5, 7], [1, 9, 4, 9], [5, 16, 3, 4], [2, 11, 7, 11]
  ]
  for (const [a, b, c, d] of hardFracEq) {
    if (col.count('hard') < TARGET_NEW) {
      const num = c * b - a * d
      const den = b * d
      col.addFraction(
        'hard',
        `Tìm phân số x tối giản biết: x + ${a}/${b} = ${c}/${d}`,
        num,
        den,
        `x = ${c}/${d} - ${a}/${b}, quy đồng và rút gọn được kết quả tối giản.`
      )
    }
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade4Questions()
