import { buildTiengAnhGrade, type TiengAnhTuple } from './helpers'

// Lớp 3 (GDPT 2018): Động từ to be (am/is/are), Tính từ sở hữu (my/your/his/her),
// There is/There are, How many... are there?, like + V-ing, Hiện tại tiếp diễn (is/are + V-ing),
// Phòng trong nhà, Thời tiết, Thú cưng, Hoạt động hằng ngày & Giờ giấc cơ bản.

const ROOMS_HOUSE: readonly [string, string, string][] = [
  ['phòng khách', 'living room', 'phòng ngủ/phòng bếp/phòng tắm'],
  ['phòng ngủ', 'bedroom', 'phòng khách/phòng bếp/sân vườn'],
  ['phòng bếp', 'kitchen', 'phòng tắm/phòng ngủ/phòng khách'],
  ['phòng tắm', 'bathroom', 'phòng bếp/phòng ngủ/ban công'],
  ['phòng ăn', 'dining room', 'phòng ngủ/phòng tắm/nhà để xe'],
  ['khu vườn', 'garden', 'phòng bếp/phòng tắm/phòng ngủ'],
  ['cửa sổ', 'window', 'cửa chính/mái nhà/bức tường'],
  ['cửa chính', 'door', 'cửa sổ/cái bàn/cái đèn'],
  ['chiếc đèn ngủ', 'lamp', 'cái giường/cái tủ/cái gương'],
  ['cái giường', 'bed', 'cái ghế sô pha/cái bàn ăn/tủ lạnh']
]

const HOBBIES_VING: readonly [string, string, string][] = [
  ['bơi lội', 'swimming', 'chạy bộ/nấu ăn/vẽ tranh'],
  ['vẽ tranh', 'drawing', 'ca hát/nhảy dây/bơi lội'],
  ['ca hát', 'singing', 'nhảy múa/đọc sách/nấu ăn'],
  ['nhảy múa', 'dancing', 'ca hát/chạy bộ/ngủ'],
  ['đọc sách', 'reading', 'viết bài/nghe nhạc/xem ti vi'],
  ['nấu ăn', 'cooking', 'dọn dẹp/giặt giũ/trồng cây'],
  ['chạy bộ', 'running', 'đi bộ/bơi lội/đạp xe'],
  ['đạp xe', 'cycling', 'chạy bộ/bơi lội/trượt patin'],
  ['chơi cờ', 'playing chess', 'chơi bóng đá/nghe nhạc/vẽ tranh'],
  ['nghe nhạc', 'listening to music', 'xem ti vi/đọc truyện/nấu ăn'],
  ['xem ti vi', 'watching TV', 'nghe nhạc/đọc sách/chơi game'],
  ['chơi bóng đá', 'playing football', 'chơi cầu lông/chơi cờ/bơi lội']
]

const WEATHER_SEASONS: readonly [string, string, string][] = [
  ['có mây', 'cloudy', 'có nắng/có mưa/có tuyết'],
  ['có tuyết', 'snowy', 'có nắng/có gió/có sương mù'],
  ['có bão', 'stormy', 'ấm áp/mát mẻ/khô ráo'],
  ['ấm áp', 'warm', 'lạnh giá/nóng bức/ẩm ướt'],
  ['mát mẻ', 'cool', 'nóng bức/lạnh buốt/bão bùng'],
  ['mùa xuân', 'spring', 'mùa hạ/mùa thu/mùa đông'],
  ['mùa hạ', 'summer', 'mùa xuân/mùa thu/mùa đông'],
  ['mùa thu', 'autumn', 'mùa xuân/mùa hạ/mùa đông'],
  ['mùa đông', 'winter', 'mùa xuân/mùa hạ/mùa thu']
]

const SCHOOL_PLACES: readonly [string, string, string][] = [
  ['thư viện', 'library', 'phòng máy tính/sân chơi/nhà ăn'],
  ['phòng máy tính', 'computer room', 'thư viện/phòng âm nhạc/phòng mỹ thuật'],
  ['phòng âm nhạc', 'music room', 'phòng mỹ thuật/thư viện/phòng thể dục'],
  ['phòng mỹ thuật', 'art room', 'phòng âm nhạc/sân trường/thư viện'],
  ['sân chơi', 'playground', 'thư viện/phòng học/nhà bếp'],
  ['phòng tập thể dục', 'gym', 'thư viện/văn phòng/nhà ăn']
]

const PETS_NATURE: readonly [string, string, string][] = [
  ['thú cưng', 'pet', 'đồ chơi/cây cối/bạn bè'],
  ['con vẹt', 'parrot', 'con rùa/con cá vàng/con thỏ'],
  ['con rùa', 'turtle', 'con vẹt/con mèo/con chó'],
  ['cá vàng', 'goldfish', 'con vẹt/con rùa/con thỏ'],
  ['cánh đồng', 'field', 'dòng sông/ngọn núi/khu rừng'],
  ['dòng sông', 'river', 'ngọn núi/biển cả/cánh đồng'],
  ['ngọn núi', 'mountain', 'dòng sông/bãi biển/công viên'],
  ['bãi biển', 'beach', 'ngọn núi/khu rừng/thư viện']
]

