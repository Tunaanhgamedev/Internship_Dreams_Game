import { buildTiengAnhGrade, type TiengAnhTuple } from './helpers'

// Lớp 6 (GDPT 2018 - Global Success): Trạng từ tần suất, Danh từ đếm được & không đếm được (some/any/many/much/a few/a little),
// Câu điều kiện loại 1 (First Conditional), So sánh nhất (Superlatives), Đại từ sở hữu (mine/yours/hers/ours/theirs),
// Liên từ (and/but/so/because/although), Động từ khuyết thiếu (must/mustn't/might), Câu cảm thán (What a/an...!).

const VOCAB_HOUSES_WONDERS: readonly [string, string, string][] = [
  ['nhà sàn', 'stilt house', 'apartment/villa/town house'],
  ['căn hộ chung cư', 'apartment', 'stilt house/country house/tent'],
  ['biệt thự', 'villa', 'stilt house/cottage/hut'],
  ['thác nước', 'waterfall', 'desert/island/valley'],
  ['sa mạc', 'desert', 'forest/waterfall/river'],
  ['hang động', 'cave', 'mountain/island/beach'],
  ['thung lũng', 'valley', 'desert/waterfall/ocean'],
  ['kỳ quan thiên nhiên', 'natural wonder', 'amusement park/shopping mall/bus stop'],
  ['ba lô', 'backpack', 'compass/sleeping bag/suncream'],
  ['la bàn', 'compass', 'backpack/tent/plaster'],
  ['túi ngủ', 'sleeping bag', 'compass/suncream/backpack'],
  ['kem chống nắng', 'suncream', 'plaster/compass/sleeping bag'],
  ['băng gạc cá nhân', 'plaster', 'suncream/compass/tent']
]

const VOCAB_TV_SPORTS: readonly [string, string, string][] = [
  ['phim hoạt hình', 'animated film', 'documentary/news/weather forecast'],
  ['phim hài', 'comedy', 'documentary/news/horror film'],
  ['phim tài liệu', 'documentary', 'comedy/animated film/game show'],
  ['trò chơi truyền hình', 'game show', 'news/documentary/cartoon'],
  ['khán giả xem truyền hình', 'viewer', 'character/reporter/mc'],
  ['kênh truyền hình', 'channel', 'remote control/programme/screen'],
  ['điều khiển từ xa', 'remote control', 'channel/viewer/news'],
  ['môn cầu lông', 'badminton', 'karate/cycling/aerobics'],
  ['môn võ ka-ra-tê', 'karate', 'swimming/table tennis/chess'],
  ['môn bóng bàn', 'table tennis', 'badminton/volleyball/basketball'],
  ['môn thể dục nhịp điệu', 'aerobics', 'karate/football/cycling'],
  ['nhà vô địch', 'champion', 'referee/viewer/stadium']
]

const VOCAB_ENV_ROBOTS: readonly [string, string, string][] = [
  ['tái chế', 'recycle', 'pollute/waste/destroy'],
  ['tái sử dụng', 'reuse', 'throw away/pollute/burn'],
  ['cắt giảm', 'reduce', 'increase/recycle/reuse'],
  ['ô nhiễm không khí', 'air pollution', 'noise pollution/water pollution/soil pollution'],
  ['ô nhiễm tiếng ồn', 'noise pollution', 'air pollution/water pollution/light pollution'],
  ['ô nhiễm nguồn nước', 'water pollution', 'air pollution/noise pollution/land pollution'],
  ['túi có thể tái sử dụng', 'reusable bag', 'plastic bottle/rubbish bin/tin can'],
  ['thùng rác', 'rubbish bin', 'reusable bag/solar energy/water bottle'],
  ['năng lượng mặt trời', 'solar energy', 'fossil fuel/plastic bag/noise pollution'],
  ['máy rửa bát', 'dishwasher', 'washing machine/fridge/electric fan'],
  ['máy giặt', 'washing machine', 'dishwasher/vacuum cleaner/cooker'],
  ['tủ lạnh', 'fridge', 'oven/dishwasher/microwave'],
  ['không dây', 'wireless', 'broken/heavy/plastic'],
  ['rô-bốt dọn dẹp', 'home robot', 'doctor robot/worker robot/space robot'],
  ['rô-bốt không gian', 'space robot', 'home robot/teacher robot/doctor robot']
]

