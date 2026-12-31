import { buildTiengAnhGrade, type TiengAnhTuple } from './helpers'

// Lớp 4 (GDPT 2018): Quốc gia & Quốc tịch, Tháng & Ngày tháng thứ tự, Giờ giấc,
// Môn học, Nghề nghiệp & Nơi làm việc, Thì Hiện tại đơn ngôi 3 số ít, Quá khứ của To Be (was/were),
// Hỏi giá (How much), Chỉ đường (turn left/right, go straight).

const COUNTRIES: readonly [string, string, string, string][] = [
  ['Viet Nam', 'Vietnamese', 'Việt Nam', 'Japanese/Thai/Chinese'],
  ['England', 'English', 'nước Anh', 'American/Australian/French'],
  ['America', 'American', 'nước Mỹ', 'English/Canadian/Australian'],
  ['Australia', 'Australian', 'nước Úc', 'American/English/Malaysian'],
  ['Malaysia', 'Malaysian', 'Ma-lai-xi-a', 'Singaporean/Indonesian/Thai'],
  ['Singapore', 'Singaporean', 'Xin-ga-po', 'Malaysian/Vietnamese/Japanese'],
  ['Thailand', 'Thai', 'Thái Lan', 'Chinese/Korean/Malaysian'],
  ['China', 'Chinese', 'Trung Quốc', 'Japanese/Korean/Vietnamese'],
  ['Korea', 'Korean', 'Hàn Quốc', 'Japanese/Chinese/Thai'],
  ['France', 'French', 'nước Pháp', 'English/German/Spanish']
]

const MONTHS: readonly [number, string, string][] = [
  [1, 'January', 'Tháng Một'],
  [2, 'February', 'Tháng Hai'],
  [3, 'March', 'Tháng Ba'],
  [4, 'April', 'Tháng Tư'],
  [5, 'May', 'Tháng Năm'],
  [6, 'June', 'Tháng Sáu'],
  [7, 'July', 'Tháng Bảy'],
  [8, 'August', 'Tháng Tám'],
  [9, 'September', 'Tháng Chín'],
  [10, 'October', 'Tháng Mười'],
  [11, 'November', 'Tháng Mười Một'],
  [12, 'December', 'Tháng Mười Hai']
]

const SUBJECTS: readonly [string, string, string][] = [
  ['Toán học', 'Maths', 'Science/History/Music'],
  ['Khoa học', 'Science', 'Maths/Geography/Art'],
  ['Lịch sử', 'History', 'Geography/Science/English'],
  ['Địa lí', 'Geography', 'History/Maths/PE'],
  ['Âm nhạc', 'Music', 'Art/IT/Vietnamese'],
  ['Mĩ thuật', 'Art', 'Music/Science/Maths'],
  ['Tin học', 'IT', 'PE/History/English'],
  ['Thể dục', 'PE', 'IT/Music/Geography'],
  ['Tiếng Việt', 'Vietnamese', 'English/Maths/History'],
  ['Tiếng Anh', 'English', 'Vietnamese/Science/Art']
]

const JOBS: readonly [string, string, string, string][] = [
  ['bác sĩ', 'doctor', 'hospital', 'school/farm/factory'],
  ['y tá', 'nurse', 'hospital', 'office/bakery/cinema'],
  ['nông dân', 'farmer', 'farm', 'hospital/school/airport'],
  ['công nhân', 'factory worker', 'factory', 'hospital/library/zoo'],
  ['đầu bếp', 'chef', 'restaurant', 'hospital/farm/post office'],
  ['phi công', 'pilot', 'airport', 'hospital/farm/supermarket'],
  ['tài xế', 'driver', 'bus station', 'hospital/library/bakery'],
  ['nhân viên văn phòng', 'clerk', 'office', 'farm/zoo/hospital'],
  ['ca sĩ', 'singer', 'theatre', 'hospital/factory/farm'],
  ['cảnh sát', 'policeman', 'police station', 'bakery/farm/library']
]

const ROUTINES: readonly [string, string, string][] = [
  ['thức dậy', 'get up', 'go to bed/have dinner/watch TV'],
  ['đánh răng', 'brush my teeth', 'wash my face/comb my hair/have lunch'],
  ['rửa mặt', 'wash my face', 'brush my teeth/go to school/do homework'],
  ['ăn sáng', 'have breakfast', 'have lunch/have dinner/go to bed'],
  ['đi học', 'go to school', 'go home/go to bed/get up'],
  ['ăn trưa', 'have lunch', 'have breakfast/have dinner/get up'],
  ['làm bài tập về nhà', 'do homework', 'watch TV/play football/go to sleep'],
  ['ăn tối', 'have dinner', 'have breakfast/have lunch/go to school'],
  ['đi ngủ', 'go to bed', 'get up/go to school/have breakfast'],
  ['về nhà', 'go home', 'go to school/get up/brush teeth']
]

