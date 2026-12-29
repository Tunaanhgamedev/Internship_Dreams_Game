import { toanQuestions } from './seed'
import { GradeQuestionCollector, formatViDecimal } from './helpers'
import type { Question } from '../types'

function buildGrade5Questions(): readonly Question[] {
  const reserved = toanQuestions.filter(q => q.grade === 5).map(q => q.question)
  const col = new GradeQuestionCollector(5, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 5)

  // ============================================================================
  // EASY (Số thập phân, cộng trừ thập phân, nhân chia 10/100/1000, tỉ số %, đổi đơn vị ha/km²/m³/dm³/lít)
  // ============================================================================
  // Đổi phân số sang số thập phân
  const fracToDec: [number, number, number][] = [
    [1, 2, 1], [1, 4, 2], [1, 5, 1], [2, 5, 1], [3, 5, 1], [4, 5, 1],
    [1, 8, 3], [3, 8, 3], [5, 8, 3], [7, 8, 3], [9, 10, 1], [17, 20, 2],
    [7, 25, 2], [13, 25, 2], [9, 50, 2], [37, 100, 2], [6, 5, 1], [9, 4, 2]
  ]
  for (const [num, den, decs] of fracToDec) {
    if (col.count('easy') < TARGET_NEW) {
      const val = num / den
      col.addDecimal(
        'easy',
        `Viết phân số ${num}/${den} dưới dạng số thập phân ta được:`,
        val,
        decs,
        `Lấy ${num} : ${den} = ${formatViDecimal(val, decs)}.`,
        '',
        0.25
      )
    }
  }

  // Cộng và trừ số thập phân
  const decAddSubs: [number, number, boolean][] = [
    [3.6, 2.8, true], [12.4, 5.35, true], [7.25, 4.75, true], [15.8, 6.45, true], [0.75, 1.5, true],
    [24.3, 11.68, true], [8.05, 3.9, true], [19.6, 4.4, true], [31.25, 8.5, true], [6.48, 9.52, true],
    [9.4, 3.7, false], [15.2, 6.85, false], [20.5, 8.25, false], [10, 3.65, false], [18.75, 9.5, false],
    [32.6, 14.8, false], [45, 12.4, false], [27.35, 15.6, false], [14.8, 7.95, false], [50.2, 19.7, false]
  ]
  for (const [a, b, isAdd] of decAddSubs) {
    if (col.count('easy') < TARGET_NEW) {
      const res = Number((isAdd ? a + b : a - b).toFixed(2))
      col.addDecimal(
        'easy',
        `Tính: ${formatViDecimal(a)} ${isAdd ? '+' : '-'} ${formatViDecimal(b)} = ?`,
        res,
        2,
        `Đặt dấu phẩy thẳng cột rồi ${isAdd ? 'cộng' : 'trừ'}: kết quả bằng ${formatViDecimal(res)}.`,
        '',
        0.5
      )
    }
  }

  // Nhân chia nhẩm với 10, 100, 1 000, 0,1, 0,01
  const shiftOps: [string, number, number, string][] = [
    ['Tính nhẩm: 3,45 × 10 = ?', 34.5, 1, 'Nhân với 10 chuyển dấu phẩy sang phải 1 chữ số: 34,5.'],
    ['Tính nhẩm: 0,728 × 100 = ?', 72.8, 1, 'Nhân với 100 chuyển dấu phẩy sang phải 2 chữ số: 72,8.'],
    ['Tính nhẩm: 4,06 × 100 = ?', 406, 0, 'Chuyển dấu phẩy sang phải 2 chữ số: 406.'],
    ['Tính nhẩm: 1,235 × 1 000 = ?', 1235, 0, 'Chuyển dấu phẩy sang phải 3 chữ số: 1 235.'],
    ['Tính nhẩm: 48,5 : 10 = ?', 4.85, 2, 'Chia cho 10 chuyển dấu phẩy sang trái 1 chữ số: 4,85.'],
    ['Tính nhẩm: 360 : 100 = ?', 3.6, 1, 'Chia cho 100 chuyển dấu phẩy sang trái 2 chữ số: 3,6.'],
    ['Tính nhẩm: 75 : 10 = ?', 7.5, 1, '75 : 10 = 7,5.'],
    ['Tính nhẩm: 12,5 × 0,1 = ?', 1.25, 2, 'Nhân với 0,1 chuyển dấu phẩy sang trái 1 chữ số: 1,25.'],
    ['Tính nhẩm: 240 × 0,01 = ?', 2.4, 1, 'Nhân với 0,01 chuyển dấu phẩy sang trái 2 chữ số: 2,4.'],
    ['Tính nhẩm: 6,5 : 0,1 = ?', 65, 0, 'Chia cho 0,1 tương đương nhân với 10: 6,5 × 10 = 65.'],
    ['Tính nhẩm: 3,2 : 0,01 = ?', 320, 0, 'Chia cho 0,01 tương đương nhân với 100: 3,2 × 100 = 320.'],
    ['Tính nhẩm: 0,45 : 0,01 = ?', 45, 0, 'Chuyển dấu phẩy sang phải 2 chữ số được 45.']
  ]
  for (const [q, val, decs, exp] of shiftOps) {
    if (col.count('easy') < TARGET_NEW) col.addDecimal('easy', q, val, decs, exp)
  }

  // Tỉ số phần trăm cơ bản
  const pctOfNum: [number, number][] = [
    [10, 250], [15, 200], [25, 160], [30, 120], [40, 85], [50, 96], [60, 150],
    [75, 80], [20, 350], [5, 400], [12, 250], [35, 200], [80, 125], [45, 200]
  ]
  for (const [pct, num] of pctOfNum) {
    if (col.count('easy') < TARGET_NEW) {
      const ans = (num * pct) / 100
      col.addNumeric('easy', `Tính ${pct}% của ${num} là bao nhiêu?`, ans, `${num} × ${pct} : 100 = ${ans}.`)
    }
  }

  const ratioPct: [number, number][] = [
    [12, 48], [18, 90], [24, 80], [35, 100], [27, 60], [36, 72], [42, 120], [16, 40], [63, 90], [48, 60]
  ]
  for (const [a, b] of ratioPct) {
    if (col.count('easy') < TARGET_NEW) {
      const pct = (a / b) * 100
      col.addNumeric('easy', `Tỉ số phần trăm của ${a} và ${b} là bao nhiêu phần trăm?`, pct, `${a} : ${b} = ${formatViDecimal(a / b, 2)} = ${pct}%.`, '%')
    }
  }

  // Đổi đơn vị ha, km², m³, dm³, cm³, lít
  const unitG5Easy: [string, number, string, string][] = [
    ['Đổi đơn vị diện tích: 1 ha (héc-ta) bằng bao nhiêu mét vuông?', 10000, 'm²', '1 ha = 1 hm² = 10 000 m².'],
    ['Đổi đơn vị diện tích: 3 ha bằng bao nhiêu mét vuông?', 30000, 'm²', '3 × 10 000 = 30 000 m².'],
    ['Đổi đơn vị diện tích: 1/2 ha bằng bao nhiêu mét vuông?', 5000, 'm²', '10 000 : 2 = 5 000 m².'],
    ['Đổi đơn vị diện tích: 2 km² bằng bao nhiêu héc-ta (ha)?', 200, 'ha', '1 km² = 100 ha nên 2 km² = 200 ha.'],
    ['Đổi đơn vị diện tích: 50 000 m² bằng bao nhiêu héc-ta?', 5, 'ha', '50 000 : 10 000 = 5 ha.'],
    ['Đổi đơn vị thể tích: 1 m³ bằng bao nhiêu dm³?', 1000, 'dm³', '1 m³ = 1 000 dm³.'],
    ['Đổi đơn vị thể tích: 4 m³ bằng bao nhiêu dm³?', 4000, 'dm³', '4 × 1 000 = 4 000 dm³.'],
    ['Đổi đơn vị thể tích: 2 dm³ bằng bao nhiêu cm³?', 2000, 'cm³', '1 dm³ = 1 000 cm³ nên 2 dm³ = 2 000 cm³.'],
    ['Đổi đơn vị dung tích: 15 dm³ bằng bao nhiêu lít?', 15, 'lít', '1 dm³ = 1 lít nên 15 dm³ = 15 lít.'],
    ['Đổi đơn vị thời gian: 1,5 giờ bằng bao nhiêu phút?', 90, 'phút', '1,5 × 60 = 90 phút.'],
    ['Đổi đơn vị thời gian: 2,5 giờ bằng bao nhiêu phút?', 150, 'phút', '2,5 × 60 = 150 phút.'],
    ['Đổi đơn vị thời gian: 0,75 giờ bằng bao nhiêu phút?', 45, 'phút', '0,75 × 60 = 45 phút.'],
    ['Chữ số 8 trong số thập phân 24,583 thuộc hàng nào? (Chọn mẫu số phân số thập phân tương ứng: phần trăm = 100)', 100, '', 'Chữ số 8 đứng thứ hai sau dấu phẩy nên thuộc hàng phần trăm (1/100).'],
    ['Phần nguyên của số thập phân 135,79 là số nào?', 135, '', 'Phần đứng bên trái dấu phẩy là phần nguyên: 135.']
  ]
  for (const [q, ans, unit, exp] of unitG5Easy) {
    if (col.count('easy') < TARGET_NEW) col.addNumeric('easy', q, ans, exp, unit)
  }
  // Bổ sung vài câu thập phân đổi đơn vị để tròn 96 câu easy
  for (const [m, cm] of [[4, 5], [7, 25], [12, 8], [3, 60], [9, 4], [15, 50], [6, 75], [8, 2]]) {
    if (col.count('easy') < TARGET_NEW) {
      const val = m + cm / 100
      col.addDecimal(
        'easy',
        `Viết số đo ${m} m ${cm} cm dưới dạng số thập phân có đơn vị mét:`,
        val,
        2,
        `${cm} cm = ${formatViDecimal(cm / 100, 2)} m, cộng với ${m} m được ${formatViDecimal(val, 2)} m.`,
        'm',
        0.1
      )
    }
  }

  // ============================================================================
  // MEDIUM (Nhân chia thập phân, diện tích tam giác/hình thang, chu vi & diện tích hình tròn, s=v×t, Sxq/Stp)
  // ============================================================================
  // Nhân và chia hai số thập phân
  const decMulDiv: [number, number, boolean][] = [
    [2.5, 3.6, true], [4.2, 1.5, true], [3.5, 2.4, true], [6.4, 1.25, true], [7.5, 0.8, true],
    [1.6, 4.5, true], [5.2, 2.5, true], [8.4, 0.5, true], [3.25, 4, true], [2.75, 8, true],
    [15.6, 1.2, false], [19.5, 1.5, false], [21.6, 1.8, false], [14.4, 0.6, false], [22.5, 2.5, false],
    [18.2, 1.4, false], [31.5, 3.5, false], [28.8, 1.6, false], [13.5, 0.45, false], [42, 1.75, false]
  ]
  for (const [a, b, isMul] of decMulDiv) {
    if (col.count('medium') < TARGET_NEW) {
      const res = Number((isMul ? a * b : a / b).toFixed(2))
      col.addDecimal(
        'medium',
        `Tính: ${formatViDecimal(a)} ${isMul ? '×' : ':'} ${formatViDecimal(b)} = ?`,
        res,
        2,
        `Thực hiện phép ${isMul ? 'nhân' : 'chia'} số thập phân ta được kết quả ${formatViDecimal(res)}.`,
        '',
        0.5
      )
    }
  }

  // Diện tích hình tam giác (a × h : 2)
  const triCases: [number, number][] = [
    [14, 9], [16, 11], [18, 7], [20, 13], [24, 9], [15, 12], [22, 8], [25, 12], [30, 11], [28, 15]
  ]
  for (const [base, h] of triCases) {
    if (col.count('medium') < TARGET_NEW) {
      const area = (base * h) / 2
      col.addNumeric(
        'medium',
        `Hình tam giác có độ dài đáy ${base} cm và chiều cao ${h} cm. Diện tích hình tam giác đó là bao nhiêu cm²?`,
        area,
        `Diện tích tam giác = (${base} × ${h}) : 2 = ${area} cm².`,
        'cm²'
      )
    }
  }

  // Diện tích hình thang ((a + b) × h : 2)
  const trapCases: [number, number, number][] = [
    [12, 8, 6], [15, 9, 8], [18, 12, 10], [20, 14, 7], [22, 16, 9],
    [25, 15, 11], [16, 10, 12], [24, 18, 8], [30, 20, 14], [19, 11, 9]
  ]
  for (const [a, b, h] of trapCases) {
    if (col.count('medium') < TARGET_NEW) {
      const area = ((a + b) * h) / 2
      col.addNumeric(
        'medium',
        `Hình thang có đáy lớn ${a} cm, đáy bé ${b} cm và chiều cao ${h} cm. Diện tích hình thang là bao nhiêu cm²?`,
        area,
        `Diện tích hình thang = (${a} + ${b}) × ${h} : 2 = ${area} cm².`,
        'cm²'
      )
    }
  }

  // Chu vi và diện tích hình tròn (lấy π = 3,14)
  for (const r of [2, 3, 4, 6, 8, 10]) {
    if (col.count('medium') < TARGET_NEW) {
      const c = Number((2 * 3.14 * r).toFixed(2))
      col.addDecimal(
        'medium',
        `Hình tròn có bán kính r = ${r} cm (lấy π = 3,14). Chu vi của hình tròn là bao nhiêu cm?`,
        c,
        2,
        `Chu vi C = 2 × 3,14 × ${r} = ${formatViDecimal(c, 2)} cm.`,
        'cm',
        3.14
      )
    }
    if (col.count('medium') < TARGET_NEW) {
      const s = Number((3.14 * r * r).toFixed(2))
      col.addDecimal(
        'medium',
        `Hình tròn có bán kính r = ${r} cm (lấy π = 3,14). Diện tích của hình tròn là bao nhiêu cm²?`,
        s,
        2,
        `Diện tích S = 3,14 × ${r} × ${r} = ${formatViDecimal(s, 2)} cm².`,
        'cm²',
        3.14
      )
    }
  }

  // Toán chuyển động đều 1 vật (s = v × t, v = s : t, t = s : v)
  const motionOne: [string, number, string, string][] = [
    ['Một xe máy đi với vận tốc 40 km/giờ trong 3 giờ. Quãng đường xe máy đi được là bao nhiêu km?', 120, 'km', 's = 40 × 3 = 120 km.'],
    ['Một ô tô chạy đều với vận tốc 54 km/giờ trong 1 giờ 30 phút. Quãng đường ô tô đi được là bao nhiêu km?', 81, 'km', '1 giờ 30 phút = 1,5 giờ. Quãng đường s = 54 × 1,5 = 81 km.'],
    ['Một người đi xe đạp với vận tốc 14 km/giờ trong 2 giờ 30 phút. Quãng đường đi được là bao nhiêu km?', 35, 'km', '2 giờ 30 phút = 2,5 giờ; s = 14 × 2,5 = 35 km.'],
    ['Một ca nô đi với vận tốc 24 km/giờ trong 1 giờ 15 phút. Quãng đường ca nô đi được là bao nhiêu km?', 30, 'km', '1 giờ 15 phút = 1,25 giờ; s = 24 × 1,25 = 30 km.'],
    ['Một tàu hỏa đi hết quãng đường 180 km trong 4 giờ. Vận tốc của tàu hỏa là bao nhiêu km/giờ?', 45, 'km/giờ', 'v = 180 : 4 = 45 km/giờ.'],
    ['Một ô tô đi quãng đường 135 km hết 2 giờ 15 phút. Vận tốc của ô tô là bao nhiêu km/giờ?', 60, 'km/giờ', '2 giờ 15 phút = 2,25 giờ; v = 135 : 2,25 = 60 km/giờ.'],
    ['Một vận động viên chạy 400 m hết 50 giây. Vận tốc chạy của vận động viên là bao nhiêu m/giây?', 8, 'm/giây', 'v = 400 : 50 = 8 m/giây.'],
    ['Một xe khách đi quãng đường 165 km với vận tốc 55 km/giờ. Thời gian xe đi hết quãng đường là mấy giờ?', 3, 'giờ', 't = 165 : 55 = 3 giờ.'],
    ['Một người đi bộ quãng đường 10 km với vận tốc 4 km/giờ thì mất bao nhiêu phút?', 150, 'phút', 't = 10 : 4 = 2,5 giờ = 150 phút.'],
    ['Một con ong bay với vận tốc 2,5 m/giây trong 40 giây thì bay được quãng đường bao nhiêu mét?', 100, 'm', 's = 2,5 × 40 = 100 m.']
  ]
  for (const [q, ans, unit, exp] of motionOne) {
    if (col.count('medium') < TARGET_NEW) col.addNumeric('medium', q, ans, exp, unit)
  }

  // Diện tích xung quanh & toàn phần hình lập phương, hình hộp chữ nhật
  for (const a of [3, 5, 6, 7, 8, 9, 10]) {
    if (col.count('medium') < TARGET_NEW) {
      col.addNumeric(
        'medium',
        `Hình lập phương có cạnh ${a} cm. Diện tích xung quanh của hình lập phương là bao nhiêu cm²?`,
        4 * a * a,
        `Diện tích xung quanh = (${a} × ${a}) × 4 = ${4 * a * a} cm².`,
        'cm²'
      )
    }
    if (col.count('medium') < TARGET_NEW) {
      col.addNumeric(
        'medium',
        `Hình lập phương có cạnh ${a} cm. Diện tích toàn phần của hình lập phương là bao nhiêu cm²?`,
        6 * a * a,
        `Diện tích toàn phần = (${a} × ${a}) × 6 = ${6 * a * a} cm².`,
        'cm²'
      )
    }
  }

  const boxSurface: [number, number, number][] = [
    [6, 4, 3], [8, 5, 4], [10, 6, 5], [7, 5, 3], [9, 6, 4], [12, 8, 5], [5, 4, 2], [11, 7, 4], [15, 10, 6], [8, 6, 5]
  ]
  for (const [l, w, h] of boxSurface) {
    if (col.count('medium') < TARGET_NEW) {
      const sxq = 2 * (l + w) * h
      col.addNumeric(
        'medium',
        `Hình hộp chữ nhật có chiều dài ${l} cm, chiều rộng ${w} cm, chiều cao ${h} cm. Diện tích xung quanh của hình hộp là bao nhiêu cm²?`,
        sxq,
        `Diện tích xung quanh = (${l} + ${w}) × 2 × ${h} = ${sxq} cm².`,
        'cm²'
      )
    }
    if (col.count('medium') < TARGET_NEW) {
      const stp = 2 * (l + w) * h + 2 * l * w
      col.addNumeric(
        'medium',
        `Hình hộp chữ nhật dài ${l} cm, rộng ${w} cm, cao ${h} cm. Diện tích toàn phần của hình hộp là bao nhiêu cm²?`,
        stp,
        `Stp = Sxq + 2 × S_đáy = ${2 * (l + w) * h} + ${2 * l * w} = ${stp} cm².`,
        'cm²'
      )
    }
  }

  // ============================================================================
  // HARD (Thể tích hình hộp/lập phương & bể nước, chuyển động ngược/cùng chiều, bài toán % nâng cao, hình học ngược)
  // ============================================================================
  // Thể tích hình lập phương & hình hộp chữ nhật
  for (const a of [3, 5, 6, 7, 8, 9, 10, 11, 12]) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric(
        'hard',
        `Hình lập phương có cạnh ${a} cm. Thể tích của hình lập phương đó là bao nhiêu cm³?`,
        a * a * a,
        `Thể tích V = ${a} × ${a} × ${a} = ${a * a * a} cm³.`,
        'cm³'
      )
    }
  }

  const boxVol: [number, number, number][] = [
    [8, 5, 4], [10, 6, 5], [12, 5, 4], [9, 6, 5], [15, 8, 6], [14, 5, 3], [11, 8, 5], [20, 12, 5], [16, 10, 4], [7, 6, 5]
  ]
  for (const [l, w, h] of boxVol) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric(
        'hard',
        `Hình hộp chữ nhật có chiều dài ${l} dm, chiều rộng ${w} dm và chiều cao ${h} dm. Thể tích hình hộp là bao nhiêu dm³?`,
        l * w * h,
        `Thể tích V = ${l} × ${w} × ${h} = ${l * w * h} dm³.`,
        'dm³'
      )
    }
  }

  // Chuyển động ngược chiều gặp nhau
  const meetCases: [number, number, number][] = [
    [35, 45, 160], [40, 50, 270], [38, 42, 200], [45, 55, 250], [36, 54, 135],
    [12, 14, 52], [42, 48, 225], [30, 45, 150], [44, 56, 300], [28, 32, 150]
  ]
  for (const [v1, v2, dist] of meetCases) {
    if (v1 === 40 && v2 === 50 && dist === 180) continue // seed
    if (col.count('hard') < TARGET_NEW) {
      const t = dist / (v1 + v2)
      col.addDecimal(
        'hard',
        `Hai xe xuất phát cùng lúc đi ngược chiều nhau từ hai bến cách nhau ${dist} km với vận tốc ${v1} km/giờ và ${v2} km/giờ. Sau mấy giờ hai xe gặp nhau?`,
        t,
        2,
        `Tổng vận tốc = ${v1} + ${v2} = ${v1 + v2} km/giờ. Thời gian gặp nhau = ${dist} : ${v1 + v2} = ${formatViDecimal(t, 2)} giờ.`,
        'giờ',
        0.5
      )
    }
  }

  // Chuyển động cùng chiều đuổi kịp nhau
  const chaseCases: [number, number, number][] = [
    [50, 35, 30], [60, 40, 50], [45, 30, 37.5], [54, 36, 45], [48, 32, 40],
    [55, 35, 60], [42, 28, 21], [65, 45, 70], [36, 12, 48], [52, 36, 32]
  ]
  for (const [vFast, vSlow, gap] of chaseCases) {
    if (col.count('hard') < TARGET_NEW) {
      const t = gap / (vFast - vSlow)
      col.addDecimal(
        'hard',
        `Hai xe ở hai địa điểm A và B cách nhau ${formatViDecimal(gap)} km cùng khởi hành đi cùng chiều (xe từ A đuổi theo xe từ B) với vận tốc ${vFast} km/giờ và ${vSlow} km/giờ. Sau mấy giờ hai xe gặp nhau?`,
        t,
        2,
        `Hiệu vận tốc = ${vFast} - ${vSlow} = ${vFast - vSlow} km/giờ. Thời gian đuổi kịp = ${formatViDecimal(gap)} : ${vFast - vSlow} = ${formatViDecimal(t, 2)} giờ.`,
        'giờ',
        0.5
      )
    }
  }

  // Bài toán tỉ số phần trăm thực tế (giảm giá, tăng giá, tìm giá gốc, lãi suất, lớp học)
  const pctHardStories: [string, number, string, string][] = [
    ['Một chiếc xe đạp giá 1 500 nghìn đồng được giảm giá 10%. Giá bán sau khi giảm là bao nhiêu nghìn đồng?', 1350, 'nghìn đồng', 'Giảm 10% tức còn 90%: 1 500 × 90 : 100 = 1 350 nghìn đồng.'],
    ['Một đôi giày giá 400 nghìn đồng được giảm giá 20%. Khách hàng phải trả bao nhiêu nghìn đồng?', 320, 'nghìn đồng', '400 × (100 - 20) : 100 = 320 nghìn đồng.'],
    ['Một chiếc balo sau khi giảm giá 20% thì có giá bán là 240 nghìn đồng. Giá ban đầu khi chưa giảm là bao nhiêu nghìn đồng?', 300, 'nghìn đồng', '240 nghìn ứng với 80% giá gốc => giá gốc = 240 : 80 × 100 = 300 nghìn đồng.'],
    ['Một quyển từ điển sau khi giảm giá 15% thì bán với giá 170 nghìn đồng. Giá bìa ban đầu là bao nhiêu nghìn đồng?', 200, 'nghìn đồng', '170 nghìn ứng với 85% giá bìa => giá bìa = 170 : 85 × 100 = 200 nghìn đồng.'],
    ['Một người gửi tiết kiệm 20 triệu đồng với lãi suất 6% một năm. Sau 1 năm tiền lãi nhận được là bao nhiêu nghìn đồng?', 1200, 'nghìn đồng', '20 000 nghìn × 6 : 100 = 1 200 nghìn đồng.'],
    ['Một người gửi tiết kiệm 50 triệu đồng với lãi suất 0,5% một tháng. Sau 1 tháng người đó nhận được bao nhiêu nghìn đồng tiền lãi?', 250, 'nghìn đồng', '50 000 nghìn × 0,5 : 100 = 250 nghìn đồng.'],
    ['Lớp 5A có 40 học sinh, trong đó có 22 học sinh nữ. Tỉ số phần trăm học sinh nữ so với cả lớp là bao nhiêu %?', 55, '%', '22 : 40 = 0,55 = 55%.'],
    ['Một trường tiểu học có 800 học sinh, số học sinh giỏi chiếm 35%. Trường đó có bao nhiêu học sinh giỏi?', 280, 'học sinh', '800 × 35 : 100 = 280 học sinh.'],
    ['Biết 25% của một số bằng 45. Số đó là bao nhiêu?', 180, '', '45 : 25 × 100 = 180.'],
    ['Biết 15% của một số bằng 36. Số đó là bao nhiêu?', 240, '', '36 : 15 × 100 = 240.'],
    ['Biết 40% lượng gạo trong kho là 120 tấn. Cả kho có tất cả bao nhiêu tấn gạo?', 300, 'tấn', '120 : 40 × 100 = 300 tấn.'],
    ['Giá vốn một mặt hàng là 160 nghìn đồng, cửa hàng bán ra lãi 25% so với giá vốn. Giá bán mặt hàng đó là bao nhiêu nghìn đồng?', 200, 'nghìn đồng', 'Tiền lãi = 160 × 25% = 40 nghìn; giá bán = 160 + 40 = 200 nghìn đồng.'],
    ['Nếu cạnh của một hình vuông tăng thêm 20% thì chu vi hình vuông đó tăng thêm bao nhiêu phần trăm?', 20, '%', 'Chu vi tỉ lệ thuận bậc nhất với cạnh nên cũng tăng 20%.'],
    ['Nếu cạnh của một hình vuông tăng thêm 10% thì diện tích hình vuông đó tăng thêm bao nhiêu phần trăm?', 21, '%', '1,1 × 1,1 = 1,21 = 121%, vậy diện tích tăng thêm 21%.'],
    ['Nếu chiều dài hình chữ nhật tăng 20% và chiều rộng giảm 10% thì diện tích thay đổi tăng thêm bao nhiêu phần trăm?', 8, '%', '1,2 × 0,9 = 1,08 = 108%, vậy diện tích tăng thêm 8%.'],
    ['Nước biển chứa 4% muối. Cần bao nhiêu kg nước biển để thu được 12 kg muối nguyên chất?', 300, 'kg', '12 : 4 × 100 = 300 kg nước biển.']
  ]
  for (const [q, ans, unit, exp] of pctHardStories) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, unit)
  }

  // Bài toán bể nước, hình học ngược & chuyển động tàu/thuyền xuôi ngược dòng lớp 5
  const hardGeoAndWaterG5: [string, number, string, string][] = [
    ['Một bể cá hình hộp chữ nhật dài 8 dm, rộng 5 dm, cao 6 dm. Hiện nước trong bể cao bằng 3/4 chiều cao bể. Trong bể đang có bao nhiêu lít nước?', 180, 'lít', 'Thể tích bể = 8 × 5 × 6 = 240 dm³. Lượng nước = 240 × 3/4 = 180 dm³ = 180 lít.'],
    ['Một bể nước hình hộp chữ nhật có diện tích đáy 3 m², đang chứa 4 500 lít nước. Chiều cao mực nước trong bể là bao nhiêu dm?', 15, 'dm', '3 m² = 300 dm²; 4 500 lít = 4 500 dm³. Chiều cao nước = 4 500 : 300 = 15 dm.'],
    ['Một bể nước hình lập phương cạnh 1,2 m chứa đầy nước. Thể tích nước trong bể là bao nhiêu lít?', 1728, 'lít', '1,2 m = 12 dm. Thể tích = 12 × 12 × 12 = 1 728 dm³ = 1 728 lít.'],
    ['Vòi nước chảy vào bể rỗng (dài 2 m, rộng 1,5 m, cao 1,2 m), mỗi phút chảy được 40 lít. Sau bao nhiêu phút thì bể đầy?', 90, 'phút', 'Thể tích bể = 2 × 1,5 × 1,2 = 3,6 m³ = 3 600 lít. Thời gian = 3 600 : 40 = 90 phút.'],
    ['Thả một hòn đá ngập hoàn toàn vào bể kính có diện tích đáy 25 dm², mực nước dâng thêm 1,2 dm (không tràn). Thể tích hòn đá là bao nhiêu dm³?', 30, 'dm³', 'Thể tích hòn đá bằng phần nước dâng lên: 25 × 1,2 = 30 dm³.'],
    ['Một hình lập phương có diện tích toàn phần là 150 cm². Thể tích của hình lập phương đó là bao nhiêu cm³?', 125, 'cm³', 'Diện tích 1 mặt = 150 : 6 = 25 cm² => cạnh = 5 cm. Thể tích = 5³ = 125 cm³.'],
    ['Một hình lập phương có diện tích xung quanh là 144 cm². Thể tích của hình lập phương đó là bao nhiêu cm³?', 216, 'cm³', 'Diện tích 1 mặt = 144 : 4 = 36 cm² => cạnh = 6 cm. Thể tích = 6³ = 216 cm³.'],
    ['Một hình lập phương có tổng độ dài tất cả các cạnh là 48 cm. Thể tích hình lập phương là bao nhiêu cm³?', 64, 'cm³', 'Hình lập phương có 12 cạnh => mỗi cạnh = 48 : 12 = 4 cm. Thể tích = 4³ = 64 cm³.'],
    ['Một tam giác có diện tích 84 cm² và độ dài đáy 14 cm. Chiều cao tương ứng của tam giác là bao nhiêu cm?', 12, 'cm', 'Chiều cao h = (84 × 2) : 14 = 12 cm.'],
    ['Một tam giác có diện tích 135 m² và chiều cao 15 m. Độ dài đáy tương ứng của tam giác là bao nhiêu mét?', 18, 'm', 'Độ dài đáy a = (135 × 2) : 15 = 18 m.'],
    ['Một tam giác có đáy dài 20 cm. Nếu kéo dài đáy thêm 4 cm thì diện tích tăng thêm 24 cm². Diện tích tam giác ban đầu là bao nhiêu cm²?', 120, 'cm²', 'Chiều cao tam giác = (24 × 2) : 4 = 12 cm. Diện tích ban đầu = (20 × 12) : 2 = 120 cm².'],
    ['Một tam giác có đáy 16 m. Nếu mở rộng đáy thêm 5 m thì diện tích tăng thêm 35 m². Diện tích tam giác ban đầu là bao nhiêu m²?', 112, 'm²', 'Chiều cao = (35 × 2) : 5 = 14 m. Diện tích ban đầu = (16 × 14) : 2 = 112 m².'],
    ['Một hình thang có diện tích 150 cm², chiều cao 10 cm và đáy bé 12 cm. Đáy lớn của hình thang dài bao nhiêu cm?', 18, 'cm', 'Tổng hai đáy = (150 × 2) : 10 = 30 cm => đáy lớn = 30 - 12 = 18 cm.'],
    ['Một hình thang có trung bình cộng hai đáy là 24 m và chiều cao 15 m. Diện tích hình thang là bao nhiêu m²?', 360, 'm²', 'Diện tích hình thang = TBC hai đáy × chiều cao = 24 × 15 = 360 m².'],
    ['Một ca nô có vận tốc khi nước lặng là 22 km/giờ, vận tốc dòng nước là 3 km/giờ. Ca nô đi xuôi dòng trong 2 giờ được bao nhiêu km?', 50, 'km', 'Vận tốc xuôi dòng = 22 + 3 = 25 km/giờ. Quãng đường = 25 × 2 = 50 km.'],
    ['Một ca nô có vận tốc khi nước lặng là 24 km/giờ, vận tốc dòng nước là 4 km/giờ. Ca nô đi ngược dòng quãng sông 60 km hết mấy giờ?', 3, 'giờ', 'Vận tốc ngược dòng = 24 - 4 = 20 km/giờ. Thời gian = 60 : 20 = 3 giờ.'],
    ['Một ca nô đi xuôi dòng với vận tốc 28 km/giờ và đi ngược dòng với vận tốc 20 km/giờ. Vận tốc của dòng nước là bao nhiêu km/giờ?', 4, 'km/giờ', 'Vận tốc dòng nước = (v_xuôi - v_ngược) : 2 = (28 - 20) : 2 = 4 km/giờ.'],
    ['Một đoàn tàu dài 150 m chạy qua một cây cột điện bên đường hết 10 giây. Vận tốc của đoàn tàu là bao nhiêu m/giây?', 15, 'm/giây', 'Vận tốc tàu = chiều dài tàu : thời gian = 150 : 10 = 15 m/giây.'],
    ['Một đoàn tàu dài 120 m chạy với vận tốc 15 m/giây vượt qua hoàn toàn một cây cầu dài 180 m hết bao nhiêu giây?', 20, 'giây', 'Tổng quãng đường đầu tàu đi = 120 + 180 = 300 m. Thời gian = 300 : 15 = 20 giây.'],
    ['Số lượng khối lập phương nhỏ cạnh 1 cm cần thiết để xếp đầy một hộp chữ nhật dài 6 cm, rộng 5 cm, cao 4 cm là bao nhiêu khối?', 120, 'khối', '6 × 5 × 4 = 120 khối lập phương nhỏ.'],
    ['Người ta sơn toàn bộ mặt ngoài một khối gỗ lập phương cạnh 4 cm rồi cắt thành các khối nhỏ cạnh 1 cm. Có bao nhiêu khối nhỏ không bị dính sơn mặt nào?', 8, 'khối', 'Phần lõi bên trong là khối (4-2)×(4-2)×(4-2) = 2×2×2 = 8 khối.']
  ]

  for (const [q, ans, unit, exp] of hardGeoAndWaterG5) {
    if (col.count('hard') < TARGET_NEW) col.addNumeric('hard', q, ans, exp, unit)
  }

  // Thêm các câu kết quả thập phân ở mức hard để đủ 96 câu
  const hardDecimalsG5: [string, number, number, string, string][] = [
    ['Một hình tròn có chu vi 31,4 cm (lấy π = 3,14). Diện tích của hình tròn đó là bao nhiêu cm²?', 78.5, 1, 'cm²', 'Bán kính r = 31,4 : (2 × 3,14) = 5 cm. Diện tích = 3,14 × 5 × 5 = 78,5 cm².'],
    ['Một hình tròn có chu vi 18,84 dm (lấy π = 3,14). Diện tích của hình tròn đó là bao nhiêu dm²?', 28.26, 2, 'dm²', 'r = 18,84 : 6,28 = 3 dm. Diện tích = 3,14 × 3 × 3 = 28,26 dm².'],
    ['Tìm x biết: x × 2,5 + x × 7,5 = 48', 4.8, 1, '', 'x × (2,5 + 7,5) = 48 => x × 10 = 48 => x = 4,8.'],
    ['Tìm x biết: x × 3,6 + x × 6,4 = 72,5', 7.25, 2, '', 'x × 10 = 72,5 => x = 7,25.'],
    ['Tìm x biết: x × 12,4 - x × 2,4 = 35,8', 3.58, 2, '', 'x × (12,4 - 2,4) = 35,8 => x × 10 = 35,8 => x = 3,58.'],
    ['Tìm x biết: x × 9,9 + x × 0,1 = 125', 12.5, 1, '', 'x × 10 = 125 => x = 12,5.'],
    ['Tổng của một số thập phân và số đó sau khi dời dấu phẩy sang phải 1 hàng là 27,5. Số thập phân ban đầu là?', 2.5, 1, '', 'Dời dấu phẩy sang phải 1 hàng số đó gấp lên 10 lần. Tổng 11 phần = 27,5 => số đầu = 27,5 : 11 = 2,5.'],
    ['Hiệu giữa số mới (khi dời dấu phẩy của một số thập phân sang phải 1 hàng) và số ban đầu là 31,5. Số thập phân ban đầu là?', 3.5, 1, '', 'Hiệu 9 phần = 31,5 => số ban đầu = 31,5 : 9 = 3,5.'],
    ['Tổng của hai số thập phân là 16,5 và tỉ số của chúng là 2/3. Tìm số lớn?', 9.9, 1, '', 'Tổng 5 phần = 16,5 => 1 phần = 3,3 => số lớn = 3,3 × 3 = 9,9.'],
    ['Trung bình cộng của ba số thập phân là 8,5. Hai số đầu là 7,2 và 9,4. Số thứ ba là bao nhiêu?', 8.9, 1, '', 'Tổng ba số = 8,5 × 3 = 25,5. Số thứ ba = 25,5 - 7,2 - 9,4 = 8,9.'],
    ['Một bánh xe đạp có đường kính 0,65 m (lấy π = 3,14). Khi bánh xe lăn trên đất 100 vòng thì xe đi được bao nhiêu mét?', 204.1, 1, 'm', 'Chu vi 1 vòng = 0,65 × 3,14 = 2,041 m. Lăn 100 vòng đi được 204,1 m.'],
    ['Một bánh xe có bán kính 0,4 m (lấy π = 3,14). Khi bánh xe lăn 50 vòng thì đi được quãng đường bao nhiêu mét?', 125.6, 1, 'm', 'Chu vi 1 vòng = 2 × 3,14 × 0,4 = 2,512 m. Lăn 50 vòng đi được 125,6 m.'],
    ['Một bánh xe có đường kính 0,8 m (lấy π = 3,14). Khi lăn 25 vòng trên đường thẳng thì đi được bao nhiêu mét?', 62.8, 1, 'm', 'Chu vi 1 vòng = 0,8 × 3,14 = 2,512 m; nhân 25 vòng = 62,8 m.'],
    ['Một hình tròn có chu vi 25,12 cm (lấy π = 3,14). Diện tích của hình tròn đó là bao nhiêu cm²?', 50.24, 2, 'cm²', 'Bán kính r = 25,12 : 6,28 = 4 cm. Diện tích = 3,14 × 4 × 4 = 50,24 cm².'],
    ['Một hình tròn có chu vi 37,68 cm (lấy π = 3,14). Diện tích của hình tròn đó là bao nhiêu cm²?', 113.04, 2, 'cm²', 'Bán kính r = 37,68 : 6,28 = 6 cm. Diện tích = 3,14 × 36 = 113,04 cm².'],
    ['Tìm x biết: x × 4,2 + x × 5,8 = 64,5', 6.45, 2, '', 'x × (4,2 + 5,8) = 64,5 => x × 10 = 64,5 => x = 6,45.'],
    ['Tìm x biết: x × 15,7 - x × 5,7 = 89,2', 8.92, 2, '', 'x × 10 = 89,2 => x = 8,92.'],
    ['Tổng của một số thập phân và số thu được khi dời dấu phẩy của nó sang phải 1 hàng là 49,5. Số ban đầu là?', 4.5, 1, '', 'Tổng 11 phần = 49,5 => số ban đầu = 49,5 : 11 = 4,5.'],
    ['Hiệu giữa số mới (khi dời dấu phẩy của một số thập phân sang phải 1 hàng) và số ban đầu là 49,5. Số ban đầu là?', 5.5, 1, '', 'Hiệu 9 phần = 49,5 => số ban đầu = 49,5 : 9 = 5,5.'],
    ['Một khối kim loại có thể tích 2,5 dm³, biết 1 dm³ kim loại đó nặng 7,8 kg. Khối kim loại đó cân nặng bao nhiêu kg?', 19.5, 1, 'kg', '2,5 × 7,8 = 19,5 kg.'],
    ['Một thanh sắt có thể tích 1,5 dm³, biết 1 dm³ sắt cân nặng 7,8 kg. Thanh sắt đó nặng bao nhiêu kg?', 11.7, 1, 'kg', '1,5 × 7,8 = 11,7 kg.'],
    ['Biết 4,5 lít dầu cân nặng 3,42 kg. Hỏi 1 lít dầu đó cân nặng bao nhiêu kg?', 0.76, 2, 'kg', '3,42 : 4,5 = 0,76 kg.']
  ]
  for (const [q, val, decs, unit, exp] of hardDecimalsG5) {
    if (col.count('hard') < TARGET_NEW) col.addDecimal('hard', q, val, decs, exp, unit, 0.5)
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade5Questions()
