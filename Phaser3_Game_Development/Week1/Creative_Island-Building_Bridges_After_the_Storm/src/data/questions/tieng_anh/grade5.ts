import { buildTiengAnhGrade, type TiengAnhTuple } from './helpers'

// Lớp 5 (GDPT 2018): Quá khứ đơn (động từ có quy tắc & bất quy tắc), Tương lai với Will / Be going to,
// Lời khuyên sức khỏe (should / shouldn't), So sánh hơn (tính từ ngắn & dài),
// Phương tiện giao thông, Tần suất (once/twice a week), Phát âm đuôi -ed, Đọc hiểu & Wh-questions.

const IRREGULAR_PAST: readonly [string, string, string, [string, string, string]][] = [
  ['go', 'went', 'đi', ['goed', 'goes', 'going']],
  ['see', 'saw', 'nhìn thấy', ['seed', 'sees', 'seeing']],
  ['eat', 'ate', 'ăn', ['eated', 'eats', 'eating']],
  ['drink', 'drank', 'uống', ['drinked', 'drinks', 'drinking']],
  ['take', 'took', 'lấy / chụp / đưa', ['taked', 'takes', 'taking']],
  ['have', 'had', 'có / ăn', ['haved', 'has', 'having']],
  ['do', 'did', 'làm', ['doed', 'does', 'doing']],
  ['make', 'made', 'làm / chế tạo', ['maked', 'makes', 'making']],
  ['buy', 'bought', 'mua', ['buyed', 'buys', 'buying']],
  ['write', 'wrote', 'viết', ['writed', 'writes', 'writing']],
  ['swim', 'swam', 'bơi', ['swimmed', 'swims', 'swimming']],
  ['sing', 'sang', 'hát', ['singed', 'sings', 'singing']],
  ['give', 'gave', 'tặng / đưa', ['gived', 'gives', 'giving']],
  ['come', 'came', 'đến', ['comed', 'comes', 'coming']],
  ['get', 'got', 'lấy / nhận được', ['getted', 'gets', 'getting']],
  ['ride', 'rode', 'cưỡi / đạp xe', ['rided', 'rides', 'riding']],
  ['draw', 'drew', 'vẽ', ['drawed', 'draws', 'drawing']],
  ['fly', 'flew', 'bay', ['flied', 'flies', 'flying']],
  ['run', 'ran', 'chạy', ['runned', 'runs', 'running']],
  ['sleep', 'slept', 'ngủ', ['sleeped', 'sleeps', 'sleeping']]
]

const HEALTH_PROBLEMS: readonly [string, string, string][] = [
  ['đau đầu', 'headache', 'toothache/earache/fever'],
  ['đau răng', 'toothache', 'headache/stomach ache/cough'],
  ['đau bụng', 'stomach ache', 'toothache/sore throat/earache'],
  ['đau họng', 'sore throat', 'headache/backache/toothache'],
  ['bị sốt', 'fever', 'cough/toothache/earache'],
  ['bị ho', 'cough', 'fever/stomach ache/backache'],
  ['đau tai', 'earache', 'toothache/headache/sore throat'],
  ['đau lưng', 'backache', 'earache/cough/fever']
]

const TRANSPORT: readonly [string, string, string][] = [
  ['xe khách đường dài', 'coach', 'plane/underground/ferry'],
  ['tàu điện ngầm', 'underground', 'coach/motorbike/bicycle'],
  ['phà', 'ferry', 'plane/train/taxi'],
  ['đi bộ', 'on foot', 'by plane/by coach/by train'],
  ['xe tắc xi', 'taxi', 'ferry/underground/coach'],
  ['tàu hỏa', 'train', 'ferry/motorbike/taxi']
]

const ADJECTIVES_TRAITS: readonly [string, string, string][] = [
  ['thông minh', 'intelligent', 'greedy/lazy/cruel'],
  ['chăm chỉ', 'hard-working', 'lazy/greedy/selfish'],
  ['tốt bụng', 'kind', 'cruel/greedy/rude'],
  ['dũng cảm', 'brave', 'scared/lazy/greedy'],
  ['hiền lành', 'gentle', 'fierce/cruel/noisy'],
  ['tham lam', 'greedy', 'generous/kind/honest'],
  ['thú vị', 'exciting', 'boring/tired/quiet'],
  ['yên bình', 'peaceful', 'noisy/crowded/busy'],
  ['đông đúc', 'crowded', 'empty/peaceful/quiet'],
  ['hiện đại', 'modern', 'ancient/old/traditional']
]

