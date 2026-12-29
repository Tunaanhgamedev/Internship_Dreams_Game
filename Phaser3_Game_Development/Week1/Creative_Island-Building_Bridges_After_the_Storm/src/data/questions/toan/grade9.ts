import { toanQuestions } from './seed'
import { GradeQuestionCollector } from './helpers'
import type { Question } from '../types'

function buildGrade9Questions(): readonly Question[] {
  const reserved = toanQuestions.filter(q => q.grade === 9).map(q => q.question)
  const col = new GradeQuestionCollector(9, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 9)

  // ============================================================================
  // EASY (Căn bậc hai/ba, ĐKXĐ căn thức, hệ PT cơ bản, bất phương trình, lượng giác góc nhọn, y=ax², biệt thức Δ, góc đường tròn)
  // ============================================================================
  const staticEasyG9: [string, string, [string, string, string], string][] = [
    ['Với mọi biểu thức A, hằng đẳng thức √(A²) luôn bằng gì?', '|A|', ['A', '-A', 'A²'], '√(A²) = |A| (bằng A nếu A ≥ 0 và bằng -A nếu A < 0).'],
    ['Giá trị của tỉ số lượng giác cos 60° bằng bao nhiêu?', '1/2', ['√3/2', '√2/2', '1'], 'cos 60° = sin 30° = 1/2.'],
    ['Giá trị của tỉ số lượng giác tan 45° bằng bao nhiêu?', '1', ['√3', '1/√3', '√2/2'], 'tan 45° = cot 45° = 1.'],
    ['Với mọi góc nhọn α, hệ thức lượng giác nào sau đây LUÔN ĐÚNG?', 'sin²α + cos²α = 1', ['sin α + cos α = 1', 'sin²α - cos²α = 1', 'tan α + cot α = 1'], 'Định lí Pythagore suy ra sin²α + cos²α = 1 và tan α · cot α = 1.'],
    ['Nếu hai góc nhọn α và β phụ nhau (α + β = 90°) thì khẳng định nào đúng?', 'sin α = cos β', ['sin α = sin β', 'tan α = tan β', 'cos α = cot β'], 'Hai góc phụ nhau thì sin góc này bằng cosin góc kia, tang góc này bằng côtang góc kia.'],
    ['Đồ thị hàm số y = ax² (với a ≠ 0) trên mặt phẳng tọa độ là đường cong có tên gọi là gì?', 'Đường Parabol đỉnh O(0; 0) nhận trục tung Oy làm trục đối xứng', ['Đường thẳng qua gốc tọa độ', 'Đường tròn tâm O', 'Đường Hyperbol'], 'Đồ thị y = ax² (a ≠ 0) là Parabol đỉnh O(0; 0), trục đối xứng Oy.'],
    ['Với hàm số y = ax² (a > 0), điểm thấp nhất của đồ thị trên mặt phẳng tọa độ là điểm nào?', 'Gốc tọa độ O(0; 0)', ['Điểm (1; a)', 'Điểm (0; a)', 'Không có điểm thấp nhất'], 'Khi a > 0 thì y = ax² ≥ 0 với mọi x, đạt giá trị nhỏ nhất y = 0 tại O(0; 0).'],
    ['Một tứ giác nội tiếp được trong một đường tròn khi và chỉ khi tổng số đo hai góc đối diện bằng bao nhiêu?', '180°', ['90°', '360°', '120°'], 'Định lí tứ giác nội tiếp: tổng hai góc đối diện bằng 180°.'],
    ['Khi nhân cả hai vế của bất đẳng thức a < b với một số âm c < 0 thì bất đẳng thức mới là:', 'a·c > b·c (đổi chiều bất đẳng thức)', ['a·c < b·c', 'a·c = b·c', 'a·c ≥ 0'], 'Nhân hoặc chia hai vế bất đẳng thức với số âm phải đổi chiều bất đẳng thức.'],
    ['Một đường thẳng và một đường tròn có tối đa bao nhiêu điểm chung?', '2 điểm chung', ['1 điểm chung', '3 điểm chung', '4 điểm chung'], 'Đường thẳng cắt đường tròn tại tối đa 2 điểm chung (tiếp xúc có 1, không giao có 0).'],
    ['Biểu thức √(6 - 2x) xác định khi và chỉ khi nào?', 'x ≤ 3', ['x ≥ 3', 'x < 3', 'x ≠ 3'], '6 - 2x ≥ 0 <=> 2x ≤ 6 <=> x ≤ 3.'],
    ['Biểu thức 1 / √(x - 5) xác định khi và chỉ khi nào?', 'x > 5', ['x ≥ 5', 'x < 5', 'x ≠ 5'], 'Biểu thức dưới căn nằm ở mẫu nên cần x - 5 > 0 <=> x > 5.']
  ]
  for (const [q, ans, wr, exp] of staticEasyG9) {
    if (col.count('easy') < TARGET_NEW) col.addText('easy', q, ans, wr, exp)
  }

  // Căn bậc hai & căn bậc ba tính toán cơ bản
  const radEasy: [string, number, string][] = [
    ['Tính giá trị biểu thức: √81 - √25 = ?', 4, '√81 = 9, √25 = 5 => 9 - 5 = 4.'],
    ['Tính giá trị biểu thức: √100 + √36 - √64 = ?', 8, '10 + 6 - 8 = 8.'],
    ['Tính giá trị biểu thức: √121 + √144 = ?', 23, '11 + 12 = 23.'],
    ['Tính giá trị biểu thức: √(9 × 16) = ?', 12, '√9 × √16 = 3 × 4 = 12.'],
    ['Tính giá trị biểu thức: √(25 × 36) = ?', 30, '5 × 6 = 30.'],
    ['Tính giá trị biểu thức: √18 × √2 = ?', 6, '√(18 × 2) = √36 = 6.'],
    ['Tính giá trị biểu thức: √12 × √3 = ?', 6, '√(12 × 3) = √36 = 6.'],
    ['Tính giá trị biểu thức: √50 : √2 = ?', 5, '√(50 : 2) = √25 = 5.'],
    ['Tính giá trị biểu thức: √75 : √3 = ?', 5, '√(75 : 3) = √25 = 5.'],
    ['Tính căn bậc ba: ∛27 = ?', 3, 'Vì 3³ = 27 nên ∛27 = 3.'],
    ['Tính căn bậc ba: ∛(-64) = ?', -4, 'Vì (-4)³ = -64 nên ∛(-64) = -4.'],
    ['Tính căn bậc ba: ∛125 + ∛(-8) = ?', 3, '5 + (-2) = 3.'],
    ['Tính căn bậc ba: ∛1000 - ∛216 = ?', 4, '10 - 6 = 4.'],
    ['Rút gọn biểu thức: (√7)² + √((-5)²) = ?', 12, '7 + |-5| = 7 + 5 = 12.'],
    ['Rút gọn biểu thức: √18 + √8 - √50 chia cho √2 bằng bao nhiêu?', 0, '3√2 + 2√2 - 5√2 = 0 => chia √2 bằng 0.'],
    ['Tính giá trị biểu thức: (√5 - 2)(√5 + 2) = ?', 1, '(√5)² - 2² = 5 - 4 = 1.'],
    ['Tính giá trị biểu thức: (√7 + 2)(√7 - 2) = ?', 3, '7 - 4 = 3.'],
    ['Tính giá trị biểu thức: (3 + √5)(3 - √5) = ?', 4, '9 - 5 = 4.'],
    ['Tính giá trị biểu thức: (2√3 + 1)(2√3 - 1) = ?', 11, '(2√3)² - 1² = 12 - 1 = 11.']
  ]
  for (const [q, ans, exp] of radEasy) {
    if (col.count('easy') < TARGET_NEW) col.addNumeric('easy', q, ans, exp, '', 1, -100)
  }

  // Hệ phương trình đơn giản x + y = S, x - y = D
  const simpleSys: [number, number, boolean][] = [
    [6, 2, true], [8, 3, false], [9, 5, true], [10, 4, false], [7, 1, true],
    [11, 3, true], [12, 5, false], [15, 7, true], [4, -2, true], [5, -3, false],
    [13, 6, true], [14, 8, false]
  ]
  for (const [xVal, yVal, askX] of simpleSys) {
    if (xVal === 5 && yVal === 2) continue // seed
    if (col.count('easy') < TARGET_NEW) {
      const s = xVal + yVal
      const d = xVal - yVal
      col.addNumeric(
        'easy',
        `Cho hệ phương trình x + y = ${s} và x - y = ${d}. Giá trị của ${askX ? 'x' : 'y'} bằng bao nhiêu?`,
        askX ? xVal : yVal,
        askX
          ? `Cộng hai phương trình: 2x = ${s + d} => x = ${xVal}.`
          : `Trừ hai phương trình: 2y = ${s - d} => y = ${yVal}.`,
        '',
        1,
        -100
      )
    }
  }

  // Bất phương trình bậc nhất, hàm y = ax², biệt thức Δ = b² - 4ac
  const easyAlgG9: [string, number, string][] = [
    ['Nghiệm nguyên nhỏ nhất của bất phương trình 2x - 7 > 0 là bao nhiêu?', 4, '2x > 7 => x > 3,5 nên nghiệm nguyên nhỏ nhất là 4.'],
    ['Nghiệm nguyên lớn nhất của bất phương trình 3x + 5 < 17 là bao nhiêu?', 3, '3x < 12 => x < 4 nên nghiệm nguyên lớn nhất là 3.'],
    ['Nghiệm nguyên nhỏ nhất của bất phương trình -2x + 10 ≤ 0 là bao nhiêu?', 5, '-2x ≤ -10 => x ≥ 5 nên nghiệm nguyên nhỏ nhất là 5.'],
    ['Nghiệm nguyên lớn nhất của bất phương trình 15 - 4x ≥ 3 là bao nhiêu?', 3, '-4x ≥ -12 => x ≤ 3 nên nghiệm nguyên lớn nhất là 3.'],
    ['Cho hàm số y = 2x². Giá trị của y khi x = -3 bằng bao nhiêu?', 18, 'y = 2 × (-3)² = 2 × 9 = 18.'],
    ['Cho hàm số y = -3x². Giá trị của y khi x = 2 bằng bao nhiêu?', -12, 'y = -3 × 2² = -12.'],
    ['Cho hàm số y = ax² đi qua điểm A(2; 12). Hệ số a bằng bao nhiêu?', 3, '12 = a · 2² => 4a = 12 => a = 3.'],
    ['Cho hàm số y = ax² đi qua điểm M(-3; -18). Hệ số a bằng bao nhiêu?', -2, '-18 = a · 9 => a = -2.'],
    ['Biệt thức Δ = b² - 4ac của phương trình x² - 5x + 4 = 0 bằng bao nhiêu?', 9, 'Δ = (-5)² - 4·1·4 = 25 - 16 = 9.'],
    ['Biệt thức Δ = b² - 4ac của phương trình 2x² - 3x - 2 = 0 bằng bao nhiêu?', 25, 'Δ = (-3)² - 4·2·(-2) = 9 + 16 = 25.'],
    ['Biệt thức Δ = b² - 4ac của phương trình x² + 6x + 9 = 0 bằng bao nhiêu?', 0, 'Δ = 6² - 4·1·9 = 0 (phương trình có nghiệm kép).'],
    ['Biệt thức Δ = b² - 4ac của phương trình x² - 2x + 5 = 0 bằng bao nhiêu?', -16, 'Δ = (-2)² - 4·1·5 = 4 - 20 = -16.'],
    ['Trong tam giác ABC vuông tại A có AB = 6 cm, AC = 8 cm, BC = 10 cm. Tỉ số sin B nhân với 5 bằng bao nhiêu?', 4, 'sin B = AC / BC = 8/10 = 4/5 => 5 × sin B = 4.'],
    ['Trong tam giác ABC vuông tại A có AB = 5 cm, AC = 12 cm, BC = 13 cm. Tỉ số cos B nhân với 13 bằng bao nhiêu?', 5, 'cos B = AB / BC = 5/13 => 13 × cos B = 5.'],
    ['Trong tam giác ABC vuông tại A có AB = 4 cm, AC = 12 cm. Giá trị tan B bằng bao nhiêu?', 3, 'tan B = đối / kề = AC / AB = 12 : 4 = 3.'],
    ['Biết tan α = 4 (với α là góc nhọn), khi đó tích tan α · cot α bằng bao nhiêu?', 1, 'Với mọi góc nhọn α, tan α · cot α = 1.']
  ]
  for (const [q, ans, exp] of easyAlgG9) {
    if (col.count('easy') < TARGET_NEW) col.addNumeric('easy', q, ans, exp, '', 1, -100)
  }

  // Góc ở tâm, góc nội tiếp, tứ giác nội tiếp cơ bản
  for (const arc of [40, 50, 60, 70, 90, 100, 110, 120, 130, 140, 150]) {
    if (arc === 80) continue // seed
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Trong một đường tròn, góc nội tiếp chắn cung ${arc}° có số đo bằng bao nhiêu độ?`,
        arc / 2,
        `Số đo góc nội tiếp bằng nửa số đo cung bị chắn: ${arc}° : 2 = ${arc / 2}°.`,
        '°',
        5,
        1
      )
    }
  }

  for (const angA of [65, 72, 84, 95, 105, 112, 124, 135, 78, 88]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Tứ giác ABCD nội tiếp đường tròn có góc A = ${angA}°. Số đo góc đối diện C bằng bao nhiêu độ?`,
        180 - angA,
        `Tổng hai góc đối của tứ giác nội tiếp bằng 180° => góc C = 180° - ${angA}° = ${180 - angA}°.`,
        '°',
        5,
        1
      )
    }
  }

  // ============================================================================
  // MEDIUM (PT căn, hệ PT bậc nhất 2 ẩn, PT bậc hai & Viète cơ bản, dây cung & khoảng cách từ tâm, hình trụ/nón/cầu)
  // ============================================================================
  // Phương trình căn √(ax + b) = c
  const radEqs: [number, number, number][] = [
    [2, 1, 3], [3, -2, 4], [2, 5, 5], [4, 1, 3], [5, -4, 4],
    [3, 7, 5], [2, -3, 5], [4, 9, 5], [6, -5, 5], [3, 1, 4]
  ]
  for (const [a, b, c] of radEqs) {
    const num = c * c - b
    if (num % a === 0 && col.count('medium') < TARGET_NEW) {
      const xVal = num / a
      const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`
      col.addNumeric(
        'medium',
        `Giải phương trình căn thức: √(${a}x ${bStr}) = ${c}. Nghiệm x bằng bao nhiêu?`,
        xVal,
        `Bình phương hai vế (với ${c} > 0): ${a}x ${bStr} = ${c * c} => ${a}x = ${num} => x = ${xVal}.`
      )
    }
  }

  // Giải hệ phương trình bậc nhất hai ẩn tổng quát a1·x + b1·y = c1, a2·x + b2·y = c2
  const sysCases: [number, number, number, number, number, number][] = [
    [2, 1, 1, -1, 3, 2], [3, 2, 1, -1, 4, 1], [2, 3, 3, -1, 2, 3],
    [4, 1, 2, 3, 3, -1], [3, -2, 2, 1, 5, 2], [5, 2, 2, -1, 2, 4],
    [3, 4, 1, 2, 4, -1], [2, 5, 3, -2, 6, 1], [4, -3, 1, 2, 3, 2],
    [3, 1, 2, 5, 4, 1], [5, -2, 3, 1, 2, 3], [2, 3, 4, -1, 5, -1],
    [3, 2, 5, -2, 3, 4], [4, 3, 2, -1, 2, 5]
  ]
  for (let i = 0; i < sysCases.length; i++) {
    const [a1, b1, a2, b2, x0, y0] = sysCases[i]
    if (col.count('medium') < TARGET_NEW) {
      const c1 = a1 * x0 + b1 * y0
      const c2 = a2 * x0 + b2 * y0
      const eq1 = `${a1}x ${b1 >= 0 ? '+' : '-'} ${Math.abs(b1) === 1 ? '' : Math.abs(b1)}y = ${c1}`
      const eq2 = `${a2 === 1 ? '' : a2}x ${b2 >= 0 ? '+' : '-'} ${Math.abs(b2) === 1 ? '' : Math.abs(b2)}y = ${c2}`
      col.addNumeric(
        'medium',
        `Biết (x; y) là nghiệm của hệ phương trình { ${eq1} ; ${eq2} }. Giá trị của x + y bằng bao nhiêu?`,
        x0 + y0,
        `Giải hệ bằng phương pháp thế hoặc cộng đại số được (x; y) = (${x0}; ${y0}), nên x + y = ${x0 + y0}.`,
        '',
        1,
        -100
      )
    }
  }

  // Phương trình bậc hai & Định lí Viète (tổng nghiệm, tích nghiệm, nghiệm lớn hơn)
  const quadRoots: [number, number][] = [
    [1, 6], [2, 5], [-2, 7], [-3, 4], [-4, 6], [3, 8], [-5, 2],
    [4, 7], [-1, 9], [-3, -5], [2, 9], [-6, 4], [3, 5], [-2, 8]
  ]
  for (let i = 0; i < quadRoots.length; i++) {
    const [r1, r2] = quadRoots[i]
    const sum = r1 + r2
    const prod = r1 * r2
    if (sum === 5 && prod === 6) continue // seed
    if (sum === 7 && prod === 10) continue // seed
    const bCoef = -sum
    const cCoef = prod
    const bStr = bCoef === 0 ? '' : bCoef > 0 ? ` + ${bCoef === 1 ? '' : bCoef}x` : ` - ${Math.abs(bCoef) === 1 ? '' : Math.abs(bCoef)}x`
    const cStr = cCoef === 0 ? '' : cCoef > 0 ? ` + ${cCoef}` : ` - ${Math.abs(cCoef)}`
    const eq = `x²${bStr}${cStr} = 0`

    if (i % 2 === 0 && col.count('medium') < TARGET_NEW) {
      col.addNumeric(
        'medium',
        `Nghiệm lớn hơn của phương trình bậc hai ${eq} là bao nhiêu?`,
        Math.max(r1, r2),
        `Phân tích nhân tử (x - (${r1}))(x - (${r2})) = 0 => nghiệm lớn hơn là ${Math.max(r1, r2)}.`,
        '',
        1,
        -50
      )
    } else if (col.count('medium') < TARGET_NEW) {
      col.addNumeric(
        'medium',
        `Gọi x₁, x₂ là hai nghiệm của phương trình ${eq}. Tích x₁ · x₂ bằng bao nhiêu?`,
        prod,
        `Theo định lí Viète: x₁ · x₂ = c/a = ${prod}.`,
        '',
        1,
        -100
      )
    }
  }

  // Đường tròn: khoảng cách từ tâm O đến dây cung AB (d² + (AB/2)² = R²)
  const chordCases: [number, number, number][] = [
    [5, 3, 8], [10, 6, 16], [10, 8, 12], [13, 5, 24], [13, 12, 10],
    [15, 9, 24], [15, 12, 18], [17, 8, 30], [17, 15, 16], [25, 7, 48]
  ]
  for (let i = 0; i < chordCases.length; i++) {
    const [R, d, chord] = chordCases[i]
    if (i % 2 === 0 && col.count('medium') < TARGET_NEW) {
      col.addNumeric(
        'medium',
        `Cho đường tròn (O; ${R} cm), một dây cung AB cách tâm O một khoảng ${d} cm. Độ dài dây cung AB bằng bao nhiêu cm?`,
        chord,
        `Hạ OH ⊥ AB => AH = √(${R}² - ${d}²) = ${chord / 2} cm => AB = 2·AH = ${chord} cm.`,
        'cm'
      )
    } else if (col.count('medium') < TARGET_NEW) {
      col.addNumeric(
        'medium',
        `Trong đường tròn (O; ${R} cm), dây cung AB có độ dài ${chord} cm. Khoảng cách từ tâm O đến dây AB là bao nhiêu cm?`,
        d,
        `H là trung điểm AB => AH = ${chord / 2} cm => OH = √(${R}² - ${chord / 2}²) = ${d} cm.`,
        'cm'
      )
    }
  }

  // Hình trụ, hình nón, mặt cầu (tính theo hệ số của π để đáp án là số nguyên chuẩn xác!)
  const solidPiCases: [string, number, string][] = [
    ['Hình trụ có bán kính đáy R = 4 cm và chiều cao h = 6 cm. Thể tích hình trụ bằng k·π (cm³), giá trị của k là bao nhiêu?', 96, 'V = πR²h = π × 16 × 6 = 96π => k = 96.'],
    ['Hình trụ có bán kính đáy R = 5 cm và chiều cao h = 8 cm. Thể tích hình trụ bằng k·π (cm³), giá trị của k là bao nhiêu?', 200, 'V = π × 25 × 8 = 200π => k = 200.'],
    ['Hình trụ có bán kính đáy R = 3 cm và chiều cao h = 7 cm. Diện tích xung quanh Sxq = k·π (cm²), giá trị của k là bao nhiêu?', 42, 'Sxq = 2πRh = 2 × 3 × 7 × π = 42π => k = 42.'],
    ['Hình trụ có bán kính đáy R = 4 cm và chiều cao h = 5 cm. Diện tích toàn phần Stp = k·π (cm²), giá trị của k là bao nhiêu?', 72, 'Stp = 2πRh + 2πR² = (40 + 32)π = 72π => k = 72.'],
    ['Hình nón có bán kính đáy R = 3 cm và chiều cao h = 8 cm. Thể tích hình nón bằng k·π (cm³), giá trị của k là bao nhiêu?', 24, 'V = 1/3 πR²h = 1/3 × 9 × 8 × π = 24π => k = 24.'],
    ['Hình nón có bán kính đáy R = 6 cm và chiều cao h = 5 cm. Thể tích hình nón bằng k·π (cm³), giá trị của k là bao nhiêu?', 60, 'V = 1/3 × 36 × 5 × π = 60π => k = 60.'],
    ['Hình nón có bán kính đáy R = 3 cm và chiều cao h = 4 cm. Diện tích xung quanh Sxq = k·π (cm²), giá trị của k là bao nhiêu?', 15, 'Đường sinh l = √(3² + 4²) = 5 cm; Sxq = πRl = 15π => k = 15.'],
    ['Hình nón có bán kính đáy R = 6 cm và chiều cao h = 8 cm. Diện tích xung quanh Sxq = k·π (cm²), giá trị của k là bao nhiêu?', 60, 'Đường sinh l = √(6² + 8²) = 10 cm; Sxq = π × 6 × 10 = 60π => k = 60.'],
    ['Hình nón có bán kính đáy R = 5 cm và chiều cao h = 12 cm. Độ dài đường sinh l của hình nón là bao nhiêu cm?', 13, 'l = √(R² + h²) = √(5² + 12²) = 13 cm.'],
    ['Mặt cầu có bán kính R = 3 cm thì diện tích mặt cầu S = k·π (cm²), giá trị của k là bao nhiêu?', 36, 'S = 4πR² = 4 × 9 × π = 36π => k = 36.'],
    ['Mặt cầu có bán kính R = 5 cm thì diện tích mặt cầu S = k·π (cm²), giá trị của k là bao nhiêu?', 100, 'S = 4πR² = 4 × 25 × π = 100π => k = 100.'],
    ['Hình cầu có bán kính R = 3 cm thì thể tích hình cầu V = k·π (cm³), giá trị của k là bao nhiêu?', 36, 'V = 4/3 πR³ = 4/3 × 27 × π = 36π => k = 36.'],
    ['Hình cầu có bán kính R = 6 cm thì thể tích hình cầu V = k·π (cm³), giá trị của k là bao nhiêu?', 288, 'V = 4/3 × 216 × π = 288π => k = 288.'],
    ['Hình quạt tròn bán kính R = 6 cm ứng với cung 60° có diện tích S = k·π (cm²), giá trị của k là bao nhiêu?', 6, 'S = πR²n / 360 = π × 36 × 60 / 360 = 6π => k = 6.'],
    ['Hình quạt tròn bán kính R = 12 cm ứng với cung 90° có diện tích S = k·π (cm²), giá trị của k là bao nhiêu?', 36, 'S = 1/4 × π × 144 = 36π => k = 36.'],
    ['Cung tròn 120° của đường tròn bán kính R = 9 cm có độ dài l = k·π (cm), giá trị của k là bao nhiêu?', 6, 'l = πRn / 180 = π × 9 × 120 / 180 = 6π => k = 6.']
  ]
  for (const [q, ans, exp] of solidPiCases) {
    if (col.count('medium') < TARGET_NEW) col.addNumeric('medium', q, ans, exp)
  }

  // Trục căn thức, tiếp tuyến đường tròn, giao điểm Parabol và đường thẳng, hệ thức lượng tam giác vuông
  const extraMedG9: [string, number, string, string][] = [
    ['Rút gọn biểu thức: 4 / (√5 - 1) - √5 bằng bao nhiêu?', 1, '', '4(√5 + 1)/(5 - 1) - √5 = √5 + 1 - √5 = 1.'],
    ['Rút gọn biểu thức: 6 / (√7 - 1) - √7 bằng bao nhiêu?', 1, '', '6(√7 + 1)/6 - √7 = 1.'],
    ['Rút gọn biểu thức: √((3 - √5)²) + √5 bằng bao nhiêu?', 3, '', 'Vì 3 = √9 > √5 nên |3 - √5| + √5 = 3 - √5 + √5 = 3.'],
    ['Rút gọn biểu thức: √((√7 - 4)²) + √7 bằng bao nhiêu?', 4, '', 'Vì √7 < 4 nên |√7 - 4| + √7 = 4 - √7 + √7 = 4.'],
    ['Từ điểm M nằm ngoài đường tròn (O; 6 cm) biết OM = 10 cm, kẻ tiếp tuyến MA tới đường tròn (A là tiếp điểm). Độ dài đoạn tiếp tuyến MA là bao nhiêu cm?', 8, 'cm', 'MA ⊥ OA nên MA = √(OM² - OA²) = √(10² - 6²) = 8 cm.'],
    ['Từ điểm M nằm ngoài đường tròn (O; 5 cm) kẻ tiếp tuyến MA dài 12 cm. Khoảng cách OM bằng bao nhiêu cm?', 13, 'cm', 'OM = √(OA² + MA²) = √(5² + 12²) = 13 cm.'],
    ['Từ điểm M ngoài đường tròn (O) kẻ hai tiếp tuyến MA, MB (A, B là tiếp điểm). Biết góc AOB = 110°, số đo góc AMB bằng bao nhiêu độ?', 70, '°', 'Tứ giác MAOB có hai góc vuông tại A, B nên góc AMB = 180° - 110° = 70°.'],
    ['Từ điểm M ngoài (O) kẻ hai tiếp tuyến MA, MB tạo với nhau góc AMB = 60° và MA = 9 cm. Độ dài dây cung AB là bao nhiêu cm?', 9, 'cm', 'Tam giác MAB cân tại M (MA = MB) có góc M = 60° nên là tam giác đều => AB = MA = 9 cm.'],
    ['Cho tam giác ABC vuông tại A có cạnh huyền BC = 16 cm. Bán kính đường tròn ngoại tiếp tam giác ABC là bao nhiêu cm?', 8, 'cm', 'Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm cạnh huyền: R = BC / 2 = 8 cm.'],
    ['Cho tam giác đều cạnh 6 cm, bình phương bán kính đường tròn ngoại tiếp tam giác đều đó bằng bao nhiêu cm²?', 12, 'cm²', 'R = a√3 / 3 = 6√3 / 3 = 2√3 => R² = 12 cm².'],
    ['Hình vuông ABCD nội tiếp đường tròn bán kính R = 5 cm. Diện tích hình vuông ABCD bằng bao nhiêu cm²?', 50, 'cm²', 'Đường chéo hình vuông AC = 2R = 10 cm => diện tích hình vuông = AC² / 2 = 100 / 2 = 50 cm².'],
    ['Đường thẳng y = x + 2 cắt Parabol y = x² tại hai điểm phân biệt. Tổng hoành độ của hai giao điểm đó bằng bao nhiêu?', 1, '', 'Phương trình hoành độ giao điểm: x² - x - 2 = 0 => theo Viète x₁ + x₂ = 1.'],
    ['Đường thẳng y = 3x + 4 cắt Parabol y = x² tại hai điểm A và B. Tích hoành độ của hai giao điểm bằng bao nhiêu?', -4, '', 'x² - 3x - 4 = 0 => x₁ · x₂ = -4.'],
    ['Đường thẳng y = 2x + 3 cắt Parabol y = x² tại hai điểm có hoành độ x₁ < x₂. Giá trị của x₂ bằng bao nhiêu?', 3, '', 'x² - 2x - 3 = 0 <=> (x + 1)(x - 3) = 0 => x₂ = 3.'],
    ['Trong tam giác ABC vuông tại A có BC = 20 cm và góc B = 30°. Độ dài cạnh đối diện AC bằng bao nhiêu cm?', 10, 'cm', 'AC = BC · sin 30° = 20 × 1/2 = 10 cm.'],
    ['Trong tam giác ABC vuông tại A có BC = 18 cm và góc B = 60°. Độ dài cạnh kề AB bằng bao nhiêu cm?', 9, 'cm', 'AB = BC · cos 60° = 18 × 1/2 = 9 cm.'],
    ['Một chiếc thang dài 6 m dựa vào tường tạo với mặt đất một góc 60°. Chân thang cách chân tường bao nhiêu mét?', 3, 'm', 'Khoảng cách = 6 × cos 60° = 6 × 0,5 = 3 m.'],
    ['Tia nắng mặt trời tạo với mặt đất góc 45°. Một cột cờ có bóng trên mặt đất dài 11 m thì cột cờ cao bao nhiêu mét?', 11, 'm', 'Chiều cao h = 11 × tan 45° = 11 × 1 = 11 m.'],
    ['Cho ΔABC vuông tại A, đường cao AH. Biết AB = 6 cm, BC = 10 cm. Độ dài hình chiếu BH trên cạnh huyền bằng bao nhiêu? (Trả lời 10 × BH để được số nguyên)', 36, '', 'AB² = BH · BC => 36 = BH · 10 => 10 × BH = 36.'],
    ['Cho ΔABC vuông tại A, đường cao AH. Biết BH = 2 cm và BC = 8 cm. Độ dài cạnh AB bằng bao nhiêu cm?', 4, 'cm', 'Hệ thức lượng: AB² = BH · BC = 2 × 8 = 16 => AB = 4 cm.']
  ]
  for (const [q, ans, unit, exp] of extraMedG9) {
    if (col.count('medium') < TARGET_NEW) col.addNumeric('medium', q, ans, exp, unit, 1, -100)
  }

  // ============================================================================
  // HARD (Viète đối xứng & tham số m, lập hệ PT/PT bậc hai, bất đẳng thức AM-GM, bán kính nội tiếp r=(a+b-c)/2, xác suất 2 bước)
  // ============================================================================
  // Viète: tính x₁² + x₂², (x₁ - x₂)², x₁³ + x₂³
  const vietePairs: [number, number][] = [
    [5, 2], [6, 4], [7, 8], [4, -3], [5, -2], [6, 7],
    [3, -5], [8, 10], [5, 3], [7, 5], [6, -1], [4, 2]
  ]
  for (let i = 0; i < vietePairs.length; i++) {
    const [s, p] = vietePairs[i]
    if (s === 4 && p === 1) continue // seed
    const pSign = p >= 0 ? `+ ${p}` : `- ${Math.abs(p)}`
    const eq = `x² - ${s}x ${pSign} = 0`
    // Check Δ = s² - 4p > 0
    if (s * s - 4 * p <= 0) continue

    if (col.count('hard') < TARGET_NEW) {
      const sqSum = s * s - 2 * p
      col.addNumeric(
        'hard',
        `Cho phương trình ${eq} có hai nghiệm x₁, x₂. Giá trị của biểu thức x₁² + x₂² bằng bao nhiêu?`,
        sqSum,
        `Theo Viète: x₁ + x₂ = ${s}, x₁x₂ = ${p} => x₁² + x₂² = ${s}² - 2·(${p}) = ${sqSum}.`
      )
    }
    if (i < 8 && col.count('hard') < TARGET_NEW) {
      const diffSq = s * s - 4 * p
      col.addNumeric(
        'hard',
        `Cho phương trình ${eq} có hai nghiệm x₁, x₂. Giá trị của biểu thức (x₁ - x₂)² bằng bao nhiêu?`,
        diffSq,
        `(x₁ - x₂)² = (x₁ + x₂)² - 4x₁x₂ = ${s}² - 4·(${p}) = ${diffSq}.`
      )
    }
    if (i < 6 && col.count('hard') < TARGET_NEW) {
      const cubeSum = s * s * s - 3 * p * s
      col.addNumeric(
        'hard',
        `Cho phương trình ${eq} có hai nghiệm x₁, x₂. Giá trị của biểu thức x₁³ + x₂³ bằng bao nhiêu?`,
        cubeSum,
        `x₁³ + x₂³ = (x₁ + x₂)³ - 3x₁x₂(x₁ + x₂) = ${s}³ - 3·(${p})·${s} = ${cubeSum}.`
      )
    }
  }

  // Tham số m trong phương trình bậc hai (nghiệm kép, hai nghiệm trái dấu, thỏa hệ thức Viète)
  const paramQuadG9: [string, number, string][] = [
    ['Tìm giá trị dương của tham số m để phương trình x² - 2mx + 9 = 0 có nghiệm kép?', 3, "Δ' = m² - 9 = 0 => m = 3 (vì m > 0)."],
    ['Tìm giá trị dương của m để phương trình x² - 2mx + 16 = 0 có nghiệm kép?', 4, "Δ' = m² - 16 = 0 => m = 4 (m > 0)."],
    ['Tìm m để phương trình x² - 6x + m = 0 có nghiệm kép?', 9, "Δ' = 9 - m = 0 => m = 9."],
    ['Tìm m để phương trình x² + 8x + m - 1 = 0 có nghiệm kép?', 17, "Δ' = 16 - (m - 1) = 0 => m = 17."],
    ['Tìm m để phương trình x² - 5x + m = 0 có hai nghiệm x₁, x₂ thỏa mãn x₁² + x₂² = 13?', 6, 'x₁ + x₂ = 5, x₁x₂ = m => 25 - 2m = 13 => m = 6 (thỏa Δ = 25 - 24 = 1 > 0).'],
    ['Tìm m để phương trình x² - 6x + m = 0 có hai nghiệm x₁, x₂ thỏa mãn x₁² + x₂² = 20?', 8, '36 - 2m = 20 => m = 8 (thỏa Δ\' = 9 - 8 = 1 > 0).'],
    ['Tìm m để phương trình x² - 4x + m = 0 có hai nghiệm x₁, x₂ thỏa mãn x₁² + x₂² = 10?', 3, '16 - 2m = 10 => m = 3 (thỏa Δ\' = 4 - 3 = 1 > 0).'],
    ['Tìm m để phương trình x² - 7x + m = 0 có một nghiệm bằng 2. Khi đó nghiệm còn lại của phương trình bằng bao nhiêu?', 5, 'Theo Viète x₁ + x₂ = 7, biết x₁ = 2 nên nghiệm còn lại x₂ = 7 - 2 = 5 (m = 10).'],
    ['Phương trình x² - (m + 2)x + 2m = 0 luôn có một nghiệm cố định không phụ thuộc m là x = 2. Để nghiệm còn lại bằng 5 thì m bằng bao nhiêu?', 5, '(x - 2)(x - m) = 0 có hai nghiệm 2 và m => nghiệm còn lại bằng 5 khi m = 5.'],
    ['Tìm giá trị nguyên lớn nhất của m để phương trình x² - 2x + m - 3 = 0 có hai nghiệm phân biệt?', 3, "Δ' = 1 - (m - 3) = 4 - m > 0 <=> m < 4 => m nguyên lớn nhất là 3."],
    ['Tìm m để Parabol y = x² và đường thẳng y = 2x + m - 1 tiếp xúc với nhau (có đúng 1 điểm chung)?', 0, "Phương trình x² - 2x - m + 1 = 0 có nghiệm kép khi Δ' = 1 - (-m + 1) = m = 0."],
    ['Tìm m để Parabol y = x² và đường thẳng y = 4x + m tiếp xúc với nhau?', -4, "x² - 4x - m = 0 có Δ' = 4 + m = 0 => m = -4."]
  ]
  for (const [q, ans, exp] of paramQuadG9) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, '', 1, -100)
  }

  // Hệ thức lượng trong tam giác vuông & bán kính đường tròn nội tiếp tam giác vuông r = (a + b - c)/2
  const rightTriHard: [string, number, string, string][] = [
    ['Cho tam giác ABC vuông tại A, đường cao AH. Biết BH = 2 cm, CH = 8 cm. Độ dài đường cao AH bằng bao nhiêu cm?', 4, 'cm', 'AH² = BH · CH = 2 × 8 = 16 => AH = 4 cm.'],
    ['Cho tam giác ABC vuông tại A, đường cao AH. Biết BH = 3 cm, CH = 12 cm. Độ dài đường cao AH bằng bao nhiêu cm?', 6, 'cm', 'AH² = 3 × 12 = 36 => AH = 6 cm.'],
    ['Cho tam giác ABC vuông tại A, đường cao AH. Biết BH = 9 cm, CH = 16 cm. Độ dài cạnh góc vuông AB bằng bao nhiêu cm?', 15, 'cm', 'BC = 9 + 16 = 25 cm; AB² = BH · BC = 9 × 25 = 225 => AB = 15 cm.'],
    ['Cho tam giác ABC vuông tại A, đường cao AH. Biết BH = 4 cm, CH = 5 cm. Độ dài cạnh góc vuông AB bằng bao nhiêu cm?', 6, 'cm', 'BC = 9 cm; AB² = BH · BC = 4 × 9 = 36 => AB = 6 cm.'],
    ['Cho tam giác vuông có hai cạnh góc vuông là 6 cm và 8 cm. Bán kính r của đường tròn nội tiếp tam giác vuông đó là bao nhiêu cm?', 2, 'cm', 'Cạnh huyền c = 10 cm; bán kính nội tiếp r = (a + b - c) : 2 = (6 + 8 - 10) : 2 = 2 cm.'],
    ['Cho tam giác vuông có hai cạnh góc vuông là 5 cm và 12 cm. Bán kính r của đường tròn nội tiếp tam giác vuông đó là bao nhiêu cm?', 2, 'cm', 'Cạnh huyền c = 13 cm => r = (5 + 12 - 13) : 2 = 2 cm.'],
    ['Cho tam giác vuông có hai cạnh góc vuông là 8 cm và 15 cm. Bán kính r của đường tròn nội tiếp tam giác vuông đó là bao nhiêu cm?', 3, 'cm', 'Cạnh huyền c = 17 cm => r = (8 + 15 - 17) : 2 = 3 cm.'],
    ['Cho tam giác vuông có hai cạnh góc vuông là 9 cm và 12 cm. Bán kính r của đường tròn nội tiếp tam giác vuông đó là bao nhiêu cm?', 3, 'cm', 'Cạnh huyền c = 15 cm => r = (9 + 12 - 15) : 2 = 3 cm.'],
    ['Cho tam giác vuông có hai cạnh góc vuông là 7 cm và 24 cm. Bán kính r của đường tròn nội tiếp tam giác vuông đó là bao nhiêu cm?', 3, 'cm', 'Cạnh huyền c = 25 cm => r = (7 + 24 - 25) : 2 = 3 cm.'],
    ['Cho hai đường tròn (O; 9 cm) và (O\'; 4 cm) tiếp xúc ngoài với nhau tại A. Một tiếp tuyến chung ngoài BC (B ∈ (O), C ∈ (O\')) có độ dài đoạn BC bằng bao nhiêu cm?', 12, 'cm', 'OO\' = 9 + 4 = 13 cm, hiệu bán kính = 9 - 4 = 5 cm => BC = √(13² - 5²) = 12 cm.'],
    ['Cho hai đường tròn (O; 8 cm) và (O\'; 2 cm) tiếp xúc ngoài. Độ dài đoạn tiếp tuyến chung ngoài BC (B, C là tiếp điểm) bằng bao nhiêu cm?', 8, 'cm', 'BC = 2√(R·r) = 2√(8 × 2) = 8 cm (hoặc √(10² - 6²) = 8 cm).']
  ]

  for (const [q, ans, unit, exp] of rightTriHard) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, unit)
  }

  // Bài toán lập hệ phương trình / PT bậc hai, Bất đẳng thức AM-GM (Cauchy), căn thức lồng nhau, xác suất 2 bước
  const moreHardG9: [string, number, string, string][] = [
    ['Hai vòi nước cùng chảy vào một bể cạn thì sau 12 giờ đầy bể. Nếu vòi 1 chảy một mình hết 20 giờ mới đầy bể thì vòi 2 chảy một mình bao nhiêu giờ sẽ đầy bể?', 30, 'giờ', '1/20 + 1/y = 1/12 => 1/y = 1/12 - 1/20 = 2/60 = 1/30 => y = 30 giờ.'],
    ['Hai đội công nhân cùng làm một công việc thì xong trong 6 ngày. Nếu làm riêng, đội 1 hoàn thành xong trong 10 ngày. Hỏi đội 2 làm riêng một mình thì bao nhiêu ngày xong?', 15, 'ngày', '1/10 + 1/y = 1/6 => 1/y = 1/6 - 1/10 = 1/15 => y = 15 ngày.'],
    ['Hai vòi nước cùng chảy vào bể rỗng sau 4 giờ thì đầy. Biết nếu chảy riêng thì vòi 1 đầy bể nhanh hơn vòi 2 là 6 giờ. Hỏi vòi 1 chảy một mình mấy giờ đầy bể?', 6, 'giờ', '1/x + 1/(x + 6) = 1/4 => 4(2x + 6) = x(x + 6) => x² - 2x - 24 = 0 => x = 6 giờ.'],
    ['Một mảnh đất hình chữ nhật có chu vi 56 m và diện tích 192 m². Chiều dài của mảnh đất đó là bao nhiêu mét?', 16, 'm', 'Tổng hai cạnh = 28 m, tích = 192 => nghiệm của t² - 28t + 192 = 0 là 12 và 16 => chiều dài là 16 m.'],
    ['Một mảnh đất hình chữ nhật có chu vi 46 m và độ dài đường chéo là 17 m. Diện tích mảnh đất đó là bao nhiêu m²?', 120, 'm²', 'a + b = 23 và a² + b² = 289 => 2ab = 23² - 289 = 529 - 289 = 240 => S = ab = 120 m².'],
    ['Một phòng họp có 120 ghế xếp đều thành các dãy. Nếu thêm 2 dãy và mỗi dãy bớt 3 ghế thì số ghế vẫn không đổi. Ban đầu phòng họp có bao nhiêu dãy ghế?', 8, 'dãy', 'Gọi số dãy là x: 120/x - 120/(x + 2) = 3 => 240 = 3x(x + 2) => x² + 2x - 80 = 0 => x = 8 dãy.'],
    ['Hai số tự nhiên dương hơn kém nhau 5 đơn vị và tích của chúng bằng 150. Số lớn là bao nhiêu?', 15, '', 'x(x - 5) = 150 => x² - 5x - 150 = 0 => x = 15.'],
    ['Tìm một số có hai chữ số biết tổng hai chữ số bằng 9 và nếu đổi chỗ hai chữ số cho nhau thì được số mới lớn hơn số cũ 27 đơn vị?', 36, '', 'a + b = 9 và (10b + a) - (10a + b) = 27 => b - a = 3 => a = 3, b = 6 => số ban đầu là 36.'],
    ['Tìm một số có hai chữ số biết tổng hai chữ số bằng 11 và nếu đổi chỗ hai chữ số cho nhau thì số mới nhỏ hơn số cũ 45 đơn vị?', 83, '', 'a + b = 11 và 9(a - b) = 45 => a - b = 5 => a = 8, b = 3 => số đó là 83.'],
    ['Trong bãi xe có cả xe máy (2 bánh) và ô tô (4 bánh), đếm được tổng cộng 35 chiếc xe và 100 bánh xe. Trong bãi có bao nhiêu chiếc ô tô?', 15, 'chiếc', 'x + y = 35 và 2x + 4y = 100 => 2y = 30 => có 15 ô tô (và 20 xe máy).'],
    ['Trong giỏ có tổng cộng 30 con vừa gà vừa thỏ, đếm được tất cả 84 cái chân. Hỏi trong giỏ có bao nhiêu con thỏ?', 12, 'con', 'x + y = 30 và 2x + 4y = 84 => 2y = 24 => có 12 con thỏ.'],
    ['Với x > 0, giá trị nhỏ nhất của biểu thức P = x + 9/x bằng bao nhiêu?', 6, '', 'Theo bất đẳng thức AM-GM (Cauchy): x + 9/x ≥ 2√(x · 9/x) = 6 (đạt khi x = 3).'],
    ['Với x > 0, giá trị nhỏ nhất của biểu thức P = x + 16/x bằng bao nhiêu?', 8, '', 'Theo AM-GM: x + 16/x ≥ 2√16 = 8 (đạt khi x = 4).'],
    ['Với x > 0, giá trị nhỏ nhất của biểu thức P = 4x + 9/x bằng bao nhiêu?', 12, '', 'Theo AM-GM: 4x + 9/x ≥ 2√(4x · 9/x) = 2 × 6 = 12 (đạt khi x = 1,5).'],
    ['Với x > 1, giá trị nhỏ nhất của biểu thức Q = x + 4/(x - 1) bằng bao nhiêu?', 5, '', 'Q = (x - 1) + 4/(x - 1) + 1 ≥ 2√4 + 1 = 5 (đạt khi x = 3).'],
    ['Với x > 2, giá trị nhỏ nhất của biểu thức Q = x + 25/(x - 2) bằng bao nhiêu?', 12, '', 'Q = (x - 2) + 25/(x - 2) + 2 ≥ 2·5 + 2 = 12 (đạt khi x = 7).'],
    ['Giá trị lớn nhất của biểu thức M = √(x - 1) + √(5 - x) (với 1 ≤ x ≤ 5) có bình phương M² bằng bao nhiêu?', 8, '', 'M² = (x - 1 + 5 - x) + 2√((x - 1)(5 - x)) ≤ 4 + (x - 1 + 5 - x) = 8 (đạt khi x = 3).'],
    ['Rút gọn biểu thức căn lồng nhau: √(4 + 2√3) - √3 bằng bao nhiêu?', 1, '', '√(4 + 2√3) = √((√3 + 1)²) = √3 + 1 => trừ √3 bằng 1.'],
    ['Rút gọn biểu thức căn lồng nhau: √(7 + 4√3) - √3 bằng bao nhiêu?', 2, '', '7 + 4√3 = (2 + √3)² => √(7 + 4√3) - √3 = 2 + √3 - √3 = 2.'],
    ['Rút gọn biểu thức: √(9 - 4√5) + 2 - √5 bằng bao nhiêu?', 0, '', '9 - 4√5 = (√5 - 2)² (vì √5 > 2) => (√5 - 2) + 2 - √5 = 0.'],
    ['Rút gọn biểu thức: √(6 + 2√5) + √(6 - 2√5) chia cho √5 bằng bao nhiêu?', 2, '', '(√5 + 1) + (√5 - 1) = 2√5 => chia cho √5 được 2.'],
    ['Rút gọn tổng trục căn thức liên tiếp: S = 1/(√1 + √2) + 1/(√2 + √3) + ... + 1/(√15 + √16) bằng bao nhiêu?', 3, '', 'Trục căn thức: 1/(√k + √(k+1)) = √(k+1) - √k => S = √16 - √1 = 4 - 1 = 3.'],
    ['Rút gọn tổng: S = 1/(√1 + √2) + 1/(√2 + √3) + ... + 1/(√24 + √25) bằng bao nhiêu?', 4, '', 'Khử liên tiếp được S = √25 - √1 = 5 - 1 = 4.'],
    ['Rút gọn tổng: S = 1/(√4 + √5) + 1/(√5 + √6) + ... + 1/(√35 + √36) bằng bao nhiêu?', 4, '', 'Khử liên tiếp được S = √36 - √4 = 6 - 2 = 4.'],
    ['Gieo đồng thời hai con xúc xắc cân đối. Số kết quả thuận lợi của biến cố "Tổng số chấm xuất hiện trên hai con xúc xắc bằng 7" là bao nhiêu?', 6, 'kết quả', 'Gồm 6 cặp: (1;6), (2;5), (3;4), (4;3), (5;2), (6;1).'],
    ['Gieo đồng thời hai con xúc xắc cân đối. Không gian mẫu của phép thử có tất cả bao nhiêu phần tử?', 36, 'phần tử', '6 × 6 = 36 kết quả đồng khả năng.'],
    ['Gieo đồng thời hai con xúc xắc cân đối. Số kết quả thuận lợi để "Hai con xúc xắc xuất hiện cùng số chấm" là bao nhiêu?', 6, 'kết quả', 'Gồm (1;1), (2;2), (3;3), (4;4), (5;5), (6;6) — có 6 kết quả.'],
    ['Chọn ngẫu nhiên đồng thời 2 học sinh từ một nhóm gồm 5 học sinh để trực nhật. Không gian mẫu có bao nhiêu cách chọn?', 10, 'cách', 'Số cặp không phân biệt thứ tự từ 5 bạn là 5 × 4 : 2 = 10 cách.'],
    ['Từ đỉnh một ngọn hải đăng cao 30 m so với mặt nước biển, người quan sát nhìn thấy một chiếc thuyền dưới góc hạ 30°. Khoảng cách ngang từ chân hải đăng đến thuyền xấp xỉ 30√3 m; bình phương khoảng cách đó bằng bao nhiêu m²?', 2700, 'm²', 'd = 30 · cot 30° = 30√3 m => d² = 900 × 3 = 2 700 m².'],
    ['Đổ đầy nước vào một chiếc phễu hình nón bán kính R = 6 cm, chiều cao h = 12 cm rồi rót toàn bộ sang một cốc hình trụ có cùng bán kính đáy R = 6 cm. Chiều cao cột nước trong cốc hình trụ là bao nhiêu cm?', 4, 'cm', 'V_nón = 1/3 πR²h = πR² · (h/3), nên sang hình trụ cùng đáy R mực nước cao 12 : 3 = 4 cm.'],
    ['Nấu chảy một quả cầu kim loại bán kính R = 3 cm để đúc thành một hình nón có bán kính đáy r = 3 cm. Chiều cao của hình nón đúc được là bao nhiêu cm?', 12, 'cm', '4/3 π·3³ = 1/3 π·3²·h => 4 × 3 = h => h = 12 cm.'],
    ['Cho tam giác vuông có hai cạnh góc vuông 3 cm và 4 cm quay một vòng quanh cạnh góc vuông 4 cm tạo thành hình nón. Thể tích hình nón tạo thành bằng k·π (cm³), giá trị của k là bao nhiêu?', 12, '', 'Quay quanh cạnh 4 cm thì h = 4 cm, R = 3 cm => V = 1/3 π · 3² · 4 = 12π => k = 12.'],
    ['Quay hình chữ nhật ABCD có AB = 5 cm, AD = 7 cm một vòng quanh cạnh AD cố định ta được hình trụ có thể tích V = k·π (cm³). Giá trị của k là bao nhiêu?', 175, '', 'Quay quanh AD = 7 cm nên h = 7 cm, R = AB = 5 cm => V = π · 25 · 7 = 175π => k = 175.'],
    ['Cho Parabol (P): y = x² và đường thẳng (d): y = x + 6 cắt nhau tại A và B (với hoành độ x_A < x_B). Diện tích tam giác OAB (O là gốc tọa độ) bằng bao nhiêu?', 15, '', 'x² - x - 6 = 0 => A(-2; 4), B(3; 9); (d) cắt Oy tại C(0; 6) => S_OAB = S_OAC + S_OBC = 1/2·6·2 + 1/2·6·3 = 6 + 9 = 15.']
  ]
  for (const [q, ans, unit, exp] of moreHardG9) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, unit, 1, -100)
  }

  // Top-off easy (+18), medium (+15), hard (+16) to guarantee exact 96 new + 4 seed = 100 per difficulty
  for (const arc of [24, 32, 36, 44, 48, 56, 64, 72, 76, 84, 96, 104, 116, 124, 136, 144, 156, 160]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric(
        'easy',
        `Trong một đường tròn, góc ở tâm chắn cung ${arc}° thì góc nội tiếp cùng chắn cung đó có số đo bao nhiêu độ?`,
        arc / 2,
        `Góc nội tiếp bằng nửa số đo góc ở tâm cùng chắn một cung: ${arc}° : 2 = ${arc / 2}°.`,
        '°',
        2,
        1
      )
    }
  }

  for (const [R, h] of [[2, 5], [2, 9], [3, 6], [3, 9], [4, 7], [4, 9], [5, 4], [5, 6], [6, 4], [6, 7], [7, 3], [7, 5], [8, 3], [8, 5], [9, 2]]) {
    if (col.count('medium') < TARGET_NEW) {
      const kVal = R * R * h
      col.addNumeric(
        'medium',
        `Tính hệ số k trong công thức thể tích V = k·π (cm³) của hình trụ có bán kính đáy R = ${R} cm và chiều cao h = ${h} cm?`,
        kVal,
        `V = πR²h = π × ${R}² × ${h} = ${kVal}π => k = ${kVal}.`
      )
    }
  }

  for (const kSq of [4, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 400]) {
    if (col.count('hard') < TARGET_NEW) {
      const rootK = Math.sqrt(kSq)
      col.addNumeric(
        'hard',
        `Với mọi số thực dương x > 0, giá trị nhỏ nhất của biểu thức P = x + ${kSq}/x bằng bao nhiêu?`,
        2 * rootK,
        `Áp dụng bất đẳng thức AM-GM (Cauchy): x + ${kSq}/x ≥ 2√(x · ${kSq}/x) = 2 × ${rootK} = ${2 * rootK} (đạt tại x = ${rootK}).`
      )
    }
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade9Questions()
