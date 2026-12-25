import { toanQuestions } from './seed'
import { GradeQuestionCollector } from './helpers'
import type { Question } from '../types'

function buildGrade1Questions(): readonly Question[] {
  const reserved = toanQuestions.filter(q => q.grade === 1).map(q => q.question)
  const col = new GradeQuestionCollector(1, reserved)
  const TARGET_NEW = 96 // 4 from seed + 96 new = exact 100 unique per difficulty (300 total for Grade 1)

  // ============================================================================
  // EASY (Nhận biết: Cộng trừ phạm vi 10, số liền trước/sau, cấu tạo số chục-đơn vị, so sánh, hình cơ bản)
  // ============================================================================
  const staticEasy: [string, string, [string, string, string], string][] = [
    ['Hình vuông có bao nhiêu cạnh bằng nhau?', '4 cạnh bằng nhau', ['3 cạnh bằng nhau', '2 cạnh bằng nhau', '5 cạnh bằng nhau'], 'Hình vuông có 4 cạnh dài bằng nhau.'],
    ['Đồ vật nào dưới đây có dạng khối lập phương?', 'Con xúc xắc vuông', ['Quả bóng đá', 'Lon sữa bò tròn', 'Chiếc đĩa tròn'], 'Con xúc xắc có 6 mặt đều là hình vuông bằng nhau (khối lập phương).'],
    ['Một tuần lễ có tất cả bao nhiêu ngày?', '7 ngày', ['5 ngày', '6 ngày', '8 ngày'], 'Một tuần lễ có 7 ngày từ thứ Hai đến Chủ nhật.'],
    ['Đơn vị xăng-ti-mét được viết tắt là gì?', 'cm', ['kg', 'dm', 'm'], 'Xăng-ti-mét viết tắt là cm.'],
    ['Số nhỏ nhất có hai chữ số là số nào?', '10', ['11', '9', '20'], 'Các số có hai chữ số bắt đầu từ 10 đến 99, nên nhỏ nhất là 10.'],
    ['Số lớn nhất có một chữ số là số nào?', '9', ['10', '8', '1'], 'Các số có một chữ số là 0 đến 9, nên lớn nhất là 9.'],
    ['Số lớn nhất có hai chữ số là số nào?', '99', ['90', '98', '100'], '99 là số lớn nhất có hai chữ số (100 có ba chữ số).'],
    ['Kim dài đồng hồ chỉ số 12, kim ngắn chỉ đúng số 7 là mấy giờ?', '7 giờ đúng', ['12 giờ đúng', '6 giờ đúng', '8 giờ đúng'], 'Kim dài chỉ 12 và kim ngắn chỉ 7 là 7 giờ đúng.'],
    ['Số "năm mươi tư" được viết là số nào?', '54', ['45', '504', '55'], 'Năm mươi tư gồm 5 chục và 4 đơn vị, viết là 54.'],
    ['Số "tám mươi mốt" được viết là số nào?', '81', ['18', '801', '82'], 'Tám mươi mốt gồm 8 chục và 1 đơn vị, viết là 81.']
  ]
  for (const [q, ans, wr, exp] of staticEasy) {
    if (col.count('easy') < TARGET_NEW) col.addText('easy', q, ans, wr, exp)
  }

  // Cộng trong phạm vi 10
  for (let a = 1; a <= 9 && col.count('easy') < TARGET_NEW; a++) {
    for (let b = 1; a + b <= 10 && col.count('easy') < TARGET_NEW; b++) {
      if ((a + b) % 2 === 0 || a <= 4) {
        col.addNumeric('easy', `Tính nhẩm phép cộng: ${a} + ${b} = ?`, a + b, `Từ ${a} đếm thêm ${b} đơn vị ta được ${a + b}.`)
      }
    }
  }

  // Trừ trong phạm vi 10
  for (let a = 3; a <= 10 && col.count('easy') < TARGET_NEW; a++) {
    for (let b = 1; b < a && col.count('easy') < TARGET_NEW; b += 2) {
      col.addNumeric('easy', `Tính nhẩm phép trừ: ${a} - ${b} = ?`, a - b, `${a} bớt đi ${b} còn lại ${a - b}.`)
    }
  }

  // Số liền sau & số liền trước (phạm vi 100)
  for (const n of [9, 14, 19, 25, 29, 36, 40, 49, 58, 69, 73, 89, 98]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Số liền sau của số ${n} là số nào?`, n + 1, `Số liền sau của ${n} là ${n} + 1 = ${n + 1}.`)
    }
  }
  for (const n of [10, 15, 20, 30, 37, 45, 50, 61, 70, 84, 90, 95]) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Số liền trước của số ${n} là số nào?`, n - 1, `Số liền trước của ${n} là ${n} - 1 = ${n - 1}.`)
    }
  }

  // Cấu tạo số gồm chục và đơn vị
  for (const [tens, ones] of [[2, 5], [3, 8], [4, 1], [5, 6], [6, 3], [7, 0], [7, 9], [8, 4], [9, 2], [9, 7], [1, 6], [3, 0], [6, 7], [8, 5]]) {
    if (col.count('easy') < TARGET_NEW) {
      const val = tens * 10 + ones
      col.addNumeric('easy', `Số gồm ${tens} chục và ${ones} đơn vị là số nào?`, val, `${tens} chục là ${tens * 10}, thêm ${ones} đơn vị được ${val}.`)
    }
  }

  // So sánh chọn số lớn nhất / bé nhất
  const compareSets: [number, number, number, number][] = [
    [12, 25, 18, 9], [34, 43, 29, 38], [51, 15, 50, 49], [67, 76, 62, 71],
    [80, 88, 79, 85], [14, 41, 24, 34], [92, 89, 95, 78], [23, 32, 19, 27]
  ]
  for (const arr of compareSets) {
    if (col.count('easy') < TARGET_NEW) {
      const mx = Math.max(...arr)
      const wrongs = arr.filter(x => x !== mx).map(String) as [string, string, string]
      col.addText('easy', `Trong các số ${arr.join(', ')}, số nào lớn nhất?`, String(mx), wrongs, `So sánh hàng chục rồi hàng đơn vị, số lớn nhất là ${mx}.`)
    }
    if (col.count('easy') < TARGET_NEW) {
      const mn = Math.min(...arr)
      const wrongs = arr.filter(x => x !== mn).map(String) as [string, string, string]
      col.addText('easy', `Trong các số ${arr.join(', ')}, số nào bé nhất?`, String(mn), wrongs, `So sánh hàng chục rồi hàng đơn vị, số bé nhất là ${mn}.`)
    }
  }

  // Bổ sung phép cộng tròn chục nếu còn thiếu tới 96
  for (let a = 10; a <= 80 && col.count('easy') < TARGET_NEW; a += 10) {
    for (let b = 10; a + b <= 90 && col.count('easy') < TARGET_NEW; b += 10) {
      col.addNumeric('easy', `Tính tổng hai số tròn chục: ${a} + ${b} = ?`, a + b, `${a / 10} chục cộng ${b / 10} chục bằng ${(a + b) / 10} chục (${a + b}).`, '', 10, 10)
    }
  }

  // ============================================================================
  // MEDIUM (Thông hiểu: Cộng trừ không nhớ phạm vi 20 & 100, hai phép tính liên tiếp, toán lời văn 1 bước, cm)
  // ============================================================================
  // Cộng trừ không nhớ hai chữ số phạm vi 100
  const twoDigitAddPairs: [number, number][] = [
    [11, 7], [13, 6], [14, 5], [21, 15], [24, 13], [32, 16], [35, 24], [41, 27],
    [43, 35], [52, 16], [54, 25], [61, 18], [63, 24], [72, 15], [74, 23], [81, 16],
    [20, 50], [30, 60], [45, 4], [62, 7], [71, 8], [83, 5]
  ]
  for (const [a, b] of twoDigitAddPairs) {
    if (col.count('medium') < TARGET_NEW) {
      col.addNumeric('medium', `Tính kết quả phép cộng: ${a} + ${b} = ?`, a + b, `Cộng hàng đơn vị và hàng chục không nhớ: ${a} + ${b} = ${a + b}.`)
    }
  }

  const twoDigitSubPairs: [number, number][] = [
    [19, 7], [17, 5], [16, 4], [28, 13], [39, 15], [47, 24], [58, 32], [69, 27],
    [76, 41], [85, 34], [97, 52], [99, 46], [88, 25], [74, 30], [65, 40], [90, 50],
    [80, 30], [70, 40], [56, 6], [49, 8], [67, 5], [94, 3]
  ]
  for (const [a, b] of twoDigitSubPairs) {
    if (col.count('medium') < TARGET_NEW) {
      col.addNumeric('medium', `Tính kết quả phép trừ: ${a} - ${b} = ?`, a - b, `Trừ hàng đơn vị rồi trừ hàng chục: ${a} - ${b} = ${a - b}.`)
    }
  }

  // Biểu thức 2 phép tính liên tiếp phạm vi 20
  const chainTriples: [number, number, number, '+' | '-', '+' | '-'][] = [
    [4, 5, 3, '+', '-'], [8, 2, 6, '+', '-'], [10, 4, 5, '-', '+'], [9, 3, 4, '-', '+'],
    [12, 5, 4, '+', '-'], [15, 5, 7, '-', '+'], [18, 6, 3, '-', '+'], [11, 7, 5, '+', '-'],
    [14, 4, 8, '-', '+'], [16, 3, 5, '+', '-'], [19, 7, 2, '-', '-'], [13, 6, 9, '+', '-'],
    [7, 3, 8, '+', '+'], [20, 10, 6, '-', '+'], [17, 5, 2, '-', '-'], [6, 4, 9, '+', '+']
  ]
  for (const [a, b, c, op1, op2] of chainTriples) {
    if (col.count('medium') < TARGET_NEW) {
      const mid = op1 === '+' ? a + b : a - b
      const res = op2 === '+' ? mid + c : mid - c
      col.addNumeric(
        'medium',
        `Tính giá trị dãy phép tính: ${a} ${op1} ${b} ${op2} ${c} = ?`,
        res,
        `Tính từ trái sang phải: ${a} ${op1} ${b} = ${mid}, sau đó ${mid} ${op2} ${c} = ${res}.`
      )
    }
  }

  // Toán có lời văn 1 bước phép cộng & phép trừ (ngữ cảnh đa dạng)
  const addStories: [string, number, number, string][] = [
    ['An có {a} viên bi, Bình cho An thêm {b} viên bi. Hỏi An có tất cả bao nhiêu viên bi?', 11, 6, 'viên bi'],
    ['Tổ Một trồng được {a} cây hoa, tổ Hai trồng được {b} cây hoa. Cả hai tổ trồng được bao nhiêu cây hoa?', 12, 15, 'cây hoa'],
    ['Trong rổ có {a} quả cam, mẹ bỏ thêm vào {b} quả quýt. Trong rổ có tất cả bao nhiêu quả?', 14, 13, 'quả'],
    ['Ngăn trên có {a} quyển truyện, ngăn dưới có {b} quyển truyện. Cả hai ngăn có bao nhiêu quyển truyện?', 22, 16, 'quyển'],
    ['Đàn gà nhà bà có {a} gà mái và {b} gà trống. Đàn gà có tất cả bao nhiêu con?', 24, 12, 'con'],
    ['Hộp thứ nhất có {a} chiếc bút màu, hộp thứ hai có {b} chiếc bút màu. Hai hộp có bao nhiêu chiếc bút màu?', 12, 12, 'chiếc'],
    ['Buổi sáng cửa hàng bán được {a} chiếc bánh, buổi chiều bán thêm {b} chiếc bánh. Cả ngày bán được bao nhiêu chiếc bánh?', 31, 25, 'chiếc'],
    ['Mai gấp được {a} ngôi sao giấy, Hà gấp được {b} ngôi sao giấy. Hai bạn gấp được tất cả bao nhiêu ngôi sao?', 23, 14, 'ngôi sao'],
    ['Sân trường có {a} bạn đang đá cầu, lát sau có thêm {b} bạn ra chơi cùng. Trên sân có tất cả bao nhiêu bạn?', 13, 5, 'bạn'],
    ['Bể cá có {a} con cá vàng và {b} con cá bảy màu. Trong bể có tất cả bao nhiêu con cá?', 10, 9, 'con cá']
  ]
  for (const [tpl, a, b, unit] of addStories) {
    if (col.count('medium') < TARGET_NEW) {
      const q = tpl.replace('{a}', String(a)).replace('{b}', String(b))
      col.addNumeric('medium', q, a + b, `Thực hiện phép cộng: ${a} + ${b} = ${a + b} (${unit}).`, unit)
    }
  }

  const subStories: [string, number, number, string][] = [
    ['Mẹ mua {a} quả trứng, mẹ đã dùng {b} quả để làm bánh. Mẹ còn lại bao nhiêu quả trứng?', 18, 6, 'quả trứng'],
    ['Cây táo có {a} quả chín, gió làm rụng {b} quả. Trên cây còn lại bao nhiêu quả táo?', 29, 7, 'quả táo'],
    ['Quyển vở của Nam có {a} trang, Nam đã viết hết {b} trang. Quyển vở còn bao nhiêu trang trắng?', 48, 25, 'trang'],
    ['Đội văn nghệ có {a} bạn, trong đó có {b} bạn nữ. Hỏi đội văn nghệ có bao nhiêu bạn nam?', 27, 14, 'bạn nam'],
    ['Bác Tư mang {a} bó rau ra chợ, bác đã bán được {b} bó. Bác Tư còn lại bao nhiêu bó rau?', 38, 23, 'bó rau'],
    ['Bãi đỗ xe có {a} chiếc ô tô, sau đó {b} chiếc rời bến. Trong bãi còn lại bao nhiêu chiếc ô tô?', 46, 14, 'chiếc'],
    ['Túi kẹo có {a} cái kẹo, bé chia cho các bạn {b} cái. Trong túi còn lại mấy cái kẹo?', 19, 8, 'cái kẹo'],
    ['Đàn vịt có {a} con đang bơi dưới ao, {b} con đã lên bờ. Dưới ao còn lại bao nhiêu con vịt?', 26, 11, 'con vịt'],
    ['Chùm bóng bay có {a} quả, bác bán hàng đã bán {b} quả. Chùm bóng còn lại bao nhiêu quả?', 35, 13, 'quả'],
    ['Lớp 1A có {a} học sinh, hôm nay có {b} bạn đi thi vẽ tranh. Trong lớp còn lại bao nhiêu bạn?', 36, 4, 'bạn']
  ]
  for (const [tpl, a, b, unit] of subStories) {
    if (col.count('medium') < TARGET_NEW) {
      const q = tpl.replace('{a}', String(a)).replace('{b}', String(b))
      col.addNumeric('medium', q, a - b, `Thực hiện phép trừ: ${a} - ${b} = ${a - b} (${unit}).`, unit)
    }
  }

  // Cộng trừ số đo độ dài cm
  for (const [a, b, isAdd] of [
    [12, 7, true], [15, 14, true], [23, 16, true], [30, 20, true], [41, 18, true], [25, 32, true], [50, 40, true],
    [19, 5, false], [28, 12, false], [37, 15, false], [49, 26, false], [68, 34, false], [85, 42, false], [70, 20, false],
    [54, 13, true], [66, 21, false], [42, 35, true], [95, 53, false]
  ] as [number, number, boolean][]) {
    if (col.count('medium') < TARGET_NEW) {
      if (isAdd) {
        col.addNumeric('medium', `Tính độ dài: ${a} cm + ${b} cm = ?`, a + b, `${a} + ${b} = ${a + b}, giữ nguyên đơn vị cm.`, 'cm')
      } else {
        col.addNumeric('medium', `Tính độ dài: ${a} cm - ${b} cm = ?`, a - b, `${a} - ${b} = ${a - b}, giữ nguyên đơn vị cm.`, 'cm')
      }
    }
  }

  // ============================================================================
  // HARD (Vận dụng: Tìm thành phần chưa biết, dãy số quy luật, toán lời văn 2 bước, ngày tháng & ghép hình)
  // ============================================================================
  // Tìm số còn thiếu trong phép cộng / trừ không nhớ
  for (const [b, sum] of [[5, 18], [7, 19], [12, 26], [15, 38], [23, 47], [31, 65], [24, 59], [40, 90], [16, 48], [33, 77], [21, 84], [14, 69], [25, 75], [32, 96], [41, 83], [17, 39]]) {
    if (col.count('hard') < TARGET_NEW) {
      const x = sum - b
      col.addNumeric('hard', `Tìm số thích hợp điền vào ô trống: [ ? ] + ${b} = ${sum}`, x, `Lấy tổng trừ số hạng đã biết: ${sum} - ${b} = ${x}.`)
    }
  }

  for (const [a, rem] of [[19, 6], [28, 13], [37, 12], [49, 25], [58, 31], [67, 42], [79, 36], [86, 54], [95, 43], [80, 30], [74, 21], [69, 18], [98, 65], [55, 22], [87, 35], [64, 40]]) {
    if (col.count('hard') < TARGET_NEW) {
      const x = a - rem
      col.addNumeric('hard', `Tìm số thích hợp điền vào ô trống: ${a} - [ ? ] = ${rem}`, x, `Vì ${a} - ${x} = ${rem} nên số cần tìm là ${a} - ${rem} = ${x}.`)
    }
  }

  for (const [b, diff] of [[6, 12], [11, 24], [14, 35], [22, 43], [30, 50], [15, 62], [23, 54], [31, 48], [17, 72], [26, 51], [13, 46], [20, 68]]) {
    if (col.count('hard') < TARGET_NEW) {
      const x = b + diff
      col.addNumeric('hard', `Điền số thích hợp vào chỗ chấm: ... - ${b} = ${diff}`, x, `Số trước dấu trừ bằng ${diff} + ${b} = ${x}.`)
    }
  }

  // Tìm số tự nhiên nằm kẹp giữa hai biểu thức (chỉ có đúng 1 giá trị nguyên)
  const sandwichCases: [number, number, number, number][] = [
    [10, 3, 10, 5], [12, 4, 20, 2], [20, 5, 30, 3], [31, 4, 39, 2],
    [40, 2, 48, 4], [52, 3, 59, 2], [60, 6, 70, 2], [71, 5, 79, 1],
    [15, 2, 21, 2], [24, 3, 30, 1], [33, 2, 39, 2], [44, 1, 49, 2]
  ]
  for (const [a, b, c, d] of sandwichCases) {
    const left = a + b
    const right = c - d
    if (right - left === 2 && col.count('hard') < TARGET_NEW) {
      const mid = left + 1
      col.addNumeric(
        'hard',
        `Tìm số tự nhiên x biết: ${a} + ${b} < x < ${c} - ${d}`,
        mid,
        `Ta có ${a} + ${b} = ${left} và ${c} - ${d} = ${right}. Số tự nhiên nằm giữa ${left} và ${right} là ${mid}.`
      )
    }
  }

  // Quy luật dãy số cách đều lớp 1
  const sequences: [number[], number, string][] = [
    [[2, 4, 6, 8], 10, 'Dãy số chẵn tăng thêm 2 đơn vị mỗi bước: 8 + 2 = 10.'],
    [[1, 3, 5, 7], 9, 'Dãy số lẻ tăng thêm 2 đơn vị mỗi bước: 7 + 2 = 9.'],
    [[11, 13, 15, 17], 19, 'Mỗi số sau lớn hơn số trước 2 đơn vị: 17 + 2 = 19.'],
    [[10, 20, 30, 40], 50, 'Dãy các số tròn chục tăng thêm 10: 40 + 10 = 50.'],
    [[90, 80, 70, 60], 50, 'Dãy số tròn chục giảm dần 10 đơn vị: 60 - 10 = 50.'],
    [[3, 6, 9, 12], 15, 'Mỗi số tăng thêm 3 đơn vị: 12 + 3 = 15.'],
    [[20, 18, 16, 14], 12, 'Mỗi số giảm đi 2 đơn vị: 14 - 2 = 12.'],
    [[15, 25, 35, 45], 55, 'Mỗi số tăng thêm 10 đơn vị: 45 + 10 = 55.'],
    [[85, 75, 65, 55], 45, 'Mỗi số giảm đi 10 đơn vị: 55 - 10 = 45.'],
    [[12, 22, 32, 42], 52, 'Hàng chục tăng thêm 1 sau mỗi số: 42 + 10 = 52.'],
    [[5, 15, 25, 35], 45, 'Mỗi số tăng thêm 10 đơn vị: 35 + 10 = 45.'],
    [[19, 16, 13, 10], 7, 'Mỗi số giảm đi 3 đơn vị: 10 - 3 = 7.']
  ]
  for (const [seq, nextVal, exp] of sequences) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', `Tìm số tiếp theo của dãy số: ${seq.join(', ')}, ...`, nextVal, exp)
    }
  }

  // Toán có lời văn 2 bước & tư duy thực tế lớp 1
  const twoStepStories: [string, number, string, string][] = [
    ['Sợi dây ruy-băng dài 25 cm, Lan cắt đi 12 cm rồi nối thêm một đoạn 6 cm. Sợi dây lúc này dài bao nhiêu cm?', 19, 'cm', '25 - 12 = 13 cm, nối thêm 6 cm được 13 + 6 = 19 cm.'],
    ['Trên xe buýt có 18 hành khách. Tới trạm có 5 người xuống xe và 4 người lên xe. Lúc này trên xe có bao nhiêu hành khách?', 17, 'người', '18 - 5 = 13 người, thêm 4 người lên là 13 + 4 = 17 người.'],
    ['Bình có 20 viên bi gồm bi xanh, bi đỏ và bi vàng. Biết có 10 bi xanh và 6 bi đỏ. Hỏi Bình có mấy viên bi vàng?', 4, 'viên bi', '20 - 10 - 6 = 4 viên bi vàng.'],
    ['Đoạn thẳng AB dài 11 cm, đoạn thẳng BC dài 8 cm (B nằm giữa A và C). Đoạn thẳng AC dài bao nhiêu cm?', 19, 'cm', 'Độ dài đoạn AC = AB + BC = 11 + 8 = 19 cm.'],
    ['Đoạn thẳng MN dài 27 cm, điểm I nằm giữa M và N sao cho MI = 14 cm. Độ dài đoạn IN là bao nhiêu cm?', 13, 'cm', 'IN = MN - MI = 27 - 14 = 13 cm.'],
    ['Từ các chữ số 3 và 7, lập được số lớn nhất có hai chữ số khác nhau là số nào?', 73, '', 'Chọn chữ số lớn hơn (7) làm hàng chục và 3 làm hàng đơn vị được 73.'],
    ['Từ các chữ số 2, 5, 9, số nhỏ nhất có hai chữ số khác nhau lập được là số nào?', 25, '', 'Chọn hàng chục nhỏ nhất là 2, hàng đơn vị nhỏ tiếp theo là 5, được 25.'],
    ['Từ các chữ số 1, 4, 8, số lớn nhất có hai chữ số khác nhau lập được là số nào?', 84, '', 'Hàng chục lớn nhất là 8, hàng đơn vị lớn tiếp theo là 4, được 84.'],
    ['Từ ba chữ số 4, 6 (được phép lặp lại chữ số), lập được tất cả bao nhiêu số có hai chữ số?', 4, 'số', 'Các số lập được là: 44, 46, 64, 66 — có tất cả 4 số.'],
    ['Từ ba chữ số 1, 2, 3, lập được bao nhiêu số có hai chữ số khác nhau?', 6, 'số', 'Các số là 12, 13, 21, 23, 31, 32 — tổng cộng 6 số.'],
    ['Trên một đường thẳng có 3 điểm A, B, C theo thứ tự đó. Có tất cả bao nhiêu đoạn thẳng trên hình?', 3, 'đoạn thẳng', 'Gồm 3 đoạn thẳng: AB, BC và AC.'],
    ['Trên một đường thẳng có 4 điểm A, B, C, D theo thứ tự đó. Có tất cả bao nhiêu đoạn thẳng?', 6, 'đoạn thẳng', 'Gồm AB, AC, AD, BC, BD, CD — tất cả 6 đoạn thẳng.'],
    ['Anh có 16 cái nhãn vở, anh cho em 3 cái thì hai anh em có số nhãn vở bằng nhau. Hỏi lúc đầu em có mấy cái nhãn vở?', 10, 'cái', 'Sau khi cho, anh còn 16 - 3 = 13 cái. Vậy lúc đầu em có 13 - 3 = 10 cái.'],
    ['Tổng của số lớn nhất có một chữ số và số nhỏ nhất có hai chữ số bằng bao nhiêu?', 19, '', 'Số lớn nhất có một chữ số là 9, số nhỏ nhất có hai chữ số là 10; 9 + 10 = 19.'],
    ['Hiệu giữa số lớn nhất có hai chữ số khác nhau và số nhỏ nhất có hai chữ số giống nhau là bao nhiêu?', 87, '', 'Số lớn nhất có hai chữ số khác nhau là 98, nhỏ nhất có hai chữ số giống nhau là 11; 98 - 11 = 87.'],
    ['Có bao nhiêu số tự nhiên có một chữ số (tính từ 0 đến 9)?', 10, 'số', 'Từ 0 đến 9 có tất cả 10 số tự nhiên có một chữ số.'],
    ['Có bao nhiêu số tròn chục có hai chữ số?', 9, 'số', 'Gồm 10, 20, 30, 40, 50, 60, 70, 80, 90 — tất cả 9 số.'],
    ['Nếu hôm nay là thứ Tư thì 3 ngày nữa là thứ mấy (ghi số thứ, ví dụ thứ Bảy điền 7)?', 7, '', 'Thứ Tư + 3 ngày: thứ Năm (1), thứ Sáu (2), thứ Bảy (3) -> thứ 7.'],
    ['Nếu hôm qua là thứ Ba thì ngày mai là thứ mấy (ghi số thứ, ví dụ thứ Năm điền 5)?', 5, '', 'Hôm qua là thứ Ba nên hôm nay là thứ Tư, ngày mai là thứ Năm (5).']
  ]
  for (const [q, ans, unit, exp] of twoStepStories) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', q, ans, exp, unit)
    }
  }

  // Các câu trắc nghiệm chữ về ngày tháng & hình ghép lớp 1
  const hardTextQuestions: [string, string, [string, string, string], string][] = [
    ['Hôm nay là thứ Sáu, vậy ngày mai là thứ mấy?', 'Thứ Bảy', ['Thứ Năm', 'Chủ nhật', 'Thứ Tư'], 'Sau thứ Sáu một ngày là thứ Bảy.'],
    ['Hôm nay là Chủ nhật, vậy ngày hôm qua là thứ mấy?', 'Thứ Bảy', ['Thứ Hai', 'Thứ Sáu', 'Thứ Năm'], 'Trước Chủ nhật một ngày là thứ Bảy.'],
    ['Ghép hai hình vuông bằng nhau sát cạnh nhau ta được hình gì?', 'Hình chữ nhật', ['Hình tam giác', 'Hình tròn', 'Hình lục giác'], 'Hai hình vuông bằng nhau ghép chung một cạnh tạo thành hình chữ nhật.'],
    ['Cắt đôi một tờ giấy hình vuông theo một đường chéo nối hai đỉnh đối diện, ta được hai hình gì?', 'Hai hình tam giác', ['Hai hình tròn', 'Hai hình vuông', 'Hai hình chữ nhật'], 'Đường chéo chia hình vuông thành hai hình tam giác vuông cân bằng nhau.'],
    ['Nếu ngày 12 tháng 5 là thứ Ba thì ngày 19 tháng 5 cùng năm là thứ mấy?', 'Thứ Ba', ['Thứ Tư', 'Thứ Hai', 'Chủ nhật'], 'Một tuần có 7 ngày, 12 + 7 = 19 nên ngày 19/5 vẫn là thứ Ba.'],
    ['Bạn Lan đứng xếp hàng: phía trước Lan có 4 bạn, phía sau Lan có 5 bạn. Hàng đó có tất cả mấy bạn?', '10 bạn', ['9 bạn', '8 bạn', '11 bạn'], 'Tính cả Lan là: 4 + 1 + 5 = 10 bạn.'],
    ['Bạn Minh đứng thứ 5 tính từ đầu hàng và cũng đứng thứ 5 tính từ cuối hàng. Hàng đó có bao nhiêu bạn?', '9 bạn', ['10 bạn', '8 bạn', '11 bạn'], 'Trước Minh có 4 bạn, sau Minh có 4 bạn, cộng Minh là 4 + 1 + 4 = 9 bạn.'],
    ['Số có hai chữ số mà chữ số hàng chục lớn hơn chữ số hàng đơn vị là 7 và hàng đơn vị bằng 2 là số nào?', '92', ['29', '72', '82'], 'Hàng đơn vị là 2, hàng chục là 2 + 7 = 9, ta được số 92.'],
    ['Số có hai chữ số giống nhau mà tổng hai chữ số của nó bằng 8 là số nào?', '44', ['88', '26', '62'], 'Hai chữ số giống nhau có tổng bằng 8 là 4 và 4, nên số đó là 44.'],
    ['Số có hai chữ số giống nhau mà tổng hai chữ số của nó bằng 12 là số nào?', '66', ['57', '75', '84'], 'Vì 6 + 6 = 12 và hai chữ số giống nhau nên số cần tìm là 66.']
  ]
  for (const [q, ans, wr, exp] of hardTextQuestions) {
    if (col.count('hard') < TARGET_NEW) {
      col.addText('hard', q, ans, wr, exp)
    }
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade1Questions()