function buildEasy(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Từ "forecast" trong "weather forecast" nghĩa là gì?', 'dự báo', ['mưa bão', 'nhiệt độ', 'mùa xuân'], '"weather forecast" là dự báo thời tiết.'],
    ['Từ "foggy" chỉ kiểu thời tiết nào?', 'có sương mù', ['có nắng gắt', 'có bão to', 'có tuyết rơi'], '"foggy" nghĩa là có sương mù.'],
    ['Từ "humid" chỉ kiểu thời tiết nào?', 'ẩm ướt', ['khô hanh', 'lạnh giá', 'nắng ráo'], '"humid" nghĩa là ẩm ướt.'],
    ['Từ "accident" nghĩa là gì?', 'tai nạn', ['lễ hội', 'kỳ nghỉ', 'bài học'], '"accident" nghĩa là tai nạn.'],
    ['Từ "matches" trong lời khuyên an toàn nghĩa là gì?', 'que diêm', ['con dao', 'bếp ga', 'cái kéo'], '"Don\'t play with matches" là không chơi với diêm.'],
    ['Từ "knife" có nghĩa là gì?', 'con dao', ['cái thìa', 'cái dĩa', 'cái bát'], '"knife" nghĩa là con dao.'],
    ['Từ "stove" có nghĩa là gì?', 'cái bếp', ['tủ lạnh', 'bồn rửa', 'cái bàn'], '"stove" là cái bếp nấu.'],
    ['Từ "stairs" có nghĩa là gì?', 'cầu thang', ['ban công', 'mái nhà', 'cửa sổ'], '"stairs" là cầu thang bộ.'],
    ['Từ "countryside" nghĩa là gì?', 'vùng nông thôn', ['trung tâm thành phố', 'hòn đảo', 'sa mạc'], '"countryside" là vùng nông thôn/quê.'],
    ['Từ "island" nghĩa là gì?', 'hòn đảo', ['ngọn núi', 'dòng sông', 'khu rừng'], '"island" là hòn đảo.'],
    ['Từ "festival" nghĩa là gì?', 'lễ hội', ['buổi học', 'chuyến bay', 'công viên'], '"festival" là lễ hội.'],
    ['Từ "souvenir" nghĩa là gì?', 'quà lưu niệm', ['vé máy bay', 'hành lý', 'bản đồ'], '"souvenir" là quà lưu niệm.']
  ]

  // 20 động từ bất quy tắc ở Quá khứ đơn
  for (const [base, past, vi, wrongs] of IRREGULAR_PAST) {
    out.push([
      `Dạng quá khứ đơn (Past Simple) của động từ "${base}" (${vi}) là gì?`,
      past,
      wrongs,
      `Quá khứ đơn của "${base}" là "${past}".`
    ])
  }

  // 20 động từ bất quy tắc đặt trong câu với "Yesterday"
  for (let i = 0; i < 12; i++) {
    const [base, past, , wrongs] = IRREGULAR_PAST[i]
    out.push([
      `Chia động từ "${base}" trong câu quá khứ: "Yesterday, I ___ (${base}) ..."`,
      past,
      wrongs,
      `Có "Yesterday" nên dùng quá khứ đơn "${past}".`
    ])
  }

  // 8 vấn đề sức khỏe (Vi -> En & En -> Vi)
  for (const [vi, en, wrongStr] of HEALTH_PROBLEMS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Vấn đề sức khỏe "${vi}" trong tiếng Anh là gì?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const healthVi = HEALTH_PROBLEMS.map(x => x[0])
  for (let i = 0; i < HEALTH_PROBLEMS.length; i++) {
    const [vi, en] = HEALTH_PROBLEMS[i]
    out.push([
      `Từ "${en}" chỉ triệu chứng nào?`,
      vi,
      [healthVi[(i + 1) % 8], healthVi[(i + 2) % 8], healthVi[(i + 3) % 8]],
      `"${en}" là ${vi}.`
    ])
  }

  // 6 phương tiện giao thông
  for (const [vi, en, wrongStr] of TRANSPORT) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Phương tiện hoặc cách đi lại "${vi}" tiếng Anh là gì?`, en, wrongs, `"${vi}" trong tiếng Anh là "${en}".`])
  }

  // 10 tính từ miêu tả tính cách / địa điểm
  for (const [vi, en, wrongStr] of ADJECTIVES_TRAITS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Tính từ "${vi}" trong tiếng Anh là gì?`, en, wrongs, `"${en}" nghĩa là ${vi}.`])
  }
  const traitVi = ADJECTIVES_TRAITS.map(x => x[0])
  for (let i = 0; i < ADJECTIVES_TRAITS.length; i++) {
    const [vi, en] = ADJECTIVES_TRAITS[i]
    out.push([
      `Tính từ "${en}" có nghĩa là gì?`,
      vi,
      [traitVi[(i + 1) % 10], traitVi[(i + 2) % 10], traitVi[(i + 3) % 10]],
      `"${en}" nghĩa là ${vi}.`
    ])
  }

  // 16 động từ có quy tắc thêm -ed (đặt trong ngữ cảnh quá khứ)
  const regPast: readonly [string, string, [string, string, string]][] = [
    ['visit', 'visited', ['visitted', 'visits', 'visiting']],
    ['watch', 'watched', ['watchd', 'watches', 'watching']],
    ['clean', 'cleaned', ['cleanned', 'cleans', 'cleaning']],
    ['play', 'played', ['plaied', 'plays', 'playing']],
    ['stay', 'stayed', ['staied', 'stays', 'staying']],
    ['cook', 'cooked', ['cookd', 'cooks', 'cooking']],
    ['listen', 'listened', ['listenned', 'listens', 'listening']],
    ['study', 'studied', ['studyed', 'studies', 'studying']],
    ['carry', 'carried', ['carryed', 'carries', 'carrying']],
    ['stop', 'stopped', ['stoped', 'stops', 'stopping']],
    ['enjoy', 'enjoyed', ['enjoied', 'enjoys', 'enjoying']],
    ['help', 'helped', ['helpped', 'helps', 'helping']],
    ['wash', 'washed', ['washd', 'washes', 'washing']],
    ['open', 'opened', ['openned', 'opens', 'opening']],
    ['paint', 'painted', ['paintted', 'paints', 'painting']],
    ['dance', 'danced', ['danceed', 'dances', 'dancing']]
  ]
  for (const [base, past, wrongs] of regPast) {
    out.push([
      `Dạng quá khứ đơn đúng của động từ có quy tắc "${base}" là gì?`,
      past,
      wrongs,
      `Động từ "${base}" chia quá khứ đơn thành "${past}".`
    ])
  }

  return out
}

