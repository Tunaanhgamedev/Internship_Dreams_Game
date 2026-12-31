import { buildTiengAnhGrade, type TiengAnhTuple } from './helpers'

// Lớp 7 (GDPT 2018 - Global Success): Động từ chỉ sở thích (+ V-ing), Câu đơn & Lượng từ (a few/a little/a lot of),
// So sánh (as...as / different from / the same as), Used to, Khoảng cách với It,
// Liên từ tương phản (Although / Though / However / Despite / In spite of), Tương lai tiếp diễn, Năng lượng tái tạo & Giao thông.

const VOCAB_HOBBIES_HEALTH: readonly [string, string, string][] = [
  ['sưu tầm đồng xu', 'collecting coins', 'making models/gardening/horse riding'],
  ['làm mô hình', 'making models', 'collecting dolls/gardening/birdwatching'],
  ['làm vườn', 'gardening', 'cycling/ice skating/arranging flowers'],
  ['cắm hoa', 'arranging flowers', 'gardening/making pottery/birdwatching'],
  ['chụp ảnh', 'taking photos', 'collecting stamps/doing judo/skating'],
  ['làm gốm', 'making pottery', 'making models/gardening/camping'],
  ['chơi đàn ghi-ta', 'playing the guitar', 'playing chess/collecting coins/swimming'],
  ['cháy nắng', 'sunburn', 'chapped lips/acne/flu'],
  ['môi nứt nẻ', 'chapped lips', 'sunburn/allergy/fever'],
  ['mụn trứng cá', 'acne', 'sunburn/obesity/flu'],
  ['căn bệnh dị ứng', 'allergy', 'acne/chapped lips/backache'],
  ['bệnh cúm', 'flu', 'sunburn/acne/allergy'],
  ['béo phì', 'obesity', 'allergy/flu/sunburn'],
  ['tình nguyện viên', 'volunteer', 'homeless/elderly/orphan'],
  ['người vô gia cư', 'homeless people', 'elderly people/disabled people/volunteers'],
  ['người cao tuổi', 'elderly people', 'homeless people/children/volunteers']
]

const VOCAB_ARTS_TRAFFIC: readonly [string, string, string][] = [
  ['nhà soạn nhạc', 'composer', 'painter/actor/dancer'],
  ['họa sĩ', 'painter', 'composer/musician/sculptor'],
  ['nhà điêu khắc', 'sculptor', 'composer/painter/singer'],
  ['nhạc cụ', 'musical instrument', 'water puppetry/painting/portrait'],
  ['múa rối nước', 'water puppetry', 'folk music/modern art/portrait'],
  ['bức chân dung', 'portrait', 'landscape/composer/museum'],
  ['phòng trưng bày nghệ thuật', 'art gallery', 'cinema/concert hall/theatre'],
  ['tắc nghẽn giao thông', 'traffic jam', 'traffic light/road sign/zebra crossing'],
  ['vạch kẻ đường cho người đi bộ', 'zebra crossing', 'cycle lane/pavement/flyover'],
  ['làn đường dành cho xe đạp', 'cycle lane', 'zebra crossing/pavement/traffic jam'],
  ['vỉa hè', 'pavement', 'roadway/highway/zebra crossing'],
  ['biển báo giao thông', 'road sign', 'traffic jam/speed limit/helmet'],
  ['giới hạn tốc độ', 'speed limit', 'road sign/traffic jam/cycle lane'],
  ['dây an toàn', 'seatbelt', 'helmet/pavement/road sign']
]

const VOCAB_ENERGY_FESTIVALS: readonly [string, string, string][] = [
  ['năng lượng tái tạo', 'renewable energy', 'fossil fuel/coal/natural gas'],
  ['nhiên liệu hóa thạch', 'fossil fuel', 'solar energy/wind energy/hydro energy'],
  ['năng lượng gió', 'wind energy', 'coal/oil/natural gas'],
  ['thủy điện', 'hydro energy', 'solar energy/wind energy/nuclear energy'],
  ['năng lượng hạt nhân', 'nuclear energy', 'wind energy/solar energy/hydro energy'],
  ['tiết kiệm điện', 'save electricity', 'waste energy/pollute water/cut trees'],
  ['phương tiện không người lái', 'driverless car', 'bullet train/sky safety system/bicycle'],
  ['tàu cao tốc', 'bullet train', 'driverless car/flying car/ferry'],
  ['màn trình diễn pháo hoa', 'fireworks display', 'parade/lantern/costume'],
  ['đoàn diễu hành', 'parade', 'fireworks/costume/feast'],
  ['chiếc đèn lồng', 'lantern', 'costume/parade/mask'],
  ['bữa tiệc lớn', 'feast', 'lantern/parade/fireworks']
]