function buildEasy(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['"a quarter past eight" là mấy giờ?', '8:15', ['8:30', '8:45', '7:45'], '"a quarter past eight" nghĩa là 8 giờ 15 phút.'],
    ['"a quarter to nine" là mấy giờ?', '8:45', ['9:15', '8:15', '9:45'], '"a quarter to nine" nghĩa là 9 giờ kém 15 phút (8:45).'],
    ['"ten o\'clock" là mấy giờ?', '10:00', ['10:10', '10:30', '12:10'], '"o\'clock" dùng cho giờ đúng: 10:00.'],
    ['"half past six" là mấy giờ?', '6:30', ['6:15', '6:45', '7:30'], '"half past six" nghĩa là 6 giờ 30 phút.'],
    ['"nine fifteen" là mấy giờ?', '9:15', ['9:50', '9:45', '9:05'], '"nine fifteen" là 9 giờ 15 phút.'],
    ['"eleven thirty" là mấy giờ?', '11:30', ['11:13', '11:45', '12:30'], '"eleven thirty" là 11 giờ 30 phút.'],
    ['Từ "tall" có nghĩa là gì?', 'cao', ['thấp', 'béo', 'gầy'], '"tall" nghĩa là cao.'],
    ['Từ "short" khi tả chiều cao nghĩa là gì?', 'thấp', ['cao', 'to', 'mập'], '"short" nghĩa là thấp/ngắn.'],
    ['Từ "slim" nghĩa là gì?', 'mảnh mai, thon gọn', ['mập mạp', 'cao lớn', 'già nua'], '"slim" nghĩa là mảnh mai, thon gọn.'],
    ['Từ "strong" nghĩa là gì?', 'khỏe mạnh', ['yếu ớt', 'nhỏ bé', 'chậm chạp'], '"strong" nghĩa là khỏe mạnh.'],
    ['Món "beef" là thịt gì?', 'thịt bò', ['thịt lợn', 'thịt gà', 'cá'], '"beef" là thịt bò.'],
    ['Món "pork" là thịt gì?', 'thịt lợn (heo)', ['thịt bò', 'thịt gà', 'thịt vịt'], '"pork" là thịt lợn.'],
    ['Đồ uống "lemonade" là gì?', 'nước chanh', ['nước cam', 'nước táo', 'sữa tươi'], '"lemonade" là nước chanh.'],
    ['Từ "bakery" là nơi nào?', 'tiệm bánh', ['hiệu sách', 'bệnh viện', 'rạp chiếu phim'], '"bakery" là tiệm bánh mì/bánh ngọt.'],
    ['Từ "pharmacy" là nơi nào?', 'hiệu thuốc', ['siêu thị', 'bưu điện', 'công viên'], '"pharmacy" là hiệu thuốc.'],
    ['Từ "bookshop" là nơi nào?', 'hiệu sách', ['tiệm bánh', 'bể bơi', 'sân bay'], '"bookshop" là hiệu sách.'],
    ['Từ "supermarket" là nơi nào?', 'siêu thị', ['bệnh viện', 'trường học', 'sở thú'], '"supermarket" là siêu thị.'],
    ['Từ "cinema" là nơi nào?', 'rạp chiếu phim', ['bưu điện', 'nhà hàng', 'hiệu thuốc'], '"cinema" là rạp chiếu phim.'],
    ['Từ "swimming pool" là nơi nào?', 'bể bơi', ['sân bóng', 'công viên', 'nhà ga'], '"swimming pool" là bể bơi.'],
    ['Từ "zoo" là nơi nào?', 'sở thú', ['rạp xiếc', 'công viên', 'bảo tàng'], '"zoo" là sở thú.']
  ]

  // 10 quốc gia -> quốc tịch
  for (const [country, nat, , wrongStr] of COUNTRIES) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Người đến từ "${country}" có quốc tịch là gì?`, nat, wrongs, `Quốc tịch của ${country} là "${nat}".`])
  }

  // 10 quốc gia -> nghĩa tiếng Việt
  const countryVi = COUNTRIES.map(x => x[2])
  for (let i = 0; i < COUNTRIES.length; i++) {
    const [country, , vi] = COUNTRIES[i]
    out.push([
      `Tên nước "${country}" trong tiếng Việt là gì?`,
      vi,
      [countryVi[(i + 1) % 10], countryVi[(i + 2) % 10], countryVi[(i + 3) % 10]],
      `"${country}" là ${vi}.`
    ])
  }

  // 12 tháng trong năm (En -> Vi & Vi -> En)
  const monthVi = MONTHS.map(x => x[2])
  const monthEn = MONTHS.map(x => x[1])
  for (let i = 0; i < MONTHS.length; i++) {
    const [, en, vi] = MONTHS[i]
    out.push([
      `Tháng "${en}" là tháng mấy trong năm?`,
      vi,
      [monthVi[(i + 1) % 12], monthVi[(i + 2) % 12], monthVi[(i + 3) % 12]],
      `"${en}" là ${vi}.`
    ])
    out.push([
      `"${vi}" trong tiếng Anh là tháng nào?`,
      en,
      [monthEn[(i + 1) % 12], monthEn[(i + 2) % 12], monthEn[(i + 3) % 12]],
      `${vi} viết bằng tiếng Anh là "${en}".`
    ])
  }

  // 10 môn học
  for (const [vi, en, wrongStr] of SUBJECTS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Môn học "${vi}" trong tiếng Anh là gì?`, en, wrongs, `"${vi}" là môn "${en}".`])
  }

  // 10 nghề nghiệp -> nơi làm việc
  for (const [, jobEn, place, wrongStr] of JOBS) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`A ${jobEn} works in a ___.`, place, wrongs, `Một ${jobEn} làm việc tại "${place}".`])
  }

  // 10 nghề nghiệp -> tiếng Việt
  const jobVi = JOBS.map(x => x[0])
  for (let i = 0; i < JOBS.length; i++) {
    const [vi, en] = JOBS[i]
    out.push([
      `Nghề nghiệp "${en}" có nghĩa là gì?`,
      vi,
      [jobVi[(i + 1) % 10], jobVi[(i + 2) % 10], jobVi[(i + 3) % 10]],
      `"${en}" nghĩa là ${vi}.`
    ])
  }

  // 10 hoạt động hằng ngày
  for (const [vi, en, wrongStr] of ROUTINES) {
    const wrongs = wrongStr.split('/') as [string, string, string]
    out.push([`Cụm từ "${en}" có nghĩa là gì?`, vi, wrongs, `"${en}" nghĩa là ${vi}.`])
  }

  return out
}