function buildMedium(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // should / shouldn't & health
    ['Nam bị đau đầu (headache). Khuyên bạn ấy thế nào cho đúng?', 'You should take a rest.', ['You should play loud music.', 'You should watch TV all night.', 'You should run fast.'], 'Bị đau đầu nên nghỉ ngơi ("take a rest").'],
    ['Mai bị đau họng (sore throat). Bạn ấy không nên làm gì?', "She shouldn't drink cold water.", ['She should drink warm water.', 'She should see a doctor.', 'She should take medicine.'], 'Đau họng không nên uống nước lạnh ("shouldn\'t drink cold water").'],
    ['Phong bị đau lưng (backache). Bạn ấy không nên làm gì?', "He shouldn't carry heavy things.", ['He should take a rest.', 'He should see a doctor.', 'He should lie down.'], 'Đau lưng không nên mang vác vật nặng ("carry heavy things").'],
    ['Hoa bị sốt cao (fever). Bạn ấy nên làm gì?', 'She should go to the doctor.', ['She should eat ice cream.', 'She should swim in cold water.', 'She should play in the rain.'], 'Bị sốt nên đi khám bác sĩ ("go to the doctor").'],
    ['Điền từ đúng: "You ___ play with the sharp knife. You may cut yourself."', "shouldn't", ['should', 'can', 'will'], 'Không nên chơi với dao sắc ("shouldn\'t").'],
    ['Điền từ đúng: "You ___ ride your bike too fast. You may fall off."', "shouldn't", ['should', 'must', 'will'], 'Không nên đạp xe quá nhanh vì dễ ngã.'],
    ['Điền từ đúng: "Look! The baby is near the stove. He may get a ___."', 'burn', ['cut', 'toothache', 'fever'], 'Chạm vào bếp nóng có thể bị bỏng ("get a burn").'],
    ['Điền từ đúng: "Don\'t climb that tall tree! You may ___ down."', 'fall', ['fly', 'swim', 'burn'], 'Trèo cây cao có thể bị ngã xuống ("fall down").'],
    // Comparatives
    ['Hoàn thành câu so sánh: "Ha Noi is ___ than my hometown."', 'noisier', ['noisy', 'noisiest', 'more noisy'], 'Tính từ 2 âm tiết tận cùng "-y" đổi "y" thành "i" + "-er": "noisier".'],
    ['Hoàn thành câu so sánh: "Life in the countryside is ___ than in the city."', 'more peaceful', ['peacefuler', 'most peaceful', 'peaceful'], 'Tính từ dài "peaceful" dùng "more + adj + than".'],
    ['Hoàn thành câu so sánh: "This street is ___ than that one."', 'busier', ['busy', 'busiest', 'more busy'], '"busy" đổi "y" thành "i" + "-er" thành "busier".'],
    ['Hoàn thành câu so sánh: "The film is ___ than the book."', 'more exciting', ['excitinger', 'most exciting', 'exciting'], '"exciting" là tính từ dài nên dùng "more exciting than".'],
    ['Hoàn thành câu so sánh: "Summer is ___ than spring."', 'hotter', ['hot', 'hottest', 'more hot'], '"hot" gấp đôi "t" + "-er" thành "hotter".'],
    ['Hoàn thành câu so sánh: "Winter is ___ than autumn."', 'colder', ['cold', 'coldest', 'more cold'], 'Tính từ ngắn "cold" thêm "-er" thành "colder".'],
    ['Hoàn thành câu so sánh: "His English is ___ than mine."', 'better', ['gooder', 'more good', 'best'], 'So sánh hơn bất quy tắc của "good" là "better".'],
    ['Hoàn thành câu so sánh: "Today the weather is ___ than yesterday."', 'worse', ['badder', 'more bad', 'worst'], 'So sánh hơn bất quy tắc của "bad" là "worse".'],
    ['Hoàn thành câu so sánh: "My school is ___ from my house than yours."', 'farther', ['farer', 'more far', 'farthest'], 'So sánh hơn của "far" là "farther" (hoặc "further").'],
    ['Hoàn thành câu so sánh: "The lion is ___ than the mouse."', 'bigger', ['big', 'more big', 'biggest'], '"big" gấp đôi "g" + "-er" thành "bigger".'],
    // Will & Be going to
    ['Điền từ đúng: "Next Sunday, we ___ have a picnic in the park."', 'will', ['did', 'were', 'are'], '"Next Sunday" là tương lai, sau "will" là động từ nguyên thể "have".'],
    ['Điền từ đúng: "What ___ you do tomorrow?" - "I\'ll visit my grandparents."', 'will', ['did', 'do', 'were'], 'Hỏi kế hoạch tương lai với "tomorrow" dùng "will".'],
    ['Điền từ đúng: "I think it ___ rain this afternoon."', 'will', ['is', 'was', 'did'], 'Dự đoán tương lai sau "I think" dùng "will".'],
    ['Điền từ đúng: "They are going ___ Ha Long Bay next month."', 'to visit', ['visit', 'visiting', 'visited'], 'Cấu trúc "be going to + V-inf": "are going to visit".'],
    ['Điền từ đúng: "She won\'t ___ to the party tonight."', 'come', ['comes', 'coming', 'came'], 'Sau "won\'t" (will not) luôn là động từ nguyên thể "come".'],
    ['"I\'ll" là dạng viết tắt của:', 'I will', ['I shall not', 'I would', 'I am'], '"I\'ll" viết tắt của "I will".']
  ]

  // 20 câu Wh-questions & Giới từ phương tiện
  const whAndPrep5: readonly [string, string, [string, string, string], string][] = [
    ['"___ do you have English?" - "Four times a week."', 'How often', ['How many', 'How much', 'How long'], 'Hỏi tần suất (mấy lần một tuần) dùng "How often".'],
    ['"___ is it from Hanoi to Hai Phong?" - "About 100 kilometres."', 'How far', ['How often', 'How long', 'How many'], 'Hỏi khoảng cách dùng "How far".'],
    ['"___ did you stay in Da Nang?" - "For three days."', 'How long', ['How far', 'How often', 'How much'], 'Hỏi khoảng thời gian kéo dài bao lâu dùng "How long".'],
    ['"___ did you go to Phu Quoc Island?" - "By plane."', 'How', ['Where', 'When', 'Why'], 'Hỏi phương tiện đi lại dùng "How".'],
    ['"___ do you learn English?" - "Because I want to talk with foreign friends."', 'Why', ['What', 'Where', 'When'], 'Hỏi lý do (trả lời bằng Because) dùng "Why".'],
    ['"___ did you do at the party?" - "We sang and danced."', 'What', ['Where', 'When', 'Who'], 'Hỏi hành động đã làm dùng "What".'],
    ['"___ did you go last summer?" - "I went to Nha Trang."', 'Where', ['What', 'When', 'How'], 'Hỏi địa điểm đã đến dùng "Where".'],
    ['"___ did you go with?" - "I went with my parents."', 'Who', ['What', 'Where', 'Why'], 'Hỏi đi cùng ai dùng "Who".'],
    ['Chọn giới từ đúng: "I went to Ho Chi Minh City ___ plane."', 'by', ['on', 'in', 'with'], 'Với phương tiện giao thông chung dùng "by + phương tiện".'],
    ['Chọn giới từ đúng: "My school is near, so I go to school ___ foot."', 'on', ['by', 'in', 'at'], 'Đi bộ cố định dùng "on foot" (không dùng "by foot").'],
    ['Chọn giới từ đúng: "We travelled to the island ___ ferry."', 'by', ['on', 'at', 'with'], '"by ferry" nghĩa là đi bằng phà.'],
    ['Chọn từ đúng: "What\'s the matter ___ you?" - "I have a toothache."', 'with', ['to', 'for', 'at'], 'Cấu trúc hỏi thăm sức khỏe: "What\'s the matter with you?"'],
    ['Chọn từ đúng: "What do you think ___ Mai An Tiem?" - "He\'s hard-working."', 'of', ['with', 'at', 'to'], 'Hỏi cảm nhận về nhân vật: "What do you think of...?"'],
    ['Chọn từ đúng: "What would you like to be in the ___?" - "I\'d like to be a pilot."', 'future', ['past', 'yesterday', 'week'], '"in the future" nghĩa là trong tương lai.'],
    ['Chọn từ đúng: "I want to design buildings. I\'d like to be an ___."', 'architect', ['astronaut', 'artist', 'engineer'], 'Thiết kế tòa nhà là kiến trúc sư (architect).'],
    ['Chọn từ đúng: "I want to fly a spaceship. I\'d like to be an ___."', 'astronaut', ['architect', 'pilot', 'doctor'], 'Lái tàu vũ trụ là phi hành gia (astronaut).'],
    ['Chọn từ đúng: "I read English short stories ___ practice reading."', 'to', ['for', 'with', 'in'], 'Chỉ mục đích dùng "to + V-inf": "to practice reading".'],
    ['Chọn từ đúng: "I write emails to my pen friend to practice ___."', 'writing', ['write', 'writes', 'wrote'], 'Sau động từ "practice" dùng V-ing ("practice writing").'],
    ['"once a week" nghĩa là gì?', 'một lần một tuần', ['hai lần một tuần', 'ba lần một tuần', 'mỗi ngày'], '"once" là một lần.'],
    ['"twice a week" nghĩa là gì?', 'hai lần một tuần', ['một lần một tuần', 'ba lần một tuần', 'bốn lần một tuần'], '"twice" là hai lần.']
  ]
  for (const wp of whAndPrep5) out.push(wp)

  // 20 câu điền dạng đúng hoặc từ khác loại Lớp 5
  const odd5: readonly [string, string, [string, string, string], string][] = [
    ['went, saw, ate, visit', 'visit', ['went', 'saw', 'ate'], '"visit" là động từ nguyên thể, ba từ kia ở quá khứ đơn.'],
    ['toothache, fever, cough, dentist', 'dentist', ['toothache', 'fever', 'cough'], '"dentist" là nha sĩ, ba từ kia là bệnh/triệu chứng.'],
    ['coach, ferry, underground, helmet', 'helmet', ['coach', 'ferry', 'underground'], '"helmet" là mũ bảo hiểm, ba từ kia là phương tiện giao thông.'],
    ['intelligent, brave, greedy, festival', 'festival', ['intelligent', 'brave', 'greedy'], '"festival" là danh từ (lễ hội), ba từ kia là tính từ.'],
    ['once, twice, three times, tomorrow', 'tomorrow', ['once', 'twice', 'three times'], '"tomorrow" chỉ thời gian tương lai, ba cụm kia chỉ tần suất.'],
    ['bigger, hotter, noisier, best', 'best', ['bigger', 'hotter', 'noisier'], '"best" là so sánh nhất, ba từ kia là so sánh hơn.'],
    ['architect, astronaut, nurse, spaceship', 'spaceship', ['architect', 'astronaut', 'nurse'], '"spaceship" là tàu vũ trụ, ba từ kia là nghề nghiệp.'],
    ['sunny, foggy, humid, forecast', 'forecast', ['sunny', 'foggy', 'humid'], '"forecast" là danh/động từ dự báo, ba từ kia là tính từ thời tiết.'],
    ['knife, stove, matches, safely', 'safely', ['knife', 'stove', 'matches'], '"safely" là trạng từ, ba từ kia là danh từ đồ vật.'],
    ['yesterday, last night, ago, next week', 'next week', ['yesterday', 'last night', 'ago'], '"next week" chỉ tương lai, ba từ kia chỉ quá khứ.']
  ]
  for (const [list, ans, wrongs, expl] of odd5) {
    out.push([`Chọn từ khác loại: ${list}.`, ans, wrongs, expl])
  }

  // 42 câu chia động từ & lựa chọn nhanh (đảm bảo > 96)
  const drills5: readonly [string, string, [string, string, string], string][] = [
    ['"What happened in the story?" - "First, the prince ___ the princess."', 'met', ['meet', 'meets', 'meeting'], 'Kể chuyện ở quá khứ đơn: quá khứ của "meet" là "met".'],
    ['"Then, they ___ married and lived happily."', 'got', ['get', 'gets', 'getting'], 'Quá khứ của "get" là "got".'],
    ['"Where ___ you go on holiday last month?"', 'did', ['do', 'does', 'were'], 'Câu hỏi quá khứ đơn với động từ thường "go" dùng "did".'],
    ['"Did you enjoy the party?" - "Yes, I ___."', 'did', ['do', 'was', 'had'], 'Câu hỏi "Did you...?" trả lời "Yes, I did."'],
    ['"Did she buy any souvenirs?" - "No, she ___."', "didn't", ["doesn't", "wasn't", "don't"], 'Phủ định cho "Did she...?" là "No, she didn\'t."'],
    ['"We ___ go to the zoo yesterday because it rained heavily."', "didn't", ["don't", "weren't", "won't"], 'Phủ định quá khứ đơn với động từ thường "go" dùng "didn\'t".'],
    ['"He ___ do his homework last night."', "didn't", ["doesn't", "wasn't", "isn't"], 'Phủ định quá khứ đơn với "do" dùng "didn\'t".'],
    ['"What did you ___ for breakfast?" - "Bread and eggs."', 'have', ['had', 'has', 'having'], 'Sau trợ động từ "did", động từ giữ nguyên thể "have".'],
    ['"Where did Nam ___ yesterday?" - "He went to the bookshop."', 'go', ['went', 'goes', 'going'], 'Sau "did", động từ chính giữ nguyên thể "go".'],
    ['"Did they ___ the football match on TV?"', 'watch', ['watched', 'watches', 'watching'], 'Sau "Did", động từ giữ nguyên thể "watch".'],
    ['"I hope the weather ___ be sunny tomorrow."', 'will', ['is', 'was', 'did'], 'Sau "hope" nói về tương lai dùng "will".'],
    ['"Don\'t touch the stove! You ___ burn yourself."', 'may', ['did', 'were', 'had'], 'Cảnh báo khả năng xảy ra nguy hiểm dùng "may".'],
    ['"She speaks English very well because she ___ it every day."', 'practices', ['practice', 'practiced', 'practicing'], '"every day" là hiện tại đơn, chủ ngữ "she" dùng "practices".'],
    ['"How do you practice ___?" - "I watch English cartoons."', 'listening', ['listen', 'listens', 'listened'], 'Sau "practice" là V-ing ("listening").'],
    ['"How do you practice ___?" - "I speak English with my friends."', 'speaking', ['speak', 'speaks', 'spoke'], 'Sau "practice" là V-ing ("speaking").'],
    ['"Which place is ___ attractive, Ha Long Bay or Phu Quoc?"', 'more', ['most', 'much', 'very'], 'So sánh hai địa điểm với tính từ dài dùng "more attractive".'],
    ['"Which one is ___, the city or the village?"', 'quieter', ['quietest', 'more quiet', 'quiet'], 'So sánh hơn của "quiet" thường dùng "quieter".'],
    ['"In the story, the fox was very ___ and tricked the crow."', 'clever', ['kind', 'honest', 'gentle'], 'Con cáo lừa con quạ thể hiện tính cách khôn ngoan/ranh mãnh ("clever").'],
    ['"Tam was very ___ and hard-working."', 'kind', ['cruel', 'greedy', 'lazy'], 'Nhân vật Tấm hiền lành, tốt bụng ("kind").'],
    ['"I\'m going to ___ a sandcastle on the beach."', 'build', ['built', 'builds', 'building'], 'Sau "going to" là động từ nguyên thể "build".'],
    ['"We are going to ___ in the sea tomorrow."', 'swim', ['swam', 'swims', 'swimming'], 'Sau "going to" là động từ nguyên thể "swim".'],
    ['"What will you do at the weekend?" - "I ___ explore the caves."', 'will', ['am', 'did', 'was'], 'Trả lời câu hỏi "What will you do...?" dùng "will".'],
    ['"Why shouldn\'t I run down the stairs?" - "Because you may ___ your leg."', 'break', ['burn', 'cut', 'cough'], 'Ngã cầu thang có thể bị gãy chân/tay ("break your leg").'],
    ['"Wash fruit before eating, or you may get a ___."', 'stomach ache', ['toothache', 'earache', 'backache'], 'Ăn hoa quả chưa rửa dễ bị đau bụng ("stomach ache").'],
    ['"Brush your teeth twice a day so you won\'t get a ___."', 'toothache', ['headache', 'fever', 'cough'], 'Đánh răng giúp phòng đau răng ("toothache").'],
    ['"Wear a warm coat in winter so you won\'t get a ___."', 'cold', ['toothache', 'burn', 'cut'], 'Mặc ấm giúp không bị cảm lạnh ("get a cold").'],
    ['"Eat more vegetables and fruit to stay ___."', 'healthy', ['sick', 'tired', 'weak'], '"stay healthy" nghĩa là giữ gìn sức khỏe.'],
    ['"How ___ do you brush your teeth?" - "Twice a day."', 'often', ['many', 'much', 'far'], 'Trả lời "Twice a day" tương ứng câu hỏi "How often".'],
    ['"How ___ books did you read last summer?" - "Five books."', 'many', ['much', 'often', 'long'], '"books" là danh từ đếm được số nhiều nên dùng "How many".'],
    ['"How ___ water should we drink every day?" - "About two litres."', 'much', ['many', 'often', 'far'], '"water" là danh từ không đếm được nên dùng "How much".'],
    ['"My hometown is far ___ the city centre."', 'from', ['to', 'at', 'with'], 'Cụm cố định "far from" (xa cái gì).'],
    ['"My house is next ___ a quiet park."', 'to', ['from', 'at', 'on'], 'Cụm cố định "next to" (bên cạnh).'],
    ['"Look! The traffic light is red. We ___ stop."', 'must', ['may', 'shouldn\'t', 'did'], 'Đèn đỏ bắt buộc phải dừng ("must stop").'],
    ['"What\'s the weather like in Ha Noi in winter?" - "It\'s cold and ___."', 'windy', ['hot', 'sunny', 'warm'], 'Mùa đông ở Hà Nội thường lạnh và có gió ("cold and windy").'],
    ['"What\'s your dream job?" - "I want to be a ___ because I love looking after patients."', 'nurse', ['pilot', 'driver', 'cook'], 'Chăm sóc bệnh nhân (patients) là y tá ("nurse").'],
    ['"How ___ do you watch cartoons?" - "Every evening."', 'often', ['many', 'much', 'long'], 'Trả lời tần suất "Every evening" dùng câu hỏi "How often".'],
    ['"I\'m going to ___ my grandparents in the countryside this Sunday."', 'visit', ['visited', 'visits', 'visiting'], 'Sau "be going to" dùng động từ nguyên thể "visit".'],
    ['"In the story of The Crow and the Fox, the crow lost its piece of ___."', 'meat', ['rice', 'bread', 'cake'], 'Trong truyện ngụ ngôn Cáo và Quạ, quạ đánh rơi miếng thịt ("meat").'],
    ['"The lion let the little ___ go, and later it saved the lion."', 'mouse', ['cat', 'rabbit', 'dog'], 'Trong truyện Sư tử và Chuột nhắt, sư tử tha cho chuột ("mouse").'],
    ['"I like reading ___ books because they have lots of funny pictures."', 'comic', ['science', 'history', 'dictionary'], 'Truyện tranh có nhiều hình vẽ vui nhộn là "comic books".'],
    ['"The weather forecast says it will be ___ tomorrow, so take your sunglasses."', 'sunny', ['rainy', 'stormy', 'foggy'], 'Mang kính râm ("sunglasses") khi trời nắng ("sunny").'],
    ['"What season comes after winter in the north of Viet Nam?"', 'spring', ['summer', 'autumn', 'winter'], 'Sau mùa đông (winter) là mùa xuân (spring).'],
    ['"A person who writes stories and books is a ___."', 'writer', ['pilot', 'doctor', 'farmer'], 'Người viết truyện, sách là nhà văn ("writer").'],
    ['"You should ___ your hands with soap before meals."', 'wash', ['washing', 'washed', 'washes'], 'Sau "should" là động từ nguyên thể "wash".'],
    ['"My brother has a bad cold, so he should stay in bed and take some ___."', 'medicine', ['candy', 'ice cream', 'soda'], 'Bị cảm nên nghỉ ngơi và uống thuốc ("medicine").']
  ]
  for (const d of drills5) out.push(d)

  return out
}

