import { toanQuestions } from './seed'
import { GradeQuestionCollector } from './helpers'
import type { Question } from '../types'

function buildGrade3Questions(): readonly Question[] {
  const reserved = toanQuestions.filter(q => q.grade === 3).map(q => q.question)
  const col = new GradeQuestionCollector(3, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 3)

  // ============================================================================
  // EASY (Bảng nhân/chia 3, 4, 6, 7, 8, 9; nhân chia số 2-3 chữ số cho 1 chữ số; 1/k của một số; chữ số La Mã)
  // ============================================================================
  // Bảng nhân & chia 3, 4, 6, 7, 8, 9
  for (const a of [3, 4, 6, 7, 8, 9]) {
    for (const b of [4, 6, 7, 8, 9]) {
      if (a === 7 && b === 8) continue // seed
      if (col.count('easy') < TARGET_NEW) {
        col.addNumeric('easy', `Tính tích theo bảng nhân ${a}: ${a} × ${b} = ?`, a * b, `Theo bảng nhân ${a}: ${a} × ${b} = ${a * b}.`)
      }
      if (!(a === 9 && b === 8) && col.count('easy') < TARGET_NEW && (a + b) % 2 === 1) {
        col.addNumeric('easy', `Tính thương phép chia: ${a * b} : ${a} = ?`, b, `Vì ${a} × ${b} = ${a * b} nên ${a * b} : ${a} = ${b}.`)
      }
    }
  }

  // Nhân số có hai/ba chữ số với số có một chữ số
  const simpleMuls: [number, number][] = [
    [12, 4], [23, 3], [31, 3], [24, 2], [42, 2], [110, 5], [120, 4], [210, 3],
    [103, 3], [204, 2], [130, 3], [15, 6], [18, 5], [25, 4], [125, 4], [150, 6]
  ]
  for (const [a, b] of simpleMuls) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Tính kết quả phép nhân: ${a} × ${b} = ?`, a * b, `Nhân lần lượt từ hàng đơn vị sang trái: ${a} × ${b} = ${a * b}.`)
    }
  }

  // Chia tròn chục / ba chữ số cho số có một chữ số
  const simpleDivs: [number, number][] = [
    [84, 4], [96, 3], [68, 2], [360, 6], [420, 7], [560, 8], [810, 9], [630, 7],
    [480, 6], [540, 9], [350, 5], [280, 4], [93, 3], [88, 8]
  ]
  for (const [a, b] of simpleDivs) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Tính kết quả phép chia: ${a} : ${b} = ?`, a / b, `Thực hiện chia từ trái sang phải: ${a} : ${b} = ${a / b}.`)
    }
  }

  // Tìm một phần mấy của một số
  const unitFractions: [number, number, string][] = [
    [3, 27, 'kg'], [4, 36, 'm'], [5, 45, 'lít'], [6, 48, 'quả'], [7, 63, 'cm'],
    [8, 64, 'quyển'], [9, 81, 'bông hoa'], [3, 42, 'm'], [4, 60, 'phút'], [6, 72, 'kg']
  ]
  for (const [k, total, unit] of unitFractions) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Tìm 1/${k} của ${total} ${unit}?`, total / k, `Lấy ${total} chia cho ${k} ta được ${total / k} ${unit}.`, unit)
    }
  }

  // Số La Mã cơ bản lớp 3
  const romanPairs: [string, number][] = [
    ['III', 3], ['IV', 4], ['V', 5], ['VI', 6], ['VII', 7], ['VIII', 8], ['IX', 9],
    ['XI', 11], ['XII', 12], ['XIII', 13], ['XIV', 14], ['XV', 15], ['XVI', 16], ['XVII', 17], ['XVIII', 18], ['XIX', 19], ['XX', 20]
  ]
  for (const [rom, val] of romanPairs) {
    if (col.count('easy') < TARGET_NEW) {
      col.addNumeric('easy', `Số La Mã "${rom}" có giá trị bằng bao nhiêu?`, val, `Theo quy tắc chữ số La Mã, ${rom} biểu diễn số ${val}.`)
    }
  }

  // ============================================================================
  // MEDIUM (Thứ tự thực hiện phép tính, cộng trừ phạm vi 100 000, chu vi hình chữ nhật/vuông, gấp/giảm nhiều lần, đơn vị đo)
  // ============================================================================
  // Biểu thức không ngoặc (nhân chia trước, cộng trừ sau)
  const exprNoParen: [number, number, number, '+' | '-', '×' | ':'][] = [
    [15, 7, 4, '+', '×'], [32, 8, 6, '+', '×'], [90, 6, 9, '-', '×'], [100, 8, 7, '-', '×'],
    [45, 36, 4, '+', ':'], [80, 56, 7, '-', ':'], [64, 48, 6, '+', ':'], [120, 9, 8, '-', '×'],
    [25, 14, 5, '+', '×'], [150, 72, 8, '-', ':'], [50, 63, 9, '+', ':'], [95, 12, 6, '-', '×'],
    [38, 15, 4, '+', '×'], [110, 45, 5, '-', ':'], [72, 11, 7, '+', '×'], [200, 16, 5, '-', '×'],
    [44, 81, 9, '+', ':'], [130, 13, 6, '-', '×'], [19, 18, 3, '+', '×'], [85, 42, 6, '-', ':']
  ]
  for (const [a, b, c, op1, op2] of exprNoParen) {
    if (col.count('medium') < TARGET_NEW) {
      const second = op2 === '×' ? b * c : b / c
      const res = op1 === '+' ? a + second : a - second
      col.addNumeric(
        'medium',
        `Tính giá trị của biểu thức: ${a} ${op1} ${b} ${op2} ${c}`,
        res,
        `Thực hiện phép ${op2 === '×' ? 'nhân' : 'chia'} trước: ${b} ${op2} ${c} = ${second}, sau đó ${a} ${op1} ${second} = ${res}.`
      )
    }
  }

  // Biểu thức có dấu ngoặc
  const exprParen: [number, number, number, '+' | '-', '×' | ':'][] = [
    [18, 12, 4, '+', '×'], [54, 19, 3, '-', '×'], [36, 28, 8, '+', ':'], [75, 21, 6, '-', ':'],
    [24, 16, 5, '+', '×'], [82, 34, 8, '-', ':'], [47, 25, 9, '+', ':'], [63, 28, 4, '-', '×'],
    [15, 27, 7, '+', ':'], [91, 35, 7, '-', ':'], [29, 11, 6, '+', '×'], [60, 18, 6, '-', ':'],
    [33, 17, 5, '+', ':'], [84, 36, 4, '-', ':'], [14, 19, 3, '+', '×'], [70, 25, 5, '-', ':']
  ]
  for (const [a, b, c, op1, op2] of exprParen) {
    if (col.count('medium') < TARGET_NEW) {
      const inner = op1 === '+' ? a + b : a - b
      const res = op2 === '×' ? inner * c : inner / c
      col.addNumeric(
        'medium',
        `Tính giá trị của biểu thức: (${a} ${op1} ${b}) ${op2} ${c}`,
        res,
        `Tính trong ngoặc trước: ${a} ${op1} ${b} = ${inner}, rồi ${inner} ${op2} ${c} = ${res}.`
      )
    }
  }

  // Cộng trừ phạm vi 10 000 & 100 000
  const bigOps: [number, number, boolean][] = [
    [2450, 1380, true], [4620, 3190, true], [5740, 2860, true], [12500, 14300, true], [35400, 21800, true],
    [6800, 2450, false], [8320, 4710, false], [9500, 3850, false], [46000, 18500, false], [72400, 31600, false],
    [15250, 4750, true], [60000, 24000, false], [3120, 4880, true], [9050, 4320, false]
  ]
  for (const [a, b, isAdd] of bigOps) {
    if (col.count('medium') < TARGET_NEW) {
      const res = isAdd ? a + b : a - b
      col.addNumeric(
        'medium',
        `Tính: ${a} ${isAdd ? '+' : '-'} ${b} = ?`,
        res,
        `Đặt tính thẳng hàng từ phải sang trái: ${a} ${isAdd ? '+' : '-'} ${b} = ${res}.`,
        '',
        100,
        100
      )
    }
  }

  // Chu vi hình chữ nhật & hình vuông
  const rectDims: [number, number][] = [
    [15, 7], [18, 9], [24, 11], [25, 15], [32, 18], [28, 12], [35, 20], [42, 18], [21, 14], [27, 13]
  ]
  for (const [len, wid] of rectDims) {
    if (col.count('medium') < TARGET_NEW) {
      const p = (len + wid) * 2
      col.addNumeric(
        'medium',
        `Hình chữ nhật có chiều dài ${len} cm và chiều rộng ${wid} cm. Chu vi hình chữ nhật đó là bao nhiêu cm?`,
        p,
        `Chu vi = (${len} + ${wid}) × 2 = ${p} cm.`,
        'cm',
        2
      )
    }
  }
  for (const side of [7, 11, 13, 15, 18, 22, 25, 30]) {
    if (col.count('medium') < TARGET_NEW) {
      col.addNumeric(
        'medium',
        `Hình vuông có cạnh dài ${side} cm. Chu vi hình vuông đó là bao nhiêu cm?`,
        side * 4,
        `Chu vi hình vuông = ${side} × 4 = ${side * 4} cm.`,
        'cm',
        4
      )
    }
  }

  // Gấp một số lên nhiều lần, giảm một số đi nhiều lần, so sánh gấp mấy lần & đổi đơn vị g/kg, mm/m
  const g3MedStories: [string, number, string, string][] = [
    ['Đoạn dây thứ nhất dài 14 m, đoạn thứ hai dài gấp 3 lần đoạn thứ nhất. Đoạn thứ hai dài bao nhiêu mét?', 42, 'm', '14 × 3 = 42 m.'],
    ['Can to đựng 48 lít dầu, sau khi rót ra thì số dầu còn lại giảm đi 4 lần. Trong can còn lại bao nhiêu lít dầu?', 12, 'lít', '48 : 4 = 12 lít.'],
    ['Con gà cân nặng 2 kg, con lợn cân nặng 56 kg. Con lợn nặng gấp mấy lần con gà?', 28, 'lần', '56 : 2 = 28 lần.'],
    ['Sợi dây đỏ dài 54 m, sợi dây xanh dài 6 m. Sợi dây đỏ dài gấp mấy lần sợi dây xanh?', 9, 'lần', '54 : 6 = 9 lần.'],
    ['Buổi sáng bán được 16 kg cam, buổi chiều bán gấp 4 lần buổi sáng. Buổi chiều bán được bao nhiêu kg cam?', 64, 'kg', '16 × 4 = 64 kg.'],
    ['Một bao gạo có 63 kg, sau một tuần số gạo giảm đi 7 lần. Trong bao còn lại bao nhiêu kg gạo?', 9, 'kg', '63 : 7 = 9 kg.'],
    ['Đổi đơn vị khối lượng: 3 kg 400 g bằng bao nhiêu gam?', 3400, 'g', '3 kg = 3 000 g; 3 000 + 400 = 3 400 g.'],
    ['Đổi đơn vị khối lượng: 5 kg 50 g bằng bao nhiêu gam?', 5050, 'g', '5 kg = 5 000 g; 5 000 + 50 = 5 050 g.'],
    ['Đổi đơn vị dung tích: 2 lít 350 ml bằng bao nhiêu mi-li-lít?', 2350, 'ml', '2 lít = 2 000 ml; 2 000 + 350 = 2 350 ml.'],
    ['Đổi đơn vị độ dài: 6 cm 8 mm bằng bao nhiêu mi-li-mét?', 68, 'mm', '1 cm = 10 mm nên 6 cm 8 mm = 60 + 8 = 68 mm.'],
    ['Đổi đơn vị độ dài: 4 m 5 cm bằng bao nhiêu cm?', 405, 'cm', '4 m = 400 cm; 400 + 5 = 405 cm.'],
    ['Đổi đơn vị thời gian: 2 giờ 15 phút bằng bao nhiêu phút?', 135, 'phút', '2 giờ = 120 phút; 120 + 15 = 135 phút.'],
    ['Tháng Tư và tháng Sáu có tổng cộng bao nhiêu ngày?', 60, 'ngày', 'Tháng 4 có 30 ngày, tháng 6 có 30 ngày; 30 + 30 = 60 ngày.'],
    ['Tháng Bảy và tháng Tám liên tiếp nhau có tổng cộng bao nhiêu ngày?', 62, 'ngày', 'Tháng 7 và tháng 8 đều có 31 ngày; 31 + 31 = 62 ngày.'],
    ['Một hình tròn có bán kính R = 14 cm. Đường kính của hình tròn đó dài bao nhiêu cm?', 28, 'cm', 'Đường kính gấp 2 lần bán kính: 14 × 2 = 28 cm.'],
    ['Một hình tròn có đường kính dài 36 cm. Bán kính của hình tròn đó là bao nhiêu cm?', 18, 'cm', 'Bán kính bằng một nửa đường kính: 36 : 2 = 18 cm.'],
    ['Hình chữ nhật có chiều dài 2 dm và chiều rộng 8 cm. Chu vi hình chữ nhật đó là bao nhiêu cm?', 56, 'cm', 'Đổi 2 dm = 20 cm. Chu vi = (20 + 8) × 2 = 56 cm.'],
    ['Một năm thường (không phải năm nhuận) có tất cả bao nhiêu ngày?', 365, 'ngày', 'Năm thường có 365 ngày, năm nhuận có 366 ngày.'],
    ['Làm tròn số 4 720 đến hàng nghìn gần nhất ta được số nào?', 5000, '', 'Chữ số hàng trăm là 7 ≥ 5 nên làm tròn lên thành 5 000.'],
    ['Làm tròn số 6 380 đến hàng nghìn gần nhất ta được số nào?', 6000, '', 'Chữ số hàng trăm là 3 < 5 nên làm tròn xuống thành 6 000.'],
    ['Làm tròn số 2 850 đến hàng trăm gần nhất ta được số nào?', 2900, '', 'Chữ số hàng chục là 5 nên làm tròn lên thành 2 900.'],
    ['Làm tròn số 7 420 đến hàng trăm gần nhất ta được số nào?', 7400, '', 'Chữ số hàng chục là 2 < 5 nên làm tròn xuống thành 7 400.'],
    ['Diện tích của một tờ giấy màu hình chữ nhật có chiều dài 9 cm và chiều rộng 6 cm là bao nhiêu cm²?', 54, 'cm²', 'Diện tích = 9 × 6 = 54 cm².'],
    ['Diện tích của một viên gạch hình vuông có cạnh 8 cm là bao nhiêu cm²?', 64, 'cm²', 'Diện tích hình vuông = 8 × 8 = 64 cm².'],
    ['Diện tích của một nhãn vở hình chữ nhật dài 8 cm, rộng 5 cm là bao nhiêu cm²?', 40, 'cm²', 'Diện tích = 8 × 5 = 40 cm².'],
    ['Đổi đơn vị thời gian: 3 giờ 20 phút bằng bao nhiêu phút?', 200, 'phút', '3 giờ = 180 phút; 180 + 20 = 200 phút.'],
    ['Một tấm bìa hình tam giác có ba cạnh bằng nhau, mỗi cạnh dài 16 cm. Chu vi tấm bìa là bao nhiêu cm?', 48, 'cm', 'Chu vi = 16 × 3 = 48 cm.'],
    ['Mua 4 chiếc bút chì cùng loại, mỗi chiếc giá 6 nghìn đồng. Tổng số tiền phải trả là bao nhiêu nghìn đồng?', 24, 'nghìn đồng', '6 × 4 = 24 nghìn đồng.'],
    ['Một quyển truyện dày 96 trang, Lan đã đọc được 1/3 số trang. Lan đã đọc được bao nhiêu trang?', 32, 'trang', '96 : 3 = 32 trang.'],
    ['Một thùng có 84 quả cam, đã bán đi 1/4 số cam. Hỏi đã bán đi bao nhiêu quả cam?', 21, 'quả', '84 : 4 = 21 quả cam.']
  ]
  for (const [q, ans, unit, exp] of g3MedStories) {
    if (col.count('medium') < TARGET_NEW) {
      col.addNumeric('medium', q, ans, exp, unit)
    }
  }

  // ============================================================================
  // HARD (Phép chia có dư thực tế, diện tích hình chữ nhật/vuông, rút về đơn vị 2 bước, tìm x hai phép tính)
  // ============================================================================
  // Bài toán chia có dư (làm tròn lên khi xếp xe/thuyền/hộp & làm tròn xuống khi mua hàng/may áo)
  const ceilDivCases: [string, number, number, string][] = [
    ['Đoàn du lịch có {n} khách muốn qua sông, mỗi thuyền chở tối đa {k} khách (không kể người lái). Cần ít nhất bao nhiêu thuyền?', 38, 6, 'thuyền'],
    ['Có {n} quyển sách xếp vào các hộp, mỗi hộp chứa tối đa {k} quyển. Cần ít nhất bao nhiêu hộp để đựng hết sách?', 67, 8, 'hộp'],
    ['Xưởng có {n} lít mật ong rót vào các chai loại {k} lít. Cần ít nhất bao nhiêu chai để chứa hết số mật ong?', 45, 4, 'chai'],
    ['Lớp có {n} học sinh ngồi vào các bàn, mỗi bàn ngồi tối đa {k} em. Cần ít nhất bao nhiêu bàn học?', 35, 4, 'bàn'],
    ['Cần vận chuyển {n} bao xi măng, mỗi chuyến xe chở tối đa {k} bao. Cần ít nhất mấy chuyến xe?', 58, 7, 'chuyến'],
    ['Có {n} quả trứng xếp vào các vỉ, mỗi vỉ đựng tối đa {k} quả. Cần ít nhất bao nhiêu vỉ trứng?', 76, 6, 'vỉ'],
    ['Đội cứu trợ có {n} thùng mì chia lên các xuồng, mỗi xuồng chở tối đa {k} thùng. Cần ít nhất mấy xuồng?', 50, 9, 'xuồng'],
    ['Có {n} bánh trung thu đóng vào các hộp {k} bánh. Cần ít nhất bao nhiêu hộp để đựng hết bánh?', 43, 5, 'hộp']
  ]
  for (const [tpl, n, k, unit] of ceilDivCases) {
    if (col.count('hard') < TARGET_NEW) {
      const q = tpl.replace('{n}', String(n)).replace('{k}', String(k))
      const quot = Math.floor(n / k)
      const rem = n % k
      const ans = Math.ceil(n / k)
      col.addNumeric('hard', q, ans, `${n} : ${k} = ${quot} dư ${rem}, nên cần thêm 1 ${unit} nữa là ${ans} ${unit}.`, unit)
    }
  }

  const floorDivCases: [string, number, number, string][] = [
    ['May mỗi bộ đồng phục hết {k} m vải. Hỏi có {n} m vải thì may được nhiều nhất bao nhiêu bộ đồng phục?', 38, 3, 'bộ'],
    ['Mỗi chiếc bút giá {k} nghìn đồng. Minh có {n} nghìn đồng thì mua được nhiều nhất bao nhiêu chiếc bút?', 47, 5, 'chiếc'],
    ['Lắp mỗi chiếc xe đồ chơi cần {k} bánh xe. Có {n} bánh xe thì lắp được nhiều nhất bao nhiêu chiếc xe?', 59, 4, 'chiếc'],
    ['Mỗi hộp quà cần {k} bông hoa hồng. Có {n} bông hoa thì kết được nhiều nhất bao nhiêu hộp quà?', 68, 7, 'hộp'],
    ['Đóng mỗi chiếc ghế gỗ cần {k} thanh gỗ. Có {n} thanh gỗ thì đóng được tối đa bao nhiêu chiếc ghế?', 53, 6, 'chiếc'],
    ['Mỗi giỏ quà xếp đúng {k} quả táo. Có {n} quả táo thì xếp được tối đa bao nhiêu giỏ quà đủ chuẩn?', 75, 8, 'giỏ']
  ]
  for (const [tpl, n, k, unit] of floorDivCases) {
    if (col.count('hard') < TARGET_NEW) {
      const q = tpl.replace('{n}', String(n)).replace('{k}', String(k))
      const ans = Math.floor(n / k)
      const rem = n % k
      col.addNumeric('hard', q, ans, `${n} : ${k} = ${ans} dư ${rem}, nên chỉ làm/mua được tối đa ${ans} ${unit}.`, unit)
    }
  }

  // Bài toán rút về đơn vị (2 bước tính lớp 3)
  const unitaryCases: [string, number, number, number, string][] = [
    ['Có {total} cái bánh xếp đều vào {m} hộp. Hỏi {k} hộp như thế có bao nhiêu cái bánh?', 36, 4, 7, 'cái bánh'],
    ['Mua {m} quyển vở cùng loại hết {total} nghìn đồng. Hỏi mua {k} quyển vở như thế hết bao nhiêu nghìn đồng?', 40, 5, 8, 'nghìn đồng'],
    ['{m} can như nhau đựng đều được {total} lít dầu. Hỏi {k} can như thế đựng được bao nhiêu lít dầu?', 42, 6, 9, 'lít'],
    ['Xếp đều {total} chiếc ghế vào {m} hàng. Hỏi {k} hàng như thế có bao nhiêu chiếc ghế?', 48, 6, 5, 'chiếc ghế'],
    ['{m} bao gạo nặng đều nhau cân được {total} kg. Hỏi {k} bao gạo như thế nặng bao nhiêu kg?', 45, 5, 9, 'kg'],
    ['Trong {m} ngày xưởng dệt làm được {total} chiếc khăn. Với năng suất đó, {k} ngày xưởng làm được bao nhiêu chiếc khăn?', 56, 7, 4, 'chiếc khăn'],
    ['Có {total} viên kẹo chia đều vào {m} túi. Nếu có {k} viên kẹo như vậy thì chia được vào mấy túi?', 54, 6, 81, 'túi'],
    ['Rót đều {total} lít mật ong vào {m} can. Nếu có {k} lít mật ong thì cần bao nhiêu can như thế?', 35, 5, 63, 'can'],
    ['Xếp đều {total} quả cam vào {m} rổ. Hỏi có {k} quả cam thì xếp được mấy rổ như thế?', 48, 8, 72, 'rổ'],
    ['{m} xe tải nhỏ chở đều được {total} tấn hàng. Để chở hết {k} tấn hàng cần bao nhiêu xe tải như thế?', 24, 4, 54, 'xe']
  ]
  for (let i = 0; i < unitaryCases.length; i++) {
    const [tpl, total, m, k, unit] = unitaryCases[i]
    if (col.count('hard') < TARGET_NEW) {
      const perUnit = total / m
      const ans = i < 6 ? perUnit * k : k / perUnit
      const q = tpl.replace('{total}', String(total)).replace('{m}', String(m)).replace('{k}', String(k))
      const exp =
        i < 6
          ? `Mỗi phần có ${total} : ${m} = ${perUnit}. Vậy ${k} phần có ${perUnit} × ${k} = ${ans} (${unit}).`
          : `Mỗi phần chứa ${total} : ${m} = ${perUnit}. Vậy cần ${k} : ${perUnit} = ${ans} (${unit}).`
      col.addNumeric('hard', q, ans, exp, unit)
    }
  }

  // Diện tích hình vuông & hình chữ nhật nâng cao
  for (const side of [5, 6, 8, 9, 10, 11, 12]) {
    if (col.count('hard') < TARGET_NEW) {
      const perim = side * 4
      const area = side * side
      col.addNumeric(
        'hard',
        `Một hình vuông có chu vi là ${perim} cm. Diện tích hình vuông đó bằng bao nhiêu cm²?`,
        area,
        `Cạnh hình vuông = ${perim} : 4 = ${side} cm. Diện tích = ${side} × ${side} = ${area} cm².`,
        'cm²'
      )
    }
  }

  const rectAreaCases: [number, number][] = [
    [12, 5], [14, 6], [15, 8], [16, 7], [18, 5], [20, 9], [13, 7], [11, 8], [17, 6], [25, 4]
  ]
  for (const [len, wid] of rectAreaCases) {
    if (col.count('hard') < TARGET_NEW) {
      const perim = (len + wid) * 2
      const area = len * wid
      col.addNumeric(
        'hard',
        `Hình chữ nhật có chu vi ${perim} cm và chiều dài ${len} cm. Diện tích hình chữ nhật đó là bao nhiêu cm²?`,
        area,
        `Nửa chu vi = ${perim} : 2 = ${len + wid} cm => chiều rộng = ${len + wid} - ${len} = ${wid} cm. Diện tích = ${len} × ${wid} = ${area} cm².`,
        'cm²'
      )
    }
  }

  // Toán lời văn hai bước gấp lần + tổng / hiệu
  const multiFoldStories: [string, number, string, string][] = [
    ['Ngăn trên có 18 quyển sách, số sách ngăn dưới gấp 3 lần ngăn trên. Cả hai ngăn có tất cả bao nhiêu quyển sách?', 72, 'quyển', 'Ngăn dưới có 18 × 3 = 54 quyển. Cả hai ngăn có 18 + 54 = 72 quyển.'],
    ['Thùng thứ nhất có 24 lít dầu, thùng thứ hai có số dầu giảm đi 3 lần so với thùng thứ nhất. Cả hai thùng có bao nhiêu lít dầu?', 32, 'lít', 'Thùng thứ hai có 24 : 3 = 8 lít. Cả hai thùng có 24 + 8 = 32 lít.'],
    ['Con lợn con nặng 15 kg, con lợn mẹ nặng gấp 5 lần lợn con. Lợn mẹ nặng hơn lợn con bao nhiêu kg?', 60, 'kg', 'Lợn mẹ nặng 15 × 5 = 75 kg. Lợn mẹ hơn lợn con 75 - 15 = 60 kg.'],
    ['Tổ Một trồng được 16 cây xanh, tổ Hai trồng gấp đôi tổ Một, tổ Ba trồng ít hơn tổ Hai 5 cây. Tổ Ba trồng bao nhiêu cây?', 27, 'cây', 'Tổ Hai trồng 16 × 2 = 32 cây. Tổ Ba trồng 32 - 5 = 27 cây.'],
    ['Ghép 3 viên gạch hình vuông cạnh 6 cm sát nhau thành một hàng ngang được hình chữ nhật. Chu vi hình chữ nhật mới là bao nhiêu cm?', 48, 'cm', 'Hình chữ nhật mới có chiều dài 6 × 3 = 18 cm, rộng 6 cm. Chu vi = (18 + 6) × 2 = 48 cm.'],
    ['Ghép 2 hình vuông cạnh 8 cm sát nhau thành một hình chữ nhật. Diện tích hình chữ nhật tạo thành là bao nhiêu cm²?', 128, 'cm²', 'Diện tích mỗi hình vuông là 8 × 8 = 64 cm², ghép 2 hình có diện tích 64 × 2 = 128 cm².'],
    ['Một phép chia có số chia là 7, thương là 14 và số dư là số dư lớn nhất có thể. Số bị chia là bao nhiêu?', 104, '', 'Số chia là 7 nên số dư lớn nhất là 6. Số bị chia = 14 × 7 + 6 = 104.'],
    ['Một phép chia có số chia là 8, thương là 12 và số dư là số dư lớn nhất có thể. Số bị chia là bao nhiêu?', 103, '', 'Số chia là 8 nên số dư lớn nhất là 7. Số bị chia = 12 × 8 + 7 = 103.'],
    ['Một phép chia có số chia là 6, thương là 25 và số dư là 4. Số bị chia bằng bao nhiêu?', 154, '', 'Số bị chia = 25 × 6 + 4 = 154.'],
    ['Một phép chia có số chia là 9, thương là 15 và số dư lớn nhất có thể. Số bị chia bằng bao nhiêu?', 143, '', 'Số dư lớn nhất là 8. Số bị chia = 15 × 9 + 8 = 143.']
  ]
  for (const [q, ans, unit, exp] of multiFoldStories) {
    if (col.count('hard') < TARGET_NEW) {
      col.addNumeric('hard', q, ans, exp, unit)
    }
  }

  // Tìm x trong biểu thức 2 bước lớp 3
  const twoStepEquations: [number, number, number][] = [
    [3, 12, 9], [4, 15, 8], [5, 20, 11], [6, 18, 7], [7, 14, 9], [8, 25, 6],
    [9, 10, 8], [4, 28, 12], [6, 30, 11], [5, 35, 13], [3, 24, 15], [7, 21, 8],
    [8, 16, 9], [9, 27, 7], [6, 12, 14], [5, 18, 16], [4, 19, 13], [7, 25, 10],
    [8, 32, 11], [9, 18, 12], [3, 17, 18], [6, 22, 13], [5, 29, 14], [4, 31, 15],
    [7, 19, 11], [8, 13, 12], [9, 14, 10], [6, 25, 15], [5, 42, 12], [4, 36, 14],
    [3, 29, 16], [7, 32, 12], [8, 27, 14], [9, 35, 11], [6, 41, 16], [5, 23, 17],
    [4, 45, 18], [7, 16, 15], [8, 21, 13], [9, 19, 14], [3, 38, 19], [6, 17, 18],
    [5, 31, 19], [4, 27, 17], [7, 28, 14], [8, 35, 15], [9, 22, 13]
  ]
  for (let i = 0; i < twoStepEquations.length && col.count('hard') < TARGET_NEW; i++) {
    const [a, b, xVal] = twoStepEquations[i]
    if (i % 2 === 0) {
      const rhs = a * xVal + b
      col.addNumeric(
        'hard',
        `Tìm x biết: ${a} × x + ${b} = ${rhs}`,
        xVal,
        `${a} × x = ${rhs} - ${b} = ${a * xVal}, suy ra x = ${a * xVal} : ${a} = ${xVal}.`
      )
    } else {
      const rhs = xVal + b
      const dividend = rhs - b
      col.addNumeric(
        'hard',
        `Tìm x biết: x : ${a} + ${b} = ${rhs}`,
        dividend * a,
        `x : ${a} = ${rhs} - ${b} = ${dividend}, suy ra x = ${dividend} × ${a} = ${dividend * a}.`
      )
    }
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade3Questions()