function buildMedium(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    ['Chọn giới từ đúng: "My birthday is ___ the fifth of October."', 'on', ['in', 'at', 'to'], 'Trước ngày cụ thể (the fifth of October) dùng "on".'],
    ['Chọn giới từ đúng: "We have English ___ Monday and Wednesday."', 'on', ['in', 'at', 'from'], 'Trước thứ trong tuần dùng "on".'],
    ['Chọn giới từ đúng: "I go to school ___ seven o\'clock."', 'at', ['on', 'in', 'by'], 'Trước giờ cụ thể dùng "at".'],
    ['Chọn giới từ đúng: "Teachers\' Day is ___ November."', 'in', ['on', 'at', 'under'], 'Trước tháng đứng một mình dùng "in".'],
    ['Chọn từ đúng: "Where are you from?" - "I\'m ___ Viet Nam."', 'from', ['in', 'at', 'on'], 'Trả lời nơi xuất thân dùng "I\'m from + tên nước."'],
    ['Chọn từ đúng: "What nationality is he?" - "He is ___."', 'Australian', ['Australia', 'America', 'England'], 'Hỏi quốc tịch (nationality) phải trả lời bằng tính từ chỉ quốc tịch: "Australian".'],
    ['Chọn từ đúng: "What ___ is it today?" - "It\'s the second of September."', 'date', ['day', 'time', 'month'], '"What date is it today?" dùng để hỏi ngày tháng.'],
    ['Chọn từ đúng: "What ___ is it?" - "It\'s half past four."', 'time', ['date', 'day', 'subject'], '"What time is it?" dùng để hỏi mấy giờ.'],
    ['Chọn từ đúng: "What ___ do you have today?" - "I have Maths and Art."', 'subjects', ['jobs', 'animals', 'drinks'], 'Maths và Art là môn học (subjects).'],
    ['Chọn từ đúng: "When do you have Science?" - "I have it ___ Fridays."', 'on', ['in', 'at', 'to'], 'Trước "Fridays" dùng giới từ "on".'],
    ['Chọn từ đúng: "Would you like some orange juice?" - "Yes, ___."', 'please', ['thank', 'I do', 'I am'], 'Đáp lại lời mời một cách lịch sự dùng "Yes, please."'],
    ['Chọn từ đúng: "Would you like some milk?" - "No, ___. I\'m not thirsty."', 'thanks', ['please', "I don't", "I'm not"], 'Từ chối lời mời lịch sự dùng "No, thanks."'],
    ['Chọn từ đúng: "What does your mother look like?" - "She is ___ and slim."', 'tall', ['kind', 'happy', 'sunny'], '"look like" hỏi ngoại hình nên trả lời bằng tính từ ngoại hình ("tall and slim").'],
    ['Chọn từ đúng: "Who is ___, your father or your brother?"', 'taller', ['tall', 'tallest', 'more tall'], 'So sánh hai người dùng tính từ so sánh hơn: "taller".'],
    ['Chọn từ đúng: "My grandfather is ___ than my father."', 'older', ['old', 'oldest', 'more old'], 'So sánh hơn của tính từ ngắn "old" là "older".'],
    ['Chọn từ đúng: "Why do you want to go to the bookshop?" - "___ I want to buy some books."', 'Because', ['So', 'And', 'But'], 'Trả lời cho câu hỏi "Why" dùng "Because".'],
    ['Chọn từ đúng: "Let\'s go to the ___! I want to buy some bread."', 'bakery', ['pharmacy', 'cinema', 'zoo'], 'Mua bánh mì thì đến tiệm bánh (bakery).'],
    ['Chọn từ đúng: "Let\'s go to the ___! I want to buy some medicine."', 'pharmacy', ['bakery', 'bookshop', 'supermarket'], 'Mua thuốc thì đến hiệu thuốc (pharmacy).'],
    ['Chọn từ đúng: "Let\'s go to the ___! I want to see a new film."', 'cinema', ['bakery', 'pharmacy', 'hospital'], 'Xem phim thì đến rạp chiếu phim (cinema).'],
    ['Chọn từ đúng: "What\'s your favorite ___?" - "I like beef and rice."', 'food', ['drink', 'subject', 'animal'], 'Beef và rice là đồ ăn (food).']
  ]

  // 20 câu chia động từ Hiện tại đơn ngôi 3 số ít (-s / -es / ies / has)
  const presSimple3rd: readonly [string, string, [string, string, string], string][] = [
    ['My brother ___ to school by bike every morning.', 'goes', ['go', 'going', 'to go'], '"My brother" (he) nên "go" thêm "-es" thành "goes".'],
    ['Lan ___ TV with her family after dinner.', 'watches', ['watch', 'watching', 'watched'], '"Lan" (she) nên "watch" thêm "-es" thành "watches".'],
    ['He ___ his teeth at six thirty every day.', 'brushes', ['brush', 'brushing', 'brushed'], '"He" nên "brush" thêm "-es" thành "brushes".'],
    ['She ___ her face before breakfast.', 'washes', ['wash', 'washing', 'washed'], '"She" nên "wash" thêm "-es" thành "washes".'],
    ['Mr. Hung ___ English at a primary school.', 'teaches', ['teach', 'teaching', 'taught'], '"Mr. Hung" (he) nên "teach" thêm "-es" thành "teaches".'],
    ['Mai ___ English and Maths on Tuesdays.', 'studies', ['study', 'studys', 'studying'], 'Động từ tận cùng phụ âm + "y" đổi "y" thành "i" + "-es": "studies".'],
    ['My father ___ lunch at twelve o\'clock.', 'has', ['have', 'haves', 'having'], 'Ngôi 3 số ít của "have" là "has".'],
    ['She ___ her homework in the evening.', 'does', ['do', 'doing', 'done'], 'Ngôi 3 số ít của "do" là "does".'],
    ['Tom ___ up at six fifteen every morning.', 'gets', ['get', 'getting', 'got'], 'Ngôi 3 số ít của "get" là "gets".'],
    ['A chef ___ delicious food in a restaurant.', 'cooks', ['cook', 'cooking', 'cooked'], 'Ngôi 3 số ít "A chef" dùng "cooks".'],
    ['A farmer ___ on a big farm in the countryside.', 'works', ['work', 'working', 'worked'], 'Ngôi 3 số ít "A farmer" dùng "works".'],
    ['My sister ___ playing badminton after school.', 'likes', ['like', 'liking', 'liked'], '"My sister" (she) đi với "likes".'],
    ['He ___ in a small house near the river.', 'lives', ['live', 'living', 'lived'], '"He" đi với "lives".'],
    ['___ your father work in a factory?', 'Does', ['Do', 'Is', 'Are'], 'Câu hỏi với chủ ngữ số ít "your father" dùng trợ động từ "Does".'],
    ['___ your mother like cooking?', 'Does', ['Do', 'Is', 'Has'], 'Câu hỏi với "your mother" (she) dùng "Does".'],
    ['My brother ___ like lemonade.', "doesn't", ["don't", "isn't", "aren't"], 'Phủ định với "My brother" (he) dùng "doesn\'t".'],
    ['She ___ go to school on Sundays.', "doesn't", ["don't", "isn't", "aren't"], 'Phủ định hiện tại đơn với "She" dùng "doesn\'t".'],
    ['___ you have Music on Thursday?', 'Do', ['Does', 'Are', 'Is'], 'Câu hỏi với chủ ngữ "you" dùng "Do".'],
    ['They ___ go to school on Saturday afternoons.', "don't", ["doesn't", "aren't", "isn't"], 'Phủ định với "They" dùng "don\'t".'],
    ['What time ___ Nam get up every day?', 'does', ['do', 'is', 'are'], 'Câu hỏi Wh- với "Nam" (he) dùng trợ động từ "does".']
  ]
  for (const p of presSimple3rd) out.push(p)

  // 12 câu số thứ tự (ngày trong tháng)
  const ordinals: readonly [number, string, [string, string, string]][] = [
    [1, 'first', ['one', 'second', 'third']],
    [2, 'second', ['two', 'first', 'third']],
    [3, 'third', ['three', 'second', 'fourth']],
    [4, 'fourth', ['four', 'fifth', 'fourteenth']],
    [5, 'fifth', ['five', 'fiveth', 'fourth']],
    [8, 'eighth', ['eight', 'eightth', 'ninth']],
    [9, 'ninth', ['nine', 'nineth', 'tenth']],
    [12, 'twelfth', ['twelve', 'twelveth', 'twentieth']],
    [20, 'twentieth', ['twenty', 'twentyth', 'twelfth']],
    [21, 'twenty-first', ['twenty-one', 'twenty-second', 'twenty-third']],
    [22, 'twenty-second', ['twenty-two', 'twenty-first', 'twenty-third']],
    [30, 'thirtieth', ['thirty', 'thirtyth', 'thirteenth']]
  ]
  for (const [num, ord, wrongs] of ordinals) {
    out.push([
      `Số thứ tự (dùng để đọc ngày) của số ${num} là gì?`,
      ord,
      wrongs,
      `Số thứ tự của ${num} là "${ord}".`
    ])
  }

  // 12 câu thứ tự các tháng
  for (let i = 0; i < 12; i++) {
    const [, cur] = MONTHS[i]
    const [, next] = MONTHS[(i + 1) % 12]
    const w1 = MONTHS[(i + 2) % 12][1]
    const w2 = MONTHS[(i + 3) % 12][1]
    const w3 = MONTHS[(i + 11) % 12][1]
    if (cur !== 'April') {
      out.push([
        `Tháng nào đứng ngay sau tháng ${cur}?`,
        next,
        [w1, w2, w3],
        `Ngay sau tháng ${cur} là tháng ${next}.`
      ])
    }
  }

  // 20 câu từ khác loại Lớp 4
  const odd4: readonly [string, string, [string, string, string], string][] = [
    ['Viet Nam, England, Japanese, America', 'Japanese', ['Viet Nam', 'England', 'America'], '"Japanese" là quốc tịch, ba từ kia là tên quốc gia.'],
    ['January, March, Sunday, October', 'Sunday', ['January', 'March', 'October'], '"Sunday" là thứ trong tuần, ba từ kia là tháng trong năm.'],
    ['Maths, Science, History, doctor', 'doctor', ['Maths', 'Science', 'History'], '"doctor" là nghề nghiệp, ba từ kia là môn học.'],
    ['nurse, farmer, pilot, hospital', 'hospital', ['nurse', 'farmer', 'pilot'], '"hospital" là nơi làm việc, ba từ kia là nghề nghiệp.'],
    ['bakery, pharmacy, cinema, beef', 'beef', ['bakery', 'pharmacy', 'cinema'], '"beef" là đồ ăn, ba từ kia là địa điểm.'],
    ['tall, short, slim, breakfast', 'breakfast', ['tall', 'short', 'slim'], '"breakfast" là bữa ăn, ba từ kia là tính từ chỉ ngoại hình.'],
    ['pork, beef, chicken, lemonade', 'lemonade', ['pork', 'beef', 'chicken'], '"lemonade" là đồ uống, ba từ kia là các loại thịt.'],
    ['first, second, third, four', 'four', ['first', 'second', 'third'], '"four" là số đếm, ba từ kia là số thứ tự.'],
    ['get up, brush teeth, go home, strong', 'strong', ['get up', 'brush teeth', 'go home'], '"strong" là tính từ, ba cụm từ kia là hoạt động hằng ngày.'],
    ['Vietnamese, Thai, Korean, Singapore', 'Singapore', ['Vietnamese', 'Thai', 'Korean'], '"Singapore" là tên quốc gia, ba từ kia là quốc tịch.']
  ]
  for (const [list, ans, wrongs, expl] of odd4) {
    out.push([`Chọn từ khác loại: ${list}.`, ans, wrongs, expl])
  }

  // 18 câu mẫu câu giao tiếp & từ vựng bổ sung (đảm bảo > 96)
  const extraMed4: readonly [string, string, [string, string, string], string][] = [
    ['Chọn câu đúng để hỏi nghề nghiệp của bố bạn:', 'What does your father do?', ['What is your father doing?', 'Where does your father do?', 'Who does your father do?'], 'Hỏi nghề nghiệp dùng "What does + S + do?"'],
    ['Chọn câu đúng để hỏi nơi làm việc của bác sĩ:', 'Where does a doctor work?', ['What does a doctor work?', 'When does a doctor work?', 'Who does a doctor work?'], 'Hỏi nơi làm việc dùng "Where does ... work?"'],
    ['Chọn câu đúng để hỏi ngày sinh nhật của bạn:', 'When is your birthday?', ['Where is your birthday?', 'What is your birthday?', 'Who is your birthday?'], 'Hỏi thời gian/ngày sinh nhật dùng "When".'],
    ['Chọn câu đúng để hỏi bạn muốn ăn gì:', 'What would you like to eat?', ['What do you like to eat?', 'Where would you like to eat?', 'How would you like to eat?'], 'Mời hoặc hỏi lịch sự muốn ăn gì dùng "What would you like to eat?"'],
    ['Chọn câu đúng để hỏi giờ đi học:', 'What time do you go to school?', ['What day do you go to school?', 'When time do you go to school?', 'Where time do you go to school?'], 'Hỏi giờ cụ thể dùng "What time...?"'],
    ['"What does she look like?" nghĩa là gì?', 'Cô ấy trông như thế nào (ngoại hình)?', ['Cô ấy thích cái gì?', 'Cô ấy làm nghề gì?', 'Cô ấy đang nhìn gì?'], '"look like" hỏi về ngoại hình.'],
    ['"I\'d like some water, please." là viết tắt của:', 'I would like some water, please.', ['I did like some water, please.', 'I had like some water, please.', 'I could like some water, please.'], '"I\'d like" là viết tắt của "I would like".'],
    ['Ngày Quốc tế Thiếu nhi 1/6 viết bằng tiếng Anh là:', 'the first of June', ['the one of June', 'the first of July', 'the first of May'], 'Ngày 1 tháng 6 là "the first of June".'],
    ['Ngày Nhà giáo Việt Nam 20/11 viết bằng tiếng Anh là:', 'the twentieth of November', ['the twenty of November', 'the twelfth of November', 'the twentieth of December'], 'Ngày 20 tháng 11 là "the twentieth of November".'],
    ['Ngày Quốc khánh Việt Nam 2/9 viết bằng tiếng Anh là:', 'the second of September', ['the two of September', 'the third of September', 'the second of October'], 'Ngày 2 tháng 9 là "the second of September".'],
    ['Ngày Tết dương lịch 1/1 viết bằng tiếng Anh là:', 'the first of January', ['the first of February', 'the one of January', 'the second of January'], 'Ngày 1 tháng 1 là "the first of January".'],
    ['Ngày lễ Giáng sinh 25/12 viết bằng tiếng Anh là:', 'the twenty-fifth of December', ['the twenty-five of December', 'the twenty-fourth of December', 'the twenty-fifth of November'], 'Ngày 25 tháng 12 là "the twenty-fifth of December".'],
    ['Môn học nào giúp em học về các con số và phép tính?', 'Maths', ['Music', 'Art', 'Geography'], 'Môn Toán (Maths) học về con số và phép tính.'],
    ['Môn học nào giúp em tìm hiểu về bản đồ, sông núi và khí hậu?', 'Geography', ['History', 'IT', 'PE'], 'Môn Địa lí (Geography) tìm hiểu về bản đồ, sông núi, khí hậu.'],
    ['Môn học nào giúp em tìm hiểu các sự kiện trong quá khứ?', 'History', ['Science', 'Maths', 'Art'], 'Môn Lịch sử (History) tìm hiểu các sự kiện quá khứ.'],
    ['Môn học nào giúp em biết cách sử dụng máy tính?', 'IT', ['PE', 'Music', 'Vietnamese'], 'Môn Tin học (IT - Information Technology) học về máy tính.'],
    ['Môn học nào giúp em rèn luyện sức khỏe và chơi thể thao?', 'PE', ['IT', 'Art', 'Science'], 'Môn Thể dục (PE - Physical Education) rèn luyện thể thao.'],
    ['Môn học nào giúp em tìm hiểu về thực vật, động vật và thiên nhiên?', 'Science', ['History', 'Music', 'Maths'], 'Môn Khoa học (Science) tìm hiểu về tự nhiên.'],
    ['Chọn từ đúng: "What time does she ___ breakfast?"', 'have', ['has', 'having', 'had'], 'Sau trợ động từ "does", động từ giữ nguyên thể "have".'],
    ['Chọn từ đúng: "We ___ Maths every Tuesday and Friday."', 'have', ['has', 'having', 'are'], 'Chủ ngữ "We" đi với "have".'],
    ['Chọn từ đúng: "My sister ___ to bed at ten o\'clock."', 'goes', ['go', 'going', 'went'], 'Chủ ngữ "My sister" (she) ở hiện tại đơn chia "goes".'],
    ['Chọn từ đúng: "He can ___ the guitar very well."', 'play', ['plays', 'playing', 'played'], 'Sau động từ khuyết thiếu "can" là động từ nguyên thể "play".'],
    ['Chọn từ đúng: "Can you ___ a horse?"', 'ride', ['rides', 'riding', 'rode'], 'Sau "Can you" là động từ nguyên thể "ride".'],
    ['Chọn từ đúng: "My grandparents live in a ___ house in the village."', 'small', ['tallest', 'older', 'biggest'], 'Trước danh từ không có "the" hoặc "than", dùng tính từ gốc "small".'],
    ['Chọn từ đúng: "Look! There is a bakery ___ the left of the bookshop."', 'on', ['in', 'at', 'by'], 'Cụm từ chỉ vị trí chuẩn là "on the left of".'],
    ['Chọn từ đúng: "Go straight ahead and the cinema is ___ your right."', 'on', ['in', 'at', 'to'], 'Cụm từ chỉ đường chuẩn là "on your right".']
  ]
  for (const e of extraMed4) out.push(e)

  return out
}