function buildHard(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // Phát âm đuôi -ed (chọn từ có cách phát âm khác)
    ['Chọn từ có phần đuôi "-ed" phát âm KHÁC với các từ còn lại: wanted, needed, visited, played.', 'played', ['wanted', 'needed', 'visited'], '"played" đọc /d/, ba từ kia tận cùng /t, d/ nên đọc /id/.'],
    ['Chọn từ có phần đuôi "-ed" phát âm KHÁC với các từ còn lại: watched, washed, stopped, lived.', 'lived', ['watched', 'washed', 'stopped'], '"lived" đọc /d/, ba từ kia đọc /t/.'],
    ['Chọn từ có phần đuôi "-ed" phát âm KHÁC với các từ còn lại: cleaned, opened, stayed, helped.', 'helped', ['cleaned', 'opened', 'stayed'], '"helped" đọc /t/, ba từ kia đọc /d/.'],
    ['Chọn từ có phần đuôi "-ed" phát âm KHÁC với các từ còn lại: decided, painted, started, cooked.', 'cooked', ['decided', 'painted', 'started'], '"cooked" đọc /t/, ba từ kia đọc /id/.'],
    ['Chọn từ có phần đuôi "-ed" phát âm KHÁC với các từ còn lại: liked, looked, worked, enjoyed.', 'enjoyed', ['liked', 'looked', 'worked'], '"enjoyed" đọc /d/, ba từ kia đọc /t/.'],
    // Phát âm đuôi -s/-es
    ['Chọn từ có phần đuôi "-s/-es" phát âm KHÁC: books, cats, lamps, bags.', 'bags', ['books', 'cats', 'lamps'], '"bags" đọc /z/, ba từ kia tận cùng âm vô thanh /k, t, p/ nên đọc /s/.'],
    ['Chọn từ có phần đuôi "-s/-es" phát âm KHÁC: pens, rulers, dogs, hats.', 'hats', ['pens', 'rulers', 'dogs'], '"hats" đọc /s/, ba từ kia đọc /z/.'],
    ['Chọn từ có phần đuôi "-s/-es" phát âm KHÁC: watches, boxes, buses, tables.', 'tables', ['watches', 'boxes', 'buses'], '"tables" đọc /z/, ba từ kia đọc /iz/.'],
    // Sắp xếp câu Lớp 5
    ['Sắp xếp thành câu đúng: "did / Where / go / you / yesterday / ?"', 'Where did you go yesterday?', ['Where you did go yesterday?', 'Did where you go yesterday?', 'Where did yesterday you go?'], 'Câu hỏi quá khứ đơn: Wh- + did + S + V-inf?'],
    ['Sắp xếp thành câu đúng: "by / went / We / to / train / Hue / ."', 'We went to Hue by train.', ['We by train went to Hue.', 'Went we to Hue by train.', 'We went by train to Hue yesterday.'], 'Trật tự đúng: "We went to Hue by train."'],
    ['Sắp xếp thành câu đúng: "should / a / see / You / dentist / ."', 'You should see a dentist.', ['You see should a dentist.', 'Should you see a dentist.', 'A dentist you should see.'], 'Câu khuyên: S + should + V-inf.'],
    ['Sắp xếp thành câu đúng: "more / City / exciting / is / than / village / the / ."', 'City is more exciting than the village.', ['City is exciting more than the village.', 'More exciting is city than the village.', 'The village is exciting more than city.'], 'So sánh hơn với tính từ dài: more + adj + than.'],
    ['Sắp xếp thành câu đúng: "often / How / you / do / read / books / ?"', 'How often do you read books?', ['How do often you read books?', 'How often you do read books?', 'Do you read books how often?'], 'Câu hỏi tần suất: "How often do you + V?"'],
    ['Sắp xếp thành câu đúng: "with / Don\'t / play / matches / !"', "Don't play with matches!", ["Play don't with matches!", "With matches don't play!", "Don't with matches play!"], 'Câu mệnh lệnh phủ định: "Don\'t + V-inf!"'],
    ['Sắp xếp thành câu đúng: "going / I / am / swim / to / tomorrow / ."', 'I am going to swim tomorrow.', ['I going am to swim tomorrow.', 'Tomorrow I am swim going to.', 'Am I going to swim tomorrow.'], 'Tương lai gần: S + am/is/are + going to + V-inf.'],
    ['Sắp xếp thành câu đúng: "think / What / you / do / of / An Tiem / ?"', 'What do you think of An Tiem?', ['What you do think of An Tiem?', 'Do what you think of An Tiem?', 'What think do you of An Tiem?'], 'Hỏi nhận xét: "What do you think of...?"']
  ]

  // 20 câu kiểm tra lỗi sai ngữ pháp Lớp 5
  const grammar5: readonly [string, string, [string, string, string], string][] = [
    ['Câu nào viết ĐÚNG ngữ pháp?', 'She didn\'t go to school yesterday.', ['She didn\'t went to school yesterday.', 'She doesn\'t go to school yesterday.', 'She wasn\'t go to school yesterday.'], 'Sau "didn\'t" động từ trở về nguyên thể "go".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'What will the weather be like tomorrow?', ['What will the weather is like tomorrow?', 'What will the weather like tomorrow?', 'What the weather will be like tomorrow?'], 'Sau "will" dùng động từ nguyên thể "be".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'This city is noisier than my hometown.', ['This city is more noisier than my hometown.', 'This city is noisy than my hometown.', 'This city is the noisier than my hometown.'], 'Không dùng "more" trước tính từ đã thêm "-er".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'He should drink a lot of warm water.', ['He should drinks a lot of warm water.', 'He should to drink a lot of warm water.', 'He should drinking a lot of warm water.'], 'Sau "should" luôn dùng động từ nguyên thể không "to".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'How did your family get to Da Nang?', ['How did your family got to Da Nang?', 'How was your family get to Da Nang?', 'How do your family get to Da Nang yesterday?'], 'Sau "did" động từ chính giữ nguyên thể "get".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'I learn English by reading comic books.', ['I learn English by read comic books.', 'I learn English to reading comic books.', 'I learn English for read comic books.'], 'Sau giới từ "by" dùng V-ing ("by reading").'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Why shouldn\'t he ride too fast?', ['Why shouldn\'t he rides too fast?', 'Why he shouldn\'t ride too fast?', 'Why doesn\'t he should ride too fast?'], 'Câu hỏi Wh- với "shouldn\'t" đảo "shouldn\'t" lên trước chủ ngữ.'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Last summer, we stayed in a hotel by the sea.', ['Last summer, we stay in a hotel by the sea.', 'Last summer, we stays in a hotel by the sea.', 'Last summer, we staying in a hotel by the sea.'], '"Last summer" yêu cầu động từ quá khứ "stayed".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'They went to the island by boat.', ['They went to the island on boat.', 'They went to the island by foot.', 'They goed to the island by boat.'], 'Quá khứ của "go" là "went" và đi thuyền dùng "by boat".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'My sister wants to be a writer in the future.', ['My sister want to be a writer in the future.', 'My sister wants be a writer in the future.', 'My sister is wanting be a writer in the future.'], '"My sister" chia "wants" và "want + to V".']
  ]
  for (const g of grammar5) out.push(g)

  // 25 câu đọc hiểu & suy luận Lớp 5
  const reading5: readonly [string, string, [string, string, string], string][] = [
    ['Đọc đoạn ngắn: "Last weekend, Minh went to Nha Trang by coach. The trip took 8 hours." Minh đi Nha Trang bằng gì?', 'Bằng xe khách.', ['Bằng máy bay.', 'Bằng tàu điện ngầm.', 'Bằng phà.'], '"by coach" nghĩa là bằng xe khách.'],
    ['Đọc đoạn ngắn: "Lan has English on Mondays, Wednesdays and Fridays." Lan học tiếng Anh mấy lần một tuần?', 'three times a week', ['once a week', 'twice a week', 'four times a week'], 'Thứ Hai, Tư, Sáu là 3 lần một tuần ("three times a week").'],
    ['Đọc đoạn ngắn: "Phong eats vegetables every day, but he never eats sweets." Phong không bao giờ ăn gì?', 'Đồ ngọt / kẹo.', ['Rau xanh.', 'Trái cây.', 'Cơm trắng.'], '"never eats sweets" là không bao giờ ăn đồ ngọt.'],
    ['Đọc đoạn ngắn: "Yesterday, Hoa had a bad toothache, so she went to the dentist." Tại sao Hoa đi khám nha sĩ?', 'Vì bạn ấy bị đau răng.', ['Vì bạn ấy bị đau đầu.', 'Vì bạn ấy bị sốt cao.', 'Vì bạn ấy bị đau bụng.'], '"toothache" là đau răng.'],
    ['Đọc đoạn ngắn: "Tomorrow it will be cold and rainy in Sa Pa, so bring your raincoat." Thời tiết Sa Pa ngày mai thế nào?', 'Lạnh và có mưa.', ['Nóng và có nắng.', 'Có sương mù và khô.', 'Ấm áp và nhiều gió.'], '"cold and rainy" nghĩa là lạnh và có mưa.'],
    ['Đọc đoạn ngắn: "Ha Long Bay is more attractive than I expected. The islands look amazing." Người viết cảm thấy Vịnh Hạ Long thế nào?', 'Hấp dẫn hơn mong đợi.', ['Rất buồn tẻ và ồn ào.', 'Nhỏ bé hơn trước đây.', 'Không đẹp bằng trong ảnh.'], '"more attractive than I expected" nghĩa là hấp dẫn hơn mong đợi.'],
    ['Đọc đoạn ngắn: "In the story, Mai An Tiem worked very hard on the island and grew watermelons." Mai An Tiêm là người thế nào?', 'Chăm chỉ.', ['Lười biếng.', 'Tham lam.', 'Nhút nhát.'], '"worked very hard" thể hiện sự chăm chỉ ("hard-working").'],
    ['Đọc đoạn ngắn: "My brother wants to be a pilot because he loves travelling around the world." Anh ấy muốn làm nghề gì?', 'Phi công.', ['Bác sĩ.', 'Kiến trúc sư.', 'Nông dân.'], '"pilot" là phi công.'],
    ['Đọc đoạn ngắn: "From Ha Noi to Ninh Binh is 95 km. From Ha Noi to Hai Phong is 105 km." Thành phố nào xa Hà Nội hơn?', 'Hải Phòng.', ['Ninh Bình.', 'Hai nơi cách đều nhau.', 'Hà Nội.'], '105 km > 95 km nên Hải Phòng xa Hà Nội hơn.'],
    ['Đọc đoạn ngắn: "Nam goes to school on foot, while Mai goes by bus. Nam\'s house is only 300 metres away." Tại sao Nam đi bộ?', 'Vì nhà Nam rất gần trường.', ['Vì Nam không biết đi xe buýt.', 'Vì xe buýt bị hỏng.', 'Vì trời đang mưa to.'], 'Nhà chỉ cách 300 mét nên Nam đi bộ.'],
    ['Khi em thấy bạn nhỏ đang nghịch bật lửa gần rèm cửa, em khuyên bạn thế nào?', "Don't play with fire! You may start a fire.", ['Play with fire! It is fun.', 'You should jump down the stairs.', 'You should ride faster.'], 'Nhắc nhở an toàn phòng cháy nổ.'],
    ['Khi em thấy em bé đang cầm kéo sắc chạy quanh nhà, em nói thế nào?', "Don't run with sharp scissors! You may cut yourself.", ['Run faster with the scissors!', 'You should play with knives.', 'Give me a toothache.'], 'Chạy khi cầm kéo sắc có thể tự làm đứt tay ("cut yourself").'],
    ['Một học sinh giỏi tiếng Anh thường nói chuyện với người nước ngoài để rèn kỹ năng gì?', 'Speaking', ['Drawing', 'Swimming', 'Cooking'], 'Nói chuyện giúp rèn kỹ năng nói ("Speaking").'],
    ['Nghe các bài hát và bản tin tiếng Anh giúp em cải thiện trực tiếp kỹ năng nào?', 'Listening', ['Writing', 'Running', 'Painting'], 'Nghe nhạc/bản tin giúp rèn kỹ năng nghe ("Listening").'],
    ['Viết nhật ký hằng ngày bằng tiếng Anh giúp em rèn kỹ năng nào?', 'Writing', ['Listening', 'Speaking', 'Singing'], 'Viết nhật ký rèn kỹ năng viết ("Writing").'],
    ['Đọc truyện ngắn và báo thiếu nhi bằng tiếng Anh giúp em rèn kỹ năng nào?', 'Reading', ['Speaking', 'Listening', 'Dancing'], 'Đọc truyện giúp rèn kỹ năng đọc ("Reading").'],
    ['Từ nào là so sánh hơn đúng của "expensive" (đắt đỏ)?', 'more expensive', ['expensiver', 'most expensive', 'expensivest'], '"expensive" có 3 âm tiết nên dùng "more expensive".'],
    ['Từ nào là so sánh hơn đúng của "beautiful" (đẹp)?', 'more beautiful', ['beautifuler', 'most beautiful', 'beautifuller'], '"beautiful" là tính từ dài nên dùng "more beautiful".'],
    ['Từ nào là so sánh hơn đúng của "cheap" (rẻ)?', 'cheaper', ['more cheap', 'cheapest', 'most cheap'], '"cheap" là tính từ ngắn (1 âm tiết) nên dùng "cheaper".'],
    ['Từ nào là so sánh hơn đúng của "large" (rộng lớn)?', 'larger', ['more large', 'largest', 'largger'], '"large" tận cùng "e" chỉ thêm "-r": "larger".']
  ]
  for (const r of reading5) out.push(r)

  // 45 câu dịch Việt -> Anh & chuyển đổi thì/cấu trúc Lớp 5 (đảm bảo > 96)
  const trans5: readonly [string, string, [string, string, string], string][] = [
    ['Dịch sang tiếng Anh: "Hôm qua mình đã đi thăm sở thú."', 'Yesterday, I visited the zoo.', ['Yesterday, I visit the zoo.', 'Tomorrow, I visited the zoo.', 'Yesterday, I am visiting the zoo.'], 'Quá khứ đơn của "visit" là "visited".'],
    ['Dịch sang tiếng Anh: "Cuối tuần trước bạn ấy đã đi bơi."', 'Last weekend, he went swimming.', ['Last weekend, he goes swimming.', 'Last weekend, he will swim.', 'Next weekend, he went swimming.'], 'Quá khứ đơn của "go swimming" là "went swimming".'],
    ['Dịch sang tiếng Anh: "Mùa hè tới chúng mình sẽ đi Đà Nẵng."', 'Next summer, we will go to Da Nang.', ['Next summer, we went to Da Nang.', 'Last summer, we will go to Da Nang.', 'Next summer, we goes to Da Nang.'], '"Next summer" dùng thì tương lai "will go".'],
    ['Dịch sang tiếng Anh: "Bạn nên đánh răng hai lần một ngày."', 'You should brush your teeth twice a day.', ['You shouldn\'t brush your teeth twice a day.', 'You should brushes your teeth twice a day.', 'You should brush your teeth two a day.'], '"twice a day" là hai lần một ngày, sau "should" dùng "brush".'],
    ['Dịch sang tiếng Anh: "Bạn không nên ăn quá nhiều kẹo."', "You shouldn't eat too many sweets.", ["You should eat too many sweets.", "You shouldn't eating too many sweets.", "You shouldn't eat too much sweets."], '"sweets" đếm được số nhiều dùng "too many sweets".'],
    ['Dịch sang tiếng Anh: "Thành phố Hồ Chí Minh lớn hơn quê mình."', 'Ho Chi Minh City is bigger than my hometown.', ['Ho Chi Minh City is big than my hometown.', 'Ho Chi Minh City is more big than my hometown.', 'Ho Chi Minh City is biggest than my hometown.'], 'So sánh hơn của "big" là "bigger than".'],
    ['Dịch sang tiếng Anh: "Truyện này thú vị hơn truyện kia."', 'This story is more exciting than that one.', ['This story is excitinger than that one.', 'This story is most exciting than that one.', 'This story is more exciting as that one.'], 'So sánh hơn tính từ dài: "more exciting than".'],
    ['Dịch sang tiếng Anh: "Bạn đã đến đó bằng phương tiện gì?"', 'How did you get there?', ['Where did you get there?', 'How do you get there yesterday?', 'What did you get there?'], '"How did you get there?" hỏi phương tiện ở quá khứ.'],
    ['Dịch sang tiếng Anh: "Từ đây đến bưu điện bao xa?"', 'How far is it from here to the post office?', ['How long is it from here to the post office?', 'How often is it from here to the post office?', 'How much is it from here to the post office?'], 'Hỏi khoảng cách dùng "How far is it from ... to ...?"'],
    ['Dịch sang tiếng Anh: "Mình muốn trở thành một giáo viên."', "I'd like to be a teacher.", ["I'd like be a teacher.", "I like to being a teacher.", "I'd like to is a teacher."], 'Cấu trúc "would like to be + nghề nghiệp".'],
    ['Chuyển câu sang dạng phủ định quá khứ: "He watched TV last night."', "He didn't watch TV last night.", ["He didn't watched TV last night.", "He doesn't watch TV last night.", "He wasn't watch TV last night."], 'Phủ định quá khứ đơn: "didn\'t + V-inf".'],
    ['Chuyển câu sang dạng phủ định quá khứ: "They ate pizza yesterday."', "They didn't eat pizza yesterday.", ["They didn't ate pizza yesterday.", "They don't eat pizza yesterday.", "They weren't eat pizza yesterday."], 'Phủ định quá khứ đơn: "didn\'t + eat".'],
    ['Chuyển câu sang dạng phủ định quá khứ: "She took many photos."', "She didn't take many photos.", ["She didn't took many photos.", "She doesn't take many photos.", "She wasn't take many photos."], 'Phủ định quá khứ đơn: "didn\'t + take".'],
    ['Chuyển câu sang dạng phủ định tương lai: "It will rain tomorrow."', "It won't rain tomorrow.", ["It didn't rain tomorrow.", "It isn't rain tomorrow.", "It don't rain tomorrow."], 'Phủ định của "will" là "won\'t" (will not).'],
    ['Chuyển câu sang dạng câu hỏi quá khứ: "You saw a lion at the zoo."', 'Did you see a lion at the zoo?', ['Did you saw a lion at the zoo?', 'Do you see a lion at the zoo?', 'Were you see a lion at the zoo?'], 'Câu hỏi quá khứ đơn: "Did + S + V-inf?"'],
    ['Chọn từ đúng: "What happened to the crow?" - "It ___ its piece of meat."', 'dropped', ['drop', 'droped', 'dropping'], '"drop" gấp đôi "p" thêm "-ed": "dropped".'],
    ['Chọn từ đúng: "The tortoise won the race because it didn\'t ___."', 'stop', ['stopped', 'stops', 'stopping'], 'Sau "didn\'t" dùng động từ nguyên thể "stop".'],
    ['Chọn từ đúng: "Why did the hare lose the race?" - "Because it ___ under a tree."', 'slept', ['sleep', 'sleeped', 'sleeping'], 'Quá khứ của "sleep" là "slept".'],
    ['Chọn từ đúng: "We ___ a lot of seafood at the beach last Sunday."', 'ate', ['eat', 'eated', 'eating'], 'Quá khứ của "eat" là "ate".'],
    ['Chọn từ đúng: "My mother ___ me a new bike for my birthday last week."', 'bought', ['buy', 'buyed', 'buying'], 'Quá khứ của "buy" là "bought".'],
    ['Chọn từ đúng: "I ___ a letter to my pen friend two days ago."', 'wrote', ['write', 'writed', 'writing'], 'Quá khứ của "write" là "wrote".'],
    ['Chọn từ đúng: "She ___ in the sea for an hour yesterday."', 'swam', ['swim', 'swimmed', 'swimming'], 'Quá khứ của "swim" là "swam".'],
    ['Chọn từ đúng: "Everyone ___ Happy Birthday at the party last night."', 'sang', ['sing', 'singed', 'singing'], 'Quá khứ của "sing" là "sang".'],
    ['Chọn từ đúng: "My uncle ___ to Ho Chi Minh City by plane yesterday."', 'flew', ['fly', 'flied', 'flying'], 'Quá khứ của "fly" là "flew".'],
    ['Chọn từ đúng: "We ___ a great time at the festival last weekend."', 'had', ['have', 'haved', 'having'], 'Quá khứ của "have" là "had".'],
    ['Chọn từ đúng: "I ___ some beautiful pictures of the mountains."', 'took', ['take', 'taked', 'taking'], '"take pictures" ở quá khứ là "took pictures".'],
    ['Chọn từ đúng: "They ___ back home late yesterday evening."', 'came', ['come', 'comed', 'coming'], 'Quá khứ của "come" là "came".'],
    ['Chọn từ đúng: "He ___ a model plane for his little brother."', 'made', ['make', 'maked', 'making'], 'Quá khứ của "make" là "made".'],
    ['Chọn từ đúng: "She ___ me a lovely gift on my birthday."', 'gave', ['give', 'gived', 'giving'], 'Quá khứ của "give" là "gave".'],
    ['Chọn từ đúng: "The boy ___ very fast to catch the school bus."', 'ran', ['run', 'runned', 'running'], 'Quá khứ của "run" là "ran".'],
    ['Chọn từ đúng: "We ___ lots of orange juice after the football match."', 'drank', ['drink', 'drinked', 'drinking'], 'Quá khứ của "drink" là "drank".'],
    ['Chọn từ đúng: "Last year, I ___ my bike to school every day."', 'rode', ['ride', 'rided', 'riding'], 'Quá khứ của "ride" là "rode".'],
    ['Chọn từ đúng: "In Art class yesterday, we ___ a picture of our school."', 'drew', ['draw', 'drawed', 'drawing'], 'Quá khứ của "draw" là "drew".'],
    ['Chọn từ đúng: "He ___ all his homework before watching TV."', 'did', ['do', 'doed', 'doing'], 'Quá khứ của "do" là "did".'],
    ['Chọn từ đúng: "Next year, our school ___ have a bigger library."', 'will', ['did', 'was', 'has'], '"Next year" dùng thì tương lai "will".'],
    ['Chọn từ đúng: "In the future, people ___ travel to the Moon."', 'will', ['did', 'were', 'had'], 'Dự đoán tương lai dùng "will".'],
    ['Chọn từ đúng: "My sister is ___ than me at Maths."', 'better', ['good', 'best', 'more good'], 'So sánh hơn của "good" là "better".'],
    ['Chọn từ đúng: "Which season do you like ___, spring or autumn?"', 'better', ['good', 'more', 'very'], 'So sánh thích hơn giữa 2 thứ dùng "like ... better".'],
    ['Chọn từ đúng: "Don\'t forget to ___ your helmet when you ride a motorbike."', 'wear', ['wearing', 'wore', 'wears'], 'Sau "Don\'t forget to" là động từ nguyên thể "wear".'],
    ['Chọn từ đúng: "My father ___ a newspaper every morning before work."', 'reads', ['read', 'reading', 'to read'], 'Chủ ngữ "My father" ở hiện tại đơn thêm "-s": "reads".'],
    ['Chọn từ đúng: "Last night, we ___ fireworks at the festival."', 'watched', ['watch', 'watching', 'watches'], '"Last night" dùng quá khứ đơn "watched".'],
    ['Chọn từ đúng: "Tomorrow morning, Lan ___ take the bus to school."', 'will', ['did', 'was', 'has'], '"Tomorrow morning" dùng tương lai đơn "will".'],
    ['Chọn từ đúng: "This backpack is ___ than my old one."', 'heavier', ['heavy', 'heaviest', 'more heavy'], 'So sánh hơn của "heavy" đổi "y" thành "i" + "-er": "heavier".'],
    ['Chọn từ đúng: "The countryside is ___ than the big city."', 'quieter', ['quietest', 'quiet', 'more quiet'], 'So sánh hơn của "quiet" là "quieter".'],
    ['Chọn từ đúng: "Which city is ___, Da Nang or Hue?"', 'larger', ['large', 'largest', 'more large'], 'So sánh hai thành phố dùng "larger".'],
    ['Chọn từ đúng: "If you have an earache, you ___ go swimming."', "shouldn't", ['should', 'can', 'will'], 'Đau tai không nên đi bơi ("shouldn\'t").'],
    ['Chọn từ đúng: "You should ___ early if you want to catch the first train."', 'get up', ['gets up', 'got up', 'getting up'], 'Sau "should" dùng động từ nguyên thể "get up".'],
    ['Chọn từ đúng: "He speaks English ___ because he practices with tourists."', 'fluently', ['fluent', 'more fluent', 'fluenter'], 'Bổ nghĩa cho động từ "speaks" dùng trạng từ "fluently".'],
    ['Chọn từ đúng: "Did Nam ___ his grandparents last weekend?"', 'visit', ['visited', 'visits', 'visiting'], 'Sau trợ động từ "Did" là động từ nguyên thể "visit".'],
    ['Chọn từ đúng: "They ___ play football yesterday because it was stormy."', "didn't", ["don't", "weren't", "won't"], 'Phủ định quá khứ đơn với động từ thường dùng "didn\'t".'],
    ['Chọn từ đúng: "How ___ did it take to fly from Ha Noi to Ho Chi Minh City?"', 'long', ['far', 'often', 'many'], 'Hỏi mất bao lâu ("How long did it take...").'],
    ['Chọn từ đúng: "The trip by plane takes about two ___."', 'hours', ['kilometres', 'times', 'seasons'], 'Đơn vị thời gian đi máy bay là giờ ("hours").'],
    ['Chọn từ đúng: "In the future, cars might run on ___ energy."', 'solar', ['wood', 'paper', 'plastic'], 'Ô tô tương lai dùng năng lượng mặt trời ("solar energy").'],
    ['Chọn từ đúng: "What happens if you ___ down the stairs?"', 'run', ['ran', 'running', 'runs'], 'Điều kiện loại 1 mệnh đề If dùng hiện tại đơn "run".'],
    ['Chọn từ đúng: "A fox is ___ than a goose in the fable."', 'cleverer', ['cleverest', 'clever', 'most clever'], 'So sánh hơn giữa hai con vật dùng "cleverer".'],
    ['Chọn từ đúng: "My hometown is ___ and peaceful with lots of green fields."', 'quiet', ['noisy', 'crowded', 'busy'], '"quiet and peaceful" là cụm miêu tả vùng quê yên tĩnh, thanh bình.'],
    ['Chọn từ đúng: "Remember to pack a warm ___ for your trip to Sa Pa in winter."', 'coat', ['swimsuit', 'T-shirt', 'shorts'], 'Đi Sa Pa mùa đông lạnh nên mang áo khoác ấm ("coat").'],
    ['Chọn từ đúng: "We stayed ___ a small hotel near My Khe Beach."', 'in', ['to', 'from', 'of'], 'Cụm từ đúng là "stay in a hotel" (hoặc "at a hotel").'],
    ['Chọn từ đúng: "My family went ___ a picnic in the mountains last Sunday."', 'on', ['in', 'at', 'by'], 'Cụm cố định "go on a picnic" (đi dã ngoại).'],
    ['Chọn từ đúng: "She often ___ short stories to improve her English vocabulary."', 'reads', ['read', 'reading', 'to read'], 'Chủ ngữ "She" ở hiện tại đơn chia "reads".'],
    ['Chọn từ đúng: "He writes new words in his ___ and reads them aloud."', 'notebook', ['fridge', 'helmet', 'ferry'], 'Ghi từ mới vào vở ("notebook").']
  ]
  for (const t of trans5) out.push(t)

  return out
}

export const questions = buildTiengAnhGrade(5, {
  easy: buildEasy(),
  medium: buildMedium(),
  hard: buildHard()
})
