import { buildTiengAnhGrade, type TiengAnhTuple } from './helpers'

// Lớp 1 (GDPT 2018): Bảng chữ cái & âm đầu, Số đếm 1–10, Màu sắc, Đồ dùng học tập,
// Gia đình, Động vật, Bộ phận cơ thể, Chào hỏi & Mệnh lệnh lớp học, a/an, This is/It is.

const VOCAB_ANIMALS: readonly [string, string, string, string][] = [
  ['con mèo', 'cat', 'c', 'con chó/con cá/con chim'],
  ['con chó', 'dog', 'd', 'con mèo/con vịt/con bò'],
  ['con chim', 'bird', 'b', 'con cá/con mèo/con ong'],
  ['con cá', 'fish', 'f', 'con chim/con ếch/con chó'],
  ['con vịt', 'duck', 'd', 'con gà/con bò/con heo'],
  ['con bò', 'cow', 'c', 'con ngựa/con dê/con cừu'],
  ['con heo', 'pig', 'p', 'con bò/con dê/con mèo'],
  ['con ong', 'bee', 'b', 'con kiến/con bướm/con chim'],
  ['con kiến', 'ant', 'a', 'con ong/con cá/con mèo'],
  ['con ếch', 'frog', 'f', 'con cá/con vịt/con rùa'],
  ['con dê', 'goat', 'g', 'con bò/con heo/con chó'],
  ['con gà mái', 'hen', 'h', 'con vịt/con chim/con mèo'],
  ['con chuột', 'mouse', 'm', 'con mèo/con chó/con thỏ'],
  ['con thỏ', 'rabbit', 'r', 'con mèo/con chuột/con vịt'],
  ['con ngựa', 'horse', 'h', 'con bò/con dê/con cừu'],
  ['con sư tử', 'lion', 'l', 'con hổ/con gấu/con khỉ'],
  ['con khỉ', 'monkey', 'm', 'con gấu/con voi/con sư tử'],
  ['con voi', 'elephant', 'e', 'con gấu/con hươu/con khỉ'],
  ['con gấu', 'bear', 'b', 'con voi/con hổ/con khỉ'],
  ['con cừu', 'sheep', 's', 'con dê/con bò/con ngựa']
]

const VOCAB_SCHOOL: readonly [string, string, string][] = [
  ['quyển sách', 'book', 'bút chì/thước kẻ/cặp sách'],
  ['cây bút mực', 'pen', 'bút chì/cục tẩy/quyển vở'],
  ['cây bút chì', 'pencil', 'bút mực/thước kẻ/cái bàn'],
  ['cục tẩy', 'eraser', 'bút chì/thước kẻ/quyển sách'],
  ['cái thước kẻ', 'ruler', 'bút chì/cục tẩy/cặp sách'],
  ['cái cặp sách', 'bag', 'quyển sách/cái bàn/cái ghế'],
  ['cái bàn học', 'desk', 'cái ghế/cái bảng/cái cửa'],
  ['cái ghế', 'chair', 'cái bàn/cái bảng/cái cặp'],
  ['cái bảng', 'board', 'cái bàn/cái ghế/quyển sách'],
  ['hộp bút', 'pencil case', 'cặp sách/quyển sách/thước kẻ'],
  ['quyển vở', 'notebook', 'bút chì/thước kẻ/cục tẩy'],
  ['bút sáp màu', 'crayon', 'bút mực/thước kẻ/cái bảng']
]

const VOCAB_COLORS: readonly [string, string, string][] = [
  ['màu đỏ', 'red', 'màu xanh dương/màu vàng/màu xanh lá'],
  ['màu xanh dương', 'blue', 'màu đỏ/màu vàng/màu cam'],
  ['màu vàng', 'yellow', 'màu đỏ/màu xanh lá/màu tím'],
  ['màu xanh lá', 'green', 'màu xanh dương/màu hồng/màu nâu'],
  ['màu cam', 'orange', 'màu vàng/màu tím/màu đen'],
  ['màu hồng', 'pink', 'màu đỏ/màu trắng/màu xám'],
  ['màu tím', 'purple', 'màu cam/màu xanh lá/màu nâu'],
  ['màu đen', 'black', 'màu trắng/màu vàng/màu hồng'],
  ['màu trắng', 'white', 'màu đen/màu đỏ/màu xanh dương'],
  ['màu nâu', 'brown', 'màu hồng/màu vàng/màu xanh lá']
]

const VOCAB_FAMILY: readonly [string, string, string][] = [
  ['bố', 'father', 'mẹ/ông/chú'],
  ['mẹ', 'mother', 'bố/bà/cô'],
  ['anh trai', 'brother', 'chị gái/bố/ông'],
  ['chị gái', 'sister', 'anh trai/mẹ/bà'],
  ['ông', 'grandfather', 'bà/bố/anh trai'],
  ['bà', 'grandmother', 'ông/mẹ/chị gái'],
  ['em bé', 'baby', 'bố/mẹ/ông'],
  ['gia đình', 'family', 'lớp học/ngôi nhà/trường học']
]

const VOCAB_BODY: readonly [string, string, string][] = [
  ['cái đầu', 'head', 'bàn tay/bàn chân/cánh tay'],
  ['đôi mắt', 'eyes', 'đôi tai/cái mũi/cái miệng'],
  ['đôi tai', 'ears', 'đôi mắt/cái mũi/bàn tay'],
  ['cái mũi', 'nose', 'cái miệng/đôi mắt/đôi tai'],
  ['cái miệng', 'mouth', 'cái mũi/cái đầu/bàn tay'],
  ['bàn tay', 'hand', 'bàn chân/cái đầu/đôi tai'],
  ['bàn chân', 'foot', 'bàn tay/cánh tay/cái đầu'],
  ['cánh tay', 'arm', 'cẳng chân/bàn tay/cái mũi'],
  ['cẳng chân', 'leg', 'cánh tay/bàn tay/đôi tai'],
  ['mái tóc', 'hair', 'khuôn mặt/đôi mắt/cái mũi']
]