function buildEasy(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Động từ "detest" (ghét cay ghét đắng) thường đi với dạng động từ nào theo sau?', 'V-ing', ['to V', 'bare infinitive', 'V-ed'], 'Các động từ chỉ sự yêu/ghét (love, enjoy, hate, detest) theo sau là V-ing.'],
    ['Động từ "adore" (rất yêu thích) theo sau là dạng động từ nào?', 'V-ing', ['V-ed', 'V-s', 'bare infinitive'], '"adore + V-ing" diễn tả rất thích làm gì.'],
    ['Từ "non-renewable" trong "non-renewable energy" nghĩa là gì?', 'không thể tái tạo', ['có thể tái tạo', 'miễn phí', 'sạch sẽ'], '"non-renewable" nghĩa là không thể tái tạo (than đá, dầu mỏ, khí đốt).'],
    ['Nguồn năng lượng nào sau đây là KHÔNG thể tái tạo?', 'Coal (than đá)', ['Solar energy', 'Wind energy', 'Hydro energy'], 'Than đá là nhiên liệu hóa thạch không thể tái tạo.'],
    ['Từ "eco-friendly" có nghĩa là gì?', 'thân thiện với môi trường', ['gây ô nhiễm', 'đắt đỏ', 'nguy hiểm'], '"eco-friendly" nghĩa là thân thiện với môi trường.'],
    ['Từ "convenient" có nghĩa là gì?', 'thuận tiện', ['bất tiện', 'nguy hiểm', 'nhàm chán'], '"convenient" là thuận tiện, tiện lợi.'],
    ['Từ "crowded" khi nói về thành phố nghĩa là gì?', 'đông đúc', ['vắng vẻ', 'yên tĩnh', 'rộng rãi'], '"crowded" nghĩa là đông đúc.'],
    ['Từ "spacious" khi nói về ngôi nhà nghĩa là gì?', 'rộng rãi, thoáng đãng', ['chật chội', 'cũ kỹ', 'tối tăm'], '"spacious" nghĩa là rộng rãi.'],
    ['Từ "documentary" chỉ thể loại phim nào?', 'phim tài liệu', ['phim kinh dị', 'phim hoạt hình', 'phim viễn tưởng'], '"documentary" là phim tài liệu.'],
    ['Từ "horror film" chỉ thể loại phim nào?', 'phim kinh dị', ['phim hài', 'phim khoa học viễn tưởng', 'phim tài liệu'], '"horror film" là phim kinh dị.'],
    ['Từ "science fiction" (sci-fi) chỉ thể loại phim nào?', 'phim khoa học viễn tưởng', ['phim hài', 'phim hành động', 'phim tài liệu'], '"sci-fi" là phim khoa học viễn tưởng.'],
    ['Từ "moving" khi nhận xét về bộ phim nghĩa là gì?', 'cảm động', ['nhàm chán', 'đáng sợ', 'hài hước'], '"moving" nghĩa là cảm động, xúc động.'],
    ['Từ "gripping" khi nhận xét về bộ phim nghĩa là gì?', 'lôi cuốn, hấp dẫn', ['nhàm chán', 'khó hiểu', 'chậm chạp'], '"gripping" nghĩa là rất hấp dẫn, lôi cuốn.'],
    ['Từ "hilarious" khi nhận xét về phim hài nghĩa là gì?', 'vui nhộn, hài hước', ['buồn tẻ', 'đáng sợ', 'nghiêm túc'], '"hilarious" nghĩa là cực kỳ hài hước.'],
    ['Từ "plot" khi nói về một bộ phim nghĩa là gì?', 'cốt truyện', ['diễn viên', 'kết thúc', 'bối cảnh'], '"plot" là cốt truyện.'],
    ['Từ "pedestrian" trên đường phố nghĩa là ai?', 'người đi bộ', ['tài xế', 'cảnh sát giao thông', 'người đi xe đạp'], '"pedestrian" là người đi bộ.']
  ]

  for (const [vi, en, wrongStr] of VOCAB_HOBBIES_HEALTH) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Từ/cụm từ tiếng Anh nào có nghĩa là "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const hhVi = VOCAB_HOBBIES_HEALTH.map(x => x[0])
  for (let i = 0; i < VOCAB_HOBBIES_HEALTH.length; i++) {
    const [vi, en] = VOCAB_HOBBIES_HEALTH[i]
    out.push([`Từ/cụm từ "${en}" trong tiếng Việt nghĩa là gì?`, vi, [hhVi[(i + 1) % 16], hhVi[(i + 2) % 16], hhVi[(i + 3) % 16]], `"${en}" nghĩa là ${vi}.`])
  }

  for (const [vi, en, wrongStr] of VOCAB_ARTS_TRAFFIC) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Thuật ngữ tiếng Anh nào chỉ "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const atVi = VOCAB_ARTS_TRAFFIC.map(x => x[0])
  for (let i = 0; i < VOCAB_ARTS_TRAFFIC.length; i++) {
    const [vi, en] = VOCAB_ARTS_TRAFFIC[i]
    out.push([`Thuật ngữ "${en}" có nghĩa là gì?`, vi, [atVi[(i + 1) % 14], atVi[(i + 2) % 14], atVi[(i + 3) % 14]], `"${en}" nghĩa là ${vi}.`])
  }

  for (const [vi, en, wrongStr] of VOCAB_ENERGY_FESTIVALS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Cụm từ tiếng Anh nào nghĩa là "${vi}"?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const efVi = VOCAB_ENERGY_FESTIVALS.map(x => x[0])
  for (let i = 0; i < VOCAB_ENERGY_FESTIVALS.length; i++) {
    const [vi, en] = VOCAB_ENERGY_FESTIVALS[i]
    out.push([`Cụm từ "${en}" trong tiếng Việt nghĩa là gì?`, vi, [efVi[(i + 1) % 12], efVi[(i + 2) % 12], efVi[(i + 3) % 12]], `"${en}" nghĩa là ${vi}.`])
  }

  return out
}

