import { buildTiengAnhGrade, type TiengAnhTuple } from './helpers'

// Lớp 8 (GDPT 2018 - Global Success): So sánh hơn của trạng từ, Thì Quá khứ tiếp diễn (when/while),
// Câu tường thuật (Reported Speech: statements & questions), Mạo từ (a/an/the/zero),
// Câu bị động (Passive Voice), Unless, Câu phức & Liên từ, Giới từ thời gian (by/until/since/for), Trọng âm.

const VOCAB_LIFE_ETHNIC: readonly [string, string, string][] = [
  ['cuộc sống miền quê', 'countryside life', 'urban life/suburb/skyscraper'],
  ['nhà rông (dân tộc thiểu số)', 'communal house', 'apartment/villa/skyscraper'],
  ['ruộng bậc thang', 'terraced field', 'desert/oasis/highway'],
  ['phong tục', 'custom', 'pollution/disaster/invention'],
  ['truyền thống', 'tradition', 'technology/traffic/climate'],
  ['trang phục dân tộc', 'costume', 'uniform/equipment/furniture'],
  ['bộ tộc / nhóm dân tộc', 'ethnic group', 'tourist/inventor/referee'],
  ['mùa thu hoạch', 'harvest time', 'rush hour/drought/earthquake'],
  ['chăn gia súc', 'herding cattle', 'flying kites/surfing net/playing chess'],
  ['mê làm gì (vui vẻ)', 'keen on', 'afraid of/bored with/tired of'],
  ['nghiện mạng xã hội', 'addicted to', 'proud of/interested in/good at'],
  ['thư giãn', 'relax', 'pollute/destroy/threaten']
]

const VOCAB_DISASTERS_TECH: readonly [string, string, string][] = [
  ['động đất', 'earthquake', 'drought/flood/landslide'],
  ['sóng thần', 'tsunami', 'tornado/drought/blizzard'],
  ['lốc xoáy', 'tornado', 'tsunami/flood/earthquake'],
  ['hạn hán', 'drought', 'flood/tsunami/storm'],
  ['lũ lụt', 'flood', 'drought/earthquake/volcano'],
  ['núi lửa phun trào', 'volcanic eruption', 'drought/flood/tornado'],
  ['sạt lở đất', 'landslide', 'tsunami/drought/storm'],
  ['thiên tai', 'natural disaster', 'space station/social network/festival'],
  ['công nghệ nhận diện khuôn mặt', 'face recognition', 'biometric/robot/scanner'],
  ['cuộc gọi video', 'video call', 'voice message/emoji/hologram'],
  ['tin nhắn thoại', 'voice message', 'video call/email/letter'],
  ['trạm vũ trụ', 'space station', 'telescope/planet/galaxy'],
  ['kính thiên văn', 'telescope', 'microscope/compass/thermometer'],
  ['hành tinh', 'planet', 'galaxy/star/comet']
]

const VOCAB_ENV_SHOPPING: readonly [string, string, string][] = [
  ['bảo vệ môi trường', 'protect the environment', 'cut down trees/litter/waste water'],
  ['sinh vật biển', 'marine life', 'carbon footprint/single-use/plastic'],
  ['đồ dùng một lần', 'single-use plastic', 'reusable bag/solar panel/compost'],
  ['mất môi trường sống', 'habitat loss', 'recycling/conservation/reforestation'],
  ['loài có nguy cơ tuyệt chủng', 'endangered species', 'domestic animals/pets/insects'],
  ['giảm giá (bán hạ giá)', 'on sale', 'out of stock/in cash/by card'],
  ['mặc cả giá', 'bargain', 'refund/exchange/receipt'],
  ['cửa hàng tiện lợi', 'convenience store', 'open-air market/supermarket/mall'],
  ['chợ ngoài trời', 'open-air market', 'convenience store/department store/online shop'],
  ['hóa đơn mua hàng', 'receipt', 'price tag/discount/coupon']
]