const NUMBERS_1_10: readonly [number, string][] = [
  [1, 'one'],
  [2, 'two'],
  [3, 'three'],
  [4, 'four'],
  [5, 'five'],
  [6, 'six'],
  [7, 'seven'],
  [8, 'eight'],
  [9, 'nine'],
  [10, 'ten']
]

const PHONICS_WORDS: readonly [string, string, string, string, string][] = [
  ['apple', 'a', 'b', 'c', 'd'],
  ['ball', 'b', 'a', 'c', 'p'],
  ['cake', 'c', 'b', 'd', 'g'],
  ['door', 'd', 'b', 't', 'g'],
  ['egg', 'e', 'a', 'i', 'o'],
  ['fan', 'f', 'v', 'p', 'b'],
  ['girl', 'g', 'j', 'd', 'k'],
  ['hat', 'h', 'b', 'm', 'n'],
  ['ink', 'i', 'e', 'a', 'o'],
  ['jam', 'j', 'g', 'y', 'z'],
  ['kite', 'k', 'c', 't', 'g'],
  ['leaf', 'l', 'r', 'n', 'm'],
  ['milk', 'm', 'n', 'w', 'b'],
  ['nut', 'n', 'm', 'u', 'h'],
  ['owl', 'o', 'a', 'u', 'e'],
  ['pen', 'p', 'b', 'd', 't'],
  ['queen', 'q', 'k', 'p', 'g'],
  ['sun', 's', 'c', 'z', 'x'],
  ['tiger', 't', 'd', 'p', 'k'],
  ['van', 'v', 'f', 'w', 'b'],
  ['window', 'w', 'v', 'm', 'n'],
  ['zoo', 'z', 's', 'x', 'c']
]

function buildEasy(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Khi gặp cô giáo vào buổi sáng, em nói gì?', 'Good morning.', ['Good night.', 'Goodbye.', 'Thank you.'], '"Good morning" dùng để chào vào buổi sáng.'],
    ['Khi tạm biệt bạn ra về, em nói gì?', 'Goodbye.', ['Hello.', 'Good morning.', 'Please.'], '"Goodbye" nghĩa là tạm biệt.'],
    ['Khi nhận được quà từ bạn, em nói gì?', 'Thank you.', ['Sorry.', 'Goodbye.', 'Hello.'], '"Thank you" nghĩa là cảm ơn.'],
    ['Khi muốn xin lỗi bạn, em nói gì?', "I'm sorry.", ['Thank you.', 'Good morning.', "I'm fine."], '"I\'m sorry" dùng để nói lời xin lỗi.'],
    ['Từ nào có nghĩa là "quả táo"?', 'apple', ['banana', 'orange', 'lemon'], '"apple" là quả táo.'],
    ['Từ nào có nghĩa là "quả chuối"?', 'banana', ['apple', 'pear', 'grape'], '"banana" là quả chuối.'],
    ['Từ nào có nghĩa là "ngôi nhà"?', 'house', ['school', 'park', 'shop'], '"house" nghĩa là ngôi nhà.'],
    ['Từ nào có nghĩa là "trường học"?', 'school', ['house', 'garden', 'room'], '"school" nghĩa là trường học.'],
    ['Từ nào có nghĩa là "mặt trời"?', 'sun', ['moon', 'star', 'cloud'], '"sun" là mặt trời.'],
    ['Từ nào có nghĩa là "mặt trăng"?', 'moon', ['sun', 'sky', 'rain'], '"moon" là mặt trăng.'],
    ['Từ nào có nghĩa là "ngôi sao"?', 'star', ['moon', 'sun', 'tree'], '"star" là ngôi sao.'],
    ['Từ nào có nghĩa là "cái cây"?', 'tree', ['flower', 'grass', 'leaf'], '"tree" nghĩa là cái cây.'],
    ['Từ nào có nghĩa là "bông hoa"?', 'flower', ['tree', 'leaf', 'fruit'], '"flower" là bông hoa.'],
    ['Từ nào có nghĩa là "quả bóng"?', 'ball', ['doll', 'kite', 'car'], '"ball" là quả bóng.'],
    ['Từ nào có nghĩa là "con búp bê"?', 'doll', ['ball', 'bike', 'train'], '"doll" là con búp bê.'],
    ['Từ nào có nghĩa là "chiếc xe đạp"?', 'bike', ['bus', 'car', 'boat'], '"bike" là chiếc xe đạp.'],
    ['Từ nào có nghĩa là "chiếc ô tô"?', 'car', ['bike', 'train', 'plane'], '"car" là chiếc ô tô.'],
    ['Từ nào có nghĩa là "chiếc mũ"?', 'hat', ['coat', 'shoe', 'sock'], '"hat" là chiếc mũ.'],
    ['Từ nào có nghĩa là "đôi giày"?', 'shoes', ['hats', 'shirts', 'bags'], '"shoes" là đôi giày.'],
    ['Từ nào có nghĩa là "cốc sữa"?', 'milk', ['water', 'juice', 'tea'], '"milk" là sữa.']
  ]

  // 20 câu động vật tiếng Anh -> tiếng Việt
  for (const [vi, en, , wrongStr] of VOCAB_ANIMALS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ "${en}" trong tiếng Việt có nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }

  // 12 câu đồ dùng học tập
  const schoolWords = VOCAB_SCHOOL.map(x => x[1])
  for (let i = 0; i < VOCAB_SCHOOL.length; i++) {
    const [vi, en] = VOCAB_SCHOOL[i]
    const w1 = schoolWords[(i + 1) % schoolWords.length]
    const w2 = schoolWords[(i + 2) % schoolWords.length]
    const w3 = schoolWords[(i + 3) % schoolWords.length]
    out.push([`Trong tiếng Anh, "${vi}" là từ nào?`, en, [w1, w2, w3], `"${vi}" trong tiếng Anh là "${en}".`])
  }

  // 10 câu màu sắc
  const colorWords = VOCAB_COLORS.map(x => x[1])
  for (let i = 0; i < VOCAB_COLORS.length; i++) {
    const [vi, en] = VOCAB_COLORS[i]
    const w1 = colorWords[(i + 1) % colorWords.length]
    const w2 = colorWords[(i + 2) % colorWords.length]
    const w3 = colorWords[(i + 3) % colorWords.length]
    out.push([`Màu nào trong tiếng Anh là "${vi}"?`, en, [w1, w2, w3], `"${en}" nghĩa là ${vi}.`])
  }

  // 10 câu số đếm 1-10
  for (let i = 0; i < NUMBERS_1_10.length; i++) {
    const [num, word] = NUMBERS_1_10[i]
    const w1 = NUMBERS_1_10[(i + 1) % 10][1]
    const w2 = NUMBERS_1_10[(i + 2) % 10][1]
    const w3 = NUMBERS_1_10[(i + 3) % 10][1]
    out.push([`Số ${num} viết bằng tiếng Anh là gì?`, word, [w1, w2, w3], `Số ${num} đọc và viết là "${word}".`])
  }

  // 8 câu gia đình
  const famWords = VOCAB_FAMILY.map(x => x[1])
  for (let i = 0; i < VOCAB_FAMILY.length; i++) {
    const [vi, en] = VOCAB_FAMILY[i]
    const w1 = famWords[(i + 1) % famWords.length]
    const w2 = famWords[(i + 2) % famWords.length]
    const w3 = famWords[(i + 3) % famWords.length]
    out.push([`Từ tiếng Anh nào chỉ "${vi}"?`, en, [w1, w2, w3], `"${en}" nghĩa là ${vi}.`])
  }

  // 10 câu bộ phận cơ thể
  const bodyWords = VOCAB_BODY.map(x => x[1])
  for (let i = 0; i < VOCAB_BODY.length; i++) {
    const [vi, en] = VOCAB_BODY[i]
    const w1 = bodyWords[(i + 1) % bodyWords.length]
    const w2 = bodyWords[(i + 2) % bodyWords.length]
    const w3 = bodyWords[(i + 3) % bodyWords.length]
    out.push([`Bộ phận "${vi}" trong tiếng Anh là gì?`, en, [w1, w2, w3], `"${en}" nghĩa là ${vi}.`])
  }

  // 10 câu âm đầu cơ bản
  for (let i = 0; i < 10; i++) {
    const [word, first, d1, d2, d3] = PHONICS_WORDS[i]
    out.push([`Từ "${word}" bắt đầu bằng chữ cái nào?`, first, [d1, d2, d3], `Từ "${word}" bắt đầu bằng chữ cái "${first}".`])
  }

  return out
}

