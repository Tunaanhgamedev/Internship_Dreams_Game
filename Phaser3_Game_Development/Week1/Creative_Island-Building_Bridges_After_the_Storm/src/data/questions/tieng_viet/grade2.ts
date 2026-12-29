import { tiengVietQuestions } from './seed'
import { TiengVietQuestionCollector } from './helpers'
import type { Question } from '../types'

type QA = readonly [
  question: string,
  correct: string,
  wrongs: readonly [string, string, string],
  explanation: string
]

function buildGrade2Questions(): readonly Question[] {
  const reserved = tiengVietQuestions.map(q => q.question)
  const col = new TiengVietQuestionCollector(2, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 2)

  // ============================================================================
  // EASY — Nhận biết: từ chỉ sự vật, hoạt động, đặc điểm; dấu chấm / chấm hỏi / chấm than;
  // viết hoa tên riêng; vốn từ gia đình - trường học - bạn bè - nghề nghiệp - bốn mùa
  // ============================================================================
  const easyBank: readonly QA[] = [
    // 1. Từ chỉ sự vật (22 câu)
    ['Từ nào dưới đây là từ chỉ sự vật (đồ dùng học tập)?', 'hộp bút màu', ['tô màu đẹp', 'rực rỡ sắc', 'vẽ cẩn thận'], '"Hộp bút màu" gọi tên đồ dùng học tập nên là từ chỉ sự vật.'],
    ['Từ nào dưới đây là từ chỉ người trong trường học?', 'cô tổng phụ trách', ['giảng bài hay', 'ngăn nắp lắm', 'xếp hàng thẳng'], '"Cô tổng phụ trách" là từ chỉ người làm việc ở trường học.'],
    ['Trong các từ sau, từ nào chỉ con vật sống ở biển?', 'cá heo', ['bơi nhanh', 'xanh thẳm', 'mênh mông'], '"Cá heo" là từ chỉ loài vật sống ở đại dương.'],
    ['Từ nào dưới đây là từ chỉ cây cối?', 'cây phượng vĩ', ['nở đỏ rực', 'tỏa bóng mát', 'cao lớn quá'], '"Cây phượng vĩ" gọi tên một loài cây quen thuộc ở sân trường.'],
    ['Từ nào dưới đây chỉ hiện tượng tự nhiên?', 'cơn mưa rào', ['chạy vội vã', 'ướt sũng áo', 'mát lành ghê'], '"Cơn mưa rào" là từ chỉ hiện tượng tự nhiên.'],
    ['Nhóm từ nào dưới đây gồm toàn các từ chỉ sự vật?', 'bàn học, giá sách, đèn bàn', ['đọc sách, viết chữ, tính nhẩm', 'sáng sủa, gọn gàng, sạch đẹp', 'chăm chỉ, ngoan ngoãn, lễ phép'], 'Cả ba từ "bàn học, giá sách, đèn bàn" đều gọi tên đồ vật trong góc học tập.'],
    ['Từ nào dưới đây chỉ bộ phận của cây?', 'cành lá', ['đâm chồi', 'xanh non', 'rung rinh'], '"Cành lá" là từ chỉ bộ phận của cây cối (sự vật).'],
    ['Từ nào dưới đây chỉ đồ dùng trong nhà bếp?', 'chiếc ấm đun nước', ['đun sôi nước', 'nóng hổi quá', 'rót trà thơm'], '"Chiếc ấm đun nước" là từ chỉ đồ vật dùng trong gia đình.'],
    ['Trong câu "Đàn hải âu bay lượn trên mặt biển", có hai từ chỉ sự vật nào?', 'đàn hải âu, mặt biển', ['bay lượn, mặt biển', 'đàn hải âu, bay lượn', 'trên, bay lượn'], '"Đàn hải âu" (con vật) và "mặt biển" (tự nhiên) đều là từ chỉ sự vật.'],
    ['Từ nào dưới đây chỉ phương tiện giao thông đường thủy?', 'tàu thủy', ['lướt sóng', 'rộng lớn', 'cập bến'], '"Tàu thủy" là từ chỉ phương tiện đi lại trên sông, biển.'],
    ['Từ nào dưới đây chỉ thời gian trong ngày?', 'buổi bình minh', ['thức dậy sớm', 'trong lành lắm', 'tập thể dục'], '"Buổi bình minh" là từ chỉ thời gian lúc mặt trời mới mọc.'],
    ['Trong các từ sau, từ nào chỉ người làm nghề chữa bệnh?', 'nha sĩ', ['khám răng', 'ân cần', 'sạch trắng'], '"Nha sĩ" là từ chỉ bác sĩ chuyên khám và chăm sóc răng miệng.'],
    ['Từ nào dưới đây chỉ cảnh vật thiên nhiên?', 'ngọn núi đá', ['leo lên cao', 'hùng vĩ lắm', 'cheo leo quá'], '"Ngọn núi đá" là từ chỉ cảnh vật thiên nhiên.'],
    ['Nhóm từ nào dưới đây chỉ các loài hoa?', 'hoa huệ, hoa cúc, hoa đồng tiền', ['quả cam, quả bưởi, quả quýt', 'cây tre, cây trúc, cây nứa', 'thơm ngát, rực rỡ, tươi tắn'], '"Hoa huệ, hoa cúc, hoa đồng tiền" đều là tên các loài hoa.'],
    ['Từ nào dưới đây chỉ đồ vật giúp xem ngày tháng trong năm?', 'tờ lịch treo tường', ['xé tờ lịch', 'mới tinh khôi', 'đúng ngày giờ'], '"Tờ lịch treo tường" là từ chỉ đồ vật dùng để xem thứ, ngày, tháng.'],
    ['Trong câu "Chiếc trống trường nằm im trên giá gỗ", từ nào KHÔNG phải từ chỉ sự vật?', 'nằm im', ['chiếc trống trường', 'giá gỗ', 'trống trường'], '"Nằm im" là từ chỉ trạng thái, còn "chiếc trống trường" và "giá gỗ" chỉ sự vật.'],
    ['Từ nào dưới đây chỉ người họ hàng bên nội?', 'chú ruột', ['thăm hỏi', 'hiền hậu', 'vui tính'], '"Chú ruột" (em trai của bố) là từ chỉ người thân họ nội.'],
    ['Từ nào dưới đây chỉ người họ hàng bên ngoại?', 'dì ruột', ['chăm sóc', 'dịu hiền', 'khéo tay'], '"Dì ruột" (chị hoặc em gái của mẹ) là từ chỉ người thân họ ngoại.'],
    ['Từ nào dưới đây chỉ nơi mượn và đọc sách ở trường học?', 'thư viện', ['đọc thầm', 'yên tĩnh', 'ngay ngắn'], '"Thư viện" là từ chỉ địa điểm, phòng đọc sách của nhà trường.'],
    ['Từ nào dưới đây chỉ con vật có ích cho nhà nông?', 'chim sâu', ['bắt sâu', 'nhanh thoăn thoắt', 'nhỏ nhắn'], '"Chim sâu" là tên loài chim bắt sâu bảo vệ mùa màng.'],
    ['Từ nào dưới đây chỉ nhạc cụ dân tộc Việt Nam?', 'đàn bầu', ['ngân nga', 'trầm bổng', 'gảy đàn'], '"Đàn bầu" là tên một loại nhạc cụ truyền thống của Việt Nam.'],
    ['Từ nào dưới đây chỉ đồ vật dùng che nắng che mưa khi ra đường?', 'chiếc ô (dù)', ['che mưa', 'khô ráo', 'xòe rộng'], '"Chiếc ô" là từ chỉ đồ vật quen thuộc trong sinh hoạt.'],

    // 2. Từ chỉ hoạt động, trạng thái (20 câu)
    ['Từ nào dưới đây là từ chỉ hoạt động?', 'tưới cây', ['bình tưới', 'xanh tươi', 'vườn rau'], '"Tưới cây" diễn tả việc làm chăm sóc cây cối nên là từ chỉ hoạt động.'],
    ['Nhóm từ nào dưới đây gồm toàn các từ chỉ hoạt động trong giờ học?', 'nghe giảng, phát biểu, ghi chép', ['bàn ghế, bảng đen, phấn trắng', 'chăm chú, sôi nổi, nghiêm túc', 'lớp trưởng, tổ trưởng, học sinh'], 'Cả ba từ "nghe giảng, phát biểu, ghi chép" đều chỉ hoạt động học tập.'],
    ['Từ nào chỉ hoạt động của bác nông dân trên đồng ruộng?', 'cấy lúa', ['bông lúa', 'chín vàng', 'cánh đồng'], '"Cấy lúa" là hoạt động trồng cây lúa non xuống ruộng.'],
    ['Từ nào chỉ hoạt động của chú chim đại bàng trên bầu trời?', 'chao liệng', ['đôi cánh', 'cao vút', 'mạnh mẽ'], '"Chao liệng" chỉ hoạt động bay nghiêng cánh trên không trung.'],
    ['Trong câu "Mẹ gấp quần áo cất vào tủ gỗ", có hai từ chỉ hoạt động nào?', 'gấp, cất', ['mẹ, quần áo', 'quần áo, tủ gỗ', 'mẹ, tủ gỗ'], '"Gấp" và "cất" là hai hoạt động nối tiếp nhau của mẹ.'],
    ['Từ nào dưới đây chỉ hoạt động rèn luyện thân thể?', 'nhảy dây', ['sợi dây', 'dẻo dai', 'sân gạch'], '"Nhảy dây" là hoạt động vui chơi, thể dục rèn sức khỏe.'],
    ['Từ nào dưới đây chỉ hoạt động của cô thợ may?', 'khâu vá', ['kim chỉ', 'mềm mại', 'tấm vải'], '"Khâu vá" là hoạt động dùng kim chỉ may sửa trang phục.'],
    ['Từ nào chỉ hoạt động giúp lớp học sạch sẽ mỗi ngày?', 'quét lớp', ['cây chổi', 'sạch bóng', 'phòng học'], '"Quét lớp" là hoạt động trực nhật giữ vệ sinh lớp học.'],
    ['Trong câu "Các bạn học sinh xếp hàng vào lớp", từ nào chỉ hoạt động?', 'xếp hàng', ['các bạn', 'học sinh', 'lớp'], '"Xếp hàng" là từ chỉ hoạt động tập hợp theo trật tự.'],
    ['Từ nào dưới đây chỉ hoạt động của đôi mắt?', 'quan sát', ['đôi mắt', 'long lanh', 'lông mi'], '"Quan sát" là hoạt động nhìn kĩ để nhận biết sự vật.'],
    ['Từ nào dưới đây chỉ hoạt động của đôi tai?', 'lắng nghe', ['vành tai', 'êm dịu', 'tiếng đàn'], '"Lắng nghe" là hoạt động tập trung thu nhận âm thanh.'],
    ['Từ nào chỉ hoạt động chia sẻ yêu thương với bạn gặp khó khăn?', 'giúp đỡ', ['bạn bè', 'ấm áp', 'món quà'], '"Giúp đỡ" là từ chỉ hành động hỗ trợ người khác.'],
    ['Trong câu "Ông nội tỉa cành cho chậu mai trước sân", từ chỉ hoạt động là:', 'tỉa cành', ['ông nội', 'chậu mai', 'trước sân'], '"Tỉa cành" chỉ hoạt động cắt sửa cành cây cho gọn đẹp.'],
    ['Từ nào dưới đây chỉ hoạt động nấu nướng trong bếp?', 'vo gạo', ['hạt gạo', 'trắng ngần', 'nồi cơm'], '"Vo gạo" là hoạt động làm sạch gạo trước khi nấu cơm.'],
    ['Từ nào chỉ hoạt động di chuyển của chú cá dưới hồ?', 'bơi lội', ['vây cá', 'trong xanh', 'mặt hồ'], '"Bơi lội" là từ chỉ hoạt động chuyển động trong nước.'],
    ['Nhóm từ nào dưới đây KHÔNG phải từ chỉ hoạt động?', 'hiền lành, ngoan ngoãn, thật thà', ['ca hát, múa quạt, đánh đàn', 'chạy bộ, đá cầu, bơi sải', 'lau bảng, kê bàn, tưới hoa'], '"Hiền lành, ngoan ngoãn, thật thà" là các từ chỉ đặc điểm tính nết, không chỉ hoạt động.'],
    ['Từ nào chỉ hoạt động giữ gìn sách vở đầu năm học?', 'bọc vở', ['nhãn vở', 'phẳng phiu', 'bìa giấy'], '"Bọc vở" là hoạt động bao bìa bảo vệ quyển vở mới.'],
    ['Từ nào chỉ hoạt động của chú hải quân ngoài đảo xa?', 'tuần tra', ['hải đảo', 'kiên cường', 'con tàu'], '"Tuần tra" là hoạt động đi kiểm tra, canh giữ vùng biển đảo.'],
    ['Trong câu "Em bé đang ngủ say trong nôi ấm", cụm từ "ngủ say" chỉ gì?', 'Chỉ trạng thái nghỉ ngơi của em bé', ['Chỉ tên chiếc nôi tre', 'Chỉ màu sắc chăn gối', 'Chỉ người ru em ngủ'], '"Ngủ say" là từ ngữ chỉ trạng thái của em bé.'],
    ['Từ nào dưới đây chỉ hoạt động trao đổi lời nói giữa hai người?', 'trò chuyện', ['câu chuyện', 'thân thiết', 'giọng nói'], '"Trò chuyện" chỉ hoạt động nói chuyện qua lại thân mật.'],

    // 3. Từ chỉ đặc điểm (20 câu)
    ['Từ nào dưới đây là từ chỉ đặc điểm màu sắc của bầu trời?', 'xanh biếc', ['đám mây', 'bay bổng', 'chim én'], '"Xanh biếc" chỉ sắc xanh tươi sáng, sâu thẳm của bầu trời.'],
    ['Nhóm từ nào dưới đây gồm toàn các từ chỉ đặc điểm hình dáng?', 'tròn xoe, vuông vắn, thon dài', ['quả bóng, viên gạch, cây thước', 'lăn tròn, xếp gạch, kẻ dòng', 'sân bóng, bức tường, hộp bút'], '"Tròn xoe, vuông vắn, thon dài" đều miêu tả đặc điểm hình dáng sự vật.'],
    ['Từ nào dưới đây chỉ đặc điểm tính nết tốt đẹp của học sinh?', 'trung thực', ['quyển sổ', 'ghi điểm', 'bàn đầu'], '"Trung thực" (ngay thẳng, thật thà) là từ chỉ phẩm chất, tính nết.'],
    ['Từ nào dưới đây chỉ đặc điểm hương vị của quả cam chín?', 'ngọt lịm', ['vỏ cam', 'vắt nước', 'múi cam'], '"Ngọt lịm" là từ chỉ đặc điểm vị ngọt đậm và mát.'],
    ['Trong câu "Con đường làng quanh co dưới bóng tre mát rượi", có hai từ chỉ đặc điểm nào?', 'quanh co, mát rượi', ['con đường, bóng tre', 'đường làng, dưới bóng', 'làng, tre'], '"Quanh co" tả hình dáng con đường, "mát rượi" tả cảm giác mát mẻ dưới bóng tre.'],
    ['Từ nào dưới đây chỉ đặc điểm âm thanh của tiếng suối?', 'róc rách', ['dòng suối', 'chảy xuôi', 'khe đá'], '"Róc rách" là từ gợi tả đặc điểm âm thanh nước chảy qua sỏi đá.'],
    ['Từ nào dưới đây chỉ đặc điểm chiều cao của tòa tháp?', 'cao chót vót', ['chân tháp', 'xây tháp', 'bậc thang'], '"Cao chót vót" miêu tả độ cao nổi bật của tòa tháp.'],
    ['Từ nào chỉ đặc điểm của mái tóc bà ngoại?', 'bạc phơ', ['chiếc lược', 'chải tóc', 'búi tóc'], '"Bạc phơ" gợi tả màu tóc trắng của người cao tuổi.'],
    ['Từ nào chỉ đặc điểm của giọt sương buổi sớm?', 'long lanh', ['giọt sương', 'đọng lại', 'phiến lá'], '"Long lanh" miêu tả vẻ trong suốt, ánh lên của giọt sương.'],
    ['Nhóm từ nào dưới đây chỉ đặc điểm thời tiết các mùa?', 'ấm áp, oi bức, mát mẻ, giá rét', ['mùa xuân, mùa hạ, mùa thu, mùa đông', 'hoa đào, hoa phượng, hoa cúc, cây bàng', 'nảy lộc, tắm biển, rước đèn, sưởi ấm'], '"Ấm áp, oi bức, mát mẻ, giá rét" đều là từ chỉ đặc điểm thời tiết.'],
    ['Từ nào dưới đây chỉ đặc điểm bề mặt của tấm gương mới?', 'nhẵn bóng', ['tấm gương', 'soi gương', 'khung gỗ'], '"Nhẵn bóng" miêu tả đặc điểm bề mặt phẳng và sáng của gương.'],
    ['Trong câu "Chú thỏ trắng có bộ lông mềm mượt", từ nào chỉ đặc điểm khi chạm tay vào?', 'mềm mượt', ['chú thỏ', 'bộ lông', 'có'], '"Mềm mượt" là từ chỉ đặc điểm xúc giác của bộ lông thỏ.'],
    ['Từ nào dưới đây chỉ đặc điểm bước đi nhanh gọn, khéo léo?', 'thoăn thoắt', ['bàn chân', 'bước đi', 'lối nhỏ'], '"Thoăn thoắt" gợi tả cử động nhanh nhẹn, liên tục.'],
    ['Từ nào dưới đây chỉ đặc điểm hương thơm của hoa nhài?', 'thơm ngát', ['cánh hoa', 'nở rộ', 'khóm nhài'], '"Thơm ngát" miêu tả mùi hương tỏa rộng, dễ chịu.'],
    ['Từ nào dưới đây chỉ đặc điểm không gian thư viện trong giờ đọc sách?', 'yên tĩnh', ['kệ sách', 'mượn sách', 'thủ thư'], '"Yên tĩnh" chỉ đặc điểm không gian vắng tiếng ồn ào.'],
    ['Trong câu "Những bắp ngô nếp dẻo thơm làm ấm lòng ngày đông", từ chỉ đặc điểm của bắp ngô là:', 'dẻo thơm', ['bắp ngô', 'làm', 'ngày đông'], '"Dẻo thơm" nêu đặc điểm chất lượng và mùi vị của ngô nếp.'],
    ['Từ nào dưới đây chỉ đặc điểm màu vàng rất đẹp của nắng thu?', 'vàng óng', ['tia nắng', 'chiếu rọi', 'sân phơi'], '"Vàng óng" miêu tả sắc vàng tươi sáng và bóng đẹp như tơ mật.'],
    ['Từ nào chỉ đặc điểm tính cách biết nghĩ cho người khác?', 'chu đáo', ['món quà', 'chuẩn bị', 'buổi tiệc'], '"Chu đáo" chỉ tính cách cẩn thận, quan tâm đầy đủ mọi mặt.'],
    ['Từ nào dưới đây chỉ đặc điểm con sông quê vào mùa nước lặng?', 'hiền hòa', ['bến sông', 'chèo đò', 'con thuyền'], '"Hiền hòa" miêu tả vẻ êm ả, dịu dàng của dòng sông.'],
    ['Từ nào dưới đây KHÔNG phải là từ chỉ đặc điểm?', 'cây thước gỗ', ['thẳng tắp', 'nhỏ xinh', 'cứng cáp'], '"Cây thước gỗ" là từ chỉ sự vật; ba từ còn lại đều chỉ đặc điểm.'],

    // 4. Dấu chấm, dấu chấm hỏi, dấu chấm than & viết hoa tên riêng (18 câu)
    ['Dấu câu nào thường dùng đặt ở cuối câu hỏi?', 'Dấu chấm hỏi (?)', ['Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu gạch ngang (-)'], 'Câu dùng để hỏi thông tin luôn kết thúc bằng dấu chấm hỏi (?).'],
    ['Dấu câu nào thường dùng cuối câu bộc lộ cảm xúc vui mừng, ngạc nhiên?', 'Dấu chấm than (!)', ['Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu hai chấm (:)'], 'Câu bộc lộ cảm xúc hoặc câu cầu khiến thường kết thúc bằng dấu chấm than (!).'],
    ['Cuối câu "Chao ôi, cảnh biển đảo quê mình đẹp biết bao" cần điền dấu nào?', 'Dấu chấm than (!)', ['Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu hai chấm (:)'], 'Câu có từ cảm thán "Chao ôi", "biết bao" bộc lộ cảm xúc nên đặt dấu chấm than (!).'],
    ['Cuối câu "Chiều nay cậu có ra sân tập đá cầu cùng nhóm tớ không" cần điền dấu nào?', 'Dấu chấm hỏi (?)', ['Dấu chấm (.)', 'Dấu chấm than (!)', 'Dấu phẩy (,)'], 'Câu có cặp từ nghi vấn "có ... không" dùng để hỏi bạn nên đặt dấu chấm hỏi (?).'],
    ['Cuối câu "Mỗi sáng thứ Hai, toàn trường em đều chào cờ dưới nắng sớm" cần điền dấu nào?', 'Dấu chấm (.)', ['Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu hai chấm (:)'], 'Đây là câu kể lại hoạt động thường xuyên của trường nên kết thúc bằng dấu chấm (.).'],
    ['Cuối câu đề nghị "Các bạn ơi, chúng mình cùng nhặt sạch lá rụng quanh bồn hoa nhé" nên đặt dấu nào?', 'Dấu chấm than (!)', ['Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu ngoặc đơn ()'], 'Câu kêu gọi, rủ bạn cùng làm việc tốt với từ "ơi", "nhé" kết thúc bằng dấu chấm than (!).'],
    ['Câu nào dưới đây dùng đúng dấu chấm hỏi?', 'Quyển truyện cổ tích này của bạn nào thế?', ['Quyển truyện cổ tích này hay lắm?', 'Tớ vừa đọc xong quyển truyện cổ tích?', 'Cậu hãy giữ gìn quyển truyện cẩn thận nhé?'], 'Chỉ câu "Quyển truyện cổ tích này của bạn nào thế?" là câu hỏi thực sự nên dùng dấu (?).'],
    ['Câu nào dưới đây dùng đúng dấu chấm than?', 'Ôi, cầu vồng sau cơn mưa rực rỡ quá!', ['Hôm qua lớp em học mấy tiết Toán!', 'Em để chiếc ô màu xanh ở đâu nhỉ!', 'Bố em là kĩ sư xây dựng cầu đường!'], 'Câu có từ "Ôi... quá" bộc lộ cảm xúc ngạc nhiên, thích thú nên dùng dấu chấm than (!).'],
    ['Cách viết tên riêng địa danh nào dưới đây đúng chính tả?', 'Đà Nẵng', ['Đà nẵng', 'đà Nẵng', 'đà nẵng'], 'Tên riêng địa lí Việt Nam phải viết hoa chữ cái đầu của tất cả các tiếng: Đà Nẵng.'],
    ['Cách viết tên riêng sông núi nào dưới đây đúng quy tắc?', 'sông Hương', ['Sông hương', 'sông hương', 'SÔNG HƯƠNG'], 'Danh từ chung "sông" viết thường, tên riêng "Hương" viết hoa chữ cái đầu: sông Hương.'],
    ['Cách viết tên riêng ngọn núi cao nhất Việt Nam nào dưới đây đúng?', 'đỉnh Phan Xi Păng', ['đỉnh phan xi păng', 'Đỉnh phan Xi păng', 'đỉnh Phan xi păng'], 'Tên riêng nhiều tiếng phải viết hoa chữ cái đầu mỗi tiếng: Phan Xi Păng.'],
    ['Trong câu "Hè vừa qua, gia đình em được đến thăm vịnh Hạ Long.", tên riêng địa danh là:', 'Hạ Long', ['gia đình', 'mùa hè', 'thăm vịnh'], '"Hạ Long" là tên riêng của danh lam thắng cảnh nên viết hoa cả hai tiếng.'],
    ['Cách viết họ tên anh hùng nhỏ tuổi nào dưới đây đúng quy tắc chính tả?', 'Kim Đồng', ['Kim đồng', 'kim Đồng', 'kim đồng'], 'Tên riêng nhân vật lịch sử "Kim Đồng" viết hoa chữ cái đầu mỗi tiếng.'],
    ['Khi viết hết một câu và đặt dấu chấm, chữ cái đầu tiên của câu tiếp theo phải viết thế nào?', 'Viết hoa chữ cái đầu câu tiếp theo', ['Viết thường toàn bộ chữ cái', 'Không cần cách khoảng sau dấu chấm', 'Đặt thêm dấu phẩy ngay sau dấu chấm'], 'Sau dấu chấm kết thúc câu, chữ cái đầu của câu mới luôn phải viết hoa.'],
    ['Cuối câu "Ai là người đã sáng tạo ra chiếc la bàn đầu tiên" cần đặt dấu câu gì?', 'Dấu chấm hỏi (?)', ['Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu chấm than (!)'], 'Câu bắt đầu bằng từ để hỏi "Ai..." nên kết thúc bằng dấu chấm hỏi (?).'],
    ['Cuối câu "Em hãy tắt điện khi ra khỏi phòng nhé" phù hợp nhất với dấu câu nào?', 'Dấu chấm than (!)', ['Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu hai chấm (:)'], 'Đây là câu nhắc nhở, đề nghị có từ "hãy... nhé" nên đặt dấu chấm than (!).'],
    ['Cách viết tên trường nào dưới đây đúng quy tắc viết hoa Lớp 2?', 'Trường Tiểu học Bình Minh', ['trường tiểu học bình minh', 'Trường tiểu học bình Minh', 'trường Tiểu Học bình minh'], 'Viết hoa chữ đầu tên cơ quan, cấp học và tên riêng "Bình Minh".'],
    ['Trong câu "Bác Hồ rất yêu thương các cháu thiếu nhi.", từ ngữ nào là tên gọi kính yêu viết hoa?', 'Bác Hồ', ['yêu thương', 'các cháu', 'thiếu nhi'], '"Bác Hồ" là tên gọi riêng thể hiện lòng kính trọng đối với Chủ tịch Hồ Chí Minh nên viết hoa.'],

    // 5. Mở rộng vốn từ Lớp 2: Gia đình, Trường học, Bạn bè, Nghề nghiệp, Thiên nhiên - Bốn mùa (16 câu)
    ['Trong thời khóa biểu của học sinh lớp 2, thông tin nào giúp em chuẩn bị đúng sách vở cho từng buổi học?', 'Tên các môn học theo từng tiết của mỗi thứ trong tuần', ['Danh sách thực đơn các món ăn ngày Tết', 'Bản đồ đường đi ra bến tàu ngoài đảo', 'Lời bài hát thiếu nhi của cả năm học'], 'Thời khóa biểu sắp xếp các môn học theo thứ và tiết để học sinh chuẩn bị bài đúng.'],
    ['Trên bìa nhãn vở ở đầu năm học, học sinh thường ghi những thông tin cơ bản nào?', 'Trường, lớp, môn học, họ và tên học sinh, năm học', ['Số đo chiều cao, cân nặng và nhóm máu', 'Tên tất cả các loài cây có trong sân trường', 'Giá tiền của từng chiếc bút chì trong hộp'], 'Nhãn vở ghi rõ trường, lớp, tập/môn học, họ tên học sinh và năm học để tránh nhầm lẫn.'],
    ['Khi tra mục lục của một cuốn sách thiếu nhi, em biết được điều gì nhanh nhất?', 'Tên từng bài đọc (hoặc chương) và số trang tương ứng', ['Họ tên tất cả bạn đọc đã mượn cuốn sách đó', 'Loại mực in được nhà in sử dụng', 'Cân nặng chính xác của cuốn sách'], 'Mục lục liệt kê tên bài/chương kèm số trang giúp tìm bài cần đọc nhanh chóng.'],
    ['Người làm nghề thiết kế nên bản vẽ những cây cầu, ngôi nhà vững chắc được gọi là ai?', 'kiến trúc sư (hoặc kĩ sư xây dựng)', ['đầu bếp trưởng', 'nhạc công', 'thủ thư'], 'Kiến trúc sư và kĩ sư xây dựng thiết kế, tính toán để dựng nên nhà cửa, cầu cống.'],
    ['Người quản lí sách báo và hướng dẫn học sinh mượn sách trong thư viện trường gọi là gì?', 'cô (thầy) thủ thư', ['bác tài xế', 'chú thợ lặn', 'cô y tá'], 'Thủ thư là người sắp xếp, bảo quản sách và hỗ trợ bạn đọc ở thư viện.'],
    ['Từ ngữ nào dưới đây nói về tình cảm gắn bó giữa các bạn cùng lớp?', 'đoàn kết', ['ngăn kéo', 'thước dây', 'bậc thềm'], '"Đoàn kết" chỉ sự gắn bó, yêu thương và giúp đỡ lẫn nhau giữa bạn bè.'],
    ['Mùa nào trong năm gắn với Tết Trung thu rước đèn ông sao và trông trăng phá cỗ?', 'mùa thu', ['mùa xuân', 'mùa hạ', 'mùa đông'], 'Tết Trung thu (rằm tháng Tám âm lịch) diễn ra vào giữa mùa thu mát mẻ.'],
    ['Mùa nào trong năm thường có tiếng ve sầu râm ran và kì nghỉ hè của học sinh?', 'mùa hạ (mùa hè)', ['mùa đông', 'mùa xuân', 'mùa thu'], 'Mùa hạ có nắng vàng, tiếng ve kêu râm ran trên vòm phượng và kì nghỉ hè.'],
    ['Từ nào dưới đây thuộc chủ điểm "Gia đình"?', 'sum họp', ['phấn trắng', 'cầu trượt', 'biển báo'], '"Sum họp" chỉ cảnh các thành viên trong gia đình quây quần đầm ấm bên nhau.'],
    ['Người lái con tàu vượt sóng ra khơi đánh bắt hải sản được gọi là gì?', 'ngư dân', ['tiều phu', 'thợ rèn', 'phi công'], 'Ngư dân là người làm nghề chài lưới, đánh bắt tôm cá trên sông biển.'],
    ['Khi mượn sách của thư viện nhà trường, thói quen nào dưới đây là đúng đắn nhất?', 'Giữ sách sạch đẹp, không viết vẽ bậy và trả đúng hạn', ['Gấp quăn các góc trang sách thay cho thẻ đánh dấu', 'Tô màu sáp đè lên các bức tranh minh họa trong sách', 'Giữ luôn ở nhà không trả để các bạn khác khỏi mượn'], 'Sách thư viện là tài sản chung nên cần giữ phẳng sạch và trả đúng thời hạn.'],
    ['Từ nào dưới đây chỉ đức tính biết giữ lời đã hẹn với bạn bè, thầy cô?', 'giữ lời hứa', ['nói leo', 'trễ hẹn', 'quên bài'], 'Đã hứa điều gì thì cố gắng thực hiện đúng gọi là biết giữ lời hứa.'],
    ['Cặp từ nào dưới đây gọi đúng mối quan hệ anh chị em ruột thịt trong gia đình?', 'chị gái – em trai', ['lớp trưởng – tổ viên', 'bác sĩ – bệnh nhân', 'thầy giáo – học trò'], '"Chị gái – em trai" là quan hệ ruột thịt cùng cha mẹ sinh ra trong gia đình.'],
    ['Cảnh vật nào dưới đây đặc trưng cho vùng biển đảo Việt Nam?', 'bãi cát trắng, rặng dừa và ngọn hải đăng', ['rừng thông trên sườn núi tuyết phủ', 'nhà sàn bên nương lúa bậc thang', 'cánh đồng hoa tam giác mạch trên cao nguyên đá'], 'Bãi cát trắng, hàng dừa xanh và ngọn hải đăng là cảnh đẹp tiêu biểu của biển đảo.'],
    ['Từ nào dưới đây chỉ người làm nghề tạo ra các bức tranh nghệ thuật bằng cọ và màu vẽ?', 'họa sĩ', ['dược sĩ', 'thợ điện', 'vận động viên'], 'Họa sĩ là người sáng tác tranh bằng đường nét và màu sắc.'],
    ['Trong chủ điểm "Quê hương", cụm từ "nơi chôn rau cắt rốn" dùng để chỉ nơi nào?', 'Nơi mình sinh ra và gắn bó từ thuở lọt lòng', ['Nơi mình đi tham quan du lịch một buổi', 'Khu siêu thị mới mở ở thành phố khác', 'Sân vận động nơi tổ chức giải bóng đá'], '"Nơi chôn rau cắt rốn" là cách gọi thân thương chỉ quê hương nơi ta chào đời.']
  ]

  for (const [q, ans, wr, exp] of easyBank) {
    if (col.count('easy') >= TARGET_NEW) break
    col.add('easy', q, ans, wr, exp)
  }

  // ============================================================================
  // MEDIUM — Thông hiểu: 3 mẫu câu Ai là gì? / Ai làm gì? / Ai thế nào?; từ cùng nghĩa &
  // trái nghĩa; dấu phẩy liệt kê; bộ phận Ở đâu? Khi nào?; chính tả Lớp 2 nâng cao
  // ============================================================================
  const mediumBank: readonly QA[] = [
    // 1. Ba kiểu câu: Ai là gì? / Ai làm gì? / Ai thế nào? (28 câu)
    ['Câu nào dưới đây được cấu tạo theo mẫu câu "Ai là gì?"?', 'Mẹ em là cô giáo dạy môn Âm nhạc.', ['Mẹ em đang tập đàn cho các bạn nhỏ.', 'Giọng hát của mẹ em rất trong trẻo.', 'Mẹ em đi dạy học từ lúc sáng sớm.'], 'Câu có từ "là" dùng để giới thiệu nghề nghiệp của mẹ thuộc mẫu "Ai là gì?".'],
    ['Câu nào dưới đây thuộc mẫu câu "Ai làm gì?"?', 'Các chú công nhân đang lắp nhịp cầu sắt qua sông.', ['Cây cầu sắt mới rất vững chãi và rộng rãi.', 'Bố của Tuấn là kĩ sư thiết kế cầu đường.', 'Mặt sông buổi sớm phẳng lặng và êm ả.'], 'Vị ngữ "đang lắp nhịp cầu sắt qua sông" kể hoạt động nên thuộc mẫu "Ai làm gì?".'],
    ['Câu nào dưới đây thuộc mẫu câu "Ai thế nào?" (hoặc "Cái gì thế nào?")?', 'Bầu trời mùa thu cao xanh và trong vắt.', ['Đàn chim nhạn đang sải cánh bay về phương Nam.', 'Mùa thu là mùa tựu trường của học sinh.', 'Chúng em nô nức rước đèn dưới ánh trăng thu.'], 'Vị ngữ "cao xanh và trong vắt" miêu tả đặc điểm bầu trời nên thuộc mẫu "Ai thế nào?".'],
    ['Câu "Chim công là nghệ sĩ múa của rừng xanh." dùng để làm gì?', 'Giới thiệu, nhận định về chim công theo mẫu "Ai là gì?"', ['Kể lại hành động kiếm ăn của chim công', 'Đặt câu hỏi về nơi sống của chim công', 'Nêu yêu cầu bảo vệ loài chim công'], 'Câu có cấu trúc "A là B" thuộc mẫu câu giới thiệu, nhận định "Ai là gì?".'],
    ['Trong câu "Chị Mai đang khéo léo gói bánh chưng bên bếp lửa.", bộ phận nào trả lời câu hỏi "Làm gì?"?', 'đang khéo léo gói bánh chưng bên bếp lửa', ['Chị Mai', 'bên bếp lửa', 'chiếc bánh chưng'], 'Toàn bộ cụm chỉ hoạt động "đang khéo léo gói bánh chưng bên bếp lửa" trả lời cho "Làm gì?".'],
    ['Trong câu "Đôi bàn tay của bác thợ gốm rất dẻo dai và khéo léo.", bộ phận trả lời câu hỏi "Thế nào?" là:', 'rất dẻo dai và khéo léo', ['Đôi bàn tay của bác thợ gốm', 'bác thợ gốm', 'Đôi bàn tay'], 'Cụm tính từ "rất dẻo dai và khéo léo" nêu đặc điểm của đôi bàn tay.'],
    ['Trong câu "Tre xanh là người bạn thân thiết của làng quê Việt Nam.", bộ phận trả lời câu hỏi "Là gì?" là:', 'là người bạn thân thiết của làng quê Việt Nam', ['Tre xanh', 'làng quê Việt Nam', 'người bạn'], 'Phần bắt đầu từ chữ "là..." trả lời cho câu hỏi "Là gì?".'],
    ['Chọn vế câu phù hợp để ghép với "Chú bộ đội hải quân..." thành câu theo mẫu "Ai thế nào?":', 'rất dũng cảm và kiên cường trước sóng gió.', ['đang tuần tra quanh bờ đảo tiền tiêu.', 'là người canh giữ bình yên cho vùng biển Tổ quốc.', 'viết thư thăm hỏi các bạn học sinh đất liền.'], 'Cụm "rất dũng cảm và kiên cường..." gồm các từ chỉ đặc điểm nên tạo thành câu "Ai thế nào?".'],
    ['Chọn vế câu phù hợp để ghép với "Đàn ong mật..." thành câu theo mẫu "Ai làm gì?":', 'bay đi hút nhụy hoa khắp khu vườn cam.', ['rất chăm chỉ và đoàn kết bên nhau.', 'là những chú thợ cần mẫn của mùa xuân.', 'vàng ươm dưới ánh nắng ban mai.'], 'Cụm "bay đi hút nhụy hoa..." nêu hoạt động nên tạo thành mẫu câu "Ai làm gì?".'],
    ['Chọn vế câu phù hợp để ghép với "Sách giáo khoa..." thành câu theo mẫu "Ai (Cái gì) là gì?":', 'là người bạn đồng hành giúp em mở mang tri thức.', ['được bọc bìa ni lông phẳng phiu và thơm mùi giấy mới.', 'nằm ngay ngắn trên giá gỗ cạnh cửa sổ.', 'rất đẹp mắt với nhiều tranh vẽ sinh động.'], 'Cụm bắt đầu bằng "là người bạn đồng hành..." tạo đúng mẫu câu "Cái gì là gì?".'],
    ['Câu "Hải đăng là ngọn đèn chỉ đường cho tàu thuyền ban đêm." thuộc kiểu câu nào?', 'Ai (Cái gì) là gì?', ['Ai làm gì?', 'Ai thế nào?', 'Câu hỏi'], 'Câu dùng từ "là" để giới thiệu vai trò của ngọn hải đăng.'],
    ['Câu "Những chú chim én chao mình dệt mùa xuân trên đồng lúa." thuộc kiểu câu nào?', 'Ai (Con gì) làm gì?', ['Ai là gì?', 'Ai thế nào?', 'Câu cảm'], 'Cụm "chao mình dệt mùa xuân..." diễn tả hoạt động bay lượn của chim én.'],
    ['Câu "Giọng đọc của bạn Phương rất truyền cảm và rõ ràng." thuộc kiểu câu nào?', 'Ai (Cái gì) thế nào?', ['Ai là gì?', 'Ai làm gì?', 'Câu khiến'], 'Cụm "rất truyền cảm và rõ ràng" miêu tả đặc điểm giọng đọc.'],
    ['Trong câu "Bác bảo vệ mở cổng trường đón học sinh từ sáng sớm.", bộ phận trả lời câu hỏi "Ai?" là:', 'Bác bảo vệ', ['mở cổng trường', 'học sinh', 'từ sáng sớm'], '"Bác bảo vệ" là chủ thể thực hiện hành động mở cổng trường.'],
    ['Trong câu "Những cánh buồm đỏ thắm căng phồng gió biển.", bộ phận trả lời câu hỏi "Cái gì?" là:', 'Những cánh buồm đỏ thắm', ['căng phồng gió biển', 'gió biển', 'đỏ thắm'], '"Những cánh buồm đỏ thắm" là sự vật được miêu tả trong câu.'],
    ['Câu nào dưới đây KHÔNG thuộc mẫu câu "Ai thế nào?"?', 'Bà ngoại đang phơi những nong đỗ xanh ngoài sân.', ['Nước suối đầu nguồn trong vắt và mát lạnh.', 'Con đường mới mở rộng thênh thang và sạch đẹp.', 'Chú mèo tam thể rất nhanh nhẹn và tinh mắt.'], '"Bà ngoại đang phơi..." kể hoạt động nên thuộc mẫu "Ai làm gì?", không phải "Ai thế nào?".'],
    ['Câu nào dưới đây KHÔNG thuộc mẫu câu "Ai làm gì?"?', 'Hoa hướng dương luôn rực rỡ sắc vàng tươi tắn.', ['Cô lao công quét sạch lá bàng rụng trên vỉa hè.', 'Hai anh em cùng lắp ghép mô hình chiếc cầu dây văng.', 'Đàn trâu thong thả gặm cỏ non bên triền đê.'], '"Hoa hướng dương luôn rực rỡ..." tả đặc điểm nên thuộc mẫu "Ai thế nào?".'],
    ['Câu nào dưới đây giới thiệu đúng về một loài vật theo mẫu "Con gì là gì?"?', 'Chim bồ câu trắng là biểu tượng của hòa bình.', ['Chim bồ câu trắng đang nhặt thóc trên sân gạch.', 'Bộ lông chim bồ câu trắng muốt và mịn màng.', 'Đàn chim bồ câu vỗ cánh bay vút lên mái ngói.'], 'Câu có từ "là" nêu nhận định về chim bồ câu theo mẫu "Con gì là gì?".'],
    ['Trong câu "Trẻ em là mầm non tương lai của đất nước.", hai bộ phận chính nối với nhau bằng từ nào?', 'là', ['của', 'mầm non', 'tương lai'], 'Trong mẫu câu "Ai là gì?", từ "là" đứng đầu bộ phận thứ hai để giới thiệu, nhận định.'],
    ['Muốn tả đặc điểm của chiếc cặp sách mới theo mẫu "Cái gì thế nào?", em chọn câu nào?', 'Chiếc cặp sách mới của em rất nhẹ, bền và có quai đeo êm ái.', ['Chiếc cặp sách mới là món quà sinh nhật bố tặng em.', 'Em xếp sách vở và hộp bút vào trong chiếc cặp mới.', 'Mẹ mua chiếc cặp sách mới cho em ở hiệu sách trung tâm.'], 'Câu miêu tả các đặc điểm "rất nhẹ, bền, quai đeo êm ái" đúng mẫu "Cái gì thế nào?".'],
    ['Muốn kể việc làm trực nhật của tổ em theo mẫu "Ai làm gì?", em chọn câu nào?', 'Tổ hai lau sạch bảng đen, kê thẳng dãy bàn và tưới chậu cây góc lớp.', ['Phòng học của tổ hai hôm nay thoáng mát và thơm mùi nắng.', ['Tổ hai là tổ đạt cờ thi đua xuất sắc nhất tuần qua.'][0], 'Bàn ghế trong lớp rất ngay ngắn và sạch bóng bụi phấn.'], 'Các động từ "lau, kê, tưới" kể chuỗi hoạt động trực nhật đúng mẫu "Ai làm gì?".'],
    ['Trong câu "Cơn gió mùa thu se lạnh và thoang thoảng hương cốm mới.", bộ phận nêu đặc điểm gồm:', 'se lạnh và thoang thoảng hương cốm mới', ['Cơn gió mùa thu', 'mùa thu', 'hương cốm mới'], 'Toàn bộ vị ngữ "se lạnh và thoang thoảng hương cốm mới" tả đặc điểm cơn gió thu.'],
    ['Câu "Hà Nội là thủ đô ngàn năm văn hiến của nước Việt Nam." thuộc kiểu câu nào?', 'Ai (Cái gì) là gì?', ['Ai làm gì?', 'Ai thế nào?', 'Câu hỏi'], 'Câu dùng "là" để giới thiệu vị thế của Thủ đô Hà Nội.'],
    ['Trong câu "Đàn kiến lửa hối hả khiêng mồi về tổ trước cơn giông.", từ ngữ chỉ hoạt động chính là:', 'khiêng mồi về tổ', ['đàn kiến lửa', 'cơn giông', 'trước cơn giông'], '"Khiêng mồi về tổ" là hoạt động chính mà đàn kiến thực hiện.'],
    ['Câu nào dưới đây thuộc mẫu "Ai thế nào?" dùng để khen ngợi nét chữ của bạn?', 'Nét chữ của bạn Châu tròn trịa, đều tăm tắp và rất sạch đẹp.', ['Bạn Châu đang nắn nót viết bài chính tả vào vở ô li.', 'Bạn Châu là học sinh đạt giải Nhất thi viết chữ đẹp.', 'Cô giáo trưng bày quyển vở sạch chữ đẹp của bạn Châu.'], 'Các tính từ "tròn trịa, đều tăm tắp, rất sạch đẹp" miêu tả nét chữ theo mẫu "Cái gì thế nào?".'],
    ['Trong câu "Chú hải ly dùng răng sắc đắp đập gỗ nhỏ ngang dòng suối.", bộ phận trả lời câu hỏi "Con gì?" là:', 'Chú hải ly', ['dùng răng sắc', 'đập gỗ nhỏ', 'ngang dòng suối'], '"Chú hải ly" là con vật thực hiện hoạt động đắp đập gỗ.'],
    ['Câu "Quả thanh long ruột đỏ rất mát và giàu dinh dưỡng." thuộc mẫu câu nào?', 'Cái gì thế nào?', ['Cái gì là gì?', 'Ai làm gì?', 'Câu cầu khiến'], 'Câu nêu đặc điểm "rất mát và giàu dinh dưỡng" của quả thanh long.'],
    ['Câu "Em và em gái cùng gấp sao giấy tặng mẹ nhân ngày Quốc tế Phụ nữ." thuộc mẫu câu nào?', 'Ai làm gì?', ['Ai là gì?', 'Ai thế nào?', 'Câu hỏi'], 'Câu kể hoạt động "cùng gấp sao giấy tặng mẹ" nên thuộc mẫu "Ai làm gì?".'],

    // 2. Từ cùng nghĩa & từ trái nghĩa Lớp 2 (24 câu)
    ['Từ nào dưới đây có nghĩa giống với từ "vui vẻ"?', 'phấn khởi', ['buồn bã', 'lo lắng', 'giận dỗi'], '"Phấn khởi" và "vui vẻ" đều chỉ tâm trạng tươi vui, hào hứng.'],
    ['Từ nào dưới đây trái nghĩa với từ "dũng cảm"?', 'nhút nhát', ['gan dạ', 'kiên cường', 'mạnh dạn'], '"Nhút nhát" (sợ sệt, thiếu tự tin) trái nghĩa với "dũng cảm".'],
    ['Cặp từ nào dưới đây gồm hai từ trái nghĩa nhau?', 'gọn gàng – bừa bộn', ['ngăn nắp – gọn gàng', 'chăm chỉ – cần cù', 'xinh xắn – đáng yêu'], '"Gọn gàng" (sắp xếp trật tự) đối lập nghĩa hoàn toàn với "bừa bộn".'],
    ['Cặp từ nào dưới đây gồm hai từ có nghĩa giống nhau?', 'hiền hậu – nhân từ', ['nhanh nhẹn – chậm chạp', 'sáng sủa – tối tăm', 'khô ráo – ẩm ướt'], '"Hiền hậu" và "nhân từ" đều chỉ tấm lòng hiền lành, giàu tình thương người.'],
    ['Từ nào dưới đây trái nghĩa với từ "chật hẹp"?', 'rộng rãi', ['nhỏ bé', 'ngắn ngủi', 'thấp bé'], '"Rộng rãi" mang nghĩa trái ngược với không gian "chật hẹp".'],
    ['Từ nào dưới đây có nghĩa giống với từ "giúp đỡ"?', 'tương trợ', ['bỏ mặc', 'tranh giành', 'trêu chọc'], '"Tương trợ" có nghĩa là hỗ trợ, giúp đỡ lẫn nhau.'],
    ['Tìm từ trái nghĩa với từ "khô héo" khi nói về cây cối:', 'tươi tốt', ['úa vàng', 'cằn cỗi', 'rụng lá'], 'Cây cối "tươi tốt" đầy sức sống trái ngược với "khô héo".'],
    ['Từ nào dưới đây có nghĩa gần giống nhất với từ "thông minh"?', 'sáng dạ', ['thật thà', 'hiền lành', 'cẩn thận'], '"Sáng dạ" (nhanh hiểu, tiếp thu giỏi) cùng nghĩa với "thông minh".'],
    ['Từ nào dưới đây trái nghĩa với từ "ồn ào"?', 'yên tĩnh', ['náo nhiệt', 'rộn rã', 'sôi động'], '"Yên tĩnh" (vắng tiếng động lớn) trái nghĩa với "ồn ào".'],
    ['Từ nào dưới đây có nghĩa giống với từ "cần cù"?', 'chịu khó', ['lười nhác', 'vội vàng', 'chậm trễ'], '"Chịu khó" cùng nghĩa với "cần cù", "chăm chỉ", "siêng năng".'],
    ['Tìm cặp từ trái nghĩa xuất hiện trong câu tục ngữ "Áo rách khéo vá hơn lành vụng may":', 'rách – lành (và khéo – vụng)', ['áo – vá', 'khéo – lành', 'rách – vụng'], 'Câu tục ngữ đặt hai cặp từ trái nghĩa đối xứng nhau: "rách – lành" và "khéo – vụng".'],
    ['Từ nào dưới đây trái nghĩa với từ "tiết kiệm"?', 'lãng phí', ['dành dụm', 'chắt chiu', 'cẩn thận'], '"Lãng phí" (dùng phung phí không cần thiết) trái nghĩa với "tiết kiệm".'],
    ['Từ nào dưới đây có nghĩa giống với từ "non sông"?', 'đất nước', ['bầu trời', 'thôn xóm', 'đồng ruộng'], '"Non sông" và "đất nước" đều dùng để chỉ Tổ quốc thân yêu.'],
    ['Từ nào dưới đây trái nghĩa với từ "đoàn kết"?', 'chia rẽ', ['gắn bó', 'đùm bọc', 'hòa thuận'], '"Chia rẽ" đối lập nghĩa với sự gắn bó "đoàn kết".'],
    ['Từ nào dưới đây có nghĩa giống với từ "bé nhỏ"?', 'nhỏ nhắn', ['to lớn', 'khổng lồ', 'đồ sộ'], '"Nhỏ nhắn" có nghĩa gần gũi với "bé nhỏ".'],
    ['Từ nào dưới đây trái nghĩa với từ "khổng lồ"?', 'tí hon', ['vĩ đại', 'cao lớn', 'rộng mênh mông'], '"Tí hon" (rất nhỏ bé) là từ trái nghĩa trực tiếp với "khổng lồ".'],
    ['Từ nào dưới đây trái nghĩa với từ "lễ phép"?', 'vô lễ', ['ngoan ngoãn', 'kính trọng', 'khiêm tốn'], '"Vô lễ" là thái độ thiếu kính trọng người trên, trái nghĩa với "lễ phép".'],
    ['Từ nào dưới đây có nghĩa giống với từ "bảo vệ"?', 'giữ gìn', ['phá hỏng', 'vứt bỏ', 'lãng quên'], '"Giữ gìn" và "bảo vệ" đều chỉ việc chăm nom để sự vật không bị hư hại.'],
    ['Trong câu "Đường lên đỉnh đồi lúc lên cao lúc xuống thấp", cặp từ trái nghĩa là:', 'lên cao – xuống thấp', ['đường lên – đỉnh đồi', 'đỉnh đồi – xuống thấp', 'lúc lên – đỉnh đồi'], '"Lên – xuống" và "cao – thấp" là cặp từ chỉ hướng và độ cao trái ngược nhau.'],
    ['Từ nào dưới đây trái nghĩa với từ "cẩn thận"?', 'cẩu thả', ['tỉ mỉ', 'chu đáo', 'kĩ lưỡng'], '"Cẩu thả" (làm qua loa, thiếu chú ý) trái nghĩa với "cẩn thận".'],
    ['Từ nào dưới đây có nghĩa giống với từ "gan dạ"?', 'dũng cảm', ['rụt rè', 'lo sợ', 'e ngại'], '"Gan dạ" và "dũng cảm" đều ca ngợi tinh thần không sợ nguy khó.'],
    ['Từ nào dưới đây trái nghĩa với từ "sạch sẽ"?', 'bẩn thỉu (dơ bẩn)', ['thơm tho', 'tinh tươm', 'sáng bóng'], '"Bẩn thỉu" trái nghĩa hoàn toàn với "sạch sẽ".'],
    ['Từ nào dưới đây trái nghĩa với từ "nhanh nhẹn"?', 'chậm chạp', ['tháo vát', 'hoạt bát', 'khẩn trương'], '"Chậm chạp" đối lập với tác phong "nhanh nhẹn".'],
    ['Cặp từ nào dưới đây gồm hai từ cùng nghĩa chỉ vẻ đẹp tươi sáng?', 'rực rỡ – tươi thắm', ['u ám – rực rỡ', 'mờ mịt – sáng trưng', 'héo úa – tươi non'], '"Rực rỡ" và "tươi thắm" đều miêu tả sắc màu đẹp đẽ, nổi bật.'],

    // 3. Dấu phẩy ngăn cách các bộ phận cùng chức vụ (18 câu)
    [
      'Câu nào dưới đây đặt dấu phẩy đúng vị trí?',
      'Vườn nhà bà trồng cam, bưởi, ổi và thanh long.',
      [
        'Vườn nhà, bà trồng cam bưởi ổi và thanh long.',
        'Vườn nhà bà, trồng cam bưởi, ổi và thanh long.',
        'Vườn nhà bà trồng, cam bưởi ổi, và thanh long.'
      ],
      'Dấu phẩy đặt giữa các từ chỉ cây ăn quả được liệt kê: "cam, bưởi, ổi".'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng để ngăn cách các từ chỉ hoạt động?',
      'Giờ ra chơi, chúng em nhảy dây, đá cầu, đọc truyện dưới tán bàng.',
      [
        'Giờ ra chơi chúng em, nhảy dây đá cầu, đọc truyện dưới tán bàng.',
        'Giờ ra chơi chúng em nhảy, dây đá, cầu đọc truyện dưới tán bàng.',
        'Giờ ra chơi chúng em nhảy dây đá cầu đọc, truyện dưới, tán bàng.'
      ],
      'Dấu phẩy tách cụm thời gian đầu câu và ngăn cách ba hoạt động: "nhảy dây, đá cầu, đọc truyện".'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng để ngăn cách các từ chỉ đặc điểm?',
      'Bạn Lan là người hiền lành, chăm chỉ, hay giúp đỡ bạn bè.',
      [
        'Bạn Lan, là người hiền lành chăm chỉ, hay giúp đỡ bạn bè.',
        'Bạn Lan là, người hiền lành, chăm chỉ hay giúp đỡ bạn bè.',
        'Bạn Lan là người hiền, lành chăm, chỉ hay giúp đỡ bạn bè.'
      ],
      'Dấu phẩy ngăn cách ba cụm từ chỉ phẩm chất tốt đẹp của Lan: "hiền lành, chăm chỉ, hay giúp đỡ bạn bè".'
    ],
    [
      'Trong câu "Chim chích bông, chim sẻ, chim sâu đều là bạn tốt của nhà nông.", dấu phẩy dùng để làm gì?',
      'Ngăn cách các từ chỉ loài chim cùng làm bộ phận đứng đầu câu',
      [
        'Đánh dấu kết thúc một câu hỏi',
        'Thay thế cho dấu chấm ở cuối câu văn',
        'Báo hiệu lời nói trực tiếp của bác nông dân'
      ],
      'Hai dấu phẩy ngăn cách ba danh từ chỉ loài chim được liệt kê nối tiếp nhau.'
    ],
    [
      'Cần đặt dấu phẩy vào chỗ nào trong câu: "Mùa xuân hoa đào hoa mơ hoa mận đua nhau khoe sắc."?',
      'Mùa xuân, hoa đào, hoa mơ, hoa mận đua nhau khoe sắc.',
      [
        'Mùa xuân hoa, đào hoa, mơ hoa, mận đua nhau khoe sắc.',
        'Mùa, xuân hoa đào hoa mơ hoa mận, đua nhau khoe sắc.',
        'Mùa xuân hoa đào hoa mơ, hoa mận đua, nhau khoe sắc.'
      ],
      'Đặt dấu phẩy sau "Mùa xuân" (thời gian) và giữa các loài hoa liệt kê "hoa đào, hoa mơ, hoa mận".'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng?',
      'Trên bàn học có đèn bàn, lọ bút, chồng vở và quyển từ điển.',
      [
        'Trên bàn, học có đèn bàn lọ bút chồng vở và quyển từ điển.',
        'Trên bàn học có, đèn bàn lọ, bút chồng vở và quyển từ điển.',
        'Trên bàn học có đèn, bàn lọ, bút chồng, vở và quyển từ điển.'
      ],
      'Dấu phẩy ngăn cách các đồ vật liệt kê: "đèn bàn, lọ bút, chồng vở".'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng khi kể việc làm buổi sáng của bé?',
      'Sáng sớm, em thức dậy gấp chăn, đánh răng, rửa mặt rồi ăn sáng.',
      [
        'Sáng sớm em thức, dậy gấp chăn đánh, răng rửa mặt rồi ăn sáng.',
        'Sáng, sớm em thức dậy gấp, chăn đánh răng rửa mặt rồi ăn sáng.',
        'Sáng sớm em thức dậy, gấp chăn đánh răng rửa, mặt rồi ăn sáng.'
      ],
      'Dấu phẩy tách trạng ngữ "Sáng sớm" và ngăn cách chuỗi hoạt động "gấp chăn, đánh răng, rửa mặt".'
    ],
    [
      'Cần thêm mấy dấu phẩy để ngăn cách các môn học trong câu: "Thứ Tư lớp em học Toán Tiếng Việt Âm nhạc và Thủ công." (tính cả sau trạng ngữ)?',
      '3 dấu phẩy: "Thứ Tư, lớp em học Toán, Tiếng Việt, Âm nhạc và Thủ công."',
      [
        '1 dấu phẩy duy nhất ở cuối câu',
        '5 dấu phẩy tách rời từng chữ một',
        'Không cần đặt bất kì dấu phẩy nào'
      ],
      'Cần 1 dấu phẩy sau "Thứ Tư" và 2 dấu phẩy giữa "Toán, Tiếng Việt, Âm nhạc" (trước "và" không cần dấu phẩy).'
    ],
    [
      'Câu nào dưới đây dùng dấu phẩy CHƯA ĐÚNG?',
      'Con suối, nhỏ chảy róc, rách qua rừng thông.',
      [
        'Con suối nhỏ trong vắt, mát lành và chảy êm đềm.',
        'Dọc bờ suối, hoa mua, hoa sim nở tím cả sườn đồi.',
        'Thỏ con, sóc nâu, hươu sao cùng ra bờ suối uống nước.'
      ],
      'Câu "Con suối, nhỏ chảy róc, rách..." đặt dấu phẩy cắt ngang cụm từ và tách đôi từ láy "róc rách" là sai.'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng để tả chiếc cầu vồng?',
      'Cầu vồng rực rỡ sắc đỏ, cam, vàng, lục, lam, chàm, tím.',
      [
        'Cầu vồng, rực rỡ sắc, đỏ cam vàng lục lam chàm tím.',
        'Cầu, vồng rực rỡ, sắc đỏ cam vàng lục lam chàm tím.',
        'Cầu vồng rực, rỡ sắc đỏ cam vàng, lục lam chàm tím.'
      ],
      'Dấu phẩy dùng chính xác để ngăn cách 7 màu sắc của cầu vồng được liệt kê liên tiếp.'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng?',
      'Ông bà, bố mẹ và chị gái đều khen bức tranh đảo xanh của em.',
      [
        'Ông, bà bố, mẹ và chị gái đều khen bức tranh đảo xanh của em.',
        'Ông bà bố mẹ và chị gái đều, khen bức tranh, đảo xanh của em.',
        'Ông bà bố mẹ, và chị gái đều khen, bức tranh đảo xanh của em.'
      ],
      'Dấu phẩy ngăn cách các từ chỉ người thân trong bộ phận chủ ngữ: "Ông bà, bố mẹ và chị gái".'
    ],
    [
      'Trong câu "Hộp dụng cụ sửa cầu có búa, kìm, cưa tay và cuộn dây thừng.", nếu bỏ từ "và" đi thì giữa "cưa tay" với "cuộn dây thừng" dùng dấu gì?',
      'Dấu phẩy (,)',
      ['Dấu chấm hỏi (?)', 'Dấu chấm (.)', 'Dấu hai chấm (:)'],
      'Khi không dùng từ nối "và", hai sự vật liệt kê cạnh nhau được ngăn cách bằng dấu phẩy (,).'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng khi miêu tả biển quê hương?',
      'Biển quê em rộng mênh mông, xanh biếc, dạt dào sóng vỗ.',
      [
        'Biển, quê em rộng mênh, mông xanh biếc dạt dào sóng vỗ.',
        'Biển quê, em rộng mênh mông xanh, biếc dạt dào sóng vỗ.',
        'Biển quê em, rộng mênh mông xanh biếc dạt, dào sóng vỗ.'
      ],
      'Dấu phẩy ngăn cách ba cụm từ miêu tả vẻ đẹp của biển: "rộng mênh mông, xanh biếc, dạt dào sóng vỗ".'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng?',
      'Ngoài đảo xa, các chú hải quân trồng rau cải, mồng tơi, bí xanh.',
      [
        'Ngoài đảo, xa các chú hải, quân trồng rau cải mồng tơi bí xanh.',
        'Ngoài đảo xa các chú, hải quân trồng, rau cải mồng tơi bí xanh.',
        'Ngoài, đảo xa các chú hải quân trồng rau, cải mồng tơi bí xanh.'
      ],
      'Dấu phẩy tách cụm chỉ nơi chốn "Ngoài đảo xa" và ngăn cách các loại rau "rau cải, mồng tơi, bí xanh".'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng để tả chú gà trống?',
      'Chú gà trống có mào đỏ tươi, bộ lông óng mượt, tiếng gáy vang dội.',
      [
        'Chú gà, trống có mào đỏ, tươi bộ lông óng mượt tiếng gáy vang dội.',
        'Chú, gà trống có mào đỏ tươi bộ, lông óng mượt tiếng gáy vang dội.',
        'Chú gà trống, có mào đỏ tươi bộ lông, óng mượt tiếng gáy vang dội.'
      ],
      'Dấu phẩy ngăn cách 3 đặc điểm nổi bật của chú gà trống: mào, bộ lông và tiếng gáy.'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng?',
      'Em lau bàn học, xếp lại giá sách, tưới chậu xương rồng nhỏ.',
      [
        'Em, lau bàn học xếp, lại giá sách tưới chậu xương rồng nhỏ.',
        'Em lau, bàn học xếp lại, giá sách tưới chậu xương rồng nhỏ.',
        'Em lau bàn, học xếp lại giá, sách tưới chậu xương rồng nhỏ.'
      ],
      'Dấu phẩy ngăn cách 3 cụm động từ chỉ việc dọn góc học tập của em.'
    ],
    [
      'Câu nào dưới đây đặt dấu phẩy đúng khi kể về rổ trái cây mẹ mua?',
      'Trong làn mây có chôm chôm, măng cụt, vú sữa và xoài cát.',
      [
        'Trong làn, mây có chôm, chôm măng cụt vú sữa và xoài cát.',
        'Trong làn mây, có chôm chôm măng, cụt vú sữa và xoài cát.',
        'Trong, làn mây có chôm chôm măng cụt vú, sữa và xoài cát.'
      ],
      'Dấu phẩy ngăn cách các danh từ chỉ trái cây: "chôm chôm, măng cụt, vú sữa".'
    ],
    [
      'Khi đọc thành tiếng một câu văn có dấu phẩy ở giữa câu, em cần đọc như thế nào?',
      'Ngắt hơi nhẹ một chút ở chỗ có dấu phẩy rồi đọc tiếp',
      [
        'Dừng hẳn lại thật lâu như đã hết bài đọc',
        'Lên giọng cao như đang đặt câu hỏi ở mọi dấu phẩy',
        'Bỏ qua dấu phẩy và đọc liền một mạch thật nhanh'
      ],
      'Dấu phẩy báo hiệu chỗ ngắt hơi ngắn để người nghe hiểu rõ từng ý trong câu.'
    ],

    // 4. Bộ phận câu trả lời "Ở đâu?", "Khi nào?" & chính tả Lớp 2 nâng cao (26 câu)
    ['Trong câu "Đàn cò trắng sải cánh bay trên cánh đồng lúa chín.", bộ phận trả lời câu hỏi "Ở đâu?" là:', 'trên cánh đồng lúa chín', ['Đàn cò trắng', 'sải cánh bay', 'cò trắng'], '"Trên cánh đồng lúa chín" chỉ địa điểm nên trả lời cho câu hỏi "Ở đâu?".'],
    ['Trong câu "Mùa hè năm ngoái, em được bố mẹ đưa ra thăm đảo Cô Tô.", bộ phận trả lời câu hỏi "Khi nào?" là:', 'Mùa hè năm ngoái', ['em', 'được bố mẹ đưa ra', 'thăm đảo Cô Tô'], '"Mùa hè năm ngoái" xác định thời điểm diễn ra sự việc nên trả lời câu hỏi "Khi nào?".'],
    ['Trong câu "Dưới đáy vịnh xanh trong, những rặng san hô khoe sắc rực rỡ.", bộ phận "Dưới đáy vịnh xanh trong" trả lời câu hỏi nào?', 'Ở đâu?', ['Khi nào?', 'Là gì?', 'Ai?'], '"Dưới đáy vịnh xanh trong" chỉ vị trí, nơi chốn nên trả lời câu hỏi "Ở đâu?".'],
    ['Trong câu "Đêm rằm tháng Tám, trăng tròn vành vạnh tỏa sáng khắp sân.", bộ phận "Đêm rằm tháng Tám" trả lời câu hỏi nào?', 'Khi nào?', ['Ở đâu?', 'Làm gì?', 'Con gì?'], '"Đêm rằm tháng Tám" chỉ thời gian nên trả lời câu hỏi "Khi nào?".'],
    ['Chọn cụm từ phù hợp trả lời câu hỏi "Ở đâu?" để hoàn thành câu: "Các bạn học sinh đang đọc truyện tranh ..."', 'trong phòng thư viện nhà trường.', ['vào sáng Chủ nhật tuần trước.', ['rất chăm chú và giữ trật tự.'][0], 'với giọng đọc thật êm ái.'], '"Trong phòng thư viện nhà trường" chỉ nơi chốn nên trả lời đúng câu hỏi "Ở đâu?".'],
    ['Chọn cụm từ phù hợp trả lời câu hỏi "Khi nào?" để hoàn thành câu: "Hoa đào bắt đầu bung nở ..."', 'khi mùa xuân ấm áp trở về.', ['ở khắp các sườn đồi vùng cao.', 'với những cánh hoa hồng phấn mỏng manh.', 'bên hiên ngôi nhà ngói đỏ.'], '"Khi mùa xuân ấm áp trở về" chỉ thời điểm nên trả lời câu hỏi "Khi nào?".'],
    ['Trong câu "Chim sơn ca cất tiếng hót trong trẻo lúc bình minh vừa ló rạng.", bộ phận chỉ thời gian là:', 'lúc bình minh vừa ló rạng', ['Chim sơn ca', 'cất tiếng hót', 'tiếng hót trong trẻo'], '"Lúc bình minh vừa ló rạng" cho biết thời điểm chim sơn ca cất tiếng hót.'],
    ['Trong câu "Hai bên bờ suối, hoa sim tím nở rộ dưới nắng mai.", bộ phận trả lời câu hỏi "Ở đâu?" là:', 'Hai bên bờ suối', ['hoa sim tím', 'nở rộ', 'hoa sim'], '"Hai bên bờ suối" chỉ vị trí, nơi hoa sim nở.'],
    ['Trong câu "Sau cơn mưa rào chiều hạ, không khí trở nên mát dịu.", bộ phận trả lời câu hỏi "Khi nào?" là:', 'Sau cơn mưa rào chiều hạ', ['không khí', 'trở nên mát dịu', 'mát dịu'], '"Sau cơn mưa rào chiều hạ" xác định mốc thời gian không khí dịu mát lại.'],
    ['Trong câu "Những chiếc thuyền đánh cá neo đậu ngay ngắn trong vũng vịnh kín gió.", bộ phận trả lời "Ở đâu?" là:', 'trong vũng vịnh kín gió', ['Những chiếc thuyền đánh cá', 'neo đậu ngay ngắn', 'ngay ngắn'], '"Trong vũng vịnh kín gió" chỉ địa điểm tàu thuyền neo đậu.'],
    ['Từ nào dưới đây viết đúng chính tả cặp âm đầu "s/x"?', 'xôn xao', ['sôn sao', 'xôn sao', 'sôn xao'], 'Từ láy gợi tả âm thanh nhiều tiếng vọng lại viết bằng âm "x" cả hai tiếng: xôn xao.'],
    ['Từ nào dưới đây viết đúng chính tả cặp âm đầu "s/x" chỉ niềm vui háo hức?', 'say sưa', ['xay xưa', 'say xưa', 'xay sưa'], '"Say sưa" (chăm chú, mải mê) viết bằng âm đầu "s" ở cả hai tiếng.'],
    ['Từ nào dưới đây viết đúng chính tả cặp âm đầu "tr/ch"?', 'trong trẻo', ['chong trẻo', 'trong chẻo', 'chong chẻo'], 'Từ láy miêu tả nước hoặc giọng hát tinh khiết viết bằng "tr": trong trẻo.'],
    ['Từ nào dưới đây viết đúng chính tả cặp âm đầu "tr/ch" chỉ tính cách chín chắn, chắc chắn?', 'chững chạc', ['trững trạc', 'chững trạc', 'trững chạc'], '"Chững chạc" là từ láy viết bằng âm đầu "ch" ở cả hai tiếng.'],
    ['Từ nào dưới đây viết đúng chính tả phân biệt "r/d/gi"?', 'dành dụm', ['giành giụm', 'rành rụm', 'giành dụm'], 'Tiết kiệm tích góp dần gọi là "dành dụm" (âm đầu "d"; khác với "giành lấy" viết "gi").'],
    ['Điền cặp từ đúng vào câu: "Đội bóng lớp 2A thi đấu đầy nỗ lực và đã ... được giải Nhất ... tặng thầy chủ nhiệm."', 'giành – dành', ['dành – giành', 'rành – dành', 'giành – rành'], '"Giành" (giành giải, đạt được qua nỗ lực) viết "gi"; "dành" (dành tặng, để phần) viết "d".'],
    ['Từ nào dưới đây viết đúng chính tả phân biệt "r/d/gi" chỉ sự rung động nhẹ của cành lá?', 'rung rinh', ['dung dinh', 'giung ginh', 'rung dinh'], 'Từ láy gợi tả lá hoa lay động nhẹ trong gió viết bằng "r": rung rinh.'],
    ['Từ nào dưới đây viết đúng chính tả phân biệt "l/n"?', 'long lanh', ['nong nanh', 'long nanh', 'nong lanh'], '"Long lanh" là từ láy âm đầu "l" tả ánh nước, giọt sương hay đôi mắt sáng.'],
    ['Từ nào dưới đây viết đúng chính tả phân biệt "l/n" chỉ cảnh đông vui chuẩn bị lễ hội?', 'náo nức', ['láo lức', 'náo lức', 'láo nức'], '"Náo nức" (hăm hở, phấn chấn) viết bằng âm đầu "n" ở cả hai tiếng.'],
    ['Từ nào dưới đây viết đúng chính tả dấu hỏi / dấu ngã khi tả cây cầu chắc chắn?', 'vững chãi', ['vửng chải', 'vững chải', 'vửng chãi'], 'Cả hai tiếng "vững" và "chãi" (chắc chắn, kiên cố) đều mang dấu ngã.'],
    ['Từ nào dưới đây viết đúng chính tả dấu hỏi / dấu ngã chỉ vẻ đẹp gọn gàng, sạch sẽ?', 'sạch sẽ', ['sạch sẻ', 'xạch sẽ', 'xạch sẻ'], 'Tiếng "sẽ" trong "sạch sẽ" mang dấu ngã và âm đầu "s".'],
    ['Từ nào dưới đây viết đúng chính tả vần "iêc/iêt"?', 'xanh biếc', ['xanh biết', 'sanh biếc', 'xanh biếch'], 'Sắc xanh thẫm tươi đẹp viết với vần "iêc": xanh biếc (khác với "hiểu biết" viết "iêt").'],
    ['Từ nào dưới đây viết đúng chính tả vần "uôc/uôt"?', 'trắng muốt', ['trắng muốc', 'chắng muốt', 'trắng mướt'], '"Trắng muốt" (trắng tinh và mịn) viết với vần "uôt" kết thúc bằng "t".'],
    ['Từ nào dưới đây viết đúng chính tả vần "ươc/ươt"?', 'thướt tha', ['thước tha', 'thượt tha', 'thước thà'], 'Dáng vẻ mềm mại uyển chuyển viết với vần "ươt": thướt tha (khác với "cây thước" viết "ươc").'],
    ['Từ nào dưới đây viết đúng quy tắc "ng/ngh" trong cả hai tiếng?', 'nghiêm nghị', ['ngiêm nghị', 'nghiêm ngị', 'ngiêm ngị'], 'Cả "nghiêm" (trước "iê") và "nghị" (trước "i") đều bắt buộc viết bằng "ngh".'],
    ['Từ nào dưới đây viết đúng quy tắc "g/gh" chỉ mặt bàn lồi lõm không phẳng?', 'gồ ghề', ['ghồ ghề', 'gồ gề', 'ghồ gề'], 'Trước "ô" viết "g" (gồ), trước "ê" viết "gh" (ghề): gồ ghề.']
  ]

  for (const [q, ans, wr, exp] of mediumBank) {
    if (col.count('medium') >= TARGET_NEW) break
    col.add('medium', q, ans, wr, exp)
  }

  // ============================================================================
  // HARD — Vận dụng: hội thoại lịch sự theo tình huống; đặt câu hỏi cho bộ phận câu;
  // cảm thụ thơ 4-5 chữ & đoạn văn miêu tả Lớp 2; giải nghĩa từ trong ngữ cảnh & sắp xếp đoạn 3 câu
  // ============================================================================
  const hardBank: readonly QA[] = [
    // 1. Hội thoại lịch sự & chọn câu đúng mục đích giao tiếp Lớp 2 (26 câu)
    [
      'Bạn Nam đạt giải Nhất cuộc thi vẽ tranh "Biển đảo quê hương". Em nên nói lời chúc mừng nào phù hợp nhất?',
      '"Tớ chúc mừng Nam nhé! Bức tranh của cậu phối màu đẹp lắm!"',
      [
        '"Tranh của cậu cũng bình thường thôi, may mà được giải!"',
        '"Sao cậu không nhường giải Nhất đó cho tớ?"',
        '"Cậu vẽ lâu thế chắc làm bài Toán chậm lắm nhỉ?"'
      ],
      'Lời chúc mừng chân thành kèm lời khen cụ thể thể hiện sự chia vui đẹp đẽ với bạn.'
    ],
    [
      'Khi cô giáo khen: "Hôm nay chữ viết của em tiến bộ rất nhiều!", em đáp lại thế nào cho lễ phép và khiêm tốn?',
      '"Em cảm ơn cô ạ! Em sẽ cố gắng rèn chữ đều đẹp hơn nữa ạ!"',
      [
        '"Chữ em vốn đẹp nhất lớp từ lâu rồi cô ạ!"',
        '"Thế từ mai em không cần luyện viết nữa cô nhỉ?"',
        'Im lặng cất vở vào ngăn bàn không nói câu nào'
      ],
      'Đáp lời khen của thầy cô cần lời cảm ơn lễ phép và tinh thần cầu tiến.'
    ],
    [
      'Em muốn nhờ anh trai giảng giúp một bài toán đố khó nhưng thấy anh đang tập trung đọc tài liệu. Em nói thế nào hợp lí nhất?',
      '"Anh ơi, lát nữa khi nào anh đọc xong, anh giảng giúp em bài toán này với nhé!"',
      [
        '"Anh gấp ngay quyển sách lại rồi giải hộ em bài này đi!"',
        'Giật quyển sách trên tay anh ra để đặt vở Toán của mình vào',
        '"Anh không giảng ngay bây giờ là em mách mẹ đấy!"'
      ],
      'Biết chờ anh xong việc và nhờ bằng lời lẽ nhẹ nhàng thể hiện sự tinh tế, lịch sự.'
    ],
    [
      'Bạn Chi xin lỗi em: "Tớ xin lỗi vì lỡ làm rách bìa bọc quyển truyện của cậu, tối về tớ bọc lại bìa mới cho cậu nhé!". Em nên đáp thế nào?',
      '"Không sao đâu Chi ơi, cậu lỡ tay mà, cảm ơn cậu đã chu đáo nhé!"',
      [
        '"Cậu hậu đậu thế, từ nay tớ chẳng cho cậu mượn gì nữa!"',
        '"Bắt đền cậu phải mua trả tớ ba quyển truyện mới đấy!"',
        'Quay lưng bỏ đi không thèm nhìn mặt bạn'
      ],
      'Đáp lời xin lỗi với thái độ bao dung, nhẹ nhàng giúp giữ gìn tình bạn gắn bó.'
    ],
    [
      'Khi bác hàng xóm sang nhà tìm bố nhưng bố vừa đi vắng, em nên thưa với bác thế nào?',
      '"Cháu chào bác ạ! Bố cháu vừa đi ra bưu điện một lát, mời bác vào nhà ngồi chờ hoặc bác có nhắn gì để cháu thưa lại ạ?"',
      [
        '"Bố cháu không có nhà đâu, bác đi về đi!"',
        'Đứng trong cửa lắc đầu rồi đóng sập cửa lại',
        '"Cháu không biết bố đi đâu cả, bác tự gọi điện mà hỏi!"'
      ],
      'Lời chào lễ phép, thông báo rõ ràng và mời khách chu đáo thể hiện sự ngoan ngoãn, hiếu khách.'
    ],
    [
      'Trong buổi thảo luận nhóm lắp mô hình cầu gỗ, ý kiến của em khác với ý kiến bạn nhóm trưởng. Em nên góp ý thế nào?',
      '"Theo tớ, mình thử đặt thêm một trụ đỡ ở giữa xem cầu có vững hơn không nhé!"',
      [
        '"Cách làm của cậu sai bét rồi, phải làm theo ý tớ cơ!"',
        '"Cậu không nghe tớ thì tớ không thèm làm chung nhóm nữa!"',
        'Tự tay tháo tung phần cầu các bạn vừa ghép mà không nói gì'
      ],
      'Nêu ý kiến đóng góp bằng giọng điệu tôn trọng, xây dựng giúp nhóm làm việc hiệu quả.'
    ],
    [
      'Gọi điện thoại cho bạn Hà để hỏi bài tập mà mẹ của bạn Hà là người nhấc máy, câu đầu tiên em nên nói là gì?',
      '"Cháu chào bác ạ! Cháu là Minh học cùng lớp với Hà, bác cho cháu xin phép nói chuyện với bạn Hà một lát ạ!"',
      [
        '"Alo, Hà đấy hả, đọc ngay đề Toán cho tớ chép với!"',
        '"Đưa máy cho bạn Hà mau lên đi!"',
        'Thấy người lớn nghe máy liền cúp máy luôn không nói gì'
      ],
      'Khi gọi điện gặp người lớn, cần chào hỏi, tự giới thiệu tên mình và xin phép lịch sự.'
    ],
    [
      'Thấy em bé lớp 1 đang loay hoay chưa mở được nắp bình nước uống ở hành lang, em nên nói và làm gì?',
      'Lại gần mỉm cười hỏi: "Để anh (chị) vặn mở nắp bình giúp em nhé!"',
      [
        'Đứng cạnh chê: "Có cái nắp bình mà cũng không vặn nổi!"',
        'Giật bình nước trên tay em bé vặn mạnh làm nước đổ ra áo',
        'Rủ các bạn đứng vây quanh xem em bé loay hoay'
      ],
      'Lời đề nghị giúp đỡ ân cần đối với em nhỏ thể hiện trách nhiệm của anh chị lớp trên.'
    ],
    [
      'Khi bạn rủ em trèo lên cây xoài cao sau trường để hái quả xanh trong giờ ra chơi, em từ chối thế nào cho khéo và đúng?',
      '"Trèo cây cao nguy hiểm và dễ làm gãy cành cây của trường lắm, chúng mình ra sân chơi đá cầu đi!"',
      [
        '"Cậu trèo lên một mình đi, tớ đứng dưới gốc nhặt quả cho!"',
        '"Hay lắm, để tớ trèo thi xem ai lên ngọn cao hơn!"',
        'Đứng im không nói gì rồi đẩy bạn trèo lên trước'
      ],
      'Biết từ chối việc nguy hiểm, giải thích lí do rõ ràng và rủ bạn chuyển sang trò chơi an toàn.'
    ],
    [
      'Khi cô thủ thư trao quyển sách em đăng kí mượn ở thư viện, lời nói và cử chỉ nào lịch sự nhất?',
      'Đón nhận sách bằng hai tay và thưa: "Em cảm ơn cô ạ!"',
      [
        'Rút nhanh quyển sách bằng một tay rồi chạy ồn ào về chỗ',
        '"Quyển này bìa cũ thế cô, nhưng thôi em lấy tạm!"',
        'Đặt thẻ xuống bàn rồi quay sang nói chuyện to với bạn'
      ],
      'Nhận sách bằng hai tay kèm lời cảm ơn nhỏ nhẹ vừa lễ phép vừa giữ yên tĩnh cho thư viện.'
    ],
    [
      'Bạn cùng bàn bị hắt hơi và sổ mũi vì trời trở lạnh, em nói câu nào thể hiện sự quan tâm?',
      '"Cậu quàng khăn ấm vào nhé, tớ có gói khăn giấy sạch đây cậu dùng đi!"',
      [
        '"Cậu hắt hơi ồn quá làm tớ viết lệch cả dòng chữ rồi!"',
        '"Cậu chuyển xuống bàn cuối lớp ngồi một mình đi!"',
        '"Trời mát thế này mà cũng bị cảm lạnh được à!"'
      ],
      'Quan tâm nhắc bạn giữ ấm và chia sẻ khăn giấy sạch là cử chỉ nhân ái, ấm lòng.'
    ],
    [
      'Mẹ nấu món canh chua rất ngon trong bữa cơm tối, lời khen nào của em làm mẹ vui lòng nhất?',
      '"Mẹ nấu canh chua thơm và vừa miệng quá, con ăn ngon lắm mẹ ạ!"',
      [
        '"Canh hôm nay cũng tạm được nhưng con chỉ thích ăn bánh kẹo thôi!"',
        '"Mẹ múc ít nước canh thôi không con no chẳng ăn được kem!"',
        'Ăn xong đứng dậy đi xem tivi ngay không thu dọn bát đũa'
      ],
      'Lời khen chân thành dành cho bữa cơm mẹ nấu thể hiện sự trân trọng công sức của mẹ.'
    ],
    [
      'Muốn chuyển câu kể "Chúng mình giữ vệ sinh bãi biển sạch đẹp." thành câu đề nghị rủ bạn cùng làm, em viết thế nào?',
      '"Chúng mình hãy cùng nhau giữ vệ sinh bãi biển thật sạch đẹp nhé!"',
      [
        '"Ai đang dọn vệ sinh ở ngoài bãi biển đằng kia thế?"',
        '"Bãi biển quê hương mình hôm nay đã sạch đẹp chưa?"',
        '"Bãi biển là nơi có nhiều rặng dừa xanh mát."'
      ],
      'Thêm các từ cầu khiến "hãy... nhé!" chuyển câu kể thành câu đề nghị thân mật, tích cực.'
    ],
    [
      'Muốn chuyển ý "Bông hoa sen tỏa hương rất thơm." thành câu cảm bộc lộ sự thích thú, em chọn câu nào?',
      '"Ôi, bông hoa sen này tỏa hương thơm ngát quá!"',
      [
        '"Bông hoa sen trong đầm có tỏa hương thơm không?"',
        '"Hoa sen là loài hoa quen thuộc của làng quê Việt Nam."',
        '"Em hãy vẽ một bông hoa sen hồng vào giấy nhé."'
      ],
      'Dùng từ cảm thán "Ôi... quá!" cùng dấu chấm than cuối câu diễn tả đúng câu cảm.'
    ],
    [
      'Khi bác sĩ khám họng cho em xong và dặn: "Cháu nhớ súc miệng nước muối ấm mỗi tối nhé!", em đáp thế nào?',
      '"Vâng ạ, cháu cảm ơn bác sĩ, cháu sẽ nhớ làm đều đặn mỗi tối ạ!"',
      [
        '"Nước muối mặn lắm, cháu không chịu súc miệng đâu!"',
        '"Bác sĩ khám lâu quá làm cháu mỏi cả miệng rồi!"',
        'Bước xuống ghế chạy ra cửa không chào bác sĩ'
      ],
      'Vâng lời dặn của bác sĩ và nói lời cảm ơn lễ phép giúp mau khỏi bệnh.'
    ],
    [
      'Trong giờ học Mĩ thuật, bạn bên cạnh khen hình chiếc thuyền buồm em cắt dán rất khéo. Em nên đáp lại thế nào?',
      '"Cảm ơn cậu nhé! Nếu cậu muốn gấp cánh buồm nổi như thế này, tớ chỉ cách gấp cho!"',
      [
        '"Tất nhiên rồi, cả lớp này chẳng ai cắt khéo bằng tớ đâu!"',
        '"Cậu đừng nhìn bài của tớ kẻo bắt chước giống hệt bây giờ!"',
        '"Thuyền của cậu cắt méo xệch thế kia sao đẹp bằng của tớ!"'
      ],
      'Vui vẻ cảm ơn lời khen của bạn và sẵn lòng chia sẻ cách làm thể hiện sự khiêm tốn, thân thiện.'
    ],
    [
      'Khi đi tham quan bảo tàng, muốn hỏi cô hướng dẫn viên về mô hình con tàu cổ, em hỏi thế nào lịch sự nhất?',
      '"Thưa cô, cô cho cháu hỏi con tàu gỗ này được đóng từ thời nào ạ?"',
      [
        '"Này, cái tàu gỗ bé tí kia dùng để làm gì đấy?"',
        '"Sao cái mô hình này sơn màu nâu tối thế hả cô?"',
        'Gõ tay lên tủ kính trưng bày rồi gọi to từ đằng xa'
      ],
      'Mở đầu bằng "Thưa cô, cô cho cháu hỏi..." và kết thúc bằng "ạ" thể hiện sự văn minh, lễ phép.'
    ],
    [
      'Khi em được nhận phần thưởng "Học sinh chăm ngoan" trên sân khấu trường, em nên nhận bằng tư thế nào?',
      'Bước lên ngay ngắn, đưa hai tay đón nhận phần thưởng và thưa: "Em cảm ơn thầy (cô) ạ!"',
      [
        'Đút một tay vào túi quần, tay kia cầm vội phần thưởng rồi chạy xuống',
        'Mở ngay hộp quà trên sân khấu xem bên trong có mấy quyển vở',
        'Quay xuống dưới sân trường vẫy tay hét to gọi bạn bè'
      ],
      'Nhận phần thưởng bằng hai tay cùng lời cảm ơn lễ phép thể hiện sự tôn trọng thầy cô và buổi lễ.'
    ],
    [
      'Bố đang sửa chiếc quạt điện, em muốn giúp bố cầm hộp tua vít. Em nói câu nào phù hợp?',
      '"Bố ơi, con giữ hộp dụng cụ để khi nào bố cần chiếc nào con đưa giúp bố nhé!"',
      [
        '"Bố để đấy cho con tự cắm điện sửa quạt một mình!"',
        '"Bố sửa lâu thế, đi mua luôn cái quạt mới cho nhanh bố ạ!"',
        'Tự ý cầm tua vít chọc vào ổ cắm điện trên tường'
      ],
      'Biết phụ giúp việc vừa sức và đảm bảo an toàn điện là hành động rất ngoan và hiểu chuyện.'
    ],
    [
      'Khi thấy hai bạn nhỏ đang tranh nhau một chiếc xích đu ở sân khu phố, em khuyên thế nào hợp lí nhất?',
      '"Hai em đừng giành nhau kẻo ngã, mỗi người ngồi đung đưa năm lượt rồi đổi cho bạn nhé!"',
      [
        '"Ai khỏe hơn đẩy bạn kia ra thì được ngồi trước!"',
        '"Xích đu này là của anh, cả hai đứa tránh ra cho anh ngồi!"',
        'Đứng vỗ tay cổ vũ xem bạn nào kéo mạnh hơn'
      ],
      'Khuyên hai em chia lượt chơi công bằng vừa giữ an toàn vừa giúp các em vui vẻ hòa thuận.'
    ],
    [
      'Khi bố mẹ chúc em ngủ ngon trước giờ tắt đèn, lời đáp nào ấm áp nhất?',
      '"Con chúc bố mẹ ngủ ngon ạ!"',
      [
        '"Con chưa muốn ngủ đâu, cho con xem hoạt hình thêm hai tiếng nữa!"',
        '"Bố mẹ ra ngoài đóng cửa mạnh tay vào nhé!"',
        'Kéo chăn trùm kín đầu không đáp lại lời bố mẹ'
      ],
      'Lời chúc bố mẹ ngủ ngon lễ phép thể hiện tình cảm gia đình đầm ấm.'
    ],
    [
      'Bạn Tùng cho em đi chung ô từ cổng trường ra chỗ mẹ đón khi trời bất chợt đổ mưa. Đến nơi em nên nói gì?',
      '"Cảm ơn Tùng nhiều nhé, nhờ có cậu mà tớ không bị ướt mưa! Cậu về cẩn thận nhé!"',
      [
        '"Ô của cậu bé quá làm vai áo tớ vẫn dính mấy giọt mưa này!"',
        '"Thôi tớ lên xe mẹ đây!" rồi chạy đi không ngoái lại',
        '"Mai trời mưa cậu lại phải cầm ô đứng cổng chờ tớ đấy!"'
      ],
      'Lời cảm ơn chân thành kèm lời dặn bạn về cẩn thận thể hiện lòng biết ơn và tình bạn đẹp.'
    ],
    [
      'Đến nhà bạn chơi, trước khi mở xem cuốn album ảnh trên kệ phòng khách của nhà bạn, em nên làm gì?',
      'Hỏi xin phép bạn (hoặc người lớn trong nhà): "Tớ xem cuốn album này có được không?"',
      [
        'Tự ý lấy hết đồ vật trên kệ nhà bạn xuống sàn để lục xem',
        'Rút mấy tấm ảnh đẹp trong album bỏ vào túi mang về',
        'Chê phòng khách nhà bạn bày đồ không đẹp bằng nhà mình'
      ],
      'Tôn trọng đồ đạc của chủ nhà bằng cách hỏi xin phép trước khi chạm vào là phép lịch sự cơ bản.'
    ],
    [
      'Khi bà nội kể xong câu chuyện cổ tích "Cây khế", em nói câu nào khiến bà vui nhất?',
      '"Bà kể chuyện ấm và hay quá ạ! Cháu thích nhất chi tiết người em chăm chỉ và thật thà bà ạ!"',
      [
        '"Chuyện này cháu nghe trên mạng suốt rồi, chán lắm bà ơi!"',
        '"Sao bà kể chậm thế làm cháu buồn ngủ quá!"',
        '"Mai bà đừng kể chuyện cổ tích nữa nhé!"'
      ],
      'Khen giọng kể của bà và chia sẻ bài học mình cảm nhận được làm bà rất vui và tự hào.'
    ],
    [
      'Em lỡ tay tưới hơi nhiều nước làm tràn một ít đất ra thềm hiên mẹ vừa lau. Em nên xử lí thế nào?',
      'Lấy chổi và khăn lau sạch lại thềm hiên ngay, rồi xin lỗi mẹ vì mình tưới chưa khéo',
      [
        'Chạy vào phòng trốn rồi đổ lỗi là tại con mèo làm đổ đất',
        'Để nguyên vệt đất bẩn trên thềm chờ mẹ tự ra lau lại',
        'Đổ luôn cả gáo nước to ra hiên làm ướt hết lối đi'
      ],
      'Tự giác khắc phục hậu quả và trung thực nhận lỗi là biểu hiện của học sinh có trách nhiệm.'
    ],
    [
      'Cuối năm học, chia tay các bạn để nghỉ hè, lời chúc nào gửi tới cả tổ thân thương nhất?',
      '"Chúc các cậu có một mùa hè thật vui khỏe, bổ ích; sang lớp Ba chúng mình lại cùng thi đua nhé!"',
      [
        '"Nghỉ hè rồi, từ mai tớ chẳng cần nhớ tên ai trong tổ nữa!"',
        '"Mong sao nghỉ hè mãi không bao giờ phải quay lại lớp học!"',
        '"Hè này ai không đi biển thì đừng nói chuyện với tớ nhé!"'
      ],
      'Lời chúc nghỉ hè vui khỏe và hẹn gặp lại năm học mới thể hiện tình cảm gắn bó với tập thể lớp.'
    ],

    // 2. Đặt câu hỏi đúng cho bộ phận câu trong ngoặc kép (24 câu)
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: "Những chú hải âu" chao liệng trên sóng biển.',
      'Con gì chao liệng trên sóng biển?',
      [
        'Những chú hải âu làm gì trên sóng biển?',
        'Những chú hải âu chao liệng ở đâu?',
        'Sóng biển ngoài khơi thế nào?'
      ],
      '"Những chú hải âu" là từ chỉ con vật đứng đầu câu nên đặt câu hỏi bằng "Con gì...?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Bác thợ đèn "kiểm tra bóng đèn trên đỉnh hải đăng mỗi chiều".',
      'Bác thợ đèn làm gì?',
      [
        'Ai kiểm tra bóng đèn trên đỉnh hải đăng mỗi chiều?',
        'Bác thợ đèn là ai trên hòn đảo này?',
        'Ngọn hải đăng trên đảo cao thế nào?'
      ],
      'Bộ phận trong ngoặc kép nêu hoạt động của bác thợ đèn nên đặt câu hỏi "Bác thợ đèn làm gì?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Chiếc cầu tre mới bắc qua kênh "rất chắc chắn và ngay ngắn".',
      'Chiếc cầu tre mới bắc qua kênh thế nào?',
      [
        'Chiếc cầu tre mới là gì của xóm nhỏ?',
        'Ai đã bắc chiếc cầu tre mới qua kênh?',
        'Chiếc cầu tre mới được bắc khi nào?'
      ],
      '"Rất chắc chắn và ngay ngắn" nêu đặc điểm của chiếc cầu nên dùng câu hỏi "... thế nào?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Cô Thu Hà "là giáo viên chủ nhiệm lớp 2B".',
      'Cô Thu Hà là ai (là gì)?',
      [
        'Cô Thu Hà đang làm gì trong lớp 2B?',
        'Cô Thu Hà có giọng giảng bài thế nào?',
        'Cô Thu Hà đến lớp 2B vào lúc nào?'
      ],
      'Bộ phận bắt đầu bằng "là..." giới thiệu chức danh/nghề nghiệp nên đặt câu hỏi "Cô Thu Hà là ai?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Đàn sếu đầu đỏ bay về tìm thức ăn "ở vùng đầm lầy Tràm Chim".',
      'Đàn sếu đầu đỏ bay về tìm thức ăn ở đâu?',
      [
        'Đàn sếu đầu đỏ bay về tìm thức ăn khi nào?',
        'Con gì bay về tìm thức ăn ở đầm lầy?',
        'Đàn sếu đầu đỏ có bộ lông thế nào?'
      ],
      '"Ở vùng đầm lầy Tràm Chim" chỉ địa điểm nên đặt câu hỏi bằng "... ở đâu?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: "Mỗi độ thu sang", hương hoa sữa lại thoang thoảng khắp con phố nhỏ.',
      'Khi nào hương hoa sữa lại thoang thoảng khắp con phố nhỏ?',
      [
        'Ở đâu hương hoa sữa thoang thoảng mỗi độ thu sang?',
        'Cái gì thoang thoảng khắp con phố nhỏ?',
        'Hương hoa sữa trên con phố nhỏ là gì?'
      ],
      '"Mỗi độ thu sang" chỉ thời gian nên đặt câu hỏi bằng "Khi nào...?" (hoặc "Bao giờ...?").'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: "Những giọt sương mai" đọng tròn xoe trên kẽ lá sen.',
      'Cái gì đọng tròn xoe trên kẽ lá sen?',
      [
        'Những giọt sương mai đọng tròn xoe ở đâu?',
        'Những giọt sương mai trông thế nào?',
        'Khi nào giọt sương đọng trên lá sen?'
      ],
      '"Những giọt sương mai" là sự vật tự nhiên (không phải người/con vật) nên hỏi bằng "Cái gì...?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: "Các anh chị đoàn viên" đang trồng hàng phi lao chắn cát ven biển.',
      'Ai đang trồng hàng phi lao chắn cát ven biển?',
      [
        'Các anh chị đoàn viên đang làm gì ven biển?',
        'Các anh chị đoàn viên trồng phi lao ở đâu?',
        'Hàng phi lao ven biển mọc thế nào?'
      ],
      '"Các anh chị đoàn viên" chỉ người nên dùng từ để hỏi "Ai...?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Quả cam sành quê ngoại "mọng nước và thơm lừng".',
      'Quả cam sành quê ngoại thế nào?',
      [
        'Quả cam sành quê ngoại trồng ở đâu?',
        'Ai đã hái quả cam sành quê ngoại?',
        'Quả cam sành là đặc sản của vùng nào?'
      ],
      '"Mọng nước và thơm lừng" miêu tả đặc điểm quả cam sành nên hỏi "... thế nào?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Bác Hồ "là vị lãnh tụ kính yêu của dân tộc Việt Nam".',
      'Bác Hồ là ai?',
      [
        'Bác Hồ đang trò chuyện cùng ai?',
        'Tình cảm của Bác Hồ với thiếu nhi thế nào?',
        'Thiếu nhi cả nước nhớ Bác Hồ khi nào?'
      ],
      'Bộ phận "là vị lãnh tụ kính yêu..." nhận định về người nên hỏi "Bác Hồ là ai?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Bầy ong mật làm tổ "trên cành nhãn cao sau vườn".',
      'Bầy ong mật làm tổ ở đâu?',
      [
        'Bầy ong mật làm tổ khi nào?',
        'Bầy ong mật đang làm gì sau vườn?',
        'Mật ong nhãn có hương vị thế nào?'
      ],
      '"Trên cành nhãn cao sau vườn" chỉ vị trí làm tổ nên hỏi "... ở đâu?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: "Vào sáng mồng Một Tết", cả nhà em mặc áo dài đi chúc Tết ông bà.',
      'Khi nào cả nhà em mặc áo dài đi chúc Tết ông bà?',
      [
        'Cả nhà em mặc áo dài đi chúc Tết ông bà ở đâu?',
        'Ai mặc áo dài đi chúc Tết ông bà sáng mồng Một?',
        'Bộ áo dài ngày Tết của cả nhà em thế nào?'
      ],
      '"Vào sáng mồng Một Tết" chỉ mốc thời gian nên đặt câu hỏi "Khi nào...?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Tiếng sáo trúc của anh Mạnh "trong trẻo và ngân vang".',
      'Tiếng sáo trúc của anh Mạnh thế nào?',
      [
        'Anh Mạnh thổi sáo trúc ở đâu?',
        'Ai đang thổi cây sáo trúc ngân vang?',
        'Cây sáo trúc là món quà của ai?'
      ],
      '"Trong trẻo và ngân vang" tả đặc điểm âm thanh tiếng sáo nên hỏi "... thế nào?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Chú sóc nhỏ "nhặt những hạt dẻ chín đem cất vào hốc cây".',
      'Chú sóc nhỏ làm gì?',
      [
        'Con gì nhặt hạt dẻ chín đem cất vào hốc cây?',
        'Những hạt dẻ chín trong rừng thế nào?',
        'Chú sóc nhỏ sống ở khu rừng nào?'
      ],
      'Bộ phận trong ngoặc kép kể hành động của chú sóc nên hỏi "Chú sóc nhỏ làm gì?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Cây dừa "là loài cây gắn bó thân thuộc với người dân Bến Tre".',
      'Cây dừa là gì?',
      [
        'Cây dừa mọc nhiều ở đâu?',
        'Nước dừa Bến Tre có vị thế nào?',
        'Bà con dùng lá dừa để làm gì?'
      ],
      'Bộ phận mở đầu bằng "là loài cây..." giới thiệu về sự vật nên hỏi "Cây dừa là gì?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Đàn cá chép vàng tung tăng đớp bóng nước "dưới chân cầu đá".',
      'Đàn cá chép vàng tung tăng đớp bóng nước ở đâu?',
      [
        'Đàn cá chép vàng đớp bóng nước lúc nào?',
        'Con gì tung tăng đớp bóng nước dưới chân cầu?',
        'Vảy của đàn cá chép vàng lấp lánh thế nào?'
      ],
      '"Dưới chân cầu đá" chỉ địa điểm nên dùng câu hỏi "... ở đâu?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: "Chiều thứ Sáu hằng tuần", lớp em tổ chức sinh hoạt văn nghệ cuối tuần.',
      'Bao giờ (Khi nào) lớp em tổ chức sinh hoạt văn nghệ cuối tuần?',
      [
        'Ở đâu lớp em tổ chức sinh hoạt văn nghệ cuối tuần?',
        'Buổi sinh hoạt văn nghệ của lớp em vui thế nào?',
        'Ai điều khiển buổi sinh hoạt văn nghệ lớp em?'
      ],
      '"Chiều thứ Sáu hằng tuần" chỉ thời gian định kì nên hỏi bằng "Bao giờ / Khi nào...?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: "Chiếc la bàn nhỏ" giúp đoàn thám hiểm xác định đúng hướng Bắc.',
      'Cái gì giúp đoàn thám hiểm xác định đúng hướng Bắc?',
      [
        'Chiếc la bàn nhỏ được cất ở đâu?',
        'Đoàn thám hiểm dùng la bàn nhỏ khi nào?',
        'Kim của chiếc la bàn nhỏ quay thế nào?'
      ],
      '"Chiếc la bàn nhỏ" là từ chỉ đồ vật đóng vai trò chủ ngữ nên hỏi bằng "Cái gì...?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Làn gió biển buổi chiều "mát rượi và mang vị mặn mòi của sóng".',
      'Làn gió biển buổi chiều thế nào?',
      [
        'Làn gió biển thổi vào bờ từ đâu?',
        'Khi nào làn gió biển thổi vào đất liền?',
        'Gió biển là người bạn của ai?'
      ],
      'Bộ phận trong ngoặc kép miêu tả đặc điểm làn gió biển nên hỏi "... thế nào?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Hai bạn Trâm và Khánh "đang tập hát bài ca về chú voi con Bản Đôn".',
      'Hai bạn Trâm và Khánh đang làm gì?',
      [
        'Ai đang tập hát bài ca về chú voi con Bản Đôn?',
        'Bài ca về chú voi con Bản Đôn vui tươi thế nào?',
        'Hai bạn Trâm và Khánh tập hát ở đâu?'
      ],
      'Cụm động từ "đang tập hát..." trả lời cho câu hỏi "... đang làm gì?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Thư viện xanh ngoài sân trường "là góc đọc sách yêu thích nhất của chúng em".',
      'Thư viện xanh ngoài sân trường là gì?',
      [
        'Chúng em đọc sách ở thư viện xanh khi nào?',
        'Không gian ở thư viện xanh thoáng mát thế nào?',
        'Ai đã trang trí các kệ gỗ ở thư viện xanh?'
      ],
      'Cụm "là góc đọc sách yêu thích nhất..." thuộc vị ngữ câu "Cái gì là gì?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Những búp chè non hé mở đón nắng "trên sườn đồi Tân Cương".',
      'Những búp chè non hé mở đón nắng ở đâu?',
      [
        'Những búp chè non hé mở đón nắng khi nào?',
        'Cái gì hé mở đón nắng trên sườn đồi?',
        'Hương chè non buổi sớm thơm thế nào?'
      ],
      '"Trên sườn đồi Tân Cương" chỉ địa điểm nên đặt câu hỏi "... ở đâu?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: "Khi tiếng ve đầu tiên ngân vang", hoa phượng cũng bắt đầu thắp lửa trên vòm lá.',
      'Khi nào hoa phượng bắt đầu thắp lửa trên vòm lá?',
      [
        'Hoa phượng thắp lửa đỏ rực ở đâu?',
        'Loài hoa nào thắp lửa khi tiếng ve ngân vang?',
        'Sắc đỏ của hoa phượng mùa hè thế nào?'
      ],
      '"Khi tiếng ve đầu tiên ngân vang" chỉ thời điểm báo hiệu mùa hè đến nên hỏi "Khi nào...?".'
    ],
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Bộ lông của chú công đực "lộng lẫy với hàng trăm đốm tròn óng ánh".',
      'Bộ lông của chú công đực thế nào?',
      [
        'Chú công đực đang xòe đuôi múa ở đâu?',
        'Con gì có bộ lông lộng lẫy óng ánh?',
        'Chú công đực xòe đuôi vào lúc nào?'
      ],
      'Bộ phận trong ngoặc kép miêu tả vẻ đẹp của bộ lông công nên hỏi "... thế nào?".'
    ],

    // 3. Cảm thụ khổ thơ 4-5 chữ & đoạn văn miêu tả thiếu nhi Lớp 2 (24 câu)
    [
      'Đọc khổ thơ: "Mặt trời xuống núi ngủ / Đêm rắc sao đầy trời / Dòng sông trôi lặng lẽ / Chở ánh trăng đi chơi." Hình ảnh nào tả vẻ đẹp bầu trời ban đêm?',
      'Đêm rắc sao đầy trời',
      ['Nắng trưa vàng rực rỡ', 'Cầu vồng bảy sắc tươi', 'Mưa phùn bay trắng xóa'],
      'Câu thơ "Đêm rắc sao đầy trời" gợi tả bầu trời đêm lấp lánh muôn vàn ánh sao.'
    ],
    [
      'Đọc hai dòng thơ: "Hạt mưa tinh nghịch quá / Nhảy nhót khắp sân trường." Nhà thơ đã tả hạt mưa giống như ai?',
      'Giống như những em bé vui tươi đang nhảy nhót đùa vui',
      ['Giống như những hòn đá nằm im bất động', 'Giống như chiếc bàn gỗ đặt trong phòng', 'Giống như đám khói bay lên từ ống bếp'],
      'Các từ "tinh nghịch", "nhảy nhót" khiến hạt mưa hiện lên hồn nhiên, sống động như trẻ nhỏ.'
    ],
    [
      'Đọc khổ thơ: "Cây dừa xanh tỏa nhiều tàu / Dang tay đón gió, gật đầu gọi trăng." (Trần Đăng Khoa). Chi tiết "dang tay, gật đầu" giúp em hình dung cây dừa thế nào?',
      'Thân thiện, gần gũi và duyên dáng như một con người đang trò chuyện với gió trăng',
      ['Khô cứng và không có tàu lá nào chuyển động', 'Đang bị gió bão làm gãy hết các tàu lá xuống đất', 'Chỉ mọc thấp sát mặt cỏ như bụi rau nhỏ'],
      'Nhà thơ dùng từ chỉ cử chỉ con người "dang tay, gật đầu" làm cây dừa trở nên sống động, có hồn.'
    ],
    [
      'Đọc câu văn: "Mùa thu, mặt hồ phẳng lặng trong xanh như một chiếc gương bầu dục khổng lồ soi bóng mây trời." Chiếc gương bầu dục khổng lồ ở đây là hình ảnh của sự vật nào?',
      'Mặt hồ mùa thu phẳng lặng và trong xanh',
      ['Đám mây trắng trôi trên đỉnh núi', 'Vầng mặt trời đỏ rực buổi trưa', 'Chiếc thuyền nan đang khua mái chèo'],
      'Mặt hồ phẳng lặng, trong vắt phản chiếu mây trời nên được ví như chiếc gương bầu dục khổng lồ.'
    ],
    [
      'Đọc khổ thơ: "Mẹ là ngọn gió của con suốt đời / Gió của mẹ mát rượi / Thổi từ tay mẹ quạt / Đưa con vào giấc mơ." Khổ thơ ca ngợi điều gì?',
      'Tình yêu thương bao la, sự tần tảo chăm sóc dịu dàng của mẹ dành cho con',
      ['Sức mạnh dữ dội của cơn gió bão ngoài biển khơi', 'Cách chế tạo chiếc quạt điện chạy bằng pin', 'Trò chơi thả diều trên cánh đồng buổi chiều'],
      'Hình ảnh "ngọn gió của mẹ" từ bàn tay quạt mát thể hiện tình mẹ êm dịu theo con suốt cuộc đời.'
    ],
    [
      'Đọc hai câu văn: "Những búp măng tre nhọn hoắt đội lớp lá khô nhô lên sau trận mưa xuân. Chẳng mấy chốc, măng đã vươn cao sánh vai cùng tre mẹ." Từ "đội" và "sánh vai" gợi cho em cảm nhận gì về búp măng?',
      'Sức sống khỏe khoắn, vươn lên mạnh mẽ như những đứa con lớn nhanh bên mẹ',
      ['Búp măng yếu ớt không thể mọc lên khỏi mặt đất', 'Búp măng chỉ mọc được ở nơi cát khô không có mưa', 'Tre mẹ phải cõng búp măng bay đi nơi khác'],
      'Cách dùng từ sinh động làm nổi bật sức sống dẻo dai, vươn cao nhanh chóng của măng non.'
    ],
    [
      'Đọc khổ thơ: "Cái trống trường em / Mùa hè cũng nghỉ / Suốt ba tháng liền / Trống nằm ngẫm nghĩ." (Thanh Hào). Vì sao trống trường nằm "ngẫm nghĩ" suốt ba tháng hè?',
      'Vì học sinh nghỉ hè nên trống vắng tiếng reo vui, nhớ thương các bạn nhỏ',
      ['Vì chiếc trống bị thủng mặt da không còn đánh kêu được', 'Vì nhà trường cất trống xuống đáy giếng sâu', 'Vì mùa hè trời tối suốt ngày không ai nhìn thấy trống'],
      'Chiếc trống được tả như người bạn có tâm hồn, nằm nhớ học sinh suốt ba tháng nghỉ hè.'
    ],
    [
      'Đọc câu văn: "Đàn gà con mới nở tròn xoe, lông vàng mượt như những cuộn len nhỏ biết chạy lon ton." Đặc điểm nào của gà con khiến tác giả liên tưởng tới cuộn len nhỏ?',
      'Thân hình tròn xoe và bộ lông tơ vàng mượt, bông xốp',
      ['Đôi cánh sải rộng bay cao vút trên bầu trời', 'Tiếng gáy vang dội đánh thức cả xóm làng', 'Chiếc mào đỏ chót dựng cao trên đỉnh đầu'],
      'Gà con mới nở có thân tròn và lớp lông tơ vàng mịn bông xốp rất giống những cuộn len vàng.'
    ],
    [
      'Đọc bốn dòng thơ: "Chổi rơm chăm chỉ / Quét sạch sân nhà / Quét xong đứng nghỉ / Góc thềm hiên xa." Bài thơ gửi gắm bài học gì gần gũi với học sinh?',
      'Yêu lao động giữ nhà cửa sạch sẽ và biết cất đồ dùng đúng chỗ sau khi làm xong',
      ['Không nên dùng chổi rơm để quét sân vì sợ mòn chổi', 'Quét sân xong cứ vứt chổi ngay giữa lối đi cho tiện', 'Chỉ có chổi mới cần làm việc còn học sinh không cần phụ giúp'],
      'Hình ảnh chổi rơm quét sạch sân rồi đứng gọn ở góc thềm nhắc em chăm làm và ngăn nắp.'
    ],
    [
      'Đọc câu văn: "Bàn tay cô giáo mềm mại dắt tay em viết nét chữ đầu tiên ngày vào lớp Một." Chi tiết đó gợi lên kỉ niệm gì trong lòng học sinh?',
      'Sự ân cần, ấm áp và trìu mến của cô giáo trong buổi học đầu đời',
      ['Sự lo sợ vì bài kiểm tra cuối năm quá dài', 'Cảnh náo nhiệt của hội thi kéo co ngoài sân bóng', 'Chuyến tham quan vườn bách thú vào dịp cuối hè'],
      'Cái nắm tay dìu từng nét chữ đầu đời in đậm tình thương và lòng kiên nhẫn của cô giáo.'
    ],
    [
      'Đọc khổ thơ: "Ngọn đèn hải đăng / Đứng canh giữa biển / Đêm đen sóng vỗ / Mắt đèn vẫn sáng." Cụm từ "Mắt đèn vẫn sáng" có ý nghĩa gì đẹp?',
      'Ánh đèn bền bỉ soi đường dẫn lối cho tàu thuyền vượt đêm tối bình an',
      ['Ngọn hải đăng chỉ bật đèn vào buổi trưa nắng gắt', 'Ngọn đèn sợ sóng biển nên nhắm mắt đi ngủ sớm', 'Ánh đèn chỉ chiếu xuống chân tháp để bắt cá nhỏ'],
      'Gọi ánh đèn là "mắt đèn" không ngủ nhấn mạnh sự bền bỉ canh giữ bình yên cho tàu thuyền.'
    ],
    [
      'Đọc hai câu văn: "Giữa trưa hè nắng gắt, tán phượng già xòe rộng che rợp cả góc sân. Tiếng ve ngân ran trong vòm lá như dàn đồng ca mùa hạ." Từ "dàn đồng ca" dùng để miêu tả âm thanh nào?',
      'Tiếng ve sầu cùng ngân vang rộn rã trên vòm phượng mùa hè',
      ['Tiếng mưa rơi tí tách trên mái tôn ban đêm', 'Tiếng còi tàu hỏa hú vang khi qua cầu sắt', 'Tiếng gió mùa đông bắc rít qua khe cửa gỗ'],
      'Nhiều chú ve cùng cất tiếng ngân ran hòa quyện được ví như một dàn đồng ca mùa hạ.'
    ],
    [
      'Đọc khổ thơ: "Tờ lịch mỏng manh / Rơi đi mỗi sáng / Nhắc em chăm học / Chớ để ngày qua." Tờ lịch mỗi sáng muốn nhắc nhở em điều gì?',
      'Biết quý trọng thời gian, chăm chỉ học tập và làm việc có ích mỗi ngày',
      ['Mỗi buổi sáng nên xé thật nhiều tờ lịch một lúc cho mau hết quyển', 'Thời gian trôi chậm lắm nên cứ để bài tập sang tuần sau mới làm', 'Chỉ cần giữ tờ lịch mới mà không cần xem ngày tháng'],
      'Mỗi tờ lịch rơi đi là một ngày đã qua không trở lại, nhắc em trân trọng từng ngày học tập.'
    ],
    [
      'Đọc câu văn: "Sóng biển rì rầm vỗ vào bờ cát trắng như đang kể chuyện khơi xa cho hàng phi lao nghe." Cảm giác mà câu văn mang lại là gì?',
      'Cảnh biển êm đềm, thơ mộng với sự gắn bó hòa quyện giữa sóng, bờ cát và hàng phi lao',
      ['Cảnh bão biển dữ dội cuốn trôi hết cây cối ven bờ', 'Cảnh con đường phố đông đúc xe cộ giờ tan tầm', 'Cảnh mùa đông băng tuyết đóng dày trên mặt hồ'],
      'Từ láy "rì rầm" cùng hình ảnh sóng kể chuyện cho phi lao gợi vẻ thanh bình, êm ả của biển.'
    ],
    [
      'Đọc khổ thơ: "Cây bàng mùa đông / Trơ cành khẳng khiu / Xuân về ấm áp / Lộc non biếc rìu." Từ "lộc non" trong khổ thơ chỉ bộ phận nào của cây bàng?',
      'Những chồi lá mới nhú xanh tươi đầy sức sống khi mùa xuân tới',
      ['Những chiếc lá già khô vàng sắp rụng xuống gốc', 'Phần rễ cái nằm sâu dưới lòng đất ẩm', 'Lớp vỏ thân cây sần sùi màu nâu xám'],
      '"Lộc non" là những mầm lá mới đâm chồi xanh biếc vào mùa xuân.'
    ],
    [
      'Đọc hai câu văn: "Dòng suối len lỏi qua từng khe đá, miệt mài chảy xuôi về xuôi để góp nước cho con sông lớn. Đi tới đâu, suối cũng để lại đôi bờ cỏ cây xanh mướt." Dòng suối đem lại lợi ích gì?',
      'Tưới mát cho cây cỏ đôi bờ xanh tốt và góp nước nuôi dòng sông lớn',
      ['Làm khô cạn hết nguồn nước của các cánh đồng vùng xuôi', 'Cuốn hết cỏ cây hai bên bờ khiến đất trở nên trơ trụi', 'Chảy ngược lên đỉnh núi cao rồi biến mất vào mây'],
      'Đoạn văn ca ngợi dòng suối nhỏ cần mẫn làm xanh tốt đôi bờ và hòa mình vào sông lớn.'
    ],
    [
      'Đọc khổ thơ: "Quyển vở này mở ra / Bao nhiêu trang giấy trắng / Từng dòng kẻ ngay ngắn / Như chúng em xếp hàng." (Quang Huy). Tác giả thấy những dòng kẻ trong vở giống hình ảnh nào?',
      'Giống các bạn học sinh đang xếp hàng thẳng tắp, ngay ngắn',
      ['Giống những con sóng nhấp nhô ngoài biển khơi', 'Giống con đường mòn ngoằn ngoèo trên sườn núi', 'Giống những cành cây đan chéo nhau trong rừng'],
      'Những dòng kẻ ô li thẳng đều trên trang giấy trắng được so sánh với hàng ngũ học sinh ngay ngắn.'
    ],
    [
      'Đọc câu văn: "Bông hoa hướng dương vươn cao cổ, xoay khuôn mặt vàng rực về phía mặt trời buổi sớm." Những từ ngữ nào cho thấy hoa hướng dương được tả như một em bé đón nắng?',
      'vươn cao cổ, xoay khuôn mặt',
      ['mặt trời, buổi sớm', 'bông hoa, phía', 'vàng rực, buổi sớm'],
      'Các từ "cổ", "khuôn mặt" và động tác "vươn, xoay" tả bông hoa sống động như con người.'
    ],
    [
      'Đọc khổ thơ: " Hạt gạo làng ta / Có vị phù sa / Của sông Kinh Thầy / Có hương sen thơm / Trong hồ nước đầy." (Trần Đăng Khoa). Khổ thơ giúp em hiểu điều gì về hạt gạo?',
      'Hạt gạo kết tinh tinh túy của đất đai, sông nước quê hương và công sức lao động',
      ['Hạt gạo chỉ mọc tự nhiên trong hồ sen mà không cần ai cấy gặt', 'Hạt gạo được làm ra từ cát trắng ở bãi biển', 'Hạt gạo có mùi thơm là do ướp nước hoa trong cửa hàng'],
      'Hạt gạo mang vị phù sa sông quê, hương sen đồng nội và mồ hôi vất vả của người làm ra.'
    ],
    [
      'Đọc hai câu văn: "Đôi chim én miệt mài bay đi bay lại hàng trăm lượt, gắp từng cọng rơm mảnh và bùn non để đắp chiếc tổ ấm dưới mái hiên. Nhìn chiếc tổ xinh xắn tròn trịa, ai cũng khâm phục đôi cánh nhỏ." Đôi chim én đáng khâm phục ở đức tính nào?',
      'Kiên nhẫn, chăm chỉ lao động để xây dựng tổ ấm',
      ['Chỉ thích bay đi dạo chơi mà không biết làm tổ', 'Tranh lấy tổ có sẵn của các loài chim khác', 'Làm tổ qua loa nên vừa có gió nhẹ đã rơi mất'],
      'Bay hàng trăm lượt gắp từng cọng rơm, hạt bùn thể hiện sự cần mẫn, bền bỉ đáng quý.'
    ],
    [
      'Đọc khổ thơ: "Bàn tay mẹ bế chúng con / Bàn tay mẹ chăm chúng con / Cơm con ăn tay mẹ nấu / Nước con uống tay mẹ đun." (Bình Nguyên). Nhịp lặp lại cụm từ "tay mẹ / bàn tay mẹ" nhấn mạnh điều gì?',
      'Mọi việc chăm lo cho con lớn khôn từng ngày đều có bàn tay vất vả, yêu thương của mẹ',
      ['Trong nhà chỉ có mẹ là người có hai bàn tay', 'Mẹ chỉ nấu cơm chứ không bao giờ bế con nhỏ', 'Con đã lớn nhưng không biết tự cầm bát ăn cơm'],
      'Điệp lại hình ảnh đôi bàn tay mẹ làm nổi bật sự hi sinh thầm lặng và tình thương vô bờ của mẹ.'
    ],
    [
      'Đọc câu văn: "Trăng rằm nhô lên khỏi rặng tre đầu làng, tròn vành vạnh và sáng dịu như chiếc đèn lồng bạc treo giữa trời thu." Vẻ đẹp của trăng rằm được miêu tả qua những đặc điểm nào?',
      'Tròn vành vạnh, ánh sáng dịu dàng như chiếc đèn lồng bạc',
      ['Cong vút như lưỡi liềm nhỏ khuất sau mây đen', 'Chói chang và nóng rực như lửa giữa trưa hè', 'Mờ nhạt không soi rõ được ngọn tre đầu làng'],
      'Các từ "tròn vành vạnh", "sáng dịu", "đèn lồng bạc" khắc họa vẻ đẹp thanh khiết của trăng thu.'
    ],
    [
      'Đọc khổ thơ: "Gió từ tay mẹ / Ru bé ngủ ngon / Thay cho gió trời / Giữa trưa oi ả." Vì sao ngọn gió từ tay mẹ quý giá với bé giữa trưa hè?',
      'Vì trời trưa đứng gió, oi bức nhưng mẹ vẫn thức quạt mát đều tay cho bé ngon giấc',
      ['Vì mùa đông gió lùa vào phòng quá lạnh buốt', 'Vì chiếc quạt giấy tự quay được mà không cần ai cầm', 'Vì bé chỉ ngủ được vào lúc nửa đêm trời mưa'],
      'Giữa trưa hè oi ả lặng gió, mẹ chịu mỏi tay quạt mát để con có giấc ngủ êm đềm.'
    ],
    [
      'Đọc hai câu văn: "Cây cầu gỗ mới trên Đảo Sáng Chế do chính tay dân đảo cùng nhau ghép từng tấm ván thông. Từ hôm có cầu, tiếng cười trẻ nhỏ đi học vang rộn hai bờ suối." Cây cầu mới mang lại ý nghĩa gì cho hòn đảo?',
      'Kết nối hai bờ suối an toàn, mang lại niềm vui đến trường cho trẻ nhỏ trên đảo',
      ['Chặn dòng nước suối không cho chảy ra biển nữa', 'Chỉ dùng để trang trí chứ không ai được bước lên cầu', 'Làm quãng đường đi học của trẻ em xa gấp ba lần trước'],
      'Cây cầu là thành quả đoàn kết của dân đảo, giúp học sinh qua suối đến trường an toàn, vui tươi.'
    ],

    // 4. Giải nghĩa từ trong ngữ cảnh, thành ngữ Lớp 2 & sắp xếp đoạn văn 3 câu (22 câu)
    [
      'Trong câu "Mùa xuân đến, cây cối trong vườn đâm chồi nảy lộc.", cụm từ "đâm chồi nảy lộc" có nghĩa là gì?',
      'Mọc ra những mầm non, lá non mới tươi tốt',
      ['Rụng hết toàn bộ lá xuống gốc cây', 'Bị sâu đục làm khô héo cành nhánh', 'Chín vàng hàng loạt quả ngọt trên cành'],
      '"Chồi" và "lộc" đều chỉ mầm lá non mới nhú lên đầy sức sống vào mùa xuân.'
    ],
    [
      'Trong câu "Dù gặp bài toán khó, Minh vẫn kiên nhẫn suy nghĩ cho đến khi tìm ra lời giải.", từ "kiên nhẫn" có nghĩa là gì?',
      'Bền bỉ tiếp tục cố gắng, không nản lòng bỏ cuộc trước việc khó',
      ['Làm thật nhanh cho xong dù kết quả đúng hay sai', 'Hỏi chép ngay đáp số của bạn ngồi bên cạnh', 'Bỏ qua bài khó không bao giờ xem lại nữa'],
      '"Kiên nhẫn" là đức tính nhẫn nại, bền chí theo đuổi công việc đến cùng.'
    ],
    [
      'Trong câu "Cảnh vật vùng hồ Ba Bể đẹp hùng vĩ và thơ mộng.", từ "hùng vĩ" gợi tả vẻ đẹp như thế nào?',
      'Rộng lớn, cao đồ sộ và uy nghiêm của núi rừng thiên nhiên',
      ['Nhỏ xíu nằm gọn trong lòng bàn tay của bé', 'Ồn ào tấp nập tiếng còi xe giữa ngã tư phố', 'Ngăn nắp như các quyển vở xếp trong ngăn cặp'],
      '"Hùng vĩ" dùng để tả cảnh thiên nhiên (núi non, thác nước, biển cả) to lớn, kì vĩ.'
    ],
    [
      'Thành ngữ "Kề vai sát cánh" nói lên điều gì tốt đẹp trong lao động và học tập?',
      'Cùng đồng lòng, sát cánh bên nhau vượt qua khó khăn và làm việc chung',
      ['Đứng chen lấn xô đẩy nhau khi xếp hàng vào lớp', 'So đo xem vai bạn nào cao hơn vai bạn nào', 'Mỗi người tự làm một việc riêng không quan tâm tới ai'],
      '"Kề vai sát cánh" chỉ sự đoàn kết, gắn bó chặt chẽ cùng chung sức thực hiện mục tiêu.'
    ],
    [
      'Thành ngữ "Chân cứng đá mềm" thường dùng để chúc cho người đi xa hoặc làm việc khó điều gì?',
      'Luôn mạnh khỏe, vững vàng vượt qua mọi gian nan thử thách',
      ['Tìm được nhiều hòn đá mềm như bông để mang về nhà', 'Không bao giờ phải đi bộ trên con đường lát đá', 'Đi thật chậm để khỏi bị mỏi đôi bàn chân'],
      'Thành ngữ chúc con người có ý chí bền bỉ, sức khỏe dẻo dai để chiến thắng mọi trở ngại.'
    ],
    [
      'Câu tục ngữ "Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao" khuyên chúng ta điều gì?',
      'Đoàn kết hợp sức nhiều người sẽ làm nên được những việc lớn lao',
      ['Muốn có núi cao thì chỉ cần trồng đúng ba cái cây cạnh nhau', 'Đứng một mình lúc nào cũng mạnh hơn làm việc theo nhóm', 'Không nên trồng cây lẻ ở ngoài sân vườn gia đình'],
      'Hình ảnh một cây đơn lẻ và ba cây chụm lại khẳng định sức mạnh to lớn của tinh thần đoàn kết.'
    ],
    [
      'Trong câu "Tiếng đàn bầu ngân nga làm xao xuyến lòng người nghe.", từ "xao xuyến" diễn tả trạng thái gì?',
      'Xúc động bồi hồi, vương vấn mãi trong lòng trước âm thanh hay, tình cảm đẹp',
      ['Giật mình hoảng hốt vì tiếng động quá chói tai', 'Buồn ngủ ríu mắt không nghe rõ giai điệu nào', 'Tức giận muốn tắt ngay tiếng nhạc đang phát'],
      '"Xao xuyến" chỉ cảm xúc rung động nhẹ nhàng mà sâu lắng, lưu luyến mãi trong tâm hồn.'
    ],
    [
      'Trong câu "Buổi chợ Tết quê em đông vui và tấp nập kẻ bán người mua.", từ "tấp nập" có nghĩa là gì?',
      'Có rất nhiều người qua lại, hoạt động nhộn nhịp không ngớt',
      ['Vắng vẻ không có bóng người nào đi qua con đường', 'Yên ắng như phòng đọc sách trong giờ tự học', 'Chậm rãi thưa thớt chỉ có vài quán nhỏ đóng cửa'],
      '"Tấp nập" gợi tả cảnh người xe, mua bán qua lại đông đúc, nhộn nhịp.'
    ],
    [
      'Trong câu "Bác thợ chạm khắc tỉ mỉ từng cánh hoa sen trên khung gỗ.", từ "tỉ mỉ" có nghĩa là gì?',
      'Chăm chút kĩ càng, cẩn thận đến từng chi tiết nhỏ nhất',
      ['Làm vội vàng qua loa chỉ trong vài giây đồng hồ', 'Dùng búa đập mạnh làm vỡ tấm gỗ thành nhiều mảnh', 'Nhờ người khác làm hộ toàn bộ phần việc của mình'],
      '"Tỉ mỉ" chỉ cách làm việc hết sức kĩ lưỡng, chu đáo từng nét nhỏ.'
    ],
    [
      'Câu tục ngữ "Uống nước nhớ nguồn" dạy chúng ta đạo lí gì?',
      'Biết ơn những người đã lao động, hi sinh tạo nên thành quả tốt đẹp cho mình hưởng',
      ['Khi khát nước phải đi bộ lên tận đỉnh núi tìm đầu nguồn suối', 'Chỉ uống nước suối tự nhiên chứ không uống nước đun sôi', 'Ghi chép lại bản đồ tất cả các con sông lớn trên thế giới'],
      '"Uống nước nhớ nguồn" là bài học sâu sắc về lòng biết ơn tổ tiên, cha mẹ, thầy cô và người đi trước.'
    ],
    [
      'Trong câu "Đôi mắt bé sáng ngời niềm hân hoan khi thấy bố đi công tác đảo xa trở về.", từ "hân hoan" có nghĩa là:',
      'Vui mừng rạng rỡ, phấn khởi lộ rõ trên nét mặt',
      ['Lo âu phấp phỏng vì sợ bị điểm kém trên lớp', 'Ngại ngùng cúi mặt trốn sau cánh cửa gỗ', 'Mệt mỏi uể oải sau một chặng đường đi bộ dài'],
      '"Hân hoan" diễn tả niềm vui sướng tưng bừng, rạng ngời.'
    ],
    [
      'Câu tục ngữ "Thương người như thể thương thân" khuyên em sống như thế nào?',
      'Biết yêu thương, cảm thông và giúp đỡ người khác như chính bản thân mình',
      ['Chỉ cần chăm lo cho riêng bản thân mình là đủ', 'Ai giống ngoại hình với mình thì mới quan tâm giúp đỡ', 'Không bao giờ nhận sự giúp đỡ từ bạn bè xung quanh'],
      'Câu tục ngữ đề cao lòng nhân ái, biết đặt mình vào hoàn cảnh người khác để sẻ chia.'
    ],
    [
      'Sắp xếp 3 câu sau thành đoạn văn tả cây bút máy hợp lí nhất: (1) Thân bút tròn thon màu xanh ngọc, nắp bút cài thanh gài sáng bóng. (2) Nhân dịp đầu năm lớp Hai, bố tặng em một cây bút máy rất xinh. (3) Em luôn lau ngòi sạch sau mỗi bài viết để giữ bút bền lâu.',
      '(2) → (1) → (3)',
      ['(1) → (3) → (2)', '(3) → (2) → (1)', '(3) → (1) → (2)'],
      'Trình tự đoạn văn tả đồ dùng: giới thiệu cây bút (2) → tả đặc điểm hình dáng (1) → nêu cách giữ gìn (3).'
    ],
    [
      'Sắp xếp 3 câu sau thành đoạn văn kể việc trồng cây đúng trình tự: (1) Cuối cùng, hai bố con tưới một gáo nước mát quanh gốc cây vừa lấp đất. (2) Sáng Chủ nhật, em cùng bố mang cây ổi giống ra góc vườn nhỏ. (3) Bố đào hố đất tơi xốp rồi nhẹ nhàng đặt bầu cây thẳng đứng vào giữa hố.',
      '(2) → (3) → (1)',
      ['(1) → (2) → (3)', '(3) → (1) → (2)', '(1) → (3) → (2)'],
      'Trình tự hợp lí của công việc trồng cây: chuẩn bị ra vườn (2) → đào hố đặt cây (3) → cuối cùng tưới nước (1).'
    ],
    [
      'Sắp xếp 3 câu sau thành đoạn văn tả cảnh bình minh trên biển: (1) Mặt biển bỗng lấp lánh muôn ánh hồng và đoàn thuyền căng buồm ra khơi. (2) Trời còn mờ sương sớm, bãi cát trải dài phẳng lặng nghe tiếng sóng vỗ rì rầm. (3) Rồi từ phía chân trời xa, vầng mặt trời đỏ ối từ từ nhô lên khỏi mặt nước.',
      '(2) → (3) → (1)',
      ['(1) → (2) → (3)', '(3) → (1) → (2)', '(1) → (3) → (2)'],
      'Trình tự thời gian lúc bình minh: khi trời còn mờ sương (2) → mặt trời bắt đầu nhô lên (3) → biển rực hồng và thuyền ra khơi (1).'
    ],
    [
      'Sắp xếp 3 câu sau thành đoạn văn kể về giờ học nhóm: (1) Nhờ phân công hợp lí, chỉ mười lăm phút sau mô hình chiếc cầu giấy của nhóm đã hoàn thành vững chãi. (2) Trong tiết Hoạt động trải nghiệm, cô giáo giao cho nhóm em thiết kế một chiếc cầu giấy chịu lực. (3) Cả nhóm liền bàn bạc sôi nổi: bạn gấp trụ tròn, bạn cuộn dầm cầu, bạn dán mặt cầu.',
      '(2) → (3) → (1)',
      ['(1) → (3) → (2)', '(3) → (2) → (1)', '(1) → (2) → (3)'],
      'Trình tự kể việc mạch lạc: nhận nhiệm vụ (2) → quá trình phối hợp thực hiện (3) → kết quả đạt được (1).'
    ],
    [
      'Sắp xếp 3 câu sau thành đoạn văn tả chú mèo nhà em: (1) Mỗi khi em ngồi học bài, chú lại nằm cuộn tròn ngoan ngoãn ngay dưới chân bàn. (2) Nhà em có nuôi một chú mèo tam thể tên là Miu rất đáng yêu. (3) Miu có bộ lông ba màu mềm mượt, đôi tai vểnh thính nhạy và đôi mắt tròn xoe xanh biếc.',
      '(2) → (3) → (1)',
      ['(3) → (1) → (2)', '(1) → (2) → (3)', '(1) → (3) → (2)'],
      'Trình tự tả vật nuôi: câu mở đầu giới thiệu chú mèo (2) → tả ngoại hình (3) → nêu thói quen gắn bó với em (1).'
    ],
    [
      'Sắp xếp 3 câu sau thành đoạn văn kể việc giúp đỡ mẹ: (1) Mẹ mỉm cười xoa đầu khen em đã lớn và biết đỡ đần việc nhà. (2) Ăn cơm tối xong, em tự giác thu dọn bát đũa và lau sạch mặt bàn ăn giúp mẹ. (3) Sau đó, em còn tráng cốc chén úp ngay ngắn lên khay cho ráo nước.',
      '(2) → (3) → (1)',
      ['(1) → (2) → (3)', '(3) → (1) → (2)', '(1) → (3) → (2)'],
      'Trình tự thời gian: việc làm đầu tiên sau bữa tối (2) → việc tiếp theo "Sau đó..." (3) → niềm vui và lời khen của mẹ (1).'
    ],
    [
      'Trong đoạn văn ngắn giới thiệu về một quyển sách em yêu thích, câu mở đầu thường nêu nội dung gì?',
      'Giới thiệu tên quyển sách (và tên tác giả hoặc người tặng cuốn sách đó)',
      ['Chép lại nguyên văn trang cuối cùng của quyển sách', 'Liệt kê giá tiền của tất cả hiệu sách trong thành phố', 'Kể về trận bóng đá chiều qua ở sân khu phố'],
      'Câu mở đoạn giới thiệu sách cần nêu rõ tên cuốn sách để người đọc biết đối tượng được nói tới.'
    ],
    [
      'Trong câu "Những tán bàng xòe rộng như những chiếc lọng xanh che mát cả dãy hành lang.", từ "chiếc lọng" chỉ vật gì xưa kia?',
      'Vật có tán tròn rộng như chiếc ô lớn dùng để che nắng trang trọng',
      ['Chiếc giỏ mây nhỏ dùng để đựng kim chỉ khâu vá', 'Đôi dép gỗ đi trong sân nhà mùa mưa', 'Chiếc chuông đồng nhỏ treo ở đầu hiên'],
      '"Chiếc lọng" có hình tròn xòe rộng giống chiếc ô lớn nên thường được dùng để ví với tán bàng xanh.'
    ],
    [
      'Trong câu "Nghe tin đội cứu hộ đã nối thông cây cầu qua suối lũ, bà con trên đảo ai nấy đều thở phào nhẹ nhõm.", cụm "thở phào nhẹ nhõm" diễn tả tâm trạng gì?',
      'Trút bỏ được nỗi lo lắng căng thẳng, cảm thấy yên tâm vì việc nguy khó đã qua',
      ['Bắt đầu lo sợ hơn trước vì cơn bão mới sắp kéo đến', 'Mệt lả người vì vừa chạy đua quanh sân vận động', 'Tức giận vì cây cầu mới sơn màu chưa đúng ý thích'],
      '"Thở phào nhẹ nhõm" diễn tả sự an tâm, nhẹ lòng sau khi điều lo âu đã được giải quyết tốt đẹp.'
    ],
    [
      'Thành ngữ "Học một biết mười" dùng để khen ngợi người học như thế nào?',
      'Thông minh, sáng tạo, từ điều thầy cô dạy biết suy rộng ra nhiều điều mới',
      ['Mỗi ngày chỉ học đúng một phút rồi nghỉ chơi mười tiếng', 'Chỉ học thuộc vẹt một câu mà không hiểu ý nghĩa là gì', 'Mượn mười quyển sách về nhưng chỉ đọc mỗi bìa sách'],
      '"Học một biết mười" ca ngợi trí thông minh và khả năng liên hệ, vận dụng sáng tạo trong học tập.'
    ]
  ]

  for (const [q, ans, wr, exp] of hardBank) {
    if (col.count('hard') >= TARGET_NEW) break
    col.add('hard', q, ans, wr, exp)
  }

  const extraEasy: readonly QA[] = [
    ['Từ nào dưới đây chỉ đồ dùng giúp xem hướng Đông, Tây, Nam, Bắc khi đi biển?', 'chiếc la bàn', ['xoay kim nhanh', 'chính xác lắm', 'định hướng tốt'], '"Chiếc la bàn" là từ chỉ đồ vật giúp xác định phương hướng.'],
    ['Nhóm từ nào dưới đây gồm toàn các từ chỉ đặc điểm của dòng suối?', 'trong vắt, mát lành, êm đềm', ['dòng suối, bờ đá, rặng cây', 'chảy xuôi, uốn lượn, len lỏi', 'cá suối, sỏi trắng, cầu tre'], '"Trong vắt, mát lành, êm đềm" đều là từ chỉ đặc điểm của dòng suối.'],
    ['Cuối câu "Chao ôi, đàn đom đóm bay trong vườn đêm đẹp sao" cần đặt dấu câu nào?', 'Dấu chấm than (!)', ['Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu hai chấm (:)'], 'Câu bộc lộ cảm xúc với từ "Chao ôi... đẹp sao" kết thúc bằng dấu chấm than (!).'],
    ['Từ nào dưới đây chỉ hoạt động chăm sóc vườn rau của học sinh?', 'nhổ cỏ', ['luống rau', 'xanh non', 'bình nước'], '"Nhổ cỏ" là từ chỉ hoạt động làm sạch cỏ dại giúp rau lớn nhanh.']
  ]
  for (const [q, ans, wr, exp] of extraEasy) {
    if (col.count('easy') >= TARGET_NEW) break
    col.add('easy', q, ans, wr, exp)
  }

  const extraMedium: readonly QA[] = [
    ['Câu "Đảo Phú Quốc là hòn đảo lớn nhất của nước Việt Nam." thuộc mẫu câu nào?', 'Ai (Cái gì) là gì?', ['Ai làm gì?', 'Ai thế nào?', 'Câu hỏi'], 'Câu dùng từ "là" để giới thiệu đặc điểm vị thế của đảo Phú Quốc.'],
    ['Từ nào dưới đây trái nghĩa với từ "ẩm ướt"?', 'khô ráo', ['mát mẻ', 'trong lành', 'lạnh lẽo'], '"Khô ráo" mang nghĩa đối lập hoàn toàn với trạng thái "ẩm ướt".'],
    ['Câu nào đặt dấu phẩy đúng để ngăn cách các loài chim biển?', 'Hải âu, nhạn biển, bồ nông đang sải cánh trên bầu trời đảo.', ['Hải, âu nhạn, biển bồ nông đang sải cánh trên bầu trời đảo.', 'Hải âu nhạn biển bồ nông, đang sải, cánh trên bầu trời đảo.', 'Hải âu nhạn, biển bồ, nông đang sải cánh trên bầu trời đảo.'], 'Dấu phẩy ngăn cách ba từ chỉ loài chim: "Hải âu, nhạn biển, bồ nông".'],
    ['Trong câu "Sáng thứ Bảy, đội thiếu nhi tình nguyện ra quân làm sạch bãi cát ven đảo.", bộ phận trả lời câu hỏi "Khi nào?" là:', 'Sáng thứ Bảy', ['đội thiếu nhi tình nguyện', 'ra quân làm sạch', 'bãi cát ven đảo'], '"Sáng thứ Bảy" chỉ thời gian diễn ra hoạt động nên trả lời câu hỏi "Khi nào?".'],
    ['Từ nào dưới đây viết đúng chính tả cặp vần "uôn/uông"?', 'muôn màu', ['muông màu', 'mun màu', 'muôn mào'], '"Muôn" trong "muôn màu muôn vẻ" viết với vần "uôn" (còn "muông thú" viết vần "uông").']
  ]
  for (const [q, ans, wr, exp] of extraMedium) {
    if (col.count('medium') >= TARGET_NEW) break
    col.add('medium', q, ans, wr, exp)
  }

  const extraHard: readonly QA[] = [
    [
      'Chọn câu hỏi đúng cho bộ phận trong ngoặc kép của câu: Những khóm hoa mười giờ nở rực rỡ "dọc hai bên lối vào thư viện".',
      'Những khóm hoa mười giờ nở rực rỡ ở đâu?',
      [
        'Những khóm hoa mười giờ nở rực rỡ khi nào?',
        'Cái gì nở rực rỡ dọc hai bên lối vào thư viện?',
        'Những khóm hoa mười giờ có màu sắc thế nào?'
      ],
      '"Dọc hai bên lối vào thư viện" chỉ vị trí, nơi chốn nên đặt câu hỏi "... ở đâu?".'
    ],
    [
      'Đọc hai dòng thơ: "Hạt sương nhỏ tí xíu / Đậu trên cành lá non / Nắng sớm vừa chạm nhẹ / Hóa viên ngọc tròn xoe." Nhờ đâu hạt sương trông giống viên ngọc tròn xoe?',
      'Nhờ tia nắng sớm chiếu vào làm hạt sương tròn trong suốt lấp lánh như ngọc',
      [
        'Nhờ gió thổi hạt sương rơi xuống lớp đất nâu dưới gốc cây',
        'Nhờ cành lá non tự biến đổi thành kim loại cứng sáng bóng',
        'Nhờ màn đêm che khuất hết ánh sáng xung quanh khu vườn'
      ],
      'Ánh nắng ban mai chiếu qua giọt sương tròn đọng trên lá tạo vẻ long lanh trong suốt như viên ngọc.'
    ],
    [
      'Trong câu "Nhờ tinh thần tương thân tương ái, cả lớp đã quyên góp đủ sách vở tặng các bạn vùng lũ.", cụm "tương thân tương ái" có nghĩa là:',
      'Yêu thương, đùm bọc và sẵn lòng chia sẻ giúp đỡ lẫn nhau lúc khó khăn',
      [
        'Mỗi bạn tự giữ riêng sách vở của mình không cho ai mượn',
        'Thi đua xem ai chạy nhanh nhất trong giờ thể dục buổi sáng',
        'Sắp xếp bàn ghế trong phòng học theo đúng thứ tự tổ nhóm'
      ],
      '"Tương thân tương ái" là truyền thống yêu thương, gắn bó đùm bọc giữa con người với con người.'
    ],
    [
      'Khi bác bảo vệ nhắc em dắt xe đạp chậm lại khi qua cổng trường, lời đáp nào lễ phép nhất?',
      '"Cháu vâng ạ, cháu xin lỗi bác, từ mai cháu sẽ xuống xe dắt bộ thật chậm qua cổng trường ạ!"',
      [
        '"Cháu đang vội vào lớp lắm, bác đừng giữ xe cháu lại!"',
        '"Cổng trường rộng thế này cháu đạp nhanh cũng chẳng sao đâu!"',
        'Không nói câu nào mà nhấn bàn đạp phóng thẳng vào sân trường'
      ],
      'Biết vâng lời nhắc nhở và hứa thực hiện đúng nội quy cổng trường an toàn thể hiện sự ngoan ngoãn.'
    ]
  ]
  for (const [q, ans, wr, exp] of extraHard) {
    if (col.count('hard') >= TARGET_NEW) break
    col.add('hard', q, ans, wr, exp)
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade2Questions()