function buildEasy(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['So sánh hơn của trạng từ "slowly" là gì?', 'more slowly', ['slowlier', 'slowlyer', 'most slowly'], 'Trạng từ kết thúc "-ly" thêm "more" ở phía trước: "more slowly".'],
    ['So sánh hơn của trạng từ "carefully" là gì?', 'more carefully', ['carefullier', 'carefuler', 'most carefully'], 'Trạng từ dài dùng "more carefully".'],
    ['So sánh hơn của trạng từ "quickly" là gì?', 'more quickly', ['quicklier', 'quicker', 'most quickly'], 'Trạng từ "-ly" dùng "more quickly".'],
    ['So sánh hơn của trạng từ "fast" là gì?', 'faster', ['more fast', 'fastly', 'fastest'], '"fast" là trạng từ bất quy tắc/ngắn, không thêm "-ly": "faster".'],
    ['So sánh hơn của trạng từ "hard" (chăm chỉ) là gì?', 'harder', ['more hard', 'hardly', 'hardest'], '"hard" là trạng từ ngắn: "harder" ("hardly" nghĩa là hầu như không).'],
    ['So sánh hơn của trạng từ "well" (tốt) là gì?', 'better', ['weller', 'more well', 'best'], 'So sánh hơn bất quy tắc của "well" là "better".'],
    ['So sánh hơn của trạng từ "badly" (tệ) là gì?', 'worse', ['more badly', 'badder', 'worst'], 'So sánh hơn bất quy tắc của "badly" là "worse".'],
    ['So sánh hơn của trạng từ "early" (sớm) là gì?', 'earlier', ['more early', 'earlyer', 'earliest'], '"early" đổi "y" thành "i" + "-er": "earlier".'],
    ['Từ "DIY" là viết tắt của cụm từ nào?', 'Do It Yourself', ['Do It Yesterday', 'Draw It Yourself', 'Drive It Yourself'], '"DIY" = Do It Yourself (Tự tay làm lấy).'],
    ['Từ "leisure time" có nghĩa là gì?', 'thời gian rảnh rỗi', ['giờ cao điểm', 'ngày thi cử', 'giờ làm việc'], '"leisure time" là thời gian rảnh.'],
    ['Từ "nomadic" khi nói về cuộc sống du mục nghĩa là gì?', 'du mục, nay đây mai đó', ['cố định', 'thành thị', 'hiện đại'], '"nomadic life" là cuộc sống du mục.'],
    ['Từ "hospitable" khi miêu tả con người miền quê nghĩa là gì?', 'hiếu khách', ['khó tính', 'nhút nhát', 'lười biếng'], '"hospitable" nghĩa là mến khách, hiếu khách.'],
    ['Từ "vast" khi miêu tả đồng bằng/bầu trời nghĩa là gì?', 'rộng lớn, bao la', ['chật hẹp', 'nhỏ bé', 'tối tăm'], '"vast" nghĩa là rộng lớn mênh mông.'],
    ['Từ "picturesque" khi miêu tả phong cảnh nghĩa là gì?', 'đẹp như tranh vẽ', ['bẩn thỉu', 'ồn ào', 'hoang vắng'], '"picturesque" nghĩa là đẹp như tranh.'],
    ['Từ "stressful" có nghĩa là gì?', 'căng thẳng', ['thư giãn', 'vui vẻ', 'thoải mái'], '"stressful" nghĩa là gây căng thẳng.'],
    ['Từ "cyberbullying" có nghĩa là gì?', 'bắt nạt qua mạng', ['học trực tuyến', 'mua sắm online', 'chơi game'], '"cyberbullying" là bắt nạt trên không gian mạng.'],
    ['Từ "peer pressure" có nghĩa là gì?', 'áp lực đồng trang lứa', ['tình bạn thân thiết', 'bài tập về nhà', 'kỹ năng thuyết trình'], '"peer pressure" là áp lực từ bạn bè cùng lứa.'],
    ['Từ "victim" trong bài học thiên tai nghĩa là gì?', 'nạn nhân', ['nhân viên cứu hộ', 'cảnh sát', 'nhà báo'], '"victim" là nạn nhân.'],
    ['Từ "rescue worker" có nghĩa là ai?', 'nhân viên cứu hộ', ['nạn nhân', 'người đi bộ', 'nông dân'], '"rescue worker" là người làm công tác cứu hộ.'],
    ['Từ "emergency kit" có nghĩa là gì?', 'bộ dụng cụ khẩn cấp', ['hộp bút chì', 'bộ cờ vua', 'vali du lịch'], '"emergency kit" là túi/bộ sơ cứu khẩn cấp.'],
    ['Từ "holography" liên quan đến công nghệ gì?', 'ảnh ba chiều (hologram)', ['máy in giấy', 'điện thoại bàn', 'xe đạp điện'], '"holography" là công nghệ tạo hình ảnh nổi 3D.'],
    ['Từ "telepathy" nghĩa là gì?', 'thần giao cách cảm', ['cuộc gọi video', 'thư điện tử', 'tin nhắn văn bản'], '"telepathy" là giao tiếp bằng ý nghĩ (thần giao cách cảm).'],
    ['Từ "aliens" trong truyện khoa học viễn tưởng nghĩa là gì?', 'người ngoài hành tinh', ['phi hành gia', 'nhà khoa học', 'nhà thiên văn'], '"aliens" là người ngoài hành tinh.'],
    ['Từ "gravity" có nghĩa là gì?', 'trọng lực', ['bầu khí quyển', 'nhiệt độ', 'ánh sáng'], '"gravity" là trọng lực.']
  ]

  for (const [vi, en, wrongStr] of VOCAB_LIFE_ETHNIC) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ/cụm từ tiếng Anh nào nghĩa là "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const leVi = VOCAB_LIFE_ETHNIC.map(x => x[0])
  for (let i = 0; i < VOCAB_LIFE_ETHNIC.length; i++) {
    const [vi, en] = VOCAB_LIFE_ETHNIC[i]
    out.push([`Từ/cụm từ "${en}" có nghĩa là gì?`, vi, [leVi[(i + 1) % 12], leVi[(i + 2) % 12], leVi[(i + 3) % 12]], `"${en}" nghĩa là ${vi}.`])
  }

  for (const [vi, en, wrongStr] of VOCAB_DISASTERS_TECH) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Thuật ngữ tiếng Anh nào chỉ "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const dtVi = VOCAB_DISASTERS_TECH.map(x => x[0])
  for (let i = 0; i < VOCAB_DISASTERS_TECH.length; i++) {
    const [vi, en] = VOCAB_DISASTERS_TECH[i]
    out.push([`Thuật ngữ "${en}" trong tiếng Việt nghĩa là gì?`, vi, [dtVi[(i + 1) % 14], dtVi[(i + 2) % 14], dtVi[(i + 3) % 14]], `"${en}" nghĩa là ${vi}.`])
  }

  for (const [vi, en, wrongStr] of VOCAB_ENV_SHOPPING) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Cụm từ tiếng Anh nào nghĩa là "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const esVi = VOCAB_ENV_SHOPPING.map(x => x[0])
  for (let i = 0; i < VOCAB_ENV_SHOPPING.length; i++) {
    const [vi, en] = VOCAB_ENV_SHOPPING[i]
    out.push([`Cụm từ "${en}" có nghĩa là gì?`, vi, [esVi[(i + 1) % 10], esVi[(i + 2) % 10], esVi[(i + 3) % 10]], `"${en}" nghĩa là ${vi}.`])
  }

  return out
}