function buildEasy(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Từ "library" trong trường học nghĩa là gì?', 'thư viện', ['phòng thể dục', 'sân chơi', 'nhà ăn'], '"library" là thư viện.'],
    ['Từ "playground" trong trường học nghĩa là gì?', 'sân chơi', ['thư viện', 'phòng nhạc', 'phòng học'], '"playground" là sân chơi.'],
    ['Từ "classroom" có nghĩa là gì?', 'phòng học', ['phòng ngủ', 'phòng bếp', 'phòng khách'], '"classroom" là phòng học.'],
    ['Từ "friend" có nghĩa là gì?', 'bạn bè', ['thầy giáo', 'bố mẹ', 'anh chị'], '"friend" nghĩa là bạn bè.'],
    ['Từ "hobby" có nghĩa là gì?', 'sở thích', ['môn học', 'gia đình', 'ngôi nhà'], '"hobby" nghĩa là sở thích.'],
    ['Từ "weather" có nghĩa là gì?', 'thời tiết', ['tháng năm', 'màu sắc', 'quần áo'], '"weather" nghĩa là thời tiết.'],
    ['Từ "breakfast" chỉ bữa ăn nào?', 'bữa sáng', ['bữa trưa', 'bữa tối', 'bữa phụ'], '"breakfast" là bữa ăn sáng.'],
    ['Từ "lunch" chỉ bữa ăn nào?', 'bữa trưa', ['bữa sáng', 'bữa tối', 'bữa khuya'], '"lunch" là bữa ăn trưa.'],
    ['Từ "dinner" chỉ bữa ăn nào?', 'bữa tối', ['bữa sáng', 'bữa trưa', 'bữa xế'], '"dinner" là bữa ăn tối.'],
    ['Từ "morning" nghĩa là buổi nào?', 'buổi sáng', ['buổi chiều', 'buổi tối', 'ban đêm'], '"morning" là buổi sáng.'],
    ['Từ "afternoon" nghĩa là buổi nào?', 'buổi chiều', ['buổi sáng', 'buổi tối', 'nửa đêm'], '"afternoon" là buổi chiều.'],
    ['Từ "evening" nghĩa là buổi nào?', 'buổi tối', ['buổi sáng', 'buổi trưa', 'ban ngày'], '"evening" là buổi tối.']
  ]

  // 10 phòng trong nhà (En -> Vi & Vi -> En)
  for (const [vi, en, wrongStr] of ROOMS_HOUSE) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ "${en}" có nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const roomWords = ROOMS_HOUSE.map(x => x[1])
  for (let i = 0; i < ROOMS_HOUSE.length; i++) {
    const [vi, en] = ROOMS_HOUSE[i]
    out.push([
      `Trong tiếng Anh, "${vi}" là từ nào?`,
      en,
      [roomWords[(i + 1) % 10], roomWords[(i + 2) % 10], roomWords[(i + 3) % 10]],
      `"${vi}" trong tiếng Anh là "${en}".`
    ])
  }

  // 12 sở thích V-ing
  for (const [vi, en, wrongStr] of HOBBIES_VING) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Hoạt động "${en}" nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const hobbyWords = HOBBIES_VING.map(x => x[1])
  for (let i = 0; i < HOBBIES_VING.length; i++) {
    const [vi, en] = HOBBIES_VING[i]
    out.push([
      `Từ tiếng Anh nào chỉ sở thích "${vi}"?`,
      en,
      [hobbyWords[(i + 1) % 12], hobbyWords[(i + 2) % 12], hobbyWords[(i + 3) % 12]],
      `"${vi}" là "${en}".`
    ])
  }

  // 9 thời tiết & mùa
  for (const [vi, en, wrongStr] of WEATHER_SEASONS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ "${en}" trong tiếng Việt nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const weatherWords = WEATHER_SEASONS.map(x => x[1])
  for (let i = 0; i < WEATHER_SEASONS.length; i++) {
    const [vi, en] = WEATHER_SEASONS[i]
    out.push([
      `Từ tiếng Anh nào chỉ "${vi}"?`,
      en,
      [weatherWords[(i + 1) % 9], weatherWords[(i + 2) % 9], weatherWords[(i + 3) % 9]],
      `"${vi}" trong tiếng Anh là "${en}".`
    ])
  }

  // 6 phòng trường học
  const placeWords = SCHOOL_PLACES.map(x => x[1])
  for (let i = 0; i < SCHOOL_PLACES.length; i++) {
    const [vi, en] = SCHOOL_PLACES[i]
    out.push([
      `Địa điểm "${vi}" ở trường học tiếng Anh là gì?`,
      en,
      [placeWords[(i + 1) % 6], placeWords[(i + 2) % 6], placeWords[(i + 3) % 6]],
      `"${vi}" là "${en}".`
    ])
  }

  // 8 thú cưng & thiên nhiên
  for (const [vi, en, wrongStr] of PETS_NATURE) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ "${en}" có nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }

  // 10 số tròn chục 10..100
  const tens: readonly [number, string][] = [
    [30, 'thirty'],
    [40, 'forty'],
    [50, 'fifty'],
    [60, 'sixty'],
    [70, 'seventy'],
    [80, 'eighty'],
    [90, 'ninety'],
    [100, 'one hundred']
  ]
  for (let i = 0; i < tens.length; i++) {
    const [num, word] = tens[i]
    out.push([
      `Số ${num} trong tiếng Anh viết thế nào?`,
      word,
      [tens[(i + 1) % 8][1], tens[(i + 2) % 8][1], tens[(i + 3) % 8][1]],
      `Số ${num} viết là "${word}".`
    ])
  }

  return out
}

