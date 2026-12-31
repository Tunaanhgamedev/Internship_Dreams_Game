import { buildTiengAnhGrade, type TiengAnhTuple } from './helpers'

// Lớp 9 (GDPT 2018 - Global Success): Từ để hỏi + to-V, Cụm động từ (phrasal verbs),
// Câu ước (Wish clauses), Mệnh đề quan hệ (who/whom/which/whose/where/when),
// So sánh kép (The more..., the more...), Suggest + V-ing / that + S + V, Câu điều kiện loại 2,
// Biến đổi câu (so...that / such...that / too...to / enough...to), Đọc hiểu thi vào lớp 10.

const PHRASAL_VERBS_9: readonly [string, string, string][] = [
  ['turn down', 'từ chối / vặn nhỏ', 'bật lên/chăm sóc/tra cứu'],
  ['turn up', 'xuất hiện / vặn to', 'tắt đi/từ chối/trì hoãn'],
  ['put off', 'trì hoãn', 'mặc vào/cất giữ/dọn dẹp'],
  ['pass down', 'truyền lại (thế hệ sau)', 'tìm hiểu/từ bỏ/chăm sóc'],
  ['look forward to', 'mong chờ', 'tìm kiếm/chăm sóc/khinh thường'],
  ['get on with', 'hòa hợp với', 'chia tay/trì hoãn/hết sạch'],
  ['run out of', 'cạn kiệt, hết sạch', 'bắt đầu/giải quyết/chăm sóc'],
  ['set up', 'thành lập, thiết lập', 'tắt đi/trì hoãn/đóng cửa'],
  ['take over', 'tiếp quản', 'từ bỏ/cất cánh/giảm bớt'],
  ['find out', 'tìm ra, phát hiện', 'cất đi/tắt máy/lùi lại'],
  ['go on', 'tiếp tục', 'dừng lại/hủy bỏ/từ chối'],
  ['give up', 'từ bỏ', 'tiếp tục/thành lập/hòa hợp'],
  ['cut down on', 'cắt giảm', 'tăng thêm/tiếp quản/chăm sóc'],
  ['carry out', 'tiến hành, thực hiện', 'từ bỏ/trì hoãn/sụp đổ'],
  ['look up', 'tra cứu (từ điển)', 'tìm kiếm đồ mất/chăm sóc/ngước nhìn'],
  ['look after', 'chăm sóc', 'tra cứu/mong chờ/từ bỏ']
]

const VOCAB_COMMUNITY_CITY: readonly [string, string, string][] = [
  ['thợ thủ công', 'artisan', 'architect/journalist/pilot'],
  ['làng nghề thủ công', 'craft village', 'skyscraper/shopping mall/bus station'],
  ['đặc sản địa phương', 'specialty', 'pollution/traffic jam/souvenir'],
  ['nón lá', 'conical hat', 'pottery/lacquerware/silk'],
  ['đồ sơn mài', 'lacquerware', 'conical hat/lantern/embroidery'],
  ['tòa nhà chọc trời', 'skyscraper', 'craft village/cottage/stilt house'],
  ['phương tiện giao thông công cộng', 'public transport', 'private car/traffic jam/rush hour'],
  ['giờ cao điểm', 'rush hour', 'leisure time/harvest time/free time'],
  ['đáng sống', 'liveable', 'polluted/unbearable/dangerous'],
  ['khu ổ chuột', 'slum', 'resort/downtown/suburb'],
  ['vùng ngoại ô', 'suburb', 'downtown/skyscraper/slum'],
  ['trung tâm thành phố', 'downtown', 'suburb/countryside/village']
]

const VOCAB_TOURISM_TECH_JOBS: readonly [string, string, string][] = [
  ['kỳ nghỉ trọn gói', 'package holiday', 'backpacking/camping/picnic'],
  ['du lịch sinh thái', 'ecotourism', 'traffic jam/overpopulation/global warming'],
  ['hành trình', 'itinerary', 'souvenir/passport/luggage'],
  ['hộ chiếu', 'passport', 'itinerary/receipt/coupon'],
  ['cảnh quan thiên nhiên', 'scenery', 'congestion/pollution/noise'],
  ['nói trôi chảy hai thứ tiếng', 'bilingual', 'monolingual/illiterate/silent'],
  ['tiếng mẹ đẻ', 'first language', 'foreign language/dialect/slang'],
  ['người bản xứ', 'native speaker', 'tourist/translator/immigrant'],
  ['đa dạng sinh học', 'biodiversity', 'deforestation/drought/pollution'],
  ['hệ sinh thái', 'ecosystem', 'habitat loss/plastic waste/smog'],
  ['con đường sự nghiệp', 'career path', 'traffic jam/natural disaster/package tour'],
  ['tư vấn viên nghề nghiệp', 'career counsellor', 'tour guide/artisan/pilot']
]

