import { toanQuestions } from './seed'
import { GradeQuestionCollector } from './helpers'
import type { Question } from '../types'

function buildGrade2Questions(): readonly Question[] {
  const reserved = toanQuestions.filter(q => q.grade === 2).map(q => q.question)
  const col = new GradeQuestionCollector(2, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 2)

  // ============================================================================
  // EASY (Cộng trừ qua 10 phạm vi 20, cộng có nhớ phạm vi 100, bảng nhân/chia 2 & 5, số tròn trăm, đơn vị cơ bản)
  // ============================================================================
  // Cộng qua 10 trong phạm vi 20
  const over10Add: [number, number][] = [
    [9, 3], [9, 4], [9, 5], [9, 6], [9, 7], [9, 8], [9, 9],
    [8, 4], [8, 5], [8, 6], [8, 7], [8, 8],
    [7, 5], [7, 6], [7, 7], [7, 8],
    [6, 5], [6, 6], [6, 7], [6, 8]
  ]
  for (const [a, b] of over10Add) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Tính nhẩm qua 10: ${a} + ${b} = ?`, a + b, `Tách để gộp đủ 10 rồi cộng phần còn lại: ${a} + ${b} = ${a + b}.`)
    }
  }

  // Trừ qua 10 trong phạm vi 20
  const over10Sub: [number, number][] = [
    [11, 3], [11, 5], [12, 4], [12, 7], [13, 5], [13, 8], [14, 6], [14, 9],
    [15, 7], [15, 8], [16, 7], [16, 9], [17, 8], [17, 9], [18, 9], [11, 8]
  ]
  for (const [a, b] of over10Sub) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Tính nhẩm phép trừ: ${a} - ${b} = ?`, a - b, `Vì ${b} + ${a - b} = ${a} nên ${a} - ${b} = ${a - b}.`)
    }
  }

  // Bảng nhân 2, nhân 5, chia 2, chia 5
  for (let k = 1; k <= 10; k++) {
    if (k !== 9 && col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Theo bảng nhân 2, tính: 2 × ${k} = ?`, 2 * k, `2 được lấy ${k} lần: 2 × ${k} = ${2 * k}.`)
    }
    if (k !== 6 && col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Theo bảng nhân 5, tính: 5 × ${k} = ?`, 5 * k, `5 được lấy ${k} lần: 5 × ${k} = ${5 * k}.`)
    }
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Tính phép chia: ${2 * k} : 2 = ?`, k, `Vì 2 × ${k} = ${2 * k} nên ${2 * k} : 2 = ${k}.`)
    }
    if (k !== 7 && col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Tính phép chia: ${5 * k} : 5 = ?`, k, `Vì 5 × ${k} = ${5 * k} nên ${5 * k} : 5 = ${k}.`)
    }
  }

  // Cộng có nhớ phạm vi 100
  const carryAdds: [number, number][] = [
    [17, 15], [26, 18], [39, 14], [48, 25], [57, 16], [64, 19], [35, 38], [47, 29],
    [56, 27], [68, 24], [19, 43], [27, 55], [38, 46], [49, 37], [58, 35], [63, 28],
    [29, 29], [36, 47], [18, 65], [74, 18], [67, 26], [59, 17]
  ]
  for (const [a, b] of carryAdds) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Đặt tính rồi tính tổng: ${a} + ${b} = ?`, a + b, `Cộng hàng đơn vị có nhớ 1 sang hàng chục: ${a} + ${b} = ${a + b}.`)
    }
  }

  // Đổi đơn vị cơ bản & đọc số 3 chữ số
  for (const d of [2, 4, 6, 7, 8, 9]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Đổi đơn vị: ${d} dm bằng bao nhiêu cm?`, d * 10, `1 dm = 10 cm nên ${d} dm = ${d * 10} cm.`, 'cm', 10, 10)
    }
  }

  // ============================================================================
  // MEDIUM (Trừ có nhớ phạm vi 100, cộng trừ số 3 chữ số không nhớ, toán nhiều hơn/ít hơn, nhân chia 2 & 5, giờ-phút)
  // ============================================================================
  // Trừ có nhớ phạm vi 100
  const borrowSubs: [number, number][] = [
    [31, 14], [42, 17], [53, 26], [64, 38], [75, 29], [81, 45], [92, 57], [50, 18],
    [60, 24], [70, 36], [80, 47], [90, 53], [43, 19], [61, 28], [72, 35], [84, 49],
    [93, 68], [55, 27], [66, 39], [77, 48], [83, 56], [91, 34]
  ]
  for (const [a, b] of borrowSubs) {
    if (col.count('medium') < TARGET_NEW) {
      col.addNumeric('medium', `Tính hiệu có nhớ: ${a} - ${b} = ?`, a - b, `Thực hiện phép trừ có nhớ: ${a} - ${b} = ${a - b}.`)
    }
  }

  // Cộng & trừ số có ba chữ số không nhớ (phạm vi 1000)
  const threeDigitOps: [number, number, boolean][] = [
    [215, 143, true], [320, 260, true], [412, 356, true], [534, 241, true], [608, 171, true],
    [150, 430, true], [273, 514, true], [362, 425, true], [710, 185, true], [445, 332, true],
    [587, 243, false], [695, 351, false], [846, 524, false], [970, 430, false], [768, 415, false],
    [539, 127, false], [880, 360, false], [654, 230, false], [999, 546, false], [742, 312, false]
  ]
  for (const [a, b, isAdd] of threeDigitOps) {
    if (col.count('medium') < TARGET_NEW) {
      if (isAdd) {
        col.addNumeric('medium', `Tính tổng số có ba chữ số: ${a} + ${b} = ?`, a + b, `Cộng lần lượt đơn vị, chục, trăm: ${a} + ${b} = ${a + b}.`, '', 10, 100)
      } else {
        col.addNumeric('medium', `Tính hiệu số có ba chữ số: ${a} - ${b} = ?`, a - b, `Trừ lần lượt đơn vị, chục, trăm: ${a} - ${b} = ${a - b}.`, '', 10, 100)
      }
    }
  }

  // Toán lời văn nhiều hơn / ít hơn 1 bước
  const moreLessStories: [string, number, string, string][] = [
    ['Lớp 2A có 34 học sinh, lớp 2B nhiều hơn lớp 2A là 5 học sinh. Lớp 2B có bao nhiêu học sinh?', 39, 'học sinh', '34 + 5 = 39 học sinh.'],
    ['Cây cam cao 28 dm, cây bưởi cao hơn cây cam 15 dm. Cây bưởi cao bao nhiêu dm?', 43, 'dm', '28 + 15 = 43 dm.'],
    ['Bao ngô nặng 45 kg, bao khoai nhẹ hơn bao ngô 18 kg. Bao khoai nặng bao nhiêu kg?', 27, 'kg', '45 - 18 = 27 kg.'],
    ['Can to đựng 32 lít nước mắm, can nhỏ đựng ít hơn can to 14 lít. Can nhỏ đựng bao nhiêu lít?', 18, 'lít', '32 - 14 = 18 lít.'],
    ['Anh cao 145 cm, em thấp hơn anh 23 cm. Em cao bao nhiêu cm?', 122, 'cm', '145 - 23 = 122 cm.'],
    ['Buổi sáng bán được 47 quyển vở, buổi chiều bán nhiều hơn buổi sáng 16 quyển. Buổi chiều bán được bao nhiêu quyển vở?', 63, 'quyển', '47 + 16 = 63 quyển vở.'],
    ['Tổ Một thu gom được 52 vỏ lon, tổ Hai thu gom ít hơn tổ Một 15 vỏ lon. Tổ Hai thu gom được bao nhiêu vỏ lon?', 37, 'vỏ lon', '52 - 15 = 37 vỏ lon.'],
    ['Thùng thứ nhất có 29 lít dầu, thùng thứ hai có nhiều hơn thùng thứ nhất 13 lít. Thùng thứ hai có bao nhiêu lít dầu?', 42, 'lít', '29 + 13 = 42 lít dầu.'],
    ['Mẹ năm nay 34 tuổi, bố hơn mẹ 4 tuổi. Bố năm nay bao nhiêu tuổi?', 38, 'tuổi', '34 + 4 = 38 tuổi.'],
    ['Bà 65 tuổi, mẹ kém bà 28 tuổi. Mẹ năm nay bao nhiêu tuổi?', 37, 'tuổi', '65 - 28 = 37 tuổi.']
  ]
  for (const [q, ans, unit, exp] of moreLessStories) {
    if (col.count('medium') < TARGET_NEW) {
      col.addNumeric('medium', q, ans, exp, unit)
    }
  }

  // Toán lời văn nhân & chia 2, 5
  for (let tables = 3; tables <= 10 && col.count('medium') < TARGET_NEW; tables++) {
    col.addNumeric(
      'medium',
      `Mỗi bàn học có 2 bạn ngồi. Hỏi ${tables} bàn học như vậy có tất cả bao nhiêu bạn?`,
      2 * tables,
      `Số bạn ngồi ở ${tables} bàn là: 2 × ${tables} = ${2 * tables} (bạn).`,
      'bạn'
    )
  }
  for (let bags = 3; bags <= 10 && col.count('medium') < TARGET_NEW; bags++) {
    col.addNumeric(
      'medium',
      `Mỗi túi có 5 quả cam. Hỏi ${bags} túi như thế có tất cả bao nhiêu quả cam?`,
      5 * bags,
      `Số quả cam trong ${bags} túi là: 5 × ${bags} = ${5 * bags} (quả).`,
      'quả'
    )
  }
  for (let k = 3; k <= 10 && col.count('medium') < TARGET_NEW; k++) {
    col.addNumeric(
      'medium',
      `Cô giáo chia đều ${2 * k} quyển truyện cho 2 nhóm. Mỗi nhóm nhận được bao nhiêu quyển truyện?`,
      k,
      `Mỗi nhóm nhận được: ${2 * k} : 2 = ${k} (quyển).`,
      'quyển'
    )
  }
  for (let k = 4; k <= 10 && col.count('medium') < TARGET_NEW; k++) {
    if (k === 7) continue // 35 : 5 already in seed
    col.addNumeric(
      'medium',
      `Xếp đều ${5 * k} bông hoa vào 5 lọ. Mỗi lọ có bao nhiêu bông hoa?`,
      k,
      `Số bông hoa mỗi lọ là: ${5 * k} : 5 = ${k} (bông).`,
      'bông'
    )
  }

  // Đổi đơn vị m, dm, cm, km & giờ
  const unitConversions: [string, number, string, string][] = [
    ['Đổi đơn vị: 4 dm 7 cm bằng bao nhiêu cm?', 47, 'cm', '4 dm = 40 cm; 40 + 7 = 47 cm.'],
    ['Đổi đơn vị: 6 dm 2 cm bằng bao nhiêu cm?', 62, 'cm', '6 dm = 60 cm; 60 + 2 = 62 cm.'],
    ['Đổi đơn vị: 8 dm 9 cm bằng bao nhiêu cm?', 89, 'cm', '8 dm = 80 cm; 80 + 9 = 89 cm.'],
    ['Đổi đơn vị: 5 m bằng bao nhiêu dm?', 50, 'dm', '1 m = 10 dm nên 5 m = 50 dm.'],
    ['Đổi đơn vị: 3 m bằng bao nhiêu cm?', 300, 'cm', '1 m = 100 cm nên 3 m = 300 cm.'],
    ['Đổi đơn vị: 7 m bằng bao nhiêu cm?', 700, 'cm', '1 m = 100 cm nên 7 m = 700 cm.'],
    ['Một ngày đêm có tất cả bao nhiêu giờ?', 24, 'giờ', '1 ngày đêm có 24 giờ.'],
    ['Một giờ có bao nhiêu phút?', 60, 'phút', '1 giờ bằng 60 phút.'],
    ['Đổi đơn vị: 1 km bằng bao nhiêu mét?', 1000, 'm', '1 ki-lô-mét bằng 1 000 mét.'],
    ['Đồng hồ chỉ kim ngắn qua số 8 một chút, kim dài chỉ số 3 là 8 giờ mấy phút?', 15, 'phút', 'Kim dài chỉ số 3 ứng với 5 × 3 = 15 phút.'],
    ['Đồng hồ chỉ kim ngắn ở giữa số 9 và 10, kim dài chỉ số 6 là 9 giờ mấy phút?', 30, 'phút', 'Kim dài chỉ số 6 ứng với 30 phút (9 giờ rưỡi).'],
    ['Tính khối lượng: 28 kg + 35 kg - 19 kg = ?', 44, 'kg', '28 + 35 = 63 kg, sau đó 63 - 19 = 44 kg.'],
    ['Tính dung tích: 54 lít - 27 lít + 18 lít = ?', 45, 'lít', '54 - 27 = 27 lít, sau đó 27 + 18 = 45 lít.'],
    ['Chu vi hình tam giác có ba cạnh dài 15 cm, 20 cm và 25 cm là bao nhiêu?', 60, 'cm', 'Chu vi tam giác bằng tổng ba cạnh: 15 + 20 + 25 = 60 cm.'],
    ['Chu vi hình tứ giác có bốn cạnh đều bằng 5 dm là bao nhiêu dm?', 20, 'dm', '5 × 4 = 20 dm.']
  ]
  for (const [q, ans, unit, exp] of unitConversions) {
    if (col.count('medium') < TARGET_NEW) {
      col.addNumeric('medium', q, ans, exp, unit)
    }
  }

  // ============================================================================
  // HARD (Toán lời văn 2 bước, đường gấp khúc đổi đơn vị, tìm x trong +, -, ×, :, lập số 3 chữ số, quy luật)
  // ============================================================================
  // Toán lời văn 2 bước tính tổng hai đại lượng
  const twoStepPairs: [string, number, number, boolean, string][] = [
    ['Đội Một trồng được {a} cây, đội Hai trồng nhiều hơn đội Một {d} cây. Cả hai đội trồng được bao nhiêu cây?', 28, 9, true, 'cây'],
    ['Thùng lớn có {a} lít nước, thùng nhỏ ít hơn thùng lớn {d} lít. Cả hai thùng có tất cả bao nhiêu lít nước?', 36, 12, false, 'lít'],
    ['Ngăn trên có {a} quyển sách, ngăn dưới nhiều hơn ngăn trên {d} quyển. Cả hai ngăn có bao nhiêu quyển sách?', 25, 14, true, 'quyển'],
    ['Buổi sáng cửa hàng bán {a} kg gạo, buổi chiều bán ít hơn buổi sáng {d} kg. Cả ngày bán được bao nhiêu kg gạo?', 45, 17, false, 'kg'],
    ['Lớp 2A góp {a} quyển truyện, lớp 2B góp nhiều hơn lớp 2A {d} quyển. Hai lớp góp được bao nhiêu quyển truyện?', 34, 13, true, 'quyển'],
    ['Vườn nhà Mai có {a} cây cam, số cây quýt ít hơn cây cam {d} cây. Cả cam và quýt có tất cả bao nhiêu cây?', 31, 8, false, 'cây'],
    ['Tấm vải xanh dài {a} m, tấm vải trắng dài hơn tấm vải xanh {d} m. Cả hai tấm vải dài bao nhiêu mét?', 27, 15, true, 'm'],
    ['Bể thứ nhất thả {a} con cá, bể thứ hai thả ít hơn bể thứ nhất {d} con. Cả hai bể có bao nhiêu con cá?', 42, 16, false, 'con'],
    ['Hộp đỏ có {a} viên bi, hộp xanh có nhiều hơn hộp đỏ {d} viên. Cả hai hộp có bao nhiêu viên bi?', 19, 12, true, 'viên'],
    ['Đàn gà có {a} con, đàn vịt ít hơn đàn gà {d} con. Cả gà và vịt có tất cả bao nhiêu con?', 38, 11, false, 'con'],
    ['Ngày đầu sạp báo bán {a} tờ, ngày thứ hai bán nhiều hơn ngày đầu {d} tờ. Cả hai ngày bán bao nhiêu tờ báo?', 33, 18, true, 'tờ'],
    ['Cuộn dây điện thứ nhất dài {a} m, cuộn thứ hai ngắn hơn cuộn thứ nhất {d} m. Hai cuộn dài tất cả bao nhiêu mét?', 50, 14, false, 'm']
  ]
  for (const [tpl, a, d, isMore, unit] of twoStepPairs) {
    if (col.count('hard') < TARGET_NEW) {
      const second = isMore ? a + d : a - d
      const total = a + second
      const q = tpl.replace('{a}', String(a)).replace('{d}', String(d))
      col.addNumeric(
        'hard',
        q,
        total,
        `Phần thứ hai là ${a} ${isMore ? '+' : '-'} ${d} = ${second} (${unit}). Tổng cả hai là ${a} + ${second} = ${total} (${unit}).`,
        unit
      )
    }
  }

  // Đường gấp khúc có đổi đơn vị dm và cm
  const polylineCases: [number, number, number][] = [
    [15, 2, 18], [24, 3, 16], [19, 2, 25], [32, 1, 28], [14, 4, 16],
    [27, 2, 13], [35, 3, 15], [22, 1, 38], [17, 4, 23], [29, 2, 21]
  ]
  for (const [c1, dm2, c3] of polylineCases) {
    if (col.count('hard') < TARGET_NEW) {
      const total = c1 + dm2 * 10 + c3
      col.addNumeric(
        'hard',
        `Đường gấp khúc ABCD gồm 3 đoạn thẳng dài ${c1} cm, ${dm2} dm và ${c3} cm. Độ dài đường gấp khúc đó là bao nhiêu cm?`,
        total,
        `Đổi ${dm2} dm = ${dm2 * 10} cm. Tổng độ dài = ${c1} + ${dm2 * 10} + ${c3} = ${total} cm.`,
        'cm'
      )
    }
  }

  // Tìm thành phần chưa biết x trong phép cộng, trừ, nhân, chia lớp 2
  for (const [a, sum] of [[27, 63], [38, 75], [46, 82], [29, 91], [54, 90], [18, 57], [35, 84], [47, 73], [26, 65], [39, 88]]) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', `Tìm x biết: x + ${a} = ${sum}`, sum - a, `Số hạng chưa biết x = ${sum} - ${a} = ${sum - a}.`)
    }
  }
  for (const [a, diff] of [[72, 38], [81, 46], [90, 54], [63, 27], [85, 39], [94, 58], [76, 29], [61, 35], [83, 47], [70, 23]]) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', `Tìm x biết: ${a} - x = ${diff}`, a - diff, `Số trừ chưa biết x = ${a} - ${diff} = ${a - diff}.`)
    }
  }
  for (const [sub, diff] of [[28, 36], [35, 47], [19, 54], [27, 65], [48, 39], [26, 49], [37, 28], [18, 66]]) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', `Tìm x biết: x - ${sub} = ${diff}`, sub + diff, `Số bị trừ x = ${diff} + ${sub} = ${sub + diff}.`)
    }
  }
  for (let k = 4; k <= 10; k++) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', `Tìm x biết: 2 × x = ${2 * k}`, k, `Thừa số chưa biết x = ${2 * k} : 2 = ${k}.`)
    }
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', `Tìm x biết: 5 × x = ${5 * k}`, k, `Thừa số chưa biết x = ${5 * k} : 5 = ${k}.`)
    }
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', `Tìm x biết: x : 5 = ${k}`, 5 * k, `Số bị chia x = ${k} × 5 = ${5 * k}.`, '', 5, 5)
    }
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', `Tìm x biết: x : 2 = ${k}`, 2 * k, `Số bị chia x = ${k} × 2 = ${2 * k}.`, '', 2, 2)
    }
  }

  // Tư duy cấu tạo số 3 chữ số & quy luật nâng cao lớp 2
  const advancedG2: [string, number, string, string][] = [
    ['Số lớn nhất có ba chữ số khác nhau là số nào?', 987, '', 'Chọn hàng trăm lớn nhất là 9, hàng chục là 8, hàng đơn vị là 7 => 987.'],
    ['Số nhỏ nhất có ba chữ số khác nhau là số nào?', 102, '', 'Hàng trăm nhỏ nhất khác 0 là 1, hàng chục nhỏ nhất là 0, hàng đơn vị là 2 => 102.'],
    ['Số lớn nhất có ba chữ số là số nào?', 999, '', '999 là số tự nhiên lớn nhất có ba chữ số.'],
    ['Số nhỏ nhất có ba chữ số là số nào?', 100, '', '100 là số tự nhiên nhỏ nhất có ba chữ số.'],
    ['Số nhỏ nhất có ba chữ số giống nhau là số nào?', 111, '', 'Hàng trăm khác 0 nên nhỏ nhất có ba chữ số giống nhau là 111.'],
    ['Tìm số lớn nhất có hai chữ số mà tổng hai chữ số của nó bằng 13?', 94, '', 'Chọn hàng chục lớn nhất là 9, suy ra hàng đơn vị là 13 - 9 = 4 => 94.'],
    ['Tìm số nhỏ nhất có hai chữ số mà tổng hai chữ số của nó bằng 11?', 29, '', 'Chọn hàng đơn vị lớn nhất là 9 để hàng chục nhỏ nhất là 11 - 9 = 2 => 29.'],
    ['Tìm số lớn nhất có hai chữ số mà tích hai chữ số của nó bằng 10?', 52, '', '10 = 5 × 2, để số lớn nhất ta đặt 5 ở hàng chục, 2 ở hàng đơn vị => 52.'],
    ['Tìm số nhỏ nhất có hai chữ số mà tích hai chữ số của nó bằng 18?', 29, '', '18 = 2 × 9 = 3 × 6, số nhỏ nhất lập được là 29.'],
    ['Trong chuồng có 5 con thỏ và 2 con gà. Tổng số chân của tất cả thỏ và gà là bao nhiêu chân?', 24, 'chân', '5 con thỏ có 5 × 4 = 20 chân, 2 con gà có 2 × 2 = 4 chân; tổng là 24 chân.'],
    ['Bác thợ mộc cưa một thanh gỗ dài thành 5 đoạn ngắn rời nhau. Bác cần cưa bao nhiêu mạch cưa?', 4, 'mạch cưa', 'Mỗi mạch cưa tách thêm 1 đoạn, nên để được 5 đoạn cần 5 - 1 = 4 mạch cưa.'],
    ['Trồng 6 cây hoa thẳng hàng cách đều nhau 5 dm. Khoảng cách từ cây đầu đến cây cuối là bao nhiêu dm?', 25, 'dm', 'Giữa 6 cây có 5 khoảng cách đều: 5 × 5 = 25 dm.'],
    ['Tìm số tiếp theo của dãy số: 102, 107, 112, 117, ...', 122, '', 'Mỗi số tăng thêm 5 đơn vị: 117 + 5 = 122.'],
    ['Tìm số tiếp theo của dãy số: 90, 82, 74, 66, ...', 58, '', 'Mỗi số giảm đi 8 đơn vị: 66 - 8 = 58.'],
    ['Tìm số tiếp theo của dãy số: 2, 5, 9, 14, 20, ...', 27, '', 'Khoảng cách tăng dần +3, +4, +5, +6, tiếp theo +7: 20 + 7 = 27.'],
    ['Tổng của số lớn nhất có hai chữ số và số nhỏ nhất có ba chữ số là bao nhiêu?', 199, '', '99 + 100 = 199.'],
    ['Hiệu giữa số tròn trăm lớn nhất có ba chữ số và số 345 là bao nhiêu?', 555, '', 'Số tròn trăm lớn nhất có ba chữ số là 900; 900 - 345 = 555.'],
    ['Từ tầng 1 lên tầng 4 của tòa nhà, mỗi tầng cách nhau 20 bậc cầu thang. Bé phải bước tất cả bao nhiêu bậc?', 60, 'bậc', 'Từ tầng 1 lên tầng 4 đi qua 3 khoảng cầu thang: 20 + 20 + 20 = 60 bậc.'],
    ['Năm nay anh 12 tuổi, em 7 tuổi. Hỏi khi em bằng tuổi anh hiện nay thì anh bao nhiêu tuổi?', 17, 'tuổi', 'Anh luôn hơn em 12 - 7 = 5 tuổi. Khi em 12 tuổi thì anh 12 + 5 = 17 tuổi.']
  ]
  for (const [q, ans, unit, exp] of advancedG2) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', q, ans, exp, unit)
    }
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade2Questions()