function buildMedium(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // Past Continuous & when/while
    ['Chia động từ: "When I arrived home, my sister ___ a book."', 'was reading', ['read', 'reads', 'has read'], 'Hành động đang diễn ra trong quá khứ bị cắt ngang dùng Quá khứ tiếp diễn.'],
    ['Chia động từ: "While we ___ football, it started to rain."', 'were playing', ['played', 'play', 'are playing'], 'Sau "While" diễn tả hành động đang diễn ra dùng Quá khứ tiếp diễn ("were playing").'],
    ['Chia động từ: "What ___ you doing at 8 p.m. last night?"', 'were', ['was', 'did', 'are'], 'Quá khứ tiếp diễn với "you" dùng "were".'],
    ['Chia động từ: "They ___ dinner when the earthquake struck."', 'were having', ['had', 'have', 'are having'], 'Hành động đang diễn ra (ăn tối) bị gián đoạn (động đất).'],
    ['Chia động từ: "She ___ TV while her brother was doing homework."', 'was watching', ['watched', 'watches', 'is watching'], 'Hai hành động song song trong quá khứ cùng dùng Quá khứ tiếp diễn.'],
    ['Chia động từ: "He fell off his bike while he ___ to school."', 'was riding', ['rode', 'rides', 'is riding'], 'Sau "while" dùng Quá khứ tiếp diễn ("was riding").'],
    ['Chia động từ: "The lights went out while I ___ a shower."', 'was taking', ['took', 'take', 'am taking'], '"was taking" diễn tả hành động đang xảy ra thì mất điện.'],
    ['Chia động từ: "Were you sleeping when I ___ you?"', 'called', ['was calling', 'call', 'have called'], 'Hành động ngắn cắt ngang dùng Quá khứ đơn ("called").'],
    // Articles: a / an / the / zero article
    ['Điền mạo từ: "___ Earth moves around ___ Sun."', 'The / the', ['A / the', 'An / a', 'No article / the'], 'Dùng "the" trước vật thể duy nhất ("The Earth", "the Sun").'],
    ['Điền mạo từ: "She plays ___ piano very well."', 'the', ['a', 'an', 'no article'], 'Trước tên nhạc cụ khi chơi dùng "the" ("play the piano").'],
    ['Điền mạo từ: "He plays ___ badminton every weekend."', 'no article', ['the', 'a', 'an'], 'Trước tên môn thể thao không dùng mạo từ.'],
    ['Điền mạo từ: "We are going to have ___ dinner at 7 p.m."', 'no article', ['a', 'the', 'an'], 'Trước các bữa ăn nói chung không dùng mạo từ.'],
    ['Điền mạo từ: "My uncle is ___ engineer in a big company."', 'an', ['a', 'the', 'no article'], '"engineer" bắt đầu bằng nguyên âm nên dùng "an".'],
    ['Điền mạo từ: "Mount Everest is in ___ Himalayas."', 'the', ['a', 'an', 'no article'], 'Trước tên dãy núi dùng "the" ("the Himalayas").'],
    ['Điền mạo từ: "Ha Noi is the capital of ___ Viet Nam."', 'no article', ['the', 'a', 'an'], 'Trước tên quốc gia một từ/bình thường như Viet Nam không dùng "the".'],
    ['Điền mạo từ: "I visited ___ United States last summer."', 'the', ['a', 'an', 'no article'], 'Trước tên nước số nhiều/có "United" dùng "the".'],
    // Reported Speech (Statements)
    ['Chuyển sang gián tiếp: Tom said, "I am tired." → Tom said that he ___ tired.', 'was', ['is', 'were', 'has been'], 'Lùi thì Hiện tại đơn ("am") về Quá khứ đơn ("was").'],
    ['Chuyển sang gián tiếp: She said, "I like English." → She said she ___ English.', 'liked', ['likes', 'like', 'had liked'], 'Lùi thì "like" về quá khứ "liked".'],
    ['Chuyển sang gián tiếp: Nam said, "I can swim fast." → Nam said he ___ swim fast.', 'could', ['can', 'will', 'would'], 'Lùi "can" thành "could" trong câu tường thuật.'],
    ['Chuyển sang gián tiếp: They said, "We will come tomorrow." → They said they ___ the next day.', 'would come', ['will come', 'came', 'come'], 'Lùi "will" thành "would" trong câu tường thuật.'],
    ['Chuyển sang gián tiếp: "today" thường đổi thành gì?', 'that day', ['the next day', 'the day before', 'then'], '"today" đổi thành "that day".'],
    ['Chuyển sang gián tiếp: "now" thường đổi thành gì?', 'then', ['there', 'that day', 'before'], '"now" đổi thành "then".'],
    ['Chuyển sang gián tiếp: "tomorrow" thường đổi thành gì?', 'the next day / the following day', ['the day before', 'that day', 'yesterday'], '"tomorrow" đổi thành "the next day / the following day".'],
    ['Chuyển sang gián tiếp: "yesterday" thường đổi thành gì?', 'the day before / the previous day', ['the next day', 'that day', 'tomorrow'], '"yesterday" đổi thành "the day before / the previous day".'],
    ['Chuyển sang gián tiếp: "here" thường đổi thành gì?', 'there', ['then', 'that', 'this'], '"here" đổi thành "there".'],
    ['Chuyển sang gián tiếp: "this" thường đổi thành gì?', 'that', ['these', 'those', 'there'], '"this" đổi thành "that".']
  ]

  // 20 câu Unless / Conditional / Complex sentences
  const complex8: readonly [string, string, [string, string, string], string][] = [
    ['"Unless" có nghĩa tương đương với:', 'If ... not', ['Because ... not', 'Although ... not', 'So ... that'], '"Unless" nghĩa là "trừ khi / nếu không" ("If ... not").'],
    ['Hoàn thành câu: "___ you hurry, you will miss the train."', 'Unless', ['If', 'Because', 'Although'], 'Nếu không nhanh lên bạn sẽ lỡ tàu -> "Unless".'],
    ['Hoàn thành câu: "We won\'t go hiking ___ the weather improves."', 'unless', ['if', 'because', 'so'], 'Chúng tôi sẽ không đi leo núi trừ khi thời tiết tốt hơn.'],
    ['Hoàn thành câu: "___ he studies harder, he won\'t pass the exam."', 'Unless', ['If', 'When', 'Although'], 'Trừ khi cậu ấy học chăm hơn, cậu ấy sẽ trượt kỳ thi.'],
    ['Hoàn thành câu: "You will get cold ___ you wear a warm jacket."', 'unless', ['if', 'because', 'and'], 'Bạn sẽ bị lạnh nếu không mặc áo khoác ấm ("unless").'],
    ['Hoàn thành câu: "I usually call my friends ___ send them text messages."', 'or', ['but', 'so', 'because'], 'Lựa chọn giữa hai cách liên lạc dùng "or".'],
    ['Hoàn thành câu: "She stayed up late to study; ___, she felt sleepy in class."', 'therefore', ['however', 'otherwise', 'although'], 'Kết quả của việc thức khuya dùng "therefore".'],
    ['Hoàn thành câu: "You must follow the safety instructions; ___, you may get hurt."', 'otherwise', ['however', 'therefore', 'although'], '"otherwise" nghĩa là "nếu không thì".'],
    ['Hoàn thành câu: "He wanted to join the trip; ___, he was ill."', 'however', ['therefore', 'otherwise', 'so'], 'Tương phản hai ý dùng "however".'],
    ['Hoàn thành câu: "Do you fancy ___ to the cinema tonight?"', 'going', ['go', 'to go', 'went'], 'Sau "fancy" dùng V-ing ("going").'],
    ['Hoàn thành câu: "She doesn\'t mind ___ the dishes after dinner."', 'washing', ['wash', 'to wash', 'washed'], 'Sau "mind" dùng V-ing ("washing").'],
    ['Hoàn thành câu: "He adores ___ in the mountains."', 'hiking', ['hike', 'to hike', 'hiked'], 'Sau "adore" dùng V-ing ("hiking").'],
    ['Hoàn thành câu: "The train ___ at 6:30 a.m. tomorrow according to the timetable."', 'leaves', ['will leave', 'is leaving', 'left'], 'Lịch trình cố định (tàu, xe, máy bay) dùng Hiện tại đơn ("leaves").'],
    ['Hoàn thành câu: "Our summer course ___ on July 5th."', 'starts', ['will start', 'is starting', 'started'], 'Lịch trình/thời khóa biểu dùng Hiện tại đơn ("starts").'],
    ['Hoàn thành câu: "My sister is keen ___ learning Japanese."', 'on', ['in', 'of', 'at'], '"keen on + V-ing".'],
    ['Hoàn thành câu: "Many teenagers are crazy ___ K-pop music."', 'about', ['on', 'in', 'with'], '"crazy about" nghĩa là mê mẩn cái gì.'],
    ['Hoàn thành câu: "Are you addicted ___ social media?"', 'to', ['with', 'in', 'at'], '"addicted to" nghĩa là nghiện cái gì.'],
    ['Hoàn thành câu: "Life in the city is more convenient; ___, it is very stressful."', 'however', ['therefore', 'otherwise', 'so'], 'Ý tương phản dùng "however".'],
    ['Hoàn thành câu: "We should finish the report ___ 5 p.m. today."', 'by', ['since', 'for', 'during'], '"by + mốc thời gian" nghĩa là trước hoặc chậm nhất vào lúc đó.'],
    ['Hoàn thành câu: "They have lived in this village ___ 2010."', 'since', ['for', 'by', 'until'], '"since + mốc thời gian" (từ năm 2010).']
  ]
  for (const c of complex8) out.push(c)

  // 50 câu từ vựng, cụm từ & ngữ pháp ứng dụng Lớp 8
  const extraMed8: readonly [string, string, [string, string, string], string][] = [
    ['Chọn từ đúng: "Farmers work very hard during ___ time."', 'harvest', ['drought', 'flood', 'eruption'], 'Mùa thu hoạch là "harvest time".'],
    ['Chọn từ đúng: "The boy spent the whole afternoon ___ buffaloes in the field."', 'herding', ['surfing', 'messaging', 'downloading'], 'Chăn trâu/gia súc là "herding buffaloes".'],
    ['Chọn từ đúng: "A long period without rain causes a severe ___."', 'drought', ['flood', 'tsunami', 'landslide'], 'Hạn hán ("drought") xảy ra khi không mưa lâu ngày.'],
    ['Chọn từ đúng: "Heavy rain for days caused a terrible ___ in the low-lying area."', 'flood', ['drought', 'earthquake', 'volcano'], 'Lũ lụt ("flood") do mưa lớn kéo dài.'],
    ['Chọn từ đúng: "A sudden shaking of the Earth\'s surface is an ___."', 'earthquake', ['eruption', 'drought', 'tornado'], 'Động đất là "earthquake".'],
    ['Chọn từ đúng: "A huge ocean wave caused by an undersea earthquake is a ___."', 'tsunami', ['tornado', 'drought', 'landslide'], 'Sóng thần là "tsunami".'],
    ['Chọn từ đúng: "A violently rotating column of air is a ___."', 'tornado', ['tsunami', 'flood', 'drought'], 'Lốc xoáy là "tornado".'],
    ['Chọn từ đúng: "Rock and soil sliding down a mountain is a ___."', 'landslide', ['tsunami', 'drought', 'tornado'], 'Sạt lở đất là "landslide".'],
    ['Chọn từ đúng: "People should ___ an emergency kit in case of natural disasters."', 'prepare', ['destroy', 'pollute', 'ignore'], 'Chuẩn bị bộ dụng cụ khẩn cấp ("prepare an emergency kit").'],
    ['Chọn từ đúng: "Scientists use a ___ to observe distant stars and planets."', 'telescope', ['microscope', 'thermometer', 'compass'], 'Kính thiên văn ("telescope") dùng quan sát sao, hành tinh.'],
    ['Chọn từ đúng: "Always keep your ___ after buying something in case you need a refund."', 'receipt', ['discount', 'coupon', 'bargain'], 'Hóa đơn mua hàng là "receipt".'],
    ['Chọn từ đúng: "These shoes are 30% off — they are ___."', 'on sale', ['out of stock', 'too expensive', 'second-hand'], 'Giảm giá 30% nghĩa là "on sale".'],
    ['Chọn từ đúng: "Sorry, that blue jacket is ___ right now."', 'out of stock', ['on sale', 'for rent', 'in fashion'], 'Hết hàng là "out of stock".'],
    ['Chọn từ đúng: "You can ___ at the open-air market to get a lower price."', 'bargain', ['pollute', 'erupt', 'predict'], 'Mặc cả/trả giá là "bargain".'],
    ['Chọn từ đúng: "We should stop using ___ plastic bags to save marine life."', 'single-use', ['reusable', 'eco-friendly', 'natural'], 'Nhựa dùng một lần là "single-use plastic".'],
    ['Chọn từ đúng: "The panda is an ___ species that needs protection."', 'endangered', ['common', 'domestic', 'noisy'], 'Loài có nguy cơ tuyệt chủng là "endangered species".'],
    ['Chọn từ đúng: "Deforestation causes serious ___ loss for wild animals."', 'habitat', ['internet', 'battery', 'receipt'], 'Mất môi trường sống là "habitat loss".'],
    ['Chọn từ đúng: "___ means making the environment dirty with harmful substances."', 'Pollution', ['Conservation', 'Recycling', 'Reforestation'], 'Ô nhiễm là "Pollution".'],
    ['Chọn từ đúng: "Cutting down trees in a large area is called ___."', 'deforestation', ['reforestation', 'conservation', 'recycling'], 'Nạn phá rừng là "deforestation".'],
    ['Chọn từ đúng: "Using solar and wind power reduces our ___ footprint."', 'carbon', ['plastic', 'paper', 'water'], 'Dấu chân các-bon là "carbon footprint".'],
    ['Chọn từ đúng: "A ___ house is a traditional gathering place in the Central Highlands."', 'communal', ['terraced', 'solar', 'wooden'], 'Nhà rông/nhà cộng đồng là "communal house".'],
    ['Chọn từ đúng: "In Sapa, ethnic groups grow rice on ___ fields."', 'terraced', ['communal', 'flat', 'desert'], 'Ruộng bậc thang là "terraced fields".'],
    ['Chọn từ đúng: "Many people enjoy the ___ atmosphere of the countryside."', 'peaceful', ['stressful', 'crowded', 'noisy'], 'Không khí yên bình là "peaceful".'],
    ['Chọn từ đúng: "She runs ___ than her brother."', 'faster', ['more fast', 'fastly', 'fastest'], 'So sánh hơn của trạng từ ngắn "fast" là "faster".'],
    ['Chọn từ đúng: "He drives ___ than he used to."', 'more carefully', ['carefullier', 'careful', 'most carefully'], 'So sánh hơn của trạng từ dài "carefully" là "more carefully".'],
    ['Chọn từ đúng: "The workers worked ___ to finish before the storm."', 'harder', ['more hard', 'hardly', 'hardest'], 'So sánh hơn của "hard" (chăm chỉ) là "harder".'],
    ['Chọn từ đúng: "You need to speak ___ so everyone in the back can hear."', 'more clearly', ['clearlier', 'clear', 'most clearly'], 'So sánh hơn của trạng từ "clearly" là "more clearly".'],
    ['Chọn từ đúng: "Today she woke up ___ than usual."', 'earlier', ['more early', 'earlyer', 'earliest'], 'So sánh hơn của "early" là "earlier".'],
    ['Chọn từ đúng: "Who sings ___ in the band, Mai or Lan?"', 'better', ['good', 'well', 'best'], 'So sánh hơn giữa hai người của "well" là "better".'],
    ['Chọn từ đúng: "He arrived ___ than expected due to the heavy traffic."', 'later', ['more late', 'lately', 'latest'], 'So sánh hơn của "late" là "later".'],
    ['Chọn từ đúng: "This year, the club has performed ___ than last year."', 'worse', ['badder', 'more badly', 'worst'], 'So sánh hơn của "badly" là "worse".'],
    ['Chọn từ đúng: "I\'m looking forward to ___ my email from London."', 'receiving', ['receive', 'received', 'receives'], '"look forward to + V-ing".'],
    ['Chọn từ đúng: "She spends two hours a day ___ the Internet."', 'surfing', ['surf', 'to surf', 'surfed'], '"spend + time + V-ing".'],
    ['Chọn từ đúng: "It\'s important ___ the traditional customs of your country."', 'to preserve', ['preserving', 'preserve', 'preserved'], 'Cấu trúc "It is + adj + to V".'],
    ['Chọn từ đúng: "Do you have a ___ connection to join the video call?"', 'high-speed', ['single-use', 'open-air', 'well-known'], 'Kết nối Internet tốc độ cao là "high-speed connection".'],
    ['Chọn từ đúng: "My phone\'s ___ ran out during the online lesson."', 'battery', ['receipt', 'tornado', 'custom'], 'Pin điện thoại hết là "battery ran out".'],
    ['Chọn từ đúng: "Please ___ the volume; I\'m on a voice call."', 'lower', ['rise', 'erupt', 'bargain'], 'Giảm âm lượng là "lower the volume".'],
    ['Chọn từ đúng: "The festival is held ___ a year in October."', 'once', ['one', 'first', 'single'], 'Một lần một năm là "once a year".'],
    ['Chọn từ đúng: "They have been friends ___ five years."', 'for', ['since', 'by', 'until'], '"for + khoảng thời gian" (trong 5 năm).'],
    ['Chọn từ đúng: "She hasn\'t visited her hometown ___ 2019."', 'since', ['for', 'during', 'by'], '"since + mốc thời gian" (từ năm 2019).'],
    ['Chọn từ đúng: "We waited ___ 6 p.m., and then we left."', 'until', ['by', 'since', 'for'], '"wait until + mốc thời gian" (chờ cho đến khi).'],
    ['Chọn từ đúng: "He said he ___ busy at that moment."', 'was', ['is', 'were', 'am'], 'Câu tường thuật lùi thì "is" -> "was".'],
    ['Chọn từ đúng: "She asked me where I ___ from."', 'came', ['come', 'am coming', 'will come'], 'Câu hỏi tường thuật lùi thì Hiện tại đơn -> Quá khứ đơn, không đảo trợ động từ.'],
    ['Chọn từ đúng: "They told us ___ touch the exhibits in the museum."', 'not to', ['to not', 'don\'t', 'no'], 'Tường thuật câu mệnh lệnh phủ định: "told sb not to V".'],
    ['Chọn từ đúng: "The teacher asked us ___ our homework carefully."', 'to do', ['do', 'doing', 'did'], 'Tường thuật câu yêu cầu: "asked sb to V".'],
    ['Chọn từ đúng: "English is spoken ___ a second language in many countries."', 'as', ['like', 'with', 'to'], '"as a second language" nghĩa là như một ngôn ngữ thứ hai.'],
    ['Chọn từ đúng: "The new bridge ___ next year."', 'will be built', ['will build', 'is building', 'built'], 'Bị động tương lai: "will be built".'],
    ['Chọn từ đúng: "Thousands of trees ___ planted last month."', 'were', ['was', 'are', 'is'], 'Bị động quá khứ số nhiều: "were planted".'],
    ['Chọn từ đúng: "Rice ___ grown in terraced fields in the mountains."', 'is', ['are', 'was', 'were'], 'Bị động hiện tại đơn số ít: "is grown".'],
    ['Chọn từ đúng: "The earthquake ___ many houses in the town."', 'damaged', ['damage', 'damaging', 'damages'], 'Câu chủ động quá khứ đơn: "damaged".']
  ]
  for (const e of extraMed8) out.push(e)

  return out
}