function buildHard(): readonly TiengAnhTuple[] {
  const out: TiengAnhTuple[] = [
    // was / were
    ['Chọn từ đúng: "Where ___ you yesterday?"', 'were', ['was', 'are', 'is'], 'Chủ ngữ "you" ở thì quá khứ đi với "were".'],
    ['Chọn từ đúng: "I ___ at home yesterday morning."', 'was', ['were', 'am', 'are'], 'Chủ ngữ "I" ở thì quá khứ đi với "was".'],
    ['Chọn từ đúng: "They ___ on the beach last weekend."', 'were', ['was', 'are', 'is'], 'Chủ ngữ số nhiều "They" ở quá khứ đi với "were".'],
    ['Chọn từ đúng: "She ___ at the zoo last Sunday."', 'was', ['were', 'is', 'are'], 'Chủ ngữ số ít "She" ở quá khứ đi với "was".'],
    ['Chọn từ đúng: "We ___ in Da Nang last summer."', 'were', ['was', 'are', 'am'], 'Chủ ngữ "We" ở quá khứ đi với "were".'],
    ['Chọn từ đúng: "Nam and Phong ___ at the cinema yesterday evening."', 'were', ['was', 'are', 'is'], '"Nam and Phong" là 2 người (số nhiều) nên dùng "were".'],
    ['Chọn từ đúng: "My mother ___ in the kitchen ten minutes ago."', 'was', ['were', 'is', 'are'], '"ten minutes ago" là quá khứ, chủ ngữ số ít dùng "was".'],
    ['Chọn từ đúng: "___ you at school yesterday?" - "Yes, I was."', 'Were', ['Was', 'Are', 'Did'], 'Câu hỏi với "you" ở quá khứ dùng "Were".'],
    ['Chọn từ đúng: "Was Mai at the library yesterday?" - "No, she ___."', "wasn't", ["weren't", "isn't", "didn't"], 'Phủ định của "Was Mai...?" là "No, she wasn\'t."'],
    ['Chọn từ đúng: "Were they at the park?" - "No, they ___."', "weren't", ["wasn't", "aren't", "don't"], 'Phủ định của "Were they...?" là "No, they weren\'t."'],
    // Prices & Directions
    ['Chọn từ đúng: "___ is this pair of shoes?" - "It\'s 200,000 dong."', 'How much', ['How many', 'How old', 'How tall'], 'Hỏi giá tiền của đồ vật dùng "How much".'],
    ['Chọn từ đúng: "How much ___ these sandals?" - "They\'re 120,000 dong."', 'are', ['is', 'am', 'do'], '"these sandals" là danh từ số nhiều nên dùng "are".'],
    ['Chọn từ đúng: "How much ___ that blue jacket?" - "It\'s 180,000 dong."', 'is', ['are', 'am', 'does'], '"that blue jacket" là số ít nên dùng "is".'],
    ['Để chỉ đường "Đi thẳng rồi rẽ phải", em nói:', 'Go straight and turn right.', ['Go straight and turn left.', 'Turn back and stop.', 'Go straight and sit down.'], '"Go straight" = đi thẳng, "turn right" = rẽ phải.'],
    ['Để chỉ đường "Rẽ trái ở góc đường", em nói:', 'Turn left at the corner.', ['Turn right at the corner.', 'Go straight at the corner.', 'Stop at the corner.'], '"Turn left" = rẽ trái, "at the corner" = ở góc đường.'],
    ['Từ nào nghĩa là "đối diện" khi chỉ vị trí địa điểm?', 'opposite', ['between', 'behind', 'next to'], '"opposite" nghĩa là đối diện.'],
    ['Điền giới từ đúng: "The bakery is ___ the bookshop and the cinema."', 'between', ['opposite', 'under', 'in'], 'Cấu trúc "between A and B" nghĩa là ở giữa hai địa điểm.'],
    ['Điền giới từ đúng: "The pharmacy is ___ the street from the school."', 'across', ['between', 'behind', 'into'], '"across the street" nghĩa là bên kia đường.'],
    ['Khi muốn hỏi số điện thoại của bạn, em nói:', "What's your phone number?", ["Where's your phone number?", "Who's your phone number?", "How's your phone number?"], '"What\'s your phone number?" dùng để hỏi số điện thoại.'],
    ['Khi muốn rủ bạn đi siêu thị: "Would you like ___ to the supermarket?"', 'to go', ['go', 'going', 'goes'], 'Cấu trúc mời mọc chuẩn là "Would you like + to V...?"']
  ]

  // 20 câu sắp xếp từ thành câu hoàn chỉnh Lớp 4
  const scramble4: readonly [string, string, [string, string, string], string][] = [
    ['"from / are / Where / you / ?"', 'Where are you from?', ['Where you are from?', 'Are you from where?', 'From where you are?'], 'Câu hỏi quê quán: "Where are you from?"'],
    ['"get / What / you / up / time / do / ?"', 'What time do you get up?', ['What do time you get up?', 'What time you do get up?', 'Do you get up what time?'], 'Hỏi giờ thức dậy: "What time do you get up?"'],
    ['"birthday / is / When / your / ?"', 'When is your birthday?', ['When your birthday is?', 'Is when your birthday?', 'Your birthday when is?'], 'Hỏi ngày sinh nhật: "When is your birthday?"'],
    ['"like / What / you / would / drink / to / ?"', 'What would you like to drink?', ['What you would like to drink?', 'Would you like what to drink?', 'What to drink would you like?'], 'Hỏi đồ uống lịch sự: "What would you like to drink?"'],
    ['"taller / My / than / is / father / me / ."', 'My father is taller than me.', ['My father taller is than me.', 'Taller than me my father is.', 'Is my father taller than me.'], 'So sánh hơn: S + is + adj-er + than + O.'],
    ['"yesterday / you / Where / were / ?"', 'Where were you yesterday?', ['Where you were yesterday?', 'Were where you yesterday?', 'Yesterday where you were?'], 'Hỏi vị trí trong quá khứ: "Where were you yesterday?"'],
    ['"much / is / How / scarf / this / ?"', 'How much is this scarf?', ['How is much this scarf?', 'How much this scarf is?', 'This scarf is how much?'], 'Hỏi giá tiền: "How much is this scarf?"'],
    ['"works / A / hospital / in / doctor / a / ."', 'A doctor works in a hospital.', ['A hospital works in a doctor.', 'Works a doctor in a hospital.', 'A doctor in a hospital works.'], 'Trật tự đúng: "A doctor works in a hospital."'],
    ['"goes / She / school / to / at / 6:45 / ."', 'She goes to school at 6:45.', ['She go to school at 6:45.', 'At 6:45 she goes school to.', 'Goes she to school at 6:45.'], 'Hiện tại đơn ngôi 3 số ít: "She goes to school at 6:45."'],
    ['"English / We / on / have / Mondays / ."', 'We have English on Mondays.', ['We have on Mondays English.', 'On Mondays have we English.', 'Have we English on Mondays.'], 'Trật tự đúng: "We have English on Mondays."']
  ]
  for (const [parts, ans, wrongs, expl] of scramble4) {
    out.push([`Sắp xếp thành câu đúng: ${parts}`, ans, wrongs, expl])
  }

  // 20 câu đọc hiểu & suy luận thực tế (giờ, giá tiền, thời khóa biểu)
  const wordProblems4: readonly [string, string, [string, string, string], string][] = [
    ['Mai gets up at 6:00 and has breakfast 30 minutes later. What time does she have breakfast?', '6:30', ['6:15', '7:00', '5:30'], '6:00 + 30 phút = 6:30 (half past six).'],
    ['Nam starts homework at 7:15 and finishes at 8:00. How long does he study?', '45 minutes', ['30 minutes', '60 minutes', '15 minutes'], 'Từ 7:15 đến 8:00 là 45 phút.'],
    ['A T-shirt is 80,000 dong and a cap is 35,000 dong. How much are both?', '115,000 dong', ['105,000 dong', '125,000 dong', '95,000 dong'], '80,000 + 35,000 = 115,000 dong.'],
    ['Lan has 100,000 dong. She buys a book for 45,000 dong. How much money does she have left?', '55,000 dong', ['65,000 dong', '45,000 dong', '50,000 dong'], '100,000 - 45,000 = 55,000 dong.'],
    ['Today is Wednesday. What day was it yesterday?', 'Tuesday', ['Thursday', 'Monday', 'Friday'], 'Hôm nay là Thứ Tư thì hôm qua (yesterday) là Thứ Ba (Tuesday).'],
    ['Last month was August. What month is it now?', 'September', ['July', 'October', 'November'], 'Sau tháng Tám (August) là tháng Chín (September).'],
    ['Next month will be December. What month is it now?', 'November', ['October', 'January', 'September'], 'Trước tháng Mười Hai (December) là tháng Mười Một (November).'],
    ['Đọc đoạn ngắn: "Phong is from Viet Nam. His friend Akiko is from Japan." Akiko có quốc tịch gì?', 'Japanese', ['Vietnamese', 'Chinese', 'Korean'], 'Akiko đến từ Japan nên có quốc tịch Japanese.'],
    ['Đọc đoạn ngắn: "My aunt works in a hospital. She helps doctors take care of sick people." Dì của bạn ấy làm nghề gì?', 'A nurse', ['A farmer', 'A pilot', 'A teacher'], 'Làm việc ở bệnh viện và phụ bác sĩ chăm sóc bệnh nhân là y tá (nurse).'],
    ['Đọc đoạn ngắn: "On Sundays, I don\'t go to school. I often visit my grandparents." Chủ Nhật bạn nhỏ làm gì?', 'Thăm ông bà.', ['Đi học ở trường.', 'Đi làm ở văn phòng.', 'Đi siêu thị mua thuốc.'], '"visit my grandparents" là đi thăm ông bà.'],
    ['Đọc đoạn ngắn: "Tom is 140 cm tall. Ben is 135 cm tall." Câu nào đúng?', 'Tom is taller than Ben.', ['Ben is taller than Tom.', 'Tom is shorter than Ben.', 'Tom and Ben are the same height.'], '140 cm > 135 cm nên Tom cao hơn Ben ("taller than").'],
    ['Đọc đoạn ngắn: "My grandpa is 70 years old. My dad is 40 years old." Câu nào đúng?', 'My grandpa is older than my dad.', ['My dad is older than my grandpa.', 'My grandpa is younger than my dad.', 'My dad is 70 years old.'], '70 > 40 nên ông lớn tuổi hơn bố ("older than").'],
    ['Nếu em muốn mua tem và gửi thư cho bạn ở xa, em đi đến đâu?', 'post office', ['bakery', 'pharmacy', 'cinema'], 'Bưu điện (post office) là nơi mua tem và gửi thư.'],
    ['Nếu em muốn xem các loài động vật hoang dã như sư tử, voi, khỉ, em đi đến đâu?', 'zoo', ['bookshop', 'bakery', 'hospital'], 'Sở thú (zoo) là nơi nuôi và trưng bày động vật.'],
    ['Nếu em muốn mua rau củ, trái cây, sữa và bánh kẹo trong một cửa hàng lớn, em đi đến đâu?', 'supermarket', ['pharmacy', 'post office', 'cinema'], 'Siêu thị (supermarket) bán nhiều loại thực phẩm và hàng hóa.'],
    ['Nếu em có môn Maths vào Thứ Hai và Thứ Năm, một tuần em học Toán mấy buổi?', 'twice a week', ['once a week', 'three times a week', 'every day'], 'Hai buổi một tuần là "twice a week".'],
    ['Nếu em có môn Art chỉ vào Thứ Sáu hằng tuần, một tuần em học Mĩ thuật mấy buổi?', 'once a week', ['twice a week', 'three times a week', 'four times a week'], 'Một buổi một tuần là "once a week".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'My sister goes to bed at 9:30.', ['My sister go to bed at 9:30.', 'My sister going to bed at 9:30.', 'My sister goes to bed on 9:30.'], '"My sister" dùng "goes" và trước giờ dùng "at".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Were you at the zoo yesterday?', ['Was you at the zoo yesterday?', 'Are you at the zoo yesterday?', 'Did you at the zoo yesterday?'], 'Với "you" và "yesterday", quá khứ của "to be" là "Were".'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'How much is this yellow T-shirt?', ['How many is this yellow T-shirt?', 'How much are this yellow T-shirt?', 'How old is this yellow T-shirt?'], 'Hỏi giá một chiếc áo số ít dùng "How much is...".']
  ]
  for (const wp of wordProblems4) out.push(wp)

  // 36 câu chia động từ & dịch Việt -> Anh chuẩn Lớp 4 (đảm bảo > 96)
  const transAndGrammar4: readonly [string, string, [string, string, string], string][] = [
    ['Dịch sang tiếng Anh: "Bạn đến từ đâu?"', 'Where are you from?', ['Where do you from?', 'What are you from?', 'Who are you from?'], '"Where are you from?" là câu hỏi quê quán chuẩn.'],
    ['Dịch sang tiếng Anh: "Mình là người Việt Nam."', 'I am Vietnamese.', ['I am Viet Nam.', 'I from Vietnamese.', 'My nationality Viet Nam.'], 'Dùng tính từ quốc tịch "Vietnamese" sau "I am".'],
    ['Dịch sang tiếng Anh: "Hôm nay là thứ mấy?"', 'What day is it today?', ['What date is it today?', 'What time is it today?', 'What month is it today?'], '"What day is it today?" hỏi thứ trong tuần.'],
    ['Dịch sang tiếng Anh: "Hôm nay là ngày mấy?"', 'What date is it today?', ['What day is it today?', 'What time is it today?', 'What year is it today?'], '"What date is it today?" hỏi ngày tháng.'],
    ['Dịch sang tiếng Anh: "Bố của bạn làm nghề gì?"', 'What does your father do?', ['What is your father?', 'Where does your father work?', 'Who is your father?'], '"What does your father do?" hỏi nghề nghiệp của bố.'],
    ['Dịch sang tiếng Anh: "Anh ấy là một bác sĩ."', 'He is a doctor.', ['He works a doctor.', 'He is doctor.', 'He does a doctor.'], 'Trước danh từ nghề nghiệp số ít dùng mạo từ "a/an": "He is a doctor."'],
    ['Dịch sang tiếng Anh: "Mình thức dậy lúc 6 giờ 15 phút."', 'I get up at six fifteen.', ['I get up on six fifteen.', 'I get up in six fifteen.', 'I gets up at six fifteen.'], '"at" đi với giờ và "I" đi với "get up".'],
    ['Dịch sang tiếng Anh: "Bạn có thích uống nước cam không?"', 'Would you like some orange juice?', ['Do you would like orange juice?', 'Are you like orange juice?', 'Can you like orange juice?'], 'Lời mời lịch sự dùng "Would you like some...?"'],
    ['Dịch sang tiếng Anh: "Hôm qua cậu đã ở đâu?"', 'Where were you yesterday?', ['Where was you yesterday?', 'Where are you yesterday?', 'Where did you yesterday?'], '"you" ở thì quá khứ đơn của "to be" dùng "were".'],
    ['Dịch sang tiếng Anh: "Chiếc váy này giá bao nhiêu tiền?"', 'How much is this dress?', ['How many is this dress?', 'How much are this dress?', 'What price are this dress?'], 'Hỏi giá một chiếc váy dùng "How much is this dress?"'],
    ['Chọn từ đúng: "What time ___ your sister have lunch?"', 'does', ['do', 'is', 'are'], '"your sister" là ngôi 3 số ít nên dùng "does".'],
    ['Chọn từ đúng: "What subjects ___ they have on Friday?"', 'do', ['does', 'are', 'is'], 'Chủ ngữ "they" dùng trợ động từ "do".'],
    ['Chọn từ đúng: "His birthday is ___ July."', 'in', ['on', 'at', 'to'], 'Trước tháng đứng một mình dùng "in".'],
    ['Chọn từ đúng: "Her birthday is ___ the tenth of May."', 'on', ['in', 'at', 'from'], 'Trước ngày cụ thể dùng "on".'],
    ['Chọn từ đúng: "My uncle is a pilot. He flies ___."', 'planes', ['trains', 'buses', 'boats'], 'Phi công (pilot) lái máy bay (planes).'],
    ['Chọn từ đúng: "My aunt is a teacher. She works at a ___."', 'school', ['hospital', 'factory', 'airport'], 'Giáo viên làm việc ở trường học (school).'],
    ['Chọn từ đúng: "The opposite of \'big\' is \'small\'. The opposite of \'tall\' is ___."', 'short', ['long', 'slim', 'young'], 'Trái nghĩa với "tall" (cao) là "short" (thấp).'],
    ['Chọn từ đúng: "The opposite of \'young\' (trẻ) is ___."', 'old', ['new', 'tall', 'thin'], 'Trái nghĩa với "young" (trẻ) là "old" (già/lớn tuổi).'],
    ['Chọn từ đúng: "The opposite of \'strong\' (khỏe) is ___."', 'weak', ['heavy', 'fast', 'big'], 'Trái nghĩa với "strong" (khỏe) là "weak" (yếu).'],
    ['Chọn từ đúng: "The opposite of \'fat\' (béo) is ___."', 'thin', ['tall', 'short', 'strong'], 'Trái nghĩa với "fat" (béo) là "thin" (gầy).'],
    ['Chọn dạng đúng: "An elephant is ___ than a mouse."', 'bigger', ['big', 'biggest', 'more big'], 'So sánh hơn của "big" gấp đôi "g": "bigger".'],
    ['Chọn dạng đúng: "A mouse is ___ than a cat."', 'smaller', ['small', 'smallest', 'more small'], 'So sánh hơn của "small" là "smaller".'],
    ['Chọn dạng đúng: "A plane is ___ than a bike."', 'faster', ['fast', 'fastest', 'more fast'], 'So sánh hơn của "fast" là "faster".'],
    ['Chọn dạng đúng: "A turtle is ___ than a rabbit."', 'slower', ['slow', 'slowest', 'more slow'], 'So sánh hơn của "slow" là "slower".'],
    ['Chọn từ đúng: "I\'m hungry. Let\'s eat some ___."', 'noodles', ['water', 'milk', 'lemonade'], 'Đói bụng (hungry) thì ăn đồ ăn (noodles).'],
    ['Chọn từ đúng: "I\'m thirsty. Let\'s drink some ___."', 'water', ['beef', 'bread', 'pork'], 'Khát nước (thirsty) thì uống nước (water).'],
    ['Chọn từ đúng: "I want to buy a new comic book. Let\'s go to the ___."', 'bookshop', ['bakery', 'pharmacy', 'hospital'], 'Mua truyện tranh ở hiệu sách (bookshop).'],
    ['Chọn từ đúng: "Last week, my family ___ in Hue."', 'was', ['were', 'is', 'are'], '"my family" ở đây xét như một tập thể đơn vị số ít dùng "was".'],
    ['Chọn từ đúng: "Yesterday afternoon, the students ___ in the playground."', 'were', ['was', 'are', 'is'], '"the students" số nhiều ở quá khứ dùng "were".'],
    ['Chọn từ đúng: "There ___ a lot of animals at the zoo last Sunday."', 'were', ['was', 'are', 'is'], '"a lot of animals" số nhiều ở quá khứ dùng "were".'],
    ['Chọn từ đúng: "There ___ a big cake on the table yesterday."', 'was', ['were', 'is', 'are'], '"a big cake" số ít ở quá khứ dùng "was".'],
    ['Chọn từ đúng: "What ___ the weather like yesterday?"', 'was', ['were', 'is', 'are'], '"the weather" số ít ở quá khứ dùng "was".'],
    ['Chọn từ đúng: "What ___ your favorite drink?" - "I like milk tea."', 'is', ['are', 'am', 'do'], '"your favorite drink" số ít nên dùng "is".'],
    ['Chọn từ đúng: "What ___ your favorite subjects?" - "Maths and English."', 'are', ['is', 'am', 'does'], '"subjects" số nhiều nên dùng "are".'],
    ['Chọn từ đúng: "How ___ does your father go to work?" - "By motorbike."', 'does', ['do', 'is', 'are'], 'Với động từ thường "go" và chủ ngữ "your father", dùng "How ... does".'],
    ['Chọn từ đúng: "Excuse me, ___ is the nearest bakery?"', 'where', ['what', 'who', 'when'], 'Hỏi vị trí địa điểm dùng "where".'],
    ['Đọc đoạn ngắn: "Phong usually walks to school at 6:40. It takes him 20 minutes." Phong đến trường lúc mấy giờ?', '7:00', ['6:50', '7:10', '6:55'], '6:40 + 20 phút = 7:00.'],
    ['Đọc đoạn ngắn: "Linda is from England. Her cousin Peter is from America." Quốc tịch của Peter là gì?', 'American', ['English', 'Australian', 'Canadian'], 'Peter đến từ America nên có quốc tịch American.'],
    ['Chọn từ đúng: "What time ___ the English lesson start?"', 'does', ['do', 'is', 'are'], '"the English lesson" là số ít nên dùng trợ động từ "does".'],
    ['Chọn từ đúng: "My sister and I ___ at the swimming pool last Saturday."', 'were', ['was', 'are', 'am'], '"My sister and I" là 2 người (số nhiều) ở quá khứ nên dùng "were".'],
    ['Chọn từ đúng: "Where ___ your father yesterday evening?" - "He was at the office."', 'was', ['were', 'is', 'did'], '"your father" số ít ở quá khứ dùng "was".'],
    ['Chọn từ đúng: "Two notebooks cost 30,000 dong. How much is one notebook?"', '15,000 dong', ['10,000 dong', '20,000 dong', '60,000 dong'], '30,000 / 2 = 15,000 dong.'],
    ['Chọn từ đúng: "A glass of orange juice is 25,000 dong. How much are three glasses?"', '75,000 dong', ['50,000 dong', '65,000 dong', '80,000 dong'], '25,000 x 3 = 75,000 dong.'],
    ['Sắp xếp thành câu đúng: "is / bakery / The / opposite / park / the / ."', 'The bakery is opposite the park.', ['The bakery opposite is the park.', 'Opposite is the park the bakery.', 'The park opposite is the bakery.'], 'Cấu trúc chỉ vị trí: "The bakery is opposite the park."'],
    ['Sắp xếp thành câu đúng: "go / Let\'s / to / zoo / the / Sunday / on / ."', "Let's go to the zoo on Sunday.", ["Go let's to the zoo on Sunday.", "Let's on Sunday go the zoo to.", "Let's go on Sunday to zoo the."], 'Cấu trúc rủ rê: "Let\'s go to the zoo on Sunday."'],
    ['Dịch sang tiếng Anh: "Đi thẳng rồi rẽ trái ở đèn giao thông."', 'Go straight and turn left at the traffic lights.', ['Go straight and turn right at the traffic lights.', 'Turn left and stop at the bakery.', 'Go back and turn left at the corner.'], '"turn left" là rẽ trái, "traffic lights" là đèn giao thông.'],
    ['Dịch sang tiếng Anh: "Mẹ của bạn làm việc ở đâu?"', 'Where does your mother work?', ['What does your mother do?', 'When does your mother work?', 'Where is your mother working?'], 'Hỏi nơi làm việc ở hiện tại đơn: "Where does your mother work?"'],
    ['Câu nào viết ĐÚNG ngữ pháp?', 'Her birthday is on the twelfth of August.', ['Her birthday is in the twelfth of August.', 'Her birthday is on the twelve of August.', 'Her birthday is at the twelfth of August.'], 'Trước ngày cụ thể dùng "on" và số thứ tự "the twelfth".'],
    ['Dịch sang tiếng Anh: "Tôi có thể mua một cái bánh mì ở tiệm bánh."', 'I can buy bread at the bakery.', ['I can buy bread at the pharmacy.', 'I can buy medicine at the bakery.', 'I can buy books at the bakery.'], 'Tiệm bánh ("bakery") là nơi mua bánh mì ("bread").'],
    ['Chọn từ đúng: "My cousin lives in Sydney. She is ___."', 'Australian', ['Australia', 'American', 'British'], 'Sydney thuộc nước Úc (Australia) nên quốc tịch là "Australian".'],
    ['Chọn từ đúng: "Today is Thursday, and tomorrow will be ___."', 'Friday', ['Wednesday', 'Saturday', 'Tuesday'], 'Sau thứ Năm (Thursday) là thứ Sáu (Friday).']
  ]
  for (const tg of transAndGrammar4) out.push(tg)

  return out
}

export const questions = buildTiengAnhGrade(4, {
  easy: buildEasy(),
  medium: buildMedium(),
  hard: buildHard()
})
