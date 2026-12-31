import { buildTiengAnhGrade, type TiengAnhTuple } from './helpers'

// Lớp 2 (GDPT 2018): Số đếm 11–20, Các thứ trong tuần, Đồ ăn & Thức uống,
// Hình khối & Đồ chơi, Động từ với Can/Can't, Giới từ (in, on, under, behind, next to).

const NUMBERS_11_20: readonly [number, string][] = [
  [11, 'eleven'],
  [12, 'twelve'],
  [13, 'thirteen'],
  [14, 'fourteen'],
  [15, 'fifteen'],
  [16, 'sixteen'],
  [17, 'seventeen'],
  [18, 'eighteen'],
  [19, 'nineteen'],
  [20, 'twenty']
]

const DAYS_OF_WEEK: readonly [string, string, string][] = [
  ['Thứ Hai', 'Monday', 'Tuesday/Sunday/Friday'],
  ['Thứ Ba', 'Tuesday', 'Monday/Thursday/Saturday'],
  ['Thứ Tư', 'Wednesday', 'Tuesday/Thursday/Friday'],
  ['Thứ Năm', 'Thursday', 'Tuesday/Wednesday/Saturday'],
  ['Thứ Sáu', 'Friday', 'Thursday/Saturday/Monday'],
  ['Thứ Bảy', 'Saturday', 'Sunday/Friday/Tuesday'],
  ['Chủ Nhật', 'Sunday', 'Saturday/Monday/Wednesday']
]

const FOOD_DRINKS: readonly [string, string, string][] = [
  ['bánh mì', 'bread', 'phô mai/cơm/trứng'],
  ['cơm', 'rice', 'bánh mì/mì/súp'],
  ['thịt gà', 'chicken', 'thịt bò/cá/trứng'],
  ['cá', 'fish', 'thịt gà/bánh mì/sữa'],
  ['trứng', 'egg', 'bánh ngọt/kem/bơ'],
  ['kem', 'ice cream', 'bánh quy/kẹo/sữa chua'],
  ['bánh ngọt', 'cake', 'bánh mì/kẹo/kem'],
  ['bánh quy', 'cookie', 'bánh mì/kẹo/sữa'],
  ['nước ép', 'juice', 'nước lọc/sữa/trà'],
  ['nước lọc', 'water', 'nước ép/sữa/nước ngọt'],
  ['phô mai', 'cheese', 'bơ/bánh mì/trứng'],
  ['mì sợi', 'noodles', 'cơm/cháo/bánh mì'],
  ['súp', 'soup', 'cơm/thịt/trái cây'],
  ['xoài', 'mango', 'dưa hấu/nho/lê'],
  ['dưa hấu', 'watermelon', 'xoài/cam/dứa'],
  ['nho', 'grapes', 'táo/lê/xoài']
]

const SHAPES_TOYS: readonly [string, string, string][] = [
  ['hình tròn', 'circle', 'hình vuông/hình tam giác/hình chữ nhật'],
  ['hình vuông', 'square', 'hình tròn/hình tam giác/hình ngôi sao'],
  ['hình tam giác', 'triangle', 'hình vuông/hình tròn/hình chữ nhật'],
  ['hình chữ nhật', 'rectangle', 'hình vuông/hình tam giác/hình tròn'],
  ['hình trái tim', 'heart', 'hình ngôi sao/hình tròn/hình vuông'],
  ['người máy đồ chơi', 'robot', 'gấu bông/con diều/ô tô đồ chơi'],
  ['gấu bông', 'teddy bear', 'búp bê/người máy/quả bóng'],
  ['xếp hình', 'puzzle', 'con diều/búp bê/xe tải'],
  ['xe tải đồ chơi', 'truck', 'tàu hỏa/máy bay/thuyền'],
  ['tàu hỏa đồ chơi', 'train', 'ô tô/xe buýt/máy bay'],
  ['máy bay đồ chơi', 'plane', 'tàu hỏa/thuyền/xe đạp'],
  ['thuyền đồ chơi', 'boat', 'xe buýt/máy bay/ô tô']
]

const ACTIONS: readonly [string, string, string][] = [
  ['chạy', 'run', 'nhảy/đi bộ/bơi'],
  ['nhảy lên', 'jump', 'chạy/bơi/trèo'],
  ['bơi', 'swim', 'bay/chạy/hát'],
  ['bay', 'fly', 'bơi/nhảy/ngủ'],
  ['hát', 'sing', 'múa/vẽ/đọc'],
  ['múa, nhảy', 'dance', 'hát/ngủ/chạy'],
  ['vẽ tranh', 'draw', 'viết/đọc/hát'],
  ['đọc sách', 'read', 'viết/vẽ/nghe'],
  ['viết chữ', 'write', 'đọc/vẽ/nói'],
  ['đi bộ', 'walk', 'chạy/nhảy/bơi'],
  ['trèo cây', 'climb', 'bơi/bay/ngủ'],
  ['đá bóng', 'kick', 'ném/bắt/nhảy']
]

const CLOTHES_WEATHER: readonly [string, string, string][] = [
  ['áo sơ mi', 'shirt', 'quần dài/váy/áo khoác'],
  ['váy đầm', 'dress', 'áo phông/quần ngắn/mũ'],
  ['quần ngắn', 'shorts', 'quần dài/váy/tất'],
  ['áo khoác', 'jacket', 'áo phông/quần ngắn/giày'],
  ['đôi tất', 'socks', 'đôi giày/cái mũ/cái áo'],
  ['trời nắng', 'sunny', 'trời mưa/trời gió/trời nhiều mây'],
  ['trời mưa', 'rainy', 'trời nắng/trời tuyết/trời nóng'],
  ['trời gió', 'windy', 'trời nắng/trời mưa/trời lạnh']
]

