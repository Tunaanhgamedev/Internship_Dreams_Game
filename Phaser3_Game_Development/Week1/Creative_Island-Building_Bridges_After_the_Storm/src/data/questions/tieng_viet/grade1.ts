import { tiengVietQuestions } from './seed'
import { TiengVietQuestionCollector } from './helpers'
import type { Question } from '../types'

type QA = readonly [
  question: string,
  correct: string,
  wrongs: readonly [string, string, string],
  explanation: string
]

function buildGrade1Questions(): readonly Question[] {
  const reserved = tiengVietQuestions.map(q => q.question)
  const col = new TiengVietQuestionCollector(1, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 1)

  // ============================================================================
  // EASY — Nhận biết: âm đầu, vần, thanh điệu, quy tắc c/k - g/gh - ng/ngh - qu,
  // từ ngữ sự vật/người thân/trường lớp/con vật/cây trái, chữ hoa đầu câu
  // ============================================================================
  const easyBank: readonly QA[] = [
    // 1. Âm đầu & phần vần cơ bản
    ['Trong tiếng "nắng", âm đầu là âm nào?', 'n', ['l', 'ng', 'ă'], 'Tiếng "nắng" gồm âm đầu "n", vần "ăng" và dấu sắc.'],
    ['Trong tiếng "trường", phần vần là vần nào?', 'ương', ['ươn', 'uông', 'ang'], 'Tiếng "trường" gồm âm đầu "tr", vần "ương" và thanh huyền.'],
    ['Tiếng "chim" có phần vần là vần nào?', 'im', ['in', 'iêm', 'um'], 'Tiếng "chim" gồm âm đầu "ch" và vần "im".'],
    ['Tiếng "sách" có âm đầu là âm nào?', 's', ['x', 'ch', 'a'], 'Tiếng "sách" bắt đầu bằng âm "s", ghép với vần "ach" và dấu sắc.'],
    ['Trong tiếng "thuyền", âm đầu là âm nào?', 'th', ['t', 'tr', 'ch'], 'Tiếng "thuyền" có âm đầu là phụ âm ghép "th".'],
    ['Tiếng "phượng" có phần vần là vần nào?', 'ương', ['ươn', 'uông', 'ưng'], 'Tiếng "phượng" gồm âm đầu "ph", vần "ương" và dấu nặng.'],
    ['Tiếng "khỏe" có phần vần là vần nào?', 'oe', ['oa', 'uê', 'oi'], 'Tiếng "khỏe" gồm âm đầu "kh", vần "oe" và dấu hỏi.'],
    ['Trong tiếng "bưởi", phần vần là vần nào?', 'ươi', ['ươu', 'uôi', 'ơi'], 'Tiếng "bưởi" gồm âm đầu "b", vần "ươi" và dấu hỏi.'],
    ['Tiếng "chuối" có phần vần là vần nào?', 'uôi', ['ươi', 'ôi', 'ui'], 'Tiếng "chuối" gồm âm đầu "ch", vần "uôi" và dấu sắc.'],
    ['Trong tiếng "nhành", âm đầu là âm nào?', 'nh', ['ng', 'n', 'ch'], 'Tiếng "nhành" có âm đầu "nh", vần "anh" và dấu huyền.'],
    ['Tiếng "suối" có âm đầu là âm nào?', 's', ['x', 'u', 'i'], 'Tiếng "suối" bắt đầu bằng âm đầu "s" ghép với vần "uôi".'],
    ['Trong tiếng "diều", phần vần là vần nào?', 'iêu', ['iu', 'êu', 'ươu'], 'Tiếng "diều" gồm âm đầu "d", vần "iêu" và dấu huyền.'],
    ['Tiếng "mưa" có phần vần là vần nào?', 'ưa', ['ua', 'ia', 'ơ'], 'Tiếng "mưa" gồm âm đầu "m" và vần "ưa".'],
    ['Trong tiếng "giếng", âm đầu là âm nào?', 'gi', ['g', 'gh', 'd'], 'Tiếng "giếng" có âm đầu "gi", vần "iêng" và dấu sắc.'],
    ['Tiếng "trăng" có phần vần là vần nào?', 'ăng', ['ăn', 'ang', 'âng'], 'Tiếng "trăng" gồm âm đầu "tr" và vần "ăng".'],
    ['Trong tiếng "bảng", phần vần là vần nào?', 'ang', ['an', 'ăng', 'âng'], 'Tiếng "bảng" gồm âm đầu "b", vần "ang" và dấu hỏi.'],
    ['Tiếng "phấn" có phần vần là vần nào?', 'ân', ['ăn', 'an', 'âng'], 'Tiếng "phấn" gồm âm đầu "ph", vần "ân" và dấu sắc.'],
    ['Trong tiếng "xoài", phần vần là vần nào?', 'oai', ['oay', 'ai', 'oi'], 'Tiếng "xoài" gồm âm đầu "x", vần "oai" và dấu huyền.'],

    // 2. Thanh điệu (6 thanh)
    ['Tiếng "mẹ" mang dấu thanh nào?', 'Dấu nặng', ['Dấu hỏi', 'Dấu ngã', 'Dấu huyền'], 'Tiếng "mẹ" có dấu chấm đặt dưới chữ "e", đó là dấu nặng.'],
    ['Từ nào dưới đây có cả hai tiếng đều mang dấu huyền?', 'bàn cờ', ['lá cây', 'cửa sổ', 'con thỏ'], 'Cả hai tiếng "bàn" và "cờ" đều mang dấu huyền.'],
    ['Từ nào dưới đây có tiếng mang dấu ngã?', 'gỗ lim', ['cổ tay', 'quả cam', 'ổ rơm'], 'Tiếng "gỗ" mang dấu ngã; còn "cổ, quả, ổ" mang dấu hỏi.'],
    ['Tiếng "hoa" mang thanh gì trong tiếng Việt?', 'Thanh ngang (không dấu)', ['Thanh huyền', 'Thanh sắc', 'Thanh hỏi'], 'Tiếng "hoa" không có dấu thanh viết kèm, gọi là thanh ngang.'],
    ['Từ nào dưới đây có cả hai tiếng đều mang dấu sắc?', 'cá chép', ['gà trống', 'chim sẻ', 'mèo mướp'], 'Cả hai tiếng "cá" và "chép" đều mang dấu sắc.'],
    ['Trong từ "sữa tươi", tiếng nào mang dấu ngã?', 'sữa', ['tươi', 'sưa', 'tưới'], 'Tiếng "sữa" có dấu ngã đặt trên chữ "ư".'],
    ['Trong từ "cửa sổ", hai tiếng mang dấu thanh gì?', 'Dấu hỏi', ['Dấu ngã', 'Dấu sắc', 'Dấu nặng'], 'Cả hai tiếng "cửa" và "sổ" đều mang dấu hỏi.'],
    ['Tiếng nào dưới đây mang dấu nặng?', 'hạt', ['hát', 'hà', 'hả'], 'Tiếng "hạt" mang dấu nặng đặt dưới chữ "a".'],
    ['Từ nào dưới đây gồm hai tiếng đều không có dấu thanh (thanh ngang)?', 'cây tre', ['cây lúa', 'cây bàng', 'cây bưởi'], 'Cả hai tiếng "cây" và "tre" đều mang thanh ngang.'],
    ['Trong từ "vầng trăng", tiếng "vầng" mang dấu thanh nào?', 'Dấu huyền', ['Dấu sắc', 'Dấu hỏi', 'Dấu ngã'], 'Tiếng "vầng" mang dấu huyền đặt trên chữ "â".'],
    ['Tiếng nào dưới đây mang dấu sắc?', 'lá', ['là', 'lả', 'lạ'], 'Tiếng "lá" mang dấu sắc trên chữ "a".'],
    ['Trong từ "ngọn cỏ", tiếng "cỏ" mang dấu thanh nào?', 'Dấu hỏi', ['Dấu nặng', 'Dấu ngã', 'Dấu huyền'], 'Tiếng "cỏ" mang dấu hỏi trên chữ "o".'],
    ['Từ nào dưới đây có tiếng đầu mang dấu ngã?', 'mũ len', ['mủ cao', 'mùa thu', 'múa quạt'], 'Tiếng "mũ" mang dấu ngã trên chữ "u".'],
    ['Từ nào dưới đây có tiếng thứ hai mang dấu nặng?', 'xe đạp', ['xe máy', 'xe lửa', 'xe hơi'], 'Tiếng "đạp" mang dấu nặng dưới chữ "a".'],
    ['Tiếng "vẽ" khác tiếng "vẻ" ở điểm nào?', 'Khác dấu thanh (ngã và hỏi)', ['Khác âm đầu', 'Khác nguyên âm', 'Khác âm cuối'], 'Hai tiếng "vẽ" và "vẻ" cùng âm đầu "v", nguyên âm "e", chỉ khác dấu ngã và dấu hỏi.'],
    ['Tiếng Việt có tất cả bao nhiêu thanh điệu?', '6 thanh điệu', ['4 thanh điệu', '5 thanh điệu', '7 thanh điệu'], 'Tiếng Việt có 6 thanh: ngang, huyền, sắc, hỏi, ngã, nặng.'],

    // 3. Quy tắc chính tả c/k, g/gh, ng/ngh, qu
    ['Chữ "k" được dùng đứng trước nhóm chữ cái nào?', 'e, ê, i', ['a, o, ô', 'u, ư, ơ', 'a, ă, â'], 'Theo quy tắc chính tả, âm "ờ" viết là "k" khi đứng trước "e, ê, i".'],
    ['Từ nào dưới đây viết đúng chính tả với chữ "k"?', 'cây kim', ['kây kim', 'cây cim', 'kây cim'], 'Trước "i" viết "k" (kim), trước "â" viết "c" (cây): cây kim.'],
    ['Từ nào dưới đây viết đúng chính tả với chữ "c"?', 'con cua', ['kon cua', 'con kua', 'kon kua'], 'Trước "o" và "u" đều viết chữ "c": con cua.'],
    ['Từ nào viết đúng chính tả với "g" hoặc "gh"?', 'con gà', ['con ghà', 'ghà trống', 'ổ ghà'], 'Trước âm "a" viết chữ "g" đơn: con gà.'],
    ['Từ nào dưới đây viết đúng chính tả với "gh"?', 'ghi nhớ', ['gi nhớ', 'gì nhớ', 'gy nhớ'], 'Trước âm "i", âm "gờ" viết bằng "gh": ghi nhớ.'],
    ['Từ nào dưới đây viết đúng chính tả với "gh" trước âm "e"?', 'con ghẹ', ['con gẹ', 'con nghẹ', 'con ngẹ'], 'Trước âm "e" ta viết "gh": con ghẹ.'],
    ['Chữ "ngh" được dùng đứng trước các chữ cái nào?', 'e, ê, i', ['a, o, u', 'ă, â, ơ', 'o, ô, ư'], 'Quy tắc chính tả: viết "ngh" trước "e, ê, i"; viết "ng" trước các âm còn lại.'],
    ['Từ nào dưới đây viết đúng quy tắc "ng/ngh"?', 'củ nghệ', ['củ ngệ', 'nghủ ngon', 'con nghỗng'], 'Trước "ê" viết "ngh": củ nghệ (còn ngủ ngon, con ngỗng phải viết "ng").'],
    ['Từ nào dưới đây viết đúng quy tắc "ng/ngh" trước âm "o"?', 'ngôi sao', ['nghôi sao', 'ngôi xao', 'nghôi xao'], 'Trước âm "ô" viết "ng": ngôi sao.'],
    ['Trong tiếng Việt, chữ "q" luôn đi liền với chữ cái nào để tạo thành âm đầu?', 'u (thành qu)', ['o (thành qo)', 'a (thành qa)', 'i (thành qi)'], 'Chữ "q" luôn kết hợp với âm đệm "u" thành "qu" như: quả, quê, quý.'],
    ['Từ nào dưới đây viết đúng chính tả với "qu"?', 'quả cam', ['qả cam', 'cỏa cam', 'kỏa cam'], 'Âm đầu "qu" ghép với "a" và dấu hỏi tạo thành tiếng "quả": quả cam.'],
    ['Từ nào dưới đây viết đúng chính tả khi đứng trước âm "ê"?', 'kể chuyện', ['cể chuyện', 'qể chuyện', 'cể truyện'], 'Trước âm "ê" ta viết chữ "k": kể chuyện.'],
    ['Từ nào dưới đây viết đúng chính tả với "ng"?', 'bắp ngô', ['bắp nghô', 'bắp gô', 'bắp ghô'], 'Trước âm "ô" ta viết "ng": bắp ngô.'],
    ['Từ nào viết đúng chính tả với "ngh" trước âm "i"?', 'nghỉ hè', ['ngỉ hè', 'nghỉ nghơi', 'ngỉ ngơi'], 'Trước "i" viết "ngh" (nghỉ), trước "ơ" viết "ng" (ngơi): nghỉ hè.'],
    ['Từ nào dưới đây viết đúng chính tả với "g" trước âm "ô"?', 'tủ gỗ', ['tủ ghỗ', 'tủ gổ', 'tủ ghổ'], 'Trước âm "ô" viết "g" đơn và thanh ngã: tủ gỗ.'],
    ['Từ nào dưới đây viết đúng chính tả với "k" trước âm "i"?', 'con kiến', ['con ciến', 'kon kiến', 'con qiến'], 'Trước "iê" bắt đầu bằng chữ "i" nên viết "k": con kiến.'],
    ['Từ nào dưới đây viết đúng chính tả với "gh" trước âm "ồ/ô" hay "ê"?', 'ghế mây', ['gế mây', 'ghỗ lim', 'ghà mái'], 'Chỉ trước "e, ê, i" mới viết "gh", nên "ghế mây" viết đúng.'],
    ['Từ nào viết đúng chính tả chỉ quê nhà thân thương?', 'quê hương', ['qê hương', 'cuê hương', 'kuê hương'], 'Tiếng "quê" viết với "qu" đứng trước "ê": quê hương.'],
    ['Từ nào dưới đây viết đúng chính tả với "ng" trước âm "a"?', 'con ngao', ['con nghao', 'kon ngao', 'con gao'], 'Trước âm "a" viết "ng": con ngao.'],
    ['Từ nào dưới đây viết đúng chính tả với "c" trước âm "ờ/ơ"?', 'lá cờ', ['lá kờ', 'lá qờ', 'ná cờ'], 'Trước âm "ơ" ta viết chữ "c": lá cờ.'],

    // 4. Từ vựng gần gũi: gia đình, trường học, con vật, cây cối
    ['Từ nào dưới đây chỉ người thân trong gia đình?', 'ông bà', ['bàn ghế', 'cây bàng', 'quyển vở'], '"Ông bà" là từ chỉ người thân sinh thành trong gia đình.'],
    ['Đồ vật nào dùng để xóa nét bút chì viết sai?', 'cục tẩy', ['cây thước', 'hộp phấn', 'kéo thủ công'], 'Cục tẩy (gôm) dùng để xóa sạch nét bút chì trên giấy.'],
    ['Đồ dùng nào giúp học sinh kẻ đoạn thẳng ngay ngắn?', 'thước kẻ', ['cục tẩy', 'gọt bút', 'khăn lau'], 'Thước kẻ có cạnh thẳng giúp học sinh kẻ đường thẳng chính xác.'],
    ['Con vật nào chăm chỉ hút mật hoa làm mật ngọt?', 'con ong', ['con cá', 'con rùa', 'con cua'], 'Ong bay đi hút nhụy hoa về tổ làm mật ngọt.'],
    ['Con vật nào có thói quen bắt chuột bảo vệ đồ đạc trong nhà?', 'con mèo', ['con thỏ', 'con vịt', 'con dê'], 'Mèo nhanh nhẹn, giỏi rình và bắt chuột trong nhà.'],
    ['Con vật nào giúp bác nông dân kéo cày ngoài đồng ruộng?', 'con trâu', ['con sóc', 'con chim', 'con cá'], 'Con trâu khỏe mạnh gắn bó với đồng ruộng và bác nông dân.'],
    ['Loài hoa nào nở đỏ rực sân trường mỗi dịp hè về?', 'hoa phượng', ['hoa đào', 'hoa mai', 'hoa cúc'], 'Hoa phượng đỏ nở rộ vào tháng năm báo hiệu mùa hè đến.'],
    ['Loài hoa nào mọc trong đầm nước, lá xanh, bông hồng thơm ngát?', 'hoa sen', ['hoa hồng', 'hoa giấy', 'hoa đào'], 'Hoa sen mọc trong đầm bùn nhưng tỏa hương thanh khiết.'],
    ['Quả nào vỏ xanh, ruột đỏ, có nhiều hạt đen nhỏ, ăn rất mát?', 'dưa hấu', ['quả chuối', 'quả cam', 'quả khế'], 'Quả dưa hấu có vỏ xanh, ruột đỏ ngọt mát và hạt đen.'],
    ['Ai là người dạy chúng em đọc chữ và làm toán ở trường?', 'thầy cô giáo', ['bác thợ mộc', 'chú bộ đội', 'bác nông dân'], 'Thầy cô giáo là người dạy dỗ học sinh ở trường học.'],
    ['Đồ vật nào học sinh đeo trên vai để đựng sách vở đi học?', 'cặp sách', ['mũ bảo hiểm', 'đồng hồ', 'chổi rơm'], 'Cặp sách (ba lô) giúp học sinh đựng sách vở và hộp bút gọn gàng.'],
    ['Loài vật nào nhả tơ vàng để dệt nên tấm lụa mềm?', 'con tằm', ['con ốc', 'con kiến', 'con ve'], 'Con tằm ăn lá dâu rồi nhả tơ óng ả để ươm lụa.'],
    ['Loài chim nào bay về phương Nam tránh rét và báo hiệu mùa xuân khi trở lại?', 'chim én', ['chim cú', 'gà con', 'vịt bầu'], 'Chim én chao liệng trên bầu trời là tín hiệu mùa xuân về.'],
    ['Buổi tối nhìn lên bầu trời quang đãng, em thường thấy gì tỏa sáng?', 'trăng và sao', ['cầu vồng', 'nắng trưa', 'sương mù'], 'Ban đêm trời quang mây sẽ thấy ánh trăng và những ngôi sao lấp lánh.'],
    ['Quả nào khi chín có vỏ màu vàng, hình cong cong, ăn mềm và thơm?', 'quả chuối', ['quả dừa', 'quả ổi', 'quả mận'], 'Quả chuối chín có vỏ vàng tươi, cong cong như vầng trăng khuyết.'],
    ['Con vật nào có hai cái càng to và bò ngang trên bãi cát?', 'con cua', ['con thỏ', 'con nai', 'con gà'], 'Con cua có tám cẳng hai càng và di chuyển ngang.'],
    ['Con vật nào sống dưới nước, bơi bằng vây và thở bằng mang?', 'con cá', ['con sóc', 'con mèo', 'con chim'], 'Cá sống dưới nước, dùng vây để bơi lội.'],
    ['Cây nào thân có nhiều đốt rỗng, mọc thành lũy xanh quanh làng quê Việt Nam?', 'cây tre', ['cây táo', 'cây thông', 'cây nho'], 'Lũy tre xanh có thân chia đốt dẻo dai là hình ảnh quen thuộc của làng quê.'],
    ['Loài hoa nào màu vàng tươi thường nở rộ ở miền Nam mỗi dịp Tết Nguyên đán?', 'hoa mai', ['hoa phượng', 'hoa bằng lăng', 'hoa sen'], 'Hoa mai vàng năm cánh là biểu tượng mùa xuân phương Nam.'],
    ['Loài hoa nào màu hồng thắm thường nở ở miền Bắc vào dịp Tết đến xuân về?', 'hoa đào', ['hoa phượng', 'hoa hướng dương', 'hoa súng'], 'Hoa đào khoe sắc hồng ấm áp mỗi dịp Tết ở miền Bắc.'],
    ['Người chữa bệnh và chăm sóc sức khỏe cho bệnh nhân ở bệnh viện là ai?', 'bác sĩ', ['thợ xây', 'tài xế', 'họa sĩ'], 'Bác sĩ khám và chữa bệnh giúp mọi người khỏe mạnh.'],
    ['Con vật nào có đôi tai dài, bộ lông trắng mềm và rất thích ăn cà rốt?', 'con thỏ', ['con rùa', 'con vịt', 'con ếch'], 'Con thỏ có đôi tai dài thính nhạy và thích gặm cà rốt, rau xanh.'],
    ['Trong lớp học, thầy cô thường dùng viên phấn trắng để viết lên đâu?', 'bảng đen (bảng xanh)', ['cửa kính', 'tường vôi', 'sàn gạch'], 'Phấn trắng dùng để viết chữ rõ nét trên bảng lớp học.'],
    ['Vào ngày khai giảng đầu năm học, tiếng gì vang lên báo hiệu năm học mới bắt đầu?', 'tiếng trống trường', ['tiếng còi tàu', 'tiếng sấm rền', 'tiếng suối chảy'], 'Tiếng trống khai trường giòn giã mở đầu năm học mới.'],

    // 5. Chữ cái, viết hoa đầu câu & tên riêng, dấu chấm cuối câu
    ['Chữ cái đầu tiên của một câu văn luôn phải viết như thế nào?', 'Viết hoa', ['Viết thường', 'Viết nghiêng nhỏ', 'Bỏ dấu thanh'], 'Quy tắc trình bày câu: chữ cái đầu câu bắt buộc phải viết hoa.'],
    ['Cuối một câu kể thông thường, em đặt dấu câu nào?', 'Dấu chấm (.)', ['Dấu phẩy (,)', 'Dấu gạch ngang (-)', 'Dấu ngoặc đơn ()'], 'Cuối câu kể đã trọn ý ta đặt dấu chấm (.).'],
    ['Trong câu "Bạn Lan rất chăm học.", vì sao chữ "Lan" được viết hoa?', 'Vì "Lan" là tên riêng của người', ['Vì đứng ở cuối câu', 'Vì có ba chữ cái', 'Vì mang thanh ngang'], 'Tên riêng của người luôn phải viết hoa chữ cái đầu.'],
    ['Trong bảng chữ cái tiếng Việt, đứng ngay sau chữ "a" là chữ nào?', 'ă', ['â', 'b', 'c'], 'Thứ tự đầu bảng chữ cái tiếng Việt là: a, ă, â, b, c...'],
    ['Trong bảng chữ cái tiếng Việt, đứng ngay sau chữ "d" là chữ nào?', 'đ', ['e', 'c', 'g'], 'Trong bảng chữ cái tiếng Việt, sau chữ "d" là chữ "đ" rồi mới đến "e".'],
    ['Trong bảng chữ cái tiếng Việt, đứng ngay sau chữ "o" là chữ nào?', 'ô', ['ơ', 'p', 'u'], 'Thứ tự nhóm chữ tròn môi là: o, ô, ơ.'],
    ['Trong bảng chữ cái tiếng Việt, đứng ngay sau chữ "u" là chữ nào?', 'ư', ['v', 'x', 't'], 'Sau chữ "u" trong bảng chữ cái tiếng Việt là chữ "ư".'],
    ['Cách viết tên riêng nào dưới đây đúng quy tắc chính tả?', 'Hà Nội', ['hà nội', 'hà Nội', 'HÀ nội'], 'Tên riêng địa danh phải viết hoa chữ cái đầu của mỗi tiếng: Hà Nội.'],
    ['Cách viết họ và tên nào dưới đây đúng quy tắc viết hoa?', 'Nguyễn Minh An', ['nguyễn minh an', 'Nguyễn minh an', 'nguyễn Minh an'], 'Họ, tên đệm và tên riêng của người đều phải viết hoa chữ cái đầu mỗi tiếng.'],
    ['Câu nào dưới đây viết hoa đầu câu và đặt dấu chấm cuối câu đúng?', 'Em yêu mái trường của em.', ['em yêu mái trường của em.', 'Em yêu mái trường của em', 'em yêu mái trường của em'], 'Câu đúng phải viết hoa chữ "Em" ở đầu câu và có dấu chấm ở cuối câu.'],
    ['Trong các chữ cái sau, chữ cái nào là nguyên âm?', 'ê', ['b', 'm', 't'], '"ê" là nguyên âm; còn "b, m, t" là các phụ âm.'],
    ['Trong các chữ cái sau, chữ cái nào là phụ âm?', 'm', ['a', 'ô', 'ư'], '"m" là phụ âm; còn "a, ô, ư" là các nguyên âm.'],
    ['Tiếng "an" khác tiếng "lan" ở điểm nào?', 'Tiếng "an" không có phụ âm đầu, tiếng "lan" có âm đầu "l"', ['Hai tiếng khác phần vần', 'Hai tiếng khác dấu thanh', 'Hai tiếng giống hệt nhau'], 'Tiếng "an" chỉ gồm vần "an", còn "lan" có thêm âm đầu "l".'],
    ['Một tuần lễ em đi học từ thứ Hai đến thứ Sáu, cuối tuần được nghỉ ngày nào?', 'Thứ Bảy và Chủ nhật', ['Thứ Ba và thứ Tư', 'Thứ Năm và thứ Sáu', 'Thứ Hai và thứ Ba'], 'Thứ Bảy và Chủ nhật là hai ngày nghỉ cuối tuần.'],
    ['Trong từ "Việt Nam", có mấy chữ cái được viết hoa?', '2 chữ cái (V và N)', ['1 chữ cái', '3 chữ cái', 'Không có chữ nào'], 'Tên đất nước "Việt Nam" viết hoa chữ "V" và chữ "N".'],
    ['Từ nào dưới đây chỉ buổi đầu tiên trong một ngày?', 'buổi sáng', ['buổi trưa', 'buổi chiều', 'buổi tối'], 'Một ngày bắt đầu từ buổi sáng khi mặt trời mọc.'],
    ['Mùa nào trong năm có thời tiết ấm áp, cây cối đâm chồi nảy lộc?', 'mùa xuân', ['mùa đông', 'mùa hạ', 'mùa thu'], 'Mùa xuân tiết trời ấm áp, trăm hoa đua nở và cây cối nảy lộc.'],
    ['Mùa nào trong năm ở miền Bắc thường có gió lạnh, em phải mặc áo ấm?', 'mùa đông', ['mùa hạ', 'mùa xuân', 'mùa thu'], 'Mùa đông thời tiết giá lạnh nên cần mặc áo ấm giữ sức khỏe.']
  ]

  for (const [q, ans, wr, exp] of easyBank) {
    if (col.count('easy') >= TARGET_NEW) break
    col.add('easy', q, ans, wr, exp)
  }

  // ============================================================================
  // MEDIUM — Thông hiểu: chính tả s/x, tr/ch, r/d/gi, l/n, v/d; vần iêu/yêu, ưu/ươu,
  // ươn/ương, ăn/ăng, ac/at, om/op...; điền từ vào câu; đọc hiểu chi tiết câu ngắn
  // ============================================================================
  const mediumBank: readonly QA[] = [
    // 1. Phân biệt âm đầu s/x, tr/ch, r/d/gi, l/n, v/d
    ['Từ nào dưới đây viết đúng chính tả âm đầu "s/x"?', 'chim sẻ', ['chim xẻ', 'chim xẽ', 'chim sẽ'], 'Tên loài chim nhỏ viết bằng âm "s" và dấu hỏi: chim sẻ.'],
    ['Từ nào dưới đây viết đúng chính tả chỉ dòng nước lớn chảy ra biển?', 'dòng sông', ['dòng xông', 'giòng sông', 'ròng sông'], '"Dòng" viết bằng "d", "sông" viết bằng "s": dòng sông.'],
    ['Chọn từ viết đúng chính tả trong cụm: "bầu trời đầy ...":', 'ngôi sao', ['ngôi xao', 'nghôi sao', 'nghôi xao'], '"Ngôi sao" trên bầu trời viết với âm đầu "s".'],
    ['Từ nào viết đúng chính tả chỉ đầm hoa thơm ngát mùa hạ?', 'đầm sen', ['đầm xen', 'đầm xên', 'đầm sên'], 'Loài hoa sen trong đầm viết bằng âm đầu "s": đầm sen.'],
    ['Điền tiếng đúng vào câu: "Bé đánh răng ... sẽ mỗi sáng."', 'sạch', ['xạch', 'sạt', 'xạt'], 'Từ "sạch sẽ" có cả hai tiếng đều viết bằng âm đầu "s".'],
    ['Từ nào dưới đây viết đúng chính tả âm đầu "x"?', 'xe đạp', ['se đạp', 'xe đạc', 'se đạc'], 'Phương tiện đi lại "xe đạp" viết bằng âm đầu "x".'],
    ['Chọn từ viết đúng chính tả chỉ giọt nước đọng trên lá buổi sớm:', 'giọt sương', ['giọt xương', 'dọt sương', 'rọt sương'], '"Giọt" viết với "gi", "sương" (sương sớm) viết với "s".'],
    ['Từ nào dưới đây viết đúng chính tả âm đầu "tr/ch"?', 'quả chanh', ['quả tranh', 'qả chanh', 'cỏa chanh'], 'Quả chanh có vị chua viết bằng âm đầu "ch".'],
    ['Chọn từ viết đúng chính tả chỉ bức hình vẽ treo tường:', 'bức tranh', ['bức chanh', 'bứt tranh', 'bứt chanh'], 'Tranh vẽ nghệ thuật viết bằng âm đầu "tr": bức tranh.'],
    ['Từ nào viết đúng chính tả chỉ con vật gáy báo thức buổi sáng?', 'gà trống', ['gà chống', 'ghà trống', 'gà chốn'], 'Con gà trống viết bằng âm đầu "tr" và vần "ông".'],
    ['Điền từ đúng vào câu: "Đêm rằm, ánh ... sáng vằng vặc trên sân."', 'trăng', ['chăng', 'trăn', 'chăn'], 'Mặt trăng viết bằng âm đầu "tr" và vần "ăng".'],
    ['Từ nào dưới đây viết đúng chính tả chỉ đồ vật dùng đắp ấm khi ngủ?', 'chiếc chăn', ['chiếc trăn', 'chiết chăn', 'chiếc chăng'], 'Chăn đắp khi ngủ viết bằng âm đầu "ch" và vần "ăn": chiếc chăn.'],
    ['Chọn từ viết đúng chính tả chỉ nơi học sinh đến học hằng ngày:', 'mái trường', ['mái chường', 'mái trườn', 'mái chườn'], '"Mái trường" viết bằng âm đầu "tr" và vần "ương".'],
    ['Từ nào viết đúng chính tả chỉ đồ vật dùng quét nhà?', 'cái chổi', ['cái trổi', 'cái chỗi', 'kái chổi'], '"Cái chổi" viết bằng âm đầu "ch" và dấu hỏi.'],
    ['Từ nào dưới đây viết đúng chính tả âm đầu "l/n"?', 'nụ hoa', ['lụ hoa', 'nụ ha', 'lụ ha'], 'Bông hoa chúm chím chưa nở gọi là "nụ hoa" (âm đầu "n").'],
    ['Chọn từ viết đúng chính tả chỉ chiếc nón che nắng mưa truyền thống:', 'nón lá', ['lón lá', 'nón ná', 'lón ná'], '"Nón" viết với "n", "lá" viết với "l": nón lá.'],
    ['Từ nào dưới đây viết đúng chính tả chỉ hạt thóc vàng ngoài đồng?', 'bông lúa', ['bông núa', 'bôn lúa', 'bông lú'], 'Cây lúa nước viết bằng âm đầu "l": bông lúa.'],
    ['Điền từ đúng vào câu: "Mặt trời tỏa ánh ... ấm áp xuống sân trường."', 'nắng', ['lắng', 'nắn', 'lắn'], 'Ánh nắng mặt trời viết bằng âm đầu "n" và vần "ăng".'],
    ['Từ nào dưới đây viết đúng chính tả chỉ dụng cụ nấu cơm?', 'nồi cơm', ['lồi cơm', 'nồi kơm', 'lồi kơm'], '"Nồi cơm" viết bằng âm đầu "n".'],
    ['Chọn từ viết đúng chính tả chỉ quả có nhiều hạt đỏ mọng bên trong:', 'quả lựu', ['quả nựu', 'qả lựu', 'quả lịu'], '"Quả lựu" viết bằng âm đầu "l" và vần "ưu".'],
    ['Từ nào dưới đây viết đúng chính tả âm đầu "r/d/gi"?', 'cơn gió', ['cơn dó', 'cơn ró', 'kơn gió'], 'Gió thổi mát rượi viết bằng âm đầu "gi": cơn gió.'],
    ['Chọn từ viết đúng chính tả chỉ đồ chơi bay cao nhờ sức gió:', 'cánh diều', ['cánh giều', 'cánh riều', 'kánh diều'], 'Con diều giấy viết bằng âm đầu "d": cánh diều.'],
    ['Từ nào dưới đây viết đúng chính tả chỉ đồ đan tre đựng rau củ?', 'cái rổ', ['cái dổ', 'cái giổ', 'cái rỗ'], '"Cái rổ" tre viết bằng âm đầu "r" và dấu hỏi.'],
    ['Chọn từ viết đúng chính tả chỉ người đứng lớp dạy học:', 'cô giáo', ['cô dáo', 'cô ráo', 'kô giáo'], '"Cô giáo" viết bằng âm đầu "gi".'],
    ['Từ nào viết đúng chính tả chỉ phần mọc dưới đất hút nước nuôi cây?', 'rễ cây', ['dễ cây', 'giễ cây', 'rể cây'], '"Rễ cây" viết bằng âm đầu "r" và dấu ngã.'],
    ['Chọn từ viết đúng chính tả chỉ dòng nước từ trên núi chảy qua khe đá:', 'con suối', ['con xuối', 'kon suối', 'con súi'], '"Con suối" viết bằng âm đầu "s" và vần "uôi".'],
    ['Từ nào viết đúng chính tả âm đầu "v/d" chỉ con vật có vòi dài?', 'con voi', ['con doi', 'con gioi', 'kon voi'], '"Con voi" viết bằng âm đầu "v".'],
    ['Chọn từ viết đúng chính tả chỉ quyển tập để học sinh ghi bài:', 'quyển vở', ['quyển dở', 'quyển vở', 'quyển vỡ'], '"Quyển vở" viết bằng âm đầu "v" và dấu hỏi.'],
    ['Từ nào viết đúng chính tả chỉ loài cây leo cho quả thành chùm tím ngọt?', 'chùm nho', ['trùm nho', 'chùm lo', 'trùm lo'], '"Chùm nho" viết bằng âm đầu "ch" và "nh".'],
    ['Chọn từ viết đúng chính tả chỉ hành động giữ gìn đồ dùng gọn gàng:', 'ngăn nắp', ['ngăng nắp', 'nghăn nắp', 'ngăn lắp'], '"Ngăn nắp" viết với vần "ăn" và âm đầu "n" ở cả hai tiếng.'],

    // 2. Phân biệt vần dễ nhầm (iêu/yêu, ưu/ươu, ươn/ương, ăn/ăng, ac/at, oc/ot, om/op, oai/oay...)
    ['Từ nào dưới đây viết đúng quy tắc vần "iêu/yêu"?', 'chim yến', ['chim iến', 'trym yến', 'chim yếng'], 'Khi không có phụ âm đầu đứng trước, ta viết bằng "yê": yến, yêu.'],
    ['Chọn từ viết đúng chính tả chỉ tình cảm quý mến trong gia đình:', 'yêu thương', ['iêu thương', 'yêu thươn', 'iêu thươn'], '"Yêu" không có âm đầu nên viết "yêu", ghép với "thương" (vần "ương").'],
    ['Từ nào viết đúng chính tả chỉ buổi mặt trời sắp lặn?', 'buổi chiều', ['buổi chìu', 'bủi chiều', 'buổi chyều'], 'Sau phụ âm đầu "ch", ta viết vần "iêu": buổi chiều.'],
    ['Chọn từ viết đúng chính tả với vần "ưu/ươu" chỉ con vật cổ dài có đốm:', 'hươu sao', ['hưu sao', 'hươu xao', 'hiêu sao'], 'Con hươu viết bằng vần "ươu": hươu sao.'],
    ['Từ nào viết đúng chính tả chỉ loài chim hót rất hay trong rừng?', 'chim khướu', ['chim khứu', 'chim khiếu', 'chim khú'], '"Chim khướu" viết với âm đầu "kh" và vần "ươu".'],
    ['Chọn từ viết đúng chính tả chỉ con vật giống cừu có bộ lông dày làm len:', 'con cừu', ['con cườu', 'kon cừu', 'con ciều'], '"Con cừu" viết với âm đầu "c" và vần "ưu".'],
    ['Từ nào dưới đây viết đúng vần "ươn/ương"?', 'vườn hoa', ['vường hoa', 'vừn hoa', 'dườn hoa'], 'Khu đất trồng cây trái, hoa lá viết với vần "ươn": vườn hoa.'],
    ['Chọn từ viết đúng chính tả chỉ mùi thơm dịu nhẹ của bông hoa:', 'hương thơm', ['hươn thơm', 'hương thơn', 'hươn thơn'], '"Hương" có âm cuối "ng", "thơm" có âm cuối "m": hương thơm.'],
    ['Từ nào viết đúng chính tả chỉ chồi tre non mới mọc từ mặt đất?', 'măng non', ['măn non', 'măng lon', 'măn lon'], 'Chồi tre non gọi là "măng non" (vần "ăng" + "on").'],
    ['Chọn từ viết đúng chính tả chỉ chiếc khăn quàng ấm mùa lạnh:', 'khăn len', ['khăng len', 'khăn nen', 'khăng nen'], '"Khăn" viết với vần "ăn", "len" viết với âm đầu "l": khăn len.'],
    ['Từ nào viết đúng chính tả chỉ thái độ ngoan ngoãn nghe lời ông bà?', 'vâng lời', ['vân lời', 'dâng lời', 'vâng nời'], '"Vâng lời" viết với vần "âng" và âm đầu "l".'],
    ['Chọn từ viết đúng chính tả chỉ khoảng đất rộng trước dãy phòng học:', 'sân trường', ['sâng trường', 'xân trường', 'sân chường'], '"Sân" có vần "ân", "trường" có vần "ương": sân trường.'],
    ['Từ nào dưới đây viết đúng vần "ac/at" chỉ lời ca tiếng nhạc?', 'ca hát', ['ca hác', 'ka hát', 'ca hắt'], '"Ca hát" viết với vần "at" (âm cuối "t").'],
    ['Chọn từ viết đúng chính tả chỉ con chim bồ câu trắng biểu tượng hòa bình:', 'chim bồ câu', ['chim bồ khâu', 'trym bồ câu', 'chim bồ câu'], '"Chim bồ câu" viết với vần "ô" và vần "âu".'],
    ['Từ nào dưới đây viết đúng vần "oc/ot" chỉ vị của đường, mật ong?', 'ngọt ngào', ['ngọc ngào', 'nghọt ngào', 'ngọt nghào'], 'Vị ngọt viết bằng vần "ot": ngọt ngào (khác với viên ngọc viết "oc").'],
    ['Chọn từ viết đúng chính tả chỉ hành động tiếp thu kiến thức ở trường:', 'học tập', ['họt tập', 'học tặp', 'họt tặp'], '"Học" viết với vần "oc", "tập" viết với vần "âp": học tập.'],
    ['Từ nào viết đúng chính tả chỉ xóm làng nơi mọi người quây quần sinh sống?', 'xóm làng', ['xóp làng', 'sóm làng', 'xóm nàng'], '"Xóm làng" viết với âm đầu "x", vần "om" và tiếng "làng".'],
    ['Chọn từ viết đúng chính tả chỉ quả có vị chua ngọt, vỏ vàng khi chín:', 'quả xoài', ['quả xoày', 'quả soài', 'qả xoài'], '"Quả xoài" viết bằng âm đầu "x" và vần "oai".'],
    ['Từ nào viết đúng chính tả chỉ động tác quay tròn của chong chóng tre?', 'xoay tròn', ['xoai tròn', 'soay tròn', 'xoay chòn'], 'Chong chóng quay gọi là "xoay tròn" (vần "oay" kết thúc bằng "y").'],
    ['Chọn từ viết đúng chính tả với vần "uê" chỉ loài hoa trắng tỏa hương ban đêm:', 'hoa huệ', ['hoa hệ', 'hoa hộ', 'hoa hụa'], '"Hoa huệ" viết với âm đầu "h" và vần "uê".'],
    ['Từ nào viết đúng chính tả với vần "uy" chỉ chiếc cúc cài trên áo sơ mi?', 'khuy áo', ['khiu áo', 'khuê áo', 'khui áo'], 'Chiếc cúc cài áo còn gọi là "khuy áo" (vần "uy").'],
    ['Chọn từ viết đúng chính tả với vần "oanh" chỉ tiếng chim hót trong vắt:', 'chim oanh', ['chim oăn', 'chim anh', 'chim oan'], '"Chim oanh" (hoàng oanh) viết với vần "oanh".'],
    ['Từ nào viết đúng chính tả chỉ bắp ngô non luộc thơm dẻo?', 'bắp ngô', ['bắc ngô', 'bắp nghô', 'bắt ngô'], '"Bắp" viết với vần "ăp": bắp ngô.'],
    ['Chọn từ viết đúng chính tả chỉ những tia sáng lấp lánh trên mặt hồ:', 'lấp lánh', ['lắp lánh', 'nấp lánh', 'lấp nánh'], '"Lấp lánh" viết với âm đầu "l", vần "âp" và vần "anh".'],
    ['Từ nào viết đúng chính tả chỉ dòng nước mát lành dưới chân đồi?', 'dòng suối mát', ['dòng suối mác', 'giòng suối mát', 'dòng xúi mát'], '"Mát" viết với vần "at": dòng suối mát.'],
    ['Chọn từ viết đúng chính tả chỉ bông hoa hướng về phía mặt trời:', 'hoa hướng dương', ['hoa hướn dương', 'hoa hướng rương', 'hoa hướn giương'], '"Hướng" có vần "ương", "dương" có âm đầu "d": hoa hướng dương.'],
    ['Từ nào dưới đây viết đúng chính tả dấu hỏi / dấu ngã?', 'dũng cảm', ['dủng cảm', 'dũng cảng', 'rũng cảm'], '"Dũng" mang dấu ngã, "cảm" mang dấu hỏi: dũng cảm.'],
    ['Chọn từ viết đúng chính tả dấu hỏi / dấu ngã chỉ việc suy nghĩ cẩn thận:', 'nghĩ ngợi', ['ngỉ ngợi', 'nghỉ ngợi', 'nghĩ nghợi'], '"Nghĩ" trong suy nghĩ mang dấu ngã (còn "nghỉ" dấu hỏi là nghỉ ngơi).'],

    // 3. Điền từ hợp nghĩa vào câu văn / câu thơ thiếu nhi
    ['Điền từ phù hợp vào câu: "Đàn chim én chao liệng trên ... xanh thẳm."', 'bầu trời', ['mặt bàn', 'ngăn kéo', 'hộp bút'], 'Chim én bay lượn trên bầu trời xanh thẳm.'],
    ['Điền từ phù hợp vào câu: "Con suối nhỏ chảy ... qua khe đá."', 'róc rách', ['lộp bộp', 'tích tắc', 'ùng ục'], '"Róc rách" là từ mô phỏng tiếng nước suối chảy nhẹ qua khe đá.'],
    ['Điền từ phù hợp vào câu: "Chiếc đồng hồ treo tường kêu ... suốt ngày đêm."', 'tích tắc', ['róc rách', 'rì rào', 'líu lo'], 'Kim giây đồng hồ chuyển động phát ra tiếng kêu "tích tắc".'],
    ['Điền từ phù hợp vào câu: "Trên vòm cây xanh, bầy chim sâu hót ... đón nắng sớm."', 'líu lo', ['ầm ĩ', 'lộp độp', 'kẽo kẹt'], 'Tiếng chim non hót vui tươi trên vòm lá thường được tả là "líu lo".'],
    ['Điền từ phù hợp vào câu: "Gió thổi qua rặng phi lao nghe ... bên bờ biển."', 'rì rào', ['leng keng', 'tích tắc', 'cốc cốc'], '"Rì rào" gợi tả âm thanh êm dịu của gió thổi qua vòm lá hoặc sóng nhỏ.'],
    ['Điền từ phù hợp vào câu: "Mưa rơi ... trên tàu lá chuối sau vườn."', 'lộp độp', ['líu lo', 'meo meo', 'ò ó o'], 'Hạt mưa to rơi xuống tàu lá chuối tạo nên tiếng kêu "lộp độp".'],
    ['Điền từ phù hợp vào câu: "Bác nông dân ra đồng ... lúa chín vàng."', 'gặt', ['khâu', 'vẽ', 'chải'], 'Khi lúa chín vàng ngoài ruộng, bác nông dân ra đồng gặt lúa.'],
    ['Điền từ phù hợp vào câu: "Mẹ ngồi bên cửa sổ ... lại chiếc cúc áo cho em."', 'đơm', ['cày', 'lái', 'tưới'], 'Dùng kim chỉ khâu chiếc cúc vào áo gọi là "đơm cúc áo".'],
    ['Điền từ phù hợp vào câu: "Chiều chiều, ông thường xách bình ra vườn ... cây."', 'tưới', ['quét', 'gọt', 'gấp'], 'Dùng bình nước chăm sóc cho cây xanh tươi tốt là "tưới cây".'],
    ['Điền từ phù hợp vào câu: "Trước khi vào lớp, chúng em xếp hàng ... ngoài sân."', 'ngay ngắn', ['lộn xộn', 'mập mạp', 'chua ngọt'], 'Học sinh xếp hàng vào lớp cần thẳng hàng, ngay ngắn.'],
    ['Điền từ phù hợp vào câu: "Bé Na rất ..., gặp người lớn tuổi đều khoanh tay chào."', 'lễ phép', ['lười biếng', 'ồn ào', 'vội vàng'], 'Khoanh tay chào hỏi người lớn thể hiện đức tính lễ phép.'],
    ['Điền từ phù hợp vào câu: "Đôi bàn tay của cô thợ thêu thật ... và tỉ mỉ."', 'khéo léo', ['nặng nề', 'chậm chạp', 'ồn ào'], 'Thêu thùa đẹp cần đôi bàn tay khéo léo, cẩn thận.'],
    ['Điền từ phù hợp vào câu thơ: "Sáng ra trời rộng đến đâu / Trời xanh như mới ... màu xanh tươi."', 'tô', ['ăn', 'ngủ', 'chạy'], 'Hình ảnh bầu trời buổi sớm trong trẻo như vừa được tô màu xanh mới.'],
    ['Điền từ phù hợp vào câu: "Những cánh buồm nâu căng gió lướt nhẹ trên ... mênh mông."', 'mặt biển', ['sân gạch', 'mái ngói', 'hiên nhà'], 'Thuyền buồm lướt sóng trên mặt biển hoặc dòng sông rộng.'],
    ['Điền từ phù hợp vào câu: "Mùa thu đến, hoa cúc nở ... khắp lối vào vườn."', 'vàng tươi', ['đen nhánh', 'mặn chát', 'ồn ào'], 'Hoa cúc mùa thu nổi bật với sắc vàng tươi ấm áp.'],
    ['Điền từ phù hợp vào câu: " Mái tóc của bà đã điểm nhiều sợi ... theo năm tháng."', 'bạc trắng', ['xanh lá', 'đỏ tươi', 'tím biếc'], 'Người lớn tuổi như ông bà thường có mái tóc điểm bạc trắng.'],
    ['Điền từ phù hợp vào câu: "Sau cơn mưa rào, bảy sắc ... hiện lên rực rỡ phía chân trời."', 'cầu vồng', ['đèn bàn', 'khói bếp', 'bóng râm'], 'Sau cơn mưa gặp nắng thường xuất hiện cầu vồng bảy sắc trên bầu trời.'],
    ['Điền từ phù hợp vào câu: "Chú mèo con cuộn tròn nằm ... bên bếp lửa ấm."', 'sưởi nắng (sưởi ấm)', ['hái hoa', 'đọc báo', 'chèo thuyền'], 'Mùa lạnh chú mèo thích nằm cuộn tròn sưởi ấm bên bếp.'],

    // 4. Đọc hiểu chi tiết câu ngắn (Ai? Làm gì? Ở đâu? Khi nào? Như thế nào?)
    ['Đọc câu: "Sáng Chủ nhật, bố dẫn Minh ra công viên tập đi xe đạp." Minh tập xe ở đâu?', 'Ở công viên', ['Ở sân trường', 'Ở bờ biển', 'Ở thư viện'], 'Câu văn nêu rõ địa điểm: bố dẫn Minh ra công viên tập đi xe đạp.'],
    ['Đọc câu: "Tối nào bà cũng kể chuyện cổ tích cho hai chị em nghe." Bà kể chuyện vào lúc nào?', 'Vào buổi tối', ['Vào buổi sáng', 'Vào giữa trưa', 'Vào giờ ra chơi'], 'Cụm từ "Tối nào" cho biết thời gian bà kể chuyện là buổi tối.'],
    ['Đọc câu: "Chú chim sâu nhỏ nhảy nhót trên cành khế bắt sâu giúp cây." Chú chim sâu làm việc gì có ích?', 'Bắt sâu bảo vệ cây khế', ['Hái quả khế chín', 'Làm gãy cành khế', 'Ăn hết lá non'], 'Chú chim sâu bắt sâu hại trên cành để cây khế xanh tốt.'],
    ['Đọc câu: "Tan học về, Hà cất cặp gọn gàng rồi ra vườn nhặt rau giúp mẹ." Bạn Hà có đức tính gì đáng khen?', 'Ngăn nắp và biết giúp đỡ mẹ', ['Thích đi chơi xa', 'Hay quên đồ dùng', 'Ngủ dậy muộn'], 'Hà vừa biết cất cặp gọn gàng vừa phụ mẹ nhặt rau nên rất chăm ngoan.'],
    ['Đọc câu: "Bờ tre xanh rì rào đón gió mát từ cánh đồng thổi vào." Cây tre mọc ở đâu trong câu văn?', 'Ở ven bờ gần cánh đồng', ['Ở giữa bãi biển', 'Ở trong phòng học', 'Ở trên đỉnh núi tuyết'], 'Hình ảnh bờ tre đón gió từ cánh đồng cho thấy tre mọc bên bờ làng, gần đồng ruộng.'],
    ['Đọc câu: "Thấy cụ già sắp qua đường, chú công an ân cần dắt cụ đi qua vạch trắng." Chú công an đã giúp ai?', 'Giúp một cụ già qua đường an toàn', ['Giúp em nhỏ tìm bóng', 'Giúp bác tài xế sửa xe', 'Giúp cô lao công quét lá'], 'Câu văn kể rõ chú công an ân cần dắt cụ già qua đường trên vạch trắng.'],
    ['Đọc câu: "Nhờ tưới nước đều đặn mỗi ngày, chậu hoa mười giờ của bé Mai đã nở đầy bông hồng thắm." Hoa mười giờ nở màu gì?', 'Màu hồng thắm', ['Màu xanh lam', 'Màu tím sẫm', 'Màu trắng muốt'], 'Cuối câu nêu rõ chậu hoa nở đầy bông hồng thắm.'],
    ['Đọc câu: "Khi tiếng trống báo giờ ra chơi vang lên, sân trường bỗng rộn rã tiếng cười nói." Sân trường rộn rã khi nào?', 'Khi đến giờ ra chơi', ['Khi đang trong tiết kiểm tra', 'Khi trường đã đóng cửa tối', 'Khi trời chưa sáng'], 'Sân trường rộn rã ngay khi tiếng trống báo giờ ra chơi vang lên.'],
    ['Đọc câu: "Gà mẹ xòe đôi cánh rộng che chở cho đàn gà con khỏi ướt mưa." Gà mẹ xòe cánh để làm gì?', 'Che cho đàn gà con không bị ướt mưa', ['Tập bay lên ngọn cây cao', 'Tìm hạt thóc dưới ao', 'Gáy gọi mặt trời mọc'], 'Gà mẹ xòe cánh rộng để che mưa bảo vệ đàn con nhỏ.'],
    ['Đọc câu: "Bác thợ mộc bào từng tấm gỗ thông thơm phức để đóng bàn học mới." Bác thợ mộc dùng gỗ thông làm gì?', 'Đóng chiếc bàn học mới', ['Nấu nồi cháo nóng', 'Đan chiếc rổ tre', 'May bộ quần áo'], 'Câu văn cho biết bác bào gỗ thông để đóng bàn học mới.'],
    ['Đọc câu: "Cơn mưa mùa hạ vừa dứt, những vòm lá bàng xanh mướt như vừa được tắm mát." Lá bàng có màu gì sau cơn mưa?', 'Xanh mướt', ['Khô héo', 'Đen sẫm', 'Trắng xóa'], 'Sau cơn mưa rửa sạch bụi, vòm lá bàng hiện lên xanh mướt.'],
    ['Đọc câu: "Đàn kiến nhỏ nối đuôi nhau tha từng mẩu bánh vụn về tổ trước khi trời mưa." Đàn kiến làm việc như thế nào?', 'Đoàn kết nối đuôi nhau tha mồi về tổ', ['Nằm ngủ dưới tán nấm', 'Bay cao trên tầng mây', 'Bơi lội giữa hồ sâu'], 'Đàn kiến chăm chỉ, có trật tự nối đuôi nhau tha thức ăn về tổ.'],
    ['Đọc câu: "Trên bàn học của Nam luôn có một lọ bút gỗ xếp đủ bút chì, thước kẻ và bút màu." Đồ vật nào KHÔNG được nhắc tới trong lọ bút?', 'Quả bóng đá', ['Bút chì', 'Thước kẻ', 'Bút màu'], 'Trong lọ bút chỉ có bút chì, thước kẻ và bút màu, không có quả bóng đá.'],
    ['Đọc câu: "Mỗi khi em bị ốm, mẹ thức trắng đêm đặt khăn ấm lên trán cho em." Câu văn thể hiện tình cảm gì của mẹ?', 'Tình yêu thương, lo lắng chăm sóc con hết lòng', ['Sự nghiêm khắc khi kiểm tra bài', 'Niềm vui khi đi du lịch xa', 'Sự bận rộn ngoài đồng ruộng'], 'Mẹ thức đêm chườm khăn khi con ốm thể hiện tình thương con sâu sắc.'],
    ['Đọc câu: "Chú cún bông vẫy đuôi rối rít chạy ra cổng đón Tuấn đi học về." Chi tiết nào cho thấy chú cún rất mừng?', 'Vẫy đuôi rối rít chạy ra cổng đón', ['Nằm im trong góc sân', 'Chạy trốn vào gầm giường', 'Sủa vang đuổi người lạ'], 'Hành động vẫy đuôi rối rít và chạy ra đón thể hiện sự mừng rỡ của chú cún.'],
    ['Đọc câu: "Con diều sáo của anh Phong no gió bay bổng tít lên nền trời chiều." Nhờ đâu con diều bay bổng lên cao?', 'Nhờ đón căng gió chiều', ['Nhờ có gắn động cơ điện', 'Nhờ buộc vào cành cây thấp', 'Nhờ thả dưới mặt hồ'], 'Cụm từ "no gió" cho biết diều bay cao được là nhờ sức gió.'],
    ['Đọc câu: "Hoa bưởi trắng ngần tỏa hương thơm dịu khắp khu vườn nhỏ đầu xuân." Hoa bưởi nở vào mùa nào trong câu văn?', 'Đầu mùa xuân', ['Giữa mùa đông tuyết rơi', 'Cuối mùa thu lá rụng', 'Giữa trưa mùa hạ'], 'Cụm từ "đầu xuân" ở cuối câu xác định thời điểm hoa bưởi tỏa hương.'],
    ['Đọc câu: "Dưới ánh đèn bàn ấm áp, chị Hằng kiên nhẫn chỉ cho bé Bi viết từng nét chữ tròn trịa." Ai là người hướng dẫn bé Bi tập viết?', 'Chị Hằng', ['Bạn Tuấn', 'Chú công an', 'Bác thợ mộc'], 'Chị Hằng là người ngồi cạnh kiên nhẫn chỉ cho bé Bi viết từng nét chữ.'],
    ['Đọc câu: "Sau buổi lao động trồng cây, cả lớp tuy thấm mệt nhưng bạn nào cũng nở nụ cười tươi." Vì sao các bạn vẫn cười tươi dù mệt?', 'Vì vui khi vừa làm được việc tốt trồng thêm cây xanh', ['Vì không phải làm việc gì', 'Vì trời đang đổ mưa to', 'Vì chưa trồng xong cây nào'], 'Niềm vui lao động tập thể và trồng cây xanh khiến cả lớp phấn khởi.'],
    ['Đọc câu: "Bến đò quê ngoại êm đềm với hàng dừa xanh soi bóng xuống mặt sông trong vắt." Hàng dừa soi bóng xuống đâu?', 'Xuống mặt sông trong vắt', ['Xuống con đường nhựa', 'Xuống mái ngói đỏ', 'Xuống sân gạch'], 'Câu văn miêu tả rõ hàng dừa xanh soi bóng xuống mặt sông trong vắt.'],
    ['Chọn từ viết đúng chính tả chỉ bông hoa sen trắng thanh khiết trong đầm:', 'bạch liên (sen trắng)', ['bạt liên', 'bạch niên', 'bạt niên'], '"Bạch" viết với vần "ach", "liên" viết với âm đầu "l" chỉ hoa sen trắng.'],
    ['Từ nào dưới đây viết đúng chính tả phân biệt "ch/tr" chỉ cái trống trường?', 'trống trường', ['chống chường', 'trống chường', 'chống trường'], 'Cả hai tiếng "trống" và "trường" đều viết bằng âm đầu "tr".'],
    ['Điền từ phù hợp vào câu: "Những chú chim bồ câu trắng bay ... trên quảng trường đầy nắng."', 'rợp trời', ['dưới ao', 'trong ngăn bàn', 'dưới rễ cây'], 'Đàn chim bồ câu bay đông trên bầu trời rộng gọi là bay "rợp trời".'],
    ['Đọc câu: "Buổi trưa hè, bà ngồi phe phẩy chiếc quạt nan ru bé ngủ ngon giấc." Bà dùng vật gì quạt mát cho bé?', 'Chiếc quạt nan', ['Chiếc chổi rơm', 'Tờ giấy màu', 'Chiếc mũ len'], 'Câu văn nêu rõ bà ngồi phe phẩy chiếc quạt nan để ru bé ngủ.']
  ]

  for (const [q, ans, wr, exp] of mediumBank) {
    if (col.count('medium') >= TARGET_NEW) break
    col.add('medium', q, ans, wr, exp)
  }

  // ============================================================================
  // HARD — Vận dụng: sắp xếp từ thành câu, phân biệt từ sự vật - hoạt động - đặc điểm
  // trong câu, suy luận trình tự & nguyên nhân, lời nói giao tiếp lễ phép, đồng dao/ca dao
  // ============================================================================
  const hardBank: readonly QA[] = [
    // 1. Sắp xếp từ/cụm từ thành câu hoàn chỉnh
    [
      'Sắp xếp các từ: "chăm chỉ / đàn ong / hút mật / trong vườn" thành câu đúng:',
      'Đàn ong chăm chỉ hút mật trong vườn.',
      [
        'Trong vườn hút mật chăm chỉ đàn ong.',
        'Hút mật đàn ong trong vườn chăm chỉ.',
        'Chăm chỉ trong vườn hút mật đàn ong.'
      ],
      'Câu hoàn chỉnh có chủ ngữ "Đàn ong" đứng trước phần nêu đặc điểm, hoạt động "chăm chỉ hút mật trong vườn".'
    ],
    [
      'Sắp xếp các từ: "trên cành / chim sơn ca / hót vang / buổi sớm" thành câu tự nhiên nhất:',
      'Buổi sớm, chim sơn ca hót vang trên cành.',
      [
        'Hót vang buổi sớm trên cành chim sơn ca.',
        'Trên cành hót vang chim sơn ca buổi sớm.',
        'Chim sơn ca buổi sớm trên cành vang hót.'
      ],
      'Đặt từ chỉ thời gian "Buổi sớm," ở đầu câu rồi đến "chim sơn ca hót vang trên cành" rất mạch lạc.'
    ],
    [
      'Sắp xếp các từ: "giúp bà / xâu kim / bé Mai / buổi chiều" thành câu đúng:',
      'Buổi chiều, bé Mai xâu kim giúp bà.',
      [
        'Xâu kim buổi chiều giúp bà bé Mai.',
        'Giúp bà buổi chiều xâu kim bé Mai.',
        'Bé Mai buổi chiều giúp xâu kim bà.'
      ],
      'Trật tự chuẩn gồm thời gian "Buổi chiều,", người thực hiện "bé Mai" và việc làm "xâu kim giúp bà".'
    ],
    [
      'Sắp xếp các từ: "màu đỏ / khăn quàng / thắm tươi / trên vai" thành câu đúng:',
      'Khăn quàng màu đỏ thắm tươi trên vai.',
      [
        'Trên vai màu đỏ khăn quàng thắm tươi.',
        'Thắm tươi khăn quàng trên vai màu đỏ.',
        'Màu đỏ trên vai thắm tươi khăn quàng.'
      ],
      'Sự vật "Khăn quàng màu đỏ" đứng đầu làm chủ ngữ, tiếp theo là "thắm tươi trên vai".'
    ],
    [
      'Sắp xếp các từ: "đang giảng bài / cô giáo / say sưa / trên bục giảng" thành câu đúng:',
      'Cô giáo đang say sưa giảng bài trên bục giảng.',
      [
        'Trên bục giảng say sưa đang giảng bài cô giáo.',
        'Đang giảng bài trên bục giảng cô giáo say sưa.',
        'Say sưa cô giáo trên bục giảng đang giảng bài.'
      ],
      'Chủ ngữ "Cô giáo" đứng trước cụm chỉ hoạt động "đang say sưa giảng bài trên bục giảng".'
    ],
    [
      'Sắp xếp các từ: "ngoài đồng / bác nông dân / lúa chín / đang gặt" thành câu đúng:',
      'Bác nông dân đang gặt lúa chín ngoài đồng.',
      [
        'Lúa chín đang gặt bác nông dân ngoài đồng.',
        'Ngoài đồng đang gặt bác nông dân lúa chín.',
        'Đang gặt ngoài đồng lúa chín bác nông dân.'
      ],
      'Người thực hiện hoạt động là "Bác nông dân", hoạt động là "đang gặt lúa chín ngoài đồng".'
    ],
    [
      'Sắp xếp các từ: "vào thùng rác / bỏ vỏ hộp sữa / chúng em / đúng nơi" thành câu đúng:',
      'Chúng em bỏ vỏ hộp sữa vào thùng rác đúng nơi.',
      [
        'Vào thùng rác bỏ vỏ hộp sữa đúng nơi chúng em.',
        'Bỏ vỏ hộp sữa đúng nơi vào thùng rác chúng em.',
        'Đúng nơi chúng em vào thùng rác bỏ vỏ hộp sữa.'
      ],
      'Chủ ngữ "Chúng em" đi trước hành động bảo vệ môi trường "bỏ vỏ hộp sữa vào thùng rác đúng nơi".'
    ],
    [
      'Sắp xếp các từ: "toả bóng mát / cây đa cổ thụ / đầu làng / rợp cả góc sân" thành câu đúng:',
      'Cây đa cổ thụ đầu làng toả bóng mát rợp cả góc sân.',
      [
        'Toả bóng mát đầu làng cây đa cổ thụ rợp cả góc sân.',
        'Rợp cả góc sân đầu làng toả bóng mát cây đa cổ thụ.',
        'Đầu làng rợp cả góc sân cây đa cổ thụ toả bóng mát.'
      ],
      '"Cây đa cổ thụ đầu làng" là sự vật được nói tới, theo sau là hoạt động "toả bóng mát rợp cả góc sân".'
    ],
    [
      'Sắp xếp các từ: "trong đầm / nở hồng / những bông sen / thơm ngát" thành câu đúng:',
      'Những bông sen trong đầm nở hồng thơm ngát.',
      [
        'Nở hồng trong đầm thơm ngát những bông sen.',
        'Thơm ngát nở hồng những bông sen trong đầm.',
        'Trong đầm thơm ngát nở hồng những bông sen.'
      ],
      '"Những bông sen trong đầm" là cụm từ chỉ sự vật, "nở hồng thơm ngát" tả trạng thái và hương thơm.'
    ],
    [
      'Sắp xếp các từ: "xếp sách vở / trước khi đi ngủ / gọn gàng / em" thành câu đúng:',
      'Trước khi đi ngủ, em xếp sách vở gọn gàng.',
      [
        'Xếp sách vở trước khi đi ngủ em gọn gàng.',
        'Gọn gàng xếp sách vở em trước khi đi ngủ.',
        'Em gọn gàng trước khi đi ngủ xếp sách vở.'
      ],
      'Cụm thời gian "Trước khi đi ngủ," đặt đầu câu, tiếp theo là "em xếp sách vở gọn gàng".'
    ],
    [
      'Sắp xếp các từ: "dưới đáy hồ / bơi lội / đàn cá vàng / tung tăng" thành câu đúng:',
      'Đàn cá vàng bơi lội tung tăng dưới đáy hồ.',
      [
        'Bơi lội dưới đáy hồ đàn cá vàng tung tăng.',
        'Tung tăng dưới đáy hồ bơi lội đàn cá vàng.',
        'Dưới đáy hồ tung tăng bơi lội đàn cá vàng.'
      ],
      'Chủ ngữ "Đàn cá vàng" nối với cụm động từ "bơi lội tung tăng dưới đáy hồ".'
    ],
    [
      'Sắp xếp các từ: "khoanh tay / khi gặp thầy cô / chào lễ phép / học sinh" thành câu đúng:',
      'Khi gặp thầy cô, học sinh khoanh tay chào lễ phép.',
      [
        'Khoanh tay khi gặp thầy cô học sinh chào lễ phép.',
        'Chào lễ phép học sinh khi gặp thầy cô khoanh tay.',
        'Học sinh lễ phép khi gặp thầy cô chào khoanh tay.'
      ],
      'Mốc tình huống "Khi gặp thầy cô," mở đầu câu, theo sau là "học sinh khoanh tay chào lễ phép".'
    ],
    [
      'Sắp xếp các từ: "trên bầu trời / bay cao / cánh diều sáo / lộng gió" thành câu đúng:',
      'Cánh diều sáo bay cao trên bầu trời lộng gió.',
      [
        'Bay cao cánh diều sáo lộng gió trên bầu trời.',
        'Lộng gió trên bầu trời bay cao cánh diều sáo.',
        'Trên bầu trời cánh diều sáo lộng gió bay cao.'
      ],
      '"Cánh diều sáo" làm chủ ngữ, "bay cao trên bầu trời lộng gió" diễn tả hoạt động và không gian.'
    ],
    [
      'Sắp xếp các từ: "rửa sạch hoa quả / mẹ dặn em / trước khi ăn / dưới vòi nước" thành câu đúng:',
      'Mẹ dặn em rửa sạch hoa quả dưới vòi nước trước khi ăn.',
      [
        'Trước khi ăn dưới vòi nước rửa sạch hoa quả mẹ dặn em.',
        'Rửa sạch hoa quả mẹ dặn em trước khi ăn dưới vòi nước.',
        'Dưới vòi nước mẹ dặn em trước khi ăn rửa sạch hoa quả.'
      ],
      'Câu diễn đạt trọn vẹn lời dặn giữ vệ sinh: "Mẹ dặn em rửa sạch hoa quả dưới vòi nước trước khi ăn."'
    ],
    [
      'Sắp xếp các từ: "những hạt mưa xuân / trên chồi non / đọng long lanh / buổi sớm" thành câu đúng:',
      'Buổi sớm, những hạt mưa xuân đọng long lanh trên chồi non.',
      [
        'Đọng long lanh buổi sớm những hạt mưa xuân trên chồi non.',
        'Trên chồi non đọng long lanh buổi sớm những hạt mưa xuân.',
        'Những hạt mưa xuân buổi sớm trên chồi non long lanh đọng.'
      ],
      'Trật tự câu tự nhiên, giàu hình ảnh: thời gian → sự vật → trạng thái và vị trí.'
    ],
    [
      'Sắp xếp các từ: "giữ trật tự / trong thư viện / mọi người đều / để đọc sách" thành câu đúng:',
      'Trong thư viện, mọi người đều giữ trật tự để đọc sách.',
      [
        'Để đọc sách giữ trật tự mọi người đều trong thư viện.',
        'Giữ trật tự trong thư viện để đọc sách mọi người đều.',
        'Mọi người đều để đọc sách trong thư viện giữ trật tự.'
      ],
      'Nêu nơi chốn "Trong thư viện," trước rồi đến "mọi người đều giữ trật tự để đọc sách".'
    ],
    [
      'Sắp xếp các từ: "đan chiếc áo len / bà ngoại / cho bé Thu / màu hồng ấm áp" thành câu đúng:',
      'Bà ngoại đan chiếc áo len màu hồng ấm áp cho bé Thu.',
      [
        'Cho bé Thu đan chiếc áo len bà ngoại màu hồng ấm áp.',
        'Màu hồng ấm áp bà ngoại cho bé Thu đan chiếc áo len.',
        'Chiếc áo len bà ngoại đan cho bé Thu ấm áp màu hồng.'
      ],
      'Cụm "chiếc áo len màu hồng ấm áp" đi liền nhau làm rõ đặc điểm món quà bà ngoại đan cho bé Thu.'
    ],
    [
      'Sắp xếp các từ: "cùng nhau / các bạn tổ một / tưới bồn hoa / trước cửa lớp" thành câu đúng:',
      'Các bạn tổ một cùng nhau tưới bồn hoa trước cửa lớp.',
      [
        'Tưới bồn hoa cùng nhau trước cửa lớp các bạn tổ một.',
        'Trước cửa lớp tưới bồn hoa các bạn tổ một cùng nhau.',
        'Cùng nhau trước cửa lớp các bạn tổ một tưới bồn hoa.'
      ],
      'Chủ ngữ "Các bạn tổ một" đi với hoạt động chung "cùng nhau tưới bồn hoa trước cửa lớp".'
    ],
    [
      'Sắp xếp các từ: "tiếng sáo diều / vi vu / trên cánh đồng quê / chiều hè" thành câu đúng:',
      'Chiều hè, tiếng sáo diều vi vu trên cánh đồng quê.',
      [
        'Vi vu chiều hè trên cánh đồng quê tiếng sáo diều.',
        'Trên cánh đồng quê vi vu chiều hè tiếng sáo diều.',
        'Tiếng sáo diều chiều hè trên cánh đồng quê vi vu.'
      ],
      '"Chiều hè," mở đầu chỉ thời gian, tiếp theo là "tiếng sáo diều vi vu trên cánh đồng quê".'
    ],
    [
      'Sắp xếp các từ: "chú bộ đội / canh giữ / biển đảo quê hương / ngày đêm" thành câu đúng:',
      'Chú bộ đội ngày đêm canh giữ biển đảo quê hương.',
      [
        'Biển đảo quê hương chú bộ đội canh giữ ngày đêm.',
        'Canh giữ ngày đêm biển đảo quê hương chú bộ đội.',
        'Ngày đêm biển đảo quê hương chú bộ đội canh giữ.'
      ],
      'Chủ ngữ "Chú bộ đội" gắn với hành động cao đẹp "ngày đêm canh giữ biển đảo quê hương".'
    ],
    [
      'Sắp xếp các từ: "chiếc cầu gỗ mới / hai bờ suối nhỏ / nối liền / trên đảo" thành câu đúng:',
      'Chiếc cầu gỗ mới nối liền hai bờ suối nhỏ trên đảo.',
      [
        'Nối liền chiếc cầu gỗ mới trên đảo hai bờ suối nhỏ.',
        'Hai bờ suối nhỏ trên đảo chiếc cầu gỗ mới nối liền.',
        'Trên đảo nối liền hai bờ suối nhỏ chiếc cầu gỗ mới.'
      ],
      '"Chiếc cầu gỗ mới" là chủ ngữ thực hiện chức năng "nối liền hai bờ suối nhỏ trên đảo".'
    ],
    [
      'Sắp xếp các từ: "tắt đèn và quạt / trước khi ra khỏi lớp / bạn trực nhật / cẩn thận" thành câu đúng:',
      'Trước khi ra khỏi lớp, bạn trực nhật cẩn thận tắt đèn và quạt.',
      [
        'Tắt đèn và quạt bạn trực nhật trước khi ra khỏi lớp cẩn thận.',
        'Cẩn thận trước khi ra khỏi lớp tắt đèn và quạt bạn trực nhật.',
        'Bạn trực nhật tắt đèn và quạt trước khi cẩn thận ra khỏi lớp.'
      ],
      'Thói quen tiết kiệm điện được diễn đạt mạch lạc: thời điểm → người thực hiện → hành động.'
    ],
    [
      'Sắp xếp các từ: "mùi lúa mới / thơm ngát / khắp con đường làng / mùa gặt" thành câu đúng:',
      'Mùa gặt, mùi lúa mới thơm ngát khắp con đường làng.',
      [
        'Thơm ngát mùa gặt khắp con đường làng mùi lúa mới.',
        'Khắp con đường làng mùa gặt thơm ngát mùi lúa mới.',
        'Mùi lúa mới khắp con đường làng mùa gặt thơm ngát.'
      ],
      '"Mùa gặt," nêu thời điểm, "mùi lúa mới thơm ngát khắp con đường làng" tả hương thơm quê hương.'
    ],
    [
      'Sắp xếp các từ: "chia sẻ / hộp bút màu / cho bạn ngồi cạnh / Lan vui vẻ" thành câu đúng:',
      'Lan vui vẻ chia sẻ hộp bút màu cho bạn ngồi cạnh.',
      [
        'Hộp bút màu Lan vui vẻ cho bạn ngồi cạnh chia sẻ.',
        'Chia sẻ cho bạn ngồi cạnh hộp bút màu Lan vui vẻ.',
        'Cho bạn ngồi cạnh hộp bút màu Lan vui vẻ chia sẻ.'
      ],
      'Câu kể trọn vẹn về tình bạn đẹp: "Lan vui vẻ chia sẻ hộp bút màu cho bạn ngồi cạnh."'
    ],

    // 2. Phân biệt từ chỉ sự vật, hoạt động, đặc điểm trong câu
    ['Trong câu "Chú sóc nâu chuyền cành thoăn thoắt trên vòm thông", từ nào chỉ hoạt động?', 'chuyền', ['chú sóc', 'nâu', 'vòm thông'], '"Chuyền" (chuyền cành) là từ chỉ hoạt động di chuyển của chú sóc.'],
    ['Trong câu "Bông hoa cúc vàng tươi rung rinh trước hiên nhà", từ nào chỉ màu sắc?', 'vàng tươi', ['bông hoa', 'rung rinh', 'hiên nhà'], '"Vàng tươi" là từ chỉ đặc điểm màu sắc của bông hoa cúc.'],
    ['Trong câu "Bác thợ xây đang trát vữa lên bức tường gạch mới", từ nào chỉ người?', 'bác thợ xây', ['trát vữa', 'bức tường', 'mới'], '"Bác thợ xây" là từ chỉ người làm nghề xây dựng.'],
    ['Trong câu "Em bé cười khanh khách khi xem chú hề tung bóng", có hai từ chỉ hoạt động nào?', 'cười, xem (và tung)', ['em bé, chú hề', 'khanh khách, bóng', 'em bé, quả bóng'], '"Cười", "xem", "tung" đều là các từ chỉ hoạt động của con người.'],
    ['Trong câu "Mặt hồ mùa thu trong vắt và phẳng lặng", các từ "trong vắt", "phẳng lặng" chỉ gì?', 'Chỉ đặc điểm của mặt hồ', ['Chỉ hoạt động của con cá', 'Chỉ tên đồ dùng học tập', 'Chỉ người thân trong nhà'], '"Trong vắt" và "phẳng lặng" miêu tả tính chất, đặc điểm của mặt hồ.'],
    ['Trong câu "Chị Nga khéo léo gấp con hạc giấy màu xanh", từ nào chỉ đồ vật được tạo ra?', 'con hạc giấy', ['khéo léo', 'gấp', 'màu xanh'], '"Con hạc giấy" là từ chỉ sự vật (đồ chơi gấp bằng giấy).'],
    ['Trong câu "Đàn vịt trắng nối đuôi nhau bơi dưới ao làng", từ nào chỉ hoạt động của đàn vịt?', 'bơi', ['đàn vịt', 'trắng', 'ao làng'], '"Bơi" là từ chỉ hoạt động di chuyển dưới nước của đàn vịt.'],
    ['Trong câu "Những đám mây trắng xốp trôi bồng bềnh trên đỉnh núi", từ nào chỉ hoạt động?', 'trôi', ['đám mây', 'trắng xốp', 'đỉnh núi'], '"Trôi" diễn tả sự chuyển động nhẹ nhàng của đám mây trên bầu trời.'],
    ['Trong câu "Quả bưởi vườn bà vừa mọng nước vừa ngọt thanh", từ "ngọt thanh" chỉ gì?', 'Chỉ đặc điểm hương vị của quả bưởi', ['Chỉ tên người trồng cây', 'Chỉ hoạt động hái bưởi', 'Chỉ nơi đặt rổ bưởi'], '"Ngọt thanh" là từ chỉ đặc điểm vị ngon mát của múi bưởi.'],
    ['Trong câu "Hải âu sải đôi cánh dài bay lượn trên sóng biển", từ nào chỉ con vật?', 'hải âu', ['sải', 'dài', 'sóng biển'], '"Hải âu" là tên loài chim biển.'],
    ['Trong câu "Bé Quân cẩn thận bọc bìa ni lông cho quyển sách Tiếng Việt", từ nào chỉ hoạt động?', 'bọc', ['bé Quân', 'cẩn thận', 'bìa ni lông'], '"Bọc" (bọc sách) là từ chỉ hoạt động giữ gìn sách vở.'],
    ['Trong câu "Ngọn hải đăng cao vút chiếu ánh sáng vàng ra khơi xa", từ nào chỉ đặc điểm chiều cao?', 'cao vút', ['ngọn hải đăng', 'chiếu', 'khơi xa'], '"Cao vút" là từ gợi tả đặc điểm chiều cao nổi bật của ngọn hải đăng.'],
    ['Trong câu "Mẹ phơi chăn bông thơm mùi nắng mới ngoài sân gạch", từ nào chỉ nơi chốn?', 'ngoài sân gạch', ['chăn bông', 'phơi', 'thơm'], '"Ngoài sân gạch" cho biết vị trí, nơi mẹ phơi chăn.'],
    ['Trong câu "Tiếng chuông đồng hồ reo vang đánh thức bé dậy đúng giờ", từ nào chỉ đồ vật?', 'đồng hồ', ['reo vang', 'đánh thức', 'đúng giờ'], '"Đồng hồ" là từ chỉ đồ vật dùng xem giờ và báo thức.'],
    ['Trong câu "Con đường đất đỏ sau cơn mưa trở nên ẩm ướt", từ "ẩm ướt" thuộc nhóm từ nào?', 'Từ chỉ đặc điểm, trạng thái', ['Từ chỉ con vật', 'Từ chỉ người thân', 'Từ chỉ đồ dùng học tập'], '"Ẩm ướt" miêu tả trạng thái đặc điểm của mặt đường sau mưa.'],
    ['Trong câu "Ông nội ngồi nhâm nhi chén trà nóng dưới giàn thiên lí", từ nào chỉ cây cối?', 'giàn thiên lí', ['ông nội', 'nhâm nhi', 'chén trà'], '"Thiên lí" là loài cây dây leo có hoa thơm thường trồng làm giàn mát.'],
    ['Trong câu "Các chú thợ điện trèo lên cột cao sửa đường dây sau bão", từ nào chỉ hoạt động?', 'trèo, sửa', ['chú thợ điện', 'cột cao', 'đường dây'], '"Trèo" và "sửa" là hai từ chỉ hành động làm việc của các chú thợ điện.'],
    ['Trong câu "Đôi mắt chú thỏ con tròn xoe như hai hạt nhãn", từ nào chỉ bộ phận cơ thể con vật?', 'đôi mắt', ['tròn xoe', 'như', 'hai'], '"Đôi mắt" là từ chỉ bộ phận trên cơ thể chú thỏ.'],
    ['Trong câu "Bàn tay mẹ dịu dàng vỗ về khi bé giật mình thức giấc", từ "dịu dàng" chỉ gì?', 'Chỉ đặc điểm cử chỉ yêu thương của mẹ', ['Chỉ tên một đồ vật', 'Chỉ một buổi trong ngày', 'Chỉ một loài hoa'], '"Dịu dàng" là từ chỉ đặc điểm nhẹ nhàng, âu yếm.'],
    ['Trong câu "Chiếc thuyền thúng tròng trành vượt qua con sóng bạc đầu", từ nào chỉ phương tiện trên biển?', 'chiếc thuyền thúng', ['tròng trành', 'vượt qua', 'bạc đầu'], '"Chiếc thuyền thúng" là phương tiện quen thuộc của ngư dân vùng biển.'],
    ['Trong câu "Lá bàng mùa đông chuyển sang màu đỏ thẫm", từ nào chỉ thời gian theo mùa?', 'mùa đông', ['lá bàng', 'chuyển sang', 'đỏ thẫm'], '"Mùa đông" chỉ một mùa trong năm.'],
    ['Trong câu "Bạn Tùng nhặt chiếc lá khô kẹp vào trang sổ nhỏ", có hai từ chỉ hoạt động nào?', 'nhặt, kẹp', ['bạn Tùng, lá khô', 'chiếc lá, trang sổ', 'khô, nhỏ'], '"Nhặt" và "kẹp" đều là các hoạt động do bạn Tùng thực hiện.'],
    ['Trong câu "Nước giếng làng em vừa trong vắt vừa mát lạnh", từ nào chỉ sự vật tự nhiên?', 'nước giếng', ['trong vắt', 'mát lạnh', 'vừa'], '"Nước giếng" là từ chỉ sự vật được miêu tả trong câu.'],
    ['Trong câu "Cầu tre lắt lẻo bắc ngang dòng kênh xanh", từ "bắc ngang" đóng vai trò gì?', 'Từ chỉ trạng thái/hoạt động nối hai bờ của cây cầu', ['Từ chỉ tên riêng của làng', 'Từ chỉ màu sắc dòng nước', 'Từ chỉ thời gian buổi sáng'], '"Bắc ngang" diễn tả việc cây cầu nối từ bờ này sang bờ kia dòng kênh.'],

    // 3. Suy luận trình tự trước/sau, nguyên nhân - kết quả & thông điệp 2 câu
    [
      'Đọc hai câu: "Trời bỗng kéo mây đen kịt và nổi gió lạnh. Mẹ vội chạy ra sân thu hết quần áo đang phơi vào nhà." Vì sao mẹ thu quần áo vào nhà?',
      'Vì trời sắp đổ mưa to',
      ['Vì quần áo chưa giặt xong', 'Vì trời đang nắng gắt giữa trưa', 'Vì mẹ muốn đem đi nhuộm màu'],
      'Mây đen kịt và gió lạnh là dấu hiệu trời sắp mưa nên mẹ thu quần áo kẻo ướt.'
    ],
    [
      'Đọc câu: "Đợi đèn tín hiệu dành cho người đi bộ chuyển sang màu xanh, hai anh em mới nắm tay nhau bước qua đường." Việc nào xảy ra trước?',
      'Đèn cho người đi bộ chuyển sang màu xanh',
      ['Hai anh em bước qua bên kia đường', 'Hai anh em vào đến cổng trường', 'Hai anh em ngồi nghỉ trên ghế đá'],
      'Từ "Đợi ... mới ..." cho biết đèn chuyển xanh trước rồi hai anh em mới bước qua đường.'
    ],
    [
      'Đọc hai câu: " Hạt đậu nhỏ nằm im dưới lớp đất ẩm suốt mấy ngày xuân. Nhờ mưa ấm tưới mát, sáng nay mầm xanh đã nhú lên đón nắng." Nhờ đâu hạt đậu nảy mầm?',
      'Nhờ đất ẩm và mưa xuân ấm áp tưới mát',
      ['Nhờ để trong hộp nhựa khô kín', 'Nhờ gió mùa đông thổi lạnh buốt', 'Nhờ đặt trên mặt bàn gỗ trong lớp'],
      'Đoạn văn nêu rõ hạt đậu nằm trong đất ẩm và nhờ mưa ấm tưới mát nên nảy mầm xanh.'
    ],
    [
      'Đọc hai câu: "Thấy bạn Hùng để quên hộp bút màu ở nhà, Tâm liền đặt hộp màu của mình ra giữa bàn để hai bạn dùng chung." Hành động của Tâm thể hiện điều gì?',
      'Tâm biết đoàn kết, sẻ chia đồ dùng với bạn bè',
      ['Tâm không thích học môn vẽ tranh', 'Tâm muốn đổi lấy cặp sách của Hùng', 'Tâm cũng quên mang hộp bút màu'],
      'Đặt hộp màu ra giữa bàn dùng chung thể hiện sự quan tâm, sẻ chia chân thành với bạn.'
    ],
    [
      'Đọc câu: "Làm xong hết bài tập về nhà, Khôi mới xin phép bố ra sân đá cầu cùng các bạn." Khôi làm việc gì sau?',
      'Ra sân đá cầu cùng các bạn',
      ['Làm bài tập về nhà', 'Nghe cô giáo giao bài trên lớp', 'Soạn vở ghi bài trên trường'],
      'Khôi hoàn thành bài tập về nhà trước, sau đó mới xin phép bố ra sân đá cầu.'
    ],
    [
      'Đọc hai câu: "Chiếc lá vàng lìa cành chao nghiêng trong gió thu. Lá đáp nhẹ xuống mặt cỏ như một chiếc thuyền nhỏ cập bến." Chiếc lá vàng được ví với vật gì?',
      'Một chiếc thuyền nhỏ cập bến',
      ['Một quả bóng bay lên trời', 'Một chiếc ô che mưa lớn', 'Một ngọn đèn lồng đỏ'],
      'Từ "như" trong câu thứ hai ví chiếc lá đáp xuống cỏ với chiếc thuyền nhỏ cập bến.'
    ],
    [
      'Đọc hai câu: "Bình tưới cây bằng chiếc gáo nhỏ thay vì mở vòi nước chảy tràn lan. Mẹ khen Bình đã biết tiết kiệm nước sạch." Bình làm cách nào để tiết kiệm nước?',
      'Dùng gáo nhỏ múc tưới vừa đủ thay vì xả vòi tràn lan',
      ['Không bao giờ tưới nước cho cây nữa', 'Đổ hết cả xô nước ra sân gạch', 'Mở vòi nước thật to rồi bỏ đi chơi'],
      'Dùng gáo nhỏ tưới vừa đủ cho gốc cây giúp cây vẫn tươi mà không lãng phí nước sạch.'
    ],
    [
      'Đọc câu: "Gọt vỏ táo xong, chị Linh bày từng miếng táo lên đĩa sứ trắng mời ông bà." Chị Linh làm việc gì trước?',
      'Gọt vỏ quả táo',
      ['Bày táo lên đĩa sứ trắng', 'Mời ông bà thưởng thức táo', 'Rửa chiếc đĩa sau khi ăn xong'],
      'Từ "xong" cho thấy chị Linh gọt vỏ táo trước rồi mới bày lên đĩa mời ông bà.'
    ],
    [
      'Đọc hai câu: "Sáng nay sương mù giăng kín lối đi ven đồi. Các bác tài xế đều bật đèn vàng và cho xe chạy thật chậm." Bác tài xế chạy chậm để làm gì?',
      'Để đảm bảo an toàn khi sương mù che khuất tầm nhìn',
      ['Để ngắm hoa ven đường cho lâu', 'Vì xe đã hết sạch xăng giữa đồi', 'Để thi xem xe nào đi chậm nhất'],
      'Khi sương mù dày khó nhìn xa, bật đèn vàng và giảm tốc độ giúp đi đường an toàn.'
    ],
    [
      'Đọc hai câu: "Nhặt được chiếc chìa khóa rơi cạnh cầu trượt, Đào đem nộp ngay cho bác bảo vệ trường. Giờ ra về, cô chủ nhân chiếc chìa khóa đã nhận lại được và cảm ơn Đào rối rít." Đào có phẩm chất gì đẹp?',
      'Thật thà, nhặt được của rơi biết trả người đánh mất',
      ['Nhút nhát không dám chơi cầu trượt', 'Hay làm rơi đồ dùng cá nhân', 'Thích sưu tầm nhiều chìa khóa cũ'],
      'Đem của rơi nộp bác bảo vệ để trả lại người mất thể hiện tính thật thà, trung thực.'
    ],
    [
      'Đọc câu: "Chim mẹ bay đi kiếm mồi từ lúc bình minh để mang về mớm cho bầy chim non đang há mỏ chờ trong tổ." Bầy chim non đang ở đâu?',
      'Ở trong tổ chim',
      ['Ở dưới đáy hồ nước', 'Ở ngoài bãi cát biển', 'Ở trong lồng sắt cửa hàng'],
      'Cuối câu nêu rõ bầy chim non đang há mỏ chờ mẹ ở trong tổ.'
    ],
    [
      'Đọc hai câu: "Sau trận bão đêm qua, mấy nhành cúc trước sân bị nghiêng ngả. Hai bố con Quân liền lấy que tre nhỏ dựng lại và buộc dây đỡ cho cây đứng vững." Hai bố con dùng que tre để làm gì?',
      'Làm cọc đỡ cho cây hoa cúc đứng thẳng trở lại',
      ['Đan thành chiếc lồng nuôi chim', 'Làm cần câu cá ngoài bờ ao', 'Xếp thành hàng rào ngăn gà'],
      'Que tre nhỏ và dây buộc giúp nâng đỡ thân cây hoa cúc bị gió bão làm nghiêng.'
    ],
    [
      'Đọc câu: "Trước khi sang nhà bạn mượn truyện tranh, Thảo đều thưa rõ với mẹ nơi mình đến và giờ về." Việc làm của Thảo có ích gì?',
      'Giúp mẹ yên tâm vì biết rõ con đi đâu và khi nào về',
      ['Làm Thảo đi mượn truyện bị muộn hết buổi', 'Khiến bạn không cho mượn truyện nữa', 'Để khỏi phải đọc quyển truyện đó'],
      'Xin phép và báo rõ nơi đến, giờ về là thói quen lễ phép, an toàn giúp cha mẹ yên tâm.'
    ],
    [
      'Đọc hai câu: "Chú rùa con bước đi chậm rãi nhưng không hề bỏ cuộc giữa chừng. Cuối cùng chú cũng về tới đích dưới tiếng vỗ tay của cả khu rừng." Câu chuyện khuyên em điều gì?',
      'Kiên trì cố gắng đến cùng sẽ gặt hái kết quả tốt',
      ['Đi càng chậm thì càng dễ ngủ quên', 'Không nên tham gia cuộc thi nào cả', 'Chỉ những ai chạy nhanh mới cần cố gắng'],
      'Hình ảnh chú rùa bền bỉ không bỏ cuộc dạy chúng ta bài học về lòng kiên trì.'
    ],
    [
      'Đọc câu: "Nghe tiếng sấm rền đằng xa, đàn gà con vội ríu rít chạy nấp dưới bụng gà mẹ." Vì sao đàn gà con chạy nấp dưới bụng mẹ?',
      'Vì đàn gà con sợ tiếng sấm lớn và tìm nơi mẹ che chở',
      ['Vì đàn gà con muốn rủ mẹ đi bơi dưới ao', 'Vì trời đã nắng ráo hoàn toàn', 'Vì đàn gà con tìm giun ở dưới cánh mẹ'],
      'Tiếng sấm rền làm gà con hoảng sợ nên chạy về nấp dưới sự che chở ấm áp của gà mẹ.'
    ],
    [
      'Đọc hai câu: "Mỗi tối đọc truyện xong, Vũ đều đặt thẻ đánh dấu trang rồi xếp truyện ngay ngắn lên giá gỗ. Nhờ vậy, quyển truyện nào của Vũ cũng phẳng phiu như mới." Vì sao truyện của Vũ luôn phẳng phiu?',
      'Vì Vũ biết giữ gìn, đánh dấu trang và xếp lên giá gọn gàng',
      ['Vì Vũ chưa bao giờ mở quyển truyện nào ra đọc', 'Vì Vũ khóa kín giá sách không cho ai nhìn thấy', 'Vì truyện làm bằng gỗ cứng không gấp được'],
      'Thói quen dùng thẻ đánh dấu thay vì gấp mép giấy và cất gọn lên giá giúp sách luôn bền đẹp.'
    ],
    [
      'Đọc câu: "Rửa tay bằng xà phòng sạch sẽ rồi lau khô bằng khăn mềm, bé Bông mới ngồi vào bàn ăn sáng." Bé Bông thực hiện mấy bước vệ sinh trước khi ngồi vào bàn ăn?',
      '2 bước: rửa tay với xà phòng rồi lau khô bằng khăn mềm',
      ['Chỉ 1 bước là lau tay vào vạt áo', 'Không rửa tay mà ngồi ăn ngay', 'Ăn sáng xong rồi mới đi rửa tay'],
      'Câu văn nêu rõ trình tự 2 bước giữ vệ sinh: rửa tay bằng xà phòng → lau khô bằng khăn mềm.'
    ],
    [
      'Đọc hai câu: "Cây phượng già đứng trầm ngâm suốt mùa đông lạnh giá. Thế mà vừa chớm hạ, cả vòm cây bỗng bừng lên sắc đỏ rực rỡ như bó đuốc lớn." Cây phượng thay đổi thế nào khi hè sang?',
      'Nở đầy hoa đỏ rực rỡ khắp vòm cây',
      ['Rụng hết toàn bộ lá và cành khô', 'Chuyển toàn bộ hoa sang màu tím biếc', 'Thu nhỏ lại bằng chậu cây cảnh'],
      'Khi chớm hạ, vòm phượng bừng nở hoa đỏ rực được ví như bó đuốc lớn.'
    ],
    [
      'Đọc câu: "Thấy em bé hàng xóm bị vấp ngã trên sân cỏ, chị Châu vội chạy lại đỡ em dậy và phủi sạch bụi trên quần áo cho em." Chị Châu là người như thế nào?',
      'Nhân hậu, biết quan tâm giúp đỡ em nhỏ',
      ['Thờ ơ khi thấy người khác gặp chuyện', 'Nóng vội làm em bé ngã trên cỏ', 'Chỉ thích chơi một mình trong sân'],
      'Chạy lại đỡ và phủi bụi giúp em nhỏ khi vấp ngã thể hiện tấm lòng nhân hậu, ấm áp.'
    ],
    [
      'Đọc hai câu: "Bố đóng một hộp gỗ nhỏ treo dưới mái hiên hướng Nam. Ít hôm sau, đôi chim sẻ đã tha rơm khô về đó lót ổ ríu rít." Bố đóng hộp gỗ dưới mái hiên để làm gì?',
      'Làm chỗ trú ngụ an toàn cho chim sẻ về làm tổ',
      ['Đựng dụng cụ sửa xe đạp của bố', 'Che ánh sáng không cho nắng chiếu vào sân', 'Đựng thư báo gửi đến mỗi sáng'],
      'Đôi chim sẻ tha rơm về lót ổ cho thấy chiếc hộp gỗ được bố làm làm nhà cho chim.'
    ],
    [
      'Đọc câu: "Hái được chùm nhãn đầu mùa ngọt lịm, ông chọn những quả to tròn nhất phần cho hai cháu nhỏ." Chi tiết đó cho thấy điều gì?',
      'Ông rất yêu chiều và luôn nhớ dành phần ngon cho các cháu',
      ['Vườn của ông chỉ có đúng hai quả nhãn chín', 'Hai cháu nhỏ không thích ăn quả nhãn ngọt', 'Ông mang hết chùm nhãn ra chợ bán'],
      'Ông dành những quả đầu mùa ngon nhất cho cháu thể hiện tình thương yêu trìu mến của ông.'
    ],
    [
      'Đọc hai câu: "Dòng kênh trước xóm từng có nhiều lá mục và rác nổi. Từ ngày bà con cùng vớt rác và trồng hoa mười giờ dọc hai bờ, dòng kênh trở nên trong xanh, mát mắt." Điều gì làm dòng kênh sạch đẹp trở lại?',
      'Mọi người cùng chung tay vớt rác và trồng hoa hai bên bờ',
      ['Do cơn lũ lớn cuốn hết đất hai bờ kênh đi', 'Do bà con lấp kín dòng kênh bằng cát trắng', 'Do không ai đi qua con đường ven kênh nữa'],
      'Sự chung tay dọn rác và trồng hoa của bà con đã biến dòng kênh thành cảnh đẹp xanh sạch.'
    ],
    [
      'Đọc câu: "Mặc áo mưa và đội mũ kín đầu xong, hai mẹ con mới dắt xe ra khỏi hiên nhà dưới làn mưa phùn." Vì sao hai mẹ con phải mặc áo mưa trước khi ra sân?',
      'Để tránh bị ướt lạnh dưới trời mưa phùn',
      ['Để che nắng gắt buổi trưa hè', 'Để tập diễn kịch trên sân khấu', 'Vì trong nhà đang có gió to hơn ngoài sân'],
      'Trời đang mưa phùn nên mặc áo mưa kín đáo trước khi ra ngoài giúp giữ ấm, không bị cảm lạnh.'
    ],
    [
      'Đọc hai câu: "Con lật đật tròn xoe dù bị nghiêng sang trái hay sang phải cũng tự bật thẳng dậy kèm tiếng chuông leng keng. Bé rất thích món đồ chơi vui nhộn ấy." Đặc điểm thú vị nhất của con lật đật là gì?',
      'Bị nghiêng bên nào cũng tự bật thẳng đứng dậy và kêu leng keng',
      ['Có thể bay cao lên tận trần nhà như bóng bay', 'Chạy bằng pin quanh sân như ô tô điều khiển', 'Biết hát thành lời các bài đồng dao dài'],
      'Con lật đật có đáy tròn nặng nên luôn tự lấy lại thăng bằng đứng thẳng dậy kèm tiếng chuông.'
    ],

    // 4. Giao tiếp lễ phép (chào hỏi, cảm ơn, xin lỗi, xin phép) & đồng dao / ca dao thiếu nhi Lớp 1
    [
      'Khi vô tình chạm tay làm rơi hộp bút của bạn xuống sàn lớp, em nên làm gì và nói thế nào?',
      'Nhặt hộp bút lên giúp bạn và nói: "Tớ xin lỗi cậu, tớ vô ý quá!"',
      [
        'Bước đi thật nhanh coi như không biết chuyện gì',
        'Bảo bạn: "Tại cậu để hộp bút sát mép bàn đấy chứ!"',
        'Đứng nhìn và cười to vì bút lăn khắp sàn'
      ],
      'Biết nhặt giúp bạn và nói lời xin lỗi chân thành thể hiện nếp sống văn minh, lịch sự.'
    ],
    [
      'Sáng sớm đi học, gặp bác bảo vệ đang mở cổng trường, em nói câu chào nào lễ phép nhất?',
      '"Cháu chào bác ạ!"',
      ['"Bác mở cổng nhanh lên!"', '"Chào nhé!"', '"Đi vào lớp thôi!"'],
      'Chào người lớn tuổi cần có đại từ xưng hô lễ phép "Cháu... bác" và tiếng "ạ" cuối câu.'
    ],
    [
      'Khi được bà ngoại tặng một chiếc khăn len mới nhân dịp sinh nhật, em nên nói gì?',
      '"Cháu cảm ơn bà ạ! Chiếc khăn ấm và đẹp quá!"',
      [
        '"Cháu có nhiều khăn ở nhà lắm rồi!"',
        '"Bà đưa đây để cháu cất vào tủ!"',
        '"Sao bà không mua đồ chơi cho cháu?"'
      ],
      'Lời cảm ơn lễ phép kèm niềm vui trân trọng món quà làm bà rất ấm lòng.'
    ],
    [
      'Trong giờ học, muốn xin ra ngoài uống nước hoặc đi vệ sinh, em nên thưa với cô giáo thế nào?',
      '"Thưa cô, cho phép em ra ngoài một lát ạ!"',
      [
        'Tự ý mở cửa chạy ra ngoài không cần nói gì',
        '"Cô ơi, em đi ra sân chơi đây!"',
        'Kéo tay bạn ngồi cạnh rủ đi ra khỏi lớp luôn'
      ],
      'Giơ tay xin phép cô giáo lịch sự với "Thưa cô... ạ" giữ đúng nội quy lớp học.'
    ],
    [
      'Đi học về đến nhà, thấy ông đang đọc báo ở phòng khách, em nên nói câu nào đầu tiên?',
      '"Cháu chào ông, cháu mới đi học về ạ!"',
      [
        '"Ông nấu cơm xong chưa?"',
        '"Ông bật tivi hoạt hình lên đi!"',
        'Đi thẳng vào phòng riêng đóng cửa lại'
      ],
      'Đi đâu về biết khoanh tay thưa ông bà, cha mẹ là nết ngoan của học sinh lớp 1.'
    ],
    [
      'Khi muốn mượn cục tẩy của bạn ngồi bên cạnh, cách hỏi nào lịch sự nhất?',
      '"Cậu cho tớ mượn cục tẩy một lát nhé!"',
      [
        '"Đưa cục tẩy của cậu đây mau lên!"',
        'Tự lấy cục tẩy trên bàn bạn mà không hỏi',
        '"Tẩy của cậu xấu thế, đưa tớ dùng tạm!"'
      ],
      'Khi mượn đồ dùng của bạn, cần hỏi nhẹ nhàng, lịch sự và chờ bạn đồng ý.'
    ],
    [
      'Trên xe buýt đông người, một chị sinh viên đứng dậy nhường ghế cho em ngồi. Em nên đáp lại thế nào?',
      '"Em cảm ơn chị nhiều ạ!"',
      [
        'Ngồi xuống ngay và quay mặt nhìn ra cửa sổ',
        '"Ghế này vốn là của em mà!"',
        '"Chị đứng dịch ra xa một chút đi!"'
      ],
      'Khi được người khác giúp đỡ, nhường chỗ, lời cảm ơn lễ phép thể hiện sự biết ơn.'
    ],
    [
      'Em lỡ về nhà muộn hơn giờ hẹn vài phút khiến mẹ lo lắng đứng chờ ở cổng. Em nên nói gì?',
      '"Con xin lỗi mẹ ạ, lần sau con sẽ về đúng giờ!"',
      [
        '"Mẹ đứng ngoài cổng làm gì cho mỏi chân!"',
        '"Tại đường dài chứ không phải tại con!"',
        'Lách qua cổng chạy thẳng vào bếp uống nước'
      ],
      'Biết nhận lỗi và hứa sửa đổi giúp mẹ hết lo lắng và vui lòng.'
    ],
    [
      'Khi khách của bố đến chơi nhà, em bưng khay nước mời khách như thế nào cho lễ phép?',
      'Bưng bằng hai tay và thưa: "Cháu mời bác uống nước ạ!"',
      [
        'Cầm một tay đặt mạnh cốc xuống bàn rồi chạy đi',
        'Đứng từ xa gọi: "Nước ở trên bàn đấy!"',
        'Uống thử một ngụm trước rồi mới đưa cho khách'
      ],
      'Mời nước bằng hai tay kèm lời thưa lễ phép thể hiện sự hiếu khách của gia đình.'
    ],
    [
      'Bạn cùng bàn bị ốm vừa nghỉ học một buổi, hôm sau đi học lại em nên hỏi thăm thế nào?',
      '"Hôm nay cậu đã đỡ mệt nhiều chưa? Cần chép bài chỗ nào tớ chỉ cho nhé!"',
      [
        '"Hôm qua cậu nghỉ học sướng thế còn gì!"',
        '"Cậu ốm thì ngồi xích ra kẻo tớ mất tập trung!"',
        '"Sao cậu không nghỉ ở nhà luôn cả tuần đi?"'
      ],
      'Lời hỏi thăm ân cần và sẵn sàng giúp bạn chép bài thể hiện tình bạn ấm áp.'
    ],
    [
      'Điền từ đúng hoàn thành câu ca dao quen thuộc: "Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong ... chảy ra."',
      'nguồn',
      ['hồ', 'ao', 'bình'],
      'Câu ca dao nổi tiếng ca ngợi công ơn cha mẹ: "Nghĩa mẹ như nước trong nguồn chảy ra."'
    ],
    [
      'Điền từ còn thiếu vào bài đồng dao thiếu nhi: "Chi chi chành chành / Cái đanh ... lửa."',
      'thổi',
      ['đốt', 'quạt', 'tưới'],
      'Hai câu mở đầu bài đồng dao quen thuộc là: "Chi chi chành chành / Cái đanh thổi lửa."'
    ],
    [
      'Điền từ còn thiếu vào bài đồng dao: "Dung dăng dung dẻ / Dắt ... đi chơi."',
      'trẻ',
      ['mèo', 'cá', 'chim'],
      'Bài đồng dao thiếu nhi mở đầu bằng: "Dung dăng dung dẻ / Dắt trẻ đi chơi."'
    ],
    [
      'Trong bài thơ thiếu nhi quen thuộc "Con cò bé bé / Nó đậu cành tre / Đi không hỏi mẹ...", vì sao cò con bị nhắc nhở?',
      'Vì đi chơi mà không xin phép mẹ nên không biết đường đi lối về',
      ['Vì cò con bay quá cao chạm vào đám mây', 'Vì cò con làm gãy cành tre đầu làng', 'Vì cò con quên mang ô khi trời mưa'],
      'Bài đồng dao nhắc nhở trẻ nhỏ: "Đi không hỏi mẹ biết đi đường nào / Khi đi em hỏi, khi về em chào."'
    ],
    [
      'Câu tục ngữ "Học thầy chẳng tày học bạn" khuyên học sinh điều gì?',
      'Ngoài nghe thầy cô giảng, cần biết học hỏi thêm ở bạn bè quanh mình',
      ['Chỉ cần chơi với bạn, không cần nghe thầy cô dạy', 'Không nên kết bạn với người học giỏi hơn mình', 'Phải giấu kín cách giải bài không cho bạn biết'],
      'Câu tục ngữ khuyến khích tinh thần khiêm tốn học hỏi những điều hay từ bạn bè.'
    ],
    [
      'Điền từ đúng vào câu ca dao: "Bầu ơi thương lấy bí cùng / Tuy rằng khác giống nhưng chung một ..."',
      'giàn',
      ['vườn', 'nhà', 'cây'],
      'Câu ca dao khuyên mọi người yêu thương đùm bọc nhau: "Tuy rằng khác giống nhưng chung một giàn."'
    ],
    [
      'Điền từ còn thiếu vào câu tục ngữ rèn chữ rèn nết: "Nét chữ, ... người."',
      'nết',
      ['dáng', 'tiếng', 'bóng'],
      'Tục ngữ "Nét chữ, nết người" dạy học sinh rèn chữ viết cẩn thận cũng là rèn tính kiên trì, cẩn trọng.'
    ],
    [
      'Câu tục ngữ "Đi một ngày đàng, học một sàng khôn" có ý nghĩa gì?',
      'Đi nhiều nơi, quan sát nhiều sẽ mở mang thêm nhiều điều hiểu biết hay',
      ['Phải mang theo cái sàng gạo mỗi khi đi ra đường', 'Đi bộ cả ngày dài chỉ làm mỏi chân vô ích', 'Chỉ ở yên trong phòng mới trở nên khôn ngoan'],
      '"Sàng khôn" ví von vốn hiểu biết phong phú thu nhận được khi ta trải nghiệm, học hỏi.'
    ],
    [
      'Điền từ phù hợp vào câu ca dao về tình anh em: "Anh em như thể ... chân / Rách lành đùm bọc, dở hay đỡ đần."',
      'tay',
      ['vai', 'đầu', 'lưng'],
      'Câu ca dao "Anh em như thể tay chân" ví anh chị em trong nhà gắn bó ruột thịt không thể tách rời.'
    ],
    [
      'Trong câu thơ thiếu nhi: "Cái bống là cái bống bang / Khéo sảy khéo sàng cho mẹ nấu cơm", cái Bống là em bé thế nào?',
      'Chăm ngoan, hiếu thảo, biết phụ giúp mẹ việc nhà',
      ['Mải chơi ngoài suối quên giờ về ăn cơm', 'Nhõng nhẽo đòi mẹ mua quà bánh ở chợ', 'Ngại làm việc nên ngồi nhìn mẹ nấu cơm'],
      'Bài đồng dao ca ngợi Bống nhỏ tuổi mà khéo léo, hiếu thảo giúp mẹ sảy sàng gạo, gánh đỡ việc nhà.'
    ],
    [
      'Khi thấy vòi nước ở bồn rửa tay sân trường chưa khóa hết còn nhỏ giọt, hành động đúng nhất của em là gì?',
      'Bước lại vặn khóa vòi nước cho kín để không lãng phí nước sạch',
      ['Đứng nghịch vẩy nước ra khắp hành lang cho vui', 'Vặn mở to hết cỡ cho nước chảy tràn xuống sân', 'Bỏ đi luôn vì không phải mình mở vòi đó'],
      'Tự giác khóa vòi nước rò rỉ là hành động đẹp bảo vệ nguồn nước chung của nhà trường.'
    ],
    [
      'Khi vào thăm vườn thú cùng lớp, em nên thực hiện điều nào dưới đây?',
      'Đi theo hàng của lớp, giữ vệ sinh và không trêu chọc các con vật',
      ['Ném vỏ chai nhựa vào chuồng khỉ để xem khỉ nhặt', 'Tự ý tách khỏi đoàn chạy đi một mình tìm quầy kem', 'Trèo lên hàng rào sắt để sờ vào đầu con hươu'],
      'Tham quan văn minh là đi theo đoàn, giữ an toàn và bảo vệ các loài động vật.'
    ],
    [
      'Nhân ngày Nhà giáo Việt Nam 20 tháng 11, lời chúc nào gửi tới cô giáo chủ nhiệm phù hợp và ấm áp nhất?',
      '"Em chúc cô luôn mạnh khỏe, vui vẻ để dạy dỗ chúng em ạ!"',
      ['"Hôm nay cô đừng giao bài tập cho lớp nhé!"', '"Em chào cô, em đi ra sân đá bóng đây!"', '"Cô nhớ chấm cho em điểm mười môn Toán nhé!"'],
      'Lời chúc sức khỏe, niềm vui chân thành và lễ phép thể hiện lòng biết ơn thầy cô.'
    ],
    [
      'Đọc hai dòng thơ: "Làm anh khó đấy / Phải đâu chuyện đùa", tác giả muốn nhắn nhủ người làm anh, làm chị điều gì?',
      'Biết yêu thương, nhường nhịn và dỗ dành khi em nhỏ khóc',
      ['Làm anh thì được giành hết đồ chơi đẹp của em', 'Làm anh không bao giờ được chơi đùa với em nhỏ', 'Mọi việc trong nhà đều để em nhỏ tự làm một mình'],
      'Bài thơ "Làm anh" (Phan Thị Thanh Nhàn) khuyên anh chị lớn biết thương yêu, nhường nhịn em bé.'
    ]
  ]

  for (const [q, ans, wr, exp] of hardBank) {
    if (col.count('hard') >= TARGET_NEW) break
    col.add('hard', q, ans, wr, exp)
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade1Questions()