function buildMedium(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // Comparisons: as...as, the same as, different from
    ['Hoàn thành câu: "My hobby is the same ___ my brother\'s."', 'as', ['from', 'than', 'with'], 'Cấu trúc cố định: "the same (N) as...".'],
    ['Hoàn thành câu: "Vietnamese food is different ___ Western food."', 'from', ['as', 'than', 'of'], 'Cấu trúc cố định: "different from".'],
    ['Hoàn thành câu: "This book is not ___ interesting as the one I read last week."', 'as', ['than', 'more', 'most'], 'So sánh không bằng: "not as + adj + as".'],
    ['Hoàn thành câu: "He plays the piano as ___ as his teacher."', 'well', ['good', 'better', 'best'], 'Bổ nghĩa cho động từ thường "plays" dùng trạng từ "well".'],
    ['Hoàn thành câu: "Her bag is the ___ color as mine."', 'same', ['different', 'like', 'similar'], 'Cấu trúc "the same + N + as".'],
    ['Hoàn thành câu: "The weather in Ha Noi is different ___ the weather in Ho Chi Minh City."', 'from', ['as', 'to', 'than'], '"different from" nghĩa là khác với.'],
    // Used to
    ['Hoàn thành câu: "There ___ be a cinema on this street, but now it is a supermarket."', 'used to', ['use to', 'is used to', 'using to'], '"used to + V" diễn tả thói quen/trạng thái đã từng có trong quá khứ.'],
    ['Hoàn thành câu: "Did you ___ walk to school when you were in primary school?"', 'use to', ['used to', 'using to', 'to use'], 'Trong câu hỏi với "Did", "used to" trở về nguyên thể "use to".'],
    ['Hoàn thành câu: "He didn\'t ___ like vegetables, but now he eats them every day."', 'use to', ['used to', 'uses to', 'using to'], 'Trong câu phủ định với "didn\'t", dùng "use to".'],
    ['Hoàn thành câu: "My father ___ smoke, but he gave it up five years ago."', 'used to', ['uses to', 'is used to', 'use to'], 'Thói quen đã bỏ trong quá khứ dùng "used to".'],
    // It (distance)
    ['Hoàn thành câu: "___ is about 2 kilometres from my house to the nearest park."', 'It', ['There', 'This', 'That'], 'Dùng chủ ngữ giả "It" để nói khoảng cách: "It is + khoảng cách + from... to...".'],
    ['Hoàn thành câu: "How ___ is it from your home to the library?" - "About 500 metres."', 'far', ['long', 'often', 'much'], 'Hỏi khoảng cách dùng "How far is it from... to...?"'],
    ['Hoàn thành câu: "It takes me 15 minutes ___ to school by bike."', 'to get', ['get', 'getting', 'got'], 'Cấu trúc "It takes (sb) + thời gian + to V".'],
    ['Hoàn thành câu: "How long does it ___ to travel from Ha Noi to Hue by train?"', 'take', ['takes', 'took', 'taking'], 'Sau "does it" dùng động từ nguyên thể "take".'],
    // Quantifiers & Likes
    ['Hoàn thành câu: "There is only ___ juice left in the bottle."', 'a little', ['a few', 'many', 'several'], '"juice" là danh từ không đếm được nên dùng "a little".'],
    ['Hoàn thành câu: "Only ___ students volunteered to clean the beach last Sunday."', 'a few', ['a little', 'much', 'less'], '"students" đếm được số nhiều nên dùng "a few".'],
    ['Hoàn thành câu: "She avoids ___ junk food because she wants to stay fit."', 'eating', ['eat', 'to eat', 'ate'], 'Động từ "avoid" luôn đi với V-ing ("eating").'],
    ['Hoàn thành câu: "My brother is fond ___ playing basketball after class."', 'of', ['in', 'on', 'at'], 'Cụm cố định "be fond of + V-ing".'],
    ['Hoàn thành câu: "Are you keen ___ learning to play the guitar?"', 'on', ['in', 'of', 'at'], 'Cụm cố định "be keen on + V-ing".'],
    ['Hoàn thành câu: "She hates ___ in a traffic jam every morning."', 'being stuck', ['be stuck', 'to stuck', 'stuck'], 'Sau "hate" dùng V-ing ("being stuck").']
  ]

  // 20 câu về động từ khuyết thiếu, câu hỏi Yes/No, câu hỏi đuôi nhẹ & thì Hiện tại hoàn thành / Quá khứ đơn
  const grammar7: readonly [string, string, [string, string, string], string][] = [
    ['Chọn từ đúng: "You ___ wear a helmet when riding a motorbike. It\'s the law."', 'must', ['might', 'could', 'needn\'t'], 'Quy định bắt buộc theo luật dùng "must".'],
    ['Chọn từ đúng: "Pedestrians ___ cross the road when the pedestrian light is red."', "mustn't", ['must', 'should', 'can'], 'Hành vi bị cấm nguy hiểm dùng "mustn\'t".'],
    ['Chọn từ đúng: "You ___ spend too much time playing video games."', "shouldn't", ['should', 'must', 'have to'], 'Lời khuyên không nên làm dùng "shouldn\'t".'],
    ['Chọn từ đúng: "We ___ turn off electrical appliances when we don\'t use them."', 'should', ["shouldn't", "mustn't", "can't"], 'Lời khuyên tích cực dùng "should".'],
    ['Chọn dạng đúng: "Last summer, our club ___ free books to rural children."', 'donated', ['donate', 'donates', 'donating'], '"Last summer" dùng thì quá khứ đơn "donated".'],
    ['Chọn dạng đúng: "We ___ a lot of trees along the river two weeks ago."', 'planted', ['plant', 'plants', 'planting'], '"two weeks ago" dùng quá khứ đơn "planted".'],
    ['Chọn dạng đúng: "At this time tomorrow, my family ___ to Da Nang."', 'will be flying', ['flew', 'flies', 'flying'], '"At this time tomorrow" là dấu hiệu thì Tương lai tiếp diễn ("will be + V-ing").'],
    ['Chọn dạng đúng: "At 9 a.m. next Monday, students ___ the science exam."', 'will be taking', ['took', 'take', 'are taking'], 'Thời điểm xác định ở tương lai dùng "will be taking".'],
    ['Chọn dạng đúng: "English ___ spoken in many countries around the world."', 'is', ['are', 'was', 'were'], 'Câu bị động Hiện tại đơn số ít: "is spoken".'],
    ['Chọn dạng đúng: "Wind power ___ used to produce clean electricity."', 'is', ['are', 'be', 'do'], 'Chủ ngữ không đếm được "Wind power" dùng "is used".'],
    ['Chọn từ đúng: "He studied very hard; ___, he passed the test with flying colours."', 'therefore', ['however', 'although', 'despite'], 'Chỉ kết quả đứng sau dấu chấm phẩy dùng "therefore" (do đó).'],
    ['Chọn từ đúng: "The ticket was expensive; ___, the concert was amazing."', 'however', ['therefore', 'because', 'so'], 'Chỉ sự tương phản đứng giữa dấu chấm phẩy và dấu phẩy dùng "however".'],
    ['Chọn từ đúng: "___ being tired, she finished volunteering at the nursing home."', 'Despite', ['Although', 'However', 'Because'], 'Trước cụm danh động từ "being tired" dùng "Despite".'],
    ['Chọn từ đúng: "___ he was tired, he finished volunteering."', 'Although', ['Despite', 'In spite of', 'However'], 'Trước mệnh đề "he was tired" dùng "Although".'],
    ['Chọn từ đúng: "In spite of ___ rain, they still went to the festival."', 'heavy', ['it was', 'it rained', 'heavily'], '"In spite of" theo sau là cụm danh từ ("heavy rain").'],
    ['Chọn giới từ đúng: "Always look left and right before walking ___ the street."', 'across', ['through', 'along', 'into'], 'Băng qua đường dùng "across the street".'],
    ['Chọn giới từ đúng: "People celebrate the Mid-Autumn Festival ___ the 15th day of the 8th lunar month."', 'on', ['in', 'at', 'by'], 'Trước một ngày cụ thể dùng giới từ "on".'],
    ['Chọn giới từ đúng: "We watched a brilliant fireworks display ___ New Year\'s Eve."', 'on', ['in', 'at', 'for'], 'Trước "New Year\'s Eve" dùng "on".'],
    ['Chọn từ đúng: "Don\'t eat too many ___ if you want to keep your teeth healthy."', 'sweets', ['vegetables', 'fruits', 'cereals'], 'Đồ ngọt ("sweets") hại răng.'],
    ['Chọn từ đúng: "Carrots and spinach are rich in ___."', 'vitamins', ['sugar', 'oil', 'salt'], 'Rau củ giàu vitamin.']
  ]
  for (const g of grammar7) out.push(g)

  // 28 câu từ vựng & hoàn thành câu thực tế Lớp 7
  const vocab7: readonly [string, string, [string, string, string], string][] = [
    ['"Water puppetry" is a traditional ___ art form in Viet Nam.', 'performing', ['industrial', 'scientific', 'agricultural'], 'Múa rối nước là nghệ thuật biểu diễn ("performing art").'],
    ['A ___ is a painting or drawing of a person\'s face.', 'portrait', ['landscape', 'sculpture', 'puppet'], 'Bức tranh chân dung là "portrait".'],
    ['When you get ___, your skin turns red and hurts after staying too long in the sun.', 'sunburn', ['flu', 'acne', 'obesity'], 'Cháy nắng là "sunburn".'],
    ['Using ___ bulbs helps households reduce their monthly electricity bills.', 'energy-saving', ['broken', 'expensive', 'heavy'], 'Bóng đèn tiết kiệm năng lượng là "energy-saving bulbs".'],
    ['Turning off lights before leaving the room is a simple way to save ___.', 'electricity', ['rubbish', 'traffic', 'pollution'], 'Tắt đèn giúp tiết kiệm điện ("electricity").'],
    ['___ energy comes from the heat inside the Earth.', 'Geothermal', ['Solar', 'Wind', 'Hydro'], 'Năng lượng địa nhiệt là "geothermal energy".'],
    ['___ energy is produced by moving water in rivers and dams.', 'Hydro', ['Solar', 'Wind', 'Nuclear'], 'Thủy điện là "hydro energy".'],
    ['Coal, oil, and natural gas are examples of ___ fuels.', 'fossil', ['renewable', 'solar', 'clean'], 'Than, dầu, khí tự nhiên là nhiên liệu hóa thạch ("fossil fuels").'],
    ['Fossil fuels are ___ because they will run out one day.', 'limited', ['unlimited', 'renewable', 'endless'], 'Nhiên liệu hóa thạch có hạn ("limited").'],
    ['Solar power is ___ because we can use it again and again.', 'renewable', ['limited', 'polluted', 'dangerous'], 'Năng lượng mặt trời tái tạo được ("renewable").'],
    ['A ___ car can drive itself without a human driver.', 'driverless', ['steam', 'pedal', 'wooden'], 'Xe không người lái là "driverless car".'],
    ['Always cross the street at the ___ crossing.', 'zebra', ['tiger', 'lion', 'horse'], 'Vạch kẻ đường cho người đi bộ là "zebra crossing".'],
    ['You shouldn\'t ride your bike on the ___ because it is for pedestrians.', 'pavement', ['cycle lane', 'roadway', 'highway'], 'Vỉa hè ("pavement") dành cho người đi bộ.'],
    ['Wait in the ___ until the traffic light turns green.', 'lane', ['sky', 'sea', 'roof'], 'Chờ trong làn đường quy định ("lane").'],
    ['Obeying traffic ___ helps reduce accidents.', 'rules', ['music', 'films', 'meals'], 'Tuân thủ luật lệ giao thông ("traffic rules").'],
    ['People wear colorful ___ during the carnival in Rio de Janeiro.', 'costumes', ['helmets', 'uniforms', 'seatbelts'], 'Trang phục lễ hội là "costumes".'],
    ['Children carry star-shaped ___ during the Mid-Autumn Festival.', 'lanterns', ['traffic signs', 'solar panels', 'instruments'], 'Đèn lồng ông sao là "lanterns".'],
    ['On Thanksgiving Day, families often share a big ___ with turkey.', 'feast', ['traffic jam', 'solar panel', 'portrait'], 'Bữa tiệc thịnh soạn là "feast".'],
    ['At the Tomato Festival (La Tomatina), people throw ___ at each other for fun.', 'tomatoes', ['apples', 'bananas', 'oranges'], 'Lễ hội La Tomatina ở Tây Ban Nha ném cà chua ("tomatoes").'],
    ['A ___ is a person who writes music.', 'composer', ['painter', 'actor', 'pilot'], 'Người sáng tác nhạc là nhạc sĩ ("composer").'],
    ['A ___ is a building where you can see paintings and sculptures.', 'gallery', ['stadium', 'airport', 'bakery'], 'Phòng trưng bày nghệ thuật là "art gallery".'],
    ['She is very ___ because she helps cook meals for homeless people every weekend.', 'kind-hearted', ['selfish', 'lazy', 'greedy'], 'Tốt bụng giúp người khó khăn là "kind-hearted".'],
    ['My school raises ___ to buy warm clothes for poor children.', 'funds', ['noise', 'rubbish', 'traffic'], '"raise funds" nghĩa là gây quỹ.'],
    ['We should eat a ___ diet with plenty of vegetables and less fat.', 'balanced', ['heavy', 'fast', 'sweet'], '"balanced diet" là chế độ ăn cân bằng.'],
    ['Doing regular ___ keeps your body strong and healthy.', 'exercise', ['homework', 'pollution', 'traffic'], '"do regular exercise" là tập thể dục đều đặn.'],
    ['Avoid reading in ___ light because it is bad for your eyes.', 'dim', ['bright', 'clean', 'fresh'], 'Ánh sáng mờ tối là "dim light".'],
    ['Wash your hands regularly to avoid catching the ___.', 'flu', ['sunburn', 'speed', 'traffic'], 'Rửa tay để phòng bệnh cúm ("flu").'],
    ['Taking a nap after lunch helps you feel more ___ in the afternoon.', 'energetic', ['tired', 'sick', 'sleepy'], '"energetic" nghĩa là tràn đầy năng lượng.']
  ]
  for (const v of vocab7) out.push(v)

  // 32 câu ngữ pháp & từ khác loại bổ sung (đảm bảo > 96)
  const extraMed7: readonly [string, string, [string, string, string], string][] = [
    ['Chọn từ khác loại: solar, wind, hydro, coal.', 'coal', ['solar', 'wind', 'hydro'], '"coal" không tái tạo, ba nguồn kia là năng lượng tái tạo.'],
    ['Chọn từ khác loại: sunburn, flu, allergy, volunteer.', 'volunteer', ['sunburn', 'flu', 'allergy'], '"volunteer" là tình nguyện viên, ba từ kia là vấn đề sức khỏe.'],
    ['Chọn từ khác loại: composer, painter, sculptor, gallery.', 'gallery', ['composer', 'painter', 'sculptor'], '"gallery" là địa điểm, ba từ kia là người làm nghệ thuật.'],
    ['Chọn từ khác loại: zebra crossing, pavement, cycle lane, portrait.', 'portrait', ['zebra crossing', 'pavement', 'cycle lane'], '"portrait" thuộc hội họa, ba từ kia thuộc giao thông.'],
    ['Chọn từ khác loại: comedy, sci-fi, documentary, festival.', 'festival', ['comedy', 'sci-fi', 'documentary'], '"festival" là lễ hội, ba từ kia là thể loại phim.'],
    ['Chọn từ đúng: "He prefers cycling ___ walking to school."', 'to', ['than', 'as', 'from'], 'Cấu trúc "prefer V-ing to V-ing".'],
    ['Chọn từ đúng: "There are ___ cars on the road today than yesterday."', 'more', ['much', 'less', 'a little'], '"cars" đếm được số nhiều nên so sánh hơn dùng "more".'],
    ['Chọn từ đúng: "We have ___ time than we thought, so let\'s finish quickly."', 'less', ['fewer', 'many', 'few'], '"time" không đếm được nên so sánh ít hơn dùng "less".'],
    ['Chọn từ đúng: "Big cities have ___ green spaces than villages."', 'fewer', ['less', 'much', 'little'], '"green spaces" đếm được số nhiều nên so sánh ít hơn dùng "fewer".'],
    ['Chọn từ đúng: "She donated her old books ___ the local library."', 'to', ['for', 'at', 'with'], '"donate something to someone/somewhere".'],
    ['Chọn từ đúng: "What does the sign \'No Entry\' mean?"', 'You must not go inside.', ['You must go inside.', 'You can park here.', 'You should turn right.'], '"No Entry" là cấm đi vào.'],
    ['Chọn từ đúng: "What does the sign \'School Ahead\' mean?"', 'Slow down because there is a school nearby.', ['Drive faster here.', 'Turn around immediately.', 'No bicycles allowed.'], '"School Ahead" cảnh báo có trường học phía trước, cần giảm tốc độ.'],
    ['Chọn từ đúng: "The film is so ___ that I fell asleep halfway through."', 'boring', ['bored', 'gripping', 'exciting'], 'Miêu tả bản chất bộ phim gây chán dùng tính từ đuôi "-ing": "boring".'],
    ['Chọn từ đúng: "I felt very ___ after watching the documentary about the ocean."', 'interested', ['interesting', 'bore', 'excite'], 'Miêu tả cảm xúc của người dùng tính từ đuôi "-ed": "interested".'],
    ['Chọn từ đúng: "That roller coaster ride was truly ___!"', 'frightening', ['frightened', 'frighten', 'fright'], 'Miêu tả vật/trải nghiệm gây sợ hãi dùng "frightening".'],
    ['Chọn từ đúng: "The children were ___ by the magician\'s tricks."', 'amazed', ['amazing', 'amaze', 'amazement'], 'Cảm xúc của bọn trẻ dùng "amazed".'],
    ['Chọn từ đúng: "Is ___ a lot of traffic during rush hour?"', 'there', ['it', 'this', 'that'], 'Nói về sự tồn tại dùng "Is there...?"'],
    ['Chọn từ đúng: "___ is 500 km from Ha Noi to Da Nang? No, it is more than 750 km."', 'It', ['There', 'That', 'This'], 'Nói khoảng cách dùng chủ ngữ giả "It".'],
    ['Chọn từ đúng: "Remember to ___ your seatbelt before the plane takes off."', 'fasten', ['open', 'break', 'drop'], '"fasten your seatbelt" nghĩa là thắt dây an toàn.'],
    ['Chọn từ đúng: "Public transport helps ___ traffic jams in big cities."', 'reduce', ['increase', 'create', 'pollute'], 'Giao thông công cộng giúp giảm ("reduce") tắc đường.'],
    ['Chọn từ đúng: "In the future, people will live in ___ houses powered by the sun."', 'eco-friendly', ['polluted', 'noisy', 'broken'], 'Nhà thân thiện môi trường là "eco-friendly houses".'],
    ['Chọn từ đúng: "He used to ___ afraid of the dark when he was a child."', 'be', ['was', 'is', 'being'], 'Sau "used to" luôn là động từ nguyên thể "be".'],
    ['Chọn từ đúng: "She ___ up early every day to go jogging."', 'gets', ['get', 'got', 'getting'], '"every day" ở hiện tại đơn với "She" dùng "gets".'],
    ['Chọn từ đúng: "They have ___ money to buy a new car."', 'enough', ['too', 'many', 'few'], '"enough" đứng trước danh từ ("enough money").'],
    ['Chọn từ đúng: "The music was ___ loud for us to sleep."', 'too', ['enough', 'such', 'many'], 'Cấu trúc "too + adj + (for sb) + to V".'],
    ['Chọn từ đúng: "She is old ___ to ride a bicycle to school."', 'enough', ['too', 'so', 'such'], '"enough" đứng sau tính từ ("old enough to V").'],
    ['Chọn từ đúng: "Let\'s take part ___ the charity run next weekend."', 'in', ['on', 'at', 'of'], 'Cụm cố định "take part in" (tham gia vào).'],
    ['Chọn từ đúng: "Our class picked ___ rubbish along the canal yesterday."', 'up', ['on', 'in', 'off'], 'Cụm động từ "pick up rubbish" (nhặt rác).'],
    ['Chọn từ đúng: "We are looking ___ to the summer festival."', 'forward', ['up', 'after', 'at'], '"look forward to" nghĩa là mong chờ.'],
    ['Chọn từ đúng: "Please turn ___ the TV; it\'s too loud."', 'down', ['up', 'on', 'over'], '"turn down" nghĩa là vặn nhỏ âm lượng.'],
    ['Chọn từ đúng: "Please turn ___ the radio; I can\'t hear the news."', 'up', ['down', 'off', 'out'], '"turn up" nghĩa là vặn to âm lượng.'],
    ['Chọn từ đúng: "She always looks ___ her younger brother when parents are away."', 'after', ['for', 'at', 'up'], '"look after" nghĩa là chăm sóc.']
  ]
  for (const e of extraMed7) out.push(e)

  return out
}

