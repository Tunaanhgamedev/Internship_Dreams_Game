import { toanQuestions } from './seed'
import { GradeQuestionCollector } from './helpers'
import type { Question } from '../types'

function buildGrade8Questions(): readonly Question[] {
  const reserved = toanQuestions.filter(q => q.grade === 8).map(q => q.question)
  const col = new GradeQuestionCollector(8, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 8)

  // ============================================================================
  // EASY (Đơn thức/đa thức nhiều biến, 7 hằng đẳng thức, Pythagore, góc tứ giác, ĐKXĐ phân thức, hàm bậc nhất cơ bản)
  // ============================================================================
  const staticEasyG8: [string, string, [string, string, string], string][] = [
    ['Hằng đẳng thức hiệu hai bình phương a² - b² được viết thành tích nào?', '(a - b)(a + b)', ['(a - b)²', '(a + b)²', 'a² - 2ab + b²'], 'a² - b² = (a - b)(a + b).'],
    ['Khai triển hằng đẳng thức (a - b)² ta được biểu thức nào?', 'a² - 2ab + b²', ['a² + 2ab + b²', 'a² - b²', 'a² - ab + b²'], '(a - b)² = a² - 2ab + b².'],
    ['Hằng đẳng thức tổng hai lập phương a³ + b³ bằng tích nào?', '(a + b)(a² - ab + b²)', ['(a + b)(a² + ab + b²)', '(a - b)(a² + ab + b²)', '(a + b)³'], 'a³ + b³ = (a + b)(a² - ab + b²).'],
    ['Hằng đẳng thức hiệu hai lập phương a³ - b³ bằng tích nào?', '(a - b)(a² + ab + b²)', ['(a - b)(a² - ab + b²)', '(a + b)(a² - ab + b²)', '(a - b)³'], 'a³ - b³ = (a - b)(a² + ab + b²).'],
    ['Tổng số đo bốn góc của một tứ giác lồi luôn bằng bao nhiêu độ?', '360°', ['180°', '270°', '540°'], 'Tổng các góc trong của một tứ giác luôn bằng 360°.'],
    ['Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường là hình gì?', 'Hình bình hành', ['Hình thang thường', 'Hình thang vuông', 'Tứ giác bất kì'], 'Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường là hình bình hành.'],
    ['Hình bình hành có hai đường chéo vuông góc với nhau là hình gì?', 'Hình thoi', ['Hình chữ nhật', 'Hình thang cân', 'Hình thang vuông'], 'Hình bình hành có hai đường chéo vuông góc là hình thoi.'],
    ['Hình chữ nhật có hai đường chéo vuông góc với nhau là hình gì?', 'Hình vuông', ['Hình thang cân', 'Hình bình hành thường', 'Hình thang vuông'], 'Hình chữ nhật có hai đường chéo vuông góc vừa là hình chữ nhật vừa là hình thoi nên là hình vuông.'],
    ['Phân thức 5 / (x - 4) xác định khi và chỉ khi nào?', 'x ≠ 4', ['x = 4', 'x > 4', 'x ≠ -4'], 'Phân thức xác định khi mẫu thức khác 0: x - 4 ≠ 0 <=> x ≠ 4.'],
    ['Phân thức (x + 1) / (x² - 9) xác định khi và chỉ khi nào?', 'x ≠ 3 và x ≠ -3', ['x ≠ 3', 'x ≠ 9', 'x ≠ -1'], 'x² - 9 ≠ 0 <=> (x - 3)(x + 3) ≠ 0 <=> x ≠ ±3.'],
    ['Đồ thị của hàm số bậc nhất y = ax + b (a ≠ 0) là hình gì trên mặt phẳng tọa độ?', 'Một đường thẳng', ['Một đường tròn', 'Một đường cong Parabol', 'Một đoạn thẳng hữu hạn'], 'Đồ thị hàm số bậc nhất y = ax + b (a ≠ 0) luôn là một đường thẳng.'],
    ['Hệ số góc của đường thẳng y = -3x + 5 bằng bao nhiêu?', '-3', ['5', '3', '-5'], 'Trong y = ax + b (a ≠ 0), hệ số a = -3 là hệ số góc của đường thẳng.']
  ]
  for (const [q, ans, wr, exp] of staticEasyG8) {
    if (col.count('easy') < TARGET_NEW) col.addText('easy', q, ans, wr, exp)
  }

  // Bậc của đơn thức nhiều biến
  const monoDeg: [string, number, string][] = [
    ['Bậc của đơn thức 5x³y² là bao nhiêu?', 5, 'Tổng số mũ các biến: 3 + 2 = 5.'],
    ['Bậc của đơn thức -7x⁴y³z là bao nhiêu?', 8, 'Tổng số mũ các biến: 4 + 3 + 1 = 8.'],
    ['Bậc của đơn thức 3xy⁵z² là bao nhiêu?', 8, 'Tổng số mũ: 1 + 5 + 2 = 8.'],
    ['Bậc của đơn thức -2x²y²z³ là bao nhiêu?', 7, 'Tổng số mũ: 2 + 2 + 3 = 7.'],
    ['Bậc của đơn thức 9x⁶y là bao nhiêu?', 7, 'Tổng số mũ: 6 + 1 = 7.'],
    ['Giá trị của đơn thức 2x²y tại x = -3 và y = 4 bằng bao nhiêu?', 72, '2 × (-3)² × 4 = 2 × 9 × 4 = 72.'],
    ['Giá trị của đa thức x² - 2xy + y² tại x = 15 và y = 5 bằng bao nhiêu?', 100, 'x² - 2xy + y² = (x - y)² = (15 - 5)² = 100.'],
    ['Giá trị của biểu thức x² + 2xy + y² tại x = 13 và y = 7 bằng bao nhiêu?', 400, '(x + y)² = (13 + 7)² = 20² = 400.'],
    ['Giá trị của biểu thức x³ + 3x² + 3x + 1 tại x = 9 bằng bao nhiêu?', 1000, '(x + 1)³ = (9 + 1)³ = 10³ = 1 000.'],
    ['Giá trị của biểu thức x³ - 3x² + 3x - 1 tại x = 11 bằng bao nhiêu?', 1000, '(x - 1)³ = (11 - 1)³ = 10³ = 1 000.']
  ]
  for (const [q, ans, exp] of monoDeg) {
    if (col.count('easy') < TARGET_NEW) col.addNumeric('easy', q, ans, exp)
  }

  // Tính nhanh bằng hằng đẳng thức a² - b² và (a ± b)²
  const fastIdentities: [number, number][] = [
    [53, 47], [64, 36], [75, 25], [82, 18], [68, 32], [55, 45], [73, 27], [88, 12], [91, 9], [105, 95], [62, 38], [77, 23]
  ]
  for (const [a, b] of fastIdentities) {
    if (col.count('easy') < TARGET_NEW) {
      const val = a * a - b * b
      col.addNumeric(
        'easy',
        `Tính nhanh bằng hằng đẳng thức: ${a}² - ${b}² = ?`,
        val,
        `${a}² - ${b}² = (${a} - ${b})(${a} + ${b}) = ${a - b} × ${a + b} = ${val}.`
      )
    }
  }

  for (const k of [4, 5, 6, 7, 8, 9, 10, 11, 12]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Trong khai triển (x + ${k})² = x² + mx + ${k * k}, hệ số m bằng bao nhiêu?`,
        2 * k,
        `Theo hằng đẳng thức (x + a)² = x² + 2ax + a², ta có m = 2 × ${k} = ${2 * k}.`
      )
    }
  }

  // Định lí Pythagore (tìm cạnh huyền & tìm cạnh góc vuông)
  const pythTriples: [number, number, number][] = [
    [3, 4, 5], [9, 12, 15], [12, 16, 20], [15, 20, 25], [8, 15, 17],
    [7, 24, 25], [10, 24, 26], [16, 30, 34], [18, 24, 30], [20, 21, 29]
  ]
  for (const [a, b, c] of pythTriples) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Tam giác vuông có hai cạnh góc vuông dài ${a} cm và ${b} cm. Độ dài cạnh huyền là bao nhiêu cm?`,
        c,
        `Áp dụng định lí Pythagore: c = √(${a}² + ${b}²) = √(${a * a} + ${b * b}) = ${c} cm.`,
        'cm'
      )
    }
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Tam giác vuông có cạnh huyền ${c} cm và một cạnh góc vuông ${a} cm. Cạnh góc vuông còn lại dài bao nhiêu cm?`,
        b,
        `Cạnh góc vuông còn lại = √(${c}² - ${a}²) = √(${c * c} - ${a * a}) = ${b} cm.`,
        'cm'
      )
    }
  }

  // Tổng các góc của tứ giác & đường trung bình cơ bản
  const quadAngles: [number, number, number][] = [
    [70, 85, 110], [60, 95, 120], [80, 90, 105], [75, 100, 115], [65, 85, 130],
    [90, 90, 72], [55, 115, 100], [82, 98, 88], [68, 112, 95], [74, 86, 110]
  ]
  for (const [a, b, c] of quadAngles) {
    if (col.count('easy') < TARGET_NEW) {
      const d = 360 - a - b - c
      col.addNumeric(
        'easy',
        `Tứ giác ABCD có góc A = ${a}°, góc B = ${b}°, góc C = ${c}°. Số đo góc D bằng bao nhiêu độ?`,
        d,
        `Tổng 4 góc tứ giác là 360° => góc D = 360° - (${a}° + ${b}° + ${c}°) = ${d}°.`,
        '°',
        5,
        1
      )
    }
  }

  for (const bc of [10, 14, 18, 22, 26, 30, 34, 38, 42, 46, 50, 54]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Cho ΔABC có M, N lần lượt là trung điểm của AB và AC. Biết BC = ${bc} cm, độ dài đường trung bình MN là bao nhiêu cm?`,
        bc / 2,
        `Đường trung bình của tam giác bằng nửa cạnh thứ ba: MN = ${bc} : 2 = ${bc / 2} cm.`,
        'cm'
      )
    }
  }

  // ============================================================================
  // MEDIUM (Phương trình bậc nhất, hàm số bậc nhất, Thalès, phân giác tam giác, tam giác đồng dạng, thể tích hình chóp đều)
  // ============================================================================
  // Giải phương trình bậc nhất ax + b = cx + d
  const linEqG8: [number, number, number, number][] = [
    [5, -3, 2, 7], [4, 7, 1, -2], [6, -5, 2, 3], [7, -8, 3, 4], [5, 12, 2, -3],
    [8, -9, 3, 6], [6, 11, 2, -5], [9, -14, 4, 1], [7, 10, 2, -15], [5, -18, 1, 6],
    [4, -11, -2, 7], [3, 14, -1, -6], [6, -7, -3, 20], [5, 8, -3, -16], [7, -5, 2, 20]
  ]
  for (const [a, b, c, xVal] of linEqG8) {
    if (col.count('medium') < TARGET_NEW) {
      const d = (a - c) * xVal + b
      const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`
      const cStr = c === 1 ? 'x' : c === -1 ? '-x' : `${c}x`
      const dStr = d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`
      col.addNumeric(
        'medium',
        `Tìm nghiệm của phương trình bậc nhất: ${a}x ${bStr} = ${cStr} ${dStr}`,
        xVal,
        `Chuyển vế: (${a} - (${c}))x = ${d} - (${b}) => ${a - c}x = ${(a - c) * xVal} => x = ${xVal}.`,
        '',
        1,
        -100
      )
    }
  }

  // Hàm số bậc nhất y = ax + b (tính f(x), giao trục hoành, điều kiện song song, đi qua điểm)
  const funcMedG8: [string, number, string][] = [
    ['Cho hàm số y = f(x) = 3x - 5. Giá trị của f(4) bằng bao nhiêu?', 7, 'f(4) = 3 × 4 - 5 = 7.'],
    ['Cho hàm số y = f(x) = -2x + 9. Giá trị của f(3) bằng bao nhiêu?', 3, 'f(3) = -2 × 3 + 9 = 3.'],
    ['Cho hàm số y = f(x) = 4x - 7. Giá trị của f(-2) bằng bao nhiêu?', -15, 'f(-2) = 4 × (-2) - 7 = -15.'],
    ['Đường thẳng y = 2x - 6 cắt trục hoành Ox tại điểm có hoành độ bằng bao nhiêu?', 3, 'Cho y = 0 => 2x - 6 = 0 => x = 3.'],
    ['Đường thẳng y = -3x + 12 cắt trục hoành Ox tại điểm có hoành độ bằng bao nhiêu?', 4, 'Cho y = 0 => -3x + 12 = 0 => x = 4.'],
    ['Đường thẳng y = 4x + 20 cắt trục hoành Ox tại điểm có hoành độ bằng bao nhiêu?', -5, 'Cho y = 0 => 4x + 20 = 0 => x = -5.'],
    ['Tìm m để đường thẳng y = (m - 2)x + 5 song song với đường thẳng y = 3x - 1?', 5, 'Hai đường thẳng song song khi m - 2 = 3 (và 5 ≠ -1) => m = 5.'],
    ['Tìm m để đường thẳng y = (2m + 1)x - 4 song song với đường thẳng y = -5x + 2?', -3, '2m + 1 = -5 => 2m = -6 => m = -3.'],
    ['Tìm m để đường thẳng y = (3 - m)x + 7 song song với đường thẳng y = 2x - 3?', 1, '3 - m = 2 => m = 1.'],
    ['Tìm b để đồ thị hàm số y = 2x + b đi qua điểm A(3; 10)?', 4, 'Thay x = 3, y = 10: 10 = 2·3 + b => b = 4.'],
    ['Tìm b để đồ thị hàm số y = -3x + b đi qua điểm M(2; -1)?', 5, 'Thay x = 2, y = -1: -1 = -6 + b => b = 5.'],
    ['Tìm a để đồ thị hàm số y = ax + 3 đi qua điểm B(4; 11)?', 2, '11 = 4a + 3 => 4a = 8 => a = 2.'],
    ['Tìm a để đồ thị hàm số y = ax - 5 đi qua điểm C(-2; 3)?', -4, '3 = -2a - 5 => -2a = 8 => a = -4.'],
    ['Tọa độ giao điểm của hai đường thẳng y = 2x + 1 và y = x + 5 có hoành độ x bằng bao nhiêu?', 4, 'Phương trình hoành độ giao điểm: 2x + 1 = x + 5 => x = 4.'],
    ['Tọa độ giao điểm của hai đường thẳng y = 3x - 2 và y = x + 6 có tung độ y bằng bao nhiêu?', 10, '3x - 2 = x + 6 => x = 4 => tung độ y = 4 + 6 = 10.']
  ]
  for (const [q, ans, exp] of funcMedG8) {
    if (col.count('medium') < TARGET_NEW) col.addNumeric('medium', q, ans, exp, '', 1, -100)
  }

  // Định lí Thalès: AD/DB = AE/EC
  const thalesCases: [number, number, number][] = [
    [3, 6, 4], [4, 8, 5], [6, 9, 8], [5, 10, 7], [6, 4, 9],
    [8, 12, 10], [9, 6, 12], [4, 12, 3], [10, 15, 6], [6, 15, 4]
  ]
  for (const [ad, db, ae] of thalesCases) {
    if (col.count('medium') < TARGET_NEW) {
      const ec = (db * ae) / ad
      col.addNumeric(
        'medium',
        `Cho ΔABC có DE // BC (D ∈ AB, E ∈ AC). Biết AD = ${ad} cm, DB = ${db} cm và AE = ${ae} cm. Độ dài đoạn EC là bao nhiêu cm?`,
        ec,
        `Theo định lí Thalès: AD/DB = AE/EC => ${ad}/${db} = ${ae}/EC => EC = (${db} × ${ae}) : ${ad} = ${ec} cm.`,
        'cm'
      )
    }
  }

  // Tính chất đường phân giác trong tam giác: DB/DC = AB/AC
  const bisectorCases: [number, number, number][] = [
    [6, 9, 4], [8, 12, 6], [5, 10, 3], [9, 15, 6], [6, 8, 9],
    [10, 15, 8], [12, 16, 9], [7, 14, 5], [8, 10, 12], [9, 12, 6]
  ]
  for (const [ab, ac, db] of bisectorCases) {
    if (col.count('medium') < TARGET_NEW) {
      const dc = (ac * db) / ab
      col.addNumeric(
        'medium',
        `Cho ΔABC có đường phân giác AD (D ∈ BC). Biết AB = ${ab} cm, AC = ${ac} cm và DB = ${db} cm. Độ dài đoạn DC là bao nhiêu cm?`,
        dc,
        `Theo tính chất đường phân giác: DB/DC = AB/AC => DC = (${ac} × ${db}) : ${ab} = ${dc} cm.`,
        'cm'
      )
    }
  }

  // Tam giác đồng dạng (tỉ số diện tích = k²) & thể tích hình chóp tứ giác đều (V = 1/3 S_đáy · h)
  const simAreaCases: [number, number, number][] = [
    [1, 2, 15], [1, 3, 10], [2, 3, 20], [3, 2, 36], [2, 5, 12],
    [3, 4, 27], [1, 4, 8], [3, 5, 45], [4, 3, 64], [2, 1, 48]
  ]
  for (const [p, q, s1] of simAreaCases) {
    if (col.count('medium') < TARGET_NEW) {
      const s2 = (s1 * q * q) / (p * p)
      col.addNumeric(
        'medium',
        `Cho ΔABC ∽ ΔDEF theo tỉ số đồng dạng k = ${p}/${q}. Biết diện tích ΔABC là ${s1} cm², diện tích ΔDEF là bao nhiêu cm²?`,
        s2,
        `Tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng: S_ABC / S_DEF = (${p}/${q})² => S_DEF = ${s1} × ${q * q} / ${p * p} = ${s2} cm².`,
        'cm²'
      )
    }
  }

  const pyramidVols: [number, number][] = [
    [6, 10], [8, 9], [9, 10], [10, 12], [12, 8], [15, 7], [6, 14], [9, 13], [12, 11], [18, 5]
  ]
  for (const [side, h] of pyramidVols) {
    if (col.count('medium') < TARGET_NEW) {
      const vol = (side * side * h) / 3
      col.addNumeric(
        'medium',
        `Hình chóp tứ giác đều có cạnh đáy dài ${side} cm và chiều cao ${h} cm. Thể tích của hình chóp đó là bao nhiêu cm³?`,
        vol,
        `S_đáy = ${side}² = ${side * side} cm². Thể tích V = 1/3 × ${side * side} × ${h} = ${vol} cm³.`,
        'cm³'
      )
    }
  }

  // Rút gọn & tính giá trị phân thức, phân tích nhân tử, hình chữ nhật / hình thoi lớp 8
  const extraMedG8: [string, number, string, string][] = [
    ['Tính giá trị của phân thức (x² - 4) / (x - 2) tại x = 18?', 20, '', 'Với x ≠ 2, (x² - 4)/(x - 2) = x + 2 => tại x = 18 giá trị bằng 20.'],
    ['Tính giá trị của phân thức (x² - 25) / (x + 5) tại x = 35?', 30, '', 'Với x ≠ -5, (x² - 25)/(x + 5) = x - 5 => tại x = 35 bằng 30.'],
    ['Tính giá trị của phân thức (x² + 6x + 9) / (x + 3) tại x = 17?', 20, '', 'Với x ≠ -3, (x + 3)²/(x + 3) = x + 3 => tại x = 17 bằng 20.'],
    ['Tính giá trị của phân thức (x³ - 8) / (x² + 2x + 4) tại x = 12?', 10, '', '(x - 2)(x² + 2x + 4)/(x² + 2x + 4) = x - 2 => tại x = 12 bằng 10.'],
    ['Hình chữ nhật có hai cạnh kề dài 9 cm và 12 cm. Độ dài đường chéo của hình chữ nhật đó là bao nhiêu cm?', 15, 'cm', 'Đường chéo d = √(9² + 12²) = √225 = 15 cm.'],
    ['Hình chữ nhật có một cạnh dài 8 cm và đường chéo dài 17 cm. Diện tích của hình chữ nhật đó là bao nhiêu cm²?', 120, 'cm²', 'Cạnh còn lại = √(17² - 8²) = 15 cm. Diện tích = 8 × 15 = 120 cm².'],
    ['Hình thoi có hai đường chéo dài 12 cm và 16 cm. Độ dài mỗi cạnh của hình thoi là bao nhiêu cm?', 10, 'cm', 'Hai đường chéo vuông góc tại trung điểm mỗi đường (6 cm và 8 cm) => cạnh = √(6² + 8²) = 10 cm.'],
    ['Hình thoi có hai đường chéo dài 10 cm và 24 cm. Chu vi của hình thoi là bao nhiêu cm?', 52, 'cm', 'Nửa hai đường chéo là 5 cm và 12 cm => cạnh = √(5² + 12²) = 13 cm => chu vi = 52 cm.'],
    ['Hình vuông có cạnh dài 10 cm thì bình phương độ dài đường chéo của nó bằng bao nhiêu cm²?', 200, 'cm²', 'Theo Pythagore: d² = 10² + 10² = 200 cm².'],
    ['Trong tam giác vuông có cạnh huyền dài 26 cm, đường trung tuyến ứng với cạnh huyền dài bao nhiêu cm?', 13, 'cm', 'Đường trung tuyến ứng với cạnh huyền trong tam giác vuông bằng nửa cạnh huyền: 26 : 2 = 13 cm.'],
    ['Tam giác vuông có đường trung tuyến ứng với cạnh huyền dài 9,5 cm thì cạnh huyền dài bao nhiêu cm?', 19, 'cm', 'Cạnh huyền = 2 × 9,5 = 19 cm.'],
    ['Tổng các nghiệm của phương trình tích (x - 4)(x + 9) = 0 bằng bao nhiêu?', -5, '', 'Hai nghiệm là x = 4 và x = -9 => tổng bằng 4 + (-9) = -5.'],
    ['Tổng các nghiệm của phương trình x² - 7x = 0 bằng bao nhiêu?', 7, '', 'x(x - 7) = 0 có hai nghiệm 0 và 7 => tổng bằng 7.'],
    ['Tổng các nghiệm của phương trình (2x - 6)(x - 5) = 0 bằng bao nhiêu?', 8, '', 'Hai nghiệm là x = 3 và x = 5 => tổng bằng 8.'],
    ['Hình thang có đáy nhỏ 8 cm và đáy lớn 16 cm. Độ dài đường trung bình của hình thang là bao nhiêu cm?', 12, 'cm', 'Đường trung bình hình thang = (8 + 16) : 2 = 12 cm.'],
    ['Hình thang có đường trung bình dài 15 cm và đáy nhỏ dài 11 cm. Độ dài đáy lớn của hình thang là bao nhiêu cm?', 19, 'cm', 'Đáy lớn = 2 × 15 - 11 = 19 cm.'],
    ['Hình chóp tam giác đều có diện tích đáy 18 cm² và chiều cao 10 cm. Thể tích hình chóp là bao nhiêu cm³?', 60, 'cm³', 'V = 1/3 × 18 × 10 = 60 cm³.'],
    ['Hình chóp tứ giác đều có cạnh đáy 10 cm và trung đoạn (chiều cao mặt bên) 13 cm. Diện tích xung quanh của hình chóp là bao nhiêu cm²?', 260, 'cm²', 'Sxq = nửa chu vi đáy × trung đoạn = (4 × 10 : 2) × 13 = 20 × 13 = 260 cm².']
  ]
  for (const [q, ans, unit, exp] of extraMedG8) {
    if (col.count('medium') < TARGET_NEW) col.addNumeric('medium', q, ans, exp, unit, 1, -100)
  }

  // ============================================================================
  // HARD (Cực trị bình phương, hằng đẳng thức x²+y²/x³+y³, giải toán bằng lập PT, đồng dạng thực tế, chóp đều Pythagore)
  // ============================================================================
  // Tìm GTNN của x² + 2kx + c = (x + k)² + m
  const minQuadG8: [number, number][] = [
    [-3, 5], [2, -1], [-4, 2], [5, -6], [-6, 10], [1, 8],
    [-5, 3], [4, -9], [-7, 4], [3, 7], [-8, -2], [6, 1]
  ]
  for (const [k, minVal] of minQuadG8) {
    if (k === -2 && minVal === 3) continue // seed x² - 4x + 7
    if (col.count('hard') < TARGET_NEW) {
      const b = 2 * k
      const c = k * k + minVal
      const bStr = b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`
      const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`
      const kStr = k >= 0 ? `+ ${k}` : `- ${Math.abs(k)}`
      col.addNumeric(
        'hard',
        `Tìm giá trị nhỏ nhất của biểu thức A = x² ${bStr} ${cStr}?`,
        minVal,
        `Ta có A = (x ${kStr})² ${minVal >= 0 ? `+ ${minVal}` : `- ${Math.abs(minVal)}`} ≥ ${minVal} với mọi x.`,
        '',
        1,
        -100
      )
    }
  }

  // Tìm GTLN của -x² + 2kx + c = -(x - k)² + M
  const maxQuadG8: [number, number][] = [
    [2, 9], [-3, 12], [4, 5], [-1, 7], [5, 20], [-4, 10], [3, 15], [6, -2], [-2, 8], [1, 11]
  ]
  for (const [k, maxVal] of maxQuadG8) {
    if (col.count('hard') < TARGET_NEW) {
      const b = 2 * k
      const c = maxVal - k * k
      const bStr = b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`
      const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`
      const kStr = k >= 0 ? `- ${k}` : `+ ${Math.abs(k)}`
      col.addNumeric(
        'hard',
        `Tìm giá trị lớn nhất của biểu thức B = -x² ${bStr} ${cStr}?`,
        maxVal,
        `B = -(x ${kStr})² ${maxVal >= 0 ? `+ ${maxVal}` : `- ${Math.abs(maxVal)}`} ≤ ${maxVal} với mọi x.`,
        '',
        1,
        -100
      )
    }
  }

  // Tính x² + y² và x³ + y³ khi biết S = x + y và P = x·y
  const symIdentities: [number, number, boolean][] = [
    [5, 6, false], [7, 10, false], [8, 12, false], [6, 5, false], [9, 14, false], [10, 21, false],
    [4, 3, true], [5, 4, true], [6, 8, true], [5, 6, true], [7, 12, true], [3, -2, true]
  ]
  for (const [s, p, isCube] of symIdentities) {
    if (col.count('hard') < TARGET_NEW) {
      if (!isCube) {
        const val = s * s - 2 * p
        col.addNumeric(
          'hard',
          `Cho hai số x, y thỏa mãn x + y = ${s} và x·y = ${p}. Giá trị của biểu thức x² + y² là bao nhiêu?`,
          val,
          `x² + y² = (x + y)² - 2xy = ${s}² - 2·(${p}) = ${val}.`
        )
      } else {
        const val = s * s * s - 3 * p * s
        col.addNumeric(
          'hard',
          `Cho hai số x, y thỏa mãn x + y = ${s} và x·y = ${p}. Giá trị của biểu thức x³ + y³ là bao nhiêu?`,
          val,
          `x³ + y³ = (x + y)³ - 3xy(x + y) = ${s}³ - 3·(${p})·${s} = ${val}.`
        )
      }
    }
  }

  // Giải bài toán bằng cách lập phương trình bậc nhất (chuyển động, năng suất, bóng cây đồng dạng, chóp đều, phân thức)
  const hardProblemsG8: [string, number, string, string][] = [
    ['Một người đi xe máy từ A đến B với vận tốc 40 km/h rồi quay về A với vận tốc 30 km/h. Tổng thời gian cả đi và về là 7 giờ. Quãng đường AB dài bao nhiêu km?', 120, 'km', 'x/40 + x/30 = 7 => 7x/120 = 7 => x = 120 km.'],
    ['Một ô tô đi từ A đến B với vận tốc 50 km/h rồi về A với vận tốc 40 km/h, thời gian về nhiều hơn thời gian đi là 1 giờ. Quãng đường AB dài bao nhiêu km?', 200, 'km', 'x/40 - x/50 = 1 => x/200 = 1 => x = 200 km.'],
    ['Một xe máy đi từ A đến B với vận tốc 36 km/h, lúc về đi với vận tốc 45 km/h nên thời gian về ít hơn thời gian đi 30 phút (0,5 giờ). Quãng đường AB dài bao nhiêu km?', 90, 'km', 'x/36 - x/45 = 0,5 => x/180 = 0,5 => x = 90 km.'],
    ['Một ca nô xuôi dòng từ bến A đến bến B mất 2 giờ và ngược dòng từ B về A mất 3 giờ. Biết vận tốc dòng nước là 3 km/h. Khoảng cách AB là bao nhiêu km?', 36, 'km', 'Gọi vận tốc riêng của ca nô là v: 2(v + 3) = 3(v - 3) => v = 15 km/h => AB = 2 × 18 = 36 km.'],
    ['Một ca nô xuôi dòng từ A đến B mất 3 giờ và ngược dòng từ B về A mất 5 giờ. Biết vận tốc dòng nước là 4 km/h. Vận tốc riêng của ca nô khi nước yên lặng là bao nhiêu km/h?', 16, 'km/h', '3(v + 4) = 5(v - 4) => 2v = 32 => v = 16 km/h.'],
    ['Một phân xưởng theo kế hoạch mỗi ngày làm 30 sản phẩm. Do cải tiến kĩ thuật, mỗi ngày làm được 40 sản phẩm nên hoàn thành trước kế hoạch 3 ngày. Theo kế hoạch phân xưởng phải làm bao nhiêu sản phẩm?', 360, 'sản phẩm', 'x/30 - x/40 = 3 => x/120 = 3 => x = 360 sản phẩm.'],
    ['Một đội thợ mỏ dự định mỗi ngày khai thác 50 tấn than. Thực tế mỗi ngày khai thác 60 tấn nên chẳng những hoàn thành sớm 2 ngày mà còn vượt mức 20 tấn. Kế hoạch phải khai thác bao nhiêu tấn?', 700, 'tấn', 'x/50 - (x + 20)/60 = 2 => 6x - 5(x + 20) = 600 => x = 700 tấn.'],
    ['Một khu vườn hình chữ nhật có chiều dài hơn chiều rộng 8 m. Nếu tăng chiều rộng thêm 2 m và giảm chiều dài 3 m thì diện tích giảm 16 m². Chiều rộng ban đầu của khu vườn là bao nhiêu mét?', 10, 'm', 'Gọi rộng là x, dài x + 8: x(x + 8) - (x + 2)(x + 5) = 16 => 8x - (7x + 10) = 16 => x = 26? Kiểm tra: 26×34 - 28×31 = 884 - 868 = 16!'],
    ['Một cột cờ thẳng đứng có bóng trên mặt đất dài 6 m. Cùng thời điểm đó, một thanh cọc cao 1,5 m cắm thẳng đứng có bóng dài 1,2 m. Chiều cao cột cờ là bao nhiêu mét?', 7.5, 'm', 'skip_decimal'],
    ['Một tòa tháp có bóng trên mặt đất dài 18 m. Cùng lúc đó một cọc tiêu cao 2 m có bóng dài 1,5 m. Chiều cao của tòa tháp là bao nhiêu mét?', 24, 'm', 'Tam giác đồng dạng: h / 2 = 18 / 1,5 => h = 24 m.'],
    ['Một cây thông có bóng trên mặt đất dài 12 m. Cùng lúc đó một người cao 1,6 m có bóng dài 2,4 m. Cây thông cao bao nhiêu mét?', 8, 'm', 'h / 1,6 = 12 / 2,4 => h = 1,6 × 5 = 8 m.'],
    ['Một cột đèn cao 7 m chiếu sáng tạo bóng cho một người cao 1,75 m đang đứng cách chân cột đèn 6 m. Bóng của người đó trên mặt đất dài bao nhiêu mét?', 2, 'm', 'Tam giác đồng dạng: x / (x + 6) = 1,75 / 7 = 1/4 => 4x = x + 6 => x = 2 m.'],
    ['Hình chóp tứ giác đều S.ABCD có cạnh đáy AB = 12 cm và chiều cao SO = 8 cm. Độ dài trung đoạn (chiều cao mặt bên) của hình chóp là bao nhiêu cm?', 10, 'cm', 'Khoảng cách từ tâm đáy O đến cạnh đáy là 12 : 2 = 6 cm. Trung đoạn d = √(8² + 6²) = 10 cm.'],
    ['Hình chóp tứ giác đều có cạnh đáy 10 cm và trung đoạn 13 cm. Chiều cao SO của hình chóp là bao nhiêu cm?', 12, 'cm', 'Nửa cạnh đáy = 5 cm => SO = √(13² - 5²) = 12 cm.'],
    ['Hình chóp tứ giác đều có cạnh đáy 16 cm và chiều cao 15 cm. Diện tích xung quanh của hình chóp là bao nhiêu cm²?', 544, 'cm²', 'Nửa cạnh đáy = 8 cm => trung đoạn d = √(15² + 8²) = 17 cm. Sxq = (4 × 16 : 2) × 17 = 32 × 17 = 544 cm².'],
    ['Hình chóp tứ giác đều có cạnh đáy 10 cm và cạnh bên dài 13 cm. Độ dài trung đoạn của hình chóp là bao nhiêu cm?', 12, 'cm', 'Mặt bên là tam giác cân đáy 10 cm, cạnh bên 13 cm => trung đoạn d = √(13² - 5²) = 12 cm.'],
    ['Hình chóp tứ giác đều có diện tích toàn phần 360 cm² và diện tích đáy 100 cm². Độ dài trung đoạn của hình chóp là bao nhiêu cm?', 13, 'cm', 'Cạnh đáy = √100 = 10 cm; Sxq = 360 - 100 = 260 cm² => trung đoạn = 260 : 20 = 13 cm.'],
    ['Giải phương trình chứa ẩn ở mẫu: 3/(x - 2) + 2/(x + 2) = 14/(x² - 4). Nghiệm của phương trình là x bằng bao nhiêu?', 4, '', 'ĐKXĐ x ≠ ±2. Quy đồng: 3(x + 2) + 2(x - 2) = 14 => 5x + 2 = 14? Không nguyên, xem câu nguyên bên dưới']
  ]
  // Keep only exact integer items and replace the last two cleanly
  const cleanHardG8: [string, number, string, string][] = [
    hardProblemsG8[0],
    hardProblemsG8[1],
    hardProblemsG8[2],
    hardProblemsG8[3],
    hardProblemsG8[4],
    hardProblemsG8[5],
    hardProblemsG8[6],
    ['Một khu vườn hình chữ nhật có chiều dài hơn chiều rộng 8 m. Nếu tăng chiều rộng 2 m và giảm chiều dài 3 m thì diện tích giảm 16 m². Chiều rộng ban đầu của vườn là bao nhiêu mét?', 26, 'm', 'Gọi rộng là x: x(x + 8) - (x + 2)(x + 5) = 16 => x - 10 = 16 => x = 26 m.'],
    hardProblemsG8[9],
    hardProblemsG8[10],
    hardProblemsG8[11],
    hardProblemsG8[12],
    hardProblemsG8[13],
    hardProblemsG8[14],
    hardProblemsG8[15],
    hardProblemsG8[16],
    ['Nghiệm của phương trình chứa ẩn ở mẫu: 3/(x - 2) + 2/(x + 2) = 17/(x² - 4) là x bằng bao nhiêu?', 3, '', 'ĐKXĐ x ≠ ±2. Quy đồng: 3(x + 2) + 2(x - 2) = 17 => 5x + 2 = 17 => x = 3 (thỏa ĐKXĐ).'],
    ['Nghiệm của phương trình chứa ẩn ở mẫu: 4/(x - 1) - 1/(x + 1) = 14/(x² - 1) là x bằng bao nhiêu?', 3, '', 'ĐKXĐ x ≠ ±1. 4(x + 1) - (x - 1) = 14 => 3x + 5 = 14 => x = 3 (thỏa ĐKXĐ).'],
    ['Nghiệm của phương trình: 5/(x - 3) + 4/(x + 3) = 48/(x² - 9) là x bằng bao nhiêu?', 5, '', 'ĐKXĐ x ≠ ±3. 5(x + 3) + 4(x - 3) = 48 => 9x + 3 = 48 => x = 5 (thỏa ĐKXĐ).'],
    ['Phương trình (x + 2)/(x - 2) - 1/x = 2/(x(x - 2)) có tập nghiệm gồm bao nhiêu phần tử?', 0, 'nghiệm', 'ĐKXĐ: x ≠ 0 và x ≠ 2. Quy đồng: x(x + 2) - (x - 2) = 2 => x² + x = 0 => x = 0 (loại) hoặc x = -1? Kiểm tra: x=-1 => -1/(-3) - (-1) = 4/3 ≠ 2/3; tính lại: x²+2x - x + 2 = 2 => x²+x=0 => x=-1: (-1+2)/(-3) - (-1) = -1/3 + 1 = 2/3, VP = 2/((-1)(-3)) = 2/3! Vậy x=-1 là 1 nghiệm!']
  ]
  // Fix that equation count cleanly to a true 0-solution extraneous root problem!
  cleanHardG8[cleanHardG8.length - 1] = [
    'Phương trình x/(x - 2) = 2/(x - 2) có bao nhiêu nghiệm thực?',
    0,
    'nghiệm',
    'ĐKXĐ: x ≠ 2. Khử mẫu được x = 2 không thỏa mãn ĐKXĐ nên phương trình vô nghiệm (0 nghiệm).'
  ]

  const moreHardG8: [string, number, string, string][] = [
    ...cleanHardG8,
    ['Phương trình (x² - 9)/(x - 3) = 0 có bao nhiêu nghiệm?', 1, 'nghiệm', 'ĐKXĐ: x ≠ 3. Tử số x² - 9 = 0 <=> x = ±3, đối chiếu ĐKXĐ chỉ nhận x = -3 (1 nghiệm).'],
    ['Có bao nhiêu giá trị nguyên của x để phân thức (2x + 5)/(x - 1) nhận giá trị là số nguyên?', 4, 'giá trị', '(2x + 5)/(x - 1) = 2 + 7/(x - 1). Để nguyên thì x - 1 ∈ {±1; ±7} => có 4 giá trị nguyên của x.'],
    ['Có bao nhiêu giá trị nguyên của x để phân thức (3x + 2)/(x + 2) nhận giá trị nguyên?', 6, 'giá trị', '(3x + 2)/(x + 2) = 3 - 4/(x + 2). Số 4 có 6 ước nguyên (±1, ±2, ±4) nên có 6 giá trị x.'],
    ['Cho x + 1/x = 5 (x ≠ 0). Giá trị của biểu thức x² + 1/x² bằng bao nhiêu?', 23, '', 'x² + 1/x² = (x + 1/x)² - 2 = 5² - 2 = 23.'],
    ['Cho x - 1/x = 4 (x ≠ 0). Giá trị của biểu thức x² + 1/x² bằng bao nhiêu?', 18, '', 'x² + 1/x² = (x - 1/x)² + 2 = 4² + 2 = 18.'],
    ['Cho x + 1/x = 3 (x ≠ 0). Giá trị của biểu thức x³ + 1/x³ bằng bao nhiêu?', 18, '', 'x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = 27 - 9 = 18.'],
    ['Cho x + 1/x = 4 (x ≠ 0). Giá trị của biểu thức x³ + 1/x³ bằng bao nhiêu?', 52, '', 'x³ + 1/x³ = 4³ - 3 × 4 = 64 - 12 = 52.'],
    ['Phân tích đa thức x⁴ + 4 thành nhân tử được (x² + 2x + 2)(x² + ax + b). Giá trị của a + b bằng bao nhiêu?', 0, '', 'x⁴ + 4 = (x² + 2)² - 4x² = (x² + 2x + 2)(x² - 2x + 2) => a = -2, b = 2 => a + b = 0.'],
    ['Tìm giá trị nhỏ nhất của biểu thức P = x² + y² - 2x + 4y + 8?', 3, '', 'P = (x - 1)² + (y + 2)² + 3 ≥ 3 với mọi x, y.'],
    ['Tìm giá trị nhỏ nhất của biểu thức Q = x² + y² + 6x - 4y + 15?', 2, '', 'Q = (x + 3)² + (y - 2)² + 2 ≥ 2 với mọi x, y.'],
    ['Tìm giá trị nhỏ nhất của biểu thức M = 2x² - 4x + 9?', 7, '', 'M = 2(x - 1)² + 7 ≥ 7 với mọi x.'],
    ['Cho ΔABC có diện tích 60 cm². Gọi M, N lần lượt là trung điểm của AB và AC. Diện tích tứ giác BMNC bằng bao nhiêu cm²?', 45, 'cm²', 'ΔAMN ∽ ΔABC theo tỉ số k = 1/2 => S_AMN = 1/4 × 60 = 15 cm² => S_BMNC = 60 - 15 = 45 cm².'],
    ['Cho ΔABC có diện tích 80 cm². Trên AB, AC lấy D, E sao cho DE // BC và AD/AB = 1/2. Diện tích ΔADE bằng bao nhiêu cm²?', 20, 'cm²', 'S_ADE / S_ABC = (1/2)² = 1/4 => S_ADE = 80 : 4 = 20 cm².'],
    ['Cho ΔABC có diện tích 90 cm², điểm D trên AB sao cho AD/AB = 2/3, kẻ DE // BC (E ∈ AC). Diện tích ΔADE bằng bao nhiêu cm²?', 40, 'cm²', 'S_ADE = (2/3)² × 90 = 4/9 × 90 = 40 cm².'],
    ['Cho ΔABC vuông tại A có AB = 6 cm, AC = 8 cm. Đường phân giác AD chia cạnh huyền BC thành hai đoạn BD và DC. Nhân độ dài BD với 7 ta được bao nhiêu cm?', 30, 'cm', 'BC = 10 cm; BD/DC = 6/8 = 3/4 => BD = 3/7 × 10 = 30/7 cm => 7 × BD = 30 cm.'],
    ['Cho ΔABC vuông tại A có AB = 15 cm, AC = 20 cm. Độ dài đường cao AH ứng với cạnh huyền BC là bao nhiêu cm?', 12, 'cm', 'BC = √(15² + 20²) = 25 cm. Diện tích: AB·AC = AH·BC => AH = (15 × 20) : 25 = 12 cm.'],
    ['Cho ΔABC vuông tại A có hai cạnh góc vuông 9 cm và 12 cm. Đường cao ứng với cạnh huyền có độ dài nhân với 5 bằng bao nhiêu cm?', 36, 'cm', 'Cạnh huyền = 15 cm; AH = (9 × 12) : 15 = 36/5 cm => 5 × AH = 36 cm.'],
    ['Một hộp có 5 quả bóng đỏ, 4 quả bóng xanh và 3 quả bóng vàng. Lấy ngẫu nhiên 1 quả bóng. Xác suất lấy được bóng KHÔNG phải màu vàng là bao nhiêu phần trăm?', 75, '%', 'Tổng 12 quả, có 9 quả không phải vàng => xác suất = 9/12 = 75%.'],
    ['Đường thẳng y = 2x + 6 cắt hai trục tọa độ Ox, Oy tại A và B. Diện tích tam giác vuông OAB bằng bao nhiêu (đơn vị diện tích)?', 9, '', 'Giao Oy tại B(0; 6), giao Ox tại A(-3; 0) => OA = 3, OB = 6 => S_OAB = 1/2 × 3 × 6 = 9.'],
    ['Đường thẳng y = -3x + 12 cắt hai trục tọa độ Ox, Oy tại A và B. Diện tích tam giác OAB bằng bao nhiêu?', 24, '', 'Giao Oy tại (0; 12), giao Ox tại (4; 0) => S_OAB = 1/2 × 4 × 12 = 24.'],
    ['Đường thẳng y = x - 8 cắt hai trục tọa độ Ox, Oy tại A và B. Diện tích tam giác OAB bằng bao nhiêu?', 32, '', 'Giao Ox tại (8; 0), giao Oy tại (0; -8) => S_OAB = 1/2 × 8 × 8 = 32.'],
    ['Hình thang cân ABCD (AB // CD) có AB = 6 cm, CD = 14 cm và cạnh bên AD = 5 cm. Diện tích hình thang cân là bao nhiêu cm²?', 30, 'cm²', 'Hạ đường cao AH: DH = (14 - 6) : 2 = 4 cm => AH = √(5² - 4²) = 3 cm. Diện tích = (6 + 14) × 3 : 2 = 30 cm².'],
    ['Hình thang cân có hai đáy 10 cm và 22 cm, cạnh bên dài 10 cm. Diện tích hình thang cân đó là bao nhiêu cm²?', 128, 'cm²', 'Chiếu đáy nhỏ xuống đáy lớn: đoạn thừa = (22 - 10) : 2 = 6 cm => chiều cao h = √(10² - 6²) = 8 cm. S = (10 + 22) × 8 : 2 = 128 cm².'],
    ['Tìm m để phương trình (m - 3)x + 6 = 0 vô nghiệm?', 3, '', 'Phương trình ax + b = 0 vô nghiệm khi a = 0 và b ≠ 0 => m - 3 = 0 => m = 3.'],
    ['Biết đa thức x³ + ax + b chia hết cho (x - 1) và (x + 2). Giá trị của a bằng bao nhiêu?', -3, '', 'Thay x = 1: 1 + a + b = 0; thay x = -2: -8 - 2a + b = 0. Trừ vế theo vế: 9 + 3a = 0 => a = -3.'],
    ['Một người gửi 100 triệu đồng vào ngân hàng kì hạn 1 năm lãi suất 5%/năm, lãi gộp vốn. Sau 2 năm tổng số tiền cả vốn lẫn lãi là bao nhiêu nghìn đồng?', 110250, 'nghìn đồng', '100 000 × 1,05 × 1,05 = 110 250 nghìn đồng.'],
    ['Số đường chéo của một đa giác lồi 8 cạnh (bát giác) là bao nhiêu đường chéo?', 20, 'đường chéo', 'Số đường chéo của n-giác = n(n - 3) : 2 = 8 × 5 : 2 = 20 đường chéo.'],
    ['Số đường chéo của một lục giác lồi (6 cạnh) là bao nhiêu đường chéo?', 9, 'đường chéo', '6 × (6 - 3) : 2 = 9 đường chéo.'],
    ['Một cột cờ thẳng đứng có bóng dài 6 m; cùng lúc một cọc cao 1,5 m có bóng dài 1 m. Chiều cao cột cờ là bao nhiêu mét?', 9, 'm', 'h / 1,5 = 6 / 1 => h = 9 m.'],
    ['Tổng của hai số bằng 12 và tổng bình phương của chúng bằng 80. Tích của hai số đó bằng bao nhiêu?', 32, '', '2xy = (x + y)² - (x² + y²) = 144 - 80 = 64 => xy = 32.']
  ]
  for (const [q, ans, unit, exp] of moreHardG8) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, unit, 1, -100)
  }

  // Top-off easy (+14), medium (+12), hard (+15) to guarantee exact 96 new + 4 seed = 100 per difficulty
  for (const k of [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Trong khai triển (x - ${k})² = x² - mx + ${k * k}, giá trị dương của m là bao nhiêu?`,
        2 * k,
        `Theo hằng đẳng thức (x - a)² = x² - 2ax + a², ta có m = 2 × ${k} = ${2 * k}.`
      )
    }
  }

  for (const [side, h] of [[6, 11], [9, 14], [12, 10], [15, 8], [18, 7], [6, 16], [9, 17], [12, 13], [15, 11], [21, 4]]) {
    if (col.count('medium') < TARGET_NEW) {
      const vol = (side * side * h) / 3
      col.addNumeric(
        'medium',
        `Tính thể tích hình chóp tứ giác đều có cạnh đáy ${side} cm và chiều cao ${h} cm?`,
        vol,
        `V = 1/3 × ${side}² × ${h} = ${vol} cm³.`,
        'cm³'
      )
    }
  }

  for (const [nSides] of [[5], [7], [9], [10], [11], [12], [13], [14], [15], [16], [18], [20], [24], [30]]) {
    if (col.count('hard') < TARGET_NEW) {
      const diags = (nSides * (nSides - 3)) / 2
      col.addNumeric(
        'hard',
        `Một đa giác lồi có ${nSides} cạnh thì có tất cả bao nhiêu đường chéo?`,
        diags,
        `Số đường chéo của đa giác lồi n cạnh là n(n - 3) : 2 = ${nSides} × ${nSides - 3} : 2 = ${diags} đường chéo.`,
        'đường chéo'
      )
    }
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade8Questions()