function buildEasy(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = []

  // 10 số 11-20
  for (let i = 0; i < NUMBERS_11_20.length; i++) {
    const [num, en] = NUMBERS_11_20[i]
    const w1 = NUMBERS_11_20[(i + 1) % 10][1]
    const w2 = NUMBERS_11_20[(i + 2) % 10][1]
    const w3 = NUMBERS_11_20[(i + 3) % 10][1]
    out.push([`Số ${num} trong tiếng Anh viết là gì?`, en, [w1, w2, w3], `Số ${num} viết là "${en}".`])
  }

  // 10 số 11-20 ngược lại
  for (let i = 0; i < NUMBERS_11_20.length; i++) {
    const [num, en] = NUMBERS_11_20[i]
    const w1 = String(NUMBERS_11_20[(i + 1) % 10][0])
    const w2 = String(NUMBERS_11_20[(i + 3) % 10][0])
    const w3 = String(NUMBERS_11_20[(i + 5) % 10][0])
    out.push([`Từ "${en}" chỉ số nào?`, String(num), [w1, w2, w3], `"${en}" là số ${num}.`])
  }

  // 7 thứ trong tuần
  for (const [vi, en, wrongStr] of DAYS_OF_WEEK) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`"${vi}" trong tiếng Anh là thứ nào?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }

  // 16 đồ ăn & thức uống (tiếng Anh -> tiếng Việt)
  for (const [vi, en, wrongStr] of FOOD_DRINKS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Món "${en}" trong tiếng Việt nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }

  // 16 đồ ăn & thức uống (tiếng Việt -> tiếng Anh)
  const foodWords = FOOD_DRINKS.map(x => x[1])
  for (let i = 0; i < FOOD_DRINKS.length; i++) {
    const [vi, en] = FOOD_DRINKS[i]
    const w1 = foodWords[(i + 1) % foodWords.length]
    const w2 = foodWords[(i + 2) % foodWords.length]
    const w3 = foodWords[(i + 3) % foodWords.length]
    out.push([`Từ tiếng Anh nào có nghĩa là "${vi}"?`, en, [w1, w2, w3], `"${vi}" trong tiếng Anh là "${en}".`])
  }

  // 12 hình khối & đồ chơi
  for (const [vi, en, wrongStr] of SHAPES_TOYS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ "${en}" trong tiếng Việt nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }

  // 12 động từ hành động
  for (const [vi, en, wrongStr] of ACTIONS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Động từ "${en}" có nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }

  // 8 quần áo & thời tiết
  for (const [vi, en, wrongStr] of CLOTHES_WEATHER) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ "${en}" có nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }

  // 8 giới từ vị trí cơ bản
  const preps: readonly [string, string, [string, string, string]][] = [
    ['in', 'ở bên trong', ['ở bên trên', 'ở bên dưới', 'ở đằng sau']],
    ['on', 'ở bên trên', ['ở bên trong', 'ở bên dưới', 'ở phía trước']],
    ['under', 'ở bên dưới', ['ở bên trên', 'ở bên trong', 'ở bên cạnh']],
    ['behind', 'ở đằng sau', ['ở phía trước', 'ở bên trong', 'ở bên trên']],
    ['next to', 'ở bên cạnh', ['ở bên dưới', 'ở đằng sau', 'ở bên trong']],
    ['in front of', 'ở phía trước', ['ở đằng sau', 'ở bên dưới', 'ở bên trong']],
    ['near', 'ở gần', ['ở xa', 'ở bên trong', 'ở bên dưới']],
    ['between', 'ở giữa hai vật', ['ở bên trên', 'ở đằng sau', 'ở bên trong']]
  ]
  for (const [en, vi, wrongs] of preps) {
    out.push([`Giới từ "${en}" chỉ vị trí nào?`, vi, wrongs, `Giới từ "${en}" nghĩa là ${vi}.`])
  }

  return out
}

function buildMedium(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Chọn từ đúng cho câu: "What day is it ___?"', 'today', ['yesterday', 'nowhere', 'always'], 'Câu hỏi thứ trong tuần là "What day is it today?"'],
    ['Sau thứ Hai (Monday) là thứ mấy?', 'Tuesday', ['Sunday', 'Wednesday', 'Friday'], 'Sau Monday (Thứ Hai) là Tuesday (Thứ Ba).'],
    ['Sau thứ Tư (Wednesday) là thứ mấy?', 'Thursday', ['Tuesday', 'Friday', 'Monday'], 'Sau Wednesday (Thứ Tư) là Thursday (Thứ Năm).'],
    ['Sau thứ Sáu (Friday) là thứ mấy?', 'Saturday', ['Thursday', 'Sunday', 'Tuesday'], 'Sau Friday (Thứ Sáu) là Saturday (Thứ Bảy).'],
    ['Trước Chủ Nhật (Sunday) là thứ mấy?', 'Saturday', ['Monday', 'Friday', 'Thursday'], 'Trước Sunday (Chủ Nhật) là Saturday (Thứ Bảy).'],
    ['Trước thứ Sáu (Friday) là thứ mấy?', 'Thursday', ['Saturday', 'Wednesday', 'Tuesday'], 'Trước Friday (Thứ Sáu) là Thursday (Thứ Năm).'],
    ['Câu nào dùng để hỏi "Bạn có thể bơi không?"', 'Can you swim?', ['Do you swim?', 'Are you swim?', 'Is you swim?'], 'Dùng "Can you + động từ nguyên thể?" để hỏi khả năng.'],
    ['Để trả lời "Yes, I can." cho câu hỏi "Can you ride a bike?", nghĩa là gì?', 'Có, mình biết đi xe đạp.', ['Không, mình không biết.', 'Mình thích xe đạp.', 'Đó là xe đạp của mình.'], '"Yes, I can." nghĩa là có thể làm được.'],
    ['Con chim có thể bay. Câu nào viết đúng?', 'A bird can fly.', ["A bird can't fly.", 'A bird is fly.', 'A bird are fly.'], 'Dùng "can + động từ" để nói khả năng tự nhiên.'],
    ['Con cá không thể đi bộ. Câu nào viết đúng?', "A fish can't walk.", ['A fish can walk.', 'A fish not walk.', 'A fish is walk.'], '"can\'t" nghĩa là không thể.'],
    ['Quả bóng ở dưới gầm bàn. Điền giới từ đúng: "The ball is ___ the table."', 'under', ['in', 'on', 'between'], '"under" nghĩa là ở dưới.'],
    ['Quyển sách ở trên mặt bàn. Điền giới từ đúng: "The book is ___ the desk."', 'on', ['in', 'under', 'behind'], '"on" nghĩa là ở trên bề mặt.'],
    ['Cây bút ở trong hộp bút. Điền giới từ đúng: "The pen is ___ the pencil case."', 'in', ['on', 'under', 'next to'], '"in" nghĩa là ở bên trong.'],
    ['Con mèo trốn sau cánh cửa. Điền giới từ đúng: "The cat is ___ the door."', 'behind', ['in', 'on', 'under'], '"behind" nghĩa là ở đằng sau.'],
    ['Chọn câu đúng để hỏi "Quả bóng ở đâu?"', 'Where is the ball?', ['What is the ball?', 'Who is the ball?', 'How is the ball?'], '"Where" dùng để hỏi vị trí, nơi chốn.'],
    ['Chọn từ khác loại: Monday, Friday, cookie, Sunday.', 'cookie', ['Monday', 'Friday', 'Sunday'], '"cookie" là bánh quy, ba từ kia là các thứ trong tuần.'],
    ['Chọn từ khác loại: circle, square, chicken, triangle.', 'chicken', ['circle', 'square', 'triangle'], '"chicken" là món ăn/con vật, ba từ kia là hình khối.'],
    ['Chọn từ khác loại: bread, noodles, juice, robot.', 'robot', ['bread', 'noodles', 'juice'], '"robot" là đồ chơi, ba từ kia là đồ ăn thức uống.'],
    ['Chọn từ khác loại: run, jump, swim, shirt.', 'shirt', ['run', 'jump', 'swim'], '"shirt" là quần áo, ba từ kia là động từ hành động.'],
    ['Chọn từ khác loại: eleven, fifteen, twenty, rainy.', 'rainy', ['eleven', 'fifteen', 'twenty'], '"rainy" chỉ thời tiết, ba từ kia là số đếm.']
  ]

  // 20 phép cộng bằng tiếng Anh cho kết quả từ 11 đến 20
  for (let i = 0; i < 10; i++) {
    const a = 5 + (i % 5)
    const b = 6 + Math.floor(i / 5) * 4 + (i % 3)
    const sum = a + b
    if (sum >= 11 && sum <= 20) {
      const targetWord = NUMBERS_11_20[sum - 11][1]
      const w1 = NUMBERS_11_20[(sum - 10) % 10][1]
      const w2 = NUMBERS_11_20[(sum - 9) % 10][1]
      const w3 = NUMBERS_11_20[(sum - 8) % 10][1]
      out.push([
        `Tính kết quả bằng tiếng Anh: ${a} + ${b} = ?`,
        targetWord,
        [w1, w2, w3],
        `${a} + ${b} = ${sum}, đọc là "${targetWord}".`
      ])
    }
  }

  // 16 câu ghép cụm "số lượng (11-20) + đồ vật/đồ ăn"
  const countItems: readonly [number, string, string, string][] = [
    [11, 'eleven', 'apples', 'mười một quả táo'],
    [12, 'twelve', 'books', 'mười hai quyển sách'],
    [13, 'thirteen', 'cookies', 'mười ba cái bánh quy'],
    [14, 'fourteen', 'robots', 'mười bốn người máy'],
    [15, 'fifteen', 'stars', 'mười lăm ngôi sao'],
    [16, 'sixteen', 'pencils', 'mười sáu cây bút chì'],
    [17, 'seventeen', 'eggs', 'mười bảy quả trứng'],
    [18, 'eighteen', 'balls', 'mười tám quả bóng'],
    [19, 'nineteen', 'birds', 'mười chín con chim'],
    [20, 'twenty', 'flowers', 'hai mươi bông hoa']
  ]
  for (const [num, numEn, noun, vi] of countItems) {
    out.push([
      `Cụm từ "${numEn} ${noun}" có nghĩa là gì?`,
      vi,
      [`${num - 1} ${vi.split(' ').slice(2).join(' ')}`, `${num + 1 > 20 ? 10 : num + 1} ${vi.split(' ').slice(2).join(' ')}`, `một ${vi.split(' ').slice(2).join(' ')}`],
      `"${numEn}" là ${num}, nên "${numEn} ${noun}" là ${vi}.`
    ])
  }

  // 20 câu điền chữ cái còn thiếu cho từ vựng Lớp 2
  const blanks: readonly [string, string, string, [string, string, string]][] = [
    ['M_nday (Thứ Hai)', 'o', 'Monday', ['a', 'e', 'u']],
    ['Fr_day (Thứ Sáu)', 'i', 'Friday', ['a', 'e', 'o']],
    ['S_nday (Chủ Nhật)', 'u', 'Sunday', ['a', 'o', 'i']],
    ['br_ad (bánh mì)', 'e', 'bread', ['a', 'i', 'o']],
    ['r_ce (cơm)', 'i', 'rice', ['a', 'e', 'u']],
    ['j_ice (nước ép)', 'u', 'juice', ['a', 'o', 'i']],
    ['w_ter (nước lọc)', 'a', 'water', ['e', 'i', 'o']],
    ['c_rcle (hình tròn)', 'i', 'circle', ['a', 'e', 'u']],
    ['squ_re (hình vuông)', 'a', 'square', ['e', 'i', 'o']],
    ['r_bot (người máy)', 'o', 'robot', ['a', 'e', 'u']],
    ['tr_ck (xe tải)', 'u', 'truck', ['a', 'e', 'o']],
    ['tr_in (tàu hỏa)', 'a', 'train', ['e', 'i', 'o']],
    ['pl_ne (máy bay)', 'a', 'plane', ['e', 'i', 'u']],
    ['b_at (con thuyền)', 'o', 'boat', ['a', 'e', 'i']],
    ['sw_m (bơi lội)', 'i', 'swim', ['a', 'e', 'o']],
    ['j_mp (nhảy lên)', 'u', 'jump', ['a', 'e', 'o']],
    ['d_nce (múa)', 'a', 'dance', ['e', 'i', 'o']],
    ['sh_rt (áo sơ mi)', 'i', 'shirt', ['a', 'e', 'u']],
    ['dr_ss (váy đầm)', 'e', 'dress', ['a', 'i', 'o']],
    ['s_nny (trời nắng)', 'u', 'sunny', ['a', 'e', 'o']]
  ]
  for (const [masked, ans, full, wrongs] of blanks) {
    out.push([`Điền chữ cái còn thiếu: "${masked}"`, ans, wrongs, `Từ đầy đủ là "${full}".`])
  }

  // 20 câu hỏi mẫu câu "Do you like...?" / "Can you...?" / "What shape is it?"
  const dialogues: readonly [string, string, [string, string, string], string][] = [
    ['Khi bạn hỏi "Do you like pizza?", câu trả lời đồng ý là gì?', 'Yes, I do.', ['Yes, I am.', 'Yes, I can.', 'Yes, it is.'], 'Câu hỏi bắt đầu bằng "Do you...?" trả lời bằng "Yes, I do."'],
    ['Khi bạn hỏi "Do you like milk?", câu trả lời không thích là gì?', "No, I don't.", ["No, I'm not.", "No, I can't.", "No, it isn't."], 'Phủ định cho "Do you...?" là "No, I don\'t."'],
    ['Khi bạn hỏi "Is it a square?", câu trả lời đúng là gì?', 'Yes, it is.', ['Yes, I am.', 'Yes, I do.', 'Yes, they are.'], 'Câu hỏi "Is it...?" trả lời "Yes, it is." hoặc "No, it isn\'t."'],
    ['Khi bạn hỏi "Is it a circle?" nhưng thực ra là hình tam giác, em trả lời:', "No, it isn't.", ["No, I don't.", "No, I'm not.", "No, I can't."], 'Phủ định của "Is it...?" là "No, it isn\'t."'],
    ['Câu "I want some water, please." có nghĩa là gì?', 'Mình muốn uống một ít nước.', ['Mình không thích uống nước.', 'Mình có một chai nước.', 'Nước ở trên bàn.'], '"I want some..." dùng để bày tỏ mong muốn lịch sự.'],
    ['Câu "I have a new teddy bear." nghĩa là gì?', 'Mình có một chú gấu bông mới.', ['Mình thích vẽ gấu bông.', 'Chú gấu bông ở dưới ghế.', 'Đây là người máy của mình.'], '"new teddy bear" là chú gấu bông mới.'],
    ['Chọn từ thích hợp: "I ___ ride a bike." (Mình biết đi xe đạp)', 'can', ['am', 'is', 'has'], 'Dùng "can" để nói về khả năng làm gì.'],
    ['Chọn từ thích hợp: "She ___ sing very well." (Bạn ấy hát rất hay)', 'can', ['are', 'am', 'have'], '"can" dùng chung cho mọi ngôi, theo sau là động từ nguyên thể.'],
    ['Chọn từ thích hợp: "Look! The kite is ___ the tree." (Con diều mắc trên cây)', 'in', ['under', 'between', 'from'], 'Con diều vướng trong tán cây dùng "in the tree".'],
    ['Chọn từ thích hợp: "My shoes are ___ the bed." (Giày của mình ở dưới gầm giường)', 'under', ['in', 'on', 'at'], '"under the bed" nghĩa là ở dưới gầm giường.'],
    ['Chọn từ thích hợp: "There is a clock ___ the wall." (Có một cái đồng hồ trên tường)', 'on', ['in', 'under', 'behind'], 'Vật gắn trên mặt tường dùng giới từ "on".'],
    ['Chọn từ thích hợp: "The boy is hiding ___ the tree." (Cậu bé trốn sau cái cây)', 'behind', ['on', 'under', 'into'], '"behind" nghĩa là ở phía sau.'],
    ['Số nào nằm ngay giữa "twelve" và "fourteen"?', 'thirteen', ['eleven', 'fifteen', 'sixteen'], 'Giữa 12 (twelve) và 14 (fourteen) là 13 (thirteen).'],
    ['Số nào nằm ngay giữa "seventeen" và "nineteen"?', 'eighteen', ['sixteen', 'twenty', 'fifteen'], 'Giữa 17 (seventeen) và 19 (nineteen) là 18 (eighteen).'],
    ['Số nào lớn hơn "fifteen" và nhỏ hơn "seventeen"?', 'sixteen', ['fourteen', 'eighteen', 'nineteen'], 'Giữa 15 và 17 là 16 (sixteen).'],
    ['Số nào đứng ngay trước "twenty"?', 'nineteen', ['eighteen', 'seventeen', 'eleven'], 'Ngay trước 20 (twenty) là 19 (nineteen).'],
    ['Số nào đứng ngay sau "ten"?', 'eleven', ['twelve', 'thirteen', 'nine'], 'Ngay sau 10 (ten) là 11 (eleven).'],
    ['Ngày cuối tuần gồm hai ngày nào?', 'Saturday and Sunday', ['Monday and Tuesday', 'Wednesday and Thursday', 'Thursday and Friday'], 'Cuối tuần (weekend) là Thứ Bảy (Saturday) và Chủ Nhật (Sunday).'],
    ['Ngày đầu tuần đi học thường là ngày nào?', 'Monday', ['Sunday', 'Saturday', 'Friday'], 'Thứ Hai (Monday) là ngày đầu tuần đi học.'],
    ['Khi trời mưa ("rainy"), em thường mang theo vật gì?', 'umbrella', ['kite', 'sunglasses', 'swimsuit'], 'Trời mưa thì mang ô/dù (umbrella).'],
    ['Chọn từ đúng: "___ he swim?" (Bạn ấy có biết bơi không?)', 'Can', ['Is', 'Are', 'Do'], 'Hỏi khả năng dùng "Can + chủ ngữ + động từ nguyên thể?"'],
    ['Chọn từ đúng: "I ___ got a red robot."', 'have', ['has', 'is', 'am'], '"I have got..." nghĩa là mình có.'],
    ['Chọn từ đúng: "She ___ a pink dress."', 'has', ['have', 'are', 'am'], 'Chủ ngữ "She" đi với "has".'],
    ['Chọn từ đúng: "The apples ___ in the basket."', 'are', ['is', 'am', 'be'], '"The apples" là danh từ số nhiều nên dùng "are".'],
    ['Chọn từ đúng: "My new truck ___ blue and yellow."', 'is', ['are', 'am', 'have'], '"My new truck" là số ít nên dùng "is".'],
    ['Chọn từ đúng: "Look at ___ triangle!" (cái hình tam giác kia)', 'that', ['those', 'these', 'they'], '"triangle" là số ít ở xa dùng "that".'],
    ['Chọn từ đúng: "___ are my favorite cookies." (Những cái bánh này)', 'These', ['This', 'That', 'It'], '"cookies" là số nhiều nên dùng "These".'],
    ['Chọn từ đúng: "What ___ you want to eat?"', 'do', ['does', 'are', 'is'], 'Chủ ngữ "you" với động từ thường "want" dùng trợ động từ "do".'],
    ['Chọn từ đúng: "He ___ like cold soup."', "doesn't", ["don't", "isn't", "aren't"], 'Phủ định với chủ ngữ "He" dùng "doesn\'t".'],
    ['Chọn nghĩa đúng của câu "Put on your jacket."', 'Hãy mặc áo khoác vào.', ['Hãy cởi áo khoác ra.', 'Hãy gấp áo khoác lại.', 'Hãy mua áo khoác mới.'], '"Put on" nghĩa là mặc vào/đội vào.'],
    ['Chọn nghĩa đúng của câu "Take off your shoes."', 'Hãy cởi giày ra.', ['Hãy đi giày vào.', 'Hãy lau sạch giày.', 'Hãy cất giày vào cặp.'], '"Take off" nghĩa là cởi ra/tháo ra.'],
    ['Chọn nghĩa đúng của câu "Wash your hands before eating."', 'Hãy rửa tay trước khi ăn.', ['Hãy lau bàn trước khi ăn.', 'Hãy uống nước sau khi ăn.', 'Hãy dọn bát đũa đi.'], '"Wash your hands" nghĩa là rửa tay.'],
    ['Chọn nghĩa đúng của câu "Let\'s play with the puzzle."', 'Chúng mình cùng chơi xếp hình nhé.', ['Chúng mình cùng đá bóng nhé.', 'Chúng mình cùng đọc sách nhé.', 'Chúng mình cùng vẽ tranh nhé.'], '"play with the puzzle" là chơi xếp hình.'],
    ['Mỗi bàn có 4 cái ghế. Ba bàn như vậy có tất cả bao nhiêu cái ghế?', 'twelve chairs', ['eleven chairs', 'thirteen chairs', 'fourteen chairs'], '4 x 3 = 12 (twelve chairs).'],
    ['Lan có 20 nhãn vở, Lan tặng em 6 cái. Lan còn lại bao nhiêu cái?', 'fourteen stickers', ['fifteen stickers', 'thirteen stickers', 'sixteen stickers'], '20 - 6 = 14 (fourteen stickers).'],
    ['Nam có 7 viên bi xanh và 9 viên bi đỏ. Nam có tất cả bao nhiêu viên bi?', 'sixteen marbles', ['fifteen marbles', 'seventeen marbles', 'eighteen marbles'], '7 + 9 = 16 (sixteen marbles).'],
    ['Có 19 quả cam, ăn hết 7 quả. Còn lại bao nhiêu quả cam?', 'twelve oranges', ['eleven oranges', 'thirteen oranges', 'ten oranges'], '19 - 7 = 12 (twelve oranges).'],
    ['Trong hộp có 8 cái bánh, mẹ bỏ thêm 7 cái nữa. Có tất cả bao nhiêu cái bánh?', 'fifteen cakes', ['fourteen cakes', 'sixteen cakes', 'thirteen cakes'], '8 + 7 = 15 (fifteen cakes).'],
    ['Từ nào đồng nghĩa với "happy" (vui vẻ)?', 'glad', ['sad', 'angry', 'tired'], '"glad" và "happy" đều có nghĩa là vui vẻ.'],
    ['Từ nào trái nghĩa với "fast" (nhanh)?', 'slow', ['quick', 'tall', 'high'], '"fast" (nhanh) trái nghĩa với "slow" (chậm).'],
    ['Từ nào trái nghĩa với "tall" (cao)?', 'short', ['long', 'big', 'wide'], '"tall" (cao) trái nghĩa với "short" (thấp).']
  ]
  for (const d of dialogues) out.push(d)

  return out
}

function buildHard(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Sắp xếp thành câu đúng: "is / What / today / day / it / ?"', 'What day is it today?', ['What is day today it?', 'Day what is it today?', 'Today what day is it?'], 'Câu hỏi thứ trong tuần: "What day is it today?"'],
    ['Sắp xếp thành câu đúng: "can / I / fast / run / ."', 'I can run fast.', ['Run I can fast.', 'Fast can I run.', 'I run fast can.'], 'Trật tự câu khẳng định với can: Chủ ngữ + can + động từ + trạng từ.'],
    ['Sắp xếp thành câu đúng: "on / The / is / cat / chair / the / ."', 'The cat is on the chair.', ['The chair is on the cat.', 'On the chair is cat the.', 'Is the cat on chair the.'], 'Trật tự đúng: "The cat is on the chair."'],
    ['Sắp xếp thành câu đúng: "like / Do / you / chicken / ?"', 'Do you like chicken?', ['You do like chicken?', 'Like do you chicken?', 'Chicken do you like?'], 'Câu hỏi sở thích: "Do you like + danh từ?"'],
    ['Sắp xếp thành câu đúng: "is / Where / bag / my / ?"', 'Where is my bag?', ['My bag is where?', 'Is where my bag?', 'Where my bag is?'], 'Câu hỏi vị trí: "Where is + danh từ?"'],
    ['Sắp xếp thành câu đúng: "can / She / draw / picture / a / ."', 'She can draw a picture.', ['Draw she can a picture.', 'She draw can a picture.', 'A picture she can draw.'], 'Trật tự đúng: "She can draw a picture."'],
    ['Sắp xếp thành câu đúng: "under / The / is / ball / desk / the / ."', 'The ball is under the desk.', ['The desk is under the ball.', 'Under the desk ball is.', 'Ball the is under desk.'], 'Trật tự đúng: "The ball is under the desk."'],
    ['Sắp xếp thành câu đúng: "sunny / It / today / is / ."', 'It is sunny today.', ['Sunny is it today.', 'Today is sunny it.', 'It sunny today is.'], 'Câu miêu tả thời tiết: "It is sunny today."'],
    ['Minh có 12 cái kẹo, bạn ăn mất 5 cái. Minh còn lại bao nhiêu cái kẹo?', 'seven candies', ['eight candies', 'six candies', 'seventeen candies'], '12 - 5 = 7 (seven candies).'],
    ['Lớp 2A có 9 bạn nam và 8 bạn nữ. Có tất cả bao nhiêu bạn?', 'seventeen students', ['sixteen students', 'eighteen students', 'fifteen students'], '9 + 8 = 17 (seventeen students).'],
    ['Trong rổ có 11 quả xoài, mẹ mua thêm 9 quả nữa. Có tất cả bao nhiêu quả xoài?', 'twenty mangoes', ['nineteen mangoes', 'eighteen mangoes', 'sixteen mangoes'], '11 + 9 = 20 (twenty mangoes).'],
    ['Có 18 quả bóng bay, bị bay mất 4 quả. Còn lại bao nhiêu quả bóng bay?', 'fourteen balloons', ['fifteen balloons', 'thirteen balloons', 'twelve balloons'], '18 - 4 = 14 (fourteen balloons).'],
    ['Một hộp có 6 chiếc bánh quy, 3 hộp như vậy có tất cả bao nhiêu chiếc bánh quy?', 'eighteen cookies', ['sixteen cookies', 'fifteen cookies', 'twenty cookies'], '6 x 3 = 18 (eighteen cookies).'],
    ['Hôm nay là thứ Ba (Tuesday). Hai ngày nữa sẽ là thứ mấy?', 'Thursday', ['Wednesday', 'Friday', 'Monday'], 'Sau Tuesday 2 ngày là Thursday (Thứ Năm).'],
    ['Hôm nay là thứ Sáu (Friday). Ngày hôm qua là thứ mấy?', 'Thursday', ['Saturday', 'Wednesday', 'Sunday'], 'Trước Friday 1 ngày là Thursday (Thứ Năm).'],
    ['Hôm nay là thứ Hai (Monday). Ba ngày nữa sẽ là thứ mấy?', 'Thursday', ['Wednesday', 'Friday', 'Tuesday'], 'Thứ Hai + 3 ngày = Thứ Năm (Thursday).'],
    ['Hình nào có 3 cạnh và 3 góc nhọn?', 'triangle', ['circle', 'square', 'rectangle'], 'Hình tam giác (triangle) có 3 cạnh và 3 góc.'],
    ['Hình nào có 4 cạnh dài bằng nhau và 4 góc vuông?', 'square', ['circle', 'triangle', 'heart'], 'Hình vuông (square) có 4 cạnh bằng nhau.'],
    ['Hình nào không có cạnh thẳng nào và lăn tròn được?', 'circle', ['square', 'triangle', 'rectangle'], 'Hình tròn (circle) không có cạnh thẳng.'],
    ['Con vật nào có thể vừa bơi dưới nước vừa nhảy trên cạn?', 'frog', ['fish', 'bird', 'cat'], 'Con ếch (frog) có thể bơi và nhảy trên cạn.']
  ]

  // 20 câu đố phân tích tình huống & đồ vật Lớp 2
  const riddles: readonly [string, string, [string, string, string], string][] = [
    ['Món đồ chơi nào có thể bay cao nhờ có gió và sợi dây?', 'kite', ['robot', 'puzzle', 'truck'], 'Con diều (kite) bay lên nhờ gió và dây thả.'],
    ['Món ăn nào thường làm từ bột mì, có thể ăn vào bữa sáng cùng trứng hoặc bơ?', 'bread', ['soup', 'juice', 'water'], 'Bánh mì (bread) thường ăn sáng với trứng hoặc bơ.'],
    ['Thức uống nào làm từ trái cây tươi như cam hoặc táo?', 'juice', ['milk', 'water', 'soup'], 'Nước ép trái cây là "juice".'],
    ['Món ăn nào màu trắng, được nấu từ hạt gạo và ăn hằng ngày ở Việt Nam?', 'rice', ['noodles', 'cake', 'cheese'], 'Cơm (rice) được nấu từ gạo.'],
    ['Món tráng miệng nào rất lạnh và ngọt, thích hợp ăn vào mùa hè?', 'ice cream', ['soup', 'chicken', 'bread'], 'Kem (ice cream) lạnh và ngọt.'],
    ['Trang phục nào thường mặc khi trời lạnh để giữ ấm cơ thể?', 'jacket', ['shorts', 'hat', 'socks'], 'Áo khoác (jacket) giúp giữ ấm khi trời lạnh.'],
    ['Đồ vật nào em đi vào chân trước khi xỏ giày?', 'socks', ['shirt', 'dress', 'jacket'], 'Em đi tất (socks) vào chân trước khi đi giày.'],
    ['Phương tiện nào chạy trên đường ray và có nhiều toa nối dài?', 'train', ['boat', 'plane', 'bike'], 'Tàu hỏa (train) chạy trên đường ray.'],
    ['Phương tiện nào bay trên bầu trời và chở hành khách đi xa?', 'plane', ['truck', 'boat', 'train'], 'Máy bay (plane) bay trên bầu trời.'],
    ['Phương tiện nào đi trên mặt sông hoặc mặt biển?', 'boat', ['car', 'bike', 'train'], 'Thuyền (boat) di chuyển trên mặt nước.'],
    ['Khi em không biết một bạn có biết hát không, em hỏi bạn ấy thế nào?', 'Can you sing?', ['Can you swim?', 'Do you sing?', 'Are you sing?'], '"Can you sing?" dùng để hỏi bạn có biết hát không.'],
    ['Khi em muốn hỏi đồ chơi của mình đang ở đâu, em hỏi:', 'Where is my toy?', ['What is my toy?', 'How is my toy?', 'Who is my toy?'], '"Where is my toy?" hỏi về vị trí của món đồ chơi.'],
    ['Câu nào nói đúng về con cá (fish)?', "A fish can swim, but it can't fly.", ['A fish can fly, but it can swim.', 'A fish can run and climb.', "A fish can't swim."], 'Cá biết bơi (can swim) nhưng không biết bay (can\'t fly).'],
    ['Câu nào nói đúng về con chim (bird)?', "A bird can fly, but it can't read.", ['A bird can read books.', 'A bird can drive a car.', "A bird can't fly."], 'Chim biết bay nhưng không biết đọc sách.'],
    ['Câu nào nói đúng về con khỉ (monkey)?', 'A monkey can climb trees.', ['A monkey can fly in the sky.', 'A monkey is a school bag.', 'A monkey lives under water.'], 'Khỉ có thể trèo cây (climb trees).'],
    ['Câu nào nói đúng về con vịt (duck)?', 'A duck can swim and walk.', ['A duck can write stories.', 'A duck can ride a bike.', "A duck can't swim."], 'Vịt có thể bơi và đi bộ.'],
    ['Khi muốn mời bạn ăn bánh quy một cách lịch sự, em nói:', 'Have a cookie, please.', ['Give me a cookie.', 'Where is my cookie?', 'I have no cookie.'], '"Have a cookie, please." là lời mời lịch sự.'],
    ['Khi bạn đưa cho em một cốc nước ép và em rất thích, em nói:', 'Thank you. I like juice.', ['Goodbye. I hate juice.', "I'm sorry. No water.", 'Sit down, please.'], 'Cảm ơn và bày tỏ sự yêu thích một cách lịch sự.'],
    ['Chọn câu có nghĩa đúng với "The robot is next to the box."', 'Người máy ở bên cạnh cái hộp.', ['Người máy ở bên trong cái hộp.', 'Người máy ở dưới cái hộp.', 'Người máy ở đằng sau cái hộp.'], '"next to" nghĩa là ở bên cạnh.'],
    ['Chọn câu có nghĩa đúng với "The teddy bear is in the bag."', 'Gấu bông ở bên trong cái cặp.', ['Gấu bông ở trên cái cặp.', 'Gấu bông ở dưới cái cặp.', 'Gấu bông ở bên cạnh cái cặp.'], '"in" nghĩa là ở bên trong.']
  ]
  for (const r of riddles) out.push(r)

  // 20 câu dịch Việt -> Anh & nhận diện lỗi sai ngữ pháp Lớp 2
  const translations: readonly [string, string, [string, string, string]][] = [
    ['Mình có mười hai quyển sách.', 'I have twelve books.', ['I have twenty books.', 'I have eleven books.', 'This is twelve book.']],
    ['Hôm nay là thứ Tư.', 'It is Wednesday today.', ['It is Tuesday today.', 'It is Thursday today.', 'Today is Sunday.']],
    ['Bạn ấy có thể nhảy rất cao.', 'He can jump high.', ['He can swim fast.', 'He can fly high.', 'He is jump high.']],
    ['Mình không thích ăn cá.', "I don't like fish.", ['I like fish.', "I can't fish.", "I'm not fish."]],
    ['Quả bóng ở trên cái ghế.', 'The ball is on the chair.', ['The ball is in the chair.', 'The ball is under the chair.', 'The chair is on the ball.']],
    ['Con mèo ở dưới gầm bàn.', 'The cat is under the table.', ['The cat is on the table.', 'The cat is in the table.', 'The cat is behind the table.']],
    ['Cái bút ở trong cặp sách của mình.', 'The pen is in my bag.', ['The pen is on my bag.', 'The pen is under my bag.', 'My bag is in the pen.']],
    ['Đây là một hình tam giác màu xanh lá.', 'It is a green triangle.', ['It is a green square.', 'It is a red triangle.', 'It is a blue circle.']],
    ['Mình thích ăn kem vào mùa hè.', 'I like eating ice cream.', ['I like drinking water.', 'I have a cookie.', "I don't like ice cream."]],
    ['Hôm nay trời nhiều gió.', 'It is windy today.', ['It is sunny today.', 'It is rainy today.', 'It is hot today.']]
  ]
  for (const [vi, en, wrongs] of translations) {
    out.push([`Chọn câu tiếng Anh đúng cho: "${vi}"`, en, wrongs, `"${vi}" dịch sang tiếng Anh là "${en}".`])
  }

  const grammarChecks: readonly [string, string, [string, string, string], string][] = [
    ['Câu nào viết ĐÚNG ngữ pháp?', 'I can play football.', ['I can playing football.', 'I can to play football.', 'I cans play football.'], 'Sau "can" luôn là động từ nguyên thể không "to", không "-ing".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'She likes mangoes.', ['She like mangoes.', 'She liking mangoes.', 'She is like mangoes.'], 'Chủ ngữ "She" ở hiện tại đơn thêm "s" vào động từ: "likes".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', "He doesn't like soup.", ["He don't like soup.", "He isn't like soup.", 'He not like soup.'], 'Phủ định với chủ ngữ "He" dùng "doesn\'t like".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Where are the books?', ['Where is the books?', 'Where am the books?', 'Where be the books?'], '"the books" là danh từ số nhiều nên đi với "are".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'There are twelve apples.', ['There is twelve apples.', 'There are twelve apple.', 'There am twelve apples.'], 'Số lượng nhiều hơn 1 dùng "There are" và danh từ số nhiều "apples".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Is it a rectangle?', ['Are it a rectangle?', 'Am it a rectangle?', 'Do it a rectangle?'], 'Chủ ngữ "it" đi với "Is".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Can a bird fly?', ['Can a bird flies?', 'Can a bird flying?', 'Does a bird can fly?'], 'Trong câu hỏi với "Can", động từ chính giữ nguyên thể "fly".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'I have fifteen stickers.', ['I has fifteen stickers.', 'I have fifteen sticker.', 'Me have fifteen stickers.'], '"I" đi với "have" và số nhiều dùng "stickers".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'The dog is behind the box.', ['The dog are behind the box.', 'The dog am behind the box.', 'The dog behind the box.'], '"The dog" là số ít nên dùng động từ "is".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Do they like noodles?', ['Does they like noodles?', 'Are they like noodles?', 'Is they like noodles?'], 'Chủ ngữ số nhiều "they" dùng trợ động từ "Do".']
  ]
  for (const gc of grammarChecks) out.push(gc)

  // 26 câu đếm và chính tả nâng cao Lớp 2 (đảm bảo > 96)
  const spell2: readonly [string, string, [string, string, string]][] = [
    ['T_ _sday (Thứ Ba)', 'u, e', ['e, u', 'a, e', 'i, e']],
    ['W_dn_sday (Thứ Tư)', 'e, e', ['a, e', 'i, e', 'o, e']],
    ['Th_rsd_y (Thứ Năm)', 'u, a', ['a, a', 'o, a', 'i, a']],
    ['S_t_rday (Thứ Bảy)', 'a, u', ['u, a', 'e, u', 'o, u']],
    ['ch_ck_n (thịt gà)', 'i, e', ['a, e', 'e, i', 'o, e']],
    ['n_ _dles (mì sợi)', 'o, o', ['a, a', 'e, e', 'u, u']],
    ['ch_ _se (phô mai)', 'e, e', ['a, a', 'i, i', 'o, o']],
    ['c_ _kie (bánh quy)', 'o, o', ['a, a', 'e, e', 'u, u']],
    ['m_ng_ (quả xoài)', 'a, o', ['e, o', 'o, a', 'i, o']],
    ['tr_ _ngle (hình tam giác)', 'i, a', ['a, i', 'e, a', 'o, a']],
    ['r_ct_ngle (hình chữ nhật)', 'e, a', ['a, e', 'i, a', 'o, a']],
    ['p_zzl_ (xếp hình)', 'u, e', ['a, e', 'o, e', 'i, e']],
    ['b_h_nd (ở đằng sau)', 'e, i', ['a, i', 'i, e', 'o, i']],
    ['und_r (ở bên dưới)', 'e', ['a', 'i', 'o']],
    ['th_rt_ _n (số 13)', 'i, e, e', ['e, e, e', 'i, a, a', 'u, e, e']],
    ['f_ft_ _n (số 15)', 'i, e, e', ['a, e, e', 'e, e, e', 'o, e, e']],
    ['s_xt_ _n (số 16)', 'i, e, e', ['e, e, e', 'a, e, e', 'o, e, e']],
    ['s_v_nteen (số 17)', 'e, e', ['a, e', 'i, e', 'o, e']],
    ['e_ght_ _n (số 18)', 'i, e, e', ['a, e, e', 'e, e, e', 'o, e, e']],
    ['n_n_teen (số 19)', 'i, e', ['a, e', 'e, i', 'o, e']],
    ['tw_nt_ (số 20)', 'e, y', ['a, y', 'i, y', 'o, y']],
    ['el_v_n (số 11)', 'e, e', ['a, e', 'i, e', 'o, e']],
    ['tw_lv_ (số 12)', 'e, e', ['a, e', 'i, e', 'o, e']],
    ['f_ _rteen (số 14)', 'o, u', ['a, u', 'e, u', 'i, u']],
    ['j_ck_t (áo khoác)', 'a, e', ['e, e', 'i, e', 'o, e']],
    ['w_nd_ (có gió)', 'i, y', ['a, y', 'e, y', 'o, y']],
    ['sh_rts (quần ngắn)', 'o', ['a', 'e', 'u']],
    ['s_cks (đôi tất)', 'o', ['a', 'e', 'i']],
    ['r_ _ny (trời mưa)', 'a, i', ['e, i', 'o, i', 'u, i']],
    ['w_t_rm_lon (dưa hấu)', 'a, e, e', ['e, e, e', 'a, a, e', 'o, e, e']],
    ['gr_p_s (quả nho)', 'a, e', ['e, e', 'i, e', 'o, e']],
    ['br_ _d (bánh mì)', 'e, a', ['a, e', 'o, a', 'i, a']],
    ['h_ _rt (hình trái tim)', 'e, a', ['a, e', 'i, a', 'o, a']],
    ['t_ddy b_ _r (gấu bông)', 'e, e, a', ['a, e, a', 'e, a, e', 'i, e, a']],
    ['cl_mb (trèo cây)', 'i', ['a', 'e', 'o']],
    ['k_ck (đá bóng)', 'i', ['a', 'e', 'o']],
    ['wr_t_ (viết chữ)', 'i, e', ['a, e', 'e, i', 'o, e']],
    ['w_lk (đi bộ)', 'a', ['e', 'i', 'o']],
    ['dr_w (vẽ tranh)', 'a', ['e', 'i', 'o']],
    ['r_ _d (đọc sách)', 'e, a', ['a, e', 'i, a', 'o, a']],
    ['s_ng (hát)', 'i', ['a', 'e', 'o']],
    ['r_n (chạy)', 'u', ['a', 'e', 'i']],
    ['fl_ (bay)', 'y', ['i', 'a', 'e']],
    ['sp_ _n (cái thìa)', 'o, o', ['a, a', 'e, e', 'u, u']],
    ['pl_t_ (cái đĩa)', 'a, e', ['e, e', 'i, e', 'o, e']],
    ['gl_ss (cốc thủy tinh)', 'a', ['e', 'i', 'o']],
    ['c_p (tách trà)', 'u', ['a', 'e', 'o']],
    ['b_wl (cái bát)', 'o', ['a', 'e', 'i']],
    ['sh_p (cửa hàng)', 'o', ['a', 'e', 'i']],
    ['p_rk (công viên)', 'a', ['e', 'i', 'o']]
  ]
  for (const [masked, ans, wrongs] of spell2) {
    out.push([
      `Điền các chữ cái còn thiếu theo thứ tự cho từ "${masked}":`,
      ans,
      wrongs,
      `Điền "${ans}" để hoàn thành đúng từ vựng.`
    ])
  }

  return out
}

export const questions = buildTiengAnhGrade(2, {
  easy: buildEasy(),
  medium: buildMedium(),
  hard: buildHard()
})