function buildHard(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // Contrast connectors: Although / Though / Despite / In spite of / However
    ['Chọn câu viết lại ĐÚNG cho: "Although it rained heavily, they went to the concert."', 'Despite the heavy rain, they went to the concert.', ['Despite it rained heavily, they went to the concert.', 'In spite of it rained heavily, they went to the concert.', 'However the heavy rain, they went to the concert.'], '"Although + clause" chuyển sang "Despite + noun phrase".'],
    ['Chọn câu viết lại ĐÚNG cho: "Despite being very young, she won the painting prize."', 'Although she was very young, she won the painting prize.', ['Although being very young, she won the painting prize.', 'However she was very young, she won the painting prize.', 'Because she was very young, she won the painting prize.'], '"Despite + V-ing" chuyển sang "Although + S + V".'],
    ['Chọn từ nối đúng: "___ the high cost, many people still buy electric cars."', 'In spite of', ['Although', 'Even though', 'However'], '"the high cost" là cụm danh từ nên dùng "In spite of".'],
    ['Chọn từ nối đúng: "He worked hard; ___, he couldn\'t finish the project on time."', 'however', ['despite', 'although', 'because'], 'Giữa hai câu/mệnh đề nối bằng dấu chấm phẩy và phẩy dùng "however".'],
    ['Chọn từ nối đúng: "___ she had a cold, she still attended the volunteer event."', 'Even though', ['Despite', 'In spite of', 'However'], 'Trước mệnh đề "she had a cold" dùng "Even though".'],
    ['Chọn câu viết lại ĐÚNG cho: "My bike is red. Your bike is blue."', 'My bike is different from yours.', ['My bike is the same as yours.', 'My bike is as red as yours.', 'My bike is not different from yours.'], 'Hai màu khác nhau dùng "different from".'],
    ['Chọn câu viết lại ĐÚNG cho: "Mai is 150 cm tall. Lan is 150 cm tall."', 'Mai is as tall as Lan.', ['Mai is taller than Lan.', 'Mai is different from Lan.', 'Mai is not as tall as Lan.'], 'Hai bạn cao bằng nhau dùng so sánh bằng "as tall as".'],
    ['Chọn câu viết lại ĐÚNG cho: "Rock music is more exciting than classical music."', 'Classical music is not as exciting as rock music.', ['Classical music is as exciting as rock music.', 'Rock music is not as exciting as classical music.', 'Classical music is more exciting than rock music.'], 'Đổi từ so sánh hơn sang so sánh không bằng.'],
    ['Chọn câu viết lại ĐÚNG cho: "What is the distance between Ha Noi and Hai Phong?"', 'How far is it from Ha Noi to Hai Phong?', ['How long is it from Ha Noi to Hai Phong?', 'How often is it from Ha Noi to Hai Phong?', 'How much is it from Ha Noi to Hai Phong?'], '"What is the distance..." = "How far is it from... to...?"'],
    ['Chọn câu viết lại ĐÚNG cho: "Nam went swimming every day last year, but now he doesn\'t."', 'Nam used to go swimming every day last year.', ['Nam uses to go swimming every day.', 'Nam is used to go swimming every day.', 'Nam used to going swimming every day.'], 'Thói quen quá khứ không còn ở hiện tại dùng "used to + V".'],
    // Future Continuous & Passive Voice
    ['Chọn dạng đúng: "Don\'t call me at 7 p.m. tonight. I ___ dinner with my family."', 'will be having', ['will have had', 'have', 'had'], 'Thời điểm cụ thể ở tương lai ("at 7 p.m. tonight") dùng Tương lai tiếp diễn.'],
    ['Chọn dạng đúng: "This time next week, we ___ on a beach in Phu Quoc."', 'will be relaxing', ['relaxed', 'relax', 'are relaxing'], '"This time next week" dùng Tương lai tiếp diễn "will be relaxing".'],
    ['Chọn dạng đúng: "In 2030, more electricity ___ from renewable sources."', 'will be generated', ['generated', 'is generating', 'generates'], 'Câu bị động tương lai: "will be + V3/ed" ("will be generated").'],
    ['Chọn dạng đúng: "Solar panels ___ installed on the school roof next month."', 'will be', ['will', 'are', 'were'], 'Bị động tương lai với "installed" cần "will be".'],
    ['Chọn dạng đúng: "The festival ___ celebrated in March every year."', 'is', ['are', 'was', 'were'], 'Bị động Hiện tại đơn với chủ ngữ số ít "The festival": "is celebrated".'],
    ['Chọn dạng đúng: "Over 500 lanterns ___ made by the students last week."', 'were', ['was', 'are', 'is'], 'Bị động Quá khứ đơn số nhiều "Over 500 lanterns": "were made".'],
    // Pronunciation & Stress (Grade 7)
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: energy, festival, gallery, pollution.', 'pollution', ['energy', 'festival', 'gallery'], '"pollution" nhấn âm 2; ba từ kia nhấn âm 1.'],
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: volunteer, afternoon, pioneer, traffic.', 'traffic', ['volunteer', 'afternoon', 'pioneer'], '"traffic" nhấn âm 1; ba từ kia nhấn âm 3.'],
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: amazing, exciting, interesting, delicious.', 'interesting', ['amazing', 'exciting', 'delicious'], '"interesting" nhấn âm 1; ba từ kia nhấn âm 2.'],
    ['Chọn từ có trọng âm KHÁC với các từ còn lại: recycle, reduce, reuse, solar.', 'solar', ['recycle', 'reduce', 'reuse'], '"solar" nhấn âm 1; ba từ kia nhấn âm 2.'],
    ['Chọn từ có phần gạch chân ("a") phát âm KHÁC: pavement, plane, station, traffic.', 'traffic', ['pavement', 'plane', 'station'], '"traffic" đọc /æ/, ba từ kia đọc /eɪ/.'],
    ['Chọn từ có phần gạch chân ("ea") phát âm KHÁC: bread, head, weather, clean.', 'clean', ['bread', 'head', 'weather'], '"clean" đọc /iː/, ba từ kia đọc /e/.']
  ]

  // 25 câu kiểm tra lỗi sai & đọc hiểu Lớp 7
  const errorsAndReading7: readonly [string, string, [string, string, string], string][] = [
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Despite the rain, they enjoyed the parade.', ['Despite of the rain, they enjoyed the parade.', 'Although the rain, they enjoyed the parade.', 'However the rain, they enjoyed the parade.'], '"Despite" không đi với "of" ("in spite of" mới có "of").'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'She prefers listening to music to watching TV.', ['She prefers listening to music than watching TV.', 'She prefers listen to music to watch TV.', 'She prefers listening to music more than watch TV.'], 'Cấu trúc "prefer V-ing to V-ing".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'It is about 4 kilometres from my house to the stadium.', ['There is about 4 kilometres from my house to the stadium.', 'It is about 4 kilometres between my house to the stadium.', 'It has about 4 kilometres from my house to the stadium.'], 'Dùng "It is + khoảng cách + from A to B".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'My grandfather used to ride a horse to work.', ['My grandfather use to ride a horse to work.', 'My grandfather used to riding a horse to work.', 'My grandfather was used to ride a horse to work.'], 'Thói quen quá khứ dùng "used to + bare infinitive".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'At 8 a.m. tomorrow, I will be attending an online workshop.', ['At 8 a.m. tomorrow, I will attending an online workshop.', 'At 8 a.m. tomorrow, I attended an online workshop.', 'At 8 a.m. tomorrow, I will be attend an online workshop.'], 'Tương lai tiếp diễn: "will be + V-ing".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'You should eat fewer sweets and more vegetables.', ['You should eat less sweets and more vegetables.', 'You should eat fewer sugar and more vegetables.', 'You should eat less sweets and much vegetables.'], '"sweets" đếm được số nhiều dùng "fewer".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'How many volunteers joined the clean-up day?', ['How much volunteers joined the clean-up day?', 'How many volunteer joined the clean-up day?', 'How little volunteers joined the clean-up day?'], '"volunteers" đếm được số nhiều dùng "How many".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Although he was tired, he helped his sister with her homework.', ['Although he was tired, but he helped his sister.', 'Despite he was tired, he helped his sister.', 'Because he was tired, so he helped his sister.'], 'Không dùng "but" cùng với "Although".'],
    ['Đọc đoạn ngắn: "Wind energy is clean and renewable, but it depends on the weather." Nhược điểm của năng lượng gió là gì?', 'Nó phụ thuộc vào thời tiết.', ['Nó gây ô nhiễm không khí nặng.', 'Nó sẽ cạn kiệt trong vài năm.', 'Nó không thể tạo ra điện.'], '"depends on the weather" nghĩa là phụ thuộc vào thời tiết.'],
    ['Đọc đoạn ngắn: "Over the last decade, our town has built three new cycle lanes to encourage cycling." Mục đích xây làn xe đạp là gì?', 'Khuyến khích người dân đi xe đạp.', ['Cấm người đi bộ ra đường.', 'Tăng số lượng ô tô cá nhân.', 'Giảm diện tích công viên.'], '"encourage cycling" nghĩa là khuyến khích việc đạp xe.'],
    ['Đọc đoạn ngắn: "The film got bad reviews from critics. However, audiences loved the funny scenes." Khán giả cảm nhận bộ phim thế nào?', 'Họ thích các cảnh quay hài hước.', ['Họ thấy bộ phim quá đáng sợ.', 'Họ bỏ về giữa chừng.', 'Họ chê diễn xuất kém.'], '"audiences loved the funny scenes".'],
    ['Đọc đoạn ngắn: "In 2025, our community group donated 200 warm jackets to mountain schools." Nhóm tình nguyện đã làm gì?', 'Quyên góp 200 áo ấm cho trường vùng núi.', ['Bán 200 áo ấm ở siêu thị.', 'Mua 200 quyển sách giáo khoa.', 'Xây dựng 200 phòng học mới.'], '"donated 200 warm jackets" là tặng 200 áo ấm.'],
    ['Đọc đoạn ngắn: "Unlike coal, solar power does not release harmful smoke into the air." Câu nào đúng?', 'Năng lượng mặt trời không thải khói độc hại.', ['Than đá sạch hơn năng lượng mặt trời.', 'Năng lượng mặt trời gây ô nhiễm không khí.', 'Than đá là năng lượng tái tạo.'], '"does not release harmful smoke" = không thải khói độc.'],
    ['Đọc đoạn ngắn: "La Tomatina takes place in Spain on the last Wednesday of August." Lễ hội diễn ra khi nào?', 'Thứ Tư cuối cùng của tháng Tám.', ['Ngày đầu tiên của tháng Tám.', 'Thứ Sáu cuối cùng của tháng Bảy.', 'Thứ Tư đầu tiên của tháng Chín.'], '"on the last Wednesday of August".'],
    ['Đọc đoạn ngắn: "Bullet trains can travel at over 300 km/h, making long trips much shorter." Tàu cao tốc có ưu điểm gì?', 'Di chuyển rất nhanh, rút ngắn thời gian.', ['Không cần đường ray.', 'Chạy hoàn toàn dưới nước.', 'Chậm hơn xe đạp.'], '"travel at over 300 km/h, making long trips much shorter".']
  ]
  for (const er of errorsAndReading7) out.push(er)

  // 55 câu trắc nghiệm nâng cao Lớp 7 (đảm bảo > 96 duy nhất)
  const extraHard7: readonly [string, string, [string, string, string], string][] = [
    ['Chọn đáp án đúng: "How long does it take to get to the airport?" - "About 40 minutes ___ car."', 'by', ['on', 'in', 'with'], 'Đi bằng ô tô nói chung dùng "by car".'],
    ['Chọn đáp án đúng: "She ___ go to the cinema with us last night because she had a fever."', "didn't", ["doesn't", "wasn't", "won't"], '"last night" dùng quá khứ đơn phủ định "didn\'t".'],
    ['Chọn đáp án đúng: "My diet has ___ sugar than it used to, so I feel healthier."', 'less', ['fewer', 'many', 'few'], '"sugar" không đếm được dùng "less".'],
    ['Chọn đáp án đúng: "There are ___ traffic jams now thanks to the new skytrain."', 'fewer', ['less', 'much', 'little'], '"traffic jams" đếm được số nhiều dùng "fewer".'],
    ['Chọn đáp án đúng: "Is hydro energy as clean ___ solar energy?"', 'as', ['than', 'from', 'to'], 'Cấu trúc so sánh bằng: "as ... as".'],
    ['Chọn đáp án đúng: "My painting is quite different ___ the original one."', 'from', ['as', 'than', 'with'], '"different from" là khác với.'],
    ['Chọn đáp án đúng: "He speaks English much more ___ than last year."', 'fluently', ['fluent', 'fluenter', 'fluentest'], 'So sánh hơn của trạng từ dài "fluently": "more fluently".'],
    ['Chọn đáp án đúng: "People should ___ energy by unplugging unused devices."', 'conserve', ['waste', 'pollute', 'destroy'], '"conserve energy" nghĩa là bảo tồn, tiết kiệm năng lượng.'],
    ['Chọn đáp án đúng: "___ the traffic was terrible, we arrived at the airport on time."', 'Although', ['Despite', 'In spite of', 'However'], 'Trước mệnh đề dùng "Although".'],
    ['Chọn đáp án đúng: "___ the terrible traffic, we arrived at the airport on time."', 'Despite', ['Although', 'Even though', 'However'], 'Trước cụm danh từ "the terrible traffic" dùng "Despite".'],
    ['Chọn đáp án đúng: "The festival was cancelled ___ the heavy storm."', 'because of', ['because', 'although', 'despite'], 'Chỉ nguyên nhân trước cụm danh từ dùng "because of".'],
    ['Chọn đáp án đúng: "The festival was cancelled ___ it stormed heavily."', 'because', ['because of', 'despite', 'however'], 'Chỉ nguyên nhân trước mệnh đề dùng "because".'],
    ['Chọn đáp án đúng: "What kind of film makes you laugh a lot?"', 'A comedy', ['A horror film', 'A documentary', 'A tragedy'], 'Phim hài ("comedy") gây cười.'],
    ['Chọn đáp án đúng: "What kind of film tells real facts about history or nature?"', 'A documentary', ['A comedy', 'A sci-fi film', 'An animation'], 'Phim tài liệu ("documentary") kể sự thật lịch sử/tự nhiên.'],
    ['Chọn đáp án đúng: "What kind of film is about aliens, robots, and the future?"', 'Science fiction', ['Romantic comedy', 'Historical drama', 'Documentary'], 'Phim khoa học viễn tưởng ("science fiction").'],
    ['Chọn đáp án đúng: "What is the noun form of \'perform\'?"', 'performance', ['performer', 'performing', 'performed'], 'Danh từ chỉ buổi biểu diễn của "perform" là "performance".'],
    ['Chọn đáp án đúng: "What is the noun form of \'pollute\'?"', 'pollution', ['polluted', 'polluting', 'polluter'], 'Danh từ chỉ sự ô nhiễm là "pollution".'],
    ['Chọn đáp án đúng: "What is the noun form of \'celebrate\'?"', 'celebration', ['celebrated', 'celebrating', 'celebrate'], 'Danh từ chỉ lễ kỷ niệm là "celebration".'],
    ['Chọn đáp án đúng: "What is the adjective form of \'energy\'?"', 'energetic', ['energetically', 'energize', 'energies'], 'Tính từ của "energy" là "energetic".'],
    ['Chọn đáp án đúng: "What is the adjective form of \'renew\'?"', 'renewable', ['renewal', 'renewed', 'renewing'], 'Tính từ chỉ khả năng tái tạo là "renewable".'],
    ['Chọn đáp án đúng: "What is the adjective form of \'danger\'?"', 'dangerous', ['dangerously', 'endanger', 'dangers'], 'Tính từ của "danger" là "dangerous".'],
    ['Chọn đáp án đúng: "What is the opposite of \'cheap\'?"', 'expensive', ['convenient', 'comfortable', 'fast'], 'Trái nghĩa với rẻ ("cheap") là đắt ("expensive").'],
    ['Chọn đáp án đúng: "What is the opposite of \'renewable\'?"', 'non-renewable', ['unrenewable', 'disrenewable', 'imrenewable'], 'Tiền tố phủ định của "renewable" là "non-renewable".'],
    ['Chọn đáp án đúng: "What is the opposite of \'safe\' on the road?"', 'dangerous', ['careful', 'polite', 'quiet'], 'Trái nghĩa với an toàn ("safe") là nguy hiểm ("dangerous").'],
    ['Chọn đáp án đúng: "Which sentence uses \'used to\' INCORRECTLY?"', 'He used to goes swimming every day.', ['He used to go swimming every day.', 'He didn\'t use to go swimming.', 'Did he use to go swimming?'], 'Sau "used to" phải là động từ nguyên thể "go", không phải "goes".'],
    ['Chọn đáp án đúng: "At 10 p.m. tonight, I ___ my favorite sci-fi movie."', 'will be watching', ['watch', 'watched', 'have watched'], 'Thời điểm xác định trong tương lai dùng "will be watching".'],
    ['Chọn đáp án đúng: "She enjoys ___ old postcards from different countries."', 'collecting', ['collect', 'to collect', 'collected'], 'Sau "enjoy" dùng V-ing ("collecting").'],
    ['Chọn đáp án đúng: "My dad hates ___ in long queues at the supermarket."', 'waiting', ['wait', 'waited', 'waits'], 'Sau "hate" dùng V-ing ("waiting").'],
    ['Chọn đáp án đúng: "He decided ___ the community garden project."', 'to join', ['joining', 'join', 'joined'], 'Sau "decide" dùng "to V" ("to join").'],
    ['Chọn đáp án đúng: "They promised ___ more trees next spring."', 'to plant', ['planting', 'plant', 'planted'], 'Sau "promise" dùng "to V" ("to plant").'],
    ['Chọn đáp án đúng: "Would you mind ___ the window? It\'s very hot."', 'opening', ['open', 'to open', 'opened'], 'Cấu trúc "Would you mind + V-ing?"'],
    ['Chọn đáp án đúng: "I\'m tired ___ playing computer games."', 'of', ['in', 'on', 'at'], 'Cụm cố định "be tired of" (chán ngấy).'],
    ['Chọn đáp án đúng: "She is good ___ painting landscapes."', 'at', ['in', 'on', 'of'], 'Cụm cố định "be good at + V-ing".'],
    ['Chọn đáp án đúng: "This energy source is not harmful ___ the environment."', 'to', ['for', 'with', 'at'], 'Cụm cố định "harmful to" (có hại cho).'],
    ['Chọn đáp án đúng: "Solar panels convert sunlight ___ electricity."', 'into', ['with', 'at', 'of'], 'Cụm từ "convert A into B" (chuyển đổi A thành B).'],
    ['Chọn đáp án đúng: "People depend heavily ___ fossil fuels."', 'on', ['in', 'at', 'of'], 'Cụm cố định "depend on" (phụ thuộc vào).'],
    ['Chọn đáp án đúng: "If we run ___ of oil, we will need more renewable energy."', 'out', ['off', 'up', 'down'], 'Cụm động từ "run out of" (cạn kiệt).'],
    ['Chọn đáp án đúng: "They set ___ a charity club to help homeless people."', 'up', ['off', 'in', 'down'], '"set up" nghĩa là thành lập.'],
    ['Chọn đáp án đúng: "Remember to put ___ your helmet before riding."', 'on', ['off', 'up', 'in'], '"put on" nghĩa là đội/mặc vào.'],
    ['Chọn đáp án đúng: "Take ___ your raincoat inside the house."', 'off', ['on', 'up', 'in'], '"take off" nghĩa là cởi ra.'],
    ['Chọn đáp án đúng: "He gave ___ junk food to lose weight."', 'up', ['in', 'on', 'off'], '"give up" nghĩa là từ bỏ.'],
    ['Chọn đáp án đúng: "Don\'t give ___! Keep practicing the violin."', 'up', ['out', 'in', 'away'], '"Don\'t give up!" nghĩa là đừng bỏ cuộc.'],
    ['Chọn đáp án đúng: "She looks ___ her grandmother every afternoon."', 'after', ['up', 'into', 'for'], '"look after" nghĩa là chăm sóc.'],
    ['Chọn đáp án đúng: "He is looking ___ his lost keys everywhere."', 'for', ['after', 'at', 'up'], '"look for" nghĩa là tìm kiếm.'],
    ['Chọn đáp án đúng: "Let\'s look ___ the new words in the dictionary."', 'up', ['after', 'for', 'at'], '"look up" nghĩa là tra cứu từ điển.'],
    ['Chọn đáp án đúng: "They called ___ the outdoor concert because of the storm."', 'off', ['up', 'on', 'in'], '"call off" nghĩa là hủy bỏ.'],
    ['Chọn đáp án đúng: "The plane took ___ on time despite the fog."', 'off', ['on', 'up', 'in'], '"take off" (máy bay) nghĩa là cất cánh.'],
    ['Chọn đáp án đúng: "What does \'ECO\' stand for in \'eco-friendly\'?"', 'ecological', ['economic', 'electrical', 'educational'], '"eco-" bắt nguồn từ "ecological" (thuộc sinh thái).'],
    ['Chọn đáp án đúng: "Which vehicle is the most eco-friendly for short trips?"', 'bicycle', ['motorbike', 'petrol car', 'truck'], 'Xe đạp ("bicycle") không phát thải khí nhà kính.'],
    ['Chọn đáp án đúng: "Which action helps reduce carbon footprint the most?"', 'Using public transport or cycling.', ['Driving alone every day.', 'Leaving lights on all night.', 'Buying more plastic items.'], 'Dùng phương tiện công cộng hoặc xe đạp giúp giảm dấu chân các-bon.'],
    ['Chọn đáp án đúng: "If you have a stomach ache, what should you do?"', 'Drink warm water and rest.', ['Eat spicy fast food.', 'Drink iced soda.', 'Run a marathon.'], 'Uống nước ấm và nghỉ ngơi.'],
    ['Chọn đáp án đúng: "The movie was a huge ___ because millions of people watched it."', 'success', ['failure', 'mistake', 'problem'], '"huge success" nghĩa là thành công vang dội.'],
    ['Chọn đáp án đúng: "Many critics gave the film a 5-star ___."', 'review', ['traffic', 'energy', 'lantern'], 'Bài đánh giá phim là "review".'],
    ['Chọn đáp án đúng: "A ___ is a short performance by dancers or singers."', 'show', ['traffic jam', 'solar panel', 'helmet'], 'Buổi biểu diễn là "show".'],
    ['Chọn đáp án đúng: "Children love watching ___ films with cartoon characters."', 'animated', ['horror', 'documentary', 'news'], 'Phim hoạt hình là "animated films".'],
    ['Chọn từ đúng: "What is the adjective form of \'comfort\'?"', 'comfortable', ['comfort', 'comfortably', 'comforts'], 'Tính từ của "comfort" là "comfortable".'],
    ['Chọn từ đúng: "What is the adjective form of \'health\'?"', 'healthy', ['healthily', 'healths', 'unhealth'], 'Tính từ của "health" là "healthy".'],
    ['Chọn từ đúng: "What is the adjective form of \'crowd\'?"', 'crowded', ['crowdly', 'crowds', 'crowding'], 'Tính từ của "crowd" là "crowded" (đông đúc).'],
    ['Chọn từ đúng: "What is the noun form of \'invent\'?"', 'invention', ['invented', 'inventing', 'inventive'], 'Danh từ chỉ phát minh của "invent" là "invention".'],
    ['Chọn từ đúng: "My father used to ___ a motorbike, but now he drives a car."', 'ride', ['rode', 'riding', 'rides'], 'Sau "used to" luôn dùng động từ nguyên thể "ride".'],
    ['Chọn từ đúng: "We ___ fewer fossil fuels if we use more solar power."', 'will burn', ['burned', 'burning', 'burns'], 'Điều kiện loại 1 mệnh đề chính dùng "will + V".'],
    ['Chọn từ đúng: "___ the heavy traffic, we arrived on time for the meeting."', 'In spite of', ['Although', 'Even though', 'However'], 'Trước cụm danh từ dùng "In spite of" hoặc "Despite".'],
    ['Chọn từ đúng: "The orchestra played ___ beautifully that the audience stood up."', 'so', ['such', 'too', 'enough'], 'Cấu trúc "so + adv + that + clause".'],
    ['Chọn từ đúng: "There are ___ seats left in the theatre; it is nearly full."', 'very few', ['very little', 'much', 'a lot'], '"seats" đếm được số nhiều nên dùng "very few".'],
    ['Chọn từ đúng: "Remember to switch ___ all fans before leaving the classroom."', 'off', ['on', 'up', 'in'], '"switch off" nghĩa là tắt thiết bị điện.'],
    ['Chọn từ đúng: "Riding a bike is ___ for the environment than driving a car."', 'better', ['good', 'best', 'more good'], 'So sánh hơn bất quy tắc của "good" là "better".'],
    ['Chọn từ đúng: "At 9 p.m. tomorrow, our team ___ the final match."', 'will be playing', ['played', 'plays', 'have played'], 'Thời điểm xác định trong tương lai dùng Tương lai tiếp diễn "will be playing".'],
    ['Chọn từ đúng: "The film wasn\'t as gripping ___ the critics promised."', 'as', ['than', 'from', 'to'], 'So sánh không bằng dùng "not as ... as".']
  ]
  for (const eh of extraHard7) out.push(eh)

  return out
}

export const questions = buildTiengAnhGrade(7, {
  easy: buildEasy(),
  medium: buildMedium(),
  hard: buildHard()
})