function buildEasy(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Trạng từ tần suất nào mang nghĩa "luôn luôn" (100%)?', 'always', ['usually', 'sometimes', 'never'], '"always" nghĩa là luôn luôn.'],
    ['Trạng từ tần suất nào mang nghĩa "không bao giờ" (0%)?', 'never', ['always', 'often', 'usually'], '"never" nghĩa là không bao giờ.'],
    ['Trạng từ tần suất nào mang nghĩa "thỉnh thoảng"?', 'sometimes', ['always', 'never', 'usually'], '"sometimes" nghĩa là thỉnh thoảng.'],
    ['Trạng từ tần suất nào mang nghĩa "thường xuyên" (mức cao, khoảng 80%)?', 'usually', ['never', 'rarely', 'sometimes'], '"usually" nghĩa là thường xuyên/thường lệ.'],
    ['Danh từ nào dưới đây là danh từ KHÔNG đếm được?', 'water', ['apple', 'chair', 'book'], '"water" (nước) là danh từ không đếm được.'],
    ['Danh từ nào dưới đây là danh từ KHÔNG đếm được?', 'rice', ['egg', 'orange', 'banana'], '"rice" (gạo/cơm) là danh từ không đếm được.'],
    ['Danh từ nào dưới đây là danh từ KHÔNG đếm được?', 'information', ['pencil', 'student', 'notebook'], '"information" (thông tin) là danh từ không đếm được trong tiếng Anh.'],
    ['Danh từ nào dưới đây là danh từ ĐẾM ĐƯỢC?', 'island', ['sugar', 'milk', 'music'], '"island" (hòn đảo) đếm được: an island, two islands.'],
    ['Từ "landmark" có nghĩa là gì?', 'địa danh nổi tiếng', ['phương tiện giao thông', 'món ăn truyền thống', 'lễ hội mùa xuân'], '"landmark" là địa danh, công trình nổi tiếng.'],
    ['Từ "continent" có nghĩa là gì?', 'châu lục', ['quốc gia', 'thành phố', 'đại dương'], '"continent" là châu lục.'],
    ['Từ "capital" trong địa lý có nghĩa là gì?', 'thủ đô', ['tỉnh lẻ', 'bến cảng', 'hòn đảo'], '"capital" là thủ đô.'],
    ['Từ "postcard" có nghĩa là gì?', 'bưu thiếp', ['hộ chiếu', 'vé tàu', 'tờ báo'], '"postcard" là bưu thiếp.'],
    ['Từ "helpful" có nghĩa là gì?', 'hay giúp đỡ, có ích', ['lười biếng', 'ích kỷ', 'ồn ào'], '"helpful" nghĩa là hay giúp đỡ, hữu ích.'],
    ['Từ "confident" có nghĩa là gì?', 'tự tin', ['nhút nhát', 'lo lắng', 'buồn bã'], '"confident" nghĩa là tự tin.'],
    ['Từ "creative" có nghĩa là gì?', 'sáng tạo', ['nhàm chán', 'cẩu thả', 'thụ động'], '"creative" nghĩa là sáng tạo.'],
    ['Từ "hard-working" khi miêu tả học sinh nghĩa là gì?', 'chăm chỉ', ['lười biếng', 'nóng nảy', 'nhút nhát'], '"hard-working" nghĩa là chăm chỉ.'],
    ['Từ "generous" có nghĩa là gì?', 'hào phóng', ['keo kiệt', 'khó tính', 'hung dữ'], '"generous" nghĩa là hào phóng.'],
    ['Từ "curly" khi tả mái tóc nghĩa là gì?', 'xoăn', ['thẳng', 'dài', 'ngắn'], '"curly hair" là tóc xoăn.'],
    ['Từ "straight" khi tả mái tóc nghĩa là gì?', 'thẳng', ['xoăn', 'vàng', 'bạc'], '"straight hair" là tóc thẳng.'],
    ['Từ "chubby" khi tả khuôn mặt/má nghĩa là gì?', 'phúng phính, mũm mĩm', ['hốc hác', 'vuông vức', 'gầy gò'], '"chubby cheeks" là đôi má phúng phính.']
  ]

  // 13 nhà cửa & kỳ quan thiên nhiên (Vi -> En & En -> Vi)
  for (const [vi, en, wrongStr] of VOCAB_HOUSES_WONDERS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ tiếng Anh nào có nghĩa là "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const houseVi = VOCAB_HOUSES_WONDERS.map(x => x[0])
  for (let i = 0; i < VOCAB_HOUSES_WONDERS.length; i++) {
    const [vi, en] = VOCAB_HOUSES_WONDERS[i]
    out.push([
      `Từ "${en}" trong tiếng Việt nghĩa là gì?`,
      vi,
      [houseVi[(i + 1) % 13], houseVi[(i + 2) % 13], houseVi[(i + 3) % 13]],
      `"${en}" nghĩa là ${vi}.`
    ])
  }

  // 12 TV & Thể thao (Vi -> En & En -> Vi)
  for (const [vi, en, wrongStr] of VOCAB_TV_SPORTS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ tiếng Anh nào chỉ "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const tvVi = VOCAB_TV_SPORTS.map(x => x[0])
  for (let i = 0; i < VOCAB_TV_SPORTS.length; i++) {
    const [vi, en] = VOCAB_TV_SPORTS[i]
    out.push([
      `Thuật ngữ "${en}" có nghĩa là gì?`,
      vi,
      [tvVi[(i + 1) % 12], tvVi[(i + 2) % 12], tvVi[(i + 3) % 12]],
      `"${en}" nghĩa là ${vi}.`
    ])
  }

  // 15 Môi trường & Robot (Vi -> En & En -> Vi)
  for (const [vi, en, wrongStr] of VOCAB_ENV_ROBOTS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ/cụm từ tiếng Anh nào nghĩa là "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const envVi = VOCAB_ENV_ROBOTS.map(x => x[0])
  for (let i = 0; i < VOCAB_ENV_ROBOTS.length; i++) {
    const [vi, en] = VOCAB_ENV_ROBOTS[i]
    out.push([
      `Cụm từ "${en}" trong tiếng Việt nghĩa là gì?`,
      vi,
      [envVi[(i + 1) % 15], envVi[(i + 2) % 15], envVi[(i + 3) % 15]],
      `"${en}" nghĩa là ${vi}.`
    ])
  }

  return out
}

function buildMedium(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // Adverbs of frequency & Present Simple vs Continuous
    ['Chọn câu có vị trí trạng từ tần suất ĐÚNG:', 'She usually goes to school by bus.', ['She goes usually to school by bus.', 'Usually she goes to school by bus always.', 'She goes to school by bus usually.'], 'Trạng từ tần suất đứng TRƯỚC động từ thường ("usually goes").'],
    ['Chọn câu có vị trí trạng từ tần suất ĐÚNG:', 'They are never late for class.', ['They never are late for class.', 'They are late never for class.', 'Never they are late for class.'], 'Trạng từ tần suất đứng SAU động từ "to be" ("are never").'],
    ['Chọn dạng động từ đúng: "Listen! Someone ___ at the door."', 'is knocking', ['knocks', 'knocked', 'knock'], 'Có "Listen!" diễn tả hành động đang xảy ra -> Hiện tại tiếp diễn.'],
    ['Chọn dạng động từ đúng: "My mother ___ dinner in the kitchen at the moment."', 'is cooking', ['cooks', 'cooked', 'cook'], '"at the moment" là dấu hiệu Hiện tại tiếp diễn.'],
    ['Chọn dạng động từ đúng: "We ___ to the cinema every Saturday."', 'go', ['are going', 'goes', 'went'], '"every Saturday" là thói quen -> Hiện tại đơn.'],
    ['Chọn dạng động từ đúng: "Be quiet! The baby ___."', 'is sleeping', ['sleeps', 'slept', 'sleep'], '"Be quiet!" báo hiệu hành động đang diễn ra lúc nói.'],
    // Quantifiers: some / any / many / much / a few / a little
    ['Chọn từ đúng: "There isn\'t ___ sugar in the jar."', 'any', ['some', 'many', 'a few'], 'Câu phủ định với danh từ không đếm được dùng "any".'],
    ['Chọn từ đúng: "Would you like ___ tea?"', 'some', ['any', 'many', 'a few'], 'Trong lời mời lịch sự, dùng "some" thay vì "any".'],
    ['Chọn từ đúng: "How ___ apples do you want?"', 'many', ['much', 'a little', 'any'], '"apples" đếm được số nhiều nên dùng "How many".'],
    ['Chọn từ đúng: "How ___ money do you have?"', 'much', ['many', 'a few', 'several'], '"money" không đếm được nên dùng "How much".'],
    ['Chọn từ đúng: "There are ___ books on the shelf, enough for us to read."', 'a few', ['a little', 'much', 'any'], '"books" đếm được số nhiều nên dùng "a few".'],
    ['Chọn từ đúng: "I only need ___ milk for my coffee."', 'a little', ['a few', 'many', 'several'], '"milk" không đếm được nên dùng "a little".'],
    // Superlatives
    ['Điền dạng so sánh nhất: "The Nile is the ___ river in the world."', 'longest', ['longer', 'long', 'most long'], 'So sánh nhất của tính từ ngắn "long" là "the longest".'],
    ['Điền dạng so sánh nhất: "Mount Everest is the ___ mountain on Earth."', 'highest', ['higher', 'high', 'more high'], 'So sánh nhất của "high" là "the highest".'],
    ['Điền dạng so sánh nhất: "This is the ___ interesting film I have ever seen."', 'most', ['more', 'best', 'very'], 'So sánh nhất của tính từ dài dùng "the most + adj".'],
    ['Điền dạng so sánh nhất: "Ha Long Bay is one of the ___ natural wonders in Viet Nam."', 'most famous', ['more famous', 'famousest', 'famous'], 'Tính từ dài "famous" dùng "the most famous".'],
    ['Điền dạng so sánh nhất: "Who is the ___ student in your class?"', 'best', ['goodest', 'better', 'most good'], 'So sánh nhất bất quy tắc của "good" là "best".'],
    ['Điền dạng so sánh nhất: "That was the ___ day of my life!"', 'worst', ['baddest', 'worse', 'most bad'], 'So sánh nhất bất quy tắc của "bad" là "worst".'],
    ['Điền dạng so sánh nhất: "Antarctica is the ___ continent in the world."', 'coldest', ['colder', 'cold', 'more cold'], 'So sánh nhất của "cold" là "the coldest".'],
    ['Điền dạng so sánh nhất: "Vatican City is the ___ country in the world."', 'smallest', ['smaller', 'small', 'most small'], 'So sánh nhất của "small" là "the smallest".'],
    // Possessive pronouns
    ['Chọn đại từ sở hữu đúng: "This pen is ___, not yours."', 'mine', ['my', 'me', 'I'], 'Sau "is" đứng một mình không có danh từ theo sau dùng "mine".'],
    ['Chọn đại từ sở hữu đúng: "Is that bike ___?" - "Yes, it belongs to you."', 'yours', ['your', 'you', 'yourself'], 'Đại từ sở hữu thay cho "your bike" là "yours".'],
    ['Chọn đại từ sở hữu đúng: "Our classroom is on the first floor, and ___ is on the second."', 'theirs', ['their', 'them', 'they'], 'Đại từ sở hữu thay cho "their classroom" là "theirs".'],
    ['Chọn đại từ sở hữu đúng: "We love ___ school very much."', 'our', ['ours', 'us', 'we'], 'Trước danh từ "school" dùng tính từ sở hữu "our".'],
    ['Chọn đại từ sở hữu đúng: "Those shoes are his, and these are ___."', 'hers', ['her', 'she', 'herself'], 'Đại từ sở hữu thay cho "her shoes" là "hers".'],
    ['Chọn đại từ sở hữu đúng: "The house with the red roof is ___."', 'ours', ['our', 'us', 'we'], 'Đại từ sở hữu đứng cuối câu thay cho "our house" là "ours".']
  ]

  // 20 câu điều kiện loại 1 (Type 1)
  const cond1: readonly [string, string, [string, string, string], string][] = [
    ['If we ___ plastic bags, we will help the environment.', 'reduce', ['reduced', 'will reduce', 'reducing'], 'Mệnh đề If ở điều kiện loại 1 dùng Hiện tại đơn: "reduce".'],
    ['If she ___ hard, she will pass the test.', 'studies', ['study', 'studied', 'will study'], 'Chủ ngữ "she" ở Hiện tại đơn chia "studies".'],
    ['If it ___ sunny tomorrow, we will go camping.', 'is', ['will be', 'was', 'are'], 'Mệnh đề If dùng Hiện tại đơn: "is".'],
    ['If you water the plants, they ___ well.', 'will grow', ['grow', 'grew', 'growing'], 'Mệnh đề chính điều kiện loại 1 dùng "will + V": "will grow".'],
    ['If we pollute the water, many fish ___ .', 'will die', ['died', 'dying', 'dies'], 'Mệnh đề chính điều kiện loại 1 dùng "will die".'],
    ['If people cycle more, there ___ less air pollution.', 'will be', ['is', 'was', 'were'], 'Mệnh đề chính dùng "will be".'],
    ['If he ___ early, he won\'t miss the bus.', 'gets up', ['get up', 'got up', 'will get up'], 'Chủ ngữ "he" ở mệnh đề If chia "gets up".'],
    ['If you ___ save electricity, you will pay more money.', "don't", ["didn't", "won't", "aren't"], 'Phủ định Hiện tại đơn với "you" trong mệnh đề If dùng "don\'t".'],
    ['If Lan ___ free time, she will join the English club.', 'has', ['have', 'had', 'will have'], 'Chủ ngữ "Lan" ở Hiện tại đơn chia "has".'],
    ['If we recycle paper, we ___ many trees.', 'will save', ['saved', 'saving', 'saves'], 'Mệnh đề chính dùng "will save".'],
    ['What ___ happen if we cut down all the forests?', 'will', ['did', 'does', 'was'], 'Câu hỏi ở mệnh đề chính điều kiện loại 1 dùng "will".'],
    ['If you eat too much fast food, you ___ weight.', 'will gain', ['gained', 'gaining', 'gains'], 'Mệnh đề chính dùng "will gain".'],
    ['If they ___ noise at night, the neighbours will be angry.', 'make', ['made', 'will make', 'making'], 'Chủ ngữ "they" dùng "make" ở mệnh đề If.'],
    ['If the river is dirty, we ___ swim in it.', "won't", ["don't", "didn't", "aren't"], 'Mệnh đề chính phủ định dùng "won\'t".'],
    ['If you turn off the tap while brushing teeth, you ___ water.', 'will save', ['saved', 'saving', 'saves'], 'Mệnh đề chính dùng "will save".'],
    ['If a robot cleans the house, we ___ more time to relax.', 'will have', ['had', 'having', 'has'], 'Mệnh đề chính dùng "will have".']
  ]
  for (const c of cond1) out.push(c)

  // 20 câu cụm từ cố định & sở hữu cách / giới từ Lớp 6
  const prepAndColloc6: readonly [string, string, [string, string, string], string][] = [
    ['Chọn động từ đi với "karate": "My brother ___ karate twice a week."', 'does', ['plays', 'goes', 'makes'], 'Với võ thuật (karate, judo) dùng động từ "do".'],
    ['Chọn động từ đi với "badminton": "We often ___ badminton in the yard."', 'play', ['do', 'go', 'make'], 'Với môn thể thao có bóng/cầu dùng "play".'],
    ['Chọn động từ đi với "swimming": "They ___ swimming every Sunday."', 'go', ['play', 'do', 'have'], 'Với hoạt động đuôi "-ing" (swimming, cycling) dùng "go".'],
    ['Chọn động từ đi với "aerobics": "My mother ___ aerobics every morning."', 'does', ['plays', 'goes', 'makes'], 'Với "aerobics" dùng động từ "do".'],
    ['Chọn động từ đi với "table tennis": "Nam ___ table tennis very well."', 'plays', ['does', 'goes', 'takes'], 'Với môn bóng bàn dùng "play".'],
    ['Chọn giới từ đúng: "My desk is in front ___ the window."', 'of', ['to', 'at', 'with'], 'Cụm cố định "in front of" (ở phía trước).'],
    ['Chọn giới từ đúng: "There is a big tree ___ the left of the house."', 'to', ['in', 'at', 'for'], '"to the left of" (hoặc "on the left of") nghĩa là bên trái của.'],
    ['Chọn giới từ đúng: "We are proud ___ our school."', 'of', ['in', 'at', 'with'], 'Cụm cố định "be proud of" (tự hào về).'],
    ['Chọn giới từ đúng: "Don\'t throw rubbish ___ the street."', 'in', ['at', 'to', 'by'], '"in the street" nghĩa là trên đường phố.'],
    ['Chọn giới từ đúng: "Remember to turn ___ the lights when leaving the room."', 'off', ['on', 'in', 'up'], '"turn off" nghĩa là tắt (đèn, thiết bị).'],
    ['Chọn từ đúng: "She has ___ hair and big brown eyes."', 'long black', ['black long', 'a long black', 'longs black'], 'Trật tự tính từ: Độ dài (long) đứng trước màu sắc (black), "hair" không đếm được.'],
    ['Chọn từ đúng: "___ is this?" - "It\'s my sister\'s."', 'Whose', ['Who', 'Which', 'Whom'], 'Hỏi vật này thuộc về ai dùng "Whose".'],
    ['Chọn từ đúng: "That is ___ bicycle." (xe đạp của Nam)', "Nam's", ['Nam', 'Nams', 'Nam is'], 'Sở hữu cách với danh từ riêng số ít thêm "\'s": "Nam\'s".'],
    ['Chọn từ đúng: "The ___ classroom is very clean." (phòng học của các học sinh)', "students'", ["student's", 'students', 'student'], 'Danh từ số nhiều tận cùng "s" chỉ thêm dấu nháy đơn: "students\'".'],
    ['Chọn từ đúng: "It is very useful to take a ___ when you go into a forest."', 'compass', ['dishwasher', 'fridge', 'remote control'], 'La bàn (compass) giúp xác định phương hướng trong rừng.'],
    ['Chọn từ đúng: "You should put ___ on your skin at the beach."', 'suncream', ['plaster', 'compass', 'sleeping bag'], 'Kem chống nắng (suncream) bảo vệ da khi đi biển.'],
    ['Chọn từ đúng: "Bring a ___ if you have a small cut on your finger."', 'plaster', ['compass', 'backpack', 'tent'], 'Băng cá nhân (plaster) dùng cho vết đứt nhỏ.'],
    ['Chọn từ đúng: "I\'m looking forward to ___ my grandparents."', 'visiting', ['visit', 'visits', 'visited'], '"look forward to + V-ing".'],
    ['Chọn từ đúng: "Keep ___! The teacher is explaining the lesson."', 'quiet', ['quietly', 'noise', 'noisy'], '"Keep quiet" nghĩa là giữ trật tự.'],
    ['Chọn từ đúng: "Please ___ me a hand with this heavy box."', 'give', ['make', 'do', 'take'], 'Thành ngữ "give someone a hand" nghĩa là giúp đỡ ai đó.']
  ]
  for (const p of prepAndColloc6) out.push(p)

  // 38 câu từ khác loại & điền từ bổ sung (đảm bảo > 96)
  const extraMed6: readonly [string, string, [string, string, string], string][] = [
    ['Chọn từ khác loại: stilt house, apartment, villa, waterfall.', 'waterfall', ['stilt house', 'apartment', 'villa'], '"waterfall" là kỳ quan tự nhiên, ba từ kia là loại nhà ở.'],
    ['Chọn từ khác loại: comedy, documentary, game show, compass.', 'compass', ['comedy', 'documentary', 'game show'], '"compass" là đồ dùng dã ngoại, ba từ kia là chương trình TV.'],
    ['Chọn từ khác loại: badminton, karate, aerobics, viewer.', 'viewer', ['badminton', 'karate', 'aerobics'], '"viewer" là khán giả, ba từ kia là môn thể thao.'],
    ['Chọn từ khác loại: reduce, reuse, recycle, rubbish.', 'rubbish', ['reduce', 'reuse', 'recycle'], '"rubbish" là danh từ (rác), ba từ kia là động từ 3R.'],
    ['Chọn từ khác loại: dishwasher, fridge, washing machine, cave.', 'cave', ['dishwasher', 'fridge', 'washing machine'], '"cave" là hang động, ba từ kia là thiết bị gia dụng.'],
    ['Chọn từ khác loại: always, usually, sometimes, mine.', 'mine', ['always', 'usually', 'sometimes'], '"mine" là đại từ sở hữu, ba từ kia là trạng từ tần suất.'],
    ['Chọn từ khác loại: mine, yours, hers, our.', 'our', ['mine', 'yours', 'hers'], '"our" là tính từ sở hữu (cần danh từ sau), ba từ kia là đại từ sở hữu.'],
    ['Chọn từ khác loại: longest, highest, best, taller.', 'taller', ['longest', 'highest', 'best'], '"taller" là so sánh hơn, ba từ kia là so sánh nhất.'],
    ['Chọn từ đúng: "3Rs stand for Reduce, Reuse and ___."', 'Recycle', ['Remove', 'Repair', 'Remember'], '3Rs là Reduce (Giảm thiểu), Reuse (Tái sử dụng) và Recycle (Tái chế).'],
    ['Chọn từ đúng: "A ___ helps us wash dirty dishes automatically."', 'dishwasher', ['washing machine', 'fridge', 'toaster'], 'Máy rửa bát là "dishwasher".'],
    ['Chọn từ đúng: "A ___ keeps food and drinks cold and fresh."', 'fridge', ['cooker', 'dishwasher', 'lamp'], 'Tủ lạnh là "fridge".'],
    ['Chọn từ đúng: "A ___ helps us wash dirty clothes."', 'washing machine', ['dishwasher', 'fridge', 'compass'], 'Máy giặt là "washing machine".'],
    ['Chọn từ đúng: "We can use a ___ to change TV channels from the sofa."', 'remote control', ['compass', 'plaster', 'backpack'], 'Điều khiển từ xa là "remote control".'],
    ['Chọn từ đúng: "A ___ tells us real facts about animals, history, or science."', 'documentary', ['comedy', 'cartoon', 'game show'], 'Phim tài liệu là "documentary".'],
    ['Chọn từ đúng: "A ___ makes people laugh with funny stories."', 'comedy', ['documentary', 'news', 'weather forecast'], 'Phim hài là "comedy".'],
    ['Chọn từ đúng: "The Sahara is the largest hot ___ in the world."', 'desert', ['waterfall', 'island', 'forest'], 'Sahara là sa mạc ("desert") nóng lớn nhất thế giới.'],
    ['Chọn từ đúng: "Son Doong in Viet Nam is the world\'s largest natural ___."', 'cave', ['desert', 'island', 'river'], 'Sơn Đoòng là hang động ("cave") tự nhiên lớn nhất thế giới.'],
    ['Chọn từ đúng: "Ban Gioc is a famous ___ in Cao Bang Province."', 'waterfall', ['desert', 'ocean', 'valley'], 'Bản Giốc là thác nước ("waterfall") nổi tiếng ở Cao Bằng.'],
    ['Chọn từ đúng: "Phu Quoc is a beautiful ___ in the south of Viet Nam."', 'island', ['desert', 'mountain', 'cave'], 'Phú Quốc là hòn đảo ("island") xinh đẹp.'],
    ['Chọn từ đúng: "Tokyo is the ___ city of Japan."', 'capital', ['village', 'island', 'continent'], 'Tokyo là thủ đô ("capital") của Nhật Bản.'],
    ['Chọn từ đúng: "Asia is the largest ___ in the world."', 'continent', ['country', 'capital', 'island'], 'Châu Á là châu lục ("continent") lớn nhất thế giới.'],
    ['Chọn từ đúng: "In the future, robots ___ be able to do dangerous work for humans."', 'will', ['did', 'were', 'was'], 'Nói về tương lai dùng "will".'],
    ['Chọn từ đúng: "My future house will be ___ the ocean so I can see fish swimming."', 'under', ['between', 'into', 'from'], '"under the ocean" nghĩa là dưới đáy đại dương.'],
    ['Chọn từ đúng: "We should use ___ energy because it is clean and renewable."', 'solar', ['dirty', 'plastic', 'waste'], '"solar energy" là năng lượng mặt trời.'],
    ['Chọn từ đúng: "Planting more trees helps ___ air pollution."', 'reduce', ['increase', 'pollute', 'waste'], 'Trồng cây giúp giảm ("reduce") ô nhiễm không khí.'],
    ['Chọn từ đúng: "Don\'t buy bottled water! Bring your own ___ bottle."', 'reusable', ['broken', 'dirty', 'polluted'], 'Dùng chai tái sử dụng ("reusable bottle") để giảm rác thải nhựa.'],
    ['Chọn từ đúng: "Who is the ___ of the 100-metre race?"', 'winner', ['viewer', 'channel', 'programme'], 'Người chiến thắng cuộc đua là "winner".'],
    ['Chọn từ đúng: "You should wear ___ when you go swimming."', 'goggles', ['boots', 'gloves', 'a scarf'], 'Kính bơi là "goggles".'],
    ['Chọn từ đúng: "You need a ___ to play badminton."', 'racket', ['helmet', 'compass', 'skateboard'], 'Vợt cầu lông là "racket".'],
    ['Chọn từ đúng: "Always wear a ___ when you ride a motorbike."', 'helmet', ['racket', 'goggles', 'compass'], 'Mũ bảo hiểm là "helmet".'],
    ['Chọn từ đúng: "My friend Mai is very ___. She always shares things with others."', 'generous', ['greedy', 'selfish', 'shy'], 'Hay chia sẻ là hào phóng ("generous").'],
    ['Chọn từ đúng: "Minh is very ___. He always gets high marks because he studies hard."', 'hard-working', ['lazy', 'careless', 'noisy'], 'Học chăm chỉ là "hard-working".'],
    ['Chọn từ đúng: "Lan is very ___. She makes new friends easily and loves talking."', 'friendly', ['shy', 'quiet', 'rude'], 'Dễ kết bạn là thân thiện ("friendly").'],
    ['Chọn từ đúng: "Hoa is ___. She often thinks of new ideas for art projects."', 'creative', ['boring', 'lazy', 'shy'], 'Nhiều ý tưởng mới là sáng tạo ("creative").'],
    ['Chọn từ đúng: "If we use bicycles instead of cars, we will ___ less fuel."', 'burn', ['burning', 'burnt', 'burns'], 'Sau "will" dùng động từ nguyên thể "burn".'],
    ['Chọn từ đúng: "My new flat is on the tenth ___ of the building."', 'floor', ['roof', 'garden', 'yard'], '"on the tenth floor" nghĩa là ở tầng mười.'],
    ['Chọn từ đúng: "Students in my school wear a nice blue ___ every day."', 'uniform', ['backpack', 'compass', 'tent'], 'Đồng phục học sinh là "uniform".'],
    ['Chọn từ đúng: "We learn about numbers and shapes in ___ lessons."', 'maths', ['history', 'music', 'geography'], 'Môn học về số và hình khối là Toán ("maths").']
  ]
  for (const e of extraMed6) out.push(e)

  return out
}

function buildHard(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // Conjunctions: and / but / so / because / although
    ['Chọn liên từ đúng: "I wanted to watch the football match, ___ I had to do my homework."', 'but', ['so', 'and', 'because'], 'Hai vế tương phản nhau dùng "but" (nhưng).'],
    ['Chọn liên từ đúng: "It rained heavily, ___ we cancelled the picnic."', 'so', ['but', 'although', 'because'], 'Vế sau là kết quả của vế trước nên dùng "so" (vì vậy).'],
    ['Chọn liên từ đúng: "We stayed at home ___ it was stormy."', 'because', ['so', 'although', 'but'], 'Vế sau chỉ nguyên nhân nên dùng "because" (bởi vì).'],
    ['Chọn liên từ đúng: "___ he is very young, he can play chess very well."', 'Although', ['Because', 'So', 'And'], 'Hai vế nhượng bộ tương phản dùng "Although" (mặc dù).'],
    ['Chọn liên từ đúng: "She likes both cartoons ___ comedies."', 'and', ['but', 'so', 'although'], 'Cặp liên từ "both ... and ..." (cả ... và ...).'],
    ['Chọn liên từ đúng: "Hurry up, ___ you will miss the last bus!"', 'or', ['and', 'so', 'because'], 'Cảnh báo điều ngược lại dùng "or" (nếu không thì).'],
    ['Chọn liên từ đúng: "___ the film was a bit long, everyone enjoyed it."', 'Although', ['So', 'Because', 'Or'], '"Although" diễn tả sự đối lập (mặc dù dài nhưng vẫn thích).'],
    ['Chọn liên từ đúng: "The air is polluted ___ there are too many cars."', 'because', ['so', 'but', 'although'], 'Chỉ nguyên nhân dùng "because".'],
    ['Chọn liên từ đúng: "Turn off the TV ___ go to bed now."', 'and', ['but', 'although', 'because'], 'Nối hai hành động nối tiếp dùng "and".'],
    ['Chọn liên từ đúng: "He forgot his umbrella, ___ he got wet in the rain."', 'so', ['but', 'because', 'although'], 'Chỉ kết quả dùng "so".'],
    // Modals: must / mustn't / might
    ['Chọn từ đúng: "You ___ pick flowers in the school garden."', "mustn't", ['must', 'might', 'should'], '"mustn\'t" diễn tả điều bị cấm (không được phép).'],
    ['Chọn từ đúng: "Students ___ wear uniforms on Mondays at this school."', 'must', ["mustn't", 'might not', 'can\'t'], 'Quy định bắt buộc dùng "must".'],
    ['Chọn từ đúng: "Take a raincoat! It ___ rain later."', 'might', ["mustn't", 'did', 'was'], '"might" diễn tả khả năng có thể xảy ra (có lẽ).'],
    ['Chọn từ đúng: "You ___ feed the animals in this part of the zoo. Look at the sign!"', "mustn't", ['must', 'might', 'will'], 'Biển báo cấm dùng "mustn\'t".'],
    ['Chọn từ đúng: "In the year 2050, cars ___ fly in the sky."', 'might', ['mustn\'t', 'did', 'were'], 'Dự đoán khả năng trong tương lai chưa chắc chắn dùng "might".'],
    // Exclamations
    ['Chọn câu cảm thán ĐÚNG cấu trúc:', 'What a nice day!', ['What nice day!', 'How a nice day!', 'What a day nice!'], 'Câu cảm thán với danh từ đếm được số ít: "What + a/an + adj + N!"'],
    ['Chọn câu cảm thán ĐÚNG cấu trúc:', 'What an exciting match!', ['What a exciting match!', 'What exciting match!', 'How an exciting match!'], '"exciting" bắt đầu bằng nguyên âm nên dùng "What an exciting match!"'],
    ['Chọn câu cảm thán ĐÚNG cấu trúc:', 'What tall buildings!', ['What a tall buildings!', 'What tall building!', 'How tall buildings!'], 'Với danh từ số nhiều không dùng "a/an": "What + adj + N(s)!"'],
    ['Chọn câu cảm thán ĐÚNG cấu trúc:', 'What delicious food!', ['What a delicious food!', 'What an delicious food!', 'How delicious food!'], '"food" không đếm được nên không dùng "a/an": "What delicious food!"'],
    ['Chọn câu cảm thán ĐÚNG cấu trúc:', 'What a clever robot!', ['What clever robot!', 'What an clever robot!', 'How a clever robot!'], '"robot" đếm được số ít dùng "What a clever robot!"']
  ]

  // 20 câu chuyển đổi câu / viết lại câu giữ nguyên nghĩa Lớp 6
  const rewrite6: readonly [string, string, [string, string, string], string][] = [
    ['Chọn câu cùng nghĩa với: "No river in Viet Nam is longer than the Mekong River."', 'The Mekong River is the longest river in Viet Nam.', ['The Mekong River is longer than all rivers in the world.', 'The Mekong River is the shortest river in Viet Nam.', 'Other rivers in Viet Nam are longer than the Mekong.'], 'Không sông nào dài hơn = Sông dài nhất ("the longest").'],
    ['Chọn câu cùng nghĩa với: "That backpack belongs to me."', 'That backpack is mine.', ['That backpack is my.', 'That backpack is yours.', 'That backpack is me.'], '"belongs to me" = "is mine".'],
    ['Chọn câu cùng nghĩa với: "This is her dictionary."', 'This dictionary is hers.', ['This dictionary is her.', 'This dictionary is she.', 'This dictionary is mine.'], '"her dictionary" = "hers".'],
    ['Chọn câu cùng nghĩa với: "It\'s not good to throw rubbish into the river."', "We shouldn't throw rubbish into the river.", ['We must throw rubbish into the river.', 'We might throw rubbish into the river.', 'We should throw rubbish into the river.'], '"It\'s not good to..." tương đương lời khuyên "shouldn\'t".'],
    ['Chọn câu cùng nghĩa với: "Although he was tired, he finished his homework."', 'He was tired, but he finished his homework.', ['He was tired, so he finished his homework.', 'He was tired because he finished his homework.', 'He finished his homework, so he was tired.'], '"Although A, B" đồng nghĩa với "A, but B".'],
    ['Chọn câu cùng nghĩa với: "Because it rained, we stayed inside."', 'It rained, so we stayed inside.', ['It rained, but we stayed inside.', 'Although it rained, we stayed inside.', 'It rained, or we stayed inside.'], '"Because A, B" đồng nghĩa với "A, so B".'],
    ['Chọn câu cùng nghĩa với: "Remember to bring a compass."', "Don't forget to bring a compass.", ["Don't bring a compass.", 'You mustn\'t bring a compass.', 'You don\'t need a compass.'], '"Remember to V" = "Don\'t forget to V".'],
    ['Chọn câu cùng nghĩa với: "Why don\'t we plant more trees?"', "Let's plant more trees.", ["We mustn't plant more trees.", 'We shouldn\'t plant more trees.', 'Did we plant more trees?'], '"Why don\'t we + V?" là lời rủ tương đương "Let\'s + V".'],
    ['Chọn câu cùng nghĩa với: "My house has four rooms."', 'There are four rooms in my house.', ['There is four rooms in my house.', 'Four rooms has my house.', 'My house is four rooms.'], '"S + has + N" tương đương "There are + N + in...".'],
    ['Chọn câu cùng nghĩa với: "How much is this watch?"', 'What is the price of this watch?', ['How many is this watch?', 'Where is this watch?', 'Whose is this watch?'], '"How much is...?" = "What is the price of...?"']
  ]
  for (const rw of rewrite6) out.push(rw)

  // 20 câu kiểm tra lỗi sai ngữ pháp Lớp 6
  const grammar6: readonly [string, string, [string, string, string], string][] = [
    ['Câu nào viết ĐÚNG ngữ pháp?', 'If it rains, we will stay at home.', ['If it will rain, we will stay at home.', 'If it rains, we stay at home tomorrow.', 'If it rained, we will stay at home.'], 'Điều kiện loại 1: mệnh đề If không dùng "will".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'She is always polite to her teachers.', ['She always is polite to her teachers.', 'She is polite always to her teachers.', 'Always she is polite to her teachers.'], 'Trạng từ tần suất "always" đứng sau "is".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'There are only a few students in the yard.', ['There are only a little students in the yard.', 'There is only a few students in the yard.', 'There are only much students in the yard.'], '"students" đếm được số nhiều đi với "are" và "a few".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Although the house is small, it is very cosy.', ['Although the house is small, but it is very cosy.', 'Because the house is small, so it is very cosy.', 'Although the house small, it is very cosy.'], 'Không dùng đồng thời "Although" và "but" trong cùng một câu.'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Because he studied hard, he got a high score.', ['Because he studied hard, so he got a high score.', 'Although he studied hard, so he got a high score.', 'So he studied hard, he got a high score.'], 'Không dùng đồng thời "Because" và "so" trong cùng một câu.'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Fansipan is the highest mountain in Viet Nam.', ['Fansipan is the most high mountain in Viet Nam.', 'Fansipan is higher mountain in Viet Nam.', 'Fansipan is highest mountain in Viet Nam.'], 'So sánh nhất cần có "the": "the highest".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'This is my pencil case, and that is yours.', ['This is mine pencil case, and that is your.', 'This is my pencil case, and that is your.', 'This is mine pencil case, and that is yours.'], 'Trước danh từ dùng "my", đứng một mình dùng "yours".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'We mustn\'t make noise in the library.', ['We mustn\'t to make noise in the library.', 'We mustn\'t making noise in the library.', 'We don\'t must make noise in the library.'], 'Sau "mustn\'t" là động từ nguyên thể không "to".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'How many channels are there on your TV?', ['How much channels are there on your TV?', 'How many channel are there on your TV?', 'How many channels is there on your TV?'], '"How many" đi với danh từ số nhiều "channels" và "are there".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'What a wonderful holiday!', ['What wonderful holiday!', 'How a wonderful holiday!', 'What an wonderful holiday!'], 'Câu cảm thán số ít dùng "What a wonderful holiday!"']
  ]
  for (const g of grammar6) out.push(g)

  // 25 câu đọc hiểu & suy luận Lớp 6
  const reading6: readonly [string, string, [string, string, string], string][] = [
    ['Đọc đoạn ngắn: "If we use reusable bags instead of plastic bags, we will reduce plastic waste." Làm sao để giảm rác thải nhựa?', 'Dùng túi có thể tái sử dụng.', ['Đốt thật nhiều túi ni lông.', 'Vứt rác xuống dòng sông.', 'Mua thêm nhiều chai nhựa.'], '"use reusable bags" giúp giảm rác thải nhựa.'],
    ['Đọc đoạn ngắn: "My dream house will have solar panels on the roof to create electricity." Ngôi nhà mơ ước dùng nguồn năng lượng nào?', 'Năng lượng mặt trời.', ['Năng lượng than đá.', 'Năng lượng gió biển.', 'Năng lượng hạt nhân.'], '"solar panels" là tấm pin năng lượng mặt trời.'],
    ['Đọc đoạn ngắn: "Nam plays table tennis three times a week, and he never misses a practice." Nam tập bóng bàn thế nào?', 'Rất đều đặn, không bỏ buổi nào.', ['Thỉnh thoảng mới đi tập.', 'Không bao giờ chơi bóng bàn.', 'Chỉ chơi một lần mỗi năm.'], '"three times a week" và "never misses" cho thấy sự đều đặn.'],
    ['Đọc đoạn ngắn: "Tom and Jerry is an animated film loved by both children and adults." Tom and Jerry thuộc thể loại gì?', 'Phim hoạt hình.', ['Phim tài liệu.', 'Bản tin thời sự.', 'Trò chơi truyền hình.'], '"animated film" là phim hoạt hình.'],
    ['Đọc đoạn ngắn: "At Ha Long Bay, tourists can take a boat trip to visit many beautiful caves." Du khách đi thăm hang động ở Hạ Long bằng gì?', 'Bằng thuyền/tàu.', ['Bằng tàu điện ngầm.', 'Bằng xe buýt hai tầng.', 'Bằng máy bay trực thăng.'], '"take a boat trip" là đi du ngoạn bằng thuyền.'],
    ['Đọc đoạn ngắn: "Robot M1 can clean floors, wash dishes, and water plants, but it cannot cook." Robot M1 KHÔNG làm được việc gì?', 'Nấu ăn.', ['Lau sàn nhà.', 'Rửa bát đĩa.', 'Tưới cây cối.'], '"it cannot cook" nghĩa là nó không biết nấu ăn.'],
    ['Đọc đoạn ngắn: "Although London is expensive, millions of tourists visit it every year." Câu nào đúng về London?', 'London đắt đỏ nhưng vẫn thu hút rất đông du khách.', ['London rất rẻ nên nhiều người đến.', 'Không ai muốn đến London vì nó đắt.', 'London không có khách du lịch.'], '"Although ... expensive" (tuy đắt) nhưng vẫn có hàng triệu du khách.'],
    ['Đọc đoạn ngắn: "We shouldn\'t leave the fridge door open because it wastes electricity." Tại sao không nên mở cửa tủ lạnh lâu?', 'Vì làm lãng phí điện năng.', ['Vì làm hỏng đồ chơi.', 'Vì gây ô nhiễm tiếng ồn.', 'Vì làm cháy bếp nấu.'], '"wastes electricity" là lãng phí điện.'],
    ['Đọc đoạn ngắn: "The Amazon is the second longest river in the world, after the Nile." Sông nào dài nhất thế giới theo đoạn văn?', 'Sông Nile.', ['Sông Amazon.', 'Sông Mê Kông.', 'Sông Hồng.'], 'Amazon dài thứ hai sau sông Nile, nên sông Nile dài nhất.'],
    ['Đọc đoạn ngắn: "My best friend has a round face, short black hair, and wears glasses." Bạn thân có đặc điểm gì?', 'Đeo kính và tóc đen ngắn.', ['Tóc vàng dài và xoăn.', 'Khuôn mặt vuông vức.', 'Không đeo kính.'], '"short black hair, and wears glasses" là tóc đen ngắn và đeo kính.'],
    ['Nếu một bộ phim tài liệu chiếu lúc 19:30 và kéo dài 45 phút, phim kết thúc lúc mấy giờ?', '20:15', ['20:00', '20:30', '19:45'], '19:30 + 45 phút = 20:15.'],
    ['Nếu lớp 6A thu gom được 45 kg giấy vụn và lớp 6B thu được 55 kg, cả hai lớp thu được bao nhiêu?', '100 kg', ['90 kg', '110 kg', '95 kg'], '45 + 55 = 100 kg.'],
    ['Khi em đi cắm trại ở vùng núi, vật dụng nào giúp giữ ấm khi ngủ trong lều?', 'sleeping bag', ['suncream', 'remote control', 'dishwasher'], 'Túi ngủ ("sleeping bag") giữ ấm khi ngủ trong lều.'],
    ['Khi em muốn tra từ mới tiếng Anh trên điện thoại, vật dụng nào cần kết nối?', 'Wi-Fi / Internet', ['compass', 'plaster', 'sleeping bag'], 'Tra cứu trực tuyến cần Wi-Fi / Internet.'],
    ['Hành động nào sau đây thể hiện "Reuse" (Tái sử dụng)?', 'Dùng lọ thủy tinh cũ để cắm hoa hoặc đựng bút.', ['Vứt bỏ chai nhựa ngay sau khi uống.', 'Bật tất cả đèn khi ra khỏi phòng.', 'Mua thêm thật nhiều túi ni lông mới.'], '"Reuse" là dùng lại đồ vật cũ cho mục đích khác hoặc nhiều lần.'],
    ['Hành động nào sau đây thể hiện "Reduce" (Cắt giảm)?', 'Tắt đèn, tắt quạt khi không sử dụng để giảm điện năng.', ['Vứt rác bừa bãi ra sân trường.', 'Xả nước liên tục khi đánh răng.', 'In hai mặt nhiều hơn cần thiết rồi bỏ đi.'], '"Reduce" là giảm tiêu thụ tài nguyên và rác thải.'],
    ['Hành động nào sau đây thể hiện "Recycle" (Tái chế)?', 'Phân loại vỏ lon và giấy báo cũ đưa đến điểm tái chế.', ['Đốt rác nhựa trong vườn nhà.', 'Đổ dầu thừa xuống cống thoát nước.', 'Vứt pin hỏng vào thùng rác hữu cơ.'], '"Recycle" là thu gom, xử lý vật liệu cũ thành sản phẩm mới.'],
    ['Chọn từ đúng: "My future house will have a ___ so we can land a helicopter."', 'helipad', ['basement', 'garage', 'balcony'], 'Bãi đỗ trực thăng trên mái nhà là "helipad".'],
    ['Chọn từ đúng: "The programme is very ___, so I change to another channel."', 'boring', ['exciting', 'funny', 'interesting'], 'Chương trình nhàm chán ("boring") nên mới chuyển kênh.'],
    ['Chọn từ đúng: "Be careful! The floor is wet, so you ___ slip."', 'might', ['mustn\'t', 'did', 'were'], 'Sàn ướt có khả năng bị trượt ngã ("might slip").']
  ]
  for (const r of reading6) out.push(r)

  // 25 câu sắp xếp & trắc nghiệm nâng cao Lớp 6 (đảm bảo > 96)
  const extraHard6: readonly [string, string, [string, string, string], string][] = [
    ['Sắp xếp thành câu đúng: "if / will / What / happen / pollute / we / air / the / ?"', 'What will happen if we pollute the air?', ['What happen will if we pollute the air?', 'If we pollute the air what will happen?', 'Will what happen if we pollute the air?'], 'Câu hỏi điều kiện loại 1: "What will happen if + S + V?"'],
    ['Sắp xếp thành câu đúng: "always / is / My / helpful / friend / very / ."', 'My friend is always very helpful.', ['My friend always is very helpful.', 'Is my friend always very helpful.', 'Always my friend is very helpful.'], 'Trạng từ "always" đứng sau "is".'],
    ['Sắp xếp thành câu đúng: "longest / is / river / the / Which / ?"', 'Which is the longest river?', ['Which the longest river is?', 'Is which the longest river?', 'Which is longest the river?'], 'Câu hỏi lựa chọn so sánh nhất: "Which is the longest river?"'],
    ['Sắp xếp thành câu đúng: "reuse / We / bottles / glass / should / ."', 'We should reuse glass bottles.', ['We reuse should glass bottles.', 'Should we reuse glass bottles.', 'Glass bottles we should reuse.'], 'Trật tự chuẩn: "We should reuse glass bottles."'],
    ['Sắp xếp thành câu đúng: "might / Robots / do / housework / all / the / ."', 'Robots might do all the housework.', ['Robots do might all the housework.', 'Might robots do all the housework.', 'All the housework robots might do.'], 'Trật tự chuẩn với "might": "Robots might do all the housework."'],
    ['Chọn đáp án đúng: "___ do you watch TV?" - "About one hour a day."', 'How long', ['How often', 'How many', 'How far'], 'Trả lời khoảng thời gian "one hour a day" dùng "How long".'],
    ['Chọn đáp án đúng: "___ is your favorite TV programme?" - "It\'s The Voice Kids."', 'What', ['Who', 'Where', 'When'], 'Hỏi tên chương trình yêu thích dùng "What".'],
    ['Chọn đáp án đúng: "___ is the MC of that game show?" - "It\'s Mr. Minh."', 'Who', ['What', 'Where', 'Which'], 'Hỏi người dẫn chương trình dùng "Who".'],
    ['Chọn đáp án đúng: "___ is the most famous landmark in Paris?" - "The Eiffel Tower."', 'What', ['Who', 'When', 'How'], 'Hỏi địa danh nổi tiếng là gì dùng "What".'],
    ['Chọn đáp án đúng: "Could you tell me the way to the museum?" - "___"', 'Go straight and take the first turning on the left.', ['Yes, I am a museum.', 'It\'s 50,000 dong.', 'I\'m fine, thank you.'], 'Đáp lại câu hỏi đường bằng chỉ dẫn đường đi.'],
    ['Chọn đáp án đúng: "How about going for a bike ride this Sunday?" - "___"', "That's a great idea!", ["No, I don't have a bike.", "I went yesterday.", "It's 7 o'clock."], 'Đồng ý với lời đề nghị "How about + V-ing?" dùng "That\'s a great idea!"'],
    ['Chọn đáp án đúng: "What does your new classmate look like?" - "___"', 'He is tall with short curly hair.', ['He is very kind and friendly.', 'He likes playing football.', 'He lives near my house.'], '"look like" hỏi ngoại hình, không hỏi tính cách.'],
    ['Chọn đáp án đúng: "What is your new classmate like?" - "___"', 'She is very kind and helpful.', ['She has long black hair.', 'She is 150 cm tall.', 'She wears a red dress.'], '"be like" hỏi tính cách ("kind and helpful").'],
    ['Chọn từ có trọng âm/phát âm khác (âm /əʊ/ vs /aʊ/):', 'now', ['go', 'snow', 'show'], '"now" đọc /aʊ/, ba từ kia đọc /əʊ/.'],
    ['Chọn từ có âm "th" phát âm KHÁC với các từ còn lại: theatre, thing, earth, they.', 'they', ['theatre', 'thing', 'earth'], '"they" đọc âm hữu thanh /ð/, ba từ kia đọc /θ/.'],
    ['Chọn từ có âm "th" phát âm KHÁC với các từ còn lại: brother, mother, father, birthday.', 'birthday', ['brother', 'mother', 'father'], '"birthday" đọc /θ/, ba từ kia đọc /ð/.'],
    ['Chọn từ đúng: "In the past, robots ___ only do simple tasks."', 'could', ['can', 'will', 'might'], '"In the past" dùng quá khứ của "can" là "could".'],
    ['Chọn từ đúng: "Now, modern robots ___ understand human voices."', 'can', ['could', 'did', 'were'], '"Now" ở hiện tại dùng "can".'],
    ['Chọn từ đúng: "There is ___ water in the bottle, so we don\'t need to buy more."', 'plenty of', ['a few', 'many', 'several'], '"water" không đếm được, không đi với "a few / many / several".'],
    ['Chọn từ đúng: "How ___ cheese do we need for the pizza?"', 'much', ['many', 'few', 'number'], '"cheese" là danh từ không đếm được nên dùng "How much".'],
    ['Chọn từ đúng: "We saw ___ interesting animals at the safari park."', 'a lot of', ['much', 'a little', 'an'], '"animals" số nhiều đếm được nên dùng "a lot of".'],
    ['Chọn từ đúng: "She didn\'t buy ___ souvenirs because they were too expensive."', 'any', ['some', 'a little', 'much'], 'Câu phủ định dùng "any".'],
    ['Chọn từ đúng: "If everyone ___ public transport, traffic jams will decrease."', 'uses', ['use', 'used', 'will use'], '"everyone" là đại từ bất định số ít, chia "uses".'],
    ['Chọn từ đúng: "Nobody ___ in the classroom now."', 'is', ['are', 'were', 'am'], '"Nobody" luôn đi với động từ số ít ("is").'],
    ['Chọn từ đúng: "Everything ___ ready for the camping trip tomorrow."', 'is', ['are', 'were', 'am'], '"Everything" luôn đi với động từ số ít ("is").'],
    ['Chọn từ đúng: "If we ___ more energy, our planet will be greener."', 'save', ['saved', 'will save', 'saving'], 'Điều kiện loại 1 mệnh đề If dùng hiện tại đơn "save".'],
    ['Chọn từ đúng: "If you don\'t wear suncream, you ___ sunburn."', 'will get', ['got', 'getting', 'gets'], 'Điều kiện loại 1 mệnh đề chính dùng "will + V": "will get".'],
    ['Chọn từ đúng: "My bike is red, and ___ is blue." (của anh ấy)', 'his', ['him', 'he', 'himself'], 'Đại từ sở hữu thay cho "his bike" là "his".'],
    ['Chọn từ đúng: "Their garden is larger than ___." (của chúng tôi)', 'ours', ['our', 'us', 'we'], 'Đại từ sở hữu đứng sau "than" thay cho "our garden" là "ours".'],
    ['Chọn từ đúng: "He speaks English well, ___ he can\'t write it fast."', 'but', ['so', 'and', 'because'], 'Hai vế tương phản dùng "but".'],
    ['Chọn từ đúng: "We left early ___ we didn\'t want to miss the train."', 'because', ['so', 'but', 'although'], 'Vế sau chỉ lý do dùng "because".'],
    ['Chọn từ đúng: "It was very cold; ___, we went out for a walk."', 'however', ['so', 'because', 'and'], 'Trạng từ liên kết chỉ sự tương phản dùng "however".'],
    ['Chọn từ đúng: "You ___ wear a seatbelt in a car. It\'s the law."', 'must', ["mustn't", 'might not', 'can\'t'], 'Quy định pháp luật bắt buộc dùng "must".'],
    ['Chọn từ đúng: "You ___ touch the wires with wet hands."', "mustn't", ['must', 'should', 'might'], 'Hành vi nguy hiểm bị cấm dùng "mustn\'t".'],
    ['Chọn từ đúng: "I\'m not sure, but Sarah ___ come to the party."', 'might', ['mustn\'t', 'did', 'were'], 'Không chắc chắn dùng "might" (có thể).'],
    ['Chọn từ đúng: "What is the ___ animal on land?" - "The cheetah."', 'fastest', ['faster', 'fast', 'most fast'], 'So sánh nhất của "fast" là "the fastest".'],
    ['Chọn từ đúng: "What is the ___ ocean in the world?" - "The Pacific Ocean."', 'largest', ['larger', 'large', 'most large'], 'So sánh nhất của "large" là "the largest".'],
    ['Chọn từ đúng: "This quiz is the ___ difficult one in the book."', 'most', ['more', 'much', 'best'], 'So sánh nhất của tính từ dài dùng "the most + adj".'],
    ['Chọn từ đúng: "___ do you usually do in your free time?"', 'What', ['Who', 'Where', 'When'], 'Hỏi làm gì trong thời gian rảnh dùng "What".'],
    ['Chọn từ đúng: "___ sport do you prefer, badminton or table tennis?"', 'Which', ['What', 'Who', 'Where'], 'Hỏi lựa chọn giữa hai môn xác định dùng "Which".'],
    ['Chọn từ đúng: "Don\'t forget to ___ off the tap after washing your hands."', 'turn', ['take', 'put', 'get'], '"turn off the tap" nghĩa là khóa vòi nước.'],
    ['Chọn từ đúng: "We should ___ old clothes to charity instead of throwing them away."', 'donate', ['pollute', 'destroy', 'waste'], '"donate" nghĩa là quyên góp/tặng.'],
    ['Chọn từ đúng: "The opposite of \'polluted\' is ___."', 'clean', ['dirty', 'noisy', 'crowded'], 'Trái nghĩa với ô nhiễm ("polluted") là sạch ("clean").'],
    ['Chọn từ đúng: "The opposite of \'safe\' is ___."', 'dangerous', ['quiet', 'modern', 'clever'], 'Trái nghĩa với an toàn ("safe") là nguy hiểm ("dangerous").'],
    ['Chọn từ đúng: "The opposite of \'convenient\' is ___."', 'inconvenient', ['comfortable', 'useful', 'modern'], 'Trái nghĩa với thuận tiện ("convenient") là bất tiện ("inconvenient").'],
    ['Chọn từ đúng: "In the future, smart TVs ___ connect us to the whole world."', 'will', ['did', 'were', 'was'], 'Nói về tương lai dùng "will".'],
    ['Chọn từ đúng: "There are ___ clouds in the sky, so it looks sunny."', 'few', ['little', 'much', 'any'], '"clouds" đếm được số nhiều, nghĩa rất ít dùng "few".'],
    ['Chọn từ đúng: "We have ___ time left, so please hurry up!"', 'little', ['few', 'many', 'several'], '"time" không đếm được, nghĩa rất ít dùng "little".'],
    ['Chọn từ đúng: "Are there ___ interesting game shows on tonight?"', 'any', ['some', 'much', 'a little'], 'Câu hỏi với danh từ số nhiều dùng "any".'],
    ['Chọn từ đúng: "She ___ watches documentaries because she finds them boring."', 'never', ['always', 'usually', 'often'], 'Vì thấy nhàm chán nên không bao giờ xem ("never").'],
    ['Chọn từ đúng: "My father is a very careful driver. He ___ drives too fast."', 'never', ['always', 'usually', 'often'], 'Lái xe cẩn thận thì không bao giờ lái quá nhanh ("never").']
  ]
  for (const eh of extraHard6) out.push(eh)

  return out
}

export const questions = buildTiengAnhGrade(6, {
  easy: buildEasy(),
  medium: buildMedium(),
  hard: buildHard()
})