function buildHard(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // Reported Questions & Statements
    ['Chuyển sang gián tiếp: "Do you live near here?" she asked me.', 'She asked me if I lived near there.', ['She asked me if did I live near there.', 'She asked me if I live near here.', 'She asked me that I lived near there.'], 'Câu hỏi Yes/No gián tiếp dùng "if/whether + S + V (lùi thì)", đổi "here" -> "there".'],
    ['Chuyển sang gián tiếp: "Where are you going?" Nam asked Lan.', 'Nam asked Lan where she was going.', ['Nam asked Lan where was she going.', 'Nam asked Lan where is she going.', 'Nam asked Lan where she is going.'], 'Câu hỏi Wh- gián tiếp: "Wh- + S + V (lùi thì)", không đảo ngữ.'],
    ['Chuyển sang gián tiếp: "What time does the train leave?" he asked.', 'He asked what time the train left.', ['He asked what time did the train leave.', 'He asked what time the train leaves.', 'He asked what time does the train leave.'], 'Không dùng "did" trong câu hỏi gián tiếp khẳng định, lùi thì "leave" -> "left".'],
    ['Chuyển sang gián tiếp: "I have finished my project," Mai said.', 'Mai said she had finished her project.', ['Mai said she has finished her project.', 'Mai said she finished her project.', 'Mai said she will finish her project.'], 'Hiện tại hoàn thành ("have finished") lùi về Quá khứ hoàn thành ("had finished").'],
    ['Chuyển sang gián tiếp: "We will buy a smart TV next month," they said.', 'They said they would buy a smart TV the next month.', ['They said they will buy a smart TV next month.', 'They said they would buy a smart TV next month.', 'They said they bought a smart TV the next month.'], 'Lùi "will" -> "would" và "next month" -> "the next month".'],
    ['Chuyển sang gián tiếp: "Don\'t use your phone during the exam," the teacher told us.', 'The teacher told us not to use our phones during the exam.', ['The teacher told us to not use our phones during the exam.', 'The teacher told us don\'t use our phones during the exam.', 'The teacher asked us didn\'t use our phones during the exam.'], 'Cấu trúc "told + O + not to V".'],
    // Passive Voice
    ['Chuyển sang bị động: "The storm destroyed ten fishing boats."', 'Ten fishing boats were destroyed by the storm.', ['Ten fishing boats was destroyed by the storm.', 'Ten fishing boats are destroyed by the storm.', 'Ten fishing boats destroyed by the storm.'], 'Quá khứ đơn số nhiều bị động: "were destroyed".'],
    ['Chuyển sang bị động: "People speak English all over the world."', 'English is spoken all over the world.', ['English are spoken all over the world.', 'English was spoken all over the world.', 'English is speaking all over the world.'], 'Hiện tại đơn bị động: "is spoken".'],
    ['Chuyển sang bị động: "They will hold the festival in Hue next spring."', 'The festival will be held in Hue next spring.', ['The festival will hold in Hue next spring.', 'The festival is held in Hue next spring.', 'The festival will be holding in Hue next spring.'], 'Tương lai đơn bị động: "will be held".'],
    ['Chuyển sang bị động: "Rescue workers have saved twenty villagers."', 'Twenty villagers have been saved by rescue workers.', ['Twenty villagers has been saved by rescue workers.', 'Twenty villagers were saved by rescue workers.', 'Twenty villagers have saved by rescue workers.'], 'Hiện tại hoàn thành bị động: "have been saved".'],
    ['Chuyển sang bị động: "Scientists are testing a new robot."', 'A new robot is being tested by scientists.', ['A new robot is tested by scientists.', 'A new robot was being tested by scientists.', 'A new robot has been tested by scientists.'], 'Hiện tại tiếp diễn bị động: "is being tested".'],
    // Unless transformation
    ['Chọn câu cùng nghĩa với: "If you don\'t water the plants, they will die."', 'Unless you water the plants, they will die.', ['Unless you don\'t water the plants, they will die.', 'Unless the plants die, you will water them.', 'If you water the plants, they will die.'], '"If ... not" = "Unless" (không giữ "not" sau "Unless").'],
    ['Chọn câu cùng nghĩa với: "If it doesn\'t rain, we will go camping."', 'Unless it rains, we will go camping.', ['Unless it doesn\'t rain, we will go camping.', 'Unless it rains, we won\'t go camping.', 'If it rains, we will go camping.'], '"If it doesn\'t rain" = "Unless it rains".'],
    ['Chọn câu cùng nghĩa với: "Unless he apologizes, she won\'t talk to him."', 'If he doesn\'t apologize, she won\'t talk to him.', ['If he apologizes, she won\'t talk to him.', 'If he doesn\'t apologize, she will talk to him.', 'Unless he doesn\'t apologize, she won\'t talk to him.'], 'Chuyển "Unless" sang "If ... doesn\'t".'],
    // Word stress (-ee, -ese, -ogy, -graphy, -ity, -tion)
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: refugee, trainee, committee, employee.', 'committee', ['refugee', 'trainee', 'employee'], '"committee" nhấn âm 2; các từ đuôi "-ee" còn lại nhấn âm cuối.'],
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: Vietnamese, Japanese, Chinese, Portugal.', 'Portugal', ['Vietnamese', 'Japanese', 'Chinese'], '"Portugal" nhấn âm 1; ba từ đuôi "-ese" nhấn âm cuối.'],
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: ecology, geography, photography, nationality.', 'nationality', ['ecology', 'geography', 'photography'], '"nationality" nhấn âm 3; ba từ kia nhấn âm 2 (trước "-y/-phy").'],
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: disaster, pollution, tornado, hurricane.', 'hurricane', ['disaster', 'pollution', 'tornado'], '"hurricane" nhấn âm 1; ba từ kia nhấn âm 2.'],
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: eruption, tsunami, volcanic, natural.', 'natural', ['eruption', 'tsunami', 'volcanic'], '"natural" nhấn âm 1; ba từ kia nhấn âm 2.'],
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: communication, technology, biology, geology.', 'communication', ['technology', 'biology', 'geology'], '"communication" nhấn âm 4; ba từ kia nhấn âm 2.'],
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: convenience, experience, environment, shopping.', 'shopping', ['convenience', 'experience', 'environment'], '"shopping" nhấn âm 1; ba từ kia nhấn âm 2.']
  ]

  // 25 câu kiểm tra lỗi sai & đọc hiểu Lớp 8
  const errorsAndReading8: readonly [string, string, [string, string, string], string][] = [
    ['Câu nào viết ĐÚNG ngữ pháp?', 'She speaks English more fluently than I do.', ['She speaks English fluentlier than I do.', 'She speaks English more fluent than I do.', 'She speaks English fluently than I do.'], 'So sánh hơn của trạng từ dài "fluently": "more fluently".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'While I was walking to school, I saw an accident.', ['While I walked to school, I was seeing an accident.', 'When I was walking to school, I was seeing an accident.', 'While I walking to school, I saw an accident.'], '"see" là động từ trạng thái, hành động cắt ngang dùng Quá khứ đơn "saw".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'He asked me whether I liked living in the city.', ['He asked me whether did I like living in the city.', 'He asked me whether I like living in the city.', 'He asked me that whether I liked living in the city.'], 'Câu hỏi gián tiếp Yes/No không đảo trợ động từ "did" và lùi thì "liked".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Unless you hurry, you will be late for the interview.', ['Unless you don\'t hurry, you will be late for the interview.', 'Unless you will hurry, you will be late for the interview.', 'If you hurry, you will be late for the interview.'], 'Không dùng "not" và không dùng "will" trong mệnh đề "Unless".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'The new science lab was built in 2023.', ['The new science lab built in 2023.', 'The new science lab were built in 2023.', 'The new science lab is built in 2023.'], 'Chủ ngữ số ít + quá khứ đơn bị động: "was built".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'We must submit our assignment by next Monday.', ['We must submit our assignment since next Monday.', 'We must submit our assignment for next Monday.', 'We must submit our assignment during next Monday.'], 'Hạn chót ("deadline") dùng giới từ "by".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'The Pacific Ocean is the largest ocean in the world.', ['Pacific Ocean is the largest ocean in the world.', 'A Pacific Ocean is the largest ocean in the world.', 'The Pacific Ocean is largest ocean in the world.'], 'Tên đại dương luôn dùng mạo từ "The".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'He said that he had visited Ha Long Bay the year before.', ['He said that he has visited Ha Long Bay the year before.', 'He said that he visits Ha Long Bay the year before.', 'He said that he will visit Ha Long Bay the year before.'], 'Lùi thì Hiện tại hoàn thành về Quá khứ hoàn thành ("had visited").'],
    ['Đọc đoạn ngắn: "If a fire breaks out, do not use the lift. Use the stairs instead." Khi có cháy cần làm gì?', 'Dùng cầu thang bộ thay vì thang máy.', ['Đi thang máy thật nhanh.', 'Mở hết cửa sổ để khói bay vào.', 'Đợi trong phòng kín không gọi ai.'], '"Use the stairs instead" = dùng cầu thang bộ.'],
    ['Đọc đoạn ngắn: "Online shopping is convenient, but you cannot try on clothes before buying." Nhược điểm của mua sắm trực tuyến là gì?', 'Không thể thử quần áo trước khi mua.', ['Không thể xem giá tiền.', 'Phải xếp hàng dài ngoài trời.', 'Không giao hàng tận nhà.'], '"cannot try on clothes before buying".'],
    ['Đọc đoạn ngắn: "Many ethnic minority groups in Viet Nam wear colorful handmade costumes during festivals." Họ mặc trang phục truyền thống khi nào?', 'Trong các dịp lễ hội.', ['Chỉ khi đi ngủ.', 'Chỉ khi trời mưa.', 'Chỉ khi đi bơi.'], '"during festivals".'],
    ['Đọc đoạn ngắn: "A flood warning has been issued for the coastal areas. Residents are advised to move to higher ground." Người dân nên làm gì?', 'Di chuyển lên vùng đất cao hơn.', ['Ra gần bờ biển để xem sóng.', 'Ở yên dưới tầng hầm.', 'Mở cửa hàng sát bờ sông.'], '"move to higher ground".'],
    ['Đọc đoạn ngắn: "Teenagers often face peer pressure when choosing clothes or hobbies." Cụm "peer pressure" ám chỉ điều gì?', 'Áp lực từ bạn bè cùng trang lứa.', ['Áp lực từ thời tiết xấu.', 'Áp lực do thiếu ngủ.', 'Áp lực từ máy tính hỏng.'], '"peer pressure" là áp lực đồng trang lứa.'],
    ['Đọc đoạn ngắn: "Unlike text messages, video calls allow people to see each other\'s facial expressions." Ưu điểm của gọi video là gì?', 'Nhìn thấy được biểu cảm khuôn mặt của nhau.', ['Không cần kết nối mạng.', 'Chỉ gửi được chữ viết.', 'Không nghe được giọng nói.'], '"see each other\'s facial expressions".'],
    ['Đọc đoạn ngắn: "Recycling one ton of paper saves about 17 mature trees." Tái chế 2 tấn giấy cứu được khoảng bao nhiêu cây?', 'Khoảng 34 cây trưởng thành.', ['Khoảng 17 cây trưởng thành.', 'Khoảng 20 cây trưởng thành.', 'Khoảng 51 cây trưởng thành.'], '17 x 2 = 34 cây trưởng thành.']
  ]
  for (const er of errorsAndReading8) out.push(er)

  // 60 câu ngữ pháp, từ vựng & cấu trúc nâng cao Lớp 8
  const extraHard8: readonly [string, string, [string, string, string], string][] = [
    ['Chọn từ đúng: "___ the weather was foggy, the plane landed safely."', 'Although', ['Despite', 'In spite of', 'Because of'], 'Trước mệnh đề dùng "Although".'],
    ['Chọn từ đúng: "She passed the test easily ___ she studied hard every day."', 'because', ['so', 'although', 'unless'], 'Chỉ nguyên nhân dùng "because".'],
    ['Chọn từ đúng: "He apologized ___ being late for the meeting."', 'for', ['to', 'about', 'at'], '"apologize for + V-ing".'],
    ['Chọn từ đúng: "She congratulated me ___ winning the science contest."', 'on', ['for', 'about', 'with'], '"congratulate sb on + V-ing".'],
    ['Chọn từ đúng: "The rescue team succeeded ___ finding the lost hikers."', 'in', ['on', 'at', 'for'], '"succeed in + V-ing".'],
    ['Chọn từ đúng: "They prevented the children ___ playing near the river."', 'from', ['to', 'for', 'of'], '"prevent sb from + V-ing".'],
    ['Chọn từ đúng: "She insisted ___ paying for the coffee."', 'on', ['in', 'at', 'of'], '"insist on + V-ing".'],
    ['Chọn từ đúng: "I\'m sorry, I didn\'t mean ___ your feelings."', 'to hurt', ['hurting', 'hurt', 'hurts'], '"mean to V" nghĩa là cố ý làm gì.'],
    ['Chọn từ đúng: "My parents always encourage me ___ new things."', 'to try', ['trying', 'try', 'tried'], '"encourage sb to V".'],
    ['Chọn từ đúng: "He warned us ___ swim in the deep river."', 'not to', ['to not', 'don\'t', 'no'], '"warn sb not to V".'],
    ['Chọn từ đúng: "It\'s no use ___ about the spilt milk."', 'crying', ['cry', 'to cry', 'cried'], 'Thành ngữ "It\'s no use + V-ing".'],
    ['Chọn từ đúng: "She is busy ___ for her final exams."', 'preparing', ['prepare', 'to prepare', 'prepared'], '"be busy + V-ing".'],
    ['Chọn từ đúng: "I can\'t stand ___ in a noisy room."', 'studying', ['study', 'to study', 'studied'], '"can\'t stand + V-ing".'],
    ['Chọn từ đúng: "This book is well worth ___."', 'reading', ['read', 'to read', 'reads'], '"be worth + V-ing".'],
    ['Chọn từ đúng: "He has difficulty ___ English pronunciation."', 'learning', ['learn', 'to learn', 'learned'], '"have difficulty (in) + V-ing".'],
    ['Chọn từ đúng: "Let\'s stop ___ a rest; we\'ve walked for two hours."', 'to take', ['taking', 'take', 'took'], '"stop to V" = dừng lại để làm việc khác.'],
    ['Chọn từ đúng: "He stopped ___ two years ago for his health."', 'smoking', ['to smoke', 'smoke', 'smoked'], '"stop + V-ing" = từ bỏ hẳn một thói quen.'],
    ['Chọn từ đúng: "Remember ___ the door when you leave."', 'to lock', ['locking', 'lock', 'locked'], '"remember to V" = nhớ phải làm gì (chưa làm).'],
    ['Chọn từ đúng: "I remember ___ him at the conference last year."', 'meeting', ['to meet', 'meet', 'met'], '"remember + V-ing" = nhớ đã làm gì rồi.'],
    ['Chọn từ đúng: "Try ___ the app again if it doesn\'t open."', 'restarting', ['restart', 'to restarted', 'restarted'], '"try + V-ing" = thử làm một cách nào đó.'],
    ['Chọn từ đúng: "Please speak ___ so that we can understand."', 'more slowly', ['slowlier', 'slow', 'most slowly'], 'So sánh hơn của trạng từ "slowly".'],
    ['Chọn từ đúng: "She writes ___ than anyone else in the class."', 'more neatly', ['neatlier', 'neater', 'most neatly'], 'So sánh hơn của trạng từ "neatly".'],
    ['Chọn từ đúng: "They danced ___ in the final round."', 'more gracefully', ['gracefullier', 'graceful', 'most gracefully'], 'So sánh hơn của trạng từ "gracefully".'],
    ['Chọn từ đúng: "He reacted ___ to the emergency than before."', 'more calmly', ['calmlier', 'calm', 'most calmly'], 'So sánh hơn của trạng từ "calmly".'],
    ['Chọn từ đúng: "The machine works ___ after being repaired."', 'more efficiently', ['efficientlier', 'efficient', 'most efficiently'], 'So sánh hơn của trạng từ "efficiently".'],
    ['Chọn từ đúng: "What is the noun form of \'erupt\'?"', 'eruption', ['eruptive', 'erupted', 'erupting'], 'Danh từ của "erupt" là "eruption".'],
    ['Chọn từ đúng: "What is the noun form of \'destroy\'?"', 'destruction', ['destructive', 'destroyed', 'destroying'], 'Danh từ của "destroy" là "destruction".'],
    ['Chọn từ đúng: "What is the noun form of \'predict\'?"', 'prediction', ['predictable', 'predicted', 'predicting'], 'Danh từ của "predict" là "prediction".'],
    ['Chọn từ đúng: "What is the noun form of \'communicate\'?"', 'communication', ['communicative', 'communicated', 'communicating'], 'Danh từ của "communicate" là "communication".'],
    ['Chọn từ đúng: "What is the noun form of \'invent\'?"', 'invention', ['inventive', 'invented', 'inventing'], 'Danh từ chỉ phát minh của "invent" là "invention".'],
    ['Chọn từ đúng: "What is the adjective form of \'tradition\'?"', 'traditional', ['traditionally', 'traditions', 'tradition'], 'Tính từ của "tradition" là "traditional".'],
    ['Chọn từ đúng: "What is the adjective form of \'nature\'?"', 'natural', ['naturally', 'natures', 'nature'], 'Tính từ của "nature" là "natural".'],
    ['Chọn từ đúng: "What is the adjective form of \'convenience\'?"', 'convenient', ['conveniently', 'inconvenience', 'conveniences'], 'Tính từ của "convenience" là "convenient".'],
    ['Chọn từ đúng: "What is the adjective form of \'comfort\'?"', 'comfortable', ['comfortably', 'comforts', 'uncomfort'], 'Tính từ của "comfort" là "comfortable".'],
    ['Chọn từ đúng: "What is the adjective form of \'environment\'?"', 'environmental', ['environmentally', 'environments', 'environment'], 'Tính từ của "environment" là "environmental".'],
    ['Chọn từ đúng: "What is the opposite of \'rural\' (nông thôn)?"', 'urban', ['local', 'peaceful', 'natural'], 'Trái nghĩa với "rural" (nông thôn) là "urban" (đô thị).'],
    ['Chọn từ đúng: "What is the opposite of \'generous\'?"', 'stingy', ['kind', 'helpful', 'friendly'], 'Trái nghĩa với hào phóng ("generous") là keo kiệt ("stingy").'],
    ['Chọn từ đúng: "What is the opposite of \'ancient\'?"', 'modern', ['traditional', 'historic', 'old'], 'Trái nghĩa với cổ đại ("ancient") là hiện đại ("modern").'],
    ['Chọn từ đúng: "What is the opposite of \'temporary\'?"', 'permanent', ['short', 'quick', 'simple'], 'Trái nghĩa với tạm thời ("temporary") là lâu dài ("permanent").'],
    ['Chọn từ đúng: "What is the opposite of \'save\' (electricity/water)?"', 'waste', ['reduce', 'reuse', 'recycle'], 'Trái nghĩa với tiết kiệm ("save") là lãng phí ("waste").'],
    ['Chọn từ đúng: "The festival is celebrated ___ honor of the village founder."', 'in', ['on', 'at', 'for'], 'Cụm cố định "in honor of" (để tôn vinh).'],
    ['Chọn từ đúng: "Don\'t throw rubbish into the river; it\'s harmful ___ fish."', 'to', ['at', 'in', 'on'], '"harmful to" (có hại cho).'],
    ['Chọn từ đúng: "He is responsible ___ organizing the online meeting."', 'for', ['to', 'with', 'at'], '"be responsible for + V-ing".'],
    ['Chọn từ đúng: "This shop specializes ___ handmade pottery."', 'in', ['on', 'at', 'for'], '"specialize in" (chuyên về).'],
    ['Chọn từ đúng: "The price of this laptop is reasonable, so it fits my ___."', 'budget', ['disaster', 'custom', 'battery'], '"fit one\'s budget" (vừa túi tiền/ngân sách).'],
    ['Chọn từ đúng: "You can pay in cash or ___ credit card."', 'by', ['in', 'with', 'on'], '"by credit card" (trả bằng thẻ tín dụng).'],
    ['Chọn từ đúng: "Do you prefer paying ___ cash or online?"', 'in', ['by', 'on', 'at'], '"in cash" (trả bằng tiền mặt).'],
    ['Chọn từ đúng: "Please scan the QR ___ to make the payment."', 'code', ['bill', 'sale', 'tag'], 'Mã QR là "QR code".'],
    ['Chọn từ đúng: "Before buying a phone, check the warranty and customer ___."', 'reviews', ['eruptions', 'customs', 'droughts'], 'Đánh giá của khách hàng là "customer reviews".'],
    ['Chọn từ đúng: "Many endangered species are protected in national ___."', 'parks', ['malls', 'markets', 'cinemas'], 'Vườn quốc gia là "national parks".'],
    ['Chọn từ đúng: "Global warming is causing ice caps to ___."', 'melt', ['freeze', 'erupt', 'bargain'], 'Băng tan là "ice caps melt".'],
    ['Chọn từ đúng: "Air pollution leads ___ serious respiratory diseases."', 'to', ['for', 'with', 'at'], '"lead to" (dẫn đến).'],
    ['Chọn từ đúng: "Everyone should contribute ___ protecting the planet."', 'to', ['for', 'with', 'in'], '"contribute to + V-ing".'],
    ['Chọn từ đúng: "Astronauts float in space because there is no ___."', 'gravity', ['oxygen', 'light', 'water'], 'Không trọng lực ("no gravity") làm phi hành gia lơ lửng.'],
    ['Chọn từ đúng: "Mars is often called the Red ___."', 'Planet', ['Star', 'Galaxy', 'Comet'], 'Sao Hỏa là Hành tinh Đỏ ("the Red Planet").'],
    ['Chọn từ đúng: "The Milky Way is the ___ that contains our Solar System."', 'galaxy', ['planet', 'comet', 'moon'], 'Dải Ngân Hà là thiên hà ("galaxy").'],
    ['Chọn từ đúng: "Do you think intelligent life exists on other ___?"', 'planets', ['storms', 'floods', 'receipts'], 'Các hành tinh khác ("other planets").'],
    ['Chọn từ đúng: "A ___ helps doctors identify patients using fingerprints or iris scans."', 'biometric system', ['windmill', 'lantern', 'receipt'], 'Hệ thống sinh trắc học là "biometric system".'],
    ['Chọn từ đúng: "Smart watches can ___ your heart rate and daily steps."', 'monitor', ['erupt', 'bargain', 'destroy'], 'Theo dõi chỉ số là "monitor".'],
    ['Chọn từ đúng: "In 2050, students might learn using ___ reality headsets."', 'virtual', ['traditional', 'ancient', 'single-use'], 'Thực tế ảo là "virtual reality".'],
    ['Chuyển sang bị động: "Someone stole my bicycle yesterday."', 'My bicycle was stolen yesterday.', ['My bicycle is stolen yesterday.', 'My bicycle stole yesterday.', 'My bicycle were stolen yesterday.'], 'Quá khứ đơn bị động số ít: "was stolen".'],
    ['Chuyển sang bị động: "Farmers grow coffee in the Central Highlands."', 'Coffee is grown in the Central Highlands.', ['Coffee are grown in the Central Highlands.', 'Coffee was grown in the Central Highlands.', 'Coffee is growing in the Central Highlands.'], 'Hiện tại đơn bị động với danh từ không đếm được: "is grown".'],
    ['Chuyển sang gián tiếp: "We are staying at a resort," they told us.', 'They told us they were staying at a resort.', ['They told us they are staying at a resort.', 'They told us they stayed at a resort.', 'They told us they will stay at a resort.'], 'Lùi thì Hiện tại tiếp diễn ("are staying") về Quá khứ tiếp diễn ("were staying").'],
    ['Chuyển sang gián tiếp: "Can you speak Spanish?" he asked me.', 'He asked me if I could speak Spanish.', ['He asked me if can I speak Spanish.', 'He asked me if I can speak Spanish.', 'He asked me that I could speak Spanish.'], 'Câu hỏi Yes/No với "Can" lùi thành "if + S + could".'],
    ['Chọn từ đúng: "We won\'t be able to enter the stadium ___ we have tickets."', 'unless', ['if', 'because', 'so'], '"unless" = nếu không có vé thì không vào được.'],
    ['Chọn từ đúng: "The tornado moved ___ than the weather forecast predicted."', 'more quickly', ['quicklier', 'quick', 'most quickly'], 'So sánh hơn của trạng từ "quickly" là "more quickly".'],
    ['Chọn từ đúng: "Wait here ___ the rain stops."', 'until', ['by', 'since', 'for'], '"until" nghĩa là cho đến khi mưa tạnh.'],
    ['Chọn từ đúng: "The new hospital will be completed ___ December."', 'by', ['since', 'for', 'during'], '"by + mốc thời gian" chỉ hạn chót hoàn thành.'],
    ['Chọn từ đúng: "Don\'t forget to ___ up your data before resetting the phone."', 'back', ['turn', 'give', 'cut'], '"back up data" nghĩa là sao lưu dữ liệu.']
  ]
  for (const eh of extraHard8) out.push(eh)

  return out
}

export const questions = buildTiengAnhGrade(8, {
  easy: buildEasy(),
  medium: buildMedium(),
  hard: buildHard()
})
