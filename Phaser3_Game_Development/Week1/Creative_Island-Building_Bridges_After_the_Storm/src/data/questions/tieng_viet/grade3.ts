import { tiengVietQuestions } from './seed'
import { TiengVietQuestionCollector } from './helpers'
import type { Question } from '../types'

type QA = readonly [
  question: string,
  correct: string,
  wrongs: readonly [string, string, string],
  explanation: string
]

function buildGrade3Questions(): readonly Question[] {
  const reserved = tiengVietQuestions.map(q => q.question)
  const col = new TiengVietQuestionCollector(3, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 3)

  // ============================================================================
  // EASY — Nhận biết: nhận diện phép so sánh & từ so sánh; phép nhân hóa cơ bản;
  // 4 kiểu câu kể / hỏi / cảm / khiến; mở rộng vốn từ & chính tả Lớp 3
  // ============================================================================
  const easyBank: readonly QA[] = [
    // 1. Nhận diện phép so sánh & từ so sánh (24 câu)
    ['Trong câu "Cánh diều cong cong như vầng trăng khuyết.", từ so sánh là từ nào?', 'như', ['cong cong', 'cánh diều', 'vầng trăng'], 'Từ "như" nối hai sự vật được so sánh là "cánh diều" và "vầng trăng khuyết".'],
    ['Trong câu "Những đám mây trắng xốp tựa bông gòn trôi trên bầu trời.", hai sự vật nào được so sánh với nhau?', 'Những đám mây trắng và bông gòn', ['Đám mây trắng và bầu trời', 'Bông gòn và bầu trời', 'Bầu trời và làn gió'], 'Từ "tựa" so sánh "những đám mây trắng" với "bông gòn".'],
    ['Câu nào dưới đây có sử dụng biện pháp so sánh?', 'Hoa phượng đỏ rực như muôn ngàn ngọn lửa nhỏ.', ['Hoa phượng nở đỏ rực khắp góc sân trường.', 'Chúng em nhặt cánh hoa phượng ép vào trang sổ.', 'Mùa hè đến khi tiếng ve ngân vang trên cây phượng.'], 'Câu dùng từ "như" để so sánh sắc đỏ hoa phượng với muôn ngàn ngọn lửa nhỏ.'],
    ['Trong câu "Trẻ em như búp trên cành.", trẻ em được so sánh với hình ảnh nào?', 'Búp trên cành', ['Cành cây già', 'Rễ cây sâu', 'Thân cây gỗ'], 'Bác Hồ so sánh trẻ em non nớt, tràn đầy sức sống với "búp trên cành".'],
    ['Trong câu "Con sông quê em uốn lượn tựa dải lụa đào dưới nắng chiều.", từ nào là từ so sánh?', 'tựa', ['uốn lượn', 'quê em', 'dưới'], 'Từ "tựa" (tựa như) là từ chỉ quan hệ so sánh giữa hai hình ảnh.'],
    ['Trong câu "Đôi mắt chú mèo con tròn xoe giống hệt hai hòn bi ve trong suốt.", từ ngữ so sánh là:', 'giống hệt', ['tròn xoe', 'trong suốt', 'đôi mắt'], 'Cụm từ "giống hệt" đóng vai trò từ so sánh nối hai sự vật.'],
    ['Câu nào dưới đây KHÔNG sử dụng biện pháp so sánh?', 'Đàn bướm vàng rậpờn bay lượn quanh luống cải đang nở hoa.', ['Cánh bướm mỏng manh như những cánh hoa biết bay.', 'Dòng thác đổ trắng xóa tựa mái tóc dài của núi rừng.', 'Sương sớm đọng trên cỏ long lanh như những hạt ngọc.'], 'Câu về đàn bướm vàng chỉ miêu tả trực tiếp hoạt động bay lượn, không có vế đối chiếu so sánh.'],
    ['Trong câu "Thân dừa bạc phếch tháng năm / Quả dừa – đàn lợn con nằm trên cao.", dấu câu nào thay thế cho từ so sánh?', 'Dấu gạch ngang (–)', ['Dấu phẩy (,)', 'Dấu chấm (.)', 'Dấu chấm hỏi (?)'], 'Dấu gạch ngang giữa "Quả dừa" và "đàn lợn con" thay cho từ so sánh "như / là".'],
    ['Trong câu "Quê hương là chùm khế ngọt.", từ nào giữ vai trò từ so sánh?', 'là', ['chùm', 'ngọt', 'hương'], 'Từ "là" nối hai vế so sánh "Quê hương" và "chùm khế ngọt".'],
    ['Trong câu "Tiếng suối trong như tiếng hát xa.", tác giả đã so sánh cái gì với cái gì?', 'Tiếng suối với tiếng hát xa', ['Dòng suối với dải lụa trắng', 'Khe đá với nốt nhạc trầm', 'Nước suối với mặt gương trong'], 'Hai âm thanh "tiếng suối" và "tiếng hát xa" được đặt cạnh nhau qua từ "như".'],
    ['Trong câu "Bốn cái chân voi to sừng sững như bốn cây cột đình.", đặc điểm nào dùng để so sánh?', 'to sừng sững', ['bốn cái', 'chân voi', 'cột đình'], 'Từ chỉ đặc điểm kích thước "to sừng sững" là phương diện so sánh giữa chân voi và cột đình.'],
    ['Trong câu "Lá cọ tròn xòe ra nhiều phiến nhọn dài trông xa như một mặt trời xanh.", lá cọ được so sánh với gì?', 'Một mặt trời xanh', ['Một dòng sông nhỏ', 'Một đám mây chiều', 'Một viên sỏi tròn'], 'Tán lá cọ xòe tròn tỏa tia nhọn được ví với "một mặt trời xanh".'],
    ['Trong câu "Ánh trăng rằm sáng hơn ánh đèn dầu nhỏ trong chòi canh.", từ so sánh là:', 'hơn', ['sáng', 'rằm', 'nhỏ'], 'Từ "hơn" là từ so sánh chỉ mức độ không ngang bằng.'],
    ['Trong câu "Tình bạn chân thành quý giá chẳng kém gì kho báu.", cụm từ so sánh là:', 'chẳng kém gì', ['chân thành', 'quý giá', 'kho báu'], '"Chẳng kém gì" là cụm từ biểu thị phép so sánh giữa tình bạn và kho báu.'],
    ['Câu nào dưới đây so sánh hình dáng của cầu vồng?', 'Cầu vồng bảy sắc uốn cong như chiếc cầu lụa bắc ngang bầu trời.', ['Cầu vồng thường xuất hiện ở chân trời sau cơn mưa rào mùa hạ.', 'Em rất thích ngắm bảy sắc màu rực rỡ của cầu vồng buổi chiều.', 'Chúng em dùng sáp màu vẽ bức tranh cầu vồng trên đảo xanh.'], 'Câu so sánh hình vòng cung bảy sắc của cầu vồng với "chiếc cầu lụa bắc ngang bầu trời".'],
    ['Trong câu "Mặt biển buổi sớm êm ả như tấm thảm nhung xanh thẫm.", sự vật được đem ra làm chuẩn so sánh (vế B) là:', 'tấm thảm nhung xanh thẫm', ['mặt biển buổi sớm', 'êm ả', 'buổi sớm'], '"Mặt biển buổi sớm" là sự vật được so sánh (vế A), còn "tấm thảm nhung xanh thẫm" là chuẩn so sánh (vế B).'],
    ['Trong câu "Hạt thóc phơi khô vàng ươm như những hạt vàng của đồng ruộng.", sự vật được miêu tả (vế A) là:', 'Hạt thóc phơi khô', ['những hạt vàng', 'đồng ruộng', 'vàng ươm'], '"Hạt thóc phơi khô" là đối tượng chính đang được miêu tả và đem so sánh.'],
    ['Trong câu "Con thuyền lướt nhanh như tên bắn trên mặt đầm.", từ ngữ nào chỉ hoạt động được so sánh?', 'lướt nhanh', ['con thuyền', 'tên bắn', 'mặt đầm'], 'Hoạt động "lướt nhanh" của con thuyền được so sánh với tốc độ "như tên bắn".'],
    ['Trong câu "Những ngôi nhà cao tầng nhìn từ máy bay nhỏ xíu như những bao diêm xếp cạnh nhau.", từ chỉ đặc điểm so sánh là:', 'nhỏ xíu', ['những ngôi nhà', 'máy bay', 'xếp cạnh'], '"Nhỏ xíu" nêu đặc điểm kích thước làm cơ sở so sánh ngôi nhà nhìn từ trên cao với bao diêm.'],
    ['Câu nào dưới đây có phép so sánh về âm thanh?', 'Tiếng sấm đầu mùa vang rền như tiếng trống đại trên mây cao.', ['Bầu trời chuyển mây đen báo hiệu cơn mưa đầu mùa sắp tới.', 'Cây cối trong vườn háo hức đón từng giọt mưa mát lành.', 'Sau cơn mưa, lá cây bóng loáng dưới nắng chiều vàng dịu.'], 'Câu so sánh âm thanh "tiếng sấm đầu mùa" với "tiếng trống đại".'],
    ['Trong câu "Rễ đa ngoằn ngoèo nổi trên mặt đất giống những con trăn gỗ khổng lồ.", từ so sánh là:', 'giống', ['nổi', 'ngoằn ngoèo', 'trên'], 'Từ "giống" nối hai hình ảnh tương đồng là rễ đa và những con trăn gỗ.'],
    ['Trong câu "Bông hoa cúc đại đóa xòe cánh vàng tươi tựa vầng nắng nhỏ trước hiên.", sự vật nào được so sánh với vầng nắng nhỏ?', 'Bông hoa cúc đại đóa', ['Trước hiên nhà', 'Cơn gió thu', 'Chiếc chậu sứ'], 'Bông hoa cúc đại đóa là sự vật được so sánh với vầng nắng nhỏ.'],
    ['Trong câu "Đèn hải đăng chiếu luồng sáng thẳng tắp như thanh kiếm bạc xuyên qua màn đêm.", từ so sánh là:', 'như', ['chiếu', 'thẳng tắp', 'xuyên qua'], 'Từ "như" nối hình ảnh luồng sáng đèn hải đăng với thanh kiếm bạc.'],
    ['Điền hình ảnh phù hợp để tạo câu văn có phép so sánh đẹp: "Những bông hoa gạo đỏ chót trên cành cao như ..."', 'những đốm lửa hồng thắp sáng bầu trời tháng Ba.', ['mọc ở ngay đầu cổng làng quê ngoại của em.', 'rụng đầy xuống thảm cỏ xanh dưới chân đê.', 'báo hiệu mùa xuân sắp qua và mùa hạ đang tới.'], 'Chỉ có cụm "những đốm lửa hồng..." tạo nên vế so sánh hình ảnh tương đồng với hoa gạo đỏ.'],

    // 2. Nhận diện phép nhân hóa cơ bản (22 câu)
    ['Trong câu "Bác đa già trầm ngâm đứng gác ở đầu làng.", sự vật nào được nhân hóa?', 'Cây đa', ['Đầu làng', 'Con đường', 'Cánh đồng'], 'Cây đa được gọi bằng "bác" và có dáng vẻ, việc làm như người: "trầm ngâm đứng gác".'],
    ['Trong câu "Những chú ong thợ mặc áo nâu sẫm hối hả đi làm từ sớm.", từ nào dùng để gọi con ong như gọi người?', 'chú', ['những', 'nâu sẫm', 'từ sớm'], 'Từ "chú" vốn dùng gọi người được mượn để gọi con ong một cách thân mật.'],
    ['Câu nào dưới đây có sử dụng biện pháp nhân hóa?', 'Cô mưa xuân dịu dàng đánh thức những mầm non còn ngái ngủ.', ['Mưa xuân lất phất bay làm ẩm ướt lối nhỏ ra vườn.', 'Nhờ có mưa xuân, cây cối trong vườn mọc thêm nhiều lá non.', 'Chúng em thích ngắm những hạt mưa xuân mịn màng ngoài hiên.'], 'Gọi mưa bằng "cô", dùng hoạt động "đánh thức" và trạng thái "ngái ngủ" cho mầm non là phép nhân hóa.'],
    ['Trong câu "Chú chuồn chuồn nước khoác chiếc áo đỏ tươi dạo chơi trên mặt hồ.", hành động nào của người được gắn cho chuồn chuồn?', 'khoác áo, dạo chơi', ['mặt hồ, đỏ tươi', 'chiếc áo, trên', 'nước, mặt hồ'], '"Khoác áo" và "dạo chơi" là từ ngữ chỉ hoạt động của con người dùng để tả chuồn chuồn.'],
    ['Trong câu "Dòng sông uốn mình ôm ấp lấy xóm làng xanh mát.", sự vật nào được nhân hóa?', 'Dòng sông', ['Xóm làng', 'Bến đò', 'Đám mây'], 'Dòng sông được gắn hành động tình cảm của con người là "ôm ấp" lấy xóm làng.'],
    ['Trong câu "Anh đèn bàn thức khuya cùng em ôn bài mỗi tối.", đồ vật nào được nhân hóa?', 'Chiếc đèn bàn', ['Quyển vở', 'Chiếc ghế', 'Cửa sổ'], 'Đèn bàn được gọi bằng "anh" và có hoạt động "thức khuya cùng em".'],
    ['Câu nào dưới đây KHÔNG sử dụng biện pháp nhân hóa?', 'Chiếc đồng hồ báo thức đặt trên bàn học màu xanh da trời.', ['Bác đồng hồ cần mẫn nhắc nhở mọi người làm việc đúng giờ.', 'Chị chổi rơm chăm chỉ quét sạch lá khô góc sân mỗi chiều.', 'Ông trăng tròn mỉm cười nhìn các em nhỏ rước đèn Trung thu.'], 'Câu đầu chỉ miêu tả vị trí và màu sắc thực tế của chiếc đồng hồ, không nhân hóa.'],
    ['Trong hai dòng thơ "Trâu ơi ta bảo trâu này / Trâu ra ngoài ruộng trâu cày với ta.", con trâu được nhân hóa bằng cách nào?', 'Trò chuyện, tâm tình trực tiếp với trâu như với người bạn', ['Đem so sánh trâu với chiếc máy cày lớn', 'Miêu tả màu da đen bóng của con trâu', 'Đếm số bước chân của trâu trên đồng ruộng'], 'Cách gọi "Trâu ơi" và xưng "ta – trâu" thể hiện sự trò chuyện thân mật như với người.'],
    ['Trong câu "Hàng phượng vĩ mặc áo hoa đỏ thắm tiễn học trò nghỉ hè.", những từ ngữ nào thể hiện phép nhân hóa?', 'mặc áo, tiễn', ['hoa đỏ, học trò', 'hàng phượng, nghỉ hè', 'đỏ thắm, mùa hè'], '"Mặc áo" và "tiễn" là hành động, tình cảm của con người được dùng cho hàng phượng.'],
    ['Trong câu "Nàng mây trắng thướt tha dạo bước ngang sườn núi.", từ gọi mây như gọi người là:', 'nàng', ['trắng', 'ngang', 'sườn núi'], 'Từ "nàng" là từ gọi người được dùng để nhân hóa đám mây trắng.'],
    ['Trong câu "Những búp sen hồng e ấp nép mình sau tán lá xanh.", từ nào chỉ tâm trạng, dáng vẻ con người được gắn cho búp sen?', 'e ấp, nép mình', ['búp sen, tán lá', 'hồng, xanh', 'những, sau'], '"E ấp" (ngại ngùng duyên dáng) và "nép mình" là cử chỉ con người dùng để tả búp sen.'],
    ['Trong câu "Chị tre chải tóc bên ao.", hình ảnh "chải tóc" gợi tả hoạt động tự nhiên nào của cây tre?', 'Cành lá tre mềm mại rủ xuống đung đưa soi bóng mặt ao', ['Cây tre tự cầm chiếc lược nhựa đứng trước gương', 'Người dân chặt cành tre đem phơi ngoài bờ ao', 'Mặt nước ao đang dâng cao ngập hết ngọn tre'], 'Cành lá tre rủ dài đung đưa trên mặt nước ao được nhân hóa thành dáng "chị tre chải tóc".'],
    ['Trong câu "Cậu dế mèn gảy đàn ca hát suốt đêm hè dưới gốc cỏ.", con vật được nhân hóa là:', 'dế mèn', ['gốc cỏ', 'đêm hè', 'cây đàn'], 'Dế mèn được gọi là "cậu" và có hoạt động nghệ thuật như người: "gảy đàn ca hát".'],
    ['Trong câu "Ngọn núi già khoác tấm chăn sương trắng muốt buổi bình minh.", sự vật nào được nhân hóa?', 'Ngọn núi', ['Buổi bình minh', 'Ánh nắng', 'Con đường'], 'Ngọn núi được gọi là "già" và có hành động "khoác tấm chăn sương".'],
    ['Trong câu "Con tàu vui sướng rẽ sóng trở về bến cảng thân thương.", từ nào chỉ cảm xúc con người được gắn cho con tàu?', 'vui sướng', ['rẽ sóng', 'trở về', 'bến cảng'], '"Vui sướng" là từ chỉ cảm xúc của con người được dùng nhân hóa con tàu.'],
    ['Trong câu "Bác nồi đồng sôi sùng sục hát khúc ca cơm chín.", đồ vật được nhân hóa là:', 'nồi đồng', ['bếp củi', 'hạt gạo', 'mâm cơm'], 'Nồi đồng được gọi là "bác" và biết "hát khúc ca cơm chín".'],
    ['Trong câu "Đàn kiến hành quân thẳng hàng qua chiếc cầu lá khô.", từ nào nhân hóa hoạt động đi lại của đàn kiến?', 'hành quân', ['thẳng hàng', 'chiếc cầu', 'lá khô'], '"Hành quân" là hoạt động của đoàn quân (con người) được dùng để tả đàn kiến đi theo hàng ngũ.'],
    ['Trong câu "Mầm cây vươn vai thức giấc đón tia nắng ấm đầu xuân.", có hai hoạt động nhân hóa nào?', 'vươn vai, thức giấc', ['đầu xuân, tia nắng', 'mầm cây, nắng ấm', 'ấm áp, đầu xuân'], '"Vươn vai" và "thức giấc" là cử chỉ con người dùng để tả mầm cây nhú lên.'],
    ['Trong câu "Cô trăng non e thẹn nấp sau rặng liễu.", sự vật được nhân hóa là:', 'trăng non', ['bầu trời', 'mặt hồ', 'ngôi nhà'], 'Vầng trăng đầu tháng được gọi là "cô trăng non" và có nét tính cách "e thẹn".'],
    ['Trong câu "Sóng biển nắm tay nhau chạy đuổi tít vào bãi cát.", cụm từ nhân hóa của sóng biển là:', 'nắm tay nhau chạy đuổi', ['vào bãi cát', 'biển xanh', 'ngoài khơi xa'], '"Nắm tay nhau chạy đuổi" tả những đợt sóng nối tiếp như các bạn nhỏ nô đùa.'],
    ['Trong câu "Cây cầu gỗ kiên nhẫn cõng từng chuyến xe qua suối.", từ ngữ nhân hóa cây cầu là:', 'kiên nhẫn cõng', ['cây cầu gỗ', 'từng chuyến xe', 'qua suối'], '"Kiên nhẫn" (tính nết) và "cõng" (hành động của người) nhân hóa cây cầu gỗ bền bỉ.'],
    ['Trong câu "Gà trống oai vệ đội vương miện đỏ đứng gáy gọi mặt trời.", chi tiết "oai vệ đội vương miện" tả bộ phận nào của gà trống?', 'Chiếc mào gà đỏ tươi trên đầu chú gà trống', ['Đôi chân có cựa sắc của gà trống', 'Cái mỏ vàng nhọn đang mổ thóc', 'Chùm lông đuôi cong màu đen nhánh'], 'Chiếc mào đỏ rực trên đầu gà trống được nhân hóa sinh động thành việc "oai vệ đội vương miện".'],

    // 3. Phân biệt 4 kiểu câu: câu kể, câu hỏi, câu cảm, câu khiến (24 câu)
    ['Câu dùng để kể, tả hoặc giới thiệu về sự vật, sự việc được gọi là câu gì?', 'Câu kể', ['Câu hỏi', 'Câu cảm', 'Câu khiến'], 'Câu kể dùng để kể sự việc, miêu tả đặc điểm hoặc nêu nhận định, thường kết thúc bằng dấu chấm.'],
    ['Câu dùng để bộc lộ cảm xúc (vui mừng, thán phục, ngạc nhiên, xót thương...) được gọi là câu gì?', 'Câu cảm', ['Câu kể', 'Câu hỏi', 'Câu khiến'], 'Câu cảm dùng để bộc lộ trực tiếp cảm xúc của người nói, cuối câu thường có dấu chấm than (!).'],
    ['Câu dùng để nêu yêu cầu, đề nghị, mong muốn hoặc khuyên bảo người khác làm một việc gì đó là câu gì?', 'Câu khiến (câu cầu khiến)', ['Câu kể', 'Câu hỏi', 'Câu cảm'], 'Câu khiến nêu yêu cầu, đề nghị, lời khuyên (thường có các từ: hãy, đừng, chớ, nên, phải... hoặc nhé, đi, nào).'],
    ['Câu "Đảo Trường Sa quanh năm rực nắng và lộng gió biển khơi." thuộc kiểu câu nào?', 'Câu kể', ['Câu cảm', 'Câu khiến', 'Câu hỏi'], 'Câu miêu tả đặc điểm thiên nhiên đảo Trường Sa và kết thúc bằng dấu chấm là câu kể.'],
    ['Câu "Chà, mô hình chiếc cầu treo của nhóm cậu vững chãi thật đấy!" thuộc kiểu câu nào?', 'Câu cảm', ['Câu khiến', 'Câu hỏi', 'Câu kể'], 'Câu có từ cảm thán "Chà", "thật đấy!" và dấu chấm than bộc lộ sự khen ngợi, thán phục.'],
    ['Câu "Các em đừng vứt vỏ chai nhựa xuống dòng suối nhé!" thuộc kiểu câu nào?', 'Câu khiến', ['Câu cảm', 'Câu kể', 'Câu hỏi'], 'Câu có từ cầu khiến "đừng... nhé!" nêu lời nhắc nhở bảo vệ dòng suối.'],
    ['Câu "Vì sao ngọn hải đăng lại phải xây ở vị trí cao trên đảo?" thuộc kiểu câu nào?', 'Câu hỏi', ['Câu kể', 'Câu cảm', 'Câu khiến'], 'Câu có từ nghi vấn "Vì sao" và dấu chấm hỏi cuối câu dùng để hỏi nguyên nhân.'],
    ['Những từ ngữ nào thường xuất hiện trong câu khiến (câu cầu khiến)?', 'hãy, đừng, chớ, nên, phải, đi, thôi, nào, nhé', ['ôi, chao ôi, trời ơi, biết bao, xiết bao', 'ai, gì, nào, sao, bao nhiêu, ở đâu', 'vì, nên, tuy, nhưng, mặc dù'], 'Các từ "hãy, đừng, chớ, nên, phải..." (đứng trước động từ) hoặc "đi, thôi, nào, nhé" (cuối câu) là dấu hiệu câu khiến.'],
    ['Những từ ngữ nào thường xuất hiện trong câu cảm?', 'ôi, chao ôi, a, quá, lắm, thật, biết bao', ['hãy, đừng, chớ, đề nghị, yêu cầu', 'bao giờ, lúc nào, mấy, tại sao', 'thứ nhất, thứ hai, cuối cùng'], 'Các từ cảm thán "ôi, chao ôi..." và từ chỉ mức độ cảm xúc "quá, lắm, biết bao..." là dấu hiệu câu cảm.'],
    ['Câu "A, mẹ đi công tác đã về rồi!" thuộc kiểu câu nào?', 'Câu cảm', ['Câu khiến', 'Câu hỏi', 'Câu kể'], 'Tiếng reo "A" đầu câu cùng dấu chấm than thể hiện niềm vui sướng khi thấy mẹ về (câu cảm).'],
    ['Câu "Cậu cho tớ xem chung quyển tập bản đồ Việt Nam với!" thuộc kiểu câu nào?', 'Câu khiến', ['Câu cảm', 'Câu kể', 'Câu hỏi'], 'Câu nêu lời đề nghị bạn cho xem chung sách nên là câu khiến.'],
    ['Câu "Chiều thứ Bảy này, câu lạc bộ Tin học tổ chức thi lắp ráp rô-bốt." thuộc kiểu câu nào?', 'Câu kể', ['Câu hỏi', 'Câu khiến', 'Câu cảm'], 'Câu thông báo, kể về kế hoạch hoạt động và kết thúc bằng dấu chấm là câu kể.'],
    ['Câu "Cây cầu Rồng ở thành phố Đà Nẵng phun lửa vào những tối cuối tuần nào?" thuộc kiểu câu gì?', 'Câu hỏi', ['Câu kể', 'Câu cảm', 'Câu khiến'], 'Câu có từ hỏi "nào?" ở cuối câu để tìm hiểu thời gian nên là câu hỏi.'],
    ['Câu "Chúng mình hãy cùng nhau trồng thêm một hàng hoa mười giờ dọc lối vào lớp đi!" là kiểu câu nào?', 'Câu khiến', ['Câu cảm', 'Câu kể', 'Câu hỏi'], 'Câu có từ "hãy... đi!" dùng để rủ, đề nghị các bạn cùng trồng hoa (câu khiến).'],
    ['Câu "Biết bao nhiêu giọt mồ hôi đã thấm xuống để làm nên hạt gạo trắng ngần!" là kiểu câu nào?', 'Câu cảm', ['Câu hỏi', 'Câu khiến', 'Câu kể'], 'Cụm cảm thán "Biết bao nhiêu..." và dấu chấm than bộc lộ niềm xúc động, trân trọng (câu cảm).'],
    ['Câu "Em chớ đọc sách ở nơi thiếu ánh sáng kẻo hại mắt." thuộc kiểu câu nào?', 'Câu khiến', ['Câu kể', 'Câu cảm', 'Câu hỏi'], 'Từ "chớ" nêu lời khuyên can, nhắc nhở giữ gìn thị lực nên đây là câu khiến (dù cuối câu dùng dấu chấm khi giọng khuyên nhẹ nhàng).'],
    ['Khi nêu lời yêu cầu, khuyên bảo với giọng nhẹ nhàng, cuối câu khiến có thể đặt dấu câu nào ngoài dấu chấm than?', 'Dấu chấm (.)', ['Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu hai chấm (:)'], 'Câu khiến nhẹ nhàng (ví dụ lời khuyên, hướng dẫn) có thể kết thúc bằng dấu chấm (.).'],
    ['Câu "Trời ơi, cơn gió lốc chiều qua mạnh quá!" dùng để làm gì?', 'Bộc lộ cảm xúc kinh ngạc trước sức mạnh của cơn gió lốc', ['Yêu cầu cơn gió lốc ngừng thổi ngay lập tức', 'Hỏi xem cơn gió lốc bắt đầu từ mấy giờ chiều', 'Giới thiệu định nghĩa khoa học về hiện tượng gió'], 'Câu cảm với "Trời ơi... quá!" dùng để bộc lộ cảm xúc ngạc nhiên, ấn tượng mạnh.'],
    ['Câu "Bác làm ơn chỉ giúp cháu đường ra bến tàu du lịch với ạ!" thuộc kiểu câu nào?', 'Câu khiến', ['Câu hỏi', 'Câu cảm', 'Câu kể'], 'Cụm "làm ơn chỉ giúp... với ạ!" nêu lời nhờ vả, đề nghị lịch sự nên là câu khiến.'],
    ['Câu "Làng gốm Bát Tràng nằm bên bờ sông Hồng đỏ nặng phù sa." thuộc kiểu câu nào?', 'Câu kể', ['Câu cảm', 'Câu khiến', 'Câu hỏi'], 'Câu giới thiệu vị trí địa lí của làng gốm Bát Tràng là câu kể.'],
    ['Câu "Khi nào đoàn thuyền đánh cá của ngư dân sẽ cập bến?" thuộc kiểu câu nào?', 'Câu hỏi', ['Câu khiến', 'Câu cảm', 'Câu kể'], 'Câu mở đầu bằng từ nghi vấn "Khi nào" và kết thúc bằng dấu (?) là câu hỏi.'],
    ['Câu "Ôi chao, đàn đom đóm lập lòe trong vườn đêm trông đẹp như muôn vì sao nhỏ!" là kiểu câu nào?', 'Câu cảm', ['Câu khiến', 'Câu hỏi', 'Câu kể'], 'Từ cảm thán "Ôi chao" và dấu (!) bộc lộ sự say mê trước vẻ đẹp đàn đom đóm (câu cảm).'],
    ['Câu "Các bạn nhớ mang theo mũ rộng vành khi đi dã ngoại nhé!" thuộc kiểu câu nào?', 'Câu khiến', ['Câu cảm', 'Câu hỏi', 'Câu kể'], 'Câu nhắc nhở, dặn dò có từ "nhớ... nhé!" thuộc kiểu câu khiến.'],
    ['Câu "Ai là người chỉ huy chiến thắng Bạch Đằng năm 938?" thuộc kiểu câu nào?', 'Câu hỏi', ['Câu kể', 'Câu khiến', 'Câu cảm'], 'Câu dùng từ nghi vấn "Ai" và dấu chấm hỏi để hỏi kiến thức lịch sử là câu hỏi.'],

    // 4. Mở rộng vốn từ Lớp 3 & Chính tả Lớp 3 (26 câu)
    ['Từ nào dưới đây thuộc chủ điểm "Sáng tạo" (chỉ những người nghiên cứu tìm ra kiến thức, phát minh mới)?', 'nhà khoa học', ['vận động viên', 'khán giả', 'hành khách'], '"Nhà khoa học" thuộc nhóm từ chỉ trí thức, người nghiên cứu và sáng tạo.'],
    ['Nhóm từ nào dưới đây thuộc chủ điểm "Nghệ thuật"?', 'họa sĩ, nhạc sĩ, diễn viên, điêu khắc', ['bác sĩ, dược sĩ, y tá, bệnh viện', 'thợ điện, thợ hàn, cầu cảng, máy kéo', 'thủ môn, trọng tài, sân cỏ, huy chương'], 'Các từ "họa sĩ, nhạc sĩ, diễn viên, điêu khắc" đều gắn với hoạt động và người làm nghệ thuật.'],
    ['Nhóm từ nào dưới đây thuộc chủ điểm "Thể thao"?', 'bơi lội, cầu lông, điền kinh, cờ vua', ['hội họa, ca kịch, múa rối, nhiếp ảnh', 'trồng rừng, thu hoạch, tưới tiêu, cày bừa', 'tiểu thuyết, truyện ngắn, đồng dao, ca dao'], '"Bơi lội, cầu lông, điền kinh, cờ vua" là tên các môn thể thao quen thuộc.'],
    ['Trong chủ điểm "Lễ hội", cần phân biệt hai từ "lễ" và "hội" như thế nào?', '"Lễ" là các nghi thức trang nghiêm tưởng nhớ, biết ơn; "hội" là phần vui chơi dân gian náo nhiệt', ['"Lễ" là đi du lịch biển; "hội" là ngồi học bài trong lớp', ['"Lễ" và "hội" đều chỉ việc đi mua sắm ở trung tâm thương mại'][0], '"Lễ" chỉ các môn thi chạy; "hội" chỉ việc đọc sách một mình'], 'Lễ hội truyền thống Việt Nam gồm phần Lễ trang nghiêm và phần Hội vui tươi gắn kết cộng đồng.'],
    ['Hoạt động nào dưới đây thường có trong phần "hội" của các lễ hội truyền thống Việt Nam?', 'Đua thuyền, kéo co, đấu vật, hát quan họ', ['Kiểm tra học kì môn Toán trên giấy', 'Họp phụ huynh đầu năm học ở lớp', 'Khám sức khỏe định kì tại trạm y tế'], 'Đua thuyền, kéo co, đấu vật, hát dân ca là những trò chơi, sinh hoạt văn hóa đặc sắc trong lễ hội.'],
    ['Từ nào dưới đây thuộc nhóm từ chỉ "Cộng đồng" (những người cùng chung sống, gắn bó giúp đỡ nhau)?', 'đồng bào', ['bàn phím', 'ngọn tháp', 'viên phấn'], '"Đồng bào" chỉ những người cùng chung một đất nước, cội nguồn, gắn bó trong cộng đồng dân tộc.'],
    ['Từ nào dưới đây cùng nghĩa với từ "Tổ quốc"?', 'giang sơn (đất nước)', ['thôn xóm', 'khu phố', 'công viên'], '"Giang sơn" và "đất nước" đều là từ cùng nghĩa với "Tổ quốc".'],
    ['Dân tộc Việt Nam có tất cả bao nhiêu dân tộc anh em cùng chung sống đoàn kết?', '54 dân tộc anh em', ['34 dân tộc anh em', '45 dân tộc anh em', '63 dân tộc anh em'], 'Đại gia đình các dân tộc Việt Nam gồm 54 dân tộc anh em đoàn kết gắn bó.'],
    ['Cách viết hoa tên địa lí nào dưới đây ĐÚNG quy tắc chính tả Lớp 3?', 'thành phố Hồ Chí Minh', ['Thành Phố hồ chí minh', 'thành phố Hồ chí Minh', 'thành Phố Hồ Chí minh'], 'Danh từ chung "thành phố" viết thường, tên riêng "Hồ Chí Minh" viết hoa chữ cái đầu mỗi tiếng.'],
    ['Cách viết tên dãy núi nổi tiếng miền Trung nào dưới đây đúng chính tả?', 'dãy Trường Sơn', ['dãy trường sơn', 'Dãy trường Sơn', 'dãy Trường sơn'], 'Danh từ chung "dãy" viết thường, tên riêng "Trường Sơn" viết hoa chữ cái đầu mỗi tiếng.'],
    ['Cách viết tên quần đảo thiêng liêng của Tổ quốc nào dưới đây đúng chính tả?', 'quần đảo Trường Sa', ['quần đảo trường sa', 'Quần Đảo trường Sa', 'quần đảo Trường sa'], 'Viết hoa chữ cái đầu mỗi tiếng của tên riêng địa lí: Trường Sa.'],
    ['Từ nào dưới đây viết đúng chính tả cặp âm đầu "l/n"?', 'lung linh', ['nung ninh', 'lung ninh', 'nung linh'], '"Lung linh" là từ láy âm đầu "l" tả ánh sáng đẹp phản chiếu huyền ảo.'],
    ['Từ nào dưới đây viết đúng chính tả cặp âm đầu "s/x" khi khen thành tích vượt trội?', 'xuất sắc', ['suất sắc', 'xuất xắc', 'suất xắc'], '"Xuất" (vượt trội) viết âm "x", "sắc" (đặc sắc) viết âm "s": xuất sắc.'],
    ['Từ nào dưới đây viết đúng chính tả cặp âm đầu "s/x" chỉ việc sắp xếp lại cho đúng, tốt hơn?', 'sửa sang', ['xửa xang', 'sửa xang', 'xửa sang'], 'Cả hai tiếng trong từ "sửa sang" đều viết bằng âm đầu "s".'],
    ['Từ nào dưới đây viết đúng chính tả cặp âm đầu "tr/ch" chỉ tấm lòng ngay thẳng, thật thà?', 'chân thành', ['trân thành', 'chân thàn', 'trân thàn'], 'Tấm lòng thật thà, ngay thẳng viết là "chân thành" (khác với "trân trọng" viết "tr").'],
    ['Từ nào dưới đây viết đúng chính tả cặp âm đầu "tr/ch" chỉ thái độ quý trọng, nâng niu?', 'trân trọng', ['chân trọng', 'trân chọng', 'chân chọng'], '"Trân trọng" có cả hai tiếng đều viết bằng âm đầu "tr".'],
    ['Từ nào dưới đây viết đúng chính tả phân biệt "r/d/gi" khi tả sắc hoa tươi sáng nổi bật?', 'rực rỡ', ['dực dỡ', 'giực giỡ', 'rực dỡ'], 'Từ láy tả màu sắc tươi sáng nổi bật viết bằng âm "r" và thanh ngã ở "rỡ": rực rỡ.'],
    ['Từ nào dưới đây viết đúng chính tả phân biệt "r/d/gi" chỉ tính tình hiền lành, êm ái?', 'dịu dàng', ['rịu ràng', 'giịu giàng', 'dịu giàng'], '"Dịu dàng" là từ láy có cả hai tiếng bắt đầu bằng âm "d".'],
    ['Từ nào dưới đây viết đúng chính tả phân biệt "r/d/gi" chỉ việc gìn giữ cho sạch, bền lâu?', 'giữ gìn', ['dữ dìn', 'rữ rìn', 'dữ gìn'], 'Cả hai tiếng "giữ" và "gìn" đều viết bằng âm đầu "gi".'],
    ['Từ nào dưới đây viết đúng chính tả dấu hỏi / dấu ngã khi tả cảnh vật xinh tươi?', 'đẹp đẽ', ['đẹp đẻ', 'đẹt đẽ', 'đẹp để'], 'Từ láy "đẹp đẽ" có tiếng "đẽ" mang dấu ngã.'],
    ['Từ nào dưới đây viết đúng chính tả dấu hỏi / dấu ngã chỉ tinh thần không lùi bước trước gian khó?', 'bền bỉ', ['bền bĩ', 'bềnh bỉ', 'bền bỉ'], 'Trong từ "bền bỉ", tiếng "bỉ" mang dấu hỏi.'],
    ['Từ nào dưới đây viết đúng chính tả vần "oăn/oăng" chỉ con đường đèo nhiều khúc cua gấp?', 'ngoằn ngoèo', ['ngoằng ngoèo', 'ngằn ngoèo', 'ngoằn ngèo'], '"Ngoằn ngoèo" viết với âm đầu "ng", vần "oăn" ở tiếng đầu và "oeo" ở tiếng sau.'],
    ['Từ nào dưới đây viết đúng chính tả vần "uân/uâng" chỉ cảm xúc bâng khuâng lưu luyến?', 'bâng khuâng', ['bâng khuân', 'bân khuâng', 'bân khuân'], '"Bâng khuâng" có cả hai tiếng kết thúc bằng âm cuối "ng" ("âng" và "uâng").'],
    ['Từ nào dưới đây chỉ người sáng tác ra các bản nhạc, bài hát?', 'nhạc sĩ', ['ca sĩ', 'kiến trúc sư', 'thợ mộc'], 'Nhạc sĩ là người sáng tác tác phẩm âm nhạc (còn ca sĩ là người biểu diễn bài hát).'],
    ['Trong chủ điểm "Bầu trời và mặt đất", hiện tượng nước từ mây rơi xuống giúp cây cối tốt tươi là:', 'mưa rào', ['khói bếp', 'bụi phấn', 'bóng râm'], 'Mưa rào cung cấp nước ngọt từ bầu trời xuống mặt đất nuôi dưỡng cây trồng.'],
    ['Đồ dùng nào trong thư viện hoặc góc học tập giúp em tra cứu chính xác nghĩa của từ tiếng Việt khó?', 'Từ điển tiếng Việt', ['Thước đo góc', 'Bản đồ giao thông', 'Máy tính bỏ túi'], 'Từ điển tiếng Việt sắp xếp mục từ theo bảng chữ cái để giải nghĩa từ chính xác.']
  ]

  for (const [q, ans, wr, exp] of easyBank) {
    if (col.count('easy') >= TARGET_NEW) break
    col.add('easy', q, ans, wr, exp)
  }

  // ============================================================================
  // MEDIUM — Thông hiểu: các kiểu so sánh (sự vật/âm thanh/hoạt động, ngang bằng/hơn kém);
  // 3 cách nhân hóa; bộ phận Khi nào / Ở đâu / Vì sao / Để làm gì / Bằng gì; dấu hai chấm,
  // gạch ngang, ngoặc kép & từ cùng nghĩa - trái nghĩa Lớp 3
  // ============================================================================
  const mediumBank: readonly QA[] = [
    // 1. Các kiểu so sánh Lớp 3 (24 câu)
    ['Câu "Tiếng đàn tơ-rưng thánh thót như tiếng suối reo giữa rừng Tây Nguyên." thuộc kiểu so sánh nào?', 'So sánh âm thanh với âm thanh', ['So sánh sự vật với con người', 'So sánh hoạt động với hoạt động', 'So sánh kích thước hơn kém'], '"Tiếng đàn tơ-rưng" và "tiếng suối reo" đều là âm thanh được đối chiếu qua từ "như".'],
    ['Câu "Chú sóc phóng từ cành này sang cành khác nhanh như chớp." thuộc kiểu so sánh nào?', 'So sánh hoạt động với hoạt động (về tốc độ)', ['So sánh âm thanh với âm thanh', 'So sánh màu sắc với màu sắc', 'So sánh hai đồ dùng học tập'], 'Hoạt động "phóng nhanh" của chú sóc được so sánh với ánh "chớp" lóe lên.'],
    ['Câu "Những trái bưởi chín vàng treo lủng lẳng trên cành như những chiếc đèn lồng tròn trịa." thuộc kiểu so sánh nào?', 'So sánh sự vật với sự vật', ['So sánh âm thanh với âm thanh', 'So sánh hoạt động với hoạt động', 'So sánh không ngang bằng'], 'Hai sự vật có nét giống nhau về hình dáng, màu sắc là "trái bưởi chín" và "chiếc đèn lồng" được so sánh với nhau.'],
    ['Câu nào dưới đây sử dụng phép so sánh KHÔNG ngang bằng (so sánh hơn kém)?', 'Tình mẹ thương con sâu nặng hơn biển cả mênh mông.', ['Mặt hồ Tây buổi sớm mờ sương như bức tranh thủy mặc.', 'Hạt sương đọng trên lá non trong vắt tựa pha lê.', 'Cánh đồng lúa chín trải rộng như tấm thảm vàng.'], 'Từ "hơn" biểu thị phép so sánh không ngang bằng để tôn vinh tình mẹ bao la.'],
    ['Câu nào dưới đây sử dụng phép so sánh ngang bằng?', 'Tàu dừa xanh mướt xòe ra như những chiếc lược khổng lồ chải vào mây trắng.', ['Đường đèo vượt núi hôm nay bằng phẳng hơn con đường đất năm xưa.', 'Không nơi nào ấm áp và thân thuộc bằng ngôi nhà của mình.', 'Đêm rằm tháng Tám trăng sáng hơn những đêm đầu tháng.'], 'Từ "như" biểu thị phép so sánh ngang bằng giữa tàu dừa và chiếc lược khổng lồ.'],
    ['Trong hai dòng thơ "Qua cầu tre lắt lẻo / Chẳng bằng đường quê anh.", từ ngữ nào chỉ phép so sánh không ngang bằng?', 'chẳng bằng', ['qua cầu', 'lắt lẻo', 'quê anh'], 'Cụm từ "chẳng bằng" là từ so sánh không ngang bằng.'],
    ['Câu "Con trâu đen khỏe mạnh cày bừa nhanh như một chiếc máy kéo dẻo dai trên ruộng sâu." so sánh về phương diện nào?', 'Hoạt động cày bừa khỏe và nhanh', ['Tiếng kêu của con trâu', 'Màu sắc của đồng lúa', 'Độ sâu của dòng sông'], 'Câu đối chiếu hoạt động "cày bừa nhanh" của con trâu với chiếc máy kéo.'],
    ['Câu "Tiếng trống trường ngày khai giảng giòn giã như lời giục giã bước chân học trò." thuộc kiểu so sánh nào?', 'So sánh âm thanh với âm thanh', ['So sánh hình khối với hình khối', 'So sánh chiều cao hơn kém', 'So sánh màu sắc với màu sắc'], '"Tiếng trống trường" và "lời giục giã" đều là âm thanh vang lên đầy phấn chấn.'],
    ['Trong câu "Mái tóc đen dài của chị Thảo mượt mà tựa dòng suối nhỏ.", phương diện (đặc điểm chung) để so sánh là từ nào?', 'mượt mà', ['mái tóc', 'chị Thảo', 'nhỏ'], 'Từ chỉ đặc điểm "mượt mà" là nét tương đồng gắn kết mái tóc dài với dòng suối.'],
    ['Câu nào dưới đây so sánh hoạt động với hoạt động?', 'Đàn cá chuồn lao vút lên khỏi mặt sóng như những mũi tên bạc bay trên biển.', ['Bãi cát đảo Cô Tô trắng mịn như bột ngọc trai.', 'Mặt nước vịnh Hạ Long xanh ngọc bích như tấm gương lớn.', 'Ngọn hải đăng đứng sừng sững như người lính gác biển.'], 'Hoạt động "lao vút lên khỏi mặt sóng" của cá chuồn được so sánh với "mũi tên bạc bay".'],
    ['Câu nào dưới đây so sánh sự vật với con người?', 'Cây bàng cổ thụ đầu sân đứng trầm mặc như một người ông hiền từ che chở đàn cháu.', ['Lá bàng mùa thu đỏ thẫm như chiếc quạt nan sơn son.', 'Quả bàng chín vàng ươm thơm dịu dưới nắng chiều.', 'Cành bàng vươn ngang mặt sân gạch đỏ của trường em.'], 'Cây bàng (sự vật) được so sánh trực tiếp với "một người ông hiền từ" (con người).'],
    ['Trong khổ thơ "Công cha như núi ngất trời / Nghĩa mẹ như nước ở ngoài Biển Đông.", tác giả dùng kiểu so sánh gì?', 'So sánh ngang bằng (dùng từ "như") giữa cái trừu tượng với thiên nhiên rộng lớn', ['So sánh âm thanh của núi với tiếng sóng biển', 'So sánh kích thước của ngọn núi với mặt biển', 'Không sử dụng phép so sánh nào cả'], 'Công cha, nghĩa mẹ (tình cảm thiêng liêng) được so sánh với "núi ngất trời" và "nước Biển Đông" để thấy sự vĩ đại.'],
    ['Trong câu "Giọng hót của chim họa mi trong vắt như chuỗi chuông ngân buổi sớm.", hai đối tượng được so sánh thuộc loại nào?', 'Hai âm thanh trong trẻo, ngân vang', ['Hai đồ vật bằng đồng', 'Hai loài chim rừng', 'Hai ngọn đồi xanh'], '"Giọng hót chim họa mi" và "chuỗi chuông ngân" đều là âm thanh đẹp.'],
    ['Trong câu "Cánh buồm nâu no gió phồng căng như ngực người lực sĩ vượt trùng khơi.", cái gì được so sánh với ngực người lực sĩ?', 'Cánh buồm nâu no gió phồng căng', ['Con sóng ngoài trùng khơi', 'Bến cảng lúc bình minh', 'Đàn hải âu bay theo tàu'], 'Cánh buồm căng gió đầy sức mạnh được ví với ngực người lực sĩ.'],
    ['Chọn vế câu phù hợp để hoàn thành phép so sánh âm thanh: "Tiếng mưa rơi rả rích trên mái lá như ..."', 'tiếng thì thầm trò chuyện của đêm khuya.', ['những hạt ngọc tròn trong suốt trên lá.', 'tấm màn mỏng giăng trắng cả khu vườn.', 'làm mát dịu cả bầu không khí oi bức.'], 'Để so sánh với âm thanh "tiếng mưa rơi", vế sau cần là một âm thanh tương ứng: "tiếng thì thầm trò chuyện".'],
    ['Chọn vế câu phù hợp để hoàn thành phép so sánh hoạt động: "Chiếc diều giấy chao nghiêng trên nền trời chiều như ..."', 'cánh chim én đang lượn vòng đón gió.', ['được dán bằng giấy màu xanh lam rất khéo.', 'có gắn chiếc sáo trúc nhỏ ở phía đầu diều.', 'sợi dây cước dài nối xuống tay anh Tuấn.'], 'Hoạt động "chao nghiêng" của diều được đối chiếu với hoạt động "cánh chim én đang lượn vòng".'],
    ['Trong câu "Đèn đường phố thị đêm hội sáng chẳng kém gì ban ngày.", từ ngữ chỉ quan hệ so sánh là:', 'chẳng kém gì', ['đèn đường', 'đêm hội', 'ban ngày'], '"Chẳng kém gì" là cụm từ nối biểu thị mức độ so sánh.'],
    ['Trong câu "Chiếc cầu dây văng mới khánh thành trông thanh thoát như cây đàn hạc khổng lồ giữa trời xanh.", phương diện so sánh là:', 'thanh thoát', ['khánh thành', 'dây văng', 'giữa trời'], 'Tính từ "thanh thoát" nêu đặc điểm dáng vẻ chung giữa chiếc cầu dây văng và cây đàn hạc.'],
    ['Trong câu "Con đường nhựa phẳng lì chạy dài như một dải băng xám nối đảo nhỏ với đất liền.", hai sự vật được so sánh là:', 'Con đường nhựa và dải băng xám', ['Đảo nhỏ và đất liền', 'Con đường nhựa và đất liền', 'Dải băng xám và mặt biển'], 'Con đường nhựa được so sánh về hình dáng thẳng dài với một dải băng xám.'],
    ['Câu nào dưới đây có cả hai vế đều sử dụng phép so sánh?', 'Mặt biển êm như tờ giấy lụa, còn bầu trời trong tựa pha lê.', ['Mặt biển buổi sớm êm ả và bầu trời cao rộng mênh mông.', 'Gió biển thổi mát rượi làm hàng dừa nghiêng mình soi bóng.', 'Những con thuyền nối đuôi nhau ra khơi khi mặt trời vừa mọc.'], 'Vế 1 có "êm như tờ giấy lụa", vế 2 có "trong tựa pha lê" — cả hai vế đều có phép so sánh.'],
    ['Trong câu "Tháp Rùa cổ kính soi bóng giữa hồ Gươm như viên ngọc quý giữa lòng Thủ đô.", Tháp Rùa được ví với gì?', 'Viên ngọc quý giữa lòng Thủ đô', ['Cây cầu Thê Húc màu đỏ', 'Hàng liễu rủ ven bờ hồ', 'Bầu trời mùa thu Hà Nội'], 'Từ "như" so sánh Tháp Rùa giữa hồ Gươm với viên ngọc quý.'],
    ['Trong câu "Lời ru của bà êm ái hơn mọi bản nhạc du dương trên đời.", đây là kiểu so sánh nào?', 'So sánh không ngang bằng (dùng từ "hơn")', ['So sánh ngang bằng (dùng từ "như")', 'Nhân hóa bằng cách gọi vật như người', 'Đặt câu hỏi để tìm thông tin'], 'Từ "hơn" khẳng định vẻ đẹp ấm áp vô song của lời bà ru.'],
    ['Trong câu "Những bông hoa ban trắng nở bung trên sườn đồi như đàn bướm trắng đậu kín cành.", nét tương đồng giữa hai sự vật là:', 'Màu trắng tinh khôi và hình dáng cánh xòe mỏng manh trên cành', ['Tiếng kêu râm ran suốt trưa mùa hạ', 'Hương vị chua ngọt của trái cây rừng', 'Độ cứng chắc của thân gỗ lâu năm'], 'Cánh hoa ban trắng xòe mỏng đậu đầy cành rất giống hình ảnh đàn bướm trắng.'],
    ['Trong câu "Sức đoàn kết của tập thể lớp bền chặt như bó đũa không gì bẻ gãy nổi.", tác giả dùng hình ảnh cụ thể nào để so sánh với sức đoàn kết?', 'Bó đũa bền chặt không gì bẻ gãy nổi', ['Một chiếc đũa lẻ loi trên bàn', 'Tấm bảng đen treo ở đầu lớp', 'Quyển sổ đầu bài trên bàn giáo viên'], 'Hình ảnh "bó đũa" cụ thể hóa sức mạnh không thể khuất phục của tinh thần đoàn kết.'],

    // 2. Ba cách nhân hóa chuẩn SGK Lớp 3 (24 câu)
    [
      'Trong câu "Chú chim sâu nhanh nhảu bắt sâu giúp bác bắp cải xanh.", tác giả đã dùng những cách nhân hóa nào?',
      'Gọi vật bằng từ gọi người ("chú, bác") và tả vật bằng từ chỉ tính chất, hoạt động của người ("nhanh nhảu, giúp")',
      [
        'Chỉ sử dụng phép so sánh ngang bằng với từ "như"',
        'Chỉ liệt kê tên các loài cây rau có trong khu vườn',
        'Chỉ đặt câu hỏi về nơi sinh sống của chim sâu'
      ],
      'Câu kết hợp hai cách nhân hóa: gọi bằng "chú, bác" và tả bằng "nhanh nhảu, giúp".'
    ],
    [
      'Câu "Khăn quàng ơi, sáng mai lại cùng tớ tung tăng đến trường nhé!" sử dụng cách nhân hóa nào là chủ yếu?',
      'Trò chuyện, xưng hô thân mật với đồ vật như với người bạn ("Khăn quàng ơi... cùng tớ... nhé!")',
      [
        'So sánh chiếc khăn quàng đỏ với bông hoa phượng vĩ',
        'Dùng dấu hai chấm để liệt kê các đồ dùng học tập',
        'Miêu tả kích thước chiều dài thực tế của khăn quàng'
      ],
      'Gọi "Khăn quàng ơi" và xưng "tớ" là cách nhân hóa trò chuyện trực tiếp với vật như với người.'
    ],
    [
      'Câu "Mây đen kéo nhau ùa tới, hối hả giăng kín cả bầu trời chiều." dùng cách nhân hóa nào?',
      'Tả sự vật bằng những từ ngữ chỉ hoạt động, trạng thái của con người ("kéo nhau, hối hả")',
      [
        'Gọi sự vật bằng các danh từ xưng hô chú, bác, cô, dì',
        'Trò chuyện xưng hô "ta – mình" trực tiếp với đám mây',
        'So sánh đám mây đen với chiếc chăn bông xám'
      ],
      'Câu không dùng từ gọi người (ông, bác, chị...) mà dùng động từ, tính từ của người "kéo nhau, hối hả".'
    ],
    [
      'Trong câu "Ông sấm vỗ tay cười vang làm cô mây giật mình đánh rơi những giọt mưa mát lạnh.", có mấy sự vật được gọi bằng từ gọi người?',
      '2 sự vật: sấm ("ông sấm") và mây ("cô mây")',
      ['Chỉ 1 sự vật duy nhất là giọt mưa', '3 sự vật gồm sấm, mây và mặt đất', 'Không có sự vật nào được gọi như người'],
      'Sấm được gọi là "ông" và mây được gọi là "cô", kèm các hành động "vỗ tay cười, giật mình đánh rơi".'
    ],
    [
      'Câu thơ "Núi cao chi lắm núi ơi / Núi che mặt trời chẳng thấy người thương!" (Ca dao) dùng cách nhân hóa nào nổi bật nhất?',
      'Trò chuyện, tâm tình với núi như với một con người ("núi ơi")',
      [
        'So sánh ngọn núi cao với đám mây trắng trên trời',
        'Gọi ngọn núi bằng các từ chú, bác, anh, chị',
        'Miêu tả các loại cây gỗ quý mọc trên sườn núi'
      ],
      'Tiếng gọi tha thiết "núi ơi" thể hiện cách nhân hóa trò chuyện trực tiếp với thiên nhiên.'
    ],
    [
      'Trong câu "Những cô cúc trắng mặc váy xòe tinh khôi khiêu vũ trong nắng thu.", từ ngữ nào tả hoạt động và trang phục như người?',
      'mặc váy xòe, khiêu vũ',
      ['những, trong', 'cúc trắng, nắng thu', 'tinh khôi, mùa thu'],
      'Ngoài từ gọi "cô", tác giả dùng "mặc váy xòe" và "khiêu vũ" để tả hoa cúc lung linh trước gió.'
    ],
    [
      'Trong câu "Cây bàng già trầm tư đứng nghe lũ học trò ríu rít kể chuyện dưới gốc.", từ nào chỉ tâm trạng/tư thế suy nghĩ của con người được gắn cho cây bàng?',
      'trầm tư, đứng nghe',
      ['cây bàng, dưới gốc', 'lũ học trò, kể chuyện', 'ríu rít, dưới'],
      '"Trầm tư" và "đứng nghe" là trạng thái tâm lí, hành động của người được gắn cho cây bàng (còn "lũ học trò kể chuyện" vốn là con người).'
    ],
    [
      'Chọn câu có sử dụng cách nhân hóa "gọi vật bằng từ dùng để gọi người":',
      'Bác gấu đen tốt bụng chỉ đường cho chú thỏ trắng về bìa rừng.',
      [
        'Con gấu đen có bộ lông dày sống trong khu rừng thông lớn.',
        'Đàn thỏ trắng chạy nhanh như gió qua thảm cỏ xanh non.',
        'Khu rừng mùa xuân rộn rã tiếng chim hót và tiếng suối chảy.'
      ],
      'Gấu được gọi là "bác", thỏ được gọi là "chú" và có tính cách, hành động như người ("tốt bụng chỉ đường").'
    ],
    [
      'Chọn câu có sử dụng cách nhân hóa "trò chuyện, xưng hô với vật như với người":',
      'Suối nhỏ ơi, bạn chảy đi đâu mà ngày đêm rộn rã thế?',
      [
        'Dòng suối nhỏ chảy róc rách qua những tảng đá cuội nhẵn bóng.',
        'Nước suối đầu nguồn trong vắt như tấm kính pha lê.',
        'Hai bên bờ suối mọc rất nhiều khóm dương xỉ xanh mướt.'
      ],
      'Cách gọi "Suối nhỏ ơi" và xưng hô "bạn" thể hiện lời trò chuyện thân mật trực tiếp với dòng suối.'
    ],
    [
      'Chọn câu có sử dụng cách nhân hóa "tả vật bằng từ ngữ chỉ hoạt động, tính chất của người" (mà không dùng từ ông, bà, chú, chị...):',
      'Những ngọn sóng tinh nghịch rượt đuổi nhau tung bọt trắng xóa dọc bờ đảo.',
      [
        'Chị gió xuân nhẹ nhàng lướt qua cánh đồng lúa đương thì con gái.',
        'Ông mặt trời đỏ rực từ từ nhô lên khỏi đường chân trời.',
        'Nước biển vùng đảo Phú Quốc trong xanh nhìn rõ tận đáy cát.'
      ],
      'Câu dùng tính từ "tinh nghịch" và động từ "rượt đuổi nhau" của con người cho ngọn sóng mà không cần từ xưng hô.'
    ],
    [
      'Trong khổ thơ "Đồng làng vương chút heo may / Mầm cây tỉnh giấc, vườn đầy tiếng chim." (Tố Hữu), hình ảnh nhân hóa là:',
      'Mầm cây tỉnh giấc',
      ['Đồng làng heo may', 'Vườn đầy tiếng chim', 'Chút gió mùa thu'],
      'Sự nảy mầm của cây được nhân hóa tinh tế bằng hành động của con người: "tỉnh giấc".'
    ],
    [
      'Trong câu "Chiếc bút chì hãnh diện khoe nét vẽ thẳng tắp bên anh thước kẻ ngay thẳng.", những đồ vật nào được nhân hóa?',
      'Chiếc bút chì và chiếc thước kẻ',
      ['Chỉ riêng chiếc bút chì', 'Chỉ riêng trang giấy vẽ', 'Cái bàn học và chiếc cặp'],
      'Bút chì biết "hãnh diện khoe", thước kẻ được gọi là "anh" và có tính cách "ngay thẳng".'
    ],
    [
      'Trong câu "Bến cảng thức dậy rộn ràng đón những đoàn tàu chở đầy nắng gió trở về.", từ ngữ nhân hóa bến cảng là:',
      'thức dậy, đón',
      ['bến cảng, đoàn tàu', 'chở đầy, nắng gió', 'những, trở về'],
      'Bến cảng buổi sớm nhộn nhịp được tả bằng hoạt động con người: "thức dậy" và "đón" tàu về.'
    ],
    [
      'Trong câu "Đèn giao thông kiên nhẫn đứng ở ngã tư nhắc mọi người đi lại trật tự.", đèn giao thông được gắn phẩm chất và việc làm nào của người?',
      'kiên nhẫn đứng, nhắc',
      ['ngã tư, trật tự', 'mọi người, đi lại', 'đèn giao thông, ở'],
      '"Kiên nhẫn" và "nhắc" làm chiếc đèn giao thông hiện lên như một người hướng dẫn tận tụy.'
    ],
    [
      'Trong câu "Gió chiều thì thầm kể cho rặng dừa nghe câu chuyện của đại dương xa xôi.", có hai sự vật nào tham gia cuộc trò chuyện nhân hóa?',
      'Gió chiều (người kể) và rặng dừa (người nghe)',
      ['Bãi cát trắng và vỏ ốc nhỏ', 'Chiếc thuyền thúng và mái chèo', 'Ngọn núi cao và đám sương mù'],
      'Gió chiều "thì thầm kể" còn rặng dừa lắng "nghe" câu chuyện đại dương.'
    ],
    [
      'Trong hai dòng thơ "Bờ tre ríu rít tiếng chim / Rồi dặt dìu gió nói tìm hương sen.", từ nào nhân hóa hoạt động của gió?',
      'nói, tìm',
      ['bờ tre, hương sen', 'ríu rít, tiếng chim', 'dặt dìu, rồi'],
      'Gió biết "nói" và biết "tìm" hương sen như một con người tinh tế yêu cái đẹp.'
    ],
    [
      'Trong câu "Chị sao Hôm dịu dàng thắp ngọn nến bạc đầu tiên trên bầu trời chạng vạng.", hình ảnh "ngọn nến bạc" gắn với hành động nhân hóa nào?',
      'Chị sao Hôm dịu dàng thắp sáng',
      ['Đám mây đen che khuất mặt trăng', 'Cơn mưa chiều rơi xuống cánh đồng', 'Đàn chim chiều bay về tổ ấm'],
      'Ngôi sao Hôm được gọi bằng "chị", mang vẻ "dịu dàng" và hành động "thắp" ánh sáng trên trời chiều.'
    ],
    [
      'Trong câu "Đôi bờ đê dang rộng vòng tay chở che cho xóm nhỏ vượt qua mùa nước nổi.", hình ảnh nhân hóa làm nổi bật vai trò gì của con đê?',
      'Bảo vệ, ngăn lũ giữ bình yên cho xóm làng như vòng tay người mẹ chở che',
      ['Làm đường đua xe đạp cho các vận động viên chuyên nghiệp', 'Chia cắt hai xóm nhỏ không cho mọi người sang thăm nhau', 'Chứa nước mưa để nuôi cá cảnh trên mặt đê'],
      'Hình ảnh nhân hóa "dang rộng vòng tay chở che" ca ngợi công lao giữ làng ngăn lũ của đê điều.'
    ],
    [
      'Trong câu "Cơn mưa rào vội vã ghé thăm khu vườn rồi lại tất tả chạy đi nhường chỗ cho cầu vồng.", cơn mưa được tả với tính cách thế nào?',
      'Khẩn trương, nhanh đến nhanh đi ("vội vã ghé thăm, tất tả chạy đi")',
      ['Chậm chạp kéo dài suốt cả tháng mùa đông', 'Buồn bã nằm yên một chỗ không nhúc nhích', 'Nhút nhát không dám chạm vào tán lá cây'],
      'Đúng đặc trưng mưa rào mùa hạ đến nhanh tạnh nhanh, tác giả nhân hóa bằng "vội vã, tất tả".'
    ],
    [
      'Trong câu "Đàn gà trống thi nhau dõng dạc báo thức khắp thôn trên xóm dưới.", từ nào chỉ giọng nói của con người dùng cho gà trống?',
      'dõng dạc, báo thức',
      ['thôn trên, xóm dưới', 'đàn gà, khắp', 'trống, nhau'],
      '"Dõng dạc" (giọng to, rõ, đĩnh đạc) và "báo thức" nhân hóa tiếng gáy sáng của đàn gà trống.'
    ],
    [
      'Trong câu "Lúa chiêm nép ở đầu bờ / Hễ nghe tiếng sấm phất cờ mà lên." (Ca dao), hành động nhân hóa của cây lúa là:',
      'nép, nghe, phất cờ mà lên',
      ['đầu bờ, tiếng sấm', 'lúa chiêm, hễ', 'tiếng sấm, đầu bờ'],
      'Cây lúa mùa xuân được nhân hóa như chiến sĩ nhỏ: đứng "nép", lắng "nghe" sấm rồi "phất cờ" vươn cao.'
    ],
    [
      'Trong câu "Bạn sách giáo khoa luôn mở rộng tấm lòng chia sẻ bao điều hay cho người đọc chăm chỉ.", sách giáo khoa được nhân hóa qua những cách nào?',
      'Gọi bằng "bạn" và tả bằng phẩm chất con người "mở rộng tấm lòng chia sẻ"',
      ['Chỉ dùng phép so sánh không ngang bằng với từ "hơn"', 'Chỉ liệt kê số trang và khổ giấy in sách', 'Trò chuyện trực tiếp bằng đại từ "ơi" ở đầu câu'],
      'Sách vừa được gọi bằng "bạn" vừa có cử chỉ hào phóng "mở rộng tấm lòng chia sẻ".'
    ],
    [
      'Trong câu "Chiếc lá bàng cuối đông lưu luyến chào cành mẹ trước khi chao mình xuống đất.", từ nào chỉ tình cảm gắn bó của con người?',
      'lưu luyến chào (và gọi cành là "cành mẹ")',
      ['cuối đông, xuống đất', 'chiếc lá bàng, trước khi', 'chao mình, cuối đông'],
      '"Lưu luyến chào" và cách gọi "cành mẹ" thổi tâm hồn quyến luyến vào khoảnh khắc lá rụng.'
    ],
    [
      'Câu nào dưới đây kết hợp CẢ phép nhân hóa VÀ phép so sánh trong cùng một câu văn?',
      'Chú trăng rằm mỉm cười hiền hậu, tròn vành vạnh như chiếc mâm vàng treo giữa mây thu.',
      [
        'Đêm rằm Trung thu, trăng tròn vành vạnh chiếu sáng khắp sân đình.',
        'Trăng rằm tháng Tám sáng vằng vặc như chiếc gương bạc khổng lồ.',
        'Ông trăng rằm hiền từ cúi nhìn đàn em nhỏ múa hát dưới sân.'
      ],
      'Câu vừa có nhân hóa ("Chú trăng rằm mỉm cười hiền hậu") vừa có so sánh ("như chiếc mâm vàng").'
    ],

    // 3. Bộ phận câu trả lời Khi nào? Ở đâu? Vì sao? Để làm gì? Bằng gì? (26 câu)
    ['Trong câu "Vì cơn bão đêm qua làm gãy nhịp cầu tre, dân đảo đã cùng nhau dựng cây cầu gỗ mới.", bộ phận "Vì cơn bão đêm qua làm gãy nhịp cầu tre" trả lời câu hỏi nào?', 'Vì sao?', ['Để làm gì?', 'Bằng gì?', 'Khi nào?'], 'Bộ phận mở đầu bằng "Vì..." nêu nguyên nhân dựng cầu mới nên trả lời cho câu hỏi "Vì sao?".'],
    ['Trong câu "Để tàu thuyền đi lại an toàn trong đêm sương mù, ngọn hải đăng luôn thắp sáng không nghỉ.", bộ phận "Để tàu thuyền đi lại an toàn trong đêm sương mù" trả lời câu hỏi nào?', 'Để làm gì?', ['Vì sao?', 'Bằng gì?', 'Ở đâu?'], 'Bộ phận mở đầu bằng "Để..." chỉ mục đích hoạt động nên trả lời câu hỏi "Để làm gì?".'],
    ['Trong câu "Các nghệ nhân làng Chuông khâu những chiếc nón thanh thoát bằng lá cọ trắng mịn.", bộ phận "bằng lá cọ trắng mịn" trả lời câu hỏi nào?', 'Bằng gì?', ['Vì sao?', 'Để làm gì?', 'Khi nào?'], 'Cụm "bằng lá cọ trắng mịn" chỉ chất liệu/phương tiện nên trả lời câu hỏi "Bằng gì?".'],
    ['Trong câu "Nhờ có hệ thống rễ chùm bám sâu vào cát, rặng phi lao vẫn đứng vững trước gió biển.", bộ phận in trước dấu phẩy trả lời câu hỏi nào?', 'Vì sao?', ['Để làm gì?', 'Bằng gì?', 'Ở đâu?'], 'Cụm "Nhờ có..." giải thích nguyên nhân rặng phi lao đứng vững nên trả lời cho câu hỏi "Vì sao?".'],
    ['Trong câu "Chúng em đến trường mỗi sáng bằng chiếc xe đạp nhỏ gọn.", bộ phận nào trả lời cho câu hỏi "Bằng gì?"?', 'bằng chiếc xe đạp nhỏ gọn', ['Chúng em', 'đến trường', 'mỗi sáng'], '"Bằng chiếc xe đạp nhỏ gọn" chỉ phương tiện đi lại nên trả lời câu hỏi "Bằng gì?".'],
    ['Trong câu "Muốn giữ cho răng luôn chắc khỏe, em đánh răng đều đặn sáng tối.", bộ phận "Muốn giữ cho răng luôn chắc khỏe" trả lời câu hỏi nào?', 'Để làm gì?', ['Bằng gì?', 'Ở đâu?', 'Khi nào?'], 'Cụm "Muốn..." nêu mục đích của việc đánh răng đều đặn nên trả lời câu hỏi "Để làm gì?".'],
    ['Chọn cụm từ trả lời câu hỏi "Vì sao?" để hoàn thành câu: "..., lớp 3A đã giành giải Nhất hội thi trang trí lớp học xanh."', 'Nhờ tinh thần đoàn kết và sự khéo léo của cả tập thể', ['Để chuẩn bị cho buổi lễ kỉ niệm ngày thành lập trường', 'Ở dãy nhà hai tầng nằm cạnh vườn hoa hướng dương', 'Vào chiều thứ Sáu tuần cuối cùng của tháng Mười Một'], '"Nhờ tinh thần đoàn kết..." nêu nguyên nhân đạt giải nên trả lời đúng câu hỏi "Vì sao?".'],
    ['Chọn cụm từ trả lời câu hỏi "Để làm gì?" để hoàn thành câu: "..., đội kĩ sư trẻ đang kiểm tra từng mối nối của dầm cầu."', 'Để chuyến xe chở sách qua suối tuyệt đối an toàn', ['Vì hôm qua trên đảo vừa có trận mưa rào rất lớn', 'Bằng những thiết bị đo độ thăng bằng hiện đại', 'Trên công trường nhộn nhịp bên bờ suối Mơ'], '"Để chuyến xe chở sách qua suối tuyệt đối an toàn" chỉ mục đích kiểm tra cầu.'],
    ['Chọn cụm từ trả lời câu hỏi "Bằng gì?" để hoàn thành câu: "Bạn Khang đã vẽ bức tranh vịnh Hạ Long tuyệt đẹp ..."', 'bằng hộp màu nước bố tặng nhân dịp sinh nhật.', ['để gửi tham dự triển lãm mĩ thuật thiếu nhi toàn quốc.', 'vì Khang rất yêu vẻ đẹp kì vĩ của biển đảo quê hương.', 'vào buổi chiều Chủ nhật yên tĩnh bên khung cửa sổ.'], '"Bằng hộp màu nước..." chỉ phương tiện, dụng cụ vẽ tranh nên trả lời câu hỏi "Bằng gì?".'],
    ['Trong câu "Do chủ quan không xem dự báo thời tiết, đoàn leo núi đã gặp mưa lạnh giữa sườn đồi.", bộ phận chỉ nguyên nhân là:', 'Do chủ quan không xem dự báo thời tiết', ['đoàn leo núi', 'đã gặp mưa lạnh', 'giữa sườn đồi'], 'Cụm "Do..." ở đầu câu chỉ nguyên nhân dẫn tới sự việc ở vế sau.'],
    ['Trong câu "Bà con vùng cao dẫn nước suối về tận bản bằng những ống tre nối dài.", bộ phận "bằng những ống tre nối dài" cho biết điều gì?', 'Phương tiện bà con dùng để dẫn nước suối (trả lời "Bằng gì?")', ['Thời điểm bà con bắt đầu dẫn nước (trả lời "Khi nào?")', 'Nguyên nhân nước suối chảy mạnh (trả lời "Vì sao?")', 'Mục đích bà con tích trữ nước (trả lời "Để làm gì?")'], 'Cụm từ bắt đầu bằng "bằng..." chỉ phương tiện thực hiện hoạt động dẫn nước.'],
    ['Trong câu "Để có thêm nhiều bóng mát trên sân trường, nhà trường phát động Tết trồng cây đầu xuân.", bộ phận nào trả lời câu hỏi "Khi nào?"?', 'đầu xuân', ['Để có thêm nhiều bóng mát trên sân trường', 'nhà trường', 'phát động Tết trồng cây'], '"Để có thêm nhiều bóng mát..." trả lời "Để làm gì?", còn "đầu xuân" chỉ thời gian trả lời "Khi nào?".'],
    ['Trong câu "Bằng sự kiên trì rèn luyện suốt mùa hè, Tuấn đã bơi sải vượt hết chiều dài bể bơi.", cụm "Bằng sự kiên trì rèn luyện suốt mùa hè" trả lời câu hỏi nào?', 'Bằng gì? (Bằng cách nào?)', ['Ở đâu?', 'Khi nào?', 'Để làm gì?'], 'Mở đầu bằng "Bằng..." nêu cách thức/phẩm chất giúp đạt kết quả nên trả lời cho "Bằng gì?".'],
    ['Trong câu "Tại khúc cua gấp ven đèo, chú công nhân giao thông lắp thêm gương cầu lồi để tài xế quan sát rõ hơn.", bộ phận trả lời "Ở đâu?" là:', 'Tại khúc cua gấp ven đèo', ['chú công nhân giao thông', 'lắp thêm gương cầu lồi', 'để tài xế quan sát rõ hơn'], '"Tại khúc cua gấp ven đèo" chỉ địa điểm lắp gương; còn "để tài xế quan sát rõ hơn" chỉ mục đích.'],
    ['Cũng trong câu "Tại khúc cua gấp ven đèo, chú công nhân giao thông lắp thêm gương cầu lồi để tài xế quan sát rõ hơn.", bộ phận trả lời "Để làm gì?" là:', 'để tài xế quan sát rõ hơn', ['Tại khúc cua gấp ven đèo', 'chú công nhân giao thông', 'gương cầu lồi'], 'Cụm "để tài xế quan sát rõ hơn" nêu mục đích lắp gương cầu lồi.'],
    ['Trong câu "Mỗi khi mùa nước nổi tràn về đồng bằng sông Cửu Long, bông điên điển lại nở vàng rực ven kênh.", bộ phận trả lời "Khi nào?" là:', 'Mỗi khi mùa nước nổi tràn về đồng bằng sông Cửu Long', ['bông điên điển', 'lại nở vàng rực', 'ven kênh'], 'Cụm "Mỗi khi..." xác định thời điểm bông điên điển nở vàng.'],
    ['Trong câu "Chim gõ kiến dùng chiếc mỏ cứng như dùi sắt gõ vào thân cây để tìm bắt sâu đục thân.", bộ phận chỉ mục đích là:', 'để tìm bắt sâu đục thân', ['Chim gõ kiến', 'chiếc mỏ cứng như dùi sắt', 'vào thân cây'], 'Cụm "để tìm bắt sâu đục thân" trả lời cho câu hỏi "Để làm gì?".'],
    ['Trong câu "Vì yêu quý đàn chim sẻ nhỏ, ông nội rải một nắm thóc vàng trên bệ sân mỗi sáng.", bộ phận trả lời "Vì sao?" là:', 'Vì yêu quý đàn chim sẻ nhỏ', ['ông nội', 'rải một nắm thóc vàng', 'trên bệ sân mỗi sáng'], 'Cụm "Vì yêu quý đàn chim sẻ nhỏ" giải thích lí do ông rải thóc mỗi sáng.'],
    ['Trong câu "Người dân phố cổ Hội An thắp sáng hiên nhà đêm rằm bằng những chiếc đèn lồng lụa đủ sắc màu.", bộ phận trả lời "Bằng gì?" là:', 'bằng những chiếc đèn lồng lụa đủ sắc màu', ['Người dân phố cổ Hội An', 'thắp sáng hiên nhà', 'đêm rằm'], 'Cụm "bằng những chiếc đèn lồng lụa đủ sắc màu" chỉ phương tiện chiếu sáng trang trí.'],
    ['Trong câu "Dưới tán rừng ngập mặn Cà Mau, đàn tôm cá sinh sôi nảy nở rất trù phú.", bộ phận "Dưới tán rừng ngập mặn Cà Mau" trả lời câu hỏi nào?', 'Ở đâu?', ['Vì sao?', 'Bằng gì?', 'Để làm gì?'], '"Dưới tán rừng ngập mặn Cà Mau" xác định không gian, địa điểm sinh sống của tôm cá.'],
    ['Trong câu "Nhờ đọc nhiều sách khoa học thiếu nhi, Minh giải thích được nguyên lí cầu vồng rất rõ ràng.", từ ngữ mở đầu bộ phận chỉ nguyên nhân là:', 'Nhờ', ['Để', 'Bằng', 'Tại sân'], 'Các từ "Vì, Do, Nhờ, Tại..." thường mở đầu bộ phận chỉ nguyên nhân (trả lời "Vì sao?").'],
    ['Trong câu "Hải âu sải đôi cánh khỏe bay vượt qua đầu ngọn sóng bằng sức bền đáng kinh ngạc.", bộ phận trả lời "Bằng gì?" là:', 'bằng sức bền đáng kinh ngạc', ['Hải âu', 'sải đôi cánh khỏe', 'qua đầu ngọn sóng'], 'Cụm mở đầu bằng từ "bằng..." nêu năng lực, phương tiện giúp hải âu vượt sóng.'],
    ['Trong câu "Để kỉ niệm ngày thành lập Đội 15 tháng 5, liên đội trường em tổ chức hội trại truyền thống.", bộ phận trả lời "Để làm gì?" là:', 'Để kỉ niệm ngày thành lập Đội 15 tháng 5', ['liên đội trường em', 'tổ chức', 'hội trại truyền thống'], 'Cụm "Để kỉ niệm..." nêu rõ mục đích tổ chức hội trại của liên đội.'],
    ['Trong câu "Suốt ba tháng mùa khô, các chiến sĩ đảo Trường Sa chắt chiu từng can nước ngọt để tưới vườn rau xanh.", có cả bộ phận chỉ thời gian và mục đích nào?', 'Thời gian: "Suốt ba tháng mùa khô"; Mục đích: "để tưới vườn rau xanh"', ['Địa điểm: "Suốt ba tháng"; Nguyên nhân: "để tưới vườn rau"', 'Phương tiện: "các chiến sĩ"; Thời gian: "vườn rau xanh"', 'Nguyên nhân: "mùa khô"; Phương tiện: "từng can nước ngọt"'], '"Suốt ba tháng mùa khô" trả lời "Khi nào?", còn "để tưới vườn rau xanh" trả lời "Để làm gì?".'],
    ['Trong câu "Các bạn nhỏ vùng sông nước miền Tây đi chợ nổi cùng ba má bằng chiếc xuồng ba lá.", bộ phận trả lời "Bằng gì?" là:', 'bằng chiếc xuồng ba lá', ['Các bạn nhỏ vùng sông nước miền Tây', 'đi chợ nổi', 'cùng ba má'], '"Bằng chiếc xuồng ba lá" chỉ phương tiện di chuyển trên sông nước.'],
    ['Trong câu "Vì mặt cầu gỗ còn ướt sương sớm, các bác tài xế cho xe chở hàng lăn bánh thật chậm.", bộ phận trả lời "Vì sao?" là:', 'Vì mặt cầu gỗ còn ướt sương sớm', ['các bác tài xế', 'cho xe chở hàng', 'lăn bánh thật chậm'], 'Cụm "Vì mặt cầu gỗ còn ướt sương sớm" giải thích nguyên nhân bác tài xế đi chậm.'],

    // 4. Dấu hai chấm, gạch ngang, ngoặc kép & từ cùng nghĩa - trái nghĩa Lớp 3 (22 câu)
    [
      'Trong câu "Cảnh vật trên đảo thật phong phú: rừng dừa xanh mát, bãi cát trắng phau và ghềnh đá nhấp nhô.", dấu hai chấm dùng để làm gì?',
      'Báo hiệu bộ phận đứng sau liệt kê rõ các cảnh vật phong phú trên đảo',
      [
        'Báo hiệu lời nói trực tiếp của một nhân vật trong truyện',
        'Kết thúc hoàn toàn một đoạn văn kể chuyện',
        'Đánh dấu câu hỏi cần người đọc trả lời ngay'
      ],
      'Dấu hai chấm ở đây đặt trước chuỗi liệt kê làm rõ cho ý "thật phong phú" ở phía trước.'
    ],
    [
      'Trong đoạn hội thoại:\nThầy giáo mỉm cười hỏi:\n– Nhóm em đã thử kiểm tra tải trọng cây cầu chưa?\nDấu hai chấm kết hợp dấu gạch ngang đầu dòng có tác dụng gì?',
      'Báo hiệu và đánh dấu lời nói trực tiếp của nhân vật thầy giáo',
      [
        'Liệt kê danh sách các môn học trong tuần của lớp',
        'Giải thích nghĩa của một từ mượn nước ngoài',
        'Ngăn cách hai từ cùng chỉ đặc điểm trong câu'
      ],
      'Dấu hai chấm đi kèm dấu gạch ngang xuống dòng dùng để dẫn lời nói trực tiếp trong đối thoại.'
    ],
    [
      'Câu nào dưới đây dùng đúng dấu hai chấm và dấu ngoặc kép để dẫn lời nói trực tiếp?',
      'Bác Hồ căn dặn thiếu nhi: "Non sông Việt Nam có trở nên tươi đẹp hay không chính là nhờ một phần lớn ở công học tập của các em."',
      [
        'Bác Hồ: căn dặn thiếu nhi "Non sông Việt Nam trở nên tươi đẹp."',
        '"Bác Hồ căn dặn thiếu nhi": Non sông Việt Nam trở nên tươi đẹp.',
        'Bác Hồ căn dặn: "thiếu nhi" Non sông Việt Nam trở nên tươi đẹp.'
      ],
      'Sau lời dẫn "Bác Hồ căn dặn thiếu nhi" đặt dấu hai chấm, và toàn bộ lời nói trực tiếp đặt trong dấu ngoặc kép.'
    ],
    [
      'Trong câu "Hộp đồ nghề sửa cầu gồm ba món chính: búa đinh, cưa gỗ và thước dây.", nếu thay dấu hai chấm bằng dấu chấm hỏi thì câu văn sẽ thế nào?',
      'Sai quy tắc dấu câu vì đây là câu kể có phần liệt kê chứ không phải câu hỏi',
      [
        'Câu văn trở nên đúng hơn và hay hơn trước',
        'Không thay đổi bất cứ chức năng nào của dấu câu',
        'Biến thành lời nói trực tiếp của chiếc thước dây'
      ],
      'Trước bộ phận liệt kê giải thích phải dùng dấu hai chấm (:), tuyệt đối không dùng dấu chấm hỏi (?).'
    ],
    [
      'Dấu gạch ngang đặt ở đầu mỗi dòng trong một bản "Nội quy thư viện" có tác dụng gì?',
      'Đánh dấu các ý trong một đoạn liệt kê các quy định cần thực hiện',
      [
        'Đánh dấu lời đối thoại qua lại giữa hai nhân vật cổ tích',
        'Nối các tiếng trong một tên riêng nước ngoài',
        'Thay thế cho dấu chấm than ở cuối câu cảm'
      ],
      'Trong văn bản thông báo/nội quy, dấu gạch ngang đầu dòng dùng để liệt kê rõ ràng từng mục.'
    ],
    [
      'Từ nào dưới đây có nghĩa giống với từ "sáng tạo"?',
      'phát minh (tìm tòi cái mới)',
      ['bắt chước y hệt', 'bỏ dở giữa chừng', 'giữ nguyên lối cũ'],
      '"Phát minh", "chế tạo mới" gần nghĩa với hoạt động tìm tòi "sáng tạo".'
    ],
    [
      'Từ nào dưới đây có nghĩa giống với từ "quê hương"?',
      'quê quán (quê cha đất tổ)',
      ['khách sạn', 'bến xe', 'rạp chiếu phim'],
      '"Quê quán", "quê cha đất tổ" đều cùng nghĩa chỉ nơi cội nguồn quê hương.'
    ],
    [
      'Cặp từ nào dưới đây là cặp từ TRÁI NGHĨA chỉ tính cách con người?',
      'khiêm tốn – kiêu ngạo',
      ['khiêm tốn – nhã nhặn', 'kiên trì – bền bỉ', 'nhân hậu – hiền từ'],
      '"Khiêm tốn" (biết mình, không tự cao) đối lập hoàn toàn với "kiêu ngạo".'
    ],
    [
      'Cặp từ nào dưới đây gồm hai từ CÙNG NGHĨA chỉ sự vững chắc của công trình?',
      'kiên cố – vững chãi',
      ['kiên cố – ọp ẹp', 'vững chãi – lỏng lẻo', 'rộng lớn – chật chội'],
      '"Kiên cố" và "vững chãi" đều miêu tả công trình chắc chắn, bền vững.'
    ],
    [
      'Từ nào dưới đây trái nghĩa với từ "bình yên"?',
      'bão tố (hiểm nguy, hỗn loạn)',
      ['thanh bình', 'yên ả', 'êm đềm'],
      '"Thanh bình, yên ả, êm đềm" đều cùng nghĩa với "bình yên"; còn "bão tố / hiểm nguy" mang nghĩa đối lập.'
    ],
    [
      'Từ nào dưới đây có nghĩa giống với từ "cần mẫn"?',
      'chuyên cần (chăm chỉ)',
      ['chểnh mảng', 'lơ đễnh', 'biếng nhác'],
      '"Cần mẫn" và "chuyên cần" đều ca ngợi sự chăm chỉ, đều đặn trong công việc.'
    ],
    [
      'Từ nào dưới đây trái nghĩa với từ "thuận lợi"?',
      'khó khăn (trở ngại)',
      ['suôn sẻ', 'may mắn', 'tốt đẹp'],
      '"Khó khăn / trở ngại" trái nghĩa trực tiếp với điều kiện "thuận lợi".'
    ],
    [
      'Trong câu "Mùa đông cành bàng khẳng khiu trụi lá, nhưng sang xuân vòm cây lại xum xuê xanh tốt.", cặp từ trái nghĩa tả vòm cây là:',
      'khẳng khiu trụi lá – xum xuê xanh tốt',
      ['mùa đông – cành bàng', 'sang xuân – vòm cây', 'cành bàng – vòm cây'],
      'Hình ảnh "khẳng khiu trụi lá" đối lập rõ nét với vẻ "xum xuê xanh tốt" khi xuân về.'
    ],
    [
      'Từ nào dưới đây có nghĩa giống với từ "bảo tồn" (ví dụ: bảo tồn di tích lịch sử, rừng quốc gia)?',
      'gìn giữ (bảo vệ lâu dài)',
      ['san phẳng', 'khai thác cạn', 'bỏ hoang'],
      '"Bảo tồn" có nghĩa là giữ gìn, bảo vệ nguyên vẹn giá trị quý báu không để mai một.'
    ],
    [
      'Từ nào dưới đây trái nghĩa với từ "héo tàn"?',
      'tươi thắm (nở rộ)',
      ['khô quắt', 'rũ rượi', 'úa màu'],
      'Hoa lá "tươi thắm" tràn đầy sức sống trái nghĩa với "héo tàn".'
    ],
    [
      'Từ nào dưới đây có nghĩa giống với từ "khẩn trương"?',
      'nhanh chóng (gấp rút)',
      ['đủng đỉnh', 'chậm rãi', 'lề mề'],
      '"Khẩn trương" chỉ nhịp độ làm việc nhanh chóng, tích cực, không chậm trễ.'
    ],
    [
      'Trong câu "Đội cứu hộ đã nối lại tuyến cáp điện từ trạm Hải Đăng – Vịnh Ngọc.", dấu gạch ngang ở giữa "Hải Đăng – Vịnh Ngọc" có tác dụng gì?',
      'Liên kết hai địa điểm đánh dấu điểm đầu và điểm cuối của tuyến cáp',
      [
        'Báo hiệu lời nói trực tiếp của đội trưởng đội cứu hộ',
        'Đánh dấu câu cảm thán bộc lộ niềm vui sướng',
        'Tách chủ ngữ và vị ngữ của một câu hỏi'
      ],
      'Dấu gạch ngang đặt giữa hai tên địa danh chỉ mối liên kết tuyến đường từ nơi này đến nơi kia.'
    ],
    [
      'Câu nào dưới đây đặt dấu hai chấm ĐÚNG vị trí?',
      'Em yêu nhất ba sắc màu của biển đảo: màu xanh của sóng, màu trắng của cát và màu vàng của nắng.',
      [
        'Em yêu nhất: ba sắc màu của biển đảo màu xanh của sóng, màu trắng của cát.',
        'Em: yêu nhất ba sắc màu của biển đảo màu xanh, màu trắng và màu vàng.',
        'Em yêu nhất ba sắc màu của: biển đảo màu xanh, màu trắng và màu vàng.'
      ],
      'Dấu hai chấm phải đặt ngay sau cụm tổng quát "ba sắc màu của biển đảo" trước khi liệt kê chi tiết 3 màu.'
    ],
    [
      'Từ nào dưới đây trái nghĩa với từ "dũng cảm" trong câu chuyện về người lính cứu hỏa?',
      'hèn nhát',
      ['quả cảm', 'anh dũng', 'kiên cường'],
      '"Quả cảm, anh dũng, kiên cường" đều cùng nghĩa với "dũng cảm"; chỉ có "hèn nhát" là từ trái nghĩa.'
    ],
    [
      'Từ nào dưới đây cùng nghĩa với từ "ước mơ"?',
      'khát vọng (mơ ước)',
      ['thất vọng', 'quên lãng', 'thờ ơ'],
      '"Khát vọng" và "mơ ước" đều chỉ mong muốn đẹp đẽ hướng tới tương lai.'
    ],
    [
      'Trong câu "Mẹ dặn em trước lúc lên đường dự trại hè: \'Con nhớ ghi nhật kí chuyến đi nhé!\'", phần đặt trong ngoặc là gì?',
      'Lời nói trực tiếp nguyên văn của mẹ dặn em',
      [
        'Tên một cuốn từ điển bách khoa trong thư viện',
        'Bộ phận chỉ địa điểm nơi tổ chức hội trại hè',
        'Từ ngữ dùng để hỏi đường đến khu cắm trại'
      ],
      'Phần đứng sau dấu hai chấm và đặt trong dấu ngoặc ghi lại nguyên văn lời dặn trực tiếp của mẹ.'
    ],
    [
      'Cặp từ nào dưới đây gồm hai từ trái nghĩa xuất hiện trong câu thành ngữ "Thức khuya dậy sớm"?',
      'thức – dậy không đối nhau; cặp trái nghĩa về thời điểm là "khuya – sớm"',
      ['thức – sớm', 'khuya – dậy', 'thức – khuya'],
      '"Khuya" (đêm muộn) và "sớm" (sáng tinh mơ) là cặp từ chỉ hai thời điểm đối lập gợi sự tảo tần vất vả.'
    ]
  ]

  for (const [q, ans, wr, exp] of mediumBank) {
    if (col.count('medium') >= TARGET_NEW) break
    col.add('medium', q, ans, wr, exp)
  }

  // ============================================================================
  // HARD — Vận dụng: phân tích tác dụng gợi hình/gợi cảm của so sánh & nhân hóa;
  // thành ngữ - tục ngữ - ca dao Lớp 3; biến đổi kiểu câu & sửa lỗi dấu câu/dùng từ;
  // đọc hiểu bức thư/thông báo/đoạn văn & sắp xếp mạch văn Lớp 3
  // ============================================================================
  const hardBank: readonly QA[] = [
    // 1. Phân tích giá trị gợi hình, gợi cảm của phép so sánh & nhân hóa trong thơ văn thiếu nhi (28 câu)
    [
      'Đọc hai dòng thơ của Trần Đăng Khoa: "Ông trời mặc áo giáp đen / Ra trận." Phép nhân hóa trong câu thơ giúp người đọc hình dung cảnh thiên nhiên lúc nào?',
      'Cảnh bầu trời kéo đầy mây đen dày đặc, uy nghiêm trước lúc cơn mưa rào lớn ập tới',
      [
        'Cảnh buổi trưa mùa thu nắng vàng rực rỡ không một gợn mây',
        'Cảnh đêm trăng rằm phẳng lặng đầy sao lấp lánh trên sông',
        'Cảnh sương muối trắng xóa phủ trên sườn núi mùa đông'
      ],
      'Mây đen phủ kín bầu trời trước cơn giông được nhân hóa sống động thành hình ảnh "Ông trời mặc áo giáp đen ra trận".'
    ],
    [
      'Đọc tiếp câu thơ: "Muôn nghìn cây mía / Múa gươm / Kiến hành quân / Đầy đường." Tác giả dùng hình ảnh "múa gươm" để gợi tả đặc điểm gì của cây mía trước gió giông?',
      'Những lá mía dài, sắc nhọn vung vẩy mạnh mẽ liên hồi trong gió lớn trước cơn mưa',
      [
        'Thân cây mía đang bị bác nông dân dùng dao chặt khúc',
        'Cây mía đứng im phăng phắc không lay động chiếc lá nào',
        'Những đốt mía ngọt lịm đang xếp gọn trên xe chở hàng'
      ],
      'Lá mía dài nhọn như lưỡi gươm khi gặp gió giông quật mạnh chao đảo như đoàn quân đang múa gươm.'
    ],
    [
      'Trong câu thơ "Mặt trời xuống biển như hòn lửa" (Huy Cận), phép so sánh gợi lên vẻ đẹp gì của hoàng hôn trên biển?',
      'Vầng mặt trời lúc hoàng hôn đỏ rực, tròn lớn và rực rỡ sức ấm giữa mặt biển bao la',
      [
        'Nước biển đang bị đun sôi nóng bỏng không tàu nào đi được',
        'Mặt trời buổi trưa nhỏ xíu và nhợt nhạt sau màn sương mù',
        'Bầu trời đêm tối đen không còn chút ánh sáng nào'
      ],
      'So sánh mặt trời lặn với "hòn lửa" làm hiện lên sắc đỏ rực rỡ, tráng lệ của buổi chiều tà trên biển.'
    ],
    [
      'Trong câu văn "Con chim gáy hiền lành, béo nục, đôi mắt nâu trầm ngâm ngơ ngác nhìn xa." (Tô Hoài), các từ nhân hóa "hiền lành, trầm ngâm" có tác dụng gì?',
      'Khiến chú chim gáy hiện lên gần gũi, có tâm hồn và vẻ điềm đạm đáng mến như con người',
      [
        'Cho biết chính xác cân nặng và tốc độ bay của chim gáy',
        'Chứng minh chim gáy biết nói tiếng người thành thạo',
        'Giải thích cách chim gáy đan tổ bằng cành khô trên cây'
      ],
      'Phép nhân hóa thổi nét tính cách và chiều sâu tâm trạng khiến hình ảnh con vật quê hương trở nên có hồn.'
    ],
    [
      'Đọc câu thơ: "Tiếng dừa làm dịu nắng trưa / Gọi đàn gió đến cùng dừa múa reo." (Trần Đăng Khoa). Tác dụng của phép nhân hóa trong câu thơ là gì?',
      'Làm rặng dừa và gió hiện lên như những người bạn rộn ràng, tươi vui xua tan cái nắng oi ả',
      [
        'Cho biết cây dừa không thể sống được ở nơi có nhiều gió',
        'Miêu tả cảnh rặng dừa đang buồn bã vì thiếu nước tưới',
        'Hướng dẫn cách trèo hái quả dừa tươi vào buổi trưa'
      ],
      'Động từ "gọi, múa reo" biến tiếng lá dừa xào xạc trong gió thành vũ điệu vui tươi làm dịu mát trưa hè.'
    ],
    [
      'Trong câu văn "Từ trên cao nhìn xuống, hồ Than Thở nằm nép mình giữa đồi thông xanh thẳm như một giọt ngọc bích dịu hiền.", sự kết hợp cả nhân hóa ("nép mình, dịu hiền") và so sánh ("như một giọt ngọc bích") đem lại hiệu quả gì?',
      'Vừa gợi rõ sắc nước xanh trong quý giá, vừa truyền cho mặt hồ vẻ duyên dáng, e ấp đầy chất thơ',
      [
        'Chỉ nhằm thông báo diện tích mặt nước hồ tính bằng mét vuông',
        'Cho thấy nước hồ rất đục và thường xuyên có sóng dữ',
        'Khuyên du khách không nên đi dạo dưới những đồi thông xanh'
      ],
      'So sánh khắc họa màu xanh ngọc bích trong trẻo, còn nhân hóa gợi vẻ êm đềm, e ấp giữa rừng thông.'
    ],
    [
      'Đọc khổ thơ: "Tre bần thần nhớ gió / Chợt về đầy tiếng chim / Mặt trời lên đỏ ối / Nắng đọng đầy cành lim." Từ nhân hóa "bần thần nhớ" diễn tả trạng thái tự nhiên nào của tre?',
      'Lúc trời lặng gió buổi sớm, hàng tre đứng im phăng phắc như đang bâng khuâng mong gió tới',
      [
        'Lúc bão lớn quật gãy ngang thân cây tre xuống bờ ao',
        'Lúc bác thợ thủ công chẻ tre đan thành chiếc rổ nhỏ',
        'Lúc măng tre mới nhú lên khỏi lớp đất nâu ẩm ướt'
      ],
      'Khoảnh khắc lặng gió trước khi chim về được nhà thơ cảm nhận tinh tế thành nỗi "bần thần nhớ gió" của tre.'
    ],
    [
      'Trong câu "Những chùm hoa sấu nhỏ li ti như những chiếc chuông tí hon màu xanh ngọc rung rinh trong gió đầu hạ.", phép so sánh giúp người đọc cảm nhận rõ nhất đặc điểm gì của hoa sấu?',
      'Hình dáng nhỏ xinh khum tròn như chiếc chuông nhỏ cùng sắc màu thanh nhã đáng yêu',
      [
        'Vị chua gắt của quả sấu già khi đem nấu canh rau muống',
        'Độ cao vút hàng chục mét của thân cây sấu cổ thụ',
        'Âm thanh vang dội như tiếng chuông đồng lớn ở ngôi chùa'
      ],
      'Hình ảnh "những chiếc chuông tí hon màu xanh ngọc" khắc họa chính xác kích thước nhỏ nhắn và dáng cánh khum tròn của hoa sấu.'
    ],
    [
      'Đọc hai dòng thơ của Võ Quảng: "Chích bông bé tẹo teo / Rất hay trèo hay nhảy." và câu "Chích bông sà xuống bắt sâu cùng bé." Cách miêu tả chích bông như người bạn nhỏ của bé gợi tình cảm gì?',
      'Tình yêu thiên nhiên và sự gắn bó thân thiết giữa trẻ thơ với loài chim có ích',
      [
        'Ý định bắt nhốt chim chích bông vào lồng sắt nhỏ',
        'Nỗi sợ hãi của em bé mỗi khi thấy chim bay xuống vườn',
        'Sự chê bai vì chim chích bông có thân hình quá nhỏ bé'
      ],
      'Hình ảnh chích bông bé nhỏ mà chăm chỉ "cùng bé" bắt sâu khơi dậy lòng yêu quý, bảo vệ loài chim hiền lành.'
    ],
    [
      'Trong câu "Dòng sông Đuống trôi đi / Một dòng lấp lánh / Nằm nghiêng nghiêng trong kháng chiến trường kì." (Hoàng Cầm), cụm từ nhân hóa "nằm nghiêng nghiêng" gợi lên vẻ đẹp gì?',
      'Dáng sông uốn lượn mềm mại như một con người quê hương đang trầm tư cùng năm tháng lịch sử',
      [
        'Nước sông bị cạn khô hoàn toàn không còn dòng chảy nữa',
        'Chiếc cầu bắc qua sông bị nghiêng lệch sang một bên bờ',
        'Con sông chảy thẳng đứng từ đỉnh núi cao xuống vực sâu'
      ],
      '"Nằm nghiêng nghiêng" vừa tả dáng chảy uốn khúc tự nhiên vừa thổi hồn người vào dòng sông quê hương.'
    ],
    [
      'Trong câu "Cánh đồng lúa thì con gái xanh mướt, mỗi khi gió lướt qua lại rì rầm trò chuyện và cuộn lên từng đợt sóng xanh.", hai biện pháp nghệ thuật nào đã phối hợp với nhau?',
      'Nhân hóa ("rì rầm trò chuyện") và ẩn ý so sánh hình ảnh ("từng đợt sóng xanh")',
      [
        'Đặt câu hỏi và dẫn lời đối thoại trực tiếp bằng dấu gạch ngang',
        'Liệt kê số liệu thống kê sản lượng thóc thu hoạch cuối vụ',
        'Sử dụng cặp từ trái nghĩa để phê phán sự lười biếng'
      ],
      'Tiếng lá lúa cọ vào nhau được nhân hóa thành "rì rầm trò chuyện", còn mặt đồng gợn gió gợi hình ảnh "sóng xanh".'
    ],
    [
      'Đọc câu thơ: "Thuyền ta lái gió với buồm trăng / Lướt giữa mây cao với biển bằng." (Tố Hữu). Hình ảnh "lái gió, buồm trăng" có gì độc đáo?',
      'Nâng tầm con thuyền đánh cá bình dị trở nên bay bổng, lãng mạn, hòa làm một với vũ trụ bao la',
      [
        'Chứng minh ngư dân không dùng gỗ hay vải để đóng thuyền buồm',
        'Cho thấy con thuyền bị mất bánh lái đang trôi dạt nguy hiểm',
        'Giải thích thuyền chỉ đi được vào những đêm mưa bão tối trời'
      ],
      'Gió làm tay lái, ánh trăng in trên cánh buồm tạo nên vẻ đẹp hào hùng, thơ mộng của người lao động làm chủ biển khơi.'
    ],
    [
      'Trong câu "Chú gà trống vươn cổ cất tiếng gáy như tiếng kèn đồng rộn rã đánh thức cả xóm làng.", vì sao tác giả so sánh tiếng gà gáy với "tiếng kèn đồng"?',
      'Vì tiếng gáy vang xa, dõng dạc và khỏe khoắn báo hiệu ngày mới sôi nổi bắt đầu',
      [
        'Vì cổ chú gà trống được làm bằng kim loại đồng cứng',
        'Vì tiếng gà gáy nghe rất nhỏ nhẹ như tiếng dế kêu trong cỏ',
        'Vì chú gà trống đứng cạnh dàn nhạc kèn của nhà trường'
      ],
      '"Tiếng kèn đồng" gợi âm vang mạnh mẽ, giục giã rất tương đồng với tiếng gà trống gáy sáng.'
    ],
    [
      'Đọc câu văn: "Sau trận lũ, cây cầu tre già vẫn gồng mình bám chặt hai bờ đất để giữ lối đi cho lũ trẻ đến trường." Từ nhân hóa "gồng mình bám chặt" ca ngợi điều gì?',
      'Sự bền bỉ, dẻo dai vượt qua sức nước dữ dội, gợi liên tưởng tới tinh thần kiên cường bảo vệ trẻ thơ',
      [
        'Cây cầu tre đã bị mục nát và sắp trôi ra ngoài cửa biển',
        'Lũ trẻ không ai dám bước qua cây cầu tre sau cơn mưa',
        'Dòng suối mùa lũ rất cạn và không có chút dòng chảy nào'
      ],
      '"Gồng mình bám chặt" biến sức chịu lực dẻo dai của cầu tre thành nghị lực kiên cường đầy cảm động.'
    ],
    [
      'Trong câu "Mùa xuân, những chồi bàng non nhú lên xanh mởn như những ngọn nến xanh thắp đầy trên cành khẳng khiu.", nét tương đồng tinh tế của phép so sánh là gì?',
      'Búp lá bàng mọc thẳng đứng, thon nhọn ở đầu cành giống hệt hình ngọn nến nhỏ màu xanh',
      [
        'Lá bàng mùa xuân tỏa ra hơi nóng bỏng rát như lửa nến',
        'Cây bàng chỉ mọc lá vào ban đêm khi mọi người thắp nến',
        'Chồi bàng làm bằng sáp ong chảy mềm ra dưới nắng xuân'
      ],
      'Búp bàng non mọc chụm thẳng đứng hướng lên trời rất giống những ngọn nến xanh tươi mát.'
    ],
    [
      'Đọc khổ thơ: "Ngôi nhà tựa vào nền trời sẫm biếc / Thở ra mùi vôi vữa nồng hăng / Ngôi nhà giống bài thơ sắp làm xong / Là bức tranh còn nguyên màu vôi gạch." (Đồng Xuân Lan). Các phép nhân hóa và so sánh thể hiện cảm xúc gì?',
      'Niềm vui, sự trân trọng trước ngôi nhà mới đang xây dựng tràn đầy sức sống và vẻ đẹp sáng tạo',
      [
        'Sự phàn nàn vì mùi vôi vữa của công trường làm khó chịu',
        'Nỗi buồn vì ngôi nhà xây quá lâu vẫn chưa lợp xong mái',
        'Mong muốn phá bỏ bức tường gạch để vẽ tranh lên giấy'
      ],
      'Ngôi nhà đang xây biết "tựa", biết "thở" và đẹp như "bài thơ, bức tranh" thể hiện cái nhìn yêu mến công trình lao động.'
    ],
    [
      'Trong câu "Giọt sương thu tròn trịa nằm im trên phiến lá sen như giọt nước mắt trong veo của bầu trời đêm để lại.", phép so sánh gợi cảm giác gì?',
      'Vẻ tinh khiết, long lanh và mong manh dịu nhẹ của giọt sương buổi sớm mùa thu',
      [
        'Cảnh bầu trời đang nổi bão sấm chớp dữ dội trên đầm sen',
        'Lá sen bị rách nát vì hạt mưa đá rơi xuống quá mạnh',
        'Nước trong đầm sen bị cạn khô dưới cái nắng trưa gay gắt'
      ],
      'Hình ảnh so sánh gợi vẻ trong trẻo tuyệt đối và cảm xúc êm dịu, thanh khiết của sớm mùa thu.'
    ],
    [
      'Đọc hai dòng thơ: "Rừng xanh hoa chuối đỏ tươi / Đèo cao nắng ánh dao gài thắt lưng." (Tố Hữu). Nếu viết thêm câu văn cảm thụ dùng phép so sánh cho "hoa chuối đỏ tươi", câu nào phù hợp nhất?',
      'Bông hoa chuối rừng đỏ tươi nổi bật giữa bạt ngàn lá xanh như một ngọn đuốc hồng ấm áp.',
      [
        'Bông hoa chuối rừng màu đỏ mọc xen lẫn với các cây gỗ cao trên đèo.',
        'Bà con đi rừng thường hái hoa chuối mang về làm món nộm rất ngon.',
        'Rừng núi Việt Bắc mùa xuân có nhiều loài cây rừng đâm chồi xanh tốt.'
      ],
      'So sánh hoa chuối rừng đỏ rực giữa nền rừng xanh với "ngọn đuốc hồng" rất đúng tinh thần gợi hình của câu thơ.'
    ],
    [
      'Trong câu "Chiếc chong chóng giấy hớn hở quay tít mỗi khi anh gió chạy ngang qua sân.", hai từ ngữ nhân hóa nào tạo nên không khí vui tươi?',
      'hớn hở (cho chong chóng) và anh gió chạy ngang qua',
      ['chiếc chong chóng và giấy màu', 'quay tít và qua sân', 'mỗi khi và ngoài sân'],
      '"Hớn hở" và "anh gió chạy ngang" biến hiện tượng gió làm quay chong chóng thành cuộc nô đùa hồn nhiên.'
    ],
    [
      'Trong câu "Cây cầu Long Biên sừng sững vắt qua sông Hồng như một chứng nhân lịch sử trầm mặc của Thủ đô.", từ "chứng nhân lịch sử" kết hợp phép so sánh có ý nghĩa gì?',
      'Khẳng định cây cầu đã gắn bó lâu đời, chứng kiến bao biến cố hào hùng của Hà Nội và đất nước',
      [
        'Cho biết cây cầu mới vừa được xây xong vào tuần trước',
        'Giải thích cây cầu chỉ dành riêng cho các nhà sử học đi qua',
        'Miêu tả màu sơn mới tinh của thành cầu dưới ánh đèn đêm'
      ],
      'Ví cây cầu trăm tuổi với "chứng nhân lịch sử" tôn vinh giá trị văn hóa, lịch sử bền bỉ của công trình.'
    ],
    [
      'Đọc câu văn: "Mỗi chiếc lá rụng xuống gốc không phải là sự kết thúc, mà lá đang đắp chiếc chăn ấm ủ mầm cho đất mẹ nuôi chồi xuân." Phép nhân hóa ở đây giúp em hiểu quy luật tự nhiên nào một cách nhân văn?',
      'Lá rụng mục thành mùn dinh dưỡng giữ ẩm và nuôi cây tiếp tục nảy mầm xanh mới',
      [
        'Cây nào đã rụng lá mùa đông thì sẽ chết khô vĩnh viễn',
        'Lá khô rơi xuống đất biến thành chiếc chăn vải thật cho người đắp',
        'Mùa xuân cây cối không cần đất và nước để phát triển nữa'
      ],
      'Hình ảnh "đắp chăn ấm ủ mầm cho đất mẹ" diễn đạt đầy chất thơ vòng tuần hoàn nuôi dưỡng sự sống của lá.'
    ],
    [
      'Trong câu "Đàn hải âu trắng phau chao cánh trên nền biển biếc như những cánh thư bình yên gửi từ đảo xa về đất liền.", phép so sánh khơi gợi tình cảm gì?',
      'Niềm thân thương, gắn kết ấm áp giữa biển đảo tiền tiêu với đất liền quê hương',
      [
        'Hướng dẫn cách huấn luyện chim hải âu đi phát bưu phẩm thật',
        'Nỗi lo lắng vì tàu bưu điện không thể ra đảo vào mùa hè',
        'Sự lạnh lẽo cô đơn của vùng biển không có tàu thuyền qua lại'
      ],
      'Ví cánh hải âu trắng với "những cánh thư bình yên" tạo sợi dây tình cảm thiêng liêng nối đảo xa với đất liền.'
    ],
    [
      'So sánh hai câu:\n(1) "Trăng lên cao chiếu sáng mặt sân."\n(2) "Vầng trăng rằm thong thả bước lên đỉnh tre, trải tấm thảm lụa vàng dịu mát khắp mặt sân."\nCâu (2) sinh động hơn câu (1) nhờ đâu?',
      'Nhờ dùng phép nhân hóa ("thong thả bước, trải") và hình ảnh ẩn ý so sánh ánh trăng với "tấm thảm lụa vàng"',
      [
        'Nhờ bỏ hết các từ chỉ sự vật để câu văn trở nên ngắn gọn hơn',
        'Nhờ chuyển câu kể thông thường thành một câu hỏi khó',
        'Nhờ dùng toàn bộ các con số đo đạc chính xác độ sáng của trăng'
      ],
      'Câu (2) vận dụng nhân hóa và hình ảnh giàu sức gợi giúp cảnh đêm trăng hiện lên có chuyển động, màu sắc và cảm xúc.'
    ],
    [
      'Trong khổ thơ "Mặt trời gác núi / Bóng tối lan dần / Anh đóm chuyên cần / Lên đèn đi gác." (Võ Quảng), chú đom đóm được nhân hóa thành hình tượng ai?',
      'Một người lính gác đêm chăm chỉ, cần mẫn thắp đèn giữ bình yên khi trời tối',
      [
        'Một bác thợ mộc đang cưa gỗ dưới ánh đèn dầu',
        'Một vận động viên đang chạy thi trên sân vận động sáng đèn',
        'Một chú bé mải chơi quên đường về nhà lúc chiều muộn'
      ],
      'Các từ "anh đóm, chuyên cần, lên đèn đi gác" khắc họa đom đóm phát sáng ban đêm như người chiến sĩ gác đêm tận tụy.'
    ],
    [
      'Trong câu "Tiếng sáo diều vi vu trên tầng không như khúc hát thanh bình của đồng quê Việt Nam.", phép so sánh làm nổi bật điều gì?',
      'Âm thanh sáo diều ngân nga gợi cảm giác yên ả, trù phú và thân thương của làng quê',
      [
        'Cách khoét lỗ ống nứa để chế tạo chiếc sáo gắn lên khung diều',
        'Độ cao chính xác tính bằng mét mà cánh diều đạt tới',
        'Sự ồn ào náo nhiệt của phố xá đông xe cộ qua lại'
      ],
      'So sánh tiếng sáo diều với "khúc hát thanh bình" nâng một âm thanh dân dã thành biểu tượng yên bình của quê hương.'
    ],
    [
      'Đọc câu văn: "Con suối nhỏ reo vui khi thấy những tấm ván cầu đầu tiên của đội thợ trẻ đã nối liền hai bờ đá dựng." Vì sao nói phép nhân hóa "reo vui" ở đây rất đắt giá?',
      'Vừa gợi đúng âm thanh nước suối chảy rộn rã qua ghềnh đá, vừa hòa chung niềm vui có cây cầu mới với con người',
      [
        'Vì con suối biết nói thành lời chúc mừng bằng tiếng Việt',
        'Vì từ lúc bắc cầu xong nước suối ngừng chảy hoàn toàn',
        'Vì con suối muốn cuốn trôi những tấm ván gỗ mới lắp'
      ],
      'Từ "reo vui" đạt hiệu quả kép: tả thực tiếng nước chảy róc rách và gửi gắm niềm hân hoan của thiên nhiên cùng con người.'
    ],
    [
      'Trong câu "Rặng trâm bầu ven kênh đứng sát vai nhau như bức tường thành xanh che gió bão cho xóm ấp.", hai biện pháp nghệ thuật nào cùng xuất hiện?',
      'Nhân hóa ("đứng sát vai nhau") và so sánh ("như bức tường thành xanh")',
      [
        'Câu hỏi tu từ và dẫn lời nói trực tiếp trong ngoặc kép',
        'Nói ngược nghĩa và liệt kê các loài cá sống dưới kênh',
        'Chỉ có duy nhất phép đặt dấu chấm phẩy ngăn cách vế câu'
      ],
      '"Đứng sát vai nhau" là nhân hóa tinh thần đoàn kết, còn "như bức tường thành xanh" là so sánh khẳng định sự vững chãi.'
    ],
    [
      'Trong câu "Nắng sớm rắc muôn hạt vàng nhảy nhót trên lưng sóng biển.", từ nào mang nét nhân hóa làm ánh nắng trở nên sống động?',
      'nhảy nhót (và hành động "rắc")',
      ['lưng sóng, biển', 'muôn, trên', 'nắng sớm, biển'],
      'Ánh nắng phản chiếu lấp lánh theo nhịp sóng dập dềnh được nhân hóa thành những hạt vàng đang "nhảy nhót".'
    ],

    // 2. Thành ngữ, tục ngữ, ca dao Lớp 3 (24 câu)
    [
      'Thành ngữ "Quê cha đất tổ" có ý nghĩa gì?',
      'Nơi cội nguồn gắn bó lâu đời của tổ tiên, gia đình và dòng họ mình',
      [
        'Vùng đất xa lạ ở nước ngoài mà mình chưa từng nghe tên',
        'Khu đất mới khai hoang để xây nhà máy công nghiệp',
        'Sân chơi thể thao dành riêng cho học sinh cuối tuần'
      ],
      '"Quê cha đất tổ" chỉ nơi gốc gác, cội nguồn thiêng liêng của mỗi con người.'
    ],
    [
      'Câu tục ngữ "Máu chảy ruột mềm" khuyên nhủ con người điều gì trong gia đình, dòng họ và đồng bào?',
      'Người thân ruột thịt, đồng bào gặp hoạn nạn thì mình cũng xót thương, đùm bọc sẻ chia',
      [
        'Khi bị đứt tay cần rửa vết thương bằng nước sạch ngay lập tức',
        'Nên ăn những món hầm mềm để tốt cho hệ tiêu hóa',
        'Ai mạnh người ấy tự lo, không cần bận tâm tới họ hàng'
      ],
      'Nghĩa bóng sâu sắc của tục ngữ khẳng định mối giao cảm máu thịt, thương yêu đùm bọc giữa người thân, đồng bào.'
    ],
    [
      'Thành ngữ "Chung lưng đấu cật" nói về phẩm chất tốt đẹp nào của cộng đồng?',
      'Đồng tâm hiệp lực, góp hết sức mình cùng nhau gánh vác công việc khó khăn',
      [
        'Đứng quay lưng lại với nhau vì giận dỗi không ai nhìn ai',
        'Thi đấu vật xem lưng của ai khỏe hơn trong ngày hội làng',
        'Làm việc riêng lẻ mỗi người một hướng không bàn bạc'
      ],
      '"Chung lưng đấu cật" diễn tả sự đoàn kết gắn bó, cùng chia sẻ gánh nặng vượt qua gian khó.'
    ],
    [
      'Thành ngữ "Nhường cơm sẻ áo" thể hiện truyền thống quý báu nào của dân tộc Việt Nam?',
      'Tương thân tương ái, san sẻ cái ăn cái mặc giúp đỡ người gặp cảnh túng thiếu, thiên tai',
      [
        'Bỏ bữa không chịu ăn cơm để giữ dáng người mảnh mai',
        'Đem quần áo mới ra chợ trao đổi lấy đồ chơi điện tử',
        'Chỉ chia đồ dùng cho những người giàu có hơn mình'
      ],
      '"Nhường cơm sẻ áo" ca ngợi tấm lòng nhân hậu, sẻ chia thiết thực lúc khó khăn hoạn nạn.'
    ],
    [
      'Câu ca dao "Nhiễu điều phủ lấy giá gương / Người trong một nước phải thương nhau cùng." nhắn gửi bài học gì?',
      'Đồng bào cùng chung một đất nước phải biết yêu thương, đoàn kết và đùm bọc lẫn nhau',
      [
        'Cách dệt vải nhiễu màu đỏ để phủ lên khung gương gỗ cổ',
        'Chỉ nên yêu thương những người sống trong cùng một ngôi nhà',
        'Khuyên mọi người nên treo thật nhiều gương soi trong phòng khách'
      ],
      'Mượn hình ảnh tấm nhiễu đỏ quấn quýt giá gương, ca dao khuyên đồng bào một nước thương yêu đùm bọc nhau.'
    ],
    [
      'Thành ngữ "Chịu thương chịu khó" dùng để ca ngợi ai?',
      'Người cần cù, nhẫn nại, không quản ngại vất vả gian lao trong lao động và cuộc sống',
      [
        'Người hay than vãn mỗi khi gặp bài tập hơi dài một chút',
        'Người thích chọn những việc thật nhàn hạ còn việc khó đùn đẩy',
        'Người làm việc hấp tấp vội vàng nên thường xuyên làm hỏng đồ'
      ],
      '"Chịu thương chịu khó" là phẩm chất tần tảo, bền bỉ, giàu nghị lực của người lao động Việt Nam.'
    ],
    [
      'Câu tục ngữ "Đất lành chim đậu" được hiểu theo nghĩa rộng như thế nào?',
      'Nơi có môi trường bình yên, con người hiền hòa nhân ái sẽ thu hút mọi người tìm đến gắn bó sinh sống',
      [
        'Chỉ những mảnh đất không trồng cây thì chim mới sà xuống đậu',
        'Chim trời chỉ đậu dưới mặt đất chứ không bao giờ đậu trên cành',
        'Muốn bắt được nhiều chim thì phải rải thật nhiều thóc ra sân đất'
      ],
      'Ngoài nghĩa thực, "Đất lành chim đậu" ca ngợi vùng đất hiền hòa, tốt tươi là nơi hội tụ, an cư lạc nghiệp.'
    ],
    [
      'Câu ca dao "Dù ai đi ngược về xuôi / Nhớ ngày Giỗ Tổ mồng mười tháng Ba." nhắc về lễ hội lớn nào của dân tộc?',
      'Lễ hội Đền Hùng tưởng nhớ công lao dựng nước của các Vua Hùng',
      [
        'Lễ hội Chùa Hương đầu mùa xuân ở Hà Nội',
        'Tết Trung thu trông trăng phá cỗ của thiếu nhi',
        'Hội đua voi truyền thống ở vùng đất Tây Nguyên'
      ],
      'Mồng 10 tháng 3 âm lịch hằng năm là ngày Giỗ Tổ Hùng Vương, nhắc nhở con cháu Lạc Hồng nhớ về cội nguồn dân tộc.'
    ],
    [
      'Câu tục ngữ "Cây có cội, nước có nguồn" khuyên con người điều gì?',
      'Con người ai cũng có tổ tiên, quê hương cội nguồn nên phải luôn ghi nhớ và biết ơn',
      [
        'Khi trồng cây ăn quả chỉ cần chăm phần lá chứ không cần rễ',
        'Mọi dòng sông đều bắt nguồn từ ngoài biển khơi chảy vào núi',
        'Nên chặt bỏ gốc cây cũ để lấy chỗ lát sân gạch phẳng phiu'
      ],
      'Mượn quy luật tự nhiên cây có gốc cội, sông suối có nguồn, tục ngữ dạy đạo lí nhớ ơn tổ tiên, nguồn cội.'
    ],
    [
      'Thành ngữ "Dám nghĩ dám làm" đề cao phẩm chất nào trong chủ điểm "Sáng tạo"?',
      'Mạnh dạn đưa ra ý tưởng mới mẻ và quyết tâm bắt tay thực hiện không ngại thử thách',
      [
        'Nghĩ ra điều gì cũng làm liều lĩnh bất chấp nội quy an toàn',
        'Chỉ ngồi mơ mộng viển vông chứ không bao giờ bắt tay vào việc',
        'Chờ người khác làm xong xuôi hết rồi mới làm theo y hệt'
      ],
      '"Dám nghĩ dám làm" ca ngợi tư duy sáng tạo đi đôi với bản lĩnh hành động thực tế.'
    ],
    [
      'Câu tục ngữ "Thất bại là mẹ thành công" động viên học sinh điều gì khi thử nghiệm lắp mô hình cầu chưa thành công ở lần đầu?',
      'Không nản chí, biết rút kinh nghiệm từ chỗ sai để sửa lại và đạt thành công vững chắc hơn',
      [
        'Càng làm sai nhiều lần mà không cần sửa thì tự khắc sẽ giỏi',
        'Hễ thất bại lần đầu là nên bỏ cuộc ngay để đỡ tốn thời gian',
        'Thành công chỉ đến nhờ may mắn chứ không liên quan tới nỗ lực'
      ],
      'Mỗi lần vấp ngã nếu biết tìm nguyên nhân khắc phục sẽ trở thành bài học quý dẫn lối tới thành công.'
    ],
    [
      'Thành ngữ "Mưa thuận gió hòa" thể hiện ước mong gì của người dân lao động?',
      'Thời tiết ôn hòa, thuận lợi giúp mùa màng bội thu và cuộc sống bình an, no ấm',
      [
        'Lúc nào ngoài trời cũng vừa có mưa to vừa có gió lốc mạnh',
        'Suốt cả năm không có một giọt mưa hay làn gió nào thổi qua',
        'Chỉ có mùa mưa kéo dài quanh năm không có ngày nắng ráo'
      ],
      '"Mưa thuận gió hòa" chỉ thiên nhiên hiền hòa, đúng vụ, đem lại mùa màng tốt tươi và bình yên.'
    ],
    [
      'Câu tục ngữ "Lời nói chẳng mất tiền mua / Lựa lời mà nói cho vừa lòng nhau." dạy chúng ta bài học gì trong giao tiếp?',
      'Biết chọn lời nói lịch sự, chân thành, tôn trọng để đem lại niềm vui và sự hòa thuận',
      [
        'Vì lời nói miễn phí nên muốn nói to hay nói lời khó nghe thế nào cũng được',
        'Muốn nói chuyện với bạn bè thì phải trả tiền mới được mở lời',
        'Chỉ nên nói những lời xu nịnh sai sự thật để lấy lòng người khác'
      ],
      'Tục ngữ khuyên con người cẩn trọng, khéo léo và tử tế trong lời ăn tiếng nói hằng ngày.'
    ],
    [
      'Thành ngữ "Non xanh nước biếc" miêu tả điều gì?',
      'Cảnh sắc thiên nhiên núi sông đất nước tươi đẹp, trù phú và thơ mộng',
      [
        'Một bức tranh mới chỉ tô đúng hai màu xanh lá và xanh dương',
        'Vùng núi cao hiểm trở không có cây cỏ hay con suối nào',
        'Nước sông bị đổi màu do lá cây rừng rụng xuống mùa thu'
      ],
      '"Non xanh nước biếc" ca ngợi vẻ đẹp thanh bình, tươi thắm của phong cảnh giang sơn Việt Nam.'
    ],
    [
      'Câu tục ngữ "Con hơn cha là nhà có phúc" thể hiện niềm mong mỏi nào của ông bà, cha mẹ?',
      'Mong thế hệ con cháu học hành tiến bộ, tài đức giỏi giang hơn thế hệ đi trước',
      [
        'Khuyên con cái được phép cãi lời và coi thường cha mẹ mình',
        'Cho rằng trong gia đình ai cao lớn hơn thì người đó làm chủ',
        'Mong con cái không cần học tập mà vẫn có nhiều của cải'
      ],
      'Cha mẹ luôn tự hào và hạnh phúc khi con cái trưởng thành, giỏi giang hơn mình để làm rạng rỡ gia đình, đất nước.'
    ],
    [
      'Thành ngữ "Danh lam thắng cảnh" dùng để chỉ những nơi như thế nào?',
      'Những cảnh thiên nhiên hoặc công trình văn hóa nổi tiếng đẹp đẽ của đất nước',
      [
        'Những khu chợ bán rau quả họp tạm ở ven đường mỗi sáng',
        'Những bãi đất trống đang tập kết vật liệu xây dựng cầu đường',
        'Những con hẻm nhỏ chỉ có vài hộ gia đình sinh sống yên tĩnh'
      ],
      'Vịnh Hạ Long, hồ Ba Bể, động Phong Nha, chùa Một Cột... đều được gọi là các "danh lam thắng cảnh".'
    ],
    [
      'Câu ca dao "Ai ơi bưng bát cơm đầy / Dẻo thơm một hạt, đắng cay muôn phần." khuyên em điều gì?',
      'Trân trọng từng hạt cơm và biết ơn nỗi vất vả một nắng hai sương của người nông dân',
      [
        'Hạt cơm nấu lên vừa có vị ngọt dẻo lại vừa có vị đắng cay',
        'Khi ăn cơm không nên bưng bát đầy kẻo bị nóng bỏng tay',
        'Chỉ nên ăn bánh mì chứ không nên ăn cơm gạo nếp dẻo thơm'
      ],
      '"Đắng cay muôn phần" chỉ bao mồ hôi nhọc nhằn của nhà nông để làm ra hạt gạo dẻo thơm, nhắc ta quý trọng lương thực.'
    ],
    [
      'Thành ngữ "Bốn biển một nhà" mang ý nghĩa gì cao đẹp?',
      'Con người khắp mọi miền, mọi dân tộc đoàn kết thương yêu gắn bó thân thiết như anh em một nhà',
      [
        'Ngôi nhà xây ở giữa hòn đảo có cả bốn phía đều nhìn ra biển',
        'Trên toàn thế giới chỉ có đúng bốn vùng biển nối thông vào một ngôi nhà',
        'Mỗi gia đình đều nên chuyển ra bờ biển để xây nhà sinh sống'
      ],
      '"Bốn biển một nhà" thể hiện tinh thần đoàn kết rộng lớn, hữu nghị thân ái khắp muôn phương.'
    ],
    [
      'Câu tục ngữ "Tay làm hàm nhai, tay quai miệng trễ" khẳng định chân lí gì?',
      'Có chăm chỉ lao động thì mới tạo ra của cải nuôi sống bản thân ấm no, lười biếng ắt thiếu thốn',
      [
        'Khi đang ăn cơm thì hai tay phải vung quai thật mạnh mới ngon',
        'Người làm nghề thợ thủ công thường hay bị mỏi quai hàm',
        'Chỉ cần nói thật khéo miệng là không cần phải động tay làm việc'
      ],
      'Câu tục ngữ đề cao giá trị thiết thực của lao động chân chính và phê phán thói biếng nhác.'
    ],
    [
      'Thành ngữ "Gần mực thì đen, gần đèn thì rạng" khuyên học sinh điều gì trong việc chọn bạn và môi trường rèn luyện?',
      'Gần gũi bạn tốt, môi trường tốt giúp ta học điều hay và tiến bộ; tiếp xúc thói xấu dễ bị ảnh hưởng xấu',
      [
        'Khi viết bút mực phải ngồi thật xa lọ mực kẻo dây bẩn ra tay áo',
        'Ngồi học càng dí sát mắt vào bóng đèn điện thì mắt càng sáng rõ',
        'Không nên giúp đỡ những bạn đang học yếu hơn mình trong lớp'
      ],
      '"Mực" và "đèn" là hình ảnh ẩn dụ khuyên ta biết chọn điều hay lẽ phải, gần người tốt để rèn luyện tiến bộ.'
    ],
    [
      'Câu tục ngữ "Kiến tha lâu cũng đầy tổ" gần gũi ý nghĩa nhất với câu tục ngữ nào dưới đây?',
      'Có công mài sắt, có ngày nên kim',
      ['Ăn quả nhớ kẻ trồng cây', 'Lá lành đùm lá rách', 'Chị ngã em nâng'],
      'Cả hai câu tục ngữ đều ca ngợi lòng kiên trì, tích lũy bền bỉ từng chút một sẽ làm nên thành quả lớn.'
    ],
    [
      'Thành ngữ "Một nắng hai sương" gợi tả điều gì?',
      'Sự lao động vất vả, dãi dầu sớm khuya ngoài đồng ruộng của người nông dân',
      [
        'Một ngày mùa thu có buổi trưa nắng nhẹ và hai buổi có sương mờ',
        'Cách phơi bánh tráng ngoài sân qua một buổi nắng và hai đêm sương',
        'Dự báo thời tiết chính xác cho vùng núi cao vào dịp cuối năm'
      ],
      '"Một nắng hai sương" khắc họa nỗi nhọc nhằn thức khuya dậy sớm dầm sương dãi nắng của người lao động.'
    ],
    [
      'Câu tục ngữ "Giấy rách phải giữ lấy lề" khuyên con người giữ gìn phẩm chất gì?',
      'Dù gặp hoàn cảnh nghèo khó, vất vả đến đâu vẫn phải giữ vững nhân cách, đạo đức và nền nếp tốt đẹp',
      [
        'Quyển vở cũ bị rách bìa thì chỉ cần cắt giữ lại phần lề giấy trắng bên trái',
        'Khi viết chính tả không được viết chữ lấn ra ngoài đường kẻ lề đỏ',
        'Sách báo cũ trong nhà tuyệt đối không được đem quyên góp kế hoạch nhỏ'
      ],
      'Mượn chuyện giữ lề trang sách dù giấy đã sờn rách, tục ngữ dạy con người trọng danh dự, giữ phẩm giá trong mọi hoàn cảnh.'
    ],
    [
      'Thành ngữ "Đồng sức đồng lòng" có nghĩa là gì?',
      'Cùng chung một ý chí và hợp sức chặt chẽ để hoàn thành mục tiêu chung',
      [
        'Hai bạn học sinh có cân nặng và sức chạy ngang bằng hệt nhau',
        'Mọi người trong nhóm đều mặc đồng phục giống màu nhau đi dã ngoại',
        'Ai cũng chờ người khác làm trước rồi mình mới bắt chước làm theo'
      ],
      '"Đồng sức đồng lòng" (đồng tâm hiệp lực) là chìa khóa tạo nên sức mạnh tập thể.'
    ],

    // 3. Biến đổi kiểu câu & phát hiện, sửa lỗi dấu câu / dùng từ Lớp 3 (24 câu)
    [
      'Chuyển câu kể "Đội cứu hộ hoàn thành cây cầu phao rất nhanh." thành câu cảm phù hợp nhất:',
      'Ồ, đội cứu hộ hoàn thành cây cầu phao nhanh quá!',
      [
        'Đội cứu hộ đã hoàn thành cây cầu phao nhanh chưa?',
        'Đội cứu hộ hãy hoàn thành cây cầu phao thật nhanh nhé!',
        'Đội cứu hộ là những người lắp ghép cây cầu phao qua sông.'
      ],
      'Thêm từ cảm thán "Ồ... quá!" và dấu chấm than (!) giữ nguyên ý khen tốc độ mà chuyển đúng sang câu cảm.'
    ],
    [
      'Chuyển câu kể "Học sinh tắt các thiết bị điện trước khi rời phòng Tin học." thành câu khiến đúng và lịch sự:',
      'Các bạn học sinh hãy nhớ tắt các thiết bị điện trước khi rời phòng Tin học nhé!',
      [
        'Ai đã tắt các thiết bị điện trước khi rời phòng Tin học thế?',
        'Phòng Tin học của trường mình hôm nay sáng và mát biết bao!',
        'Các thiết bị điện trong phòng Tin học đều còn rất mới.'
      ],
      'Thêm từ cầu khiến "hãy nhớ... nhé!" và dấu (!) biến câu kể thành lời nhắc nhở, đề nghị hợp chuẩn.'
    ],
    [
      'Chuyển câu kể "Cánh buồm đỏ thắm nổi bật trên nền biển xanh." thành câu hỏi đúng:',
      'Cánh buồm đỏ thắm có nổi bật trên nền biển xanh không?',
      [
        'Ôi, cánh buồm đỏ thắm nổi bật trên nền biển xanh biết bao!',
        'Em hãy tô màu đỏ thắm cho cánh buồm trên nền biển xanh nhé!',
        'Cánh buồm đỏ thắm như ngọn lửa nhỏ trên nền biển xanh.'
      ],
      'Thêm cặp từ nghi vấn "có ... không?" và dấu chấm hỏi (?) chuyển đúng thành câu hỏi.'
    ],
    [
      'Câu văn nào dưới đây mắc lỗi dùng SAI dấu câu cuối câu?',
      'Cậu có biết ngọn hải đăng Đại Lãnh nằm ở tỉnh nào không.',
      [
        'Ngọn hải đăng Đại Lãnh là nơi đón ánh bình minh rất sớm trên đất liền.',
        'Chao ôi, nhìn từ đỉnh hải đăng xuống mặt biển bao la hùng vĩ quá!',
        'Chúng mình hãy giữ yên lặng để nghe chú gác đèn kể chuyện đảo xa nhé!'
      ],
      'Câu "Cậu có biết... không." là câu hỏi trực tiếp nhưng lại đặt dấu chấm (.) thay vì dấu chấm hỏi (?) nên sai.'
    ],
    [
      'Câu văn nào dưới đây đặt dấu phẩy SAI vị trí làm đứt mạch chủ ngữ – vị ngữ?',
      'Đàn hải âu trắng muốt, đang chao liệng trên ngọn sóng bạc đầu.',
      [
        'Buổi chiều, đàn hải âu trắng muốt đang chao liệng trên ngọn sóng bạc đầu.',
        'Đàn hải âu trắng muốt, chim nhạn biển và cò trắng cùng bay về mỏm đá.',
        'Trên bầu trời biển, đàn hải âu chao cánh, liệng vòng rồi đáp xuống mũi thuyền.'
      ],
      'Không được đặt dấu phẩy ngăn cách trực tiếp giữa chủ ngữ "Đàn hải âu trắng muốt" và vị ngữ "đang chao liệng...".'
    ],
    [
      'Phát hiện lỗi dùng dấu hai chấm chưa đúng trong các câu dưới đây:',
      'Em rất thích đọc truyện cổ tích: của nhà văn An-đéc-xen.',
      [
        'Em thích đọc nhiều truyện của An-đéc-xen: Nàng tiên cá, Chú lính chì dũng cảm, Bầy thiên nga.',
        'Cô thủ thư nhẹ nhàng nhắc: "Các em nhớ đặt sách về đúng kệ phân loại nhé!"',
        'Vườn trường em trồng ba loài hoa mùa xuân: hoa cúc vàng, hoa thược dược và hoa đồng tiền.'
      ],
      '"Truyện cổ tích của nhà văn An-đéc-xen" là một cụm danh từ liền mạch, đặt dấu hai chấm ở giữa là sai.'
    ],
    [
      'Đọc hai câu: "Bạn Minh rất say mê lắp ráp mô hình cầu gỗ. Bạn Minh đã tự thiết kế ba mẫu cầu treo khác nhau." Cách sửa nào giúp hai câu liên kết tự nhiên, tránh lặp từ "Bạn Minh" nặng nề?',
      'Thay từ "Bạn Minh" ở câu thứ hai bằng từ "Cậu ấy" (hoặc "Bạn ấy")',
      [
        'Xóa bỏ hoàn toàn chủ ngữ câu thứ hai khiến câu mất nghĩa',
        'Đổi từ "Bạn Minh" ở câu thứ hai thành "Cô giáo chủ nhiệm"',
        'Thêm từ "Bạn Minh" lặp lại thêm hai lần nữa ở cuối câu hai'
      ],
      'Dùng từ ngữ thay thế "Cậu ấy / Bạn ấy" ở câu sau giúp đoạn văn mạch lạc, không bị lỗi lặp từ.'
    ],
    [
      'Câu nào dưới đây dùng từ CHƯA hợp ngữ cảnh khen ngợi phẩm chất tốt đẹp?',
      'Bạn Nam rất "kiêu căng" nên luôn nhiệt tình giảng bài giúp các bạn trong tổ.',
      [
        'Bạn Nam rất nhiệt tình nên luôn sẵn sàng giảng bài giúp các bạn trong tổ.',
        'Nhờ tính cẩn thận, bài kiểm tra của Mai không mắc một lỗi chính tả nào.',
        'Các chú lính cứu hỏa dũng cảm lao vào dập tắt đám cháy cứu tài sản cho dân.'
      ],
      '"Kiêu căng" là nét tính cách tự phụ đáng chê, không thể dẫn tới hành động đẹp nhiệt tình giúp bạn.'
    ],
    [
      'Điền lần lượt các dấu câu đúng vào 3 ô trống trong đoạn sau: "Thấy mây đen kéo đến [1] Lan vội reo lên [2] [3] Mẹ ơi, trời sắp mưa rào rồi!"',
      '[1] dấu phẩy (,) — [2] dấu hai chấm (:) — [3] dấu ngoặc kép mở (hoặc xuống dòng gạch ngang)',
      [
        '[1] dấu chấm hỏi (?) — [2] dấu chấm (.) — [3] dấu phẩy (,)',
        '[1] dấu chấm than (!) — [2] dấu chấm hỏi (?) — [3] dấu chấm (.)',
        '[1] dấu hai chấm (:) — [2] dấu phẩy (,) — [3] dấu chấm hỏi (?)'
      ],
      'Sau cụm trạng ngữ đặt dấu phẩy [1]; sau "reo lên" đặt dấu hai chấm [2] và mở ngoặc kép/gạch ngang [3] dẫn lời nói trực tiếp.'
    ],
    [
      'Câu văn "Trên cánh đồng lúa chín vàng ươm vào mỗi buổi sáng mùa gặt." mắc lỗi gì về cấu tạo câu?',
      'Câu chưa trọn vẹn (mới chỉ có bộ phận chỉ nơi chốn và thời gian, thiếu hẳn chủ ngữ và vị ngữ)',
      [
        'Câu viết sai chính tả từ "cánh đồng" và từ "mùa gặt"',
        'Câu sử dụng quá nhiều dấu chấm hỏi không cần thiết',
        'Câu dùng sai từ so sánh "như" ở đầu câu văn'
      ],
      'Cả câu mới nêu khung cảnh "Trên cánh đồng... vào mỗi buổi sáng...", chưa có chủ thể (Ai/Cái gì) làm gì hoặc thế nào.'
    ],
    [
      'Cách sửa nào biến cụm "Trên cánh đồng lúa chín vàng ươm vào buổi sáng mùa gặt..." thành câu hoàn chỉnh, đúng ngữ pháp?',
      'Trên cánh đồng lúa chín vàng ươm vào buổi sáng mùa gặt, các bác nông dân đang rộn ràng gặt lúa.',
      [
        'Trên cánh đồng lúa chín vàng ươm vào buổi sáng mùa gặt của thôn Đoài.',
        'Trên cánh đồng lúa chín vàng ươm và dưới bầu trời xanh buổi sáng mùa gặt.',
        'Vào buổi sáng mùa gặt trên khắp những cánh đồng lúa chín vàng ươm.'
      ],
      'Bổ sung cụm chủ – vị "các bác nông dân đang rộn ràng gặt lúa" giúp câu có đầy đủ thành phần chính.'
    ],
    [
      'Trong câu "Chiếc cầu mới vừa khánh thành đã giúp việc đi lại của bà con hai xã trở nên vô cùng khó khăn.", từ nào dùng sai logic thực tế cần sửa lại?',
      'Từ "khó khăn" dùng sai, cần sửa thành "thuận tiện" (hoặc "dễ dàng")',
      [
        'Từ "chiếc cầu" dùng sai, cần sửa thành "con đò nhỏ"',
        'Từ "khánh thành" dùng sai, cần sửa thành "hư hỏng"',
        'Từ "bà con" dùng sai, cần sửa thành "đàn hải âu"'
      ],
      'Cầu mới khánh thành nối hai xã giúp giao thông "thuận tiện, dễ dàng" chứ không phải "khó khăn".'
    ],
    [
      'Câu nào dưới đây viết ĐÚNG quy tắc viết hoa danh hiệu, huân chương hoặc ngày lễ lớn Lớp 3?',
      'Ngày Quốc tế Thiếu nhi mồng Một tháng Sáu là ngày hội vui của trẻ em.',
      [
        'ngày quốc tế thiếu nhi mồng một tháng sáu là ngày hội vui của trẻ em.',
        'Ngày quốc Tế thiếu Nhi mồng một tháng Sáu là ngày hội vui của trẻ em.',
        'Ngày Quốc tế thiếu nhi Mồng một Tháng sáu là ngày hội vui của trẻ em.'
      ],
      'Tên ngày lễ lớn viết hoa chữ cái đầu tạo thành tên gọi riêng: Ngày Quốc tế Thiếu nhi.'
    ],
    [
      'Chọn câu khiến phù hợp nhất để viết lên tấm biển nhỏ đặt cạnh thảm cỏ hoa trong sân trường:',
      'Xin đừng giẫm chân lên cỏ và ngắt hoa!',
      [
        'Thảm cỏ và bồn hoa sân trường hôm nay có xanh tươi không?',
        'Ai đã trồng những khóm hoa mười giờ dọc lối đi này thế?',
        'Bồn hoa trước cửa lớp Ba gồm có hoa hồng và hoa cúc vàng.'
      ],
      '"Xin đừng giẫm chân lên cỏ và ngắt hoa!" là câu khiến lịch sự, ngắn gọn, đúng mục đích biển nhắc nhở.'
    ],
    [
      'Câu nào dưới đây dùng từ láy gợi tả âm thanh CHƯA phù hợp với sự vật được tả?',
      'Dòng suối nhỏ đầu nguồn chảy "ầm ầm như sấm nổ" qua kẽ lá cỏ mềm.',
      [
        'Dòng suối nhỏ đầu nguồn chảy róc rách qua những viên sỏi trắng.',
        'Gió mùa thu thổi xào xạc qua vòm lá bàng ngoài hiên lớp.',
        'Đàn chim khuyên hót líu lo trên cành khế ngọt sau nhà.'
      ],
      'Suối nhỏ chảy nhẹ qua kẽ cỏ nên dùng "róc rách / rì rầm"; tả "ầm ầm như sấm nổ" chỉ hợp với thác lớn mùa lũ.'
    ],
    [
      'Muốn biến câu hỏi "Sao chúng mình không tận dụng bìa các-tông cũ để làm mô hình nhà nổi nhỉ?" thành một lời đề nghị trực tiếp (câu khiến), em viết lại thế nào?',
      'Chúng mình hãy tận dụng bìa các-tông cũ để làm mô hình nhà nổi đi!',
      [
        'Bìa các-tông cũ có dùng để làm mô hình nhà nổi được không?',
        'Mô hình nhà nổi làm từ bìa các-tông cũ trông khéo quá!',
        'Nhóm một đã dùng bìa các-tông cũ để làm mô hình nhà nổi.'
      ],
      'Dùng cấu trúc "Chúng mình hãy... đi!" diễn đạt trực tiếp lời đề nghị sáng tạo tái chế.'
    ],
    [
      'Trong câu "Bác thợ rèn dùng búa đập vào thanh sắt nung đỏ làm bắn ra những tia sáng lấp lánh như hoa pháo.", nếu thay từ "như" bằng dấu phẩy thì phép so sánh có còn rõ nghĩa không?',
      'Không, bỏ từ "như" thay bằng dấu phẩy sẽ làm đứt quan hệ so sánh khiến câu lủng củng',
      [
        'Còn nguyên phép so sánh và câu văn hay hơn gấp đôi',
        'Câu văn sẽ tự động chuyển thành một câu hỏi tu từ',
        'Câu văn biến thành lời đối thoại trực tiếp của bác thợ rèn'
      ],
      'Trong câu này, từ so sánh "như" là cầu nối ngữ pháp bắt buộc giữa "những tia sáng lấp lánh" và "hoa pháo".'
    ],
    [
      'Câu nào dưới đây sử dụng ĐÚNG cặp từ chỉ nguyên nhân – kết quả phù hợp trình độ Lớp 3?',
      'Nhờ chăm chỉ luyện đọc mỗi tối nên giọng đọc của Hà ngày càng lưu loát, diễn cảm.',
      [
        'Nhờ chăm chỉ luyện đọc mỗi tối nhưng giọng đọc của Hà ngày càng lưu loát.',
        'Tuy trời mưa rất to nên các bạn vẫn đến lớp đúng giờ quy định.',
        'Vì cây cầu mới rất vững chắc nhưng xe chở sách qua suối rất an toàn.'
      ],
      '"Nhờ ... nên ..." kết nối đúng quan hệ nguyên nhân tốt dẫn đến kết quả tốt (còn "Tuy... nhưng..." dùng cho hai ý trái ngược).'
    ],
    [
      'Câu nào dưới đây đặt dấu chấm hỏi ĐÚNG cho câu hỏi gián tiếp hay câu hỏi trực tiếp?',
      'Bố ơi, bao giờ gia đình mình mới được ra thăm ngọn hải đăng Kê Gà ạ?',
      [
        'Em rất muốn biết bao giờ gia đình mình được ra thăm hải đăng Kê Gà?',
        'Mẹ kể cho em nghe ngọn hải đăng Kê Gà được xây bằng đá hoa cương lúc nào?',
        'Chưa ai trả lời được câu hỏi ai là người thắp ngọn đèn biển đầu tiên?'
      ],
      'Chỉ câu trực tiếp hỏi bố "Bố ơi, bao giờ... ạ?" mới dùng dấu (?); ba câu còn lại là câu kể chứa từ nghi vấn nên cuối câu đặt dấu chấm (.).'
    ],
    [
      'Trong câu "Lá cờ Tổ quốc đỏ thắm tung bay phấp phới trên đỉnh cột cờ Lũng Cú.", nếu muốn nhấn mạnh cảm xúc tự hào thành câu cảm, cách viết nào tự nhiên nhất?',
      'Đẹp và thiêng liêng biết bao hình ảnh lá cờ Tổ quốc đỏ thắm tung bay phấp phới trên đỉnh cột cờ Lũng Cú!',
      [
        'Lá cờ Tổ quốc trên đỉnh cột cờ Lũng Cú có màu gì thế?',
        'Các anh chiến sĩ hãy kéo lá cờ Tổ quốc lên đỉnh cột cờ nhé!',
        'Cột cờ Lũng Cú nằm ở điểm cực Bắc của tỉnh Hà Giang.'
      ],
      'Cụm cảm thán "Đẹp và thiêng liêng biết bao..." cùng dấu chấm than diễn tả trọn vẹn niềm tự hào dân tộc.'
    ],
    [
      'Phát hiện từ viết SAI chính tả trong câu: "Đoàn thám hiểm vượt qua con đường gập gềnh để khám phá hang động kì diệu."',
      'Từ "gập gềnh" viết sai, phải sửa thành "gập ghềnh" (trước "ê" viết "gh")',
      [
        'Từ "thám hiểm" viết sai, phải sửa thành "thám hiễm"',
        'Từ "khám phá" viết sai, phải sửa thành "khám fá"',
        'Từ "kì diệu" viết sai, phải sửa thành "cì diệu"'
      ],
      'Theo quy tắc chính tả g/gh: trước âm "ê" bắt buộc phải viết "gh" → "gập ghềnh".'
    ],
    [
      'Phát hiện từ viết SAI chính tả trong câu: "Buổi lễ khai giảng diễn ra trang nghêm dưới bầu trời thu trong sáng."',
      'Từ "trang nghêm" viết sai vần, phải sửa thành "trang nghiêm" (vần "iêm")',
      [
        'Từ "khai giảng" viết sai, phải sửa thành "khai dảng"',
        'Từ "diễn ra" viết sai, phải sửa thành "giễn ra"',
        'Từ "trong sáng" viết sai, phải sửa thành "chong sáng"'
      ],
      'Sau "ngh" phải có nguyên âm đôi "iê" tạo vần "iêm": "trang nghiêm".'
    ],
    [
      'Trong câu "Cô giáo khen bức tranh của Tùng có bố cục hài hòa, màu sắc tươi sáng.", hai tính từ "hài hòa" và "tươi sáng" bổ sung ý nghĩa cho những sự vật nào?',
      '"Hài hòa" tả bố cục bức tranh; "tươi sáng" tả màu sắc bức tranh',
      [
        'Cả hai từ đều tả giọng nói của cô giáo chủ nhiệm',
        '"Hài hòa" tả kích thước khung gỗ; "tươi sáng" tả ánh nắng ngoài sân',
        'Cả hai từ đều chỉ hoạt động pha màu nước của bạn Tùng'
      ],
      'Cấu trúc song hành gắn chính xác từng tính từ với danh từ đứng trước: bố cục hài hòa, màu sắc tươi sáng.'
    ],
    [
      'Chọn câu văn viết đúng chính tả cả 3 cặp âm dễ nhầm (s/x, tr/ch, r/d/gi):',
      'Sáng sớm, những giọt sương trong vắt đọng trên cành trúc rì rào trước gió xuân.',
      [
        'Xáng sớm, những dọt sương chong vắt đọng trên cành trúc rì rào trước gió xuân.',
        'Sáng xớm, những giọt xương trong vắt đọng trên cành chúc rì rào trước gió xuân.',
        'Sáng sớm, những rọt sương trong vắt đọng chên cành trúc dì dào trước gió suân.'
      ],
      'Câu đúng chuẩn tất cả các tiếng: Sáng sớm, giọt sương, trong vắt, trên, cành trúc, rì rào, trước, gió xuân.'
    ],

    // 4. Đọc hiểu bức thư / thông báo / đoạn văn Lớp 3 & sắp xếp mạch văn (20 câu)
    [
      'Khi viết một bức thư ngắn gửi bạn ở xa (chương trình Tiếng Việt Lớp 3), phần đầu bức thư bắt buộc phải có thông tin gì ở dòng đầu tiên?',
      'Địa điểm và thời gian (ngày, tháng, năm) viết thư, tiếp theo là lời thưa gửi thân mật',
      [
        'Lời chúc sức khỏe cuối thư và chữ kí họ tên đầy đủ của người viết',
        'Danh sách điểm kiểm tra tất cả các môn học từ lớp Một đến lớp Ba',
        'Bản vẽ sơ đồ chi tiết các phòng học trong trường tiểu học'
      ],
      'Cấu trúc chuẩn của bức thư Lớp 3 mở đầu bằng dòng ghi địa điểm, ngày tháng năm viết thư rồi đến lời chào/thưa gửi.'
    ],
    [
      'Trong một bản "Thông báo sinh hoạt câu lạc bộ Sáng tạo trẻ", những thông tin cốt lõi nào người đọc cần nắm rõ nhất để tham gia đúng?',
      'Thời gian, địa điểm tổ chức, thành phần tham gia và nội dung/dụng cụ cần chuẩn bị',
      [
        'Màu sơn tường của phòng họp và năm sản xuất chiếc đồng hồ treo tường',
        'Quê quán của tất cả các bạn học sinh đang theo học tại trường',
        'Thực đơn bữa sáng của ban chủ nhiệm câu lạc bộ vào tuần trước'
      ],
      'Một bản thông báo hoạt động luôn cung cấp rõ thời gian, địa điểm, đối tượng và nội dung chuẩn bị để người nhận thực hiện đúng.'
    ],
    [
      'Đọc đoạn thông báo: "Thứ Bảy ngày 15/3, từ 7 giờ 30 đến 10 giờ, Liên đội tổ chức Ngày hội Đổi sách cũ lấy cây xanh tại sân thư viện. Mỗi đội viên mang ít nhất 2 quyển truyện cũ còn nguyên trang để đổi 1 chậu sen đá." Để đổi được chậu sen đá, học sinh cần mang gì và đến đâu?',
      'Mang ít nhất 2 quyển truyện cũ còn nguyên trang đến sân thư viện sáng thứ Bảy ngày 15/3',
      [
        'Mang 1 chậu sen đá từ nhà đến lớp học vào chiều Chủ nhật để đổi lấy truyện mới',
        'Mang 2 tờ báo cũ đã rách bìa đến phòng truyền thống vào lúc 11 giờ trưa',
        'Chỉ cần mang thẻ thư viện đến cổng trường mà không cần mang theo sách truyện'
      ],
      'Đối chiếu đúng thời gian (7h30–10h ngày 15/3), địa điểm (sân thư viện) và điều kiện (≥ 2 quyển truyện cũ còn nguyên trang).'
    ],
    [
      'Đọc đoạn văn: "Đảo Yến nhìn từ xa như một viên ngọc xanh nổi giữa biển khơi. Quanh vách đá cheo leo, hàng vạn chim yến chao liệng dệt tổ bằng chính nước bọt kết tinh trắng ngà. Người gác đảo ngày đêm thầm lặng bảo vệ từng vòm hang cho đàn chim yên tâm làm tổ." Ý chính của cả đoạn văn là gì?',
      'Vẻ đẹp đặc sắc của Đảo Yến và công việc thầm lặng bảo vệ đàn chim yến của người gác đảo',
      [
        'Hướng dẫn cách nấu món chè tổ yến đường phèn bổ dưỡng tại gia đình',
        'Kể về cơn bão mùa thu làm sóng biển dâng cao quanh các hòn đảo',
        'So sánh kích thước của chim yến biển với chim sẻ đồng bằng'
      ],
      'Đoạn văn giới thiệu từ cảnh quan Đảo Yến, tập tính làm tổ của chim yến đến sự gìn giữ tận tụy của người gác đảo.'
    ],
    [
      'Trong đoạn văn về Đảo Yến ở trên, từ "kết tinh" khi nói về tổ yến giúp em hiểu tổ yến được hình thành thế nào?',
      'Đông đặc, kết đọng lại từng sợi nhỏ tinh khiết, quý giá qua nhiều ngày lao động bền bỉ của chim yến',
      [
        'Chim yến nhặt cành tre khô ngoài bãi cát đem buộc lại bằng dây cước',
        'Người gác đảo dùng xi măng trắng trát sẵn thành chiếc tổ trên vách đá',
        'Sóng biển đánh bọt nước bắn lên vách đá rồi đóng băng lại ngay lập tức'
      ],
      '"Kết tinh" gợi quá trình nước bọt chim yến se khô dần từng sợi mảnh trắng ngà tạo nên chiếc tổ quý.'
    ],
    [
      'Đọc đoạn văn: "Ông ngoại tôi là thợ mộc đóng thuyền lâu năm ở làng chài. Trước khi ghép mỗi tấm ván mạn thuyền, ông đều áp mắt ngắm đường bào thẳng tắp rồi dùng lòng bàn tay miết dọc thớ gỗ kiểm tra độ khít. Ông bảo: Một khe hở bằng sợi tóc trên bờ cũng thành dòng nước rò giữa biển khơi." Lời nói của ông ngoại dạy bài học gì?',
      'Làm việc gì cũng phải cẩn trọng, chính xác từ chi tiết nhỏ nhất vì sai sót nhỏ có thể gây hậu quả lớn',
      [
        'Chỉ cần dùng tóc để bịt kín các khe hở giữa những tấm ván đóng thuyền',
        'Đóng thuyền trên bờ rất dễ dàng nên không cần dùng thước hay bào gỗ',
        'Ra giữa biển khơi nước mặn sẽ tự làm gỗ nở ra bít kín mọi khe hở lớn'
      ],
      'Câu nói sâu sắc của người thợ già đề cao tinh thần trách nhiệm và sự tỉ mỉ tuyệt đối để bảo vệ an toàn trên biển.'
    ],
    [
      'Đọc đoạn văn: "Lần đầu đứng trước micro giới thiệu mô hình cầu xoay của nhóm, tay Thảo hơi run và giọng lí nhí. Nhìn xuống hàng ghế đầu, thấy cô giáo khẽ gật đầu mỉm cười khích lệ và các bạn trong nhóm giơ ngón cái cổ vũ, Thảo hít sâu một hơi rồi thuyết trình rành mạch đến cuối bài." Điều gì đã tiếp thêm sự tự tin cho Thảo?',
      'Ánh mắt, nụ cười khích lệ của cô giáo cùng sự cổ vũ ấm áp của các bạn cùng nhóm',
      [
        'Chiếc micro trong hội trường bất ngờ bị mất điện nên không ai nghe thấy nữa',
        'Cô giáo cho phép bạn khác lên đọc thay toàn bộ bài thuyết trình của Thảo',
        'Thảo đã từng đạt giải Nhất hùng biện cấp thành phố nhiều năm liên tiếp'
      ],
      'Sự động viên kịp thời của cô giáo và đồng đội đã giúp Thảo vượt qua nỗi run ban đầu để tỏa sáng.'
    ],
    [
      'Khi viết một tấm bưu thiếp chúc mừng ông bà nhân dịp Tết Nguyên đán, lời viết trên bưu thiếp cần có đặc điểm gì?',
      'Ngắn gọn, chữ viết nắn nót, xưng hô lễ phép và thể hiện tình cảm kính yêu, lời chúc tốt đẹp',
      [
        'Dài ít nhất năm trang giấy kể chi tiết mọi bài học ở trên trường',
        'Chỉ ghi mỗi tên của mình mà không cần ghi gửi ai hay chúc điều gì',
        'Dùng toàn kí hiệu viết tắt để người nhận phải tự đoán nội dung'
      ],
      'Bưu thiếp có khuôn khổ nhỏ nên lời chúc cần súc tích, chân thành, lễ phép và trình bày sạch đẹp.'
    ],
    [
      'Đọc đoạn văn: "Rừng ngập mặn Cần Giờ được mệnh danh là \'lá phổi xanh\' ở cửa ngõ phía Đông Nam Thành phố Hồ Chí Minh. Không chỉ lọc sạch bầu không khí, hệ rễ đước chằng chịt nơi đây còn giữ đất phù sa và chắn sóng bảo vệ bờ biển." Vì sao tác giả đặt cụm từ "lá phổi xanh" trong dấu ngoặc kép?',
      'Đánh dấu cách gọi giàu hình ảnh (dùng với ý nghĩa đặc biệt) ví rừng cây lọc không khí như lá phổi nuôi cơ thể',
      [
        'Đánh dấu lời nói trực tiếp của một chú kiểm lâm đang tuần tra rừng đước',
        'Báo hiệu đó là tên riêng hành chính bắt buộc ghi trên bản đồ giao thông',
        'Cho biết cụm từ đó viết sai chính tả nên cần đóng khung để sửa lại'
      ],
      'Dấu ngoặc kép đánh dấu từ ngữ dùng theo nghĩa ví von đặc biệt: rừng xanh cung cấp dưỡng khí trong lành như lá phổi.'
    ],
    [
      'Sắp xếp 4 câu sau thành đoạn văn thuật lại một lễ hội đua thuyền mạch lạc nhất:\n(1) Tiếng trống hội vừa dứt, những mái chèo đồng loạt khua sóng đưa các mũi thuyền rồng vút đi băng băng.\n(2) Sáng mồng Bốn Tết, đôi bờ sông quê em rợp cờ hoa đón hội đua thuyền truyền thống.\n(3) Kết thúc cuộc đua, cả dòng sông vang dội tiếng vỗ tay chúc mừng tinh thần đoàn kết, dẻo dai của các đội chèo.\n(4) Trên khán đài và dọc hai triền đê, bà con reo hò cổ vũ vang dậy mỗi khi hai đội bám sát nhau từng mét nước.',
      '(2) → (1) → (4) → (3)',
      [
        '(1) → (4) → (2) → (3)',
        '(3) → (2) → (1) → (4)',
        '(2) → (3) → (4) → (1)'
      ],
      'Mạch kể lễ hội theo đúng trình tự thời gian: giới thiệu mở hội (2) → xuất phát (1) → cao trào cổ vũ (4) → kết thúc & cảm nghĩ (3).'
    ],
    [
      'Sắp xếp 4 câu sau thành đoạn văn tả cây phượng sân trường hợp lí nhất:\n(1) Thân phượng to xù xì màu nâu sẫm, hai bạn nhỏ nối vòng tay mới ôm xuể gốc cây.\n(2) Giữa sân trường em sừng sững một cây phượng vĩ đã gắn bó với bao thế hệ học trò.\n(3) Dưới bóng mát và sắc hoa thân thương ấy, chúng em đã lưu giữ biết bao kỉ niệm tuổi học trò hồn nhiên.\n(4) Mỗi độ tháng Năm về, cả vòm lá xanh như chiếc ô lớn bỗng thắp lên muôn chùm hoa đỏ rực trong tiếng ve ngân.',
      '(2) → (1) → (4) → (3)',
      [
        '(1) → (4) → (3) → (2)',
        '(4) → (1) → (2) → (3)',
        '(3) → (2) → (1) → (4)'
      ],
      'Bố cục đoạn văn miêu tả chuẩn: mở đoạn giới thiệu cây (2) → tả gốc, thân (1) → tả vòm lá và hoa mùa hè (4) → kết đoạn nêu cảm nghĩ (3).'
    ],
    [
      'Sắp xếp 4 câu sau thành đoạn văn kể về một sáng kiến nhỏ bảo vệ môi trường:\n(1) Thấy góc sân sau giờ ra chơi hay còn sót vỏ hộp sữa giấy, nhóm em bàn nhau làm một mô hình "Chú cá voi ăn vỏ hộp".\n(2) Từ ngày có chú cá voi ngộ nghĩnh ấy, các bạn nhỏ hào hứng bỏ rác đúng chỗ khiến sân trường sạch hẳn.\n(3) Chúng em tận dụng thùng giấy cứng lớn cắt hình chú cá voi xanh miệng rộng đặt ngay cạnh thùng phân loại rác.\n(4) Thầy hiệu trưởng đã biểu dương sáng kiến nhỏ mà thiết thực của nhóm trong giờ chào cờ đầu tuần.',
      '(1) → (3) → (2) → (4)',
      [
        '(3) → (1) → (4) → (2)',
        '(4) → (2) → (3) → (1)',
        '(2) → (1) → (3) → (4)'
      ],
      'Trình tự logic câu chuyện sáng tạo: phát hiện vấn đề & nảy ý tưởng (1) → bắt tay chế tạo (3) → hiệu quả thực tế (2) → được biểu dương (4).'
    ],
    [
      'Đọc đoạn trích bức thư: "Hải Dương, ngày 10 tháng 4 năm 2026. Nam thân mến! Hôm qua nhận được bức ảnh cây cầu gỗ trên đảo mà cậu vẽ tặng, tớ vui lắm..." Người viết thư là ai và người nhận thư là ai?',
      'Người nhận thư là bạn Nam; người viết là một người bạn thân của Nam sống ở Hải Dương',
      [
        'Người viết thư là bạn Nam đang sống ngoài đảo gửi về Hải Dương',
        'Người nhận thư là thầy giáo dạy Mĩ thuật ở Hải Dương',
        'Nam vừa là người viết thư vừa là người tự gửi thư cho chính mình'
      ],
      'Lời chào đầu thư "Nam thân mến!" xác định rõ Nam là người nhận thư, còn người bạn ở Hải Dương là người viết thư.'
    ],
    [
      'Trong một đoạn văn nêu tình cảm, cảm xúc đối với một người bạn tốt, yếu tố nào giúp bài viết chân thực và gây xúc động nhất cho người đọc?',
      'Kể lại một kỉ niệm, hành động cụ thể mà bạn đã sẻ chia cùng mình kèm cảm xúc chân thành',
      [
        'Chỉ chép lặp đi lặp lại mười lần câu "Em rất quý mến bạn ấy"',
        'Liệt kê chi tiết số đo chiều cao của tất cả học sinh trong khối Ba',
        'Sao chép nguyên văn một bài thơ tả cảnh biển trong sách giáo khoa'
      ],
      'Chi tiết thực tế gắn với kỉ niệm cụ thể là điểm tựa giúp cảm xúc trong đoạn văn tự nhiên, sâu sắc và thuyết phục.'
    ],
    [
      'Đọc đoạn văn: "Cối xay gió quay cánh trắng đều đặn trên đồi cỏ lộng gió. Nhờ sức gió tự nhiên vô tận ấy, dòng điện sạch được truyền về thắp sáng từng lớp học nhỏ và ngọn đèn cảng cá trên đảo." Đoạn văn muốn giới thiệu lợi ích gì?',
      'Ứng dụng nguồn năng lượng gió sạch để tạo ra điện phục vụ đời sống và học tập trên đảo',
      [
        'Cách dùng cối xay gió để xay lúa gạo thành bột làm bánh cho dân đảo',
        'Tác hại của những cơn gió lớn làm hư hỏng mái ngói các lớp học',
        'Trò chơi gấp chong chóng giấy của các em học sinh vùng đồi núi'
      ],
      'Đoạn văn nêu rõ vai trò của tua-bin/cối xay gió biến sức gió tự nhiên thành điện năng sạch cho hòn đảo.'
    ],
    [
      'Trong câu "Mặc dù cơn mưa chiều làm mặt đất trơn trượt, đội thợ trẻ vẫn hoàn thành việc gia cố mố cầu trước khi trời tối.", từ "Mặc dù" ở đầu câu biểu thị ý nghĩa gì?',
      'Nêu điều kiện khó khăn, bất lợi để làm nổi bật sự nỗ lực vượt khó ở vế câu sau',
      [
        'Giải thích mặt đất trơn trượt chính là lí do giúp làm cầu nhanh hơn',
        'Nêu mục đích đội thợ trẻ mong muốn trời mưa to hơn nữa',
        'Đặt câu hỏi xem cơn mưa chiều kéo dài trong bao nhiêu phút'
      ],
      'Cấu trúc "Mặc dù... vẫn..." nêu nghịch cảnh thời tiết để tôn vinh quyết tâm hoàn thành công việc đúng hạn.'
    ],
    [
      'Khi ghi chép "Sổ tay đọc sách" ở Lớp 3 sau khi đọc xong một câu chuyện hay, những mục nào nên ghi lại để nhớ lâu và học tập cách viết?',
      'Tên truyện, tên tác giả, nhân vật yêu thích, hình ảnh/câu văn đẹp và bài học rút ra',
      [
        'Chỉ ghi kích thước chiều dài, chiều rộng của bìa sách bằng xăng-ti-mét',
        'Chép lại toàn bộ từ trang đầu đến trang cuối không bỏ một chữ nào',
        'Chỉ ghi số thứ tự các trang chẵn có in hình minh họa màu xanh'
      ],
      'Phiếu đọc sách Lớp 3 rèn kĩ năng tóm lược tên bài, tác giả, chi tiết/câu văn ấn tượng và thông điệp ý nghĩa.'
    ],
    [
      'Đọc hai câu văn: "Con đò gỗ mộc mạc đưa bao lứa học trò sang sông suốt hai mươi năm ròng. Nay cây cầu bê tông mới đã nối nhịp đôi bờ, con đò nằm nghỉ dưới bến tre như mỉm cười mãn nguyện." Tâm trạng "mỉm cười mãn nguyện" nhân hóa cho con đò có ý nghĩa gì sâu sắc?',
      'Con đò tự hào vì đã hoàn thành sứ mệnh lịch sử và vui mừng thấy quê hương đổi mới có cầu an toàn hơn',
      [
        'Con đò buồn giận vì từ nay không còn học sinh nào chịu đi đò qua sông nữa',
        'Con đò bị hỏng mái chèo nên không thể tự bơi ra giữa dòng sông lớn',
        'Cây cầu bê tông mới xây thấp quá khiến con đò không chui qua gầm cầu được'
      ],
      'Hình ảnh con đò "mỉm cười mãn nguyện" rất nhân văn: trân trọng quá khứ tần tảo và hân hoan đón sự phát triển của quê hương.'
    ],
    [
      'Chọn câu kết đoạn hay và giàu hình ảnh nhất cho đoạn văn tả "Buổi sớm trên Đảo Sáng Chế":',
      'Nắng mai trải nhẹ trên những nhịp cầu mới dựng, mở ra một ngày lao động và học tập tràn đầy hứng khởi trên hòn đảo thân yêu.',
      [
        'Đoạn văn miêu tả buổi sáng trên đảo của em viết đến dòng này là hết rồi.',
        'Hôm qua lúc buổi tối trời trên đảo tối đen nên không nhìn rõ cây cầu gỗ.',
        'Trong hộp bút của em có hai chiếc bút chì và một cây thước nhựa dài hai mươi xăng-ti-mét.'
      ],
      'Câu kết đoạn khép lại bức tranh bình minh tươi sáng đồng thời mở ra sức sống và tình cảm gắn bó với hòn đảo.'
    ],
    [
      'Đọc bốn dòng thơ của Xuân Quỳnh: "Chữ O tròn trước tiên / Rồi chữ Ô đội mũ / Chữ Ơ thêm râu nữa / Em nhớ mặt chữ rồi!" Cách nhà thơ giúp em nhỏ nhớ ba chữ O, Ô, Ơ thú vị ở điểm nào?',
      'Dùng phép nhân hóa ngộ nghĩnh ("đội mũ, thêm râu") gắn đặc điểm dấu chữ với hình ảnh quen thuộc dễ nhớ',
      [
        'Yêu cầu học sinh phải đo đường kính từng chữ cái bằng compa thật chính xác',
        'Dùng những thuật ngữ ngữ âm học thật phức tạp của bậc đại học',
        'So sánh ba chữ cái với ba ngọn núi đá cao ở vùng biên giới'
      ],
      'Ví dấu mũ chữ Ô như chiếc mũ đội đầu, dấu móc chữ Ơ như chiếc râu nhỏ giúp trẻ thơ học chữ nhẹ nhàng, đầy hứng thú.'
    ]
  ]

  for (const [q, ans, wr, exp] of hardBank) {
    if (col.count('hard') >= TARGET_NEW) break
    col.add('hard', q, ans, wr, exp)
  }

  const extraEasy: readonly QA[] = [
    ['Trong câu "Mặt trăng tròn vành vạnh như chiếc mâm bạc treo lơ lửng giữa trời đêm.", sự vật được đem ra so sánh với mặt trăng là:', 'chiếc mâm bạc', ['bầu trời đêm', 'đám mây xám', 'ngọn tre làng'], 'Từ "như" đối chiếu mặt trăng tròn vành vạnh với hình ảnh "chiếc mâm bạc".'],
    ['Trong câu "Bác rùa già chậm rãi kể chuyện cổ tích cho đàn cá nhỏ dưới hồ.", con vật nào được gọi bằng từ gọi người?', 'Con rùa ("bác rùa già")', ['Hồ nước xanh', 'Tảng đá ven hồ', 'Cành liễu rủ'], 'Con rùa được gọi bằng "bác" và có hành động "kể chuyện cổ tích" như con người.'],
    ['Câu "Em hãy kiểm tra lại các thanh giằng của mô hình cầu trước khi thử tải nhé!" thuộc kiểu câu nào?', 'Câu khiến', ['Câu hỏi', 'Câu cảm', 'Câu kể'], 'Câu có từ cầu khiến "hãy... nhé!" dùng để nhắc nhở, đề nghị nên thuộc kiểu câu khiến.'],
    ['Nhóm từ nào dưới đây thuộc chủ điểm "Quê hương – Đất nước"?', 'giang sơn, non nước, cố hương, Tổ quốc', ['bàn phím, màn hình, chuột máy, loa đài', 'cầu thủ, khung thành, sân cỏ, còi hiệu', 'màu nước, toan vẽ, bút lông, giá vẽ'], 'Các từ "giang sơn, non nước, cố hương, Tổ quốc" đều chỉ quê hương, đất nước.']
  ]
  for (const [q, ans, wr, exp] of extraEasy) {
    if (col.count('easy') >= TARGET_NEW) break
    col.add('easy', q, ans, wr, exp)
  }

  const extraMedium: readonly QA[] = [
    ['Trong câu "Bằng những tấm ván gỗ thông dẻo dai, đội thợ đảo đã ghép xong mặt cầu chỉ trong một buổi sáng.", bộ phận "Bằng những tấm ván gỗ thông dẻo dai" trả lời câu hỏi nào?', 'Bằng gì?', ['Vì sao?', 'Để làm gì?', 'Khi nào?'], 'Cụm mở đầu bằng từ "Bằng..." nêu vật liệu thực hiện công việc nên trả lời cho câu hỏi "Bằng gì?".'],
    ['Câu "Nắng tháng Ba ấm áp hơn cái lạnh se sắt của những ngày cuối đông." sử dụng kiểu so sánh nào?', 'So sánh không ngang bằng (dùng từ "hơn")', ['So sánh ngang bằng (dùng từ "như")', 'Nhân hóa trò chuyện trực tiếp', 'Liệt kê bằng dấu hai chấm'], 'Từ "hơn" đối chiếu mức độ ấm áp khác nhau giữa nắng tháng Ba và ngày cuối đông.'],
    ['Trong câu "Ơi con suối nhỏ, hãy mang giùm ta lời ca bình yên về tận biển lớn nhé!", cách nhân hóa được sử dụng là:', 'Trò chuyện, nhắn gửi trực tiếp với con suối như với một người bạn', ['So sánh con suối nhỏ với dải lụa trắng vắt ngang đồi', 'Đo chiều dài dòng chảy của con suối từ đồi ra biển', 'Liệt kê các loài cá sinh sống trong lòng suối mát'], 'Tiếng gọi "Ơi con suối nhỏ" kèm lời nhắn gửi thể hiện cách nhân hóa trò chuyện trực tiếp với vật.']
  ]
  for (const [q, ans, wr, exp] of extraMedium) {
    if (col.count('medium') >= TARGET_NEW) break
    col.add('medium', q, ans, wr, exp)
  }

  const extraHard: readonly QA[] = [
    [
      'Trong câu thơ "Mặt trời rụt rè nấp sau sườn núi, để lại vệt ráng chiều hồng thắm trên mặt vịnh.", phép nhân hóa "rụt rè nấp" gợi tả cảnh hoàng hôn như thế nào?',
      'Mặt trời từ từ khuất dần sau dãy núi với vẻ e ấp, dịu nhẹ và bình yên lúc chiều buông',
      [
        'Mặt trời buổi trưa đứng bóng tỏa nắng chói chang gay gắt xuống mặt vịnh',
        'Bầu trời nổi giông bão dữ dội che khuất hoàn toàn ráng chiều trên biển',
        'Mặt trời mọc nhanh vọt lên cao vào lúc bình minh đầu ngày mới'
      ],
      'Từ nhân hóa "rụt rè nấp" làm khoảnh khắc mặt trời lặn chậm rãi sau núi trở nên duyên dáng, có tâm hồn.'
    ],
    [
      'Câu tục ngữ "Ăn vóc học hay" khuyên học sinh điều gì?',
      'Ăn uống điều độ để có sức vóc khỏe mạnh và chăm học hỏi để hiểu biết nhiều điều hay, làm việc giỏi',
      [
        'Chỉ cần ăn thật nhiều món ngon là tự nhiên sẽ thuộc hết bài vở trên lớp',
        'Khi đang ngồi ăn cơm thì phải mở sách giáo khoa ra đọc to cùng lúc',
        'Học tập chỉ cần nhớ chữ chứ không cần rèn luyện sức khỏe thân thể'
      ],
      '"Ăn vóc" là ăn để khỏe mạnh, lớn khôn; "học hay" là học để tiếp thu điều tốt đẹp, thông hiểu mở mang trí tuệ.'
    ],
    [
      'Phát hiện câu văn dùng dấu chấm than CHƯA hợp lí và nêu lí do:',
      '"Hôm qua lớp Ba A có bao nhiêu bạn đăng kí tham gia câu lạc bộ Cờ vua!" — sai vì đây là câu hỏi thông tin cần đặt dấu chấm hỏi (?)',
      [
        '"Ôi, chiếc đèn ông sao của bạn khéo tay làm đẹp quá!" — sai vì câu cảm không được dùng dấu chấm than',
        '"Các bạn ơi, hãy xếp hàng ngay ngắn trước khi lên thuyền tham quan nhé!" — sai vì câu khiến phải dùng dấu hỏi',
        '"Chà, nước suối đầu nguồn mát lạnh biết bao!" — sai vì câu này không có cảm xúc nào'
      ],
      'Câu có cụm từ nghi vấn "có bao nhiêu bạn..." dùng để hỏi số lượng nên cuối câu bắt buộc dùng dấu chấm hỏi (?).'
    ],
    [
      'Đọc đoạn văn: "Chiếc phao tiêu đỏ trắng nhấp nhô suốt ngày đêm ngoài cửa luồng. Dù sóng xô gió tạt, phao vẫn neo chặt một vị trí để dẫn lối cho tàu lớn tránh bãi đá ngầm vào cảng an toàn." Hình ảnh chiếc phao tiêu gợi liên tưởng đẹp đẽ đến phẩm chất gì?',
      'Sự kiên định, bền bỉ làm tròn nhiệm vụ thầm lặng vì sự an toàn của mọi người',
      [
        'Thói quen trôi dạt tự do khắp đại dương không cần bến đỗ cố định',
        'Sự yếu ớt dễ bị nhấn chìm ngay khi gặp làn gió nhẹ buổi sớm',
        'Mong muốn cản trở không cho tàu thuyền cập vào bến cảng trên đảo'
      ],
      'Chiếc phao tiêu bám trụ vững vàng giữa sóng gió chỉ đường tránh đá ngầm là biểu tượng của lòng kiên định và cống hiến thầm lặng.'
    ],
    [
      'Chuyển câu kể "Chúng ta cần bảo vệ các rặng san hô quanh đảo." thành câu khiến giàu sức thuyết phục:',
      'Chúng ta hãy chung tay bảo vệ các rặng san hô quý giá quanh đảo nhé!',
      [
        'Quanh đảo có nhiều rặng san hô đẹp lắm phải không?',
        'Các rặng san hô quanh đảo là nơi trú ngụ của đàn cá nhỏ.',
        'Ai đã chụp bức ảnh rặng san hô dưới đáy biển này thế?'
      ],
      'Sử dụng "hãy... nhé!" cùng dấu chấm than chuyển câu kể thành lời kêu gọi, đề nghị đầy nhiệt huyết.'
    ]
  ]
  for (const [q, ans, wr, exp] of extraHard) {
    if (col.count('hard') >= TARGET_NEW) break
    col.add('hard', q, ans, wr, exp)
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade3Questions()