function buildEasy(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Chọn từ để hỏi thích hợp: "I don\'t know ___ to go for my summer holiday."', 'where', ['who', 'whose', 'which'], '"where to go" nghĩa là đi đâu.'],
    ['Chọn từ để hỏi thích hợp: "She asked me ___ to use the new dishwasher."', 'how', ['who', 'whose', 'what'], '"how to use" nghĩa là cách sử dụng.'],
    ['Chọn từ để hỏi thích hợp: "We haven\'t decided ___ to buy for Mom\'s birthday."', 'what', ['where', 'when', 'how'], '"what to buy" nghĩa là mua cái gì.'],
    ['Chọn từ để hỏi thích hợp: "Do you know ___ to start the meeting?"', 'when', ['what', 'who', 'which'], '"when to start" nghĩa là khi nào bắt đầu.'],
    ['Chọn từ để hỏi thích hợp: "He wondered ___ to ask for advice."', 'who', ['where', 'when', 'how'], '"who to ask" nghĩa là hỏi ai.'],
    ['Đại từ quan hệ nào dùng để thay thế cho NGƯỜI làm chủ ngữ?', 'who', ['which', 'where', 'whose'], '"who" thay thế cho người.'],
    ['Đại từ quan hệ nào dùng để thay thế cho VẬT/SỰ VIỆC?', 'which', ['who', 'whom', 'whose'], '"which" thay thế cho vật hoặc sự việc.'],
    ['Đại từ quan hệ nào chỉ sự SỞ HỮU?', 'whose', ['who', 'which', 'where'], '"whose + N" thể hiện quan hệ sở hữu.'],
    ['Trạng từ quan hệ nào thay thế cho NƠI CHỐN?', 'where', ['when', 'who', 'whose'], '"where" thay thế cho nơi chốn.'],
    ['Trạng từ quan hệ nào thay thế cho THỜI GIAN?', 'when', ['where', 'which', 'who'], '"when" thay thế cho thời gian.'],
    ['Từ "well-balanced" trong "a well-balanced life" nghĩa là gì?', 'cân bằng, hài hòa', ['căng thẳng', 'nguy hiểm', 'lộn xộn'], '"well-balanced" nghĩa là cân bằng.'],
    ['Từ "stressed out" có nghĩa là gì?', 'căng thẳng, kiệt sức', ['thư giãn', 'hào hứng', 'tự tin'], '"stressed out" nghĩa là rất căng thẳng.'],
    ['Từ "priority" có nghĩa là gì?', 'sự ưu tiên', ['sự trì hoãn', 'kỷ niệm', 'áp lực'], '"priority" là việc ưu tiên.'],
    ['Từ "accomplish" có nghĩa là gì?', 'hoàn thành, đạt được', ['từ bỏ', 'trì hoãn', 'phá hủy'], '"accomplish" nghĩa là đạt được, hoàn thành.'],
    ['Từ "distraction" có nghĩa là gì?', 'sự xao nhãng', ['sự tập trung', 'mục tiêu', 'động lực'], '"distraction" là thứ gây xao nhãng.'],
    ['Từ "heritage" có nghĩa là gì?', 'di sản', ['hiện tại', 'dự án', 'phương tiện'], '"heritage" là di sản.'],
    ['Từ "magnificent" có nghĩa là gì?', 'tráng lệ, nguy nga', ['tồi tàn', 'nhỏ bé', 'nhàm chán'], '"magnificent" nghĩa là hùng vĩ, tráng lệ.'],
    ['Từ "memorable" có nghĩa là gì?', 'đáng nhớ', ['dễ quên', 'tẻ nhạt', 'tồi tệ'], '"memorable" là khó quên, đáng nhớ.'],
    ['Từ "affordable" khi nói về giá cả nghĩa là gì?', 'giá cả phải chăng', ['quá đắt', 'miễn phí', 'kém chất lượng'], '"affordable" nghĩa là hợp túi tiền.'],
    ['Từ "versatile" khi nói về thiết bị điện tử nghĩa là gì?', 'đa năng', ['dễ vỡ', 'lỗi thời', 'nặng nề'], '"versatile" nghĩa là đa năng, linh hoạt.']
  ]

  for (const [phrasal, vi, wrongStr] of PHRASAL_VERBS_9) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Cụm động từ "${phrasal}" có nghĩa là gì?`, vi, wrongs, `"${phrasal}" nghĩa là ${vi}.`])
  }
  const pvEn = PHRASAL_VERBS_9.map(x => x[0])
  for (let i = 0; i < PHRASAL_VERBS_9.length; i++) {
    const [phrasal, vi] = PHRASAL_VERBS_9[i]
    out.push([`Cụm động từ tiếng Anh nào nghĩa là "${vi}"?`, phrasal, [pvEn[(i + 1) % 16], pvEn[(i + 2) % 16], pvEn[(i + 3) % 16]], `"${phrasal}" nghĩa là ${vi}.`])
  }

  for (const [vi, en, wrongStr] of VOCAB_COMMUNITY_CITY) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ/cụm từ tiếng Anh nào chỉ "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const ccVi = VOCAB_COMMUNITY_CITY.map(x => x[0])
  for (let i = 0; i < VOCAB_COMMUNITY_CITY.length; i++) {
    const [vi, en] = VOCAB_COMMUNITY_CITY[i]
    out.push([`Từ/cụm từ "${en}" có nghĩa là gì?`, vi, [ccVi[(i + 1) % 12], ccVi[(i + 2) % 12], ccVi[(i + 3) % 12]], `"${en}" nghĩa là ${vi}.`])
  }

  for (const [vi, en, wrongStr] of VOCAB_TOURISM_TECH_JOBS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Thuật ngữ tiếng Anh nào nghĩa là "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const ttVi = VOCAB_TOURISM_TECH_JOBS.map(x => x[0])
  for (let i = 0; i < VOCAB_TOURISM_TECH_JOBS.length; i++) {
    const [vi, en] = VOCAB_TOURISM_TECH_JOBS[i]
    out.push([`Thuật ngữ "${en}" trong tiếng Việt nghĩa là gì?`, vi, [ttVi[(i + 1) % 12], ttVi[(i + 2) % 12], ttVi[(i + 3) % 12]], `"${en}" nghĩa là ${vi}.`])
  }

  return out
}

function buildMedium(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // Wish clauses (present)
    ['Hoàn thành câu ước ở hiện tại: "I wish I ___ taller."', 'were', ['am', 'will be', 'have been'], 'Câu ước trái với hiện tại dùng "were" cho mọi ngôi trong ngữ pháp chuẩn.'],
    ['Hoàn thành câu ước ở hiện tại: "She wishes she ___ more free time."', 'had', ['has', 'will have', 'having'], 'Câu ước ở hiện tại lùi động từ về Quá khứ đơn: "had".'],
    ['Hoàn thành câu ước ở hiện tại: "Nam wishes he ___ speak Japanese fluently."', 'could', ['can', 'will', 'may'], 'Câu ước ở hiện tại đổi "can" thành "could".'],
    ['Hoàn thành câu ước ở hiện tại: "We wish it ___ rain so heavily today."', "didn't", ["doesn't", "won't", "isn't"], 'Phủ định câu ước hiện tại với động từ thường dùng "didn\'t".'],
    ['Hoàn thành câu ước ở hiện tại: "I wish my parents ___ live so far away."', "didn't", ["don't", "won't", "aren't"], 'Phủ định câu ước hiện tại: "didn\'t live".'],
    ['Hoàn thành câu ước ở hiện tại: "Lan wishes she ___ to Ha Long Bay this weekend."', 'could go', ['can go', 'goes', 'will go'], 'Câu ước trái với thực tại hiện tại/gần: "could go".'],
    ['Hoàn thành câu ước ở hiện tại: "They wish they ___ a bigger playground at school."', 'had', ['have', 'will have', 'are having'], 'Lùi thì "have" -> "had".'],
    ['Hoàn thành câu ước ở hiện tại: "I wish there ___ no traffic jams in this city."', 'were', ['are', 'is', 'will be'], 'Dùng "were" trong câu ước ở hiện tại.'],
    // Relative clauses
    ['Điền đại từ quan hệ: "The woman ___ lives next door is a famous doctor."', 'who', ['which', 'whose', 'where'], 'Thay thế cho người "The woman" làm chủ ngữ dùng "who".'],
    ['Điền đại từ quan hệ: "The book ___ I borrowed from the library is very interesting."', 'which', ['who', 'whom', 'whose'], 'Thay thế cho vật "The book" dùng "which".'],
    ['Điền đại từ quan hệ: "The boy ___ bike was stolen is very upset."', 'whose', ['who', 'which', 'where'], 'Thể hiện sở hữu "xe đạp của cậu bé" dùng "whose".'],
    ['Điền trạng từ quan hệ: "This is the village ___ I was born."', 'where', ['which', 'who', 'when'], 'Chỉ nơi chốn "trong ngôi làng đó" dùng "where".'],
    ['Điền trạng từ quan hệ: "I remember the day ___ we first met."', 'when', ['where', 'who', 'which'], 'Chỉ thời gian "vào ngày đó" dùng "when".'],
    ['Điền đại từ quan hệ: "Mr. Brown, ___ is from England, teaches us English."', 'who', ['that', 'which', 'whose'], 'Mệnh đề quan hệ không xác định (có dấu phẩy) không dùng "that", chỉ người dùng "who".'],
    ['Điền đại từ quan hệ: "The tour guide ___ we met yesterday was very friendly."', 'whom', ['which', 'whose', 'where'], 'Thay thế cho người làm tân ngữ dùng "whom" (hoặc "who").'],
    ['Điền đại từ quan hệ: "Ha Long Bay, ___ is in Quang Ninh, attracts millions of tourists."', 'which', ['that', 'who', 'where'], 'Mệnh đề quan hệ không xác định (có dấu phẩy) chỉ địa danh làm chủ ngữ dùng "which".'],
    ['Điền đại từ quan hệ: "The dictionary ___ cover is red belongs to Mai."', 'whose', ['which', 'who', 'whom'], 'Bìa của cuốn từ điển -> quan hệ sở hữu dùng "whose".'],
    ['Điền đại từ quan hệ: "That\'s the reason ___ she left the party early."', 'why', ['when', 'where', 'which'], 'Chỉ lý do sau "the reason" dùng "why".'],
    // Second Conditional
    ['Câu điều kiện loại 2: "If I ___ rich, I would travel around the world."', 'were', ['am', 'will be', 'have been'], 'Điều kiện loại 2 dùng "were" trong mệnh đề If.'],
    ['Câu điều kiện loại 2: "If she studied harder, she ___ higher marks."', 'would get', ['will get', 'gets', 'got'], 'Mệnh đề chính điều kiện loại 2: "would + V-inf".'],
    ['Câu điều kiện loại 2: "If I ___ his number, I would call him right now."', 'knew', ['know', 'will know', 'have known'], 'Mệnh đề If loại 2 dùng Quá khứ đơn ("knew").'],
    ['Câu điều kiện loại 2: "What would you do if you ___ a spaceship?"', 'saw', ['see', 'will see', 'have seen'], 'Mệnh đề If loại 2 dùng Quá khứ đơn ("saw").'],
    ['Câu điều kiện loại 2: "If we lived nearer, we ___ visit you more often."', 'could', ['can', 'will', 'shall'], 'Mệnh đề chính điều kiện loại 2 dùng "would/could + V".'],
    ['Câu điều kiện loại 2: "If he didn\'t waste time, he ___ his project early."', 'would finish', ['will finish', 'finished', 'finishes'], 'Mệnh đề chính loại 2: "would finish".'],
    // Double comparatives & Suggest
    ['So sánh kép: "The ___ you study, the smarter you become."', 'harder', ['hardest', 'hard', 'more hard'], 'Cấu trúc "The + comparative..., the + comparative...".'],
    ['So sánh kép: "The ___ the city is, the more stressful life becomes."', 'bigger', ['biggest', 'big', 'more big'], 'So sánh kép với tính từ ngắn "big" -> "bigger".'],
    ['So sánh kép: "The more we recycle, the ___ our planet will be."', 'cleaner', ['cleanest', 'clean', 'more clean'], 'So sánh kép: "the cleaner".'],
    ['So sánh kép: "The ___ you leave, the sooner you will arrive."', 'earlier', ['earliest', 'early', 'more early'], 'So sánh kép: "The earlier".'],
    ['So sánh kép: "The ___ crowded the street is, the slower the traffic moves."', 'more', ['most', 'much', 'many'], 'Với tính từ dài "crowded" dùng "The more crowded".'],
    ['Cấu trúc với suggest: "He suggested ___ a taxi to the airport."', 'taking', ['to take', 'take', 'took'], '"suggest + V-ing".'],
    ['Cấu trúc với suggest: "The doctor suggested that she ___ more water."', 'drink', ['drinks', 'drank', 'drinking'], '"suggest that + S + (should) + V nguyên thể".'],
    ['Cấu trúc với suggest: "They suggested ___ the local heritage site."', 'visiting', ['to visit', 'visit', 'visited'], '"suggest + V-ing".']
  ]

  // 34 câu Phrasal verbs điền vào ngữ cảnh
  const phrasalDrills: readonly [string, string, [string, string, string], string][] = [
    ['The plane didn\'t take off on time; they had to ___ the flight.', 'put off', ['put on', 'put up', 'put out'], '"put off" nghĩa là trì hoãn.'],
    ['Don\'t forget to ___ your shoes before entering the temple.', 'take off', ['put on', 'turn on', 'take up'], '"take off" nghĩa là cởi ra.'],
    ['She ___ her grandfather\'s pottery business after he retired.', 'took over', ['took off', 'turned down', 'gave up'], '"take over" nghĩa là tiếp quản.'],
    ['Our family has ___ this secret recipe for three generations.', 'passed down', ['passed out', 'put off', 'run out'], '"pass down" nghĩa là truyền lại cho thế hệ sau.'],
    ['He ___ the job offer because the salary was too low.', 'turned down', ['turned up', 'turned on', 'turned off'], '"turn down" nghĩa là từ chối.'],
    ['We waited for an hour, but she didn\'t ___.', 'turn up', ['turn down', 'turn off', 'turn out'], '"turn up" nghĩa là xuất hiện/đến nơi.'],
    ['I\'m trying to ___ sugar to improve my health.', 'cut down on', ['come up with', 'get on with', 'look forward to'], '"cut down on" nghĩa là cắt giảm.'],
    ['They decided to ___ a survey on teenagers\' reading habits.', 'carry out', ['give up', 'put off', 'turn down'], '"carry out" nghĩa là tiến hành, thực hiện.'],
    ['She doesn\'t ___ her new roommate because they often argue.', 'get on with', ['run out of', 'look forward to', 'put up with'], '"get on with" nghĩa là hòa hợp với.'],
    ['We have ___ milk, so let\'s buy some at the supermarket.', 'run out of', ['run into', 'get on with', 'look up to'], '"run out of" nghĩa là hết sạch.'],
    ['I always ___ my grandmother because she is so wise.', 'look up to', ['look down on', 'look forward to', 'put off'], '"look up to" nghĩa là kính trọng.'],
    ['He ___ a great idea for the school festival.', 'came up with', ['got on with', 'ran out of', 'cut down on'], '"come up with" nghĩa là nghĩ ra ý tưởng.'],
    ['It took her two weeks to ___ the flu.', 'get over', ['get on', 'give up', 'go on'], '"get over" nghĩa là bình phục/vượt qua.'],
    ['The firemen worked hard to ___ the fire.', 'put out', ['put off', 'put on', 'put up'], '"put out" nghĩa là dập tắt lửa.'],
    ['My car ___ on the way to the beach yesterday.', 'broke down', ['broke up', 'turned on', 'set up'], '"break down" nghĩa là bị hỏng máy.'],
    ['Don\'t ___ trying; you are almost there!', 'give up', ['go on', 'take up', 'set up'], '"give up" nghĩa là từ bỏ.'],
    ['Please ___ working while I make a phone call.', 'go on', ['give up', 'call off', 'turn off'], '"go on" nghĩa là tiếp tục.'],
    ['We need to ___ when the next bus leaves.', 'find out', ['turn off', 'put off', 'give up'], '"find out" nghĩa là tìm hiểu/phát hiện.'],
    ['She wants to ___ painting as a hobby.', 'take up', ['give up', 'call off', 'turn down'], '"take up" nghĩa là bắt đầu một sở thích mới.'],
    ['They decided to ___ a non-profit organization.', 'set up', ['turn off', 'break down', 'give up'], '"set up" nghĩa là thành lập.']
  ]
  for (const pd of phrasalDrills) out.push(pd)

  // 48 câu ngữ pháp & từ vựng bổ sung Lớp 9
  const extraMed9: readonly [string, string, [string, string, string], string][] = [
    ['"What does the artisan do?" - "She makes ___ by hand."', 'pottery', ['traffic', 'pollution', 'energy'], 'Thợ thủ công làm đồ gốm ("pottery").'],
    ['Bat Trang is famous for its traditional ___ village.', 'pottery', ['computer', 'airport', 'supermarket'], 'Bát Tràng nổi tiếng với làng nghề gốm ("pottery village").'],
    ['Van Phuc is well known for its traditional ___ products.', 'silk', ['plastic', 'metal', 'glass'], 'Vạn Phúc nổi tiếng với lụa ("silk").'],
    ['Hoi An Ancient Town is a UNESCO World ___ Site.', 'Heritage', ['Traffic', 'Pollution', 'Weather'], 'Di sản Thế giới ("World Heritage Site").'],
    ['She speaks both Vietnamese and English fluently; she is ___.', 'bilingual', ['monolingual', 'silent', 'illiterate'], 'Nói thông thạo hai thứ tiếng là "bilingual".'],
    ['English is considered an ___ language used worldwide.', 'international', ['local', 'silent', 'ancient'], 'Ngôn ngữ quốc tế là "international language".'],
    ['Learning new words in context helps you expand your ___.', 'vocabulary', ['pollution', 'traffic', 'luggage'], 'Mở rộng vốn từ vựng ("vocabulary").'],
    ['A ___ can show tourists around famous landmarks.', 'tour guide', ['mechanic', 'chef', 'dentist'], 'Hướng dẫn viên du lịch là "tour guide".'],
    ['Don\'t forget your ___ when travelling abroad.', 'passport', ['uniform', 'helmet', 'notebook'], 'Đi nước ngoài cần hộ chiếu ("passport").'],
    ['___ helps preserve nature while supporting local communities.', 'Ecotourism', ['Pollution', 'Congestion', 'Deforestation'], 'Du lịch sinh thái là "ecotourism".'],
    ['City dwellers often face heavy traffic ___ during rush hour.', 'congestion', ['scenery', 'heritage', 'bilingual'], 'Tắc nghẽn giao thông là "traffic congestion".'],
    ['Living in the ___ is usually quieter than living downtown.', 'suburbs', ['rush hour', 'skyscrapers', 'slums'], 'Vùng ngoại ô ("suburbs") yên tĩnh hơn trung tâm.'],
    ['Many young people want to live in a safe and ___ city.', 'liveable', ['polluted', 'dangerous', 'noisy'], 'Thành phố đáng sống là "liveable city".'],
    ['She managed her time well, so she could ___ all her tasks.', 'accomplish', ['delay', 'ignore', 'forget'], 'Hoàn thành nhiệm vụ là "accomplish".'],
    ['Turning off notifications helps avoid ___ while studying.', 'distractions', ['priorities', 'goals', 'rewards'], 'Tránh xao nhãng là "avoid distractions".'],
    ['To stay healthy, teens need a ___ between study and rest.', 'balance', ['stress', 'pressure', 'rush'], 'Cần sự cân bằng ("balance").'],
    ['Good ___ skills help you work well in a team.', 'communication', ['pollution', 'congestion', 'erupting'], 'Kỹ năng giao tiếp là "communication skills".'],
    ['A ___ counsellor gives advice about future jobs.', 'career', ['weather', 'traffic', 'cinema'], 'Tư vấn viên hướng nghiệp là "career counsellor".'],
    ['He is very ___ because he never gives up when facing problems.', 'determined', ['lazy', 'careless', 'shy'], 'Kiên trì, quyết tâm là "determined".'],
    ['She is very ___; she can solve problems quickly and creatively.', 'resourceful', ['boring', 'selfish', 'helpless'], 'Tháo vát, nhanh trí là "resourceful".'],
    ['Chọn từ đúng: "It\'s important to ___ notes during the lecture."', 'take', ['make', 'do', 'give'], '"take notes" nghĩa là ghi chép.'],
    ['Chọn từ đúng: "I always try my best to ___ my goals."', 'achieve', ['waste', 'lose', 'cancel'], '"achieve one\'s goals" nghĩa là đạt được mục tiêu.'],
    ['Chọn từ đúng: "She ___ a living by selling handmade conical hats."', 'earns', ['does', 'takes', 'plays'], '"earn a living" nghĩa là kiếm sống.'],
    ['Chọn từ đúng: "Could you tell me how ___ to the train station?"', 'to get', ['get', 'getting', 'got'], 'Từ để hỏi + to-V: "how to get".'],
    ['Chọn từ đúng: "He asked ___ to submit the report."', 'when', ['who', 'which', 'whose'], '"when to submit" = khi nào nộp.'],
    ['Chọn từ đúng: "Do you remember ___ to turn off the gas?"', 'whether', ['what', 'who', 'where'], '"whether to V" = liệu có nên làm gì.'],
    ['Chọn từ đúng: "She worked so hard ___ she became very tired."', 'that', ['which', 'because', 'although'], 'Cấu trúc "so + adj/adv + that + clause".'],
    ['Chọn từ đúng: "It was ___ a good film that I watched it twice."', 'such', ['so', 'too', 'very'], 'Cấu trúc "such + a/an + adj + N + that".'],
    ['Chọn từ đúng: "He was ___ young to drive a car."', 'too', ['so', 'such', 'enough'], 'Cấu trúc "too + adj + to V".'],
    ['Chọn từ đúng: "She is brave ___ to speak in front of hundreds of people."', 'enough', ['too', 'so', 'such'], 'Cấu trúc "adj + enough + to V".'],
    ['Chọn từ đúng: "Unless we act now, climate change ___ worse."', 'will get', ['got', 'would get', 'get'], 'Điều kiện loại 1 với "Unless": mệnh đề chính dùng "will get".'],
    ['Chọn từ đúng: "Had I known about the traffic, I ___ earlier."', 'would have left', ['will leave', 'left', 'would leave'], 'Đảo ngữ điều kiện loại 3 (nâng cao lớp 9): "would have + V3".'],
    ['Chọn từ đúng: "Not only is she smart, ___ she is also very kind."', 'but', ['and', 'so', 'or'], 'Cấu trúc "Not only ..., but (also) ...".'],
    ['Chọn từ đúng: "I\'d rather ___ at home than go out in the rain."', 'stay', ['to stay', 'staying', 'stayed'], '"would rather + V-inf + than + V-inf".'],
    ['Chọn từ đúng: "It\'s high time we ___ seriously about plastic waste."', 'thought', ['think', 'will think', 'thinking'], '"It\'s (high) time + S + V2/ed".'],
    ['Chọn từ đúng: "By the time we arrived, the movie ___."', 'had started', ['starts', 'has started', 'will start'], '"By the time + quá khứ đơn, quá khứ hoàn thành".'],
    ['Chọn từ đúng: "She has been studying English ___ she was six."', 'since', ['for', 'by', 'until'], '"since + mệnh đề quá khứ đơn".'],
    ['Chọn từ đúng: "They have lived here ___ ten years."', 'for', ['since', 'ago', 'in'], '"for + khoảng thời gian".'],
    ['Chọn từ đúng: "He is used to ___ up early in the morning."', 'getting', ['get', 'got', 'gets'], '"be used to + V-ing" (quen với việc gì).'],
    ['Chọn từ đúng: "She used to ___ up late, but now she sleeps early."', 'stay', ['staying', 'stayed', 'stays'], '"used to + V-inf" (đã từng làm gì).'],
    ['Chọn từ đúng: "The festival is well-known ___ its colorful lanterns."', 'for', ['with', 'at', 'of'], '"be well-known for" (nổi tiếng về).'],
    ['Chọn từ đúng: "This craft village is proud ___ its long history."', 'of', ['for', 'in', 'with'], '"be proud of" (tự hào về).'],
    ['Chọn từ đúng: "He is capable ___ solving complex problems."', 'of', ['at', 'in', 'for'], '"capable of + V-ing".'],
    ['Chọn từ đúng: "Be careful! That vase is made ___ fragile porcelain."', 'of', ['from', 'by', 'with'], '"made of" (chất liệu không biến đổi hoàn toàn).'],
    ['Chọn từ đúng: "Paper is made ___ wood pulp."', 'from', ['of', 'by', 'at'], '"made from" (chất liệu đã biến đổi thành dạng khác).'],
    ['Chọn từ đúng: "This hat was made ___ skilled artisans."', 'by', ['of', 'from', 'in'], '"made by" (làm bởi ai).'],
    ['Chọn từ đúng: "This tea is made ___ Viet Nam."', 'in', ['of', 'from', 'by'], '"made in" (sản xuất tại quốc gia nào).'],
    ['Chọn từ đúng: "If I were in your shoes, I ___ accept that offer."', 'would', ['will', 'shall', 'can'], 'Câu điều kiện loại 2 cho lời khuyên: "If I were..., I would...".']
  ]
  for (const e of extraMed9) out.push(e)

  return out
}

function buildHard(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // Sentence transformation (exam-style)
    ['Chọn câu cùng nghĩa với: "The box was so heavy that I couldn\'t lift it."', 'It was such a heavy box that I couldn\'t lift it.', ['The box was too light for me to lift.', 'I could lift the box because it was light.', 'It was so a heavy box that I couldn\'t lift it.'], '"so + adj + that" = "such + (a/an) + adj + N + that".'],
    ['Chọn câu cùng nghĩa với: "The tea is too hot for me to drink."', 'The tea is so hot that I cannot drink it.', ['The tea is hot enough for me to drink.', 'The tea is so cold that I can drink it.', 'The tea is such hot that I can drink it.'], '"too + adj + for sb + to V" = "so + adj + that + S + can\'t + V".'],
    ['Chọn câu cùng nghĩa với: "I don\'t have a laptop, so I can\'t work online."', 'If I had a laptop, I could work online.', ['If I have a laptop, I will work online.', 'If I didn\'t have a laptop, I would work online.', 'I wish I didn\'t have a laptop.'], 'Tình huống hiện tại -> Điều kiện loại 2 trái thực tại.'],
    ['Chọn câu cùng nghĩa với: "It\'s a pity I can\'t visit you this summer."', 'I wish I could visit you this summer.', ['I wish I can visit you this summer.', 'I wish I visited you last summer.', 'I wish I couldn\'t visit you this summer.'], '"It\'s a pity..." -> câu ước "I wish I could...".'],
    ['Chọn câu cùng nghĩa với: "As you practice more, you become more confident."', 'The more you practice, the more confident you become.', ['The most you practice, the most confident you become.', 'The less you practice, the more confident you become.', 'More you practice, more confident you become.'], 'Biến đổi sang so sánh kép: "The more..., the more...".'],
    ['Chọn câu cùng nghĩa với: "Why don\'t we organize a clean-up campaign?"', 'She suggested organizing a clean-up campaign.', ['She suggested to organize a clean-up campaign.', 'She warned us against organizing a clean-up campaign.', 'She forgot to organize a clean-up campaign.'], '"Why don\'t we..." -> "suggested + V-ing".'],
    ['Chọn câu cùng nghĩa với: "The girl is my cousin. You spoke to her yesterday."', 'The girl to whom you spoke yesterday is my cousin.', ['The girl to who you spoke yesterday is my cousin.', 'The girl which you spoke to yesterday is my cousin.', 'The girl whose you spoke yesterday is my cousin.'], 'Giới từ đứng trước đại từ quan hệ chỉ người phải dùng "whom".'],
    ['Chọn câu cùng nghĩa với: "I don\'t know what I should do next."', 'I don\'t know what to do next.', ['I don\'t know what doing next.', 'I don\'t know what do next.', 'I don\'t know to what do next.'], 'Rút gọn "wh- + S + should + V" thành "wh- + to V".'],
    ['Chọn câu cùng nghĩa với: "Although the road was slippery, he drove fast."', 'Despite the slippery road, he drove fast.', ['Despite the road was slippery, he drove fast.', 'In spite of he drove fast, the road was slippery.', 'Because the road was slippery, he drove fast.'], '"Although + clause" = "Despite + noun phrase".'],
    ['Chọn câu cùng nghĩa với: "She started learning French five years ago."', 'She has been learning French for five years.', ['She has started learning French for five years.', 'She learned French since five years.', 'She is learning French since five years ago.'], 'Hành động bắt đầu trong quá khứ kéo dài đến hiện tại dùng Hiện tại hoàn thành tiếp diễn.'],
    ['Chọn câu cùng nghĩa với: "This is the first time I have visited Da Lat."', 'I have never visited Da Lat before.', ['I visited Da Lat many times before.', 'I had never visited Da Lat last year.', 'I am visiting Da Lat again.'], '"This is the first time..." = "I have never ... before."'],
    ['Chọn câu cùng nghĩa với: "He hasn\'t returned to his hometown since 2020."', 'The last time he returned to his hometown was in 2020.', ['He returned to his hometown since 2020.', 'He has returned to his hometown in 2020.', 'He didn\'t return to his hometown in 2020.'], '"S + haven\'t + V3 + since + mốc thời gian" = "The last time S + V2 + was in...".'],
    // Error recognition & tricky grammar
    ['Câu nào viết ĐÚNG ngữ pháp?', 'The more carefully you drive, the safer you will be.', ['The more careful you drive, the safer you will be.', 'The more carefully you drive, the safest you will be.', 'More carefully you drive, safer you will be.'], 'Bổ nghĩa cho động từ thường "drive" dùng trạng từ "more carefully".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'The artisan whose products we bought lives in Hue.', ['The artisan who products we bought lives in Hue.', 'The artisan which products we bought lives in Hue.', 'The artisan whom products we bought lives in Hue.'], 'Thể hiện sở hữu "sản phẩm của nghệ nhân" dùng "whose".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'If I were you, I would take that career advice.', ['If I am you, I would take that career advice.', 'If I were you, I will take that career advice.', 'If I was you, I will take that career advice.'], 'Điều kiện loại 2: "If I were you, I would + V".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'I wish I knew how to solve this puzzle.', ['I wish I know how to solve this puzzle.', 'I wish I knew how solving this puzzle.', 'I wish I know how to solving this puzzle.'], 'Câu ước hiện tại dùng "knew" + "how to solve".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'She suggested that we should visit the craft village.', ['She suggested that we to visit the craft village.', 'She suggested us visiting the craft village.', 'She suggested to visit the craft village with us.'], 'Cấu trúc "suggest that + S + (should) + V".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'He is looking forward to starting his new job.', ['He is looking forward to start his new job.', 'He is looking forward for starting his new job.', 'He is looking forward starting his new job.'], '"look forward to + V-ing".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'We must cut down on single-use plastic products.', ['We must cut down of single-use plastic products.', 'We must cut up on single-use plastic products.', 'We must cut off on single-use plastic products.'], 'Cụm động từ chuẩn: "cut down on" (cắt giảm).'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Ha Noi, which is the capital of Viet Nam, is over 1,000 years old.', ['Ha Noi, that is the capital of Viet Nam, is over 1,000 years old.', 'Ha Noi, who is the capital of Viet Nam, is over 1,000 years old.', 'Ha Noi, where is the capital of Viet Nam, is over 1,000 years old.'], 'Mệnh đề không xác định chỉ vật/địa danh làm chủ ngữ dùng "which".']
  ]

  // 20 câu phát âm & trọng âm thi vào lớp 10
  const phonetics9: readonly [string, string, [string, string, string], string][] = [
    ['Chọn từ có trọng âm KHÁC: artisan, handicraft, attraction, pottery.', 'attraction', ['artisan', 'handicraft', 'pottery'], '"attraction" nhấn âm 2; ba từ kia nhấn âm 1.'],
    ['Chọn từ có trọng âm KHÁC: magnificent, destination, itinerary, bilingual.', 'destination', ['magnificent', 'itinerary', 'bilingual'], '"destination" nhấn âm 3; ba từ kia nhấn âm 2.'],
    ['Chọn từ có trọng âm KHÁC: ecosystem, biodiversity, habitat, tourist.', 'biodiversity', ['ecosystem', 'habitat', 'tourist'], '"biodiversity" nhấn âm 4; ba từ kia nhấn âm 1.'],
    ['Chọn từ có trọng âm KHÁC: accomplish, priority, distraction, heritage.', 'heritage', ['accomplish', 'priority', 'distraction'], '"heritage" nhấn âm 1; ba từ kia nhấn âm 2.'],
    ['Chọn từ có trọng âm KHÁC: affordable, liveable, comfortable, fashionable.', 'affordable', ['liveable', 'comfortable', 'fashionable'], '"affordable" nhấn âm 2; ba từ kia nhấn âm 1.'],
    ['Chọn từ có trọng âm KHÁC: career, apply, degree, college.', 'college', ['career', 'apply', 'degree'], '"college" nhấn âm 1; ba từ kia nhấn âm 2.'],
    ['Chọn từ có trọng âm KHÁC: tourism, scenery, passport, delay.', 'delay', ['tourism', 'scenery', 'passport'], '"delay" nhấn âm 2; ba từ kia nhấn âm 1.'],
    ['Chọn từ có phần "-ed" phát âm KHÁC: accomplished, passed, worked, managed.', 'managed', ['accomplished', 'passed', 'worked'], '"managed" đọc /d/, ba từ kia đọc /t/.'],
    ['Chọn từ có phần "-ed" phát âm KHÁC: explored, travelled, visited, discovered.', 'visited', ['explored', 'travelled', 'discovered'], '"visited" đọc /ɪd/, ba từ kia đọc /d/.'],
    ['Chọn từ có phần "-s/-es" phát âm KHÁC: artisans, tourists, habitats, products.', 'artisans', ['tourists', 'habitats', 'products'], '"artisans" đọc /z/, ba từ kia đọc /s/.'],
    ['Chọn từ có nguyên âm đôi "ou" phát âm KHÁC: tourist, route, group, soup.', 'tourist', ['route', 'group', 'soup'], '"tourist" đọc /ʊə/ (hoặc /ɔː/), ba từ kia đọc /uː/.'],
    ['Chọn từ có âm "ch" phát âm KHÁC: architect, technology, mechanic, charity.', 'charity', ['architect', 'technology', 'mechanic'], '"charity" đọc /tʃ/, ba từ kia đọc /k/.']
  ]
  for (const p of phonetics9) out.push(p)

  // 20 câu đọc hiểu & suy luận Lớp 9
  const reading9: readonly [string, string, [string, string, string], string][] = [
    ['Đọc đoạn ngắn: "Ecotourism minimizes negative impacts on nature while generating income for local people." Lợi ích kép của du lịch sinh thái là gì?', 'Bảo vệ thiên nhiên và tạo thu nhập cho người dân địa phương.', ['Phá rừng làm khách sạn lớn.', 'Tăng rác thải nhựa ra biển.', 'Đóng cửa mọi khu bảo tồn.'], '"minimizes negative impacts on nature" và "generating income for local people".'],
    ['Đọc đoạn ngắn: "Time management helps students balance schoolwork, hobbies, and rest without feeling overwhelmed." Quản lý thời gian giúp gì cho học sinh?', 'Cân bằng học tập, sở thích và nghỉ ngơi.', ['Bỏ hết sở thích để học suốt đêm.', 'Không cần nghỉ ngơi nữa.', 'Trì hoãn mọi bài kiểm tra.'], '"balance schoolwork, hobbies, and rest".'],
    ['Đọc đoạn ngắn: "English has spread globally because of science, trade, aviation, and the Internet." Điều gì góp phần phổ biến tiếng Anh toàn cầu?', 'Khoa học, thương mại, hàng không và Internet.', ['Chỉ nhờ các bài hát dân ca.', 'Chỉ do một quốc gia duy nhất dùng.', 'Không liên quan đến Internet.'], 'Đoạn văn liệt kê 4 yếu tố: science, trade, aviation, Internet.'],
    ['Đọc đoạn ngắn: "Traditional craft villages face competition from mass-produced factory goods." Khó khăn của làng nghề truyền thống là gì?', 'Cạnh tranh từ hàng hóa sản xuất hàng loạt ở nhà máy.', ['Không có ai biết làm nghề thủ công.', 'Sản phẩm không thể xuất khẩu.', 'Thiếu hoàn toàn khách du lịch.'], '"competition from mass-produced factory goods".'],
    ['Đọc đoạn ngắn: "Although urban areas offer better job opportunities, they often suffer from air pollution." Nhược điểm của khu vực thành thị là gì?', 'Thường chịu ảnh hưởng bởi ô nhiễm không khí.', ['Không có cơ hội việc làm.', 'Không có phương tiện giao thông.', 'Quá ít dân cư.'], '"suffer from air pollution".'],
    ['Đọc đoạn ngắn: "Choosing a career should match your interests, strengths, and future job market demand." Nên chọn nghề dựa trên yếu tố nào?', 'Sở thích, điểm mạnh và nhu cầu thị trường lao động.', ['Chỉ theo ý thích ngẫu nhiên.', 'Chỉ chọn nghề không cần học.', 'Chỉ theo số đông bạn bè.'], 'Ba yếu tố: interests, strengths, job market demand.'],
    ['Đọc đoạn ngắn: "If we continue burning fossil fuels, global temperatures will rise further." Điều gì xảy ra nếu tiếp tục đốt nhiên liệu hóa thạch?', 'Nhiệt độ toàn cầu sẽ tiếp tục tăng.', ['Băng ở hai cực sẽ đóng băng thêm.', 'Không khí sẽ ngày càng sạch hơn.', 'Mực nước biển sẽ giảm mạnh.'], '"global temperatures will rise further".'],
    ['Đọc đoạn ngắn: "In a package holiday, flights, hotels, and sightseeing tours are arranged together." Đặc điểm của kỳ nghỉ trọn gói là gì?', 'Vé máy bay, khách sạn và lịch tham quan được sắp xếp chung.', ['Du khách phải tự đặt từng thứ riêng.', 'Không bao gồm khách sạn.', 'Chỉ dành cho người đi bộ.'], '"flights, hotels, and sightseeing tours are arranged together".'],
    ['Đọc đoạn ngắn: "Good sleep improves memory and concentration during school lessons." Ngủ đủ giấc giúp ích gì?', 'Cải thiện trí nhớ và sự tập trung khi học.', ['Làm tăng sự xao nhãng.', 'Gây căng thẳng hơn.', 'Làm giảm năng lượng buổi sáng.'], '"improves memory and concentration".'],
    ['Đọc đoạn ngắn: "Public libraries provide free access to books, computers, and quiet study spaces." Thư viện công cộng cung cấp gì?', 'Sách, máy tính và không gian học tập yên tĩnh miễn phí.', ['Phòng tập thể dục và bể bơi.', 'Các cửa hàng mua sắm thời trang.', 'Dịch vụ giao đồ ăn nhanh.'], '"free access to books, computers, and quiet study spaces".']
  ]
  for (const r of reading9) out.push(r)

  // 56 câu ôn thi vào lớp 10 (từ loại, giới từ, giao tiếp, collocations, câu rút gọn)
  const exam9: readonly [string, string, [string, string, string], string][] = [
    ['Chọn đáp án đúng: "Congratulations on passing your entrance exam!" - "___"', 'Thank you so much! That means a lot.', ['Never mind.', 'Yes, I do.', 'Good luck to you too.'], 'Đáp lại lời chúc mừng một cách lịch sự.'],
    ['Chọn đáp án đúng: "Would you like me to carry that bag for you?" - "___"', 'That\'s very kind of you. Thank you!', ['No, I\'m not carrying it.', 'Yes, I carried it.', 'You\'re welcome.'], 'Đáp lại lời đề nghị giúp đỡ lịch sự.'],
    ['Chọn đáp án đúng: "I\'m sorry I broke your ruler." - "___"', 'Don\'t worry about it. It\'s fine.', ['Congratulations!', 'Yes, please.', 'I agree with you.'], 'Đáp lại lời xin lỗi nhẹ nhàng.'],
    ['Chọn đáp án đúng: "Do you mind if I sit here?" - "___"', 'Not at all. Go ahead.', ['Yes, I mind.', 'You\'re welcome.', 'I\'m sorry to hear that.'], 'Đồng ý cho phép khi được hỏi "Do you mind if...?" dùng "Not at all."'],
    ['Chọn đáp án đúng: "In my opinion, cycling is the best way to stay fit." - "___"', 'I completely agree with you.', ['Thanks for your gift.', 'Yes, I am.', 'Never mind.'], 'Đáp lại ý kiến cá nhân bằng sự đồng tình.'],
    ['Chọn từ đúng: "You should set a ___ goal so that you can achieve it."', 'realistic', ['impossible', 'careless', 'noisy'], '"realistic goal" nghĩa là mục tiêu thực tế.'],
    ['Chọn từ đúng: "The more ___ you practice, the faster you improve."', 'consistently', ['consistent', 'consist', 'consistency'], 'Bổ nghĩa cho động từ "practice" dùng trạng từ "consistently".'],
    ['Chọn từ đúng: "That scenic waterfall is a major tourist ___."', 'attraction', ['congestion', 'distraction', 'pollution'], '"tourist attraction" là điểm thu hút khách du lịch.'],
    ['Chọn từ đúng: "She made a great ___ to the community project."', 'contribution', ['congestion', 'distraction', 'complaint'], '"make a contribution to" (đóng góp cho).'],
    ['Chọn từ đúng: "We need to raise public ___ about environmental protection."', 'awareness', ['traffic', 'scenery', 'tourism'], '"raise public awareness" (nâng cao nhận thức cộng đồng).'],
    ['Chọn từ đúng: "He has a wide ___ of English vocabulary."', 'range', ['traffic', 'recipe', 'passport'], '"a wide range of" (rất nhiều loại/phong phú).'],
    ['Chọn từ đúng: "Tourists are not allowed to ___ the ancient monuments."', 'damage', ['admire', 'photograph', 'protect'], 'Không được phép làm hư hại di tích ("damage").'],
    ['Chọn từ đúng: "This app helps learners ___ their pronunciation."', 'improve', ['ignore', 'damage', 'forget'], '"improve pronunciation" (cải thiện phát âm).'],
    ['Chọn từ đúng: "She took a gap year to gain practical ___."', 'experience', ['congestion', 'distraction', 'pollution'], '"gain practical experience" (tích lũy kinh nghiệm thực tế).'],
    ['Chọn từ đúng: "The new policy aims to reduce air ___ in the city centre."', 'pollution', ['scenery', 'heritage', 'tourism'], 'Giảm ô nhiễm không khí ("air pollution").'],
    ['Chọn từ đúng: "The artisan is very ___ at carving wooden statues."', 'skilled', ['lazy', 'careless', 'bored'], '"be skilled at + V-ing" (khéo léo, lành nghề).'],
    ['Chọn từ đúng: "My hometown is famous for its ___ scenery."', 'breathtaking', ['polluted', 'ugly', 'noisy'], '"breathtaking scenery" (phong cảnh ngoạn mục).'],
    ['Chọn từ đúng: "Always keep an open ___ when learning about other cultures."', 'mind', ['door', 'bag', 'ticket'], 'Thành ngữ "keep an open mind" (giữ tinh thần cởi mở).'],
    ['Chọn từ đúng: "Time flies when you are having ___."', 'fun', ['traffic', 'stress', 'noise'], 'Thành ngữ "Time flies when you are having fun."'],
    ['Chọn từ đúng: "Practice makes ___."', 'perfect', ['busy', 'tired', 'late'], 'Thành ngữ "Practice makes perfect" (Có công mài sắt có ngày nên kim).'],
    ['Chọn dạng từ đúng: "Her ___ (decide) to study abroad surprised everyone."', 'decision', ['decide', 'decisive', 'decidedly'], 'Sau tính từ sở hữu "Her" cần danh từ "decision".'],
    ['Chọn dạng từ đúng: "He answered the questions very ___ (confident)."', 'confidently', ['confident', 'confidence', 'confide'], 'Bổ nghĩa cho động từ "answered" cần trạng từ "confidently".'],
    ['Chọn dạng từ đúng: "We were impressed by the ___ (beautiful) of the bay."', 'beauty', ['beautiful', 'beautifully', 'beautify'], 'Sau mạo từ "the" cần danh từ "beauty".'],
    ['Chọn dạng từ đúng: "The trip was ___ (forget); I will remember it forever."', 'unforgettable', ['forget', 'forgettable', 'forgetting'], 'Nhớ mãi không quên là "unforgettable".'],
    ['Chọn dạng từ đúng: "It\'s ___ (possible) to finish all this work in five minutes."', 'impossible', ['possible', 'possibly', 'possibility'], 'Không thể làm xong trong 5 phút -> "impossible".'],
    ['Chọn dạng từ đúng: "Tourism plays an ___ (importance) role in the economy."', 'important', ['importance', 'importantly', 'unimportance'], 'Trước danh từ "role" cần tính từ "important".'],
    ['Chọn dạng từ đúng: "Solar energy is ___ (environment) friendly."', 'environmentally', ['environment', 'environmental', 'environments'], 'Trước tính từ "friendly" cần trạng từ "environmentally".'],
    ['Chọn dạng từ đúng: "You should check the ___ (accurate) of your essay."', 'accuracy', ['accurate', 'accurately', 'inaccurate'], 'Sau "the" cần danh từ "accuracy".'],
    ['Chọn dạng từ đúng: "She is a very ___ (create) young designer."', 'creative', ['create', 'creation', 'creatively'], 'Trước cụm danh từ "young designer" cần tính từ "creative".'],
    ['Chọn dạng từ đúng: "Noise pollution can be ___ (harm) to our hearing."', 'harmful', ['harm', 'harmless', 'harmfully'], 'Sau "be" và trước "to" cần tính từ "harmful" (có hại).'],
    ['Chọn từ nối đúng: "She took notes carefully ___ forget the key points."', 'so as not to', ['so as to', 'in order to', 'so that'], 'Chỉ mục đích phủ định dùng "so as not to + V".'],
    ['Chọn từ nối đúng: "He spoke slowly ___ everyone could understand him."', 'so that', ['in order to', 'so as to', 'because of'], 'Trước mệnh đề chỉ mục đích dùng "so that".'],
    ['Chọn từ nối đúng: "I saved money ___ buy a new bicycle."', 'in order to', ['so that', 'because', 'although'], 'Trước động từ nguyên thể chỉ mục đích dùng "in order to".'],
    ['Chọn từ đúng: "Neither Lan nor her friends ___ going to the party tonight."', 'are', ['is', 'was', 'be'], 'Cấu trúc "Neither A nor B": động từ chia theo chủ ngữ gần nhất B ("her friends" số nhiều -> "are").'],
    ['Chọn từ đúng: "Either you or Nam ___ to clean the board today."', 'has', ['have', 'are', 'were'], 'Cấu trúc "Either A or B": động từ chia theo B ("Nam" số ít -> "has").'],
    ['Chọn từ đúng: "The number of tourists ___ increased sharply this year."', 'has', ['have', 'are', 'were'], '"The number of + N(s)" luôn chia động từ số ít ("has").'],
    ['Chọn từ đúng: "A number of tourists ___ waiting at the pier."', 'are', ['is', 'was', 'has'], '"A number of + N(s)" chia động từ số nhiều ("are").'],
    ['Chọn từ đúng: "Economics ___ my brother\'s favorite subject at university."', 'is', ['are', 'were', 'have'], 'Tên môn học tận cùng "-s" ("Economics") chia số ít ("is").'],
    ['Chọn từ đúng: "Five kilometres ___ too far to walk in this heat."', 'is', ['are', 'were', 'have'], 'Khoảng cách/số tiền/thời gian xét như một tổng thể chia số ít ("is").'],
    ['Chọn từ đúng: "The man ___ in the blue shirt is our tour guide."', 'standing', ['stood', 'stand', 'stands'], 'Rút gọn mệnh đề quan hệ chủ động dùng V-ing ("standing").'],
    ['Chọn từ đúng: "The bridge ___ in 1995 is being repaired now."', 'built', ['building', 'build', 'builds'], 'Rút gọn mệnh đề quan hệ bị động dùng V3/ed ("built").'],
    ['Chọn từ đúng: "She was the first student ___ the math problem."', 'to solve', ['solving', 'solved', 'solve'], 'Sau "the first/second/only + N" rút gọn dùng "to V".'],
    ['Chọn từ đúng: "He wishes he ___ more carefully during yesterday\'s test."', 'had checked', ['checked', 'checks', 'will check'], 'Câu ước trái với quá khứ dùng Quá khứ hoàn thành ("had checked").'],
    ['Chọn từ đúng: "If I had studied harder, I ___ the exam."', 'would have passed', ['would pass', 'will pass', 'passed'], 'Câu điều kiện loại 3 (trái với quá khứ): "would have + V3".'],
    ['Chọn từ đúng: "She acted as if she ___ everything about the city."', 'knew', ['knows', 'will know', 'has known'], 'Sau "as if" diễn tả điều không có thật ở hiện tại dùng Quá khứ đơn ("knew").'],
    ['Chọn từ đúng: "No sooner had we arrived ___ it began to rain."', 'than', ['when', 'then', 'that'], 'Cấu trúc "No sooner ... than ...".'],
    ['Chọn từ đúng: "Hardly had I left the house ___ I realized I forgot my keys."', 'when', ['than', 'then', 'that'], 'Cấu trúc "Hardly ... when ...".'],
    ['Chọn từ đúng: "She is by far the ___ talented pianist in the school."', 'most', ['more', 'much', 'very'], 'Nhấn mạnh so sánh nhất dùng "by far the most...".'],
    ['Chọn từ đúng: "The laptop I bought last month works ___ than the old one."', 'much better', ['more better', 'very better', 'most better'], 'Nhấn mạnh so sánh hơn dùng "much / far + comparative".'],
    ['Chọn từ đúng: "That hotel wasn\'t nearly ___ expensive as we feared."', 'as', ['than', 'from', 'to'], 'Nhấn mạnh so sánh không bằng: "not nearly as ... as".'],
    ['Chọn từ đúng: "He denied ___ the window."', 'breaking', ['to break', 'break', 'broke'], 'Sau "deny" dùng V-ing ("breaking").'],
    ['Chọn từ đúng: "She admitted ___ a mistake in the report."', 'making', ['to make', 'make', 'made'], 'Sau "admit" dùng V-ing ("making").'],
    ['Chọn từ đúng: "They refused ___ the offer."', 'to accept', ['accepting', 'accept', 'accepted'], 'Sau "refuse" dùng "to V" ("to accept").'],
    ['Chọn từ đúng: "He offered ___ me with my luggage."', 'to help', ['helping', 'help', 'helped'], 'Sau "offer" dùng "to V" ("to help").'],
    ['Chọn từ đúng: "She promised not ___ my secret."', 'to tell', ['telling', 'tell', 'told'], 'Sau "promise (not)" dùng "to V".'],
    ['Chọn từ đúng: "The teacher reminded us ___ our dictionaries tomorrow."', 'to bring', ['bringing', 'bring', 'brought'], 'Cấu trúc "remind sb to V".'],
    ['Chọn từ đúng: "He advised me ___ more time on listening practice."', 'to spend', ['spending', 'spend', 'spent'], 'Cấu trúc "advise sb to V".'],
    ['Chọn từ đúng: "My parents allowed me ___ on the school trip."', 'to go', ['going', 'go', 'went'], 'Cấu trúc "allow sb to V".'],
    ['Chọn từ đúng: "They made us ___ the classroom after the festival."', 'clean', ['to clean', 'cleaning', 'cleaned'], 'Cấu trúc chủ động "make sb + V nguyên thể".'],
    ['Chọn từ đúng: "We were made ___ our essays again."', 'to write', ['write', 'writing', 'wrote'], 'Cấu trúc bị động "be made + to V".'],
    ['Chọn từ đúng: "Let him ___ what he thinks is right."', 'do', ['to do', 'doing', 'done'], 'Cấu trúc "let sb + V nguyên thể".'],
    ['Chọn từ đúng: "She asked me where I ___ my handmade hat."', 'had bought', ['buy', 'will buy', 'have bought'], 'Tường thuật câu hỏi quá khứ đơn lùi về Quá khứ hoàn thành ("had bought").'],
    ['Chọn từ đúng: "He suggested that the town ___ more bike paths."', 'build', ['builds', 'built', 'building'], 'Cấu trúc giả định sau "suggest that": S + (should) + V nguyên thể.']
  ]
  for (const e of exam9) out.push(e)

  return out
}

export const questions = buildTiengAnhGrade(9, {
  easy: buildEasy(),
  medium: buildMedium(),
  hard: buildHard()
})