function buildMedium(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Chọn tính từ sở hữu đúng: "___ name is Hoa." (Tên của cô ấy là Hoa)', 'Her', ['His', 'My', 'Your'], '"Her" dùng cho nữ (của cô ấy).'],
    ['Chọn tính từ sở hữu đúng: "___ name is Tuan." (Tên của cậu ấy là Tuấn)', 'His', ['Her', 'My', 'Its'], '"His" dùng cho nam (của cậu ấy).'],
    ['Chọn tính từ sở hữu đúng: "What is ___ name?" (Tên của bạn là gì?)', 'your', ['my', 'his', 'her'], '"your" nghĩa là của bạn.'],
    ['Chọn từ đúng: "They ___ my classmates."', 'are', ['is', 'am', 'be'], 'Chủ ngữ số nhiều "They" đi với "are".'],
    ['Chọn từ đúng: "We ___ in Class 3A."', 'are', ['is', 'am', 'has'], 'Chủ ngữ "We" đi với "are".'],
    ['Chọn từ đúng: "There ___ a bed in my bedroom."', 'is', ['are', 'am', 'were'], 'Danh từ số ít "a bed" đi với "There is".'],
    ['Chọn từ đúng: "There ___ two windows in the living room."', 'are', ['is', 'am', 'be'], 'Danh từ số nhiều "two windows" đi với "There are".'],
    ['Chọn từ đúng: "How many chairs ___ there in the kitchen?"', 'are', ['is', 'am', 'do'], 'Sau "How many + danh từ số nhiều" luôn dùng "are there".'],
    ['Chọn từ đúng: "How many ___ are there on the table?"', 'lamps', ['lamp', 'a lamp', 'the lamp'], 'Sau "How many" luôn là danh từ đếm được số nhiều.'],
    ['Chọn dạng động từ đúng: "I like ___ comic books."', 'reading', ['read', 'reads', 'to reading'], 'Sau "like" dùng động từ đuôi "-ing" để chỉ sở thích.'],
    ['Chọn dạng động từ đúng: "She likes ___ pictures."', 'drawing', ['draw', 'draws', 'drew'], '"like + V-ing": "She likes drawing pictures."'],
    ['Chọn dạng động từ đúng: "They like ___ football after school."', 'playing', ['play', 'plays', 'played'], '"like + V-ing": "They like playing football."'],
    ['Chọn từ đúng cho thì Hiện tại tiếp diễn: "Look! Nam is ___ a book."', 'reading', ['read', 'reads', 'to read'], 'Thì Hiện tại tiếp diễn: "is/are + V-ing".'],
    ['Chọn từ đúng: "What ___ you doing now?"', 'are', ['is', 'am', 'do'], 'Chủ ngữ "you" đi với "are" trong thì Hiện tại tiếp diễn.'],
    ['Chọn từ đúng: "Mai and Lan ___ singing in the music room."', 'are', ['is', 'am', 'does'], '"Mai and Lan" là 2 người (số nhiều) nên dùng "are".'],
    ['Chọn từ đúng: "My father is ___ TV in the living room."', 'watching', ['watch', 'watches', 'watched'], 'Hiện tại tiếp diễn: "is watching".'],
    ['Chọn từ đúng: "Do you have any pets?" - "Yes, I ___ a parrot."', 'have', ['has', 'am', 'is'], 'Chủ ngữ "I" đi với "have".'],
    ['Chọn từ đúng: "She ___ two cute goldfish."', 'has', ['have', 'is', 'are'], 'Chủ ngữ "She" đi với "has".'],
    ['Chọn câu hỏi đúng để hỏi về thời tiết hôm nay:', "What's the weather like today?", ["How's the weather like today?", 'Where is the weather today?', 'Who is the weather today?'], 'Mẫu câu hỏi thời tiết chuẩn là "What\'s the weather like today?"'],
    ['Chọn câu hỏi đúng để hỏi về sở thích của bạn:', "What's your hobby?", ['Who is your hobby?', 'Where is your hobby?', 'How old is your hobby?'], '"What\'s your hobby?" dùng để hỏi sở thích.']
  ]

  // 20 câu điền am/is/are cho các chủ ngữ khác nhau
  const beItems: readonly [string, 'am' | 'is' | 'are', string][] = [
    ['I ___ ten years old.', 'am', '"I" luôn đi với "am".'],
    ['My sister ___ in the kitchen.', 'is', '"My sister" là ngôi thứ 3 số ít nên dùng "is".'],
    ['The parrots ___ green and red.', 'are', '"The parrots" là danh từ số nhiều nên dùng "are".'],
    ['Your school ___ very big.', 'is', '"Your school" là số ít nên dùng "is".'],
    ['My friends ___ playing in the playground.', 'are', '"My friends" là số nhiều nên dùng "are".'],
    ['The weather ___ cool in autumn.', 'is', '"The weather" là danh từ không đếm được, dùng "is".'],
    ['His brothers ___ tall.', 'are', '"His brothers" là số nhiều nên dùng "are".'],
    ['This library ___ quiet and clean.', 'is', '"This library" là số ít nên dùng "is".'],
    ['These turtles ___ small.', 'are', '"These turtles" là số nhiều nên dùng "are".'],
    ['The computer room ___ on the second floor.', 'is', '"The computer room" là số ít nên dùng "is".'],
    ['Tom and I ___ good friends.', 'are', '"Tom and I" gồm 2 người (số nhiều) nên dùng "are".'],
    ['That mountain ___ very high.', 'is', '"That mountain" là số ít nên dùng "is".'],
    ['The flowers in the garden ___ beautiful.', 'are', '"The flowers" là số nhiều nên dùng "are".'],
    ['My pet dog ___ sleeping under the chair.', 'is', '"My pet dog" là số ít nên dùng "is".'],
    ['You ___ very kind.', 'are', '"You" luôn đi với "are".']
  ]
  for (const [sent, ans, expl] of beItems) {
    const others = (['am', 'is', 'are'] as const).filter(x => x !== ans)
    out.push([`Điền động từ to be thích hợp: "${sent}"`, ans, [others[0], others[1], 'be'], expl])
  }

  // 20 câu chọn từ khác loại Lớp 3
  const oddOneOut: readonly [string, string, [string, string, string], string][] = [
    ['living room, bedroom, kitchen, parrot', 'parrot', ['living room', 'bedroom', 'kitchen'], '"parrot" là con vẹt, ba từ kia là phòng trong nhà.'],
    ['spring, summer, winter, library', 'library', ['spring', 'summer', 'winter'], '"library" là thư viện, ba từ kia là các mùa trong năm.'],
    ['cloudy, snowy, stormy, turtle', 'turtle', ['cloudy', 'snowy', 'stormy'], '"turtle" là con rùa, ba từ kia là từ chỉ thời tiết.'],
    ['swimming, cooking, cycling, mountain', 'mountain', ['swimming', 'cooking', 'cycling'], '"mountain" là ngọn núi, ba từ kia là sở thích/hoạt động.'],
    ['thirty, fifty, eighty, garden', 'garden', ['thirty', 'fifty', 'eighty'], '"garden" là khu vườn, ba từ kia là số đếm.'],
    ['breakfast, lunch, dinner, window', 'window', ['breakfast', 'lunch', 'dinner'], '"window" là cửa sổ, ba từ kia là các bữa ăn.'],
    ['my, his, her, swim', 'swim', ['my', 'his', 'her'], '"swim" là động từ, ba từ kia là tính từ sở hữu.'],
    ['goldfish, parrot, turtle, playground', 'playground', ['goldfish', 'parrot', 'turtle'], '"playground" là sân chơi, ba từ kia là thú cưng.'],
    ['morning, afternoon, evening, kitchen', 'kitchen', ['morning', 'afternoon', 'evening'], '"kitchen" là phòng bếp, ba từ kia là các buổi trong ngày.'],
    ['river, beach, mountain, lamp', 'lamp', ['river', 'beach', 'mountain'], '"lamp" là cái đèn, ba từ kia là cảnh quan thiên nhiên.']
  ]
  for (const [list, ans, wrongs, expl] of oddOneOut) {
    out.push([`Chọn từ khác loại trong nhóm: ${list}.`, ans, wrongs, expl])
  }

  // 25 câu Hiện tại tiếp diễn & There is/are
  const continuousPairs: readonly [string, string, [string, string, string], string][] = [
    ['What is she doing? - She is ___ dinner.', 'cooking', ['cook', 'cooks', 'cooked'], 'Hiện tại tiếp diễn dùng "is + V-ing": "is cooking".'],
    ['What are they doing? - They are ___ chess.', 'playing', ['play', 'plays', 'played'], 'Hiện tại tiếp diễn dùng "are + V-ing": "are playing".'],
    ['What is he doing? - He is ___ his bike.', 'riding', ['ride', 'rides', 'rode'], 'Động từ "ride" bỏ "e" thêm "-ing" thành "riding".'],
    ['What are you doing? - I am ___ a letter.', 'writing', ['write', 'writes', 'wrote'], 'Động từ "write" bỏ "e" thêm "-ing" thành "writing".'],
    ['What is the boy doing? - He is ___ in the pool.', 'swimming', ['swim', 'swims', 'swam'], 'Động từ "swim" gấp đôi "m" thêm "-ing" thành "swimming".'],
    ['What are the girls doing? - They are ___ on the stage.', 'dancing', ['dance', 'dances', 'danced'], 'Động từ "dance" bỏ "e" thêm "-ing" thành "dancing".'],
    ['What is Mai doing? - She is ___ to music.', 'listening', ['listen', 'listens', 'listened'], '"listening to music" là đang nghe nhạc.'],
    ['What is Minh doing? - He is ___ in the park.', 'running', ['run', 'runs', 'ran'], '"run" gấp đôi "n" thêm "-ing" thành "running".'],
    ['Are they watching TV? - Yes, ___.', 'they are', ['they do', 'they is', 'we are'], 'Câu hỏi "Are they...?" trả lời "Yes, they are."'],
    ['Is he reading a book? - No, ___.', "he isn't", ["he doesn't", "he aren't", "she isn't"], 'Phủ định cho "Is he...?" là "No, he isn\'t."'],
    ['Is she cooking in the kitchen? - Yes, ___.', 'she is', ['she does', 'she are', 'it is'], 'Câu hỏi "Is she...?" trả lời "Yes, she is."'],
    ['Are you doing homework? - Yes, ___.', 'I am', ['I do', 'you are', 'I is'], 'Khi hỏi "Are you...?", người trả lời dùng "Yes, I am."'],
    ['How many rooms ___ in your house?', 'are there', ['is there', 'there are', 'there is'], 'Câu hỏi số lượng dùng "How many + N(s) + are there...?"'],
    ['There ___ a big garden behind my house.', 'is', ['are', 'am', 'have'], '"a big garden" là số ít nên dùng "There is".'],
    ['There ___ four chairs around the dining table.', 'are', ['is', 'am', 'has'], '"four chairs" là số nhiều nên dùng "There are".']
  ]
  for (const cp of continuousPairs) out.push(cp)

  // 26 câu điền chữ cái từ vựng Lớp 3 (đảm bảo > 96)
  const spell3: readonly [string, string, [string, string, string]][] = [
    ['l_br_ry (thư viện)', 'i, a', ['a, i', 'e, a', 'o, a']],
    ['k_tch_n (phòng bếp)', 'i, e', ['a, e', 'e, i', 'o, e']],
    ['b_dr_ _m (phòng ngủ)', 'e, o, o', ['a, o, o', 'e, a, a', 'i, o, o']],
    ['b_thr_ _m (phòng tắm)', 'a, o, o', ['e, o, o', 'a, a, o', 'o, o, a']],
    ['g_rd_n (khu vườn)', 'a, e', ['e, e', 'i, e', 'o, e']],
    ['pl_ygr_und (sân chơi)', 'a, o', ['e, o', 'a, u', 'o, o']],
    ['cl_ _dy (có mây)', 'o, u', ['a, u', 'e, u', 'i, u']],
    ['sn_wy (có tuyết)', 'o', ['a', 'e', 'u']],
    ['st_rmy (có bão)', 'o', ['a', 'e', 'i']],
    ['spr_ng (mùa xuân)', 'i', ['a', 'e', 'o']],
    ['s_mm_r (mùa hạ)', 'u, e', ['a, e', 'o, e', 'i, e']],
    ['w_nt_r (mùa đông)', 'i, e', ['a, e', 'e, i', 'o, e']],
    ['a_t_mn (mùa thu)', 'u, u', ['a, u', 'o, u', 'e, u']],
    ['p_rr_t (con vẹt)', 'a, o', ['e, o', 'o, a', 'i, o']],
    ['t_rtl_ (con rùa)', 'u, e', ['a, e', 'o, e', 'i, e']],
    ['g_ldf_sh (cá vàng)', 'o, i', ['a, i', 'e, i', 'u, i']],
    ['m_ _ntain (ngọn núi)', 'o, u', ['a, u', 'e, u', 'i, u']],
    ['b_ _ch (bãi biển)', 'e, a', ['a, e', 'o, a', 'i, a']],
    ['r_v_r (dòng sông)', 'i, e', ['a, e', 'e, i', 'o, e']],
    ['br_ _kfast (bữa sáng)', 'e, a', ['a, e', 'o, a', 'i, a']],
    ['d_nn_r (bữa tối)', 'i, e', ['a, e', 'e, i', 'o, e']],
    ['m_rn_ng (buổi sáng)', 'o, i', ['a, i', 'e, i', 'u, i']],
    ['ev_n_ng (buổi tối)', 'e, i', ['a, i', 'i, e', 'o, i']],
    ['h_bb_ (sở thích)', 'o, y', ['a, y', 'e, y', 'i, y']],
    ['c_mp_ter (máy tính)', 'o, u', ['a, u', 'e, u', 'i, u']],
    ['th_rty (số 30)', 'i', ['a', 'e', 'o']],
    ['f_rty (số 40)', 'o', ['a', 'e', 'u']],
    ['f_fty (số 50)', 'i', ['a', 'e', 'o']],
    ['s_xty (số 60)', 'i', ['a', 'e', 'o']],
    ['s_v_nty (số 70)', 'e, e', ['a, e', 'i, e', 'o, e']],
    ['e_ghty (số 80)', 'i', ['a', 'e', 'o']],
    ['n_n_ty (số 90)', 'i, e', ['a, e', 'e, i', 'o, e']],
    ['h_ndr_d (một trăm)', 'u, e', ['a, e', 'o, e', 'i, e']],
    ['d_n_ng room (phòng ăn)', 'i, i', ['a, i', 'e, i', 'o, i']],
    ['c_ _king (nấu ăn)', 'o, o', ['a, a', 'e, e', 'u, u']],
    ['c_cl_ng (đạp xe)', 'y, i', ['i, i', 'a, i', 'e, i']],
    ['pl_y_ng (đang chơi)', 'a, i', ['e, i', 'o, i', 'u, i']],
    ['r_ _ding (đang đọc)', 'e, a', ['a, e', 'i, a', 'o, a']],
    ['l_st_ning (đang nghe)', 'i, e', ['a, e', 'e, i', 'o, e']],
    ['w_tch_ng (đang xem)', 'a, i', ['e, i', 'o, i', 'u, i']],
    ['cl_ssr_ _m (phòng học)', 'a, o, o', ['e, o, o', 'a, a, o', 'o, o, a']],
    ['w_ _ther (thời tiết)', 'e, a', ['a, e', 'i, a', 'o, a']]
  ]
  for (const [masked, ans, wrongs] of spell3) {
    out.push([`Điền chữ cái còn thiếu theo thứ tự cho từ "${masked}":`, ans, wrongs, `Điền "${ans}" để viết đúng từ.`])
  }

  return out
}