function buildMedium(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Chọn câu đúng để giới thiệu tên mình là Nam:', 'My name is Nam.', ['My name are Nam.', 'I name is Nam.', 'Me name is Nam.'], 'Cấu trúc giới thiệu tên là "My name is + tên".'],
    ['Khi muốn hỏi "Bạn khỏe không?", em nói:', 'How are you?', ['Who are you?', 'What are you?', 'Where are you?'], '"How are you?" dùng để hỏi thăm sức khỏe.'],
    ['Để đáp lại "How are you?", câu nào đúng?', "I'm fine, thank you.", ["I'm ten, thank you.", "I'm red, thank you.", "I'm dog, thank you."], '"I\'m fine, thank you." nghĩa là Mình khỏe, cảm ơn bạn.'],
    ['Cô giáo nói "Sit down, please." nghĩa là gì?', 'Mời các em ngồi xuống.', ['Mời các em đứng lên.', 'Mời các em mở sách ra.', 'Mời các em giữ im lặng.'], '"Sit down" nghĩa là ngồi xuống.'],
    ['Cô giáo nói "Open your book." nghĩa là gì?', 'Mở sách của em ra.', ['Đóng sách của em lại.', 'Cất cặp sách đi.', 'Đứng lên chào cô.'], '"Open your book" là mở sách ra.'],
    ['Cô giáo nói "Close your book." nghĩa là gì?', 'Đóng sách của em lại.', ['Mở sách của em ra.', 'Lấy bút chì ra.', 'Ngồi xuống ghế.'], '"Close your book" là đóng sách lại.'],
    ['Cô giáo nói "Be quiet, please." nghĩa là gì?', 'Hãy giữ trật tự.', ['Hãy hát to lên.', 'Hãy chạy ra ngoài.', 'Hãy viết lên bảng.'], '"Be quiet" nghĩa là giữ yên lặng/trật tự.'],
    ['Cô giáo nói "Raise your hand." nghĩa là gì?', 'Hãy giơ tay lên.', ['Hãy vỗ tay đi.', 'Hãy ngồi xuống ghế.', 'Hãy nhìn lên bảng.'], '"Raise your hand" là giơ tay lên.'],
    ['Cô giáo nói "Clap your hands." nghĩa là gì?', 'Hãy vỗ tay nào.', ['Hãy giơ tay lên.', 'Hãy đứng dậy nào.', 'Hãy gấp sách lại.'], '"Clap your hands" là vỗ tay.'],
    ['Chọn từ đúng cho câu: "This ___ my mother."', 'is', ['am', 'are', 'be'], 'Chủ ngữ số ít "This" đi với động từ "is".'],
    ['Chọn từ đúng cho câu: "I ___ a student."', 'am', ['is', 'are', 'be'], 'Chủ ngữ "I" luôn đi với "am".'],
    ['Chọn từ đúng cho câu: "It ___ a blue pen."', 'is', ['am', 'are', 'were'], 'Chủ ngữ "It" đi với "is".'],
    ['Từ nào khác loại với các từ còn lại: red, blue, book, yellow?', 'book', ['red', 'blue', 'yellow'], '"book" là đồ dùng học tập, ba từ kia là màu sắc.'],
    ['Từ nào khác loại với các từ còn lại: cat, dog, desk, bird?', 'desk', ['cat', 'dog', 'bird'], '"desk" là đồ vật, ba từ kia là con vật.'],
    ['Từ nào khác loại với các từ còn lại: one, five, pen, nine?', 'pen', ['one', 'five', 'nine'], '"pen" là đồ dùng học tập, ba từ kia là số đếm.'],
    ['Từ nào khác loại với các từ còn lại: father, mother, ruler, sister?', 'ruler', ['father', 'mother', 'sister'], '"ruler" là thước kẻ, ba từ kia là thành viên gia đình.'],
    ['Từ nào khác loại với các từ còn lại: eye, ear, nose, apple?', 'apple', ['eye', 'ear', 'nose'], '"apple" là trái cây, ba từ kia là bộ phận cơ thể.'],
    ['Từ nào trái nghĩa với "big" (to lớn)?', 'small', ['tall', 'long', 'blue'], '"big" (to) trái nghĩa với "small" (nhỏ).'],
    ['Từ nào trái nghĩa với "happy" (vui vẻ)?', 'sad', ['good', 'nice', 'fine'], '"happy" (vui) trái nghĩa với "sad" (buồn).'],
    ['Từ nào trái nghĩa với "hot" (nóng)?', 'cold', ['warm', 'red', 'new'], '"hot" (nóng) trái nghĩa với "cold" (lạnh).']
  ]

  // 16 câu dùng a / an với danh từ Lớp 1
  const aAnItems: readonly [string, 'a' | 'an', string][] = [
    ['apple', 'an', '"apple" bắt đầu bằng nguyên âm "a" nên dùng "an".'],
    ['ant', 'an', '"ant" bắt đầu bằng nguyên âm "a" nên dùng "an".'],
    ['egg', 'an', '"egg" bắt đầu bằng nguyên âm "e" nên dùng "an".'],
    ['elephant', 'an', '"elephant" bắt đầu bằng nguyên âm "e" nên dùng "an".'],
    ['orange', 'an', '"orange" bắt đầu bằng nguyên âm "o" nên dùng "an".'],
    ['owl', 'an', '"owl" bắt đầu bằng nguyên âm "o" nên dùng "an".'],
    ['umbrella', 'an', '"umbrella" bắt đầu bằng nguyên âm "u" nên dùng "an".'],
    ['ink pot', 'an', '"ink pot" bắt đầu bằng nguyên âm "i" nên dùng "an".'],
    ['book', 'a', '"book" bắt đầu bằng phụ âm "b" nên dùng "a".'],
    ['cat', 'a', '"cat" bắt đầu bằng phụ âm "c" nên dùng "a".'],
    ['dog', 'a', '"dog" bắt đầu bằng phụ âm "d" nên dùng "a".'],
    ['fish', 'a', '"fish" bắt đầu bằng phụ âm "f" nên dùng "a".'],
    ['kite', 'a', '"kite" bắt đầu bằng phụ âm "k" nên dùng "a".'],
    ['pencil', 'a', '"pencil" bắt đầu bằng phụ âm "p" nên dùng "a".'],
    ['ruler', 'a', '"ruler" bắt đầu bằng phụ âm "r" nên dùng "a".'],
    ['tiger', 'a', '"tiger" bắt đầu bằng phụ âm "t" nên dùng "a".']
  ]
  for (const [noun, article, expl] of aAnItems) {
    const wrong = article === 'an' ? 'a' : 'an'
    out.push([
      `Điền mạo từ thích hợp: "It is ___ ${noun}."`,
      article,
      [wrong, 'are', 'is'],
      expl
    ])
  }

  // 20 câu chọn chữ cái còn thiếu trong từ vựng Lớp 1
  const missingLetters: readonly [string, string, string, [string, string, string]][] = [
    ['b_ok (quyển sách)', 'o', 'book', ['a', 'i', 'u']],
    ['p_n (bút mực)', 'e', 'pen', ['a', 'o', 'u']],
    ['c_t (con mèo)', 'a', 'cat', ['e', 'i', 'u']],
    ['d_g (con chó)', 'o', 'dog', ['a', 'i', 'e']],
    ['r_d (màu đỏ)', 'e', 'red', ['a', 'o', 'u']],
    ['bl_e (màu xanh dương)', 'u', 'blue', ['a', 'i', 'o']],
    ['p_nk (màu hồng)', 'i', 'pink', ['a', 'o', 'u']],
    ['b_g (cái cặp)', 'a', 'bag', ['e', 'i', 'o']],
    ['h_nd (bàn tay)', 'a', 'hand', ['e', 'i', 'o']],
    ['n_se (cái mũi)', 'o', 'nose', ['a', 'e', 'i']],
    ['m_lk (sữa)', 'i', 'milk', ['a', 'e', 'o']],
    ['s_n (mặt trời)', 'u', 'sun', ['a', 'e', 'i']],
    ['b_ll (quả bóng)', 'a', 'ball', ['e', 'i', 'o']],
    ['d_ck (con vịt)', 'u', 'duck', ['a', 'e', 'o']],
    ['f_sh (con cá)', 'i', 'fish', ['a', 'e', 'o']],
    ['b_rd (con chim)', 'i', 'bird', ['a', 'e', 'o']],
    ['c_w (con bò)', 'o', 'cow', ['a', 'e', 'i']],
    ['p_g (con heo)', 'i', 'pig', ['a', 'e', 'o']],
    ['h_t (cái mũ)', 'a', 'hat', ['e', 'i', 'u']],
    ['k_te (con diều)', 'i', 'kite', ['a', 'e', 'o']]
  ]
  for (const [masked, letter, fullWord, wrongs] of missingLetters) {
    out.push([
      `Điền chữ cái còn thiếu vào chỗ trống: "${masked}"`,
      letter,
      wrongs,
      `Từ đúng là "${fullWord}", chữ cái còn thiếu là "${letter}".`
    ])
  }

  // 20 câu cụm từ "số + danh từ" / "màu + đồ vật"
  const phrasePairs: readonly [string, string, [string, string, string]][] = [
    ['two cats', 'hai con mèo', ['ba con mèo', 'hai con chó', 'một con mèo']],
    ['three dogs', 'ba con chó', ['hai con chó', 'bốn con chó', 'ba con mèo']],
    ['four birds', 'bốn con chim', ['năm con chim', 'bốn con cá', 'ba con chim']],
    ['five fish', 'năm con cá', ['sáu con cá', 'năm con vịt', 'bốn con cá']],
    ['six pens', 'sáu cây bút mực', ['bảy cây bút mực', 'sáu quyển sách', 'năm cây bút mực']],
    ['seven books', 'bảy quyển sách', ['tám quyển sách', 'bảy cái thước', 'sáu quyển sách']],
    ['eight bags', 'tám cái cặp sách', ['chín cái cặp sách', 'tám cái bàn', 'bảy cái cặp sách']],
    ['nine pencils', 'chín cây bút chì', ['mười cây bút chì', 'chín cục tẩy', 'tám cây bút chì']],
    ['ten stars', 'mười ngôi sao', ['chín ngôi sao', 'mười mặt trăng', 'tám ngôi sao']],
    ['a red apple', 'một quả táo màu đỏ', ['một quả táo màu xanh', 'một quả cam màu đỏ', 'hai quả táo màu đỏ']],
    ['a blue bag', 'một cái cặp màu xanh dương', ['một cái cặp màu đỏ', 'một quyển sách màu xanh', 'một cái cặp màu vàng']],
    ['a yellow duck', 'một con vịt màu vàng', ['một con vịt màu trắng', 'một con gà màu vàng', 'hai con vịt màu vàng']],
    ['a green tree', 'một cái cây màu xanh lá', ['một cái cây màu nâu', 'một bông hoa màu xanh lá', 'một cái cây màu vàng']],
    ['a black cat', 'một con mèo màu đen', ['một con mèo màu trắng', 'một con chó màu đen', 'hai con mèo màu đen']],
    ['a white rabbit', 'một con thỏ màu trắng', ['một con thỏ màu đen', 'một con chuột màu trắng', 'một con thỏ màu nâu']],
    ['my father', 'bố của mình', ['mẹ của mình', 'anh trai của mình', 'ông của mình']],
    ['my mother', 'mẹ của mình', ['bố của mình', 'chị gái của mình', 'bà của mình']],
    ['my sister', 'chị hoặc em gái của mình', ['anh hoặc em trai của mình', 'mẹ của mình', 'bà của mình']],
    ['my brother', 'anh hoặc em trai của mình', ['chị hoặc em gái của mình', 'bố của mình', 'ông của mình']],
    ['my school', 'trường học của mình', ['ngôi nhà của mình', 'lớp học của mình', 'gia đình của mình']]
  ]
  for (const [en, vi, wrongs] of phrasePairs) {
    out.push([`Cụm từ "${en}" có nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }

  // 22 câu đối thoại ngắn & phép tính đơn giản 1-10 (dự phòng > 96)
  for (let i = 1; i <= 10; i++) {
    const a = i
    const b = 10 - i > 0 ? 10 - i : 1
    if (a + b <= 10) {
      const sum = a + b
      const sumWord = NUMBERS_1_10[sum - 1][1]
      const w1 = NUMBERS_1_10[sum % 10][1]
      const w2 = NUMBERS_1_10[(sum + 1) % 10][1]
      const w3 = NUMBERS_1_10[(sum + 2) % 10][1]
      out.push([
        `Tính bằng tiếng Anh: ${NUMBERS_1_10[a - 1][1]} + ${NUMBERS_1_10[b - 1][1]} = ?`,
        sumWord,
        [w1, w2, w3],
        `${a} + ${b} = ${sum} (${sumWord}).`
      ])
    }
  }

  for (let i = 10; i < 22; i++) {
    const [word, first, d1, d2, d3] = PHONICS_WORDS[i]
    out.push([`Chữ cái đầu tiên của từ "${word}" là gì?`, first, [d1, d2, d3], `Từ "${word}" bắt đầu bằng chữ "${first}".`])
  }

  return out
}

function buildHard(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Sắp xếp các từ thành câu đúng: "is / This / book / my / ."', 'This is my book.', ['My is this book.', 'Book is this my.', 'Is this book my.'], 'Trật tự đúng là "This is my book." (Đây là quyển sách của mình).'],
    ['Sắp xếp các từ thành câu đúng: "name / My / Lan / is / ."', 'My name is Lan.', ['Is my name Lan.', 'Lan my is name.', 'Name my is Lan.'], 'Trật tự đúng là "My name is Lan." (Tên mình là Lan).'],
    ['Sắp xếp các từ thành câu đúng: "have / I / pen / a / ."', 'I have a pen.', ['Have I a pen.', 'A pen I have.', 'I a pen have.'], 'Trật tự đúng là "I have a pen." (Mình có một cây bút).'],
    ['Sắp xếp các từ thành câu đúng: "is / It / cat / a / ."', 'It is a cat.', ['Cat is it a.', 'A cat it is.', 'Is it cat a.'], 'Trật tự đúng là "It is a cat." (Đó là một con mèo).'],
    ['Sắp xếp các từ thành câu đúng: "is / She / sister / my / ."', 'She is my sister.', ['My sister she is.', 'Is she my sister.', 'She my is sister.'], 'Trật tự đúng là "She is my sister." (Cô ấy là chị/em gái mình).'],
    ['Sắp xếp các từ thành câu đúng: "is / He / brother / my / ."', 'He is my brother.', ['My brother he is.', 'He my is brother.', 'Is he my brother.'], 'Trật tự đúng là "He is my brother." (Anh ấy là anh/em trai mình).'],
    ['Sắp xếp các từ thành câu đúng: "like / I / apples / ."', 'I like apples.', ['Apples I like.', 'Like I apples.', 'I apples like.'], 'Trật tự đúng là "I like apples." (Mình thích táo).'],
    ['Sắp xếp các từ thành câu đúng: "red / It / is / ."', 'It is red.', ['Red it is.', 'Is it red.', 'It red is.'], 'Trật tự đúng là "It is red." (Nó có màu đỏ).'],
    ['Lan có 2 quả táo, Mai cho Lan thêm 3 quả táo nữa. Lan có tất cả bao nhiêu quả táo?', 'five apples', ['four apples', 'six apples', 'three apples'], '2 + 3 = 5, nên Lan có "five apples".'],
    ['An có 4 cây bút chì, An cho em 1 cây. An còn lại bao nhiêu cây bút chì?', 'three pencils', ['four pencils', 'two pencils', 'five pencils'], '4 - 1 = 3, nên An còn "three pencils".'],
    ['Trong hộp có 3 quả bóng đỏ và 4 quả bóng xanh. Có tất cả bao nhiêu quả bóng?', 'seven balls', ['six balls', 'eight balls', 'five balls'], '3 + 4 = 7, nên có "seven balls".'],
    ['Trên bàn có 6 quyển sách, cô giáo lấy đi 2 quyển. Còn lại bao nhiêu quyển sách?', 'four books', ['five books', 'three books', 'eight books'], '6 - 2 = 4, nên còn "four books".'],
    ['Trong vườn có 5 con vịt và 5 con gà. Có tất cả bao nhiêu con vật?', 'ten animals', ['eight animals', 'nine animals', 'seven animals'], '5 + 5 = 10, nên có "ten animals".'],
    ['Bé có 8 cái kẹo, bé ăn mất 3 cái. Bé còn lại bao nhiêu cái kẹo?', 'five candies', ['four candies', 'six candies', 'three candies'], '8 - 3 = 5, nên bé còn "five candies".'],
    ['Câu nào hỏi "Đây là cái gì?" bằng tiếng Anh?', 'What is this?', ['Who is this?', 'How is this?', 'Where is this?'], '"What is this?" dùng để hỏi "Đây là cái gì?".'],
    ['Câu nào hỏi "Bạn bao nhiêu tuổi?" bằng tiếng Anh?', 'How old are you?', ['How are you?', 'Who are you?', 'What is your name?'], '"How old are you?" dùng để hỏi tuổi.'],
    ['Khi thấy bạn trả lời "It is a dog.", câu hỏi phù hợp là gì?', 'What is it?', ['Who is it?', 'How are you?', 'Where is it?'], '"What is it?" (Nó là gì?) khớp với câu trả lời "It is a dog."'],
    ['Khi thấy bạn trả lời "I am six.", câu hỏi phù hợp là gì?', 'How old are you?', ['How are you?', 'What is your name?', 'What color is it?'], '"I am six." trả lời về tuổi cho câu hỏi "How old are you?".'],
    ['Khi thấy bạn trả lời "It is yellow.", câu hỏi phù hợp là gì?', 'What color is it?', ['What is it?', 'How old are you?', 'Who is that?'], '"It is yellow." trả lời về màu sắc cho câu hỏi "What color is it?".'],
    ['Chọn cặp từ trái nghĩa đúng:', 'big - small', ['big - red', 'cat - dog', 'pen - book'], '"big" (to) và "small" (nhỏ) là cặp từ trái nghĩa.']
  ]

  // 20 câu điền chữ cái & ghép nghĩa nâng cao (tìm từ đúng từ mô tả)
  const riddles: readonly [string, string, [string, string, string], string][] = [
    ['Con vật nào kêu "Meow" và thích bắt chuột?', 'cat', ['dog', 'duck', 'cow'], 'Con mèo (cat) kêu "Meow" và bắt chuột.'],
    ['Con vật nào kêu "Woof" và rất trung thành giữ nhà?', 'dog', ['cat', 'bird', 'fish'], 'Con chó (dog) kêu "Woof" và giữ nhà.'],
    ['Con vật nào biết bơi dưới nước và có vây?', 'fish', ['bird', 'hen', 'goat'], 'Con cá (fish) bơi dưới nước và có vây.'],
    ['Con vật nào có hai cánh, biết bay trên bầu trời?', 'bird', ['fish', 'pig', 'cow'], 'Con chim (bird) có cánh và biết bay.'],
    ['Con vật nào kêu "Quack quack" và thích bơi ở ao?', 'duck', ['cat', 'ant', 'lion'], 'Con vịt (duck) kêu "Quack quack" và bơi ở ao.'],
    ['Con vật nào cho chúng ta sữa tươi và kêu "Moo"?', 'cow', ['pig', 'frog', 'bee'], 'Con bò (cow) kêu "Moo" và cho sữa.'],
    ['Con vật nào rất nhỏ, chăm chỉ và sống thành đàn?', 'ant', ['elephant', 'bear', 'horse'], 'Con kiến (ant) nhỏ bé và sống thành đàn.'],
    ['Con vật nào bay từ hoa này sang hoa khác để làm mật?', 'bee', ['frog', 'fish', 'mouse'], 'Con ong (bee) hút mật hoa để làm mật.'],
    ['Con vật nào có chiếc vòi rất dài và đôi tai to?', 'elephant', ['mouse', 'rabbit', 'duck'], 'Con voi (elephant) có vòi dài và tai to.'],
    ['Con vật nào có đôi tai dài và thích ăn cà rốt?', 'rabbit', ['lion', 'fish', 'snake'], 'Con thỏ (rabbit) có tai dài và thích ăn cà rốt.'],
    ['Đồ vật nào em dùng để xóa nét bút chì viết sai?', 'eraser', ['ruler', 'desk', 'chair'], 'Cục tẩy (eraser) dùng để xóa nét bút chì.'],
    ['Đồ vật nào giúp em kẻ đường thẳng ngay ngắn?', 'ruler', ['eraser', 'bag', 'hat'], 'Thước kẻ (ruler) dùng để kẻ đường thẳng.'],
    ['Đồ vật nào em đeo trên vai để đựng sách vở đi học?', 'bag', ['board', 'desk', 'chair'], 'Cặp sách (bag) dùng để đựng sách vở.'],
    ['Đồ vật nào có nhiều trang giấy để em đọc bài?', 'book', ['pencil', 'ruler', 'eraser'], 'Quyển sách (book) có nhiều trang giấy để đọc.'],
    ['Màu của lá cây tươi tốt thường là màu gì?', 'green', ['purple', 'black', 'pink'], 'Lá cây tươi thường có màu xanh lá (green).'],
    ['Màu của bầu trời quang đãng ban ngày là màu gì?', 'blue', ['black', 'brown', 'orange'], 'Bầu trời ban ngày thường có màu xanh dương (blue).'],
    ['Màu của quả chuối chín và ánh nắng là màu gì?', 'yellow', ['black', 'purple', 'white'], 'Chuối chín có màu vàng (yellow).'],
    ['Màu của tuyết trắng và đám mây bông là màu gì?', 'white', ['black', 'red', 'brown'], 'Tuyết có màu trắng (white).'],
    ['Bộ phận nào trên cơ thể giúp em nhìn thấy mọi vật?', 'eyes', ['ears', 'nose', 'mouth'], 'Đôi mắt (eyes) giúp em nhìn thấy mọi vật.'],
    ['Bộ phận nào giúp em nghe tiếng cô giáo giảng bài?', 'ears', ['eyes', 'hands', 'feet'], 'Đôi tai (ears) giúp em nghe âm thanh.']
  ]
  for (const r of riddles) out.push(r)

  // 20 câu chuyển đổi "I have..." / "This is..." sang tiếng Anh
  const translations: readonly [string, string, [string, string, string]][] = [
    ['Đây là con mèo của mình.', 'This is my cat.', ['This is my dog.', 'It is a book.', 'I have a pen.']],
    ['Mình có một quyển sách.', 'I have a book.', ['I have a bag.', 'This is my desk.', 'It is a ruler.']],
    ['Nó là một quả bóng màu đỏ.', 'It is a red ball.', ['It is a blue ball.', 'It is a red hat.', 'I have a red pen.']],
    ['Đây là trường học của mình.', 'This is my school.', ['This is my house.', 'This is my family.', 'It is my desk.']],
    ['Mình có hai cây bút chì.', 'I have two pencils.', ['I have three pencils.', 'I have two books.', 'This is two pens.']],
    ['Cô ấy là mẹ của mình.', 'She is my mother.', ['He is my father.', 'She is my sister.', 'He is my brother.']],
    ['Ông ấy là ông của mình.', 'He is my grandfather.', ['She is my grandmother.', 'He is my father.', 'He is my brother.']],
    ['Mình có một chiếc cặp màu xanh dương.', 'I have a blue bag.', ['I have a red bag.', 'It is a blue book.', 'This is a green bag.']],
    ['Đây là cái thước kẻ của mình.', 'This is my ruler.', ['This is my eraser.', 'I have a pencil.', 'It is my chair.']],
    ['Mình thích màu vàng.', 'I like yellow.', ['I like green.', 'It is yellow.', 'I have yellow.']],
    ['Mình có ba con cá.', 'I have three fish.', ['I have four fish.', 'I have three birds.', 'It is three fish.']],
    ['Đây là con chó màu nâu.', 'This is a brown dog.', ['This is a black dog.', 'This is a brown cat.', 'It is a white cow.']],
    ['Mình có một quả táo.', 'I have an apple.', ['I have an orange.', 'I have a banana.', 'It is an egg.']],
    ['Nó là một quả trứng.', 'It is an egg.', ['It is an apple.', 'It is a ball.', 'I have an ant.']],
    ['Mình có bốn quyển vở.', 'I have four notebooks.', ['I have five notebooks.', 'I have four books.', 'This is four desks.']],
    ['Chào buổi sáng, cô giáo!', 'Good morning, teacher!', ['Goodbye, teacher!', 'Good night, teacher!', 'Thank you, teacher!']],
    ['Mình có một chiếc xe đạp.', 'I have a bike.', ['I have a car.', 'I have a kite.', 'This is a bus.']],
    ['Đây là bàn tay của mình.', 'This is my hand.', ['This is my foot.', 'This is my head.', 'This is my nose.']],
    ['Mình có năm ngôi sao.', 'I have five stars.', ['I have six stars.', 'I have five balls.', 'It is five suns.']],
    ['Đây là bông hoa màu hồng.', 'This is a pink flower.', ['This is a red flower.', 'This is a pink hat.', 'It is a green tree.']]
  ]
  for (const [vi, en, wrongs] of translations) {
    out.push([`Chọn câu tiếng Anh đúng cho câu: "${vi}"`, en, wrongs, `"${vi}" dịch sang tiếng Anh là "${en}".`])
  }

  // 20 câu đếm chữ cái / phân biệt âm tiết / tìm lỗi sai nhẹ
  const errorChecks: readonly [string, string, [string, string, string], string][] = [
    ['Câu nào viết ĐÚNG ngữ pháp?', 'I have an apple.', ['I have a apple.', 'I has an apple.', 'Me have an apple.'], '"apple" bắt đầu bằng nguyên âm nên dùng "an apple" với "I have".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'It is an orange.', ['It is a orange.', 'It are an orange.', 'It am an orange.'], '"It is" và "an orange" là đúng ngữ pháp.'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'They are my friends.', ['They is my friends.', 'They am my friends.', 'They be my friends.'], 'Chủ ngữ số nhiều "They" đi với "are".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'We are happy.', ['We is happy.', 'We am happy.', 'Us are happy.'], 'Chủ ngữ "We" đi với "are".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'She is a teacher.', ['She am a teacher.', 'She are a teacher.', 'Her is a teacher.'], 'Chủ ngữ "She" đi với "is".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'He is seven years old.', ['He am seven years old.', 'He are seven years old.', 'Him is seven years old.'], 'Chủ ngữ "He" đi với "is".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Look at the board.', ['Look in the board.', 'Look on the board.', 'Look under the board.'], 'Cụm từ đúng là "Look at the board" (Nhìn lên bảng).'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Listen to the teacher.', ['Listen at the teacher.', 'Listen on the teacher.', 'Listen in the teacher.'], 'Động từ "listen" đi với giới từ "to": "Listen to...".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Stand up, please.', ['Stand down, please.', 'Sit up, please.', 'Open up, please.'], '"Stand up, please." nghĩa là Mời đứng lên.'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Point to the door.', ['Point on the door.', 'Point in the door.', 'Point under the door.'], '"Point to..." nghĩa là chỉ vào vật gì đó.']
  ]
  for (const ec of errorChecks) out.push(ec)

  // 28 câu ghép từ tiếng Anh lớp 1 nâng cao (đảm bảo dư > 96)
  const spellPairs: readonly [string, string, [string, string, string]][] = [
    ['t_ach_r (giáo viên)', 'e, e', ['a, e', 'i, e', 'o, e']],
    ['st_d_nt (học sinh)', 'u, e', ['a, e', 'o, e', 'i, a']],
    ['f_th_r (bố)', 'a, e', ['e, e', 'o, e', 'i, e']],
    ['m_th_r (mẹ)', 'o, e', ['a, e', 'u, e', 'i, e']],
    ['s_st_r (chị/em gái)', 'i, e', ['a, e', 'e, e', 'o, e']],
    ['br_th_r (anh/em trai)', 'o, e', ['a, e', 'i, e', 'u, e']],
    ['y_ll_w (màu vàng)', 'e, o', ['a, o', 'i, o', 'o, o']],
    ['gr_ _n (màu xanh lá)', 'e, e', ['a, a', 'o, o', 'i, i']],
    ['p_nc_l (bút chì)', 'e, i', ['a, i', 'i, e', 'o, i']],
    ['r_l_r (thước kẻ)', 'u, e', ['a, e', 'o, e', 'i, e']],
    ['er_s_r (cục tẩy)', 'a, e', ['e, e', 'i, e', 'o, e']],
    ['sch_ _l (trường học)', 'o, o', ['a, a', 'e, e', 'u, u']],
    ['f_m_ly (gia đình)', 'a, i', ['e, i', 'o, i', 'u, i']],
    ['m_nk_y (con khỉ)', 'o, e', ['a, e', 'u, e', 'i, e']],
    ['r_bb_t (con thỏ)', 'a, i', ['e, i', 'o, i', 'u, i']],
    ['fl_w_r (bông hoa)', 'o, e', ['a, e', 'u, e', 'i, e']],
    ['w_nd_w (cửa sổ)', 'i, o', ['a, o', 'e, o', 'u, o']],
    ['t_g_r (con hổ)', 'i, e', ['a, e', 'e, e', 'o, e']],
    ['h_rs_ (con ngựa)', 'o, e', ['a, e', 'u, e', 'i, e']],
    ['sh_ _p (con cừu)', 'e, e', ['a, a', 'i, i', 'o, o']],
    ['m_ _th (cái miệng)', 'o, u', ['a, u', 'e, u', 'i, u']],
    ['h_ _d (cái đầu)', 'e, a', ['a, e', 'o, a', 'i, a']],
    ['c_y_n (bút sáp màu)', 'ra, o', ['re, o', 'ro, a', 'ri, o']],
    ['b_ _rd (cái bảng)', 'o, a', ['a, o', 'e, a', 'u, a']],
    ['ch_ _r (cái ghế)', 'a, i', ['e, i', 'o, i', 'u, i']],
    ['cl_ssr_ _m (lớp học)', 'a, o, o', ['e, o, o', 'a, a, o', 'o, o, a']],
    ['g_rd_n (khu vườn)', 'a, e', ['e, e', 'o, e', 'i, e']],
    ['k_tch_n (nhà bếp)', 'i, e', ['a, e', 'e, e', 'o, e']],
    ['b_n_n_ (quả chuối)', 'a, a, a', ['a, e, a', 'e, a, a', 'a, o, a']],
    ['or_ng_ (quả cam)', 'a, e', ['e, e', 'i, e', 'o, e']],
    ['el_ph_nt (con voi)', 'e, a', ['a, a', 'i, a', 'e, e']],
    ['g_ _t (con dê)', 'o, a', ['a, o', 'e, a', 'u, a']],
    ['m_ _se (con chuột)', 'o, u', ['a, u', 'e, u', 'i, u']],
    ['l_ _n (con sư tử)', 'i, o', ['a, o', 'e, o', 'u, o']],
    ['b_ _r (con gấu)', 'e, a', ['a, e', 'i, a', 'o, a']],
    ['p_rpl_ (màu tím)', 'u, e', ['a, e', 'o, e', 'i, e']],
    ['br_wn (màu nâu)', 'o', ['a', 'e', 'i']],
    ['wh_t_ (màu trắng)', 'i, e', ['a, e', 'e, i', 'o, e']],
    ['bl_ck (màu đen)', 'a', ['e', 'i', 'o']],
    ['n_t_book (quyển vở)', 'o, e', ['a, e', 'i, e', 'u, e']]
  ]
  for (const [masked, ans, wrongs] of spellPairs) {
    out.push([
      `Điền các chữ cái còn thiếu theo thứ tự cho từ "${masked}":`,
      ans,
      wrongs,
      `Điền "${ans}" để hoàn thành đúng chính tả của từ.`
    ])
  }

  return out
}

export const questions = buildTiengAnhGrade(1, {
  easy: buildEasy(),
  medium: buildMedium(),
  hard: buildHard()
})