function buildHard(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Sắp xếp thành câu đúng: "is / What / hobby / your / ?"', 'What is your hobby?', ['Your hobby is what?', 'What your hobby is?', 'Is what your hobby?'], 'Câu hỏi sở thích: "What is your hobby?"'],
    ['Sắp xếp thành câu đúng: "like / I / swimming / summer / in / ."', 'I like swimming in summer.', ['I swimming like in summer.', 'In summer like I swimming.', 'Swimming I like in summer.'], 'Trật tự đúng: "I like swimming in summer."'],
    ['Sắp xếp thành câu đúng: "many / How / are / bedrooms / there / ?"', 'How many bedrooms are there?', ['How bedrooms many are there?', 'Are there how many bedrooms?', 'How many are bedrooms there?'], 'Câu hỏi số lượng: "How many + N(s) + are there?"'],
    ['Sắp xếp thành câu đúng: "is / cooking / My / kitchen / mother / in / the / ."', 'My mother is cooking in the kitchen.', ['In the kitchen is cooking my mother.', 'My mother cooking is in the kitchen.', 'Is my mother cooking in the kitchen.'], 'Trật tự thì Hiện tại tiếp diễn: S + is + V-ing + nơi chốn.'],
    ['Sắp xếp thành câu đúng: "weather / What / like / the / is / ?"', 'What is the weather like?', ['What like is the weather?', 'The weather is what like?', 'Is what the weather like?'], 'Mẫu câu hỏi thời tiết: "What is the weather like?"'],
    ['Sắp xếp thành câu đúng: "have / Do / any / you / pets / ?"', 'Do you have any pets?', ['You do have any pets?', 'Have do you any pets?', 'Do any pets you have?'], 'Câu hỏi Yes/No với động từ "have": "Do you have any pets?"'],
    ['Sắp xếp thành câu đúng: "are / There / chairs / four / room / in / the / ."', 'There are four chairs in the room.', ['There is four chairs in the room.', 'Four chairs there are in the room.', 'Are there four chairs in the room.'], 'Trật tự đúng: "There are four chairs in the room."'],
    ['Sắp xếp thành câu đúng: "is / He / chess / playing / friend / with / his / ."', 'He is playing chess with his friend.', ['He playing is chess with his friend.', 'With his friend he playing is chess.', 'Chess he is playing with his friend.'], 'Trật tự đúng: "He is playing chess with his friend."'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'She has two parrots and one turtle.', ['She have two parrots and one turtle.', 'She has two parrot and one turtle.', 'She having two parrots and one turtle.'], 'Chủ ngữ "She" đi với "has", và "two parrots" ở dạng số nhiều.'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'How many rooms are there in your house?', ['How many room are there in your house?', 'How many rooms is there in your house?', 'How much rooms are there in your house?'], '"How many" đi với danh từ số nhiều "rooms" và "are there".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'They are cycling in the park now.', ['They is cycling in the park now.', 'They are cycle in the park now.', 'They cycling in the park now.'], 'Chủ ngữ "They" dùng "are + V-ing" ("are cycling").'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'I like listening to music.', ['I like listen to music.', 'I likes listening to music.', 'I am like listening to music.'], 'Chủ ngữ "I" dùng "like" và sau "like" là V-ing ("listening").'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'There is a lamp next to the bed.', ['There are a lamp next to the bed.', 'There is two lamps next to the bed.', 'There am a lamp next to the bed.'], '"a lamp" là số ít nên dùng "There is".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', "What's she doing? - She's reading.", ["What's she doing? - She reading.", "What she doing? - She's reading.", "What's she do? - She's reading."], 'Cả câu hỏi và câu trả lời đều dùng đúng "is + V-ing".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'My brother likes playing football.', ['My brother like playing football.', 'My brother likes play football.', 'My brother is like playing football.'], '"My brother" số ít nên động từ chia "likes", theo sau là "playing".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'The weather is warm in spring.', ['The weather are warm in spring.', 'The weather is warm on spring.', 'The weather am warm in spring.'], 'Với các mùa dùng giới từ "in" ("in spring") và "the weather is".'],
    ['Trong phòng khách có 2 cái ghế dài và 4 cái ghế nhỏ. Tổng cộng có bao nhiêu cái ghế?', 'six chairs', ['five chairs', 'seven chairs', 'eight chairs'], '2 + 4 = 6 ("six chairs").'],
    ['Nhà Lan có 1 phòng khách, 2 phòng ngủ, 1 phòng bếp và 1 phòng tắm. Nhà Lan có tất cả bao nhiêu phòng?', 'five rooms', ['four rooms', 'six rooms', 'three rooms'], '1 + 2 + 1 + 1 = 5 ("five rooms").'],
    ['Lớp 3B có 35 học sinh. Hôm nay có 3 bạn nghỉ học. Có bao nhiêu bạn đi học?', 'thirty-two students', ['thirty-three students', 'thirty-one students', 'thirty-eight students'], '35 - 3 = 32 ("thirty-two students").'],
    ['Mẹ mua 20 quả cam và 30 quả táo. Mẹ mua tất cả bao nhiêu quả?', 'fifty fruits', ['forty fruits', 'sixty fruits', 'forty-five fruits'], '20 + 30 = 50 ("fifty").']
  ]

  // 20 câu đọc hiểu ngắn & suy luận Lớp 3
  const reading: readonly [string, string, [string, string, string], string][] = [
    ['Đọc đoạn ngắn: "This is my living room. There is a big sofa and a TV." Trong phòng khách có gì?', 'Một ghế sô pha lớn và một chiếc ti vi.', ['Một cái giường và một tủ lạnh.', 'Hai cái bàn ăn và bốn cái ghế.', 'Một chiếc đèn ngủ và một giá sách.'], 'Đoạn văn nêu rõ "a big sofa and a TV".'],
    ['Đọc đoạn ngắn: "Nam has two pets: a dog and a goldfish." Nam có những thú cưng nào?', 'Một con chó và một con cá vàng.', ['Một con mèo và một con vẹt.', 'Hai con thỏ và một con rùa.', 'Một con chó và một con chim.'], '"a dog and a goldfish" là một con chó và một con cá vàng.'],
    ['Đọc đoạn ngắn: "On Sundays, Mai often goes to the library to read books." Chủ Nhật Mai thường làm gì?', 'Đến thư viện đọc sách.', ['Đi bơi ở bể bơi.', 'Chơi bóng đá ở sân.', 'Nấu ăn cùng mẹ ở bếp.'], '"goes to the library to read books" là đến thư viện đọc sách.'],
    ['Đọc đoạn ngắn: "It is sunny and warm today. Let\'s fly a kite in the park!" Thời tiết hôm nay thế nào?', 'Trời có nắng và ấm áp.', ['Trời có mưa và lạnh.', 'Trời có bão và gió to.', 'Trời có tuyết rơi.'], '"sunny and warm" nghĩa là nắng và ấm áp.'],
    ['Đọc đoạn ngắn: "My father is in the kitchen. He is cooking dinner." Bố đang làm gì?', 'Đang nấu bữa tối trong bếp.', ['Đang xem ti vi ở phòng khách.', 'Đang đọc sách ở thư viện.', 'Đang tưới cây ngoài vườn.'], '"cooking dinner" trong "the kitchen" là đang nấu bữa tối.'],
    ['Đọc đoạn ngắn: "Lan likes drawing, but her brother likes playing chess." Anh trai Lan thích làm gì?', 'Chơi cờ.', ['Vẽ tranh.', 'Bơi lội.', 'Đạp xe.'], '"her brother likes playing chess" là anh trai thích chơi cờ.'],
    ['Đọc đoạn ngắn: "There are thirty desks and thirty chairs in Class 3A." Lớp 3A có bao nhiêu cái bàn?', '30 cái bàn.', ['20 cái bàn.', '40 cái bàn.', '13 cái bàn.'], '"thirty desks" là 30 cái bàn.'],
    ['Đọc đoạn ngắn: "In winter, it is cold. I wear a warm jacket." Mùa đông thời tiết thế nào?', 'Trời lạnh.', ['Trời nóng.', 'Trời ấm.', 'Trời mát.'], '"In winter, it is cold." nghĩa là mùa đông trời lạnh.'],
    ['Đọc đoạn ngắn: "My school has a big playground and a nice computer room." Trường học có phòng nào?', 'Phòng máy tính.', ['Phòng thí nghiệm.', 'Bể bơi bốn mùa.', 'Rạp chiếu phim.'], 'Đoạn văn nhắc đến "computer room" (phòng máy tính).'],
    ['Đọc đoạn ngắn: "Look at the parrot! It is green and it can talk." Con vẹt có khả năng gì?', 'Nó biết nói.', ['Nó biết bơi.', 'Nó biết đọc sách.', 'Nó biết nấu ăn.'], '"it can talk" nghĩa là con vẹt biết nói.'],
    ['Em thường ngủ và nghỉ ngơi vào ban đêm ở phòng nào trong nhà?', 'bedroom', ['kitchen', 'bathroom', 'dining room'], 'Phòng ngủ (bedroom) là nơi để ngủ và nghỉ ngơi.'],
    ['Cả gia đình thường nấu các món ăn hằng ngày ở phòng nào?', 'kitchen', ['bedroom', 'bathroom', 'living room'], 'Phòng bếp (kitchen) là nơi nấu ăn.'],
    ['Khi có khách đến chơi nhà, gia đình thường tiếp khách ở phòng nào?', 'living room', ['bathroom', 'kitchen', 'bedroom'], 'Phòng khách (living room) dùng để tiếp khách.'],
    ['Mùa nào trong năm thường có hoa đào, hoa mai nở và tiết trời ấm áp?', 'spring', ['winter', 'autumn', 'summer'], 'Mùa xuân (spring) có hoa nở và tiết trời ấm áp.'],
    ['Mùa nào trong năm học sinh thường được nghỉ hè và đi tắm biển?', 'summer', ['winter', 'spring', 'autumn'], 'Mùa hạ/hè (summer) trời nắng nóng, thích hợp đi biển.'],
    ['Mùa nào trong năm lá vàng rơi nhiều và tiết trời mát mẻ?', 'autumn', ['summer', 'spring', 'winter'], 'Mùa thu (autumn) lá vàng rơi và trời mát mẻ.'],
    ['Mùa nào trong năm lạnh nhất và ở một số nước có tuyết rơi?', 'winter', ['summer', 'spring', 'autumn'], 'Mùa đông (winter) lạnh nhất và có thể có tuyết.'],
    ['Khi em muốn mượn sách ở trường, em đi tới phòng nào?', 'library', ['gym', 'kitchen', 'bathroom'], 'Thư viện (library) là nơi mượn và đọc sách.'],
    ['Khi em muốn học hát và chơi đàn ở trường, em đến phòng nào?', 'music room', ['art room', 'computer room', 'playground'], 'Phòng âm nhạc (music room) dùng để học hát và nhạc cụ.'],
    ['Khi em muốn tập vẽ và tô màu ở trường, em đến phòng nào?', 'art room', ['music room', 'library', 'computer room'], 'Phòng mỹ thuật (art room) dùng để học vẽ.']
  ]
  for (const r of reading) out.push(r)

  // 20 câu dịch Việt -> Anh chuẩn cấu trúc Lớp 3
  const translations3: readonly [string, string, [string, string, string]][] = [
    ['Cô ấy là bạn cùng lớp của mình.', 'She is my classmate.', ['He is my teacher.', 'She is my sister.', 'They are my friends.']],
    ['Có một cái đèn ở trên bàn.', 'There is a lamp on the table.', ['There are two lamps on the table.', 'There is a lamp under the table.', 'It is a table on the lamp.']],
    ['Có hai bức tranh trên tường.', 'There are two pictures on the wall.', ['There is two pictures on the wall.', 'There are two windows on the wall.', 'Two pictures is on the wall.']],
    ['Mình thích đọc sách vào buổi tối.', 'I like reading books in the evening.', ['I like reading books in the morning.', 'I like watching TV in the evening.', 'I read books at afternoon.']],
    ['Cậu ấy đang bơi ở bể bơi.', 'He is swimming in the pool.', ['He is running in the park.', 'She is swimming in the pool.', 'He swims in the pool yesterday.']],
    ['Họ đang chơi bóng đá ngoài sân chơi.', 'They are playing football in the playground.', ['They are playing chess in the library.', 'We are playing football in the kitchen.', 'They play football yesterday.']],
    ['Bạn có nuôi thú cưng nào không?', 'Do you have any pets?', ['Are you have any pets?', 'Do you like any toys?', 'Where are your pets?']],
    ['Có bao nhiêu quyển sách trên giá sách?', 'How many books are there on the bookshelf?', ['How many book are there on the bookshelf?', 'How many books is there on the bookshelf?', 'Where are the books on the bookshelf?']],
    ['Thời tiết hôm nay có nhiều mây.', 'It is cloudy today.', ['It is sunny today.', 'It is stormy today.', 'It is snowy today.']],
    ['Bố mình thích đạp xe vào cuối tuần.', 'My father likes cycling at the weekend.', ['My father like cycling at the weekend.', 'My mother likes cooking at the weekend.', 'My father is cycling yesterday.']],
    ['Mình ăn sáng lúc sáu giờ rưỡi.', 'I have breakfast at six thirty.', ['I have lunch at six thirty.', 'I have dinner at six thirty.', 'I eat breakfast at twelve o\'clock.']],
    ['Con vẹt của mình có thể nói xin chào.', 'My parrot can say hello.', ['My turtle can say hello.', 'My goldfish can fly high.', 'My parrot can\'t speak.']],
    ['Nhà mình có một khu vườn nhỏ.', 'My house has a small garden.', ['My house have a small garden.', 'My school has a big library.', 'There are a small garden.']],
    ['Anh trai mình đang nghe nhạc.', 'My brother is listening to music.', ['My brother is watching TV.', 'My sister is listening to music.', 'My brother listens music now.']],
    ['Mình thích mùa thu vì trời mát mẻ.', 'I like autumn because it is cool.', ['I like winter because it is cool.', 'I like summer because it is cold.', 'I like spring because it is snowy.']],
    ['Phòng ngủ của mình rất sạch sẽ.', 'My bedroom is very clean.', ['My kitchen is very clean.', 'My classroom is very big.', 'My bathroom is very small.']],
    ['Mình có năm mươi cái nhãn vở.', 'I have fifty stickers.', ['I have forty stickers.', 'I have sixty stickers.', 'I has fifty stickers.']],
    ['Thư viện trường mình rất yên tĩnh.', 'My school library is very quiet.', ['My school playground is very quiet.', 'My school gym is very quiet.', 'My school library are quiet.']],
    ['Mẹ đang nấu bữa trưa trong bếp.', 'Mom is cooking lunch in the kitchen.', ['Mom is cooking dinner in the kitchen.', 'Mom is sleeping in the bedroom.', 'Dad is cooking lunch in the garden.']],
    ['Mình đi bộ đến trường mỗi sáng.', 'I walk to school every morning.', ['I swim to school every morning.', 'I fly to school every morning.', 'I walk to school every night.']]
  ]
  for (const [vi, en, wrongs] of translations3) {
    out.push([`Chọn câu tiếng Anh đúng cho: "${vi}"`, en, wrongs, `"${vi}" dịch sang tiếng Anh là "${en}".`])
  }

  // 36 câu chia động từ & kết hợp hoàn cảnh (đảm bảo > 96)
  const extra3: readonly [string, string, [string, string, string], string][] = [
    ['Chọn cặp từ đúng: "___ he your brother?" - "Yes, he ___."', 'Is / is', ['Are / is', 'Is / are', 'Do / does'], 'Chủ ngữ "he" đi với "Is" trong cả câu hỏi và câu trả lời.'],
    ['Chọn cặp từ đúng: "___ they your friends?" - "Yes, they ___."', 'Are / are', ['Is / is', 'Are / is', 'Do / are'], 'Chủ ngữ "they" đi với "Are" và "are".'],
    ['Chọn cặp từ đúng: "___ you like drawing?" - "Yes, I ___."', 'Do / do', ['Are / am', 'Do / am', 'Does / do'], 'Câu hỏi với "you like" dùng trợ động từ "Do".'],
    ['Chọn cặp từ đúng: "___ she have a cat?" - "No, she ___."', "Does / doesn't", ["Do / don't", "Is / isn't", "Does / isn't"], 'Chủ ngữ "she" với động từ thường "have" dùng "Does / doesn\'t".'],
    ['Chọn từ nối đúng: "I like dogs ___ I don\'t like snakes."', 'but', ['and', 'or', 'so'], 'Hai ý tương phản nhau dùng liên từ "but" (nhưng).'],
    ['Chọn từ nối đúng: "I have a pen ___ a ruler."', 'and', ['but', 'because', 'or'], 'Liệt kê thêm đồ vật dùng "and" (và).'],
    ['Chọn giới từ đúng: "We go to school ___ the morning."', 'in', ['on', 'at', 'under'], 'Với các buổi trong ngày (morning/afternoon/evening) dùng "in".'],
    ['Chọn giới từ đúng: "I go to bed ___ 9 o\'clock."', 'at', ['in', 'on', 'under'], 'Trước giờ cụ thể luôn dùng giới từ "at".'],
    ['Chọn giới từ đúng: "I play football ___ Sunday."', 'on', ['in', 'at', 'under'], 'Trước các thứ trong tuần luôn dùng giới từ "on".'],
    ['Chọn giới từ đúng: "My birthday is ___ May."', 'in', ['on', 'at', 'to'], 'Trước các tháng trong năm dùng giới từ "in".'],
    ['Chọn từ đúng: "Let\'s ___ to the playground!"', 'go', ['going', 'goes', 'to go'], 'Sau "Let\'s" là động từ nguyên thể không "to".'],
    ['Chọn từ đúng: "May I ___ out, teacher?"', 'go', ['going', 'goes', 'went'], 'Sau "May I" là động từ nguyên thể: "May I go out?"'],
    ['Chọn từ đúng: "May I ___ in?"', 'come', ['coming', 'comes', 'came'], '"May I come in?" nghĩa là Em xin phép vào lớp ạ.'],
    ['Chọn từ đúng: "How old ___ your sister?"', 'is', ['are', 'am', 'do'], '"your sister" là số ít nên dùng "is".'],
    ['Chọn từ đúng: "How old ___ your parents?"', 'are', ['is', 'am', 'do'], '"your parents" (bố mẹ) là số nhiều nên dùng "are".'],
    ['Chọn từ đúng: "What color ___ your shoes?"', 'are', ['is', 'am', 'has'], '"your shoes" là số nhiều nên dùng "are".'],
    ['Chọn từ đúng: "What color ___ your school bag?"', 'is', ['are', 'am', 'have'], '"your school bag" là số ít nên dùng "is".'],
    ['Chọn từ đúng: "Where ___ your grandparents live?"', 'do', ['does', 'are', 'is'], '"your grandparents" là số nhiều nên dùng trợ động từ "do".'],
    ['Chọn từ đúng: "Where ___ your aunt work?"', 'does', ['do', 'is', 'are'], '"your aunt" là số ít nên dùng trợ động từ "does".'],
    ['Chọn từ đúng: "Look at ___! They are so cute."', 'them', ['they', 'their', 'theirs'], 'Sau giới từ "at" dùng đại từ tân ngữ "them".'],
    ['Chọn từ đúng: "Can you pass ___ the ruler, please?"', 'me', ['I', 'my', 'mine'], 'Sau động từ "pass" dùng đại từ tân ngữ "me".'],
    ['Chọn từ đúng: "This is my brother. ___ is eight years old."', 'He', ['She', 'His', 'Him'], 'Thay thế cho "my brother" ở vị trí chủ ngữ dùng "He".'],
    ['Chọn từ đúng: "This is my aunt. ___ is a nurse."', 'She', ['He', 'Her', 'Hers'], 'Thay thế cho "my aunt" ở vị trí chủ ngữ dùng "She".'],
    ['Chọn từ đúng: "These are my cats. ___ are white."', 'They', ['It', 'Them', 'Their'], 'Thay thế cho danh từ số nhiều "my cats" dùng "They".'],
    ['Chọn từ đúng: "Is that your kite?" - "Yes, it is ___ kite."', 'my', ['I', 'me', 'you'], 'Trước danh từ "kite" dùng tính từ sở hữu "my".'],
    ['Chọn số lớn nhất trong các số sau: sixty, eighty, forty, seventy.', 'eighty', ['sixty', 'forty', 'seventy'], '"eighty" là 80, lớn nhất trong bốn số (60, 80, 40, 70).'],
    ['Chọn số nhỏ nhất trong các số sau: ninety, fifty, thirty, forty.', 'thirty', ['ninety', 'fifty', 'forty'], '"thirty" là 30, nhỏ nhất trong bốn số (90, 50, 30, 40).'],
    ['Số liền sau của "ninety-nine" là số nào?', 'one hundred', ['ninety-eight', 'eighty-nine', 'seventy-nine'], 'Liền sau 99 (ninety-nine) là 100 (one hundred).'],
    ['Số liền trước của "forty" là số nào?', 'thirty-nine', ['forty-one', 'thirty-eight', 'twenty-nine'], 'Liền trước 40 (forty) là 39 (thirty-nine).'],
    ['Kết quả của phép tính: "twenty + fifty = ?"', 'seventy', ['sixty', 'eighty', 'ninety'], '20 + 50 = 70 (seventy).'],
    ['Kết quả của phép tính: "ninety - thirty = ?"', 'sixty', ['fifty', 'seventy', 'forty'], '90 - 30 = 60 (sixty).'],
    ['Kết quả của phép tính: "forty + forty = ?"', 'eighty', ['seventy', 'ninety', 'sixty'], '40 + 40 = 80 (eighty).'],
    ['Kết quả của phép tính: "one hundred - ten = ?"', 'ninety', ['eighty', 'seventy', 'sixty'], '100 - 10 = 90 (ninety).'],
    ['Nếu một tuần có 7 ngày, bốn tuần có bao nhiêu ngày?', 'twenty-eight days', ['twenty-one days', 'thirty days', 'twenty-four days'], '7 x 4 = 28 (twenty-eight days).'],
    ['Một năm có bao nhiêu mùa chính?', 'four seasons', ['two seasons', 'three seasons', 'five seasons'], 'Một năm có 4 mùa (spring, summer, autumn, winter).'],
    ['Một ngày có hai mươi bốn giờ. "Hai mươi bốn" viết là gì?', 'twenty-four', ['twenty-five', 'twenty-three', 'thirty-four'], '24 viết là "twenty-four".'],
    ['Chọn câu đúng: "___ is the weather like in Hanoi?"', 'What', ['How', 'Where', 'When'], 'Hỏi thời tiết dùng "What is the weather like...?"'],
    ['Chọn câu đúng: "My sister ___ her homework every evening."', 'does', ['do', 'is', 'are'], '"My sister" số ít nên động từ "do" chia thành "does".'],
    ['Chọn câu đúng: "Look! The children ___ in the yard."', 'are running', ['is running', 'run', 'runs'], 'Có "Look!" (ngay lúc này) và "the children" (số nhiều) nên dùng "are running".'],
    ['Chọn câu đúng: "How many ___ does your school have?"', 'classrooms', ['classroom', 'a classroom', 'the classroom'], 'Sau "How many" luôn là danh từ đếm được số nhiều.'],
    ['Chọn câu đúng: "My father ___ to work at 7 o\'clock."', 'goes', ['go', 'going', 'is go'], '"My father" là ngôi thứ 3 số ít ở hiện tại đơn nên dùng "goes".'],
    ['Chọn câu đúng: "What time ___ you get up?"', 'do', ['does', 'are', 'is'], 'Hỏi giờ giấc thói quen với "you" dùng trợ động từ "do".'],
    ['Chọn câu đúng: "She ___ like stormy weather."', "doesn't", ["don't", "isn't", "aren't"], 'Phủ định với chủ ngữ "She" ở hiện tại đơn dùng "doesn\'t".'],
    ['Chọn câu đúng: "There ___ some milk in the glass."', 'is', ['are', 'am', 'have'], '"milk" là danh từ không đếm được nên dùng "There is".'],
    ['Chọn câu đúng: "Are there ___ chairs in the dining room?"', 'any', ['some', 'a', 'an'], 'Trong câu hỏi với danh từ số nhiều thường dùng "any".'],
    ['Chọn câu đúng: "Where is your cat? - It is ___ the sofa."', 'behind', ['between', 'into', 'from'], '"behind the sofa" nghĩa là ở đằng sau ghế sô pha.']
  ]
  for (const e of extra3) out.push(e)

  return out
}

export const questions = buildTiengAnhGrade(3, {
  easy: buildEasy(),
  medium: buildMedium(),
  hard: buildHard()
})
