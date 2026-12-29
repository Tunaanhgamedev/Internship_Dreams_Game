import { tiengVietQuestions } from './seed'
import { TiengVietQuestionCollector } from './helpers'
import type { Question } from '../types'

type QA = readonly [
  question: string,
  correct: string,
  wrongs: readonly [string, string, string],
  explanation: string
]

function buildGrade5Questions(): readonly Question[] {
  const reserved = tiengVietQuestions.map(q => q.question)
  const col = new TiengVietQuestionCollector(5, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 5)

  // ============================================================================
  // EASY — Nhận biết Lớp 5: Từ đồng nghĩa, trái nghĩa, đồng âm, đa nghĩa (nghĩa gốc);
  // đại từ xưng hô/thay thế/nghi vấn; kết từ (quan hệ từ) & mở rộng vốn từ Lớp 5
  // ============================================================================
  const easyBank: readonly QA[] = [
    // 1. Từ đồng nghĩa & Từ trái nghĩa (26 câu)
    ['Thế nào là từ đồng nghĩa trong tiếng Việt?', 'Là những từ có nghĩa giống nhau hoặc gần giống nhau', ['Là những từ phát âm giống nhau nhưng nghĩa khác hẳn', 'Là những từ có nghĩa trái ngược nhau hoàn toàn', 'Là những từ chỉ gồm đúng một tiếng duy nhất'], 'Từ đồng nghĩa là những từ có nghĩa giống nhau (đồng nghĩa hoàn toàn) hoặc gần giống nhau (đồng nghĩa không hoàn toàn).'],
    ['Cặp từ nào dưới đây là cặp từ đồng nghĩa hoàn toàn (có thể thay thế cho nhau trong hầu hết văn cảnh)?', 'xe lửa – tàu hỏa', ['ăn – xơi', 'cho – biếu', 'nhanh – chậm'], '"Xe lửa" và "tàu hỏa" cùng gọi tên một phương tiện giao thông đường sắt với sắc thái trung tính như nhau.'],
    ['Nhóm từ nào dưới đây gồm toàn các từ đồng nghĩa với từ "Tổ quốc"?', 'đất nước, non sông, giang sơn, quốc gia', ['thôn xóm, bản làng, ngõ nhỏ, khu phố', 'bầu trời, mặt biển, rừng già, cánh đồng', 'hòa bình, hữu nghị, hợp tác, tự do'], 'Cả bốn từ "đất nước, non sông, giang sơn, quốc gia" đều đồng nghĩa với "Tổ quốc".'],
    ['Từ nào dưới đây đồng nghĩa với từ "siêng năng"?', 'cần cù', ['lười nhác', 'hấp tấp', 'nhút nhát'], '"Cần cù" (cùng với chăm chỉ, chịu khó) là từ đồng nghĩa với "siêng năng".'],
    ['Từ nào dưới đây đồng nghĩa với từ "bao la" khi tả không gian biển trời?', 'mênh mông (bát ngát)', ['chật chội', 'nhỏ hẹp', 'ngắn ngủn'], '"Mênh mông, bát ngát, bao la" đều là các từ đồng nghĩa gợi tả không gian rộng lớn.'],
    ['Trong nhóm từ chỉ màu đỏ: "đỏ tươi, đỏ ối, đỏ chót, đỏ rực", các từ này có quan hệ gì với nhau?', 'Từ đồng nghĩa không hoàn toàn (khác nhau đôi chút về sắc độ đỏ)', ['Từ đồng âm khác nghĩa', 'Từ trái nghĩa nhau hoàn toàn', 'Đại từ dùng để hỏi màu sắc'], 'Các từ cùng chỉ màu đỏ nhưng khác sắc thái đậm nhạt, tươi thẫm là từ đồng nghĩa không hoàn toàn.'],
    ['Từ nào dưới đây đồng nghĩa với từ "bảo vệ" trong cụm "bảo vệ môi trường biển"?', 'giữ gìn (gìn giữ)', ['khai thác', 'tàn phá', 'lãng quên'], '"Giữ gìn / gìn giữ" gần nghĩa nhất với "bảo vệ".'],
    ['Từ nào dưới đây đồng nghĩa với từ "quả cảm"?', 'anh dũng (gan dạ)', ['rụt rè', 'do dự', 'mềm yếu'], '"Anh dũng, gan dạ, dũng cảm" đều đồng nghĩa với "quả cảm".'],
    ['Từ nào dưới đây đồng nghĩa với từ "hạnh phúc" khi nói về cuộc sống gia đình êm ấm?', 'ấm êm (sum vầy, viên mãn)', ['bất hạnh', 'chia li', 'cô độc'], '"Ấm êm, viên mãn" gần nghĩa với trạng thái "hạnh phúc" của gia đình.'],
    ['Từ nào dưới đây đồng nghĩa với từ "sáng kiến"?', 'phát kiến (ý tưởng mới)', ['thói quen cũ', 'lỗi sai sót', 'bản sao chép'], '"Phát kiến" đồng nghĩa với "sáng kiến" chỉ ý tưởng mới mẻ, hữu ích.'],
    ['Cặp từ nào dưới đây là cặp từ đồng nghĩa chỉ con vật lớn sống trong rừng?', 'hổ – cọp (hùm)', ['hổ – nai', 'voi – kiến', 'cáo – thỏ'], '"Hổ, cọp, hùm" là các từ đồng nghĩa hoàn toàn cùng chỉ một loài thú dữ.'],
    ['Từ nào dưới đây đồng nghĩa với từ "chăm chú"?', 'mải mê (tập trung)', ['lơ đãng', 'thờ ơ', 'vội vã'], '"Chăm chú" và "tập trung / chuyên chú" đồng nghĩa chỉ sự dồn hết tâm trí vào việc đang làm.'],
    ['Từ nào dưới đây đồng nghĩa với từ "hiền hòa" khi tả dòng sông quê?', 'êm đềm', ['hung dữ', 'cuồn cuộn', 'khô cạn'], '"Êm đềm" đồng nghĩa với "hiền hòa" khi miêu tả dòng chảy nhẹ nhàng của con sông.'],
    ['Trong chủ điểm Hợp tác – Hữu nghị Lớp 5, từ nào dưới đây TRÁI NGHĨA với từ "hợp tác"?', 'đối đầu (chia rẽ, bất hợp tác)', ['phối hợp', 'liên kết', 'đồng hành'], '"Đối đầu / chia rẽ" đối lập nghĩa hoàn toàn với tinh thần chung sức "hợp tác".'],
    ['Cặp từ nào dưới đây là cặp từ TRÁI NGHĨA?', 'vững chãi – ọp ẹp', ['vững chãi – kiên cố', 'kiên cố – chắc chắn', 'rộng rãi – thoáng đãng'], '"Vững chãi" (chắc chắn) trái nghĩa với "ọp ẹp" (lỏng lẻo, yếu ớt).'],
    ['Tìm từ trái nghĩa với từ "tươi" trong cụm từ "cá tươi":', 'ươn (cá ươn)', ['khô (củ tươi)', 'héo (hoa tươi)', 'buồn (cười tươi)'], 'Với từ "cá tươi", từ trái nghĩa chuẩn xác trong tiếng Việt là "cá ươn" (còn hoa tươi ↔ hoa héo, củi tươi ↔ củi khô).'],
    ['Tìm từ trái nghĩa với từ "tươi" trong cụm từ "hoa tươi":', 'héo (hoa héo)', ['ươn', 'sống', 'mặn'], 'Hoa mới nở còn đủ nhựa sống là "hoa tươi", đối lập với "hoa héo".'],
    ['Từ nào dưới đây trái nghĩa với từ "trung thực"?', 'gian dối (dối trá)', ['thật thà', 'ngay thẳng', 'chính trực'], '"Gian dối / dối trá" trái nghĩa trực tiếp với "trung thực".'],
    ['Từ nào dưới đây trái nghĩa với từ "tiến bộ"?', 'lạc hậu (thoái bộ)', ['phát triển', 'văn minh', 'đổi mới'], '"Lạc hậu / thoái bộ" mang nghĩa ngược lại với "tiến bộ".'],
    ['Trong câu tục ngữ "Chết vinh còn hơn sống nhục", có hai cặp từ trái nghĩa nào?', 'chết – sống và vinh – nhục', ['chết – vinh và sống – nhục', 'còn – hơn và vinh – sống', 'chết – nhục và còn – hơn'], 'Câu tục ngữ đối xứng hai cặp từ trái nghĩa: "chết ↔ sống" và "vinh (vinh quang) ↔ nhục (nhục nhã)".'],
    ['Từ nào dưới đây trái nghĩa với từ "công bằng"?', 'thiên vị (bất công)', ['minh bạch', 'nghiêm minh', 'rõ ràng'], '"Thiên vị / bất công" đối lập nghĩa với sự "công bằng".'],
    ['Từ nào dưới đây trái nghĩa với từ "an toàn" trong giao thông qua cầu?', 'nguy hiểm', ['thuận lợi', 'bình yên', 'thông suốt'], '"Nguy hiểm" trái nghĩa trực tiếp với "an toàn".'],
    ['Trong câu "Trên đầu rừng rực nắng hồng, dưới thung lũng sương mù còn giăng mờ ảo.", cặp từ trái nghĩa chỉ vị trí là:', 'trên – dưới', ['rừng – sương', 'nắng – mù', 'hồng – mờ'], '"Trên" và "dưới" là cặp từ trái nghĩa chỉ phương hướng vị trí không gian.'],
    ['Từ nào dưới đây trái nghĩa với từ "cẩn trọng"?', 'khinh suất (bất cẩn)', ['thận trọng', 'chu đáo', 'kĩ càng'], '"Khinh suất / bất cẩn" trái nghĩa với thái độ "cẩn trọng".'],
    ['Từ nào dưới đây trái nghĩa với từ "phồn vinh" (giàu có, phát triển mạnh)?', 'suy tàn (tiêu điều)', ['thịnh vượng', 'trù phú', 'sầm uất'], '"Suy tàn / tiêu điều" trái nghĩa với cảnh phát triển rực rỡ "phồn vinh".'],
    ['Cặp từ nào dưới đây là cặp từ trái nghĩa xuất hiện trong thành ngữ "Gạn đục khơi trong"?', 'đục – trong', ['gạn – khơi', 'gạn – đục', 'khơi – trong'], '"Đục" và "trong" là cặp tính từ trái nghĩa ẩn dụ cho việc lọc bỏ điều xấu, giữ gìn phát huy điều tốt đẹp.'],

    // 2. Từ đồng âm & Từ đa nghĩa (nhận diện nghĩa gốc) (26 câu)
    ['Thế nào là các từ đồng âm?', 'Là những từ giống nhau hoàn toàn về âm thanh (cách đọc, cách viết) nhưng nghĩa khác xa nhau, không liên quan gì với nhau', ['Là những từ có một nghĩa gốc và một hay nhiều nghĩa chuyển có liên hệ tương đồng', 'Là những từ viết khác nhau nhưng có cùng một ý nghĩa', 'Là những từ láy có phụ âm đầu lặp lại nhau'], 'Từ đồng âm trùng ngẫu nhiên về vỏ âm thanh còn ý nghĩa hoàn toàn tách biệt, không có mối liên hệ chuyển nghĩa.'],
    ['Thế nào là từ đa nghĩa (từ nhiều nghĩa)?', 'Là một từ có một nghĩa gốc và một hay một số nghĩa chuyển, các nghĩa của nó luôn có mối liên hệ nhất định với nhau', ['Là hai từ trùng cách đọc nhưng nghĩa hoàn toàn không dính dáng tới nhau', 'Là những từ dùng để thay thế cho danh từ nhằm tránh lặp từ', 'Là những từ dùng để nối các vế câu trong một câu ghép'], 'Từ đa nghĩa phát triển từ một nghĩa gốc ban đầu sang các nghĩa chuyển dựa trên nét giống nhau hoặc gần gũi.'],
    ['Hai từ "đường" trong "lọ đường phèn ngọt thanh" và "con đường nhựa dẫn ra bến cảng" là loại từ gì?', 'Từ đồng âm', ['Từ đa nghĩa', 'Từ đồng nghĩa', 'Từ trái nghĩa'], '"Đường" (chất kết tinh vị ngọt) và "đường" (lối đi lại) trùng âm nhưng nghĩa hoàn toàn khác xa nhau → từ đồng âm.'],
    ['Hai từ "sao" trong "ngôi sao sáng trên bầu trời" và "sao cậu không mang áo mưa theo?" có quan hệ gì?', 'Từ đồng âm', ['Từ đa nghĩa', 'Từ đồng nghĩa', 'Từ láy'], '"Sao" (thiên thể phát sáng) và "sao" (từ để hỏi nguyên nhân "tại sao") không có mối liên hệ nghĩa → từ đồng âm.'],
    ['Hai từ "cờ" trong "lá cờ đỏ sao vàng" và "ván cờ vua gay cấn" là hiện tượng từ vựng nào?', 'Từ đồng âm', ['Từ đa nghĩa', 'Từ trái nghĩa', 'Từ ghép phân loại'], 'Lá cờ Tổ quốc và môn thể thao trí tuệ cờ vua là hai sự vật hoàn toàn khác biệt, chỉ trùng âm đọc "cờ" → từ đồng âm.'],
    ['Hai từ "bàn" trong "chiếc bàn học gỗ thông" và "nhóm em bàn kế hoạch dựng cầu" là loại từ nào?', 'Từ đồng âm (1 danh từ chỉ đồ gỗ, 1 động từ chỉ việc trao đổi ý kiến)', ['Từ đa nghĩa có chung nghĩa gốc', 'Hai từ đồng nghĩa hoàn toàn', 'Hai đại từ xưng hô trong lớp'], 'Đồ vật "cái bàn" và hành động "bàn bạc" hoàn toàn không có nét nghĩa chung → từ đồng âm khác từ loại.'],
    ['Hai từ "lợi" trong "việc làm có lợi cho môi trường" và "răng với lợi chắc khỏe" có quan hệ gì?', 'Từ đồng âm', ['Từ đa nghĩa', 'Từ đồng nghĩa', 'Từ trái nghĩa'], '"Lợi" (lợi ích) và "lợi" (nướu bao quanh chân răng) không liên quan về nghĩa → từ đồng âm.'],
    ['Hai từ "câu" trong "viết một câu văn hay" và "ngồi câu cá bên bờ hồ" là loại từ nào?', 'Từ đồng âm', ['Từ đa nghĩa', 'Từ đồng nghĩa', 'Kết từ'], '"Câu" (đơn vị lời nói/văn bản) và "câu" (dùng lưỡi câu bắt cá) hoàn toàn khác nghĩa → từ đồng âm.'],
    ['Trong các dòng dưới đây, dòng nào dùng từ "chân" theo NGHĨA GỐC?', 'Chạy bộ buổi sáng giúp đôi chân của em thêm dẻo dai.', ['Chân núi phủ một làn sương mỏng trắng ngần.', 'Bác thợ mộc đóng lại chiếc chân bàn bị lung lay.', 'Đội cứu hộ dựng lều trại ngay dưới chân đê.'], 'Nghĩa gốc của "chân" là bộ phận dưới cùng của cơ thể người/động vật dùng để đi, đứng; các câu còn lại là nghĩa chuyển.'],
    ['Câu nào dưới đây dùng từ "mắt" theo NGHĨA GỐC?', 'Đôi mắt của bé tròn xoe, sáng long lanh khi nghe bà kể chuyện.', ['Quả dứa chín vàng có những mắt dứa nở to đều đặn.', 'Bác nông dân chọn đoạn cành tre không có mắt gồ ghề.', 'Những mắt lưới đánh cá được đan rất đều và chắc.'], 'Nghĩa gốc của "mắt" là cơ quan thị giác của người và động vật; mắt dứa, mắt tre, mắt lưới đều là nghĩa chuyển.'],
    ['Câu nào dưới đây dùng từ "lá" theo NGHĨA GỐC?', 'Mùa thu, những chiếc lá bàng chuyển dần sang sắc đỏ đồng.', ['Anh hải quân gửi về đất liền một lá thư chan chứa tình cảm.', 'Lá cờ Tổ quốc kiêu hãnh tung bay nơi đảo tiền tiêu.', 'Chiếc xuồng nhỏ mỏng manh như một lá thuyền tre trên sóng.'], 'Nghĩa gốc của "lá" là bộ phận (thường dẹt, màu xanh) của cây cối; lá thư, lá cờ, lá thuyền là nghĩa chuyển theo hình dáng mỏng dẹt.'],
    ['Câu nào dưới đây dùng từ "chạy" theo NGHĨA GỐC?', 'Các vận động viên chạy băng băng trên đường đua điền kinh.', ['Chiếc đồng hồ treo tường vẫn chạy chính xác từng giây.', ['Đoàn tàu chở hàng chạy xuyên qua đường hầm đèo Hải Vân.'][0], 'Bà con hối hả chạy thóc vào bồ trước khi cơn giông ập tới.'], 'Nghĩa gốc của "chạy" là di chuyển nhanh bằng những bước chân của người/động vật; đồng hồ chạy, tàu chạy, chạy mưa/chạy thóc là nghĩa chuyển.'],
    ['Câu nào dưới đây dùng từ "ăn" theo NGHĨA GỐC?', 'Sau buổi tập bơi, bạn nào cũng ăn hết suất cơm nóng thật ngon miệng.', ['Tàu lớn vào cảng ăn hàng để sáng mai kịp nhổ neo.', 'Sơn chống gỉ bám rất ăn vào bề mặt dầm thép của cầu.', 'Con sông nhỏ chảy quanh co rồi ăn thông ra cửa biển lớn.'], 'Nghĩa gốc của "ăn" là tự đưa thức ăn vào miệng nhai nuốt nuôi cơ thể; ăn hàng, sơn ăn, ăn thông là các nghĩa chuyển.'],
    ['Câu nào dưới đây dùng từ "chín" (tính từ) theo NGHĨA GỐC?', 'Những chùm vải thiều đầu hạ đã chín đỏ mọng trên cành.', ['Trước khi quyết định việc quan trọng, cần suy nghĩ cho thật chín.', 'Tài năng âm nhạc của cô ấy đang ở độ chín rực rỡ nhất.', 'Em đã thuộc chín bài thơ thiếu nhi trong tuyển tập mới.'], 'Nghĩa gốc của tính từ "chín" chỉ quả/hạt đã phát triển đến giai đoạn thu hoạch ăn được (riêng "chín bài thơ" là số từ đồng âm 9).'],
    ['Câu nào dưới đây dùng từ "ngọt" theo NGHĨA GỐC?', 'Mật ong hoa nhãn quê ngoại có vị ngọt thanh rất dễ chịu.', ['Tiếng đàn bầu ngân lên ngọt lịm làm say đắm lòng người.', 'Lưỡi cưa mới mài sắc bén cắt qua thớ gỗ thông thật ngọt.', 'Lời khuyên ngọt ngào của mẹ giúp em nhận ra thiếu sót.'], 'Nghĩa gốc của "ngọt" chỉ vị giác như vị của đường, mật; tiếng đàn ngọt, cưa cắt ngọt, lời nói ngọt là nghĩa chuyển.'],
    ['Trong hai cụm từ "cổ tay áo / cổ chai thủy tinh" và "cổ cao ba ngấn của cô gái", từ "cổ" là hiện tượng gì?', 'Từ đa nghĩa (chuyển nghĩa dựa trên nét giống nhau về vị trí thon hẹp nối hai phần)', ['Từ đồng âm không có chút liên hệ nào', 'Từ trái nghĩa chỉ kích thước lớn nhỏ', 'Đại từ thay thế cho danh từ chỉ đồ vật'], '"Cổ chai, cổ áo" phát triển từ nghĩa gốc "cổ người/động vật" do cùng có hình dáng phần thắt hẹp nối đầu với thân → từ đa nghĩa.'],
    ['Câu nào dưới đây dùng từ "đầu" theo NGHĨA GỐC?', 'Khi đi xe máy cùng bố mẹ, em luôn đội mũ bảo hiểm bảo vệ đầu.', ['Suối nguồn bắt đầu từ đầu ngọn núi đá vôi cao vút.', 'Cây cầu gỗ mới nằm ngay ở đầu làng quê em.', 'Bạn Minh luôn dẫn đầu lớp về thành tích giải Toán nhanh.'], 'Nghĩa gốc của "đầu" là phần trên cùng của cơ thể người (hoặc phần trước nhất của con vật) chứa bộ não và giác quan.'],
    ['Câu nào dưới đây dùng từ "miệng" theo NGHĨA GỐC?', 'Em bé nhoẻn miệng cười tươi khi thấy bố đi làm về.', ['Miệng giếng làng được xây gạch cao để giữ an toàn và sạch nước.', 'Miệng núi lửa đã tắt từ hàng triệu năm nay tạo thành hồ nước ngọt.', 'Mẹ buộc chặt miệng bao gạo nếp để cất vào kho khô ráo.'], 'Nghĩa gốc của "miệng" là bộ phận trên khuôn mặt người/động vật dùng để ăn và phát âm.'],
    ['Hai từ "đồng" trong "cánh đồng lúa chín" và "tượng đúc bằng đồng đỏ" là loại từ nào?', 'Từ đồng âm', ['Từ đa nghĩa', 'Từ đồng nghĩa', 'Từ láy'], '"Đồng" (khoảng đất rộng cấy lúa) và "đồng" (kim loại màu đỏ nâu) hoàn toàn không có liên hệ chuyển nghĩa → từ đồng âm.'],
    ['Hai từ "ba" trong "ba tấm ván cầu dài bằng nhau" (số 3) và "ba má dẫn em đi chợ Tết" (bố/cha) là loại từ nào?', 'Từ đồng âm', ['Từ đa nghĩa', 'Từ trái nghĩa', 'Từ ghép'], 'Số từ "ba" (3) và danh từ "ba" (cha/bố ở phương ngữ Nam Bộ) trùng âm ngẫu nhiên → từ đồng âm.'],
    ['Câu nào dưới đây dùng từ "tay" theo NGHĨA GỐC?', 'Đôi tay khéo léo của nghệ nhân chạm trổ từng nét hoa văn trên gỗ.', ['Phần tay ghế bằng gỗ lim được đánh bóng rất nhẵn mịn.', 'Anh ấy là một tay chèo thuyền cừ khôi nhất đội đua của đảo.', 'Những tua cuốn như bàn tay nhỏ giúp cây bầu bám chắc vào giàn.'], 'Nghĩa gốc của "tay" là bộ phận phía trên của cơ thể người từ vai đến các ngón dùng để cầm nắm, lao động.'],
    ['Câu nào dưới đây dùng từ "lưng" theo NGHĨA GỐC?', 'Bác nông dân còng lưng cấy từng dảnh mạ non dưới nắng sớm.', ['Đàn dê trắng nhởn nhơ gặm cỏ ngay ngang lưng đồi.', ['Mực nước trong chum mới chỉ vơi đến lưng chừng chum.'][0], 'Em đặt quyển sách tựa lưng vào vách kệ gỗ.'], 'Nghĩa gốc của "lưng" là bộ phận phía sau thân cơ thể người/động vật (đối diện với ngực và bụng).'],
    ['Hai từ "bò" trong "đàn bò sữa Mộc Châu" và "chú kiến nhỏ bò dọc cành mai" là loại từ gì?', 'Từ đồng âm (1 danh từ chỉ con vật, 1 động từ chỉ cách di chuyển)', ['Từ đa nghĩa cùng một nghĩa gốc', 'Hai từ đồng nghĩa hoàn toàn', 'Hai tính từ chỉ tốc độ'], 'Con vật "con bò" và hành động "bò" không có mối liên hệ nghĩa nào với nhau → từ đồng âm.'],
    ['Câu nào dưới đây dùng từ "ấm" (tính từ) theo NGHĨA GỐC?', 'Mùa đông, khoác chiếc áo bông dày giúp cơ thể thật ấm.', ['Giọng đọc thơ của cô giáo trầm ấm và truyền cảm lạ thường.', 'Bữa cơm tối cuối tuần tràn ngập không khí gia đình đầm ấm.', 'Màu vàng cam là gam màu ấm trong bảng màu hội họa.'], 'Nghĩa gốc của tính từ "ấm" chỉ nhiệt độ vừa phải, dễ chịu, không lạnh (cảm nhận bằng xúc giác).'],
    ['Hai từ "vạc" trong "tiếng chim vạc kêu sương đêm" và "bác thợ mộc dùng rìu vạc nhẵn đầu cọc gỗ" có quan hệ gì?', 'Từ đồng âm', ['Từ đa nghĩa', 'Từ đồng nghĩa', 'Từ trái nghĩa'], '"Vạc" (loài chim kiếm ăn đêm) và "vạc" (động từ đẽo gọt xiên bằng dao/rìu) là từ đồng âm.'],
    ['Trong từ đa nghĩa, nghĩa xuất hiện đầu tiên làm cơ sở để hình thành các nghĩa khác được gọi là gì?', 'Nghĩa gốc (nghĩa chính)', ['Nghĩa đồng âm', 'Nghĩa mượn ngoại lai', 'Nghĩa phủ định'], 'Trong từ đa nghĩa luôn có nghĩa gốc ban đầu và các nghĩa chuyển phát sinh từ nghĩa gốc đó.'],

    // 3. Đại từ & Kết từ (Quan hệ từ) cơ bản (26 câu)
    ['Đại từ trong tiếng Việt được dùng để làm gì?', 'Dùng để xưng hô, để hỏi, hoặc để thay thế cho danh từ, động từ, tính từ (hoặc cụm từ) nhằm tránh lặp từ', ['Chỉ dùng để gọi tên riêng các ngọn núi và dòng sông lớn', 'Chỉ dùng để miêu tả màu sắc và âm thanh của thiên nhiên', 'Chỉ dùng để đặt dấu ngắt nhịp giữa các dòng thơ lục bát'], 'Theo SGK Tiếng Việt 5, đại từ có 3 nhóm chức năng chính: xưng hô, thay thế và để hỏi (nghi vấn).'],
    ['Nhóm từ nào dưới đây gồm toàn các đại từ xưng hô chuyên dùng trong tiếng Việt?', 'tôi, ta, chúng tôi, mày, họ, nó, chúng ta', ['ông, bà, bố, mẹ, thầy, cô, bác sĩ', 'xinh đẹp, thông minh, hiền hậu, dũng cảm', 'vì, nên, tuy, nhưng, nếu, thì, để'], '"Tôi, ta, chúng tôi, họ, nó..." là các đại từ xưng hô thuần túy; còn "ông, bà, thầy, cô..." vốn là danh từ chỉ người được mượn làm từ xưng hô.'],
    ['Trong câu "Chích bông tuy nhỏ bé nhưng nó bắt sâu rất tài.", đại từ "nó" thay thế cho từ ngữ nào?', 'Chích bông', ['nhỏ bé', 'bắt sâu', 'rất tài'], 'Đại từ "nó" ở vế sau thay thế cho danh từ "Chích bông" ở vế trước để câu không bị lặp từ.'],
    ['Trong câu "Ai là người đã thiết kế cây cầu Long Biên lịch sử?", từ nào là đại từ dùng để hỏi?', 'Ai', ['thiết kế', 'cây cầu', 'lịch sử'], '"Ai" là đại từ nghi vấn dùng để hỏi về người.'],
    ['Trong câu "Đội A ghép được mười hai nhịp cầu, đội B cũng ghép được bấy nhiêu.", từ nào là đại từ thay thế chỉ số lượng?', 'bấy nhiêu', ['đội A', 'nhịp cầu', 'ghép được'], '"Bấy nhiêu" là đại từ thay thế cho cụm chỉ số lượng "mười hai nhịp cầu" ở vế trước.'],
    ['Trong các từ: "bao nhiêu, mấy, sao, thế nào, đâu, gì", nhóm từ này thuộc loại đại từ nào?', 'Đại từ dùng để hỏi (đại từ nghi vấn)', ['Danh từ chỉ đơn vị đo lường', 'Động từ chỉ hoạt động xây dựng', 'Tính từ chỉ mức độ tuyệt đối'], 'Các từ "ai, gì, nào, sao, bao nhiêu, đâu, thế nào..." dùng để tạo câu hỏi là đại từ nghi vấn.'],
    ['Trong câu "Mẹ thích trồng hoa nhài trắng, em cũng thích thế.", đại từ "thế" thay thế cho cụm từ nào?', 'trồng hoa nhài trắng', ['Mẹ', 'em', 'màu trắng'], 'Đại từ "thế" (vậy) thay thế cho cả cụm động từ "trồng hoa nhài trắng" đã nêu trước đó.'],
    ['Khi giao tiếp tiếng Việt, bên cạnh các đại từ xưng hô chuyên dụng (tôi, tớ, cậu, họ...), người Việt còn rất hay mượn từ loại nào để xưng hô lịch sự theo vai vế?', 'Các danh từ chỉ quan hệ thân thuộc trong gia đình (ông, bà, bác, chú, cô, anh, chị, em, cháu...)', ['Các tính từ chỉ màu sắc rực rỡ', 'Các động từ chỉ trạng thái tâm lí', 'Các kết từ chỉ nguyên nhân – kết quả'], 'Nét đặc sắc văn hóa giao tiếp Việt Nam là dùng danh từ thân tộc (ông, bà, chú, bác, anh, chị, em...) làm từ xưng hô trọng lễ nghĩa.'],
    ['Trong câu "Chúng em rất tự hào về truyền thống hiếu học của quê hương mình.", các đại từ xuất hiện trong câu là:', 'Chúng em (và mình)', ['tự hào, hiếu học', 'truyền thống, quê hương', 'rất, về, của'], '"Chúng em" là đại từ xưng hô ngôi thứ nhất số nhiều; "mình" chỉ chính chủ thể đang nói.'],
    ['Trong câu "Bác thợ mộc bào những tấm ván thông. Chúng phẳng lì và thơm mùi nhựa mới.", đại từ "Chúng" thay thế cho:', 'những tấm ván thông', ['Bác thợ mộc', 'mùi nhựa mới', 'chiếc bào gỗ'], '"Chúng" ở câu thứ hai thay thế cho "những tấm ván thông" ở câu thứ nhất.'],
    ['Trong câu "Cậu để cuộn dây đo ở đâu rồi?", đại từ dùng để hỏi về địa điểm là:', 'đâu', ['Cậu', 'cuộn dây', 'rồi'], '"Đâu" (ở đâu) là đại từ nghi vấn hỏi về vị trí, nơi chốn.'],
    ['Trong câu "Hôm nay thời tiết trên đảo thế nào?", từ ngữ nào là từ để hỏi về đặc điểm, trạng thái?', 'thế nào', ['Hôm nay', 'thời tiết', 'trên đảo'], '"Thế nào" dùng để hỏi đặc điểm, tính chất, trạng thái của thời tiết.'],
    ['Kết từ (còn gọi là quan hệ từ) trong tiếng Việt có chức năng gì?', 'Nối các từ ngữ hoặc các câu/vế câu nhằm thể hiện mối quan hệ giữa chúng (sở hữu, so sánh, nguyên nhân, tương phản...)', ['Gọi tên các sự vật, con người, hiện tượng tự nhiên xung quanh', 'Miêu tả trực tiếp màu sắc, hình khối, kích thước của đồ vật', 'Thay thế cho chủ ngữ để đặt câu hỏi ở cuối đoạn văn'], 'Kết từ (và, với, hay, hoặc, nhưng, mà, của, ở, bằng, để, về...) biểu thị quan hệ ngữ pháp – ngữ nghĩa giữa các đơn vị lời nói.'],
    ['Nhóm từ nào dưới đây gồm toàn các kết từ (quan hệ từ) thường gặp?', 'và, nhưng, của, bằng, để', ['cầu, đường, sông, núi, biển', 'chạy, nhảy, đọc, viết, bơi', 'đẹp, cao, rộng, sáng, bền'], '"Và, nhưng, của, bằng, để" đều là các kết từ thông dụng trong chương trình Lớp 5.'],
    ['Trong câu "Ánh sáng của ngọn hải đăng soi rõ luồng tàu vào vịnh.", kết từ "của" biểu thị quan hệ gì?', 'Quan hệ sở hữu (thuộc về)', ['Quan hệ tương phản đối lập', 'Quan hệ giả thiết – kết quả', 'Quan hệ lựa chọn một trong hai'], 'Kết từ "của" nối "Ánh sáng" với "ngọn hải đăng" biểu thị quan hệ sở hữu/thuộc tính.'],
    ['Trong câu "Cây cầu tạm tuy nhỏ nhưng rất chắc chắn.", kết từ "nhưng" biểu thị quan hệ gì?', 'Quan hệ tương phản (ngược ý)', ['Quan hệ nguyên nhân – kết quả', 'Quan hệ mục đích', 'Quan hệ sở hữu'], 'Kết từ "nhưng" (đi cùng "tuy") biểu thị sự đối lập bất ngờ: nhỏ mà lại rất chắc chắn.'],
    ['Trong câu "Đội thợ vận chuyển dầm cầu bằng cần cẩu chuyên dụng.", kết từ "bằng" biểu thị quan hệ gì?', 'Quan hệ phương tiện (công cụ)', ['Quan hệ thời gian', 'Quan hệ nhượng bộ', 'Quan hệ lựa chọn'], 'Kết từ "bằng" chỉ phương tiện, công cụ thực hiện hoạt động vận chuyển.'],
    ['Trong câu "Chiều nay lớp mình tập văn nghệ ở hội trường hay ở sân cỏ?", kết từ "hay" biểu thị quan hệ gì?', 'Quan hệ lựa chọn', ['Quan hệ nguyên nhân', 'Quan hệ tăng tiến', 'Quan hệ sở hữu'], 'Kết từ "hay" (hoặc) nối hai địa điểm để hỏi lựa chọn một trong hai phương án.'],
    ['Trong câu "Em đọc cuốn sách viết về quần đảo Trường Sa.", kết từ trong câu là từ nào?', 'về', ['Em', 'đọc', 'cuốn sách'], '"Về" là kết từ giới thiệu đề tài, đối tượng mà cuốn sách đề cập tới.'],
    ['Cặp kết từ "Nếu ... thì ..." dùng để biểu thị mối quan hệ gì giữa hai vế câu?', 'Quan hệ điều kiện (giả thiết) – kết quả', ['Quan hệ tương phản', 'Quan hệ tăng tiến', 'Quan hệ liệt kê đồng thời'], 'Cặp "Nếu... thì..." (hoặc "Hễ... thì...") nêu giả thiết/điều kiện ở vế 1 và kết quả tương ứng ở vế 2.'],
    ['Cặp kết từ "Không những ... mà còn ..." dùng để biểu thị mối quan hệ gì?', 'Quan hệ tăng tiến', ['Quan hệ tương phản', 'Quan hệ lựa chọn', 'Quan hệ nguyên nhân'], 'Cặp "Không những... mà còn..." (Chẳng những... mà còn...) nhấn mạnh mức độ tăng tiến thêm đặc điểm/giá trị.'],
    ['Cặp kết từ "Vì ... nên ..." (hoặc "Do ... nên ...") biểu thị quan hệ gì?', 'Quan hệ nguyên nhân – kết quả', ['Quan hệ giả thiết – kết quả', 'Quan hệ tương phản', 'Quan hệ tăng tiến'], 'Vế sau "Vì/Do" nêu nguyên nhân, vế sau "nên" nêu kết quả sinh ra từ nguyên nhân đó.'],
    ['Trong câu "Bố đóng giá sách gỗ thông cho hai anh em.", từ nào là kết từ chỉ đối tượng tiếp nhận/hưởng lợi?', 'cho', ['Bố', 'đóng', 'gỗ thông'], 'Kết từ "cho" xác định đối tượng mà hành động hướng tới phục vụ ("hai anh em").'],
    ['Trong câu "Mặt biển phẳng lặng như gương.", từ "như" giữ vai trò kết từ biểu thị quan hệ gì?', 'Quan hệ so sánh', ['Quan hệ nguyên nhân', 'Quan hệ mục đích', 'Quan hệ tương phản'], 'Từ "như" nối hai hình ảnh để biểu thị quan hệ so sánh tương đồng.'],
    ['Trong câu "Lan và Mai cùng thiết kế poster ngày hội đọc sách.", kết từ "và" biểu thị quan hệ gì?', 'Quan hệ liệt kê, song hành (bình đẳng)', ['Quan hệ nguyên nhân – kết quả', 'Quan hệ đối lập tương phản', 'Quan hệ điều kiện – giả thiết'], 'Kết từ "và" liên kết hai danh từ bình đẳng cùng giữ chức vụ chủ ngữ.'],
    ['Trong câu "Các chiến sĩ canh gác đảo xa để đất liền yên giấc ngủ ngon.", kết từ "để" chỉ quan hệ gì?', 'Quan hệ mục đích', ['Quan hệ phương tiện', 'Quan hệ sở hữu', 'Quan hệ so sánh'], 'Kết từ "để" mở đầu vế/cụm từ chỉ mục đích cao đẹp của hoạt động canh gác.'],

    // 4. Mở rộng vốn từ Lớp 5 (Tổ quốc, Hòa bình, Hữu nghị, Môi trường, Hạnh phúc, Công dân) (21 câu)
    ['Trong chủ điểm "Cánh chim hòa bình", loài chim nào thường được chọn làm biểu tượng của hòa bình thế giới?', 'Chim bồ câu trắng ngậm nhành ô-liu', ['Chim đại bàng núi đá', 'Chim cú mèo rừng đêm', 'Chim công xòe đuôi múa'], 'Chim bồ câu trắng ngậm nhành ô-liu xanh là biểu tượng quốc tế của khát vọng hòa bình, hữu nghị.'],
    ['Từ "hữu nghị" trong cụm "tình hữu nghị giữa các dân tộc" có nghĩa là gì?', 'Tình bạn bè thân thiện, gắn bó tốt đẹp giữa các nước hoặc các dân tộc', ['Sự cạnh tranh hơn thua trong buôn bán hàng hóa', 'Việc ký kết hợp đồng xây dựng một tòa nhà cao tầng', 'Khoảng cách địa lí gần nhau trên bản đồ thế giới'], '"Hữu" là bạn, "nghị" là tình nghĩa thân thiết — "hữu nghị" chỉ quan hệ bạn bè hòa hảo giữa các dân tộc, quốc gia.'],
    ['Trong chủ điểm "Con người với thiên nhiên", cụm từ "khu bảo tồn thiên nhiên" chỉ nơi như thế nào?', 'Vùng tự nhiên được khoanh giữ nghiêm ngặt để bảo vệ hệ động vật, thực vật và cảnh quan nguyên vẹn', ['Khu công viên giải trí xây toàn trò chơi tàu lượn bằng sắt', 'Khu đất trống dành để tập kết vật liệu xây dựng đô thị', 'Cánh đồng chuyên trồng một loại lúa cao sản để xuất khẩu'], 'Khu bảo tồn thiên nhiên giữ gìn đa dạng sinh học và cân bằng sinh thái tự nhiên.'],
    ['Từ "sinh thái" trong cụm "cân bằng sinh thái" gắn liền với mối quan hệ nào?', 'Mối quan hệ gắn bó, tác động qua lại giữa các sinh vật với nhau và với môi trường sống quanh chúng', ['Bảng quy tắc đánh vần chữ cái của một ngôn ngữ cổ', 'Cách sắp xếp thời khóa biểu học tập trong một học kì', 'Phương pháp đo chiều dài nhịp cầu bằng tia la-de'], 'Môi trường sinh thái chỉ tổng thể mối tương quan sống còn giữa sinh vật và tự nhiên.'],
    ['Trong từ Hán Việt "công dân" (chủ điểm Lớp 5), yếu tố "dân" chỉ người dân, còn yếu tố "công" giúp hiểu cả từ "công dân" là gì?', 'Người dân của một nước độc lập, có quyền lợi và nghĩa vụ đối với Tổ quốc, pháp luật', ['Người chuyên làm nghề thủ công mĩ nghệ bằng mây tre', 'Người chỉ làm việc trong các công viên cây xanh thành phố', 'Khách du lịch nước ngoài ghé thăm một địa phương ngắn ngày'], 'Công dân là thành viên chính thức mang quốc tịch một nhà nước, được hưởng quyền và thực hiện nghĩa vụ theo hiến pháp, pháp luật.'],
    ['Từ nào dưới đây có tiếng "bình" mang nghĩa là "yên ổn, không có chiến tranh hay sóng gió" (như trong "hòa bình, bình yên")?', 'thanh bình (thái bình)', ['bình hoa sứ', 'trung bình cộng', 'bình nước giữ nhiệt'], 'Trong "thanh bình, thái bình, bình an", tiếng "bình" nghĩa là yên ổn; còn "bình hoa, bình nước" là đồ đựng, "trung bình" là mức đều nhau.'],
    ['Từ nào dưới đây có tiếng "hợp" mang nghĩa là "gộp sức cùng làm chung với nhau"?', 'hợp tác (hợp lực)', ['phù hợp kích cỡ', 'hợp lí hợp tình', 'hợp chất hóa học'], '"Hợp tác, hợp lực, phối hợp" chỉ sự chung tay phối hợp sức lực giữa nhiều người, nhiều bên.'],
    ['Trong chủ điểm "Vì hạnh phúc con người", từ nào chỉ hành động giúp đỡ làm vơi nhẹ nỗi khổ, khó khăn của người gặp thiên tai, nghèo túng?', 'cứu trợ (từ thiện, nhân đạo)', ['thương mại', 'trưng bày', 'khảo sát'], '"Cứu trợ, nhân đạo" thể hiện tinh thần kịp thời giúp đỡ đồng bào vượt qua hoạn nạn vì hạnh phúc con người.'],
    ['Trong các từ ghép có tiếng "an" (nghĩa là yên ổn, lành mạnh): "an ninh, an toàn, an tâm, an nhàn", từ nào chuyên chỉ sự giữ gìn trật tự xã hội, chống lại mọi mối đe dọa xâm phạm?', 'an ninh', ['an nhàn', 'an ủi', 'an phận'], '"An ninh" (an ninh Tổ quốc, trật tự an ninh) chỉ trạng thái ổn định, bình yên vững chắc của xã hội và đất nước.'],
    ['Trong chủ điểm "Nhớ nguồn", từ "truyền thống" được hiểu đúng nhất là gì?', 'Thói quen, nếp sống, tư tưởng và phẩm chất tốt đẹp hình thành từ lâu đời và được truyền nối từ thế hệ này sang thế hệ khác', ['Một trào lưu trang phục mới xuất hiện trong vài tuần rồi biến mất', 'Bản tin thời tiết phát sóng trực tiếp trên đài truyền hình mỗi tối', 'Một thiết bị truyền tín hiệu điện tử không dây qua vệ tinh'], 'Truyền thống yêu nước, hiếu học, tôn sư trọng đạo, nhân nghĩa là tài sản tinh thần bền vững lưu truyền qua nhiều thế hệ.'],
    ['Trong các từ có tiếng "quốc" (nghĩa là nước): "ái quốc, quốc ca, quốc kì, vệ quốc", từ "quốc kì" có nghĩa là gì?', 'Lá cờ tượng trưng cho một đất nước', ['Bài hát chính thức của một đất nước', 'Lòng yêu nước nồng nàn của người dân', 'Cuộc chiến đấu bảo vệ chủ quyền đất nước'], '"Quốc" = nước, "kì" = cờ → "quốc kì" là lá cờ đại diện thiêng liêng của quốc gia (còn "quốc ca" là bài hát quốc gia).'],
    ['Cũng trong nhóm từ có tiếng "quốc" ở trên, từ "ái quốc" có nghĩa là gì?', 'Yêu nước (lòng yêu Tổ quốc)', ['Giữ gìn biên giới nước nhà', 'Người dân đi ra nước ngoài', 'Quốc huy chính thức của nhà nước'], '"Ái" = yêu, "quốc" = nước → "ái quốc" đồng nghĩa trang trọng với "yêu nước".'],
    ['Trong các từ có tiếng "hạnh" hay "phúc": từ "phúc hậu" thường dùng để miêu tả điều gì ở con người?', 'Vẻ mặt và tấm lòng hiền từ, nhân ái, luôn muốn đem điều lành cho người khác', ['Sự may mắn bất ngờ khi nhặt được món đồ quý', 'Khả năng giải các bài toán hình học không gian nhanh', 'Giọng hát cao vút vang xa khắp hội trường lớn'], '"Phúc hậu" ca ngợi nét hiền lành, đôn hậu toát ra từ tâm hồn đến gương mặt.'],
    ['Từ nào dưới đây thuộc nhóm từ chỉ hành động "Bảo vệ môi trường"?', 'phủ xanh đồi trọc (tái chế rác thải)', ['đốt nương làm rẫy bừa bãi', 'xả nước thải chưa lọc ra sông', 'khai thác cạn kiệt rạn san hô'], 'Trồng rừng phủ xanh đồi trọc và phân loại, tái chế rác thải là hành động thiết thực bảo vệ môi trường bền vững.'],
    ['Trong chủ điểm "Nam và nữ" (Bình đẳng giới ở Lớp 5), phẩm chất "đảm đang" truyền thống ca ngợi người phụ nữ Việt Nam ở điểm nào?', 'Biết quán xuyến, lo toan chu đáo cả công việc gia đình lẫn công việc xã hội', ['Chỉ ngồi yên trong nhà không tham gia bất kì hoạt động nào', 'Có sức nâng vật nặng hàng tạ trên sàn thi đấu cử tạ', 'Thích đi du lịch một mình qua nhiều thành phố lớn'], '"Anh hùng, bất khuất, trung hậu, đảm đang" tôn vinh vẻ đẹp toàn diện của phụ nữ Việt Nam.'],
    ['Từ "hòa bình" đối lập trực tiếp với trạng thái nào của xã hội, thế giới?', 'chiến tranh (xung đột vũ trang)', ['hợp tác kinh tế', 'giao lưu văn hóa', 'đoàn kết quốc tế'], 'Hòa bình là trạng thái yên ổn không có chiến tranh hay xung đột bạo lực.'],
    ['Trong từ "đồng bào", tiếng "đồng" có nghĩa là "cùng", còn tiếng "bào" (bọc trứng trong truyền thuyết Lạc Long Quân – Âu Cơ) gợi ý nghĩa gì?', 'Người cùng một bọc sinh ra — chỉ những người cùng chung đất nước, cội nguồn dân tộc Việt Nam', ['Những người cùng làm chung trong một phân xưởng mộc', 'Những người cùng mặc áo khoác giống màu nhau mùa đông', 'Những bạn học sinh ngồi cùng một dãy bàn trong phòng thi'], '"Đồng bào" bắt nguồn sâu xa từ truyền thuyết Trăm trứng nở trăm con, nhắc nhở tình cốt nhục của người Việt Nam.'],
    ['Từ nào dưới đây chỉ người thay mặt đất nước làm nhiệm vụ ngoại giao giữ gìn quan hệ hữu nghị ở nước ngoài?', 'đại sứ', ['thủ quỹ', 'hoa tiêu', 'kiểm lâm'], 'Đại sứ là nhà ngoại giao đại diện chính thức của quốc gia tại một nước khác hoặc tổ chức quốc tế.'],
    ['Từ "nguyên sinh" trong cụm "rừng nguyên sinh Cúc Phương" có nghĩa là gì?', 'Rừng tự nhiên hình thành từ xa xưa, còn giữ nguyên vẹn hệ sinh thái vốn có chưa bị con người làm biến đổi', ['Rừng bạch đàn mới được trồng thành hàng thẳng tắp năm ngoái', 'Vườn ươm các cây hoa cảnh nhỏ đặt trong nhà kính', 'Khu đồi cỏ thấp chỉ mọc sau một trận mưa mùa xuân'], 'Rừng nguyên sinh là kho báu đa dạng sinh học cổ xưa vô cùng quý giá cần bảo vệ nghiêm ngặt.'],
    ['Trong câu "Mỗi công dân nhỏ tuổi đều có quyền được học tập và có bổn phận kính trọng thầy cô, yêu quê hương.", từ "bổn phận" đồng nghĩa với từ nào?', 'nghĩa vụ (trách nhiệm)', ['phần thưởng', 'sở thích', 'đặc quyền'], '"Bổn phận" gần nghĩa với "nghĩa vụ, trách nhiệm" mà mỗi người cần tự giác thực hiện.'],
    ['Trong các từ có tiếng "truyền": "truyền thống, truyền thuyết, tuyên truyền, di truyền", từ nào có tiếng "truyền" nghĩa là "phổ biến rộng rãi cho nhiều người cùng hiểu và làm theo"?', 'tuyên truyền (truyền bá)', ['di truyền sinh học', 'truyền máu cấp cứu', 'dây truyền tải điện'], '"Tuyên truyền" (ví dụ tuyên truyền bảo vệ rừng ngập mặn) là phổ biến, giải thích rộng rãi để cộng đồng hưởng ứng thực hiện.']
  ]

  for (const [q, ans, wr, exp] of easyBank) {
    if (col.count('easy') >= TARGET_NEW) break
    col.add('easy', q, ans, wr, exp)
  }

  // ============================================================================
  // MEDIUM — Thông hiểu Lớp 5: Phân biệt từ đồng âm vs. từ đa nghĩa (nghĩa gốc vs. nghĩa chuyển);
  // sắc thái từ đồng nghĩa; câu đơn vs. câu ghép & các cặp kết từ nối vế câu ghép
  // ============================================================================
  const mediumBank: readonly QA[] = [
    // 1. Phân biệt Từ đồng âm vs. Từ đa nghĩa (nghĩa gốc / nghĩa chuyển) (28 câu)
    [
      'So sánh từ "đồng" trong hai câu:\n(1) "Mùa gặt, hương lúa chín thơm ngát cả cánh đồng."\n(2) "Trống đồng Đông Sơn là bảo vật văn hóa ngàn năm của dân tộc."\nHai từ "đồng" trên là từ đồng âm hay từ đa nghĩa?',
      'Từ đồng âm (vì "cánh đồng" chỉ khoảng đất rộng trồng trọt, còn "đồng" trong trống đồng chỉ kim loại, không có mối liên hệ chuyển nghĩa)',
      [
        'Từ đa nghĩa vì cả hai đều có chung nghĩa gốc là màu vàng óng',
        'Từ đồng nghĩa hoàn toàn có thể thay thế trực tiếp cho nhau',
        'Từ trái nghĩa dùng để tạo phép đối lập trong văn miêu tả'
      ],
      'Muốn phân biệt đồng âm với đa nghĩa, ta xét mối liên hệ nghĩa: khoảng đất trồng lúa và kim loại đồng hoàn toàn độc lập → từ đồng âm.'
    ],
    [
      'So sánh từ "xuân" trong hai câu:\n(1) "Mùa xuân, hoa đào nở thắm khắp các bản làng vùng cao."\n(2) "Tuổi xuân của các anh chị thanh niên tình nguyện tràn đầy nhiệt huyết cống hiến."\nTừ "xuân" ở đây là từ đồng âm hay từ đa nghĩa?',
      'Từ đa nghĩa ("mùa xuân" là nghĩa gốc chỉ mùa đầu năm tươi mới; "tuổi xuân" là nghĩa chuyển chỉ tuổi trẻ tràn đầy sức sống)',
      [
        'Từ đồng âm vì mùa thời tiết và tuổi con người không liên quan gì nhau',
        'Hai từ trái nghĩa dùng để đối lập thiên nhiên với con người',
        'Hai đại từ dùng để thay thế cho danh từ chỉ thời gian'
      ],
      '"Tuổi xuân" chuyển nghĩa từ "mùa xuân" dựa trên nét tương đồng đẹp đẽ: khoảng thời gian tươi trẻ, căng tràn nhựa sống nhất của đời người.'
    ],
    [
      'Xét từ "lá" trong ba cụm từ: (1) "lá bàng xanh mướt", (2) "lá phổi khỏe mạnh", (3) "lá cờ đỏ thắm". Nhận xét nào sau đây ĐÚNG?',
      'Đều là các nghĩa của một từ đa nghĩa: (1) là nghĩa gốc; (2) và (3) là nghĩa chuyển dựa trên hình dáng mỏng, dẹt tựa chiếc lá',
      [
        'Ba từ "lá" hoàn toàn đồng âm ngẫu nhiên không có chút liên hệ nào',
        '(3) "lá cờ" là nghĩa gốc, còn (1) "lá bàng" là nghĩa chuyển muộn hơn',
        'Cả ba đều là động từ chỉ hoạt động bay trong gió'
      ],
      'Từ nghĩa gốc (1) bộ phận cây cối mỏng dẹt, tiếng Việt chuyển nghĩa gọi các vật có hình phiến mỏng dẹt như lá phổi, lá gan, lá cờ, lá thư, lá buồm.'
    ],
    [
      'Xét từ "bay" trong hai câu:\n(1) "Đàn chim hải âu bay lượn trên bầu trời vịnh Hạ Long."\n(2) "Chiếc áo sơ mi phơi nắng gắt lâu ngày đã hơi bay màu."\nHai từ "bay" có quan hệ gì?',
      'Từ đa nghĩa: (1) là nghĩa gốc (di chuyển trên không); (2) là nghĩa chuyển (màu sắc phai nhạt, mất dần đi như bay mất)',
      [
        'Từ đồng âm với danh từ "cái bay xây tường của thợ hồ"',
        'Hai từ trái nghĩa chỉ hai trạng thái đậm và nhạt của vải',
        'Cả hai đều được dùng hoàn toàn theo nghĩa gốc ban đầu'
      ],
      'Lưu ý: nếu so với "cái bay của thợ hồ" thì mới là đồng âm; còn "chim bay" → "đạn bay, bụi bay, hương bay, áo bay màu" là chuỗi phát triển nghĩa chuyển của động từ đa nghĩa "bay"!'
    ],
    [
      'Ngược lại, so sánh từ "bay" trong "đàn cò trắng bay về tổ" với từ "bay" trong "bác thợ nề cầm chiếc bay trát vữa phẳng lì": hai từ "bay" này là gì?',
      'Từ đồng âm (động từ "bay" trên không trung và danh từ "chiếc bay" dụng cụ xây dựng bằng thép không có liên hệ nghĩa)',
      [
        'Từ đa nghĩa vì chiếc bay bằng sắt biết tự vỗ cánh bay lên mái nhà',
        'Hai từ đồng nghĩa cùng gọi tên một dụng cụ của bác thợ mộc',
        'Hai kết từ dùng để nối chủ ngữ với trạng ngữ chỉ phương tiện'
      ],
      'Động từ "bay" và danh từ "cái bay thợ hồ" trùng vỏ âm thanh nhưng nghĩa hoàn toàn tách biệt → từ đồng âm.'
    ],
    [
      'Trong câu "Chiếc cầu mới có hai trụ cầu vững như bàn thạch, gánh trọn nhịp dầm thép qua sông.", từ "gánh" được dùng theo nghĩa nào?',
      'Nghĩa chuyển của từ đa nghĩa (từ động tác người gánh vật nặng trên vai chuyển sang chỉ kết cấu trụ cầu chịu đỡ tải trọng lớn)',
      [
        'Nghĩa gốc chỉ người nông dân dùng đòn gánh tre trên vai',
        'Từ đồng âm hoàn toàn không có nét giống nào với việc chịu sức nặng',
        'Danh từ riêng chỉ tên một cây cầu cổ ở miền Trung'
      ],
      'Nét tương đồng "chịu đỡ sức nặng đặt lên trên" cho thấy "gánh trọn nhịp dầm" là nghĩa chuyển rất gợi hình của động từ đa nghĩa "gánh".'
    ],
    [
      'Dòng nào dưới đây có từ "nặng" được dùng theo NGHĨA CHUYỂN?',
      'Tình cảm của người dân đảo dành cho các chú bộ đội thật sâu nặng.',
      [
        'Bao xi măng xây mố cầu này nặng đúng năm mươi ki-lô-gam.',
        'Chiếc rương gỗ lim đựng dụng cụ sửa tàu rất nặng phải hai người khiêng.',
        'Quả mít mật chín đầu mùa nặng hơn quả bưởi diễn bên cạnh.'
      ],
      'Ba câu kia chỉ trọng lượng vật lí đo bằng cân (nghĩa gốc); riêng "tình cảm sâu nặng" chuyển sang chỉ mức độ tình nghĩa gắn bó sâu sắc (nghĩa chuyển).'
    ],
    [
      'Dòng nào dưới đây có từ "cao" được dùng theo NGHĨA CHUYỂN?',
      'Ý thức tự giác giữ gìn vệ sinh chung của học sinh trường em rất cao.',
      [
        'Ngọn tháp hải đăng xây bằng đá xám cao hơn ba mươi mét.',
        'Cây chò chỉ ngàn năm trong rừng Cúc Phương cao vút lên tầng mây.',
        'Đỉnh núi Phan Xi Păng cao nhất trên dải đất Đông Dương.'
      ],
      'Nghĩa gốc của "cao" chỉ khoảng cách thẳng đứng từ chân lên đỉnh; "ý thức rất cao" chỉ mức độ phẩm chất vượt trội (nghĩa chuyển).'
    ],
    [
      'Xét từ "giá" trong ba cụm từ: (1) "giá sách gỗ thông", (2) "giá tiền quyển vở", (3) "gió mùa đông lạnh giá". Ba từ "giá" này có quan hệ gì?',
      'Là ba từ đồng âm (khung đỡ đồ vật – trị giá bằng tiền – mức độ rét buốt đều khác xa nhau về nghĩa)',
      [
        'Là một từ đa nghĩa duy nhất phát triển từ nghĩa gốc "lạnh giá"',
        'Là ba từ đồng nghĩa hoàn toàn cùng chỉ thời tiết mùa đông',
        'Là ba đại từ nghi vấn dùng để hỏi số lượng sách vở'
      ],
      'Ba từ "giá" (khung đỡ / giá cả hàng hóa / rét giá băng) có nguồn gốc và ý nghĩa tách biệt hoàn toàn → từ đồng âm.'
    ],
    [
      'Trong câu "Mùa đông, gió bấc thổi cắt da cắt thịt nơi triền đê.", từ "cắt" được dùng theo nghĩa nào?',
      'Nghĩa chuyển (dùng cảm giác sắc buốt như dao cắt để tả cái rét tê tái của gió bấc)',
      [
        'Nghĩa gốc chỉ việc dùng kéo sắt cắt rời tấm giấy màu thủ công',
        'Từ đồng âm chỉ việc phân công bạn trực nhật ("cắt cử người trực")',
        'Danh từ chỉ tên một loài chim săn mồi bay nhanh ("chim cắt")'
      ],
      'Từ cảm giác tác động sắc bén làm đau rát, "gió cắt da cắt thịt" là nghĩa chuyển gợi cảm giác xúc giác rất mạnh.'
    ],
    [
      'Trong câu "Sườn núi phía Đông đón những tia nắng bình minh đầu tiên trên đảo.", từ "sườn" là hiện tượng từ vựng gì?',
      'Nghĩa chuyển của từ đa nghĩa (chuyển từ bộ phận hai bên thân người/thú sang chỉ phần mặt nghiêng hai bên của ngọn núi, quả đồi)',
      [
        'Nghĩa gốc chỉ xương sườn trong cơ thể sinh học của động vật',
        'Từ đồng âm không có bất kì sự tương đồng vị trí nào với cơ thể',
        'Kết từ dùng để nối chủ ngữ với vị ngữ của câu đơn'
      ],
      '"Sườn núi, sườn đồi, sườn tàu" đều chuyển nghĩa theo phương thức tương đồng vị trí hai bên hông của sự vật.'
    ],
    [
      'Hai từ "đậu" trong "chim sẻ đậu trên cành khế" và "nồi chè đậu xanh thơm mát" có quan hệ gì?',
      'Từ đồng âm (động từ chỉ chim dừng lại trên cành và danh từ chỉ cây/hạt họ đậu)',
      [
        'Từ đa nghĩa vì hạt đậu xanh rơi từ trên cánh chim sẻ xuống',
        'Từ đồng nghĩa cùng chỉ một món ăn tráng miệng mùa hè',
        'Từ trái nghĩa chỉ trạng thái bay đi và đứng yên một chỗ'
      ],
      'Động từ "đậu" (tạm dừng lại) và danh từ "cây đậu / hạt đậu" không liên quan về nghĩa → từ đồng âm.'
    ],
    [
      'Thế nhưng hai từ "đậu" trong "chim én đậu trên dây điện" và "thuyền câu đã đậu san sát trong vũng vịnh tránh bão" lại có quan hệ gì?',
      'Là các nghĩa của cùng một động từ đa nghĩa (cùng chỉ trạng thái phương tiện/sinh vật di chuyển rồi dừng yên lại tại một vị trí)',
      [
        'Là hai từ đồng âm hoàn toàn trái ngược nghĩa với nhau',
        'Là hai danh từ riêng chỉ tên hai bến cảng ở miền Trung',
        'Là hai tính từ miêu tả màu sắc của cánh chim và mạn thuyền'
      ],
      'Chim bay rồi dừng lại ("chim đậu"), tàu thuyền/máy bay di chuyển rồi dừng đỗ tại bến ("thuyền đậu, máy bay đậu") có chung nét nghĩa cốt lõi → từ đa nghĩa!'
    ],
    [
      'Dòng nào dưới đây dùng từ "mũi" theo NGHĨA CHUYỂN chỉ địa hình tự nhiên?',
      'Mũi Cà Mau là mảnh đất thiêng liêng vươn ra biển ở cực Nam Tổ quốc.',
      [
        'Mùa lạnh cần quàng khăn ấm để bảo vệ mũi và họng khỏi viêm nhiễm.',
        'Chú chó nghiệp vụ có chiếc mũi đánh hơi cực kì thính nhạy.',
        'Em bé bị ngạt mũi nhẹ khi thời tiết chuyển mùa sang đông.'
      ],
      'Phần đất liền nhô nhọn ra biển gọi là "mũi đất" (Mũi Cà Mau, Mũi Né, Mũi Điện) — nghĩa chuyển địa lí rất quen thuộc của từ đa nghĩa "mũi".'],
    [
      'Hai từ "chiếu" trong "trải chiếc chiếu cói ra hiên hóng mát" và "đèn hải đăng chiếu sáng mặt biển đêm" là loại từ gì?',
      'Từ đồng âm (1 danh từ chỉ đồ đan bằng cói để trải nằm/ngồi, 1 động từ chỉ việc phát tia sáng rọi tới)',
      [
        'Từ đa nghĩa vì chiếc chiếu cói tự phát ra ánh sáng ban đêm',
        'Từ đồng nghĩa hoàn toàn dùng thay thế được cho nhau',
        'Từ trái nghĩa chỉ bóng tối và ánh sáng trên hòn đảo'
      ],
      'Danh từ "chiếc chiếu cói" và động từ "chiếu sáng" hoàn toàn không có nét nghĩa chung → từ đồng âm.'
    ],
    [
      'Dòng nào dưới đây dùng từ "sâu" theo NGHĨA CHUYỂN?',
      'Câu chuyện ngắn gọn của thầy để lại trong lòng chúng em bài học thật sâu sắc (hoặc tình nghĩa rất sâu).',
      [
        'Vùng biển ngoài khơi vịnh Cam Ranh có mực nước rất sâu.',
        'Bố đào một chiếc hố sâu bốn mươi xăng-ti-mét để đặt bầu cây bưởi.',
        'Giếng nước cổ đầu làng sâu hun hút nhưng quanh năm trong vắt.'
      ],
      'Độ sâu của biển, hố đất, giếng nước là kích thước không gian vật lí (nghĩa gốc); chiều sâu của bài học, suy nghĩ, tình cảm là nghĩa chuyển.'
    ],
    [
      'Hai từ "sâu" trong "chú chim chích bông bắt con sâu xanh" và "lòng hồ thủy điện rất sâu" có quan hệ gì?',
      'Từ đồng âm (1 danh từ chỉ ấu trùng côn trùng ăn lá, 1 tính từ chỉ khoảng cách lớn từ bề mặt xuống đáy)',
      [
        'Từ đa nghĩa vì con sâu xanh thường đào hang xuống đáy hồ nước',
        'Từ đồng nghĩa cùng miêu tả độ trong xanh của mặt nước hồ',
        'Cặp kết từ dùng để nối hai vế câu ghép chỉ nguyên nhân'
      ],
      'Danh từ "con sâu" và tính từ "sâu" (trái với nông/cạn) trùng vỏ ngữ âm ngẫu nhiên → từ đồng âm.'
    ],
    [
      'Trong câu "Cơn mưa đầu mùa đã làm dịu cơn khát của những cánh đồng đất nứt nẻ.", từ "cơn khát" được dùng theo nghĩa nào và nghệ thuật gì?',
      'Nghĩa chuyển kết hợp phép nhân hóa (chuyển trạng thái thiếu nước của cơ thể sống sang tả cánh đồng khô hạn mong mưa)',
      [
        'Nghĩa gốc vì đất ruộng có miệng và cổ họng uống nước bằng cốc',
        'Từ đồng âm không có bất kì mối liên quan nào tới việc thiếu nước',
        'Đại từ nghi vấn dùng để hỏi lượng mưa trung bình trong tháng'
      ],
      'Nét tương đồng "trạng thái khô kiệt, cần nước cấp thiết" tạo nên nghĩa chuyển giàu sức gợi đi đôi với nhân hóa.'
    ],
    [
      'Xét từ "răng" trong: "đánh răng sạch sẽ mỗi tối", "răng lược chải tóc", "răng cưa sắt sắc nhọn", "răng bừa ngoài ruộng". Các từ "răng" này thuộc hiện tượng nào?',
      'Từ đa nghĩa (từ nghĩa gốc "răng người/động vật" chuyển sang gọi các mấu nhỏ nhô đều thành hàng trên dụng cụ)',
      [
        'Bốn từ đồng âm hoàn toàn tách biệt không có điểm nào giống nhau',
        'Bốn từ trái nghĩa dùng để phân biệt đồ nhựa với đồ kim loại',
        'Bốn kết từ biểu thị quan hệ phương tiện trong câu ghép'
      ],
      'Hình dáng những mấu cứng nhỏ xếp đều nối tiếp nhau là cơ sở chuyển nghĩa tạo nên từ đa nghĩa "răng".'
    ],
    [
      'Hai từ "than" trong "viên than đá đen bóng" và "dù vất vả nhưng bác ấy chẳng bao giờ than vãn nửa lời" có quan hệ gì?',
      'Từ đồng âm (1 danh từ chỉ nhiên liệu đốt màu đen, 1 động từ chỉ việc nói lời kêu ca buồn phiền)',
      [
        'Từ đa nghĩa vì khi đốt than đá thường phát ra tiếng kêu than',
        'Từ đồng nghĩa cùng chỉ tinh thần lạc quan vượt khó khăn',
        'Từ láy âm đầu dùng để miêu tả màu đen của bóng đêm'
      ],
      'Danh từ "than" (nhiên liệu) và động từ "than" (than thở, than phiền) khác hẳn nghĩa nhau → từ đồng âm.'
    ],
    [
      'Dòng nào dưới đây dùng từ "mềm" theo NGHĨA CHUYỂN?',
      'Cách góp ý nhẹ nhàng, mềm mỏng của cô lớp trưởng khiến ai cũng vui vẻ tiếp thu.',
      [
        'Chiếc gối bông gòn mới phơi nắng vừa thơm vừa rất mềm.',
        'Đất vườn sau cơn mưa xuân trở nên tơi xốp và mềm mại dễ cuốc.',
        'Sợi bún gạo mới tráng trắng ngần và mềm dẻo.'
      ],
      'Gối mềm, đất mềm, sợi bún mềm cảm nhận trực tiếp qua xúc giác vật lí (nghĩa gốc); thái độ, lời nói "mềm mỏng / mềm dẻo" là nghĩa chuyển chỉ cách ứng xử linh hoạt, dịu dàng.'
    ],
    [
      'Trong câu "Chiếc kim đồng hồ nhích từng nhịp đều đặn chỉ đúng bảy giờ sáng.", từ "kim" trong "kim đồng hồ, kim la bàn" có quan hệ gì với "cây kim khâu áo"?',
      'Từ đa nghĩa (từ cây kim khâu nhỏ, thon nhọn bằng kim loại chuyển sang gọi thanh chỉ mảnh, nhọn trên mặt đồng hồ, la bàn)',
      [
        'Từ đồng âm hoàn toàn không có nét tương đồng nào về hình dáng',
        'Từ trái nghĩa chỉ vật đứng yên và vật quay tròn liên tục',
        'Đại từ thay thế cho danh từ chỉ thời gian buổi sáng'
      ],
      'Nét tương đồng về hình dáng mảnh, dài, đầu thuôn nhọn để chỉ chính xác vạch chia tạo nên nghĩa chuyển "kim đồng hồ, kim la bàn, kim cân".'
    ],
    [
      'Hai từ "lồng" trong "chiếc đèn lồng giấy đỏ" và "con ngựa bất kham bỗng lồng lên phi nước đại" có quan hệ gì?',
      'Từ đồng âm (danh từ chỉ khung bao bọc ngoài ngọn đèn và động từ chỉ con thú chồm vọt mạnh lên)',
      [
        'Từ đa nghĩa vì chiếc đèn lồng được làm theo hình con ngựa đang chạy',
        'Từ đồng nghĩa hoàn toàn chỉ tốc độ di chuyển nhanh trên thảo nguyên',
        'Từ trái nghĩa chỉ trạng thái tĩnh lặng và chuyển động nhanh'
      ],
      'Khung "lồng" (lồng đèn, lồng chim) và động từ "lồng lên" không có liên hệ chuyển nghĩa → từ đồng âm.'
    ],
    [
      'Dòng nào dưới đây dùng từ "sáng" theo NGHĨA CHUYỂN chỉ trí tuệ con người?',
      'Cậu học trò nghèo có tư chất thông minh, dạ sáng nên học đâu hiểu đấy.',
      [
        'Ánh trăng rằm tháng Tám chiếu sáng rực cả khoảng sân gạch trước đình.',
        'Căn phòng học mở rộng hai dãy cửa sổ nên lúc nào cũng sáng sủa.',
        'Ngọn đèn pha ô tô rọi luồng sáng trắng qua màn sương đèo.'
      ],
      '"Dạ sáng, sáng trí, sáng kiến" chuyển từ ánh sáng thị giác (nghĩa gốc) sang chỉ sự minh mẫn, nhạy bén của trí tuệ.'
    ],
    [
      'Xét câu đố vui dân gian dựa trên hiện tượng đồng âm: "Con ngựa đá con ngựa đá, con ngựa đá không đá con ngựa." Trong vế đầu "Con ngựa đá (1) con ngựa đá (2)", từ loại của hai chữ "đá" lần lượt là:',
      'Chữ "đá" (1) là động từ (vung chân đá); chữ "đá" (2) là danh từ chỉ chất liệu (con ngựa tạc bằng đá)',
      [
        'Cả hai chữ "đá" đều là danh từ chỉ tảng đá tự nhiên trên núi',
        'Cả hai chữ "đá" đều là động từ chỉ hoạt động chạy đua của ngựa',
        'Chữ "đá" (1) là tính từ chỉ màu xám; chữ "đá" (2) là đại từ để hỏi'
      ],
      'Con ngựa thật vung chân đá (động từ) vào bức tượng con ngựa làm bằng đá (danh từ), nên tượng ngựa đá đứng im không đá lại!'
    ],
    [
      'Trong cụm từ "cửa sông, cửa biển, cửa rừng", từ "cửa" được dùng theo nghĩa nào?',
      'Nghĩa chuyển của từ đa nghĩa (chuyển từ lối ra vào ngôi nhà sang chỉ nơi thông ra ngoài của dòng sông, vùng rừng)',
      [
        'Nghĩa gốc vì ở đầu mỗi con sông đều xây hai cánh cửa gỗ khổng lồ',
        'Từ đồng âm ngẫu nhiên không liên quan gì đến vị trí lối ra vào',
        'Động từ chỉ hoạt động đóng mở cống ngăn mặn ven biển'
      ],
      'Dựa trên nét tương đồng "vị trí đầu mối ra – vào thông giữa hai không gian", từ "cửa" phát triển nghĩa chuyển địa lí: cửa sông, cửa biển, cửa rừng, cửa khẩu.'
    ],
    [
      'Dòng nào dưới đây dùng từ "nóng" theo NGHĨA CHUYỂN chỉ tính khí hoặc thời sự?',
      'Bản tin thời sự trưa nay cập nhật nhiều thông tin nóng hổi về việc thông cầu vượt lũ.',
      [
        'Trưa tháng Sáu, mặt cát bãi biển bị nắng chiếu trở nên bỏng nóng.',
        'Mẹ rót nước sôi nóng từ phích vào ấm để pha trà sen mời khách.',
        'Chiếc bàn là điện đang rất nóng nên không được chạm tay vào mặt đế.'
      ],
      '"Tin nóng hổi" (mới vừa xảy ra, được quan tâm đặc biệt) hay "tính nóng nảy" là nghĩa chuyển từ cảm giác nhiệt độ cao (nghĩa gốc).'
    ],
    [
      'Hai từ "quả" trong "cây bưởi sai trĩu quả" và "quả địa cầu đặt trên bàn giáo viên" có quan hệ gì?',
      'Từ đa nghĩa (từ bộ phận hình cầu/tròn của cây chuyển sang chỉ vật thể có hình khối tròn giống quả như quả cầu, quả bóng, quả tim)',
      [
        'Từ đồng âm vì quả địa cầu mọc ra từ một loài cây khổng lồ',
        'Hai từ trái nghĩa chỉ vật ăn được và vật dùng để học Địa lí',
        'Hai kết từ dùng để nối các danh từ chỉ đồ dùng dạy học'
      ],
      'Nét tương đồng về hình khối tròn trịa giúp từ "quả / trái" mở rộng sang quả bóng, quả địa cầu, quả đồi, quả tim → từ đa nghĩa.'
    ],

    // 2. Sắc thái từ đồng nghĩa Lớp 5 (20 câu)
    [
      'Các từ "cho, tặng, biếu" đều đồng nghĩa chỉ việc trao vật của mình cho người khác không đổi lấy tiền, nhưng khác nhau thế nào khi sử dụng?',
      '"Biếu" dùng với người bề trên tỏ lòng kính trọng; "tặng" dùng trao quà kỉ niệm, khen thưởng trang trọng/thân ái; "cho" dùng thông thường hoặc người trên với người dưới',
      [
        'Ba từ hoàn toàn giống hệt nhau, học sinh có thể nói "em cho ông ngoại gói trà Tết"',
        '"Biếu" chỉ dùng cho bạn nhỏ tuổi hơn mình; "cho" chỉ dùng với ông bà, thầy cô',
        '"Tặng" mang sắc thái chê bai tiêu cực nên không dùng trong ngày lễ'
      ],
      'Từ đồng nghĩa không hoàn toàn khác nhau ở sắc thái biểu cảm và đối tượng giao tiếp: kính biếu ông bà, thân tặng bạn bè, mẹ cho bé quà.'
    ],
    [
      'Điền từ đồng nghĩa phù hợp nhất với sắc thái tôn kính vào câu: "Các anh hùng liệt sĩ đã anh dũng ... để bảo vệ từng tấc đất biên cương, hải đảo của Tổ quốc."',
      'hi sinh',
      ['mất tích', 'tắt thở', 'bỏ mạng'],
      'Cùng chỉ cái chết, nhưng "hi sinh" mang sắc thái trang trọng, tôn vinh cao cả dành cho người ngã xuống vì Tổ quốc, vì nghĩa lớn.'
    ],
    [
      'Trong nhóm từ đồng nghĩa cùng chỉ việc mang vật đi: "mang, vác, khiêng, xách, kẹp, đeo", từ nào chỉ việc đặt vật nặng dài lên VAI của một người để di chuyển?',
      'vác',
      ['xách', 'đeo', 'kẹp'],
      '"Vác" là đặt vật lên vai (vác bó tre); còn "xách" là cầm quai buông tay xuống, "khiêng" là từ hai người trở lên hợp sức nâng đi, "đeo" là quàng dây qua vai/lưng.'
    ],
    [
      'Cũng trong nhóm từ chỉ việc di chuyển vật nặng, khi hai bạn học sinh cùng nắm hai đầu chiếc thùng sách thư viện nhấc đi, phải dùng động từ nào mới chính xác?',
      'khiêng',
      ['đội', 'bế', 'cắp'],
      '"Khiêng" chỉ hoạt động của hai hay nhiều người cùng hợp sức nâng và di chuyển một vật nặng.'
    ],
    [
      'Trong các từ đồng nghĩa chỉ màu trắng: "trắng tinh, trắng xóa, trắng phau, trắng bệch", từ nào phù hợp nhất để điền vào câu: "Thác Bản Giốc đổ xuống tung bọt nước ... cả một góc rừng."?',
      'trắng xóa',
      ['trắng bệch', 'trắng ngần', 'trắng hồng'],
      '"Trắng xóa" gợi sắc trắng trải rộng, mạnh mẽ của bọt thác, sóng biển hoặc màn mưa lớn (còn "trắng bệch" tả sắc mặt sợ hãi/ốm yếu).'
    ],
    [
      'Trong các từ đồng nghĩa chỉ màu xanh: "xanh biếc, xanh um, xanh xao, xanh lè", từ nào phù hợp nhất để tả tán rừng cây rậm rạp, nhiều cành lá dày đặc?',
      'xanh um',
      ['xanh xao', 'xanh lè', 'xanh nhạt'],
      '"Xanh um" chuyên tả cây cối có vòm lá mọc dày đặc, rậm rạp tươi tốt.'
    ],
    [
      'Trong các từ đồng nghĩa cùng chỉ việc ăn: "ăn, xơi, chén", khi cháu mời ông bà dùng cơm hoặc uống trà một cách lễ phép trang trọng, từ nào đôi khi được người lớn tuổi/vùng quê dùng với sắc thái kính trọng lịch sự?',
      'xơi ("Cháu mời ông bà xơi cơm / xơi nước ạ!")',
      ['chén ("Ông bà chén nhanh lên!")', 'nhồi', 'ngốn'],
      '"Xơi" mang sắc thái lịch sự, lễ độ khi mời mọc người trên; còn "chén" là khẩu ngữ thân mật suồng sã không dùng với bậc trưởng thượng.'
    ],
    [
      'Chọn từ đồng nghĩa thích hợp nhất điền vào câu: "Sau nhiều năm xa quê, bác ấy vẫn luôn ... hình bóng cây đa, bến nước con đò thuở ấu thơ."',
      'nhớ nhung (hoặc khắc khoải nhớ / hoài niệm)',
      ['ghi chép', 'học thuộc', 'tính nhẩm'],
      'Với kí ức quê hương sâu nặng, các từ "nhớ nhung, hoài niệm, khắc khoải nhớ" diễn tả đúng chiều sâu cảm xúc lưu luyến.'
    ],
    [
      'Trong nhóm từ đồng nghĩa chỉ tốc độ nhanh: "nhanh nhẹn, khẩn trương, vội vã, hấp tấp", từ nào mang sắc thái CHÊ (vì quá vội mà thiếu suy xét dễ hỏng việc)?',
      'hấp tấp',
      ['nhanh nhẹn', 'khẩn trương', 'tháo vát'],
      '"Nhanh nhẹn, tháo vát" là khen tác phong; "khẩn trương" là làm gấp đúng yêu cầu tình thế; riêng "hấp tấp" là vội vàng mất bình tĩnh dễ sai sót.'
    ],
    [
      'Trong các từ đồng nghĩa chỉ sự yên lặng: "yên tĩnh, vắng lặng, tĩnh mịch, im phăng phắc", từ nào gợi sắc thái trang nghiêm, sâu lắng của cảnh chùa cổ hoặc rừng đêm?',
      'tĩnh mịch (hoặc u tịch)',
      ['im phăng phắc', 'ồn ã', 'náo nhiệt'],
      '"Tĩnh mịch" gợi không gian yên ắng sâu thẳm, trầm mặc; còn "im phăng phắc" thường tả một tập thể người bỗng nín lặng hoàn toàn để tập trung lắng nghe.'
    ],
    [
      'Điền từ đồng nghĩa chỉ màu đen phù hợp nhất cho từng đối tượng: "Đôi mắt em bé đen ..., còn chú mèo mun có bộ lông đen ..."',
      'đen láy (cho đôi mắt) – đen mượt / đen tuyền (cho bộ lông mèo)',
      ['đen kịt (cho đôi mắt) – đen đúa (cho bộ lông mèo)', 'đen ngòm (cho đôi mắt) – đen sì (cho bộ lông mèo)', 'đen đủi (cho đôi mắt) – đen tối (cho bộ lông mèo)'],
      'Tiếng Việt phân biệt rất tinh tế: mắt "đen láy" (sáng đẹp), lông mèo "đen tuyền / đen mượt", mây giông "đen kịt", hang sâu "đen ngòm".'
    ],
    [
      'Trong các từ đồng nghĩa chỉ kích thước nhỏ: "nhỏ nhắn, nhỏ xinh, nhỏ nhen, bé bỏng", từ nào KHÔNG chỉ kích thước vật lí mà chuyển sang phê phán tính cách hẹp hòi, ích kỉ?',
      'nhỏ nhen',
      ['nhỏ nhắn', 'nhỏ xinh', 'bé bỏng'],
      '"Nhỏ nhen" chỉ tính cách hẹp hòi, hay chấp nhặt so đo; ba từ còn lại đều mang sắc thái yêu mến, dễ thương.'
    ],
    [
      'Chọn từ đồng nghĩa đúng sắc thái để điền vào câu: "Đoàn đại biểu học sinh giỏi thành phố đã đến đặt vòng hoa ... các anh hùng liệt sĩ."',
      'tưởng niệm (viếng)',
      ['tham quan', 'dạo mát', 'khảo sát'],
      '"Tưởng niệm / viếng" mang sắc thái thành kính, tri ân sâu sắc trước anh linh các anh hùng liệt sĩ.'
    ],
    [
      'Trong các từ đồng nghĩa chỉ việc làm ra vật mới: "chế tạo, sáng tác, xây dựng", mỗi từ kết hợp chuẩn nhất với đối tượng nào?',
      '"Chế tạo" máy móc/thiết bị; "sáng tác" thơ văn/âm nhạc/hội họa; "xây dựng" nhà cửa/cầu cống/đất nước',
      ['"Sáng tác" cây cầu bê tông; "chế tạo" bài thơ lục bát; "xây dựng" chiếc bút chì', '"Chế tạo" bản nhạc; "xây dựng" bức tranh màu nước; "sáng tác" con tàu thủy', 'Ba từ kết hợp tùy ý với mọi danh từ không có bất kì quy ước nào'],
      'Các từ đồng nghĩa khác nhau ở khả năng kết hợp từ vựng: chế tạo máy móc, sáng tác nghệ thuật, xây dựng công trình.'
    ],
    [
      'Trong hai từ đồng nghĩa "bình tĩnh" và "thản nhiên", khi đứng trước một tình huống khẩn cấp cần cứu giúp người khác, vì sao khen "bình tĩnh xử lí" chứ không khen "thản nhiên đứng nhìn"?',
      'Vì "bình tĩnh" là giữ tâm trí sáng suốt để hành động đúng kịp thời; còn "thản nhiên đứng nhìn" mang sắc thái vô cảm, dửng dưng trước nguy nan của người khác',
      [
        'Vì từ "thản nhiên" có nhiều chữ cái hơn từ "bình tĩnh"',
        'Vì "thản nhiên" chỉ dùng để miêu tả thời tiết mùa thu',
        'Hai cách nói hoàn toàn cùng nghĩa tích cực giống hệt nhau'
      ],
      'Phân biệt tinh tế sắc thái ngữ cảnh giúp dùng từ chính xác, nhân văn trong bài văn.'
    ],
    [
      'Chọn từ đồng nghĩa phù hợp nhất tả mặt biển lúc lặng gió buổi sớm: "Mặt vịnh buổi bình minh ... không một gợn sóng lớn."',
      'phẳng lặng (êm ả)',
      ['cuồn cuộn', 'dữ dội', 'gập ghềnh'],
      '"Phẳng lặng, êm ả" tả mặt nước yên tĩnh, nhẹ nhàng (còn "gập ghềnh" dùng cho đường đồi núi đá).'
    ],
    [
      'Trong các từ đồng nghĩa chỉ người có tuổi: "ông lão, cụ già, bậc cao niên", cách gọi nào mang sắc thái trang trọng, lịch sự nhất trong bản tin hoặc bài phát biểu?',
      'bậc cao niên (người cao tuổi)',
      ['lão già', 'ông ấy', 'người xưa'],
      '"Bậc cao niên / người cao tuổi" là từ ngữ trang trọng, kính cẩn dùng trong văn phong chính luận, lễ hội, thông báo.'
    ],
    [
      'Trong nhóm từ đồng nghĩa cùng chỉ sự cố gắng: "nỗ lực, phấn đấu, gồng gánh", từ nào phù hợp nhất điền vào câu: "Suốt năm học cuối cấp Tiểu học, cả lớp 5A đều ... đạt kết quả rèn luyện tốt nhất."?',
      'nỗ lực (hoặc phấn đấu)',
      ['gồng gánh', 'chịu đựng', 'liều lĩnh'],
      '"Nỗ lực, phấn đấu" mang sắc thái chủ động vươn lên đạt mục tiêu tốt đẹp trong học tập, rèn luyện.'
    ],
    [
      'Cặp từ "hải đăng" (từ Hán Việt) và "đèn biển" (từ thuần Việt) có quan hệ nghĩa như thế nào?',
      'Là cặp từ đồng nghĩa cùng chỉ ngọn tháp đèn đặt ở bờ biển/hải đảo dẫn đường cho tàu thuyền',
      [
        'Là cặp từ đồng âm chỉ hai vật hoàn toàn khác biệt nhau',
        'Là cặp từ trái nghĩa chỉ ngày và đêm ở vùng biển khơi',
        '"Hải đăng" là động từ, còn "đèn biển" là tính từ chỉ độ sáng'
      ],
      'Trong tiếng Việt có nhiều cặp từ đồng nghĩa giữa yếu tố Hán Việt và thuần Việt: hải đăng – đèn biển, phi cơ – máy bay, hỏa xa – tàu hỏa.'
    ],
    [
      'Cặp từ Hán Việt – thuần Việt nào dưới đây là cặp từ ĐỒNG NGHĨA đúng?',
      'thi nhân – nhà thơ',
      ['ngư dân – người trồng rừng', 'mục đồng – người lái tàu biển', 'tiều phu – người thợ rèn sắt'],
      '"Thi" = thơ, "nhân" = người → "thi nhân" đồng nghĩa với "nhà thơ" (còn ngư dân = dân chài, mục đồng = trẻ chăn trâu, tiều phu = người đốn củi).'
    ],

    // 3. Phân biệt Câu đơn vs. Câu ghép Lớp 5 (26 câu)
    ['Câu ghép khác câu đơn ở đặc điểm cấu tạo cốt lõi nào?', 'Câu ghép do nhiều vế câu ghép lại, mỗi vế câu thường có cấu tạo giống một câu đơn (có đủ Chủ ngữ và Vị ngữ riêng, không bao chứa nhau)', ['Câu ghép là bất kì câu nào có độ dài trên mười lăm chữ và có dấu phẩy', 'Câu ghép là câu có ba trạng ngữ đứng liên tiếp trước một cụm Chủ – Vị', 'Câu ghép là câu chỉ có một chủ ngữ đi kèm hai động từ nối tiếp nhau'], 'Tiêu chí phân biệt câu ghép là có từ 2 cụm Chủ – Vị nòng cốt trở lên tạo thành các vế câu bình đẳng/phụ thuộc không bao chứa nhau.'],
    ['Câu nào dưới đây là CÂU GHÉP?', 'Gió biển thổi lồng lộng, những cánh buồm căng phồng lướt nhanh ra khơi.', ['Ngoài khơi xa, những cánh buồm nâu đang căng phồng lướt nhanh trên sóng.', 'Những cánh buồm nâu đón gió biển, lướt nhanh ra khơi xa từ sáng sớm.', 'Trên bến cảng nhộn nhịp buổi bình minh, đoàn thuyền đánh cá chuẩn bị nhổ neo.'], 'Câu có 2 cụm C–V độc lập: Vế 1 "Gió biển (CN1) / thổi lồng lộng (VN1)", Vế 2 "những cánh buồm (CN2) / căng phồng lướt nhanh ra khơi (VN2)". Ba câu kia chỉ là câu đơn!'],
    ['Câu "Sáng sớm, trên sườn đồi ngập nắng, đàn bò vàng thong thả gặm cỏ non." là câu đơn hay câu ghép? Vì sao?', 'Là câu đơn, vì hai cụm đầu chỉ là trạng ngữ (thời gian, nơi chốn), cả câu chỉ có 1 cụm Chủ – Vị ("đàn bò vàng / thong thả gặm cỏ non")', ['Là câu ghép có 3 vế câu vì trong câu xuất hiện 2 dấu phẩy', 'Là câu ghép có quan hệ nguyên nhân – kết quả giữa nắng và đàn bò', 'Chưa thành câu vì thiếu hoàn toàn vị ngữ chính ở cuối câu'], 'Cẩn thận bẫy dấu phẩy! Nhiều trạng ngữ đứng đầu câu ngăn cách bằng dấu phẩy vẫn chỉ là CÂU ĐƠN nếu chỉ có 1 cụm C–V nòng cốt.'],
    ['Câu "Đội thợ trẻ đo chiều rộng lòng suối, cưa ván gỗ thông rồi lắp từng nhịp cầu chắc chắn." là câu đơn hay câu ghép?', 'Là câu đơn (1 chủ ngữ "Đội thợ trẻ" chung cho chuỗi 3 cụm vị ngữ chỉ hoạt động nối tiếp)', ['Là câu ghép gồm 3 vế câu độc lập hoàn toàn', 'Là câu ghép tương phản nối bằng từ "rồi"', 'Là câu đặc biệt không có chủ ngữ'], 'Một chủ ngữ thực hiện nhiều hành động (1 CN – nhiều VN) vẫn chỉ cấu tạo thành 1 nòng cốt C–V → CÂU ĐƠN mở rộng vị ngữ.'],
    ['Câu nào dưới đây là CÂU GHÉP có hai vế câu?', 'Mặt trời vừa nhô lên khỏi mặt biển, sương mù trên đảo đã tan dần.', ['Khi bình minh lên, các chú bộ đội hải quân tập thể dục trên sân đảo.', 'Vầng mặt trời đỏ ối từ từ nhô lên khỏi đường chân trời rồi tỏa nắng ấm.', 'Từ trên đỉnh ngọn hải đăng cao vút, em nhìn thấy toàn cảnh vịnh biển xanh biếc.'], 'Vế 1: "Mặt trời / vừa nhô lên khỏi mặt biển", Vế 2: "sương mù trên đảo / đã tan dần" — đủ 2 cụm C–V riêng biệt tạo thành câu ghép.'],
    ['Xác định số vế câu trong câu ghép: "Trống hồi thứ nhất vang lên, các đội đua thuyền vào vị trí; trống hồi thứ hai dồn dập, những mái chèo hạ xuống mặt nước; trống lệnh vừa dứt, sáu con thuyền rồng lao vút đi."', 'Câu ghép gồm 6 vế câu (chia thành 3 cặp sự việc nối tiếp nhau qua dấu chấm phẩy và dấu phẩy)', ['Câu đơn chỉ có 1 cụm Chủ – Vị duy nhất', 'Câu ghép chỉ có 2 vế câu', 'Câu ghép chỉ có 3 vế câu'], 'Mỗi cụm đều có C–V riêng: (1) Trống... / vang lên, (2) các đội... / vào vị trí; (3) trống... / dồn dập, (4) những mái chèo / hạ xuống...; (5) trống lệnh / vừa dứt, (6) sáu con thuyền rồng / lao vút đi → 6 vế câu!'],
    ['Trong câu ghép "Tuy cây cầu tre trông mảnh mai nhưng nó chịu được sức gió bão rất dẻo dai.", chủ ngữ của vế câu thứ hai là từ nào?', 'nó (đại từ làm chủ ngữ vế 2)', ['cây cầu tre', 'nhưng', 'sức gió bão'], 'Vế 1: "cây cầu tre (CN1) / trông mảnh mai (VN1)"; Vế 2: "nó (CN2) / chịu được sức gió bão rất dẻo dai (VN2)".'],
    ['Vì sao câu "Vì cơn mưa lớn kéo dài nên mực nước suối dâng cao rất nhanh." là câu ghép, trong khi câu "Vì mưa lớn, buổi dã ngoại phải hoãn sang tuần sau." lại là câu đơn?', 'Câu đầu vế sau "Vì" có đủ cụm C–V ("cơn mưa lớn / kéo dài"); còn câu sau "Vì mưa lớn" chỉ là cụm từ làm trạng ngữ chỉ nguyên nhân cho 1 cụm C–V duy nhất', ['Vì câu đầu dài hơn câu sau đúng ba chữ cái', 'Vì câu sau dùng dấu phẩy còn câu đầu không dùng dấu phẩy', 'Thực ra cả hai câu đều là câu đơn hoàn toàn giống nhau'], 'Phân biệt chuẩn Lớp 5: "Vì + cụm C–V, nên + cụm C–V" là câu ghép; còn "Vì + danh từ/cụm từ không đủ C–V, CN + VN" là câu đơn có trạng ngữ chỉ nguyên nhân!'],
    ['Chọn vế câu có đủ Chủ ngữ – Vị ngữ để ghép vào sau "Nếu rừng đầu nguồn được bảo vệ tốt..." tạo thành CÂU GHÉP hoàn chỉnh:', 'thì nguồn nước ngọt trên đảo sẽ luôn dồi dào và hạn chế được lũ quét.', ['thì bảo vệ tốt nguồn nước ngọt quanh năm cho cả hòn đảo.', 'thì rất có ích lợi to lớn đối với đời sống bà con dưới xuôi.', 'và những cánh rừng ngập mặn xanh tươi chạy dọc ven bờ biển.'], 'Sau "thì", cụm "nguồn nước ngọt trên đảo (CN2) / sẽ luôn dồi dào và hạn chế được lũ quét (VN2)" có đủ Chủ – Vị nên tạo thành câu ghép chuẩn.'],
    ['Câu nào dưới đây là CÂU ĐƠN (dù có sử dụng cặp từ "không những... mà còn...")?', 'Cây cầu mới không những vững chãi mà còn rất đẹp mắt.', ['Không những cây cầu mới rất vững chãi mà tuyến đường dẫn hai đầu cầu cũng hết sức khang trang.', 'Chẳng những Nam giải Toán rất thông minh mà chữ viết của cậu ấy cũng đều tăm tắp.', 'Không những gió biển thổi mát rượi mà bầu trời đêm nay cũng lấp lánh đầy sao.'], 'Trong "Cây cầu mới không những vững chãi mà còn rất đẹp mắt.", cả hai tính từ đều chung 1 chủ ngữ "Cây cầu mới" → câu đơn có vị ngữ ghép! Ba câu kia có 2 chủ ngữ riêng ở 2 vế → câu ghép.'],
    ['Trong câu ghép "Trăng lên càng cao, ánh trăng càng trong trẻo, mặt vịnh càng lấp lánh như dát bạc.", có bao nhiêu vế câu?', '3 vế câu (mỗi vế có 1 cụm Chủ – Vị riêng biệt)', ['1 vế câu', '2 vế câu', '4 vế câu'], 'Vế 1: "Trăng / lên càng cao"; Vế 2: "ánh trăng / càng trong trẻo"; Vế 3: "mặt vịnh / càng lấp lánh như dát bạc".'],
    ['Trong câu ghép "Pháp chạy, Nhật hàng, vua Bảo Đại thoái vị." (Hồ Chí Minh), các vế câu nối với nhau bằng cách nào?', 'Nối trực tiếp không dùng kết từ, giữa các vế câu ngăn cách bằng dấu phẩy', ['Nối bằng cặp kết từ chỉ nguyên nhân – kết quả', 'Nối bằng cặp kết từ chỉ giả thiết – điều kiện', 'Nối bằng dấu chấm hỏi đặt giữa các vế'], 'Ba vế ngắn gọn ("Pháp / chạy", "Nhật / hàng", "vua Bảo Đại / thoái vị") nối trực tiếp qua dấu phẩy tạo nhịp điệu dồn dập, đanh thép.'],
    ['Câu nào dưới đây là câu ghép nối trực tiếp bằng DẤU CHẤM PHẨY (;)?', 'Phía Đông đảo, những rặng dừa nghiêng mình đón nắng sớm; phía Tây đảo, vách đá hoa cương sừng sững soi bóng xuống làn nước ngọc bích.', ['Ngoài đảo xa, bà con trồng dừa xiêm, xoài cát, mãng cầu và thanh long đỏ.', 'Sáng Chủ nhật, em cùng bố ra bến cảng đón chú Hải đi công tác trở về.', 'Nhờ nguồn điện gió ổn định, các lớp học trên đảo đều có đủ ánh sáng và quạt mát.'], 'Hai vế câu ghép dài (mỗi vế đã có dấu phẩy tách trạng ngữ riêng "Phía Đông đảo,", "phía Tây đảo,") được nối trực tiếp bằng dấu chấm phẩy (;).'],
    ['Trong câu ghép "Cảnh vật xung quanh tôi đều thay đổi, vì chính lòng tôi đang có sự thay đổi lớn: hôm nay tôi đi học." (Thanh Tịnh), dấu hai chấm ở trước vế cuối biểu thị quan hệ gì?', 'Giải thích làm rõ nguyên nhân/nội dung cho sự thay đổi lớn vừa nêu ở vế trước', ['Đánh dấu lời đối thoại trực tiếp giữa hai người bạn cùng lớp', 'Ngăn cách hai tính từ đồng nghĩa miêu tả ngôi trường mới', 'Biểu thị mối quan hệ tương phản trái ngược hoàn toàn'], 'Vế câu "hôm nay tôi / đi học" đứng sau dấu hai chấm giải thích trực tiếp lí do "lòng tôi đang có sự thay đổi lớn".'],
    ['Xác định Chủ ngữ và Vị ngữ của từng vế trong câu ghép: "Sóng vỗ ì oạp vào mạn thuyền, đàn hải âu chao cánh gọi bầy."', 'Vế 1: Sóng (CN1) / vỗ ì oạp vào mạn thuyền (VN1) — Vế 2: đàn hải âu (CN2) / chao cánh gọi bầy (VN2)', ['Vế 1: Sóng vỗ (CN1) / ì oạp (VN1) — Vế 2: mạn thuyền (CN2) / đàn hải âu chao cánh (VN2)', 'Trạng ngữ: Sóng vỗ ì oạp vào mạn thuyền — Chủ ngữ: đàn hải âu / Vị ngữ: chao cánh gọi bầy', 'Vế 1: Sóng (CN1) / mạn thuyền (VN1) — Vế 2: hải âu (CN2) / gọi bầy (VN2)'], 'Mỗi vế đều có cấu tạo cụm Chủ – Vị trọn vẹn tả hai hình ảnh song hành trên biển.'],
    ['Câu "Mây tan và mưa tạnh." thuộc loại câu gì?', 'Câu ghép (gồm 2 vế ngắn "Mây / tan" và "mưa / tạnh" nối với nhau bằng một kết từ "và")', ['Câu đơn chỉ có một từ đơn làm chủ ngữ', 'Câu đặc biệt không có chủ ngữ và vị ngữ', 'Câu hỏi dùng để tìm hiểu thời tiết'], 'Dù rất ngắn (chỉ 5 tiếng), câu vẫn có đủ 2 cụm C–V độc lập ("Mây / tan" + "mưa / tạnh") nối bằng kết từ "và" nên là câu ghép chuẩn!'],
    ['Câu "Mưa to gió lớn làm đổ cây phượng già góc sân." thuộc loại câu gì?', 'Câu đơn (tổ hợp đẳng lập "Mưa to gió lớn" cùng làm chủ ngữ chung cho vị ngữ "làm đổ cây phượng già góc sân")', ['Câu ghép gồm 4 vế câu nối bằng dấu chấm phẩy', 'Câu ghép có cặp kết từ chỉ điều kiện – kết quả', 'Câu cảm thán không có cấu trúc Chủ – Vị'], 'Toàn bộ cụm "Mưa to gió lớn" đóng vai trò chủ ngữ chỉ tác nhân gây ra hành động ở vị ngữ "làm đổ cây phượng già góc sân".'],
    ['Trong câu ghép "Hễ tiếng còi tầm trên cảng vang lên thì đoàn công nhân đóng tàu lại tấp nập bước vào ca mới.", hai vế câu nối bằng phương tiện gì?', 'Cặp kết từ "Hễ ... thì ..." biểu thị quan hệ điều kiện – kết quả', ['Một kết từ đơn "trên" chỉ vị trí không gian', 'Cặp từ chỉ sự tương phản đối lập hoàn toàn', 'Nối trực tiếp không sử dụng bất kì từ nối nào'], 'Cặp kết từ "Hễ... thì..." nối hai vế câu ghép biểu thị hễ điều kiện ở vế 1 xảy ra là dẫn tới kết quả ở vế 2.'],
    ['Trong câu ghép "Gió càng thổi mạnh, cánh quạt tua-bin điện gió trên đồi càng quay tít.", cặp từ "càng ... càng ..." là loại từ gì dùng để nối hai vế câu?', 'Cặp phó từ hô ứng nối hai vế câu ghép biểu thị mức độ cùng tăng tiến song hành', ['Hai danh từ riêng chỉ tên ngọn đồi trên đảo', 'Cặp đại từ xưng hô giữa người nói và người nghe', 'Cặp từ biểu thị sự phủ định bác bỏ hoàn toàn'], 'Ngoài các cặp kết từ, tiếng Việt Lớp 5 còn nối hai vế câu ghép bằng các cặp từ hô ứng (phó từ/đại từ hô ứng): "càng... càng...", "vừa... đã...", "chưa... đã...", "đâu... đấy...", "bao nhiêu... bấy nhiêu...".'],
    ['Câu ghép nào dưới đây nối hai vế câu bằng cặp từ hô ứng "chưa ... đã ..."?', 'Mặt trời chưa ló rạng ở chân mây, chợ hoa Quảng Bá đã rực rỡ ánh đèn và tấp nập người mua.', ['Mặt trời vừa ló rạng thì sương sớm trên mặt hồ Tây bắt đầu tan biến.', 'Vì chợ hoa họp từ lúc nửa đêm nên các bác trồng hoa phải dậy rất sớm.', 'Tuy trời đêm mùa đông rét ngọt nhưng phiên chợ hoa Tết vẫn đông vui nhộn nhịp.'], 'Cặp phó từ hô ứng "chưa ... đã ..." đặt ở vị ngữ hai vế nhấn mạnh sự việc ở vế 2 diễn ra rất sớm trước cả mốc vế 1.'],
    ['Câu ghép nào dưới đây nối hai vế bằng cặp đại từ hô ứng "bao nhiêu ... bấy nhiêu ..."?', 'Nước sông dâng cao bao nhiêu, tinh thần hộ đê của dân làng càng vững vàng bấy nhiêu.', ['Nước sông dâng cao làm ngập bãi bồi trồng ngô ven đê suốt ba ngày.', 'Mặc dù nước sông dâng cao nhưng con đê đá mới kè vẫn đứng vững chãi.', 'Khi mùa mưa lũ qua đi, bãi bồi ven sông lại phủ một lớp phù sa màu mỡ.'], 'Cặp từ hô ứng "bao nhiêu ... bấy nhiêu ..." gắn kết chặt chẽ mức độ tương ứng giữa hai vế câu ghép.'],
    ['Câu ghép nào dưới đây nối hai vế bằng cặp đại từ hô ứng "đâu ... đấy ..." (hoặc "nào ... ấy ...")?', 'Đoàn thanh niên tình nguyện đi tới đâu, những con đường làng và nhịp cầu nhỏ sạch đẹp tới đấy.', ['Đoàn thanh niên tình nguyện đang quét dọn con đường dẫn vào trường tiểu học.', 'Nhờ có đoàn thanh niên tình nguyện nên cây cầu gỗ qua kênh được sơn mới rất nhanh.', 'Các anh chị thanh niên tình nguyện không những khéo tay mà còn hát rất hay.'], 'Cặp đại từ hô ứng "đâu ... đấy ..." nối hai vế câu ghép chỉ sự tương ứng tức thời về không gian, kết quả.'],
    ['Trong câu ghép "Trời vừa hửng sáng, đàn chim sâu đã ríu rít chuyền cành tìm mồi.", cặp từ hô ứng nào đã liên kết hai vế câu?', 'vừa ... đã ...', ['trời ... đàn', 'hửng ... tìm', 'sáng ... mồi'], 'Cặp phó từ chỉ thời gian "vừa ... đã ..." hô ứng giữa hai vị ngữ diễn tả hai sự việc nối tiếp nhau tức khắc.'],
    ['Trong câu ghép "Em thích lắp mô hình cầu dây văng còn bạn Minh lại say mê thiết kế thuyền buồm chạy sức gió.", từ nào là kết từ nối hai vế câu?', 'còn', ['lắp', 'lại', 'chạy'], 'Từ "còn" nối hai vế câu ghép biểu thị sự đối chiếu hai sở thích khác nhau giữa "Em" và "bạn Minh".'],
    ['Câu nào dưới đây là câu ghép có 1 kết từ đơn duy nhất nối hai vế câu?', 'Đêm đã về khuya nhưng ánh đèn trong phòng làm việc của thầy giáo vẫn sáng.', ['Tuy đêm đã về khuya nhưng ánh đèn trong phòng làm việc của thầy vẫn sáng.', 'Vì ngày mai lớp có tiết thực hành khoa học nên thầy thức khuya chuẩn bị đồ dùng.', 'Đêm khuya thanh vắng, tiếng côn trùng rả rích ngoài vườn cỏ sau hiên nhà.'], 'Câu chỉ dùng 1 kết từ đơn "nhưng" (không có "Tuy" ở đầu) để nối vế 1 ("Đêm / đã về khuya") với vế 2 ("ánh đèn... / vẫn sáng").'],
    ['Khi tách một câu ghép gồm hai vế độc lập thành hai câu đơn liên tiếp nhau, về mặt ý nghĩa cần lưu ý điều gì?', 'Hai vế trong câu ghép gắn bó chặt chẽ thành một ý hoàn chỉnh hơn; tách rời thành hai câu đơn đôi khi làm giảm sự liền mạch của mối quan hệ logic (như nhân quả, tương phản)', ['Tách câu ghép thành câu đơn luôn luôn làm sai chính tả của mọi từ trong câu', ['Trong tiếng Việt tuyệt đối không bao giờ được phép viết hai câu đơn đứng cạnh nhau'][0], 'Câu ghép và câu đơn hoàn toàn không có bất kì sự khác biệt nào về sắc thái liên kết'], 'Câu ghép thể hiện trực tiếp mối quan hệ chặt chẽ (nhân quả, điều kiện, tương phản, tăng tiến, đồng thời) giữa các sự việc trong cùng một chỉnh thể câu.'
    ],

    // 4. Các cặp kết từ & quan hệ ý nghĩa giữa các vế câu ghép (25 câu)
    ['Trong câu ghép "Do lòng suối có nhiều đá tảng ngầm nên đội khảo sát quyết định bắc cầu vòm một nhịp không đặt trụ giữa dòng.", hai vế có quan hệ gì?', 'Quan hệ nguyên nhân – kết quả', ['Quan hệ điều kiện – kết quả', 'Quan hệ tương phản', 'Quan hệ tăng tiến'], 'Cặp kết từ "Do ... nên ..." chỉ rõ nguyên nhân địa hình lòng suối dẫn đến quyết định thiết kế cầu vòm.'],
    ['Trong câu ghép "Mặc dù cơn bão số ba quét qua rất mạnh nhưng ngọn hải đăng trăm tuổi trên đảo vẫn đứng hiên ngang.", hai vế có quan hệ gì?', 'Quan hệ tương phản', ['Quan hệ nguyên nhân – kết quả', 'Quan hệ giả thiết – kết quả', 'Quan hệ tăng tiến'], 'Cặp kết từ "Mặc dù ... nhưng ..." biểu thị hai vế trái ngược chiều hướng làm nổi bật sự kiên cố của ngọn hải đăng.'],
    ['Trong câu ghép "Giá sáng nay trời không có sương mù dày thì đoàn tàu khách đã cập bến đảo sớm hơn một giờ.", cặp kết từ "Giá ... thì ..." biểu thị quan hệ gì?', 'Quan hệ giả thiết – kết quả (nêu điều giả định ngược với thực tế đã xảy ra)', ['Quan hệ tăng tiến mức độ', 'Quan hệ nguyên nhân có thật', 'Quan hệ liệt kê đồng thời'], '"Giá... thì..." (Giá mà... thì...) đặt giả thiết tiếc nuối khác với thực tế và nêu kết quả có thể đạt được theo giả thiết ấy.'],
    ['Trong câu ghép "Chẳng những rừng ngập mặn chắn sóng bảo vệ đê biển mà nó còn là ngôi nhà sinh sôi của hàng trăm loài thủy sản.", hai vế câu có quan hệ gì?', 'Quan hệ tăng tiến', ['Quan hệ tương phản', 'Quan hệ lựa chọn', 'Quan hệ giả thiết'], 'Cặp kết từ "Chẳng những ... mà (còn) ..." khẳng định thêm vai trò thứ hai bên cạnh vai trò thứ nhất theo hướng tăng tiến.'],
    ['Điền cặp kết từ thích hợp nhất vào câu ghép: "... nguồn nước suối đầu nguồn luôn giữ được độ trong lành ... bà con các bản vùng cao đều nghiêm túc bảo vệ rừng già."', 'Sở dĩ ... là vì ...', ['Tuy ... nhưng ...', 'Nếu ... thì ...', 'Không những ... mà còn ...'], 'Vế 1 nêu kết quả ("nguồn nước luôn trong lành") trước, vế 2 giải thích nguyên nhân ("bà con bảo vệ rừng") sau → dùng cặp "Sở dĩ ... là vì ..." rất chuẩn xác!'],
    ['Ngược lại, khi vế 1 nêu nguyên nhân trước và vế 2 nêu kết quả sau: "... bà con nghiêm túc bảo vệ rừng đầu nguồn ... dòng suối quanh năm trong mát.", ta điền cặp kết từ nào?', 'Nhờ ... nên ... (hoặc Vì ... nên ...)', ['Sở dĩ ... là vì ...', 'Mặc dù ... nhưng ...', 'Giá mà ... thì ...'], 'Nguyên nhân tích cực đứng trước dẫn đến kết quả tốt đẹp đứng sau dùng cặp "Nhờ ... nên ..." chuẩn nhất.'],
    ['Điền cặp kết từ phù hợp vào câu ghép: "... mỗi học sinh đều tiết kiệm một tờ giấy nháp mỗi ngày ... chúng ta sẽ góp phần cứu được hàng nghìn cây xanh mỗi năm."', 'Nếu ... thì ...', ['Tuy ... nhưng ...', 'Sở dĩ ... là vì ...', 'Mặc dù ... nhưng ...'], 'Vế 1 nêu điều kiện giả định hướng tới hành động, vế 2 nêu kết quả tích cực đạt được → cặp "Nếu ... thì ...".'],
    ['Điền cặp kết từ phù hợp vào câu ghép: "... mảnh vườn trên đảo san hô thiếu đất thịt màu mỡ ... các chiến sĩ vẫn trồng được những giàn bầu, luống cải xanh mướt."', 'Tuy ... nhưng ... (hoặc Mặc dù ... nhưng ...)', ['Vì ... nên ...', 'Nếu ... thì ...', 'Hễ ... thì ...'], 'Điều kiện khắc nghiệt (thiếu đất màu) đối lập với thành quả xanh tốt → quan hệ tương phản "Tuy / Mặc dù ... nhưng ...".'],
    ['Điền cặp kết từ phù hợp vào câu ghép: "... chiếc cầu mới rút ngắn quãng đường sang trường học ... nó còn giúp xe chở nông sản của bà con đi lại thuận tiện bốn mùa."', 'Không những ... mà ... (còn)', ['Tuy ... nhưng ...', 'Giá ... thì ...', 'Vì ... cho nên ...'], 'Hai lợi ích bổ sung, nâng cao giá trị của chiếc cầu mới → quan hệ tăng tiến "Không những ... mà (còn)...".'],
    ['Trong câu ghép "Trời nắng gắt kéo dài suốt tháng, đất ruộng nứt nẻ từng vệt chân chim.", mặc dù không dùng kết từ, giữa hai vế vẫn ngầm biểu thị mối quan hệ ý nghĩa nào?', 'Quan hệ nguyên nhân – kết quả (vế 1 là nguyên nhân làm xuất hiện kết quả ở vế 2)', ['Quan hệ tương phản đối lập nhau', 'Quan hệ lựa chọn một trong hai', 'Không có bất kì mối liên hệ nghĩa nào'], 'Khi nối trực tiếp bằng dấu phẩy, quan hệ ý nghĩa vẫn nhận ra rõ qua logic sự việc: nắng hạn kéo dài (nguyên nhân) → đất nứt nẻ (kết quả).'],
    ['Trong câu ghép "Bên này suối, tiếng máy cưa xẻ ván vang lên giòn giã; bên kia suối, đội thiếu nhi đang trồng hoa dọc lối dẫn lên đầu cầu.", hai vế nối trực tiếp biểu thị quan hệ gì?', 'Quan hệ song hành (hai hoạt động diễn ra đồng thời ở hai không gian đối ứng nhau)', ['Quan hệ giả thiết – kết quả', 'Quan hệ nhượng bộ – tương phản', 'Quan hệ nguyên nhân – kết quả'], 'Hai bức tranh lao động diễn ra song song ở hai bờ suối bổ sung cho nhau tạo toàn cảnh nhộn nhịp.'],
    ['Trong câu ghép "Chúng mình phải gia cố xong mái che thư viện xanh trước buổi trưa, kẻo cơn mưa giông chiều nay sẽ làm ẩm các kệ sách gỗ.", từ nối "kẻo" biểu thị ý nghĩa gì?', 'Nêu hậu quả xấu cần phòng tránh (gần với mục đích/cảnh báo điều kiện ngược)', ['Biểu thị sự so sánh ngang bằng giữa hai kệ sách', 'Biểu thị quan hệ sở hữu của thư viện xanh', 'Dùng để hỏi số lượng sách trên kệ gỗ'], 'Kết từ "kẻo" nối hai vế câu ghép nhằm cảnh báo điều bất lợi sẽ xảy ra nếu không thực hiện kịp hành động ở vế trước.'],
    ['Trong câu ghép "Thủy triều rút xuống đến đâu, bãi cát mịn lấp lánh vỏ sò hiện ra đến đấy.", cặp từ hô ứng đã dùng thuộc từ loại nào?', 'Cặp đại từ chỉ không gian/mức độ ("đâu ... đấy")', ['Cặp danh từ riêng chỉ tên bãi biển', 'Cặp tính từ chỉ màu sắc vỏ sò', 'Cặp kết từ chỉ sự tương phản'], '"Đâu" và "đấy" là cặp đại từ hô ứng tạo sự gắn kết nhịp nhàng giữa hai vế câu ghép.'],
    ['Trong câu ghép "Bà vừa châm ngọn đèn dầu trên bàn, lũ trẻ đã quây quần bên chiếu cói chờ nghe kể chuyện cổ tích.", nếu thay cặp "vừa ... đã ..." bằng cặp "chưa ... đã ..." thì sắc thái nghĩa thay đổi thế nào?', 'Nhấn mạnh lũ trẻ còn háo hức tập trung sớm hơn nữa — ngay từ trước lúc bà kịp châm xong ngọn đèn!', ['Làm hai vế câu chuyển sang quan hệ tương phản phê phán lũ trẻ', 'Làm câu văn biến thành câu đơn chỉ còn một chủ ngữ duy nhất', 'Hai câu hoàn toàn mất đi ý nghĩa thời gian của buổi tối'], '"Vừa... đã..." chỉ sự nối tiếp tức thì; còn "chưa... đã..." đẩy mức độ háo hức lên cao hơn nữa (sự việc 2 diễn ra trước khi sự việc 1 hoàn tất).'],
    ['Chọn vế câu phù hợp để điền vào chỗ trống tạo câu ghép có quan hệ TƯƠNG PHẢN: "Mặc dù quãng đường tuần tra quanh đảo nhiều vách đá trơn trượt, nhưng ..."', 'các chiến sĩ biên phòng vẫn hoàn thành trọn vẹn lộ trình đúng giờ quy định.', ['các chiến sĩ biên phòng phải hủy bỏ ngay buổi tuần tra hôm ấy.', 'trời trên đảo lại tiếp tục đổ thêm một cơn mưa rào rất lớn.', 'vách đá hoa cương ven biển đã hình thành từ hàng triệu năm trước.'], 'Quan hệ tương phản đòi hỏi vế sau "nhưng..." thể hiện ý chí vượt lên nghịch cảnh hoàn thành nhiệm vụ.'],
    ['Chọn vế câu phù hợp để điền vào chỗ trống tạo câu ghép có quan hệ ĐIỀU KIỆN – KẾT QUẢ: "Nếu hai mố cầu hai bên bờ được kè đá hộc vững chắc thì ..."', 'dòng nước lũ mùa mưa sẽ không thể làm xói lở chân cầu.', ['đội thợ xây đã làm việc vất vả suốt cả tuần lễ vừa qua.', 'chiếc cầu tre cũ năm ngoái có chiều rộng chỉ hơn một mét.', 'mặc dù nước suối chảy rất nhẹ nhàng vào những tháng mùa khô.'], 'Vế sau "thì..." nêu kết quả tất yếu đạt được khi điều kiện kè đá mố cầu ở vế 1 được đảm bảo.'],
    ['Chọn vế câu phù hợp tạo câu ghép có quan hệ TĂNG TIẾN: "Không những vịnh Hạ Long hấp dẫn du khách bởi hàng nghìn đảo đá kì vĩ mà ..."', 'nơi đây còn lưu giữ hệ sinh thái hang động và văn hóa làng chài vô cùng độc đáo.', ['vịnh Hạ Long nằm ở vùng biển Đông Bắc thuộc tỉnh Quảng Ninh.', 'du khách cần mua vé trước khi lên tàu tham quan quanh vịnh.', 'thời tiết mùa thu ở vịnh Hạ Long đôi khi có sương mờ buổi sớm.'], 'Vế sau "mà... còn..." bổ sung thêm giá trị đặc sắc thứ hai (hang động & văn hóa làng chài) bên cạnh vẻ đẹp đảo đá ở vế 1.'],
    ['Trong câu ghép "Trăng rằm tháng Tám tỏa sáng vằng vặc, gió thu thổi mát rượi, tiếng trống lân vang lên rộn rã khắp xóm làng.", ba vế câu miêu tả điều gì?', 'Ba nét cảnh sắc và âm thanh đồng thời hòa quyện tạo nên bức tranh đêm hội Trung thu sống động', ['Ba nguyên nhân liên tiếp dẫn tới việc trời sắp đổ mưa to', 'Ba giả thiết trái ngược nhau không thể cùng xảy ra một lúc', 'Một câu đơn duy nhất chỉ có ba trạng ngữ chỉ thời gian'], 'Ba cụm C–V độc lập ghép nối trực tiếp qua dấu phẩy khắc họa đa diện (ánh sáng, làn gió, âm thanh) của đêm Trung thu.'],
    ['Trong câu ghép "Bố tôi chăm chú cưa từng thanh gỗ làm lan can, còn anh trai tôi khéo léo bào nhẵn các tấm ván lát mặt cầu.", kết từ "còn" nối hai vế theo quan hệ gì?', 'Quan hệ đối ứng / bổ sung song hành (hai người đảm nhiệm hai phần việc phối hợp cùng nhau)', ['Quan hệ nguyên nhân – kết quả một chiều', 'Quan hệ giả thiết chưa xảy ra trong thực tế', 'Quan hệ phủ định bác bỏ công việc của nhau'], 'Kết từ "còn" đặt hai vế song song để đối chiếu – phối hợp hai hoạt động nhịp nhàng trong cùng công việc làm cầu.'],
    ['Câu ghép "Nhờ hệ thống phao cảnh báo tự động hoạt động chính xác nên các tàu cá đều kịp thời neo đậu an toàn trước khi áp thấp tràn vào." có thể đảo vế kết quả lên trước bằng cách nào mà giữ nguyên nghĩa?', 'Các tàu cá đều kịp thời neo đậu an toàn trước khi áp thấp tràn vào vì (nhờ) hệ thống phao cảnh báo tự động hoạt động chính xác.', ['Tuy các tàu cá neo đậu an toàn nhưng hệ thống phao cảnh báo hoạt động chính xác.', 'Nếu các tàu cá neo đậu an toàn thì áp thấp nhiệt đới mới bắt đầu tràn vào đảo.', 'Hệ thống phao cảnh báo hoạt động chính xác mặc dù các tàu cá đã neo đậu an toàn.'], 'Quan hệ nhân – quả có thể trình bày thuận (Nhờ A nên B) hoặc đảo kết quả lên trước (B vì/nhờ A) mà vẫn giữ nguyên logic sự việc.'],
    ['Trong câu ghép "Mưa càng tạnh hẳn, bầu trời phía Đông càng ửng hồng rực rỡ.", cặp từ nối hai vế là:', 'Cặp phó từ hô ứng "càng ... càng ..."', ['Cặp kết từ "Tuy ... nhưng ..."', 'Cặp đại từ "ai ... nấy ..."', 'Một kết từ đơn "và"'], 'Hai từ "càng" đặt trước vị ngữ hai vế diễn tả hai quá trình biến đổi tăng dần song song.'],
    ['Câu ghép nào dưới đây sử dụng cặp đại từ hô ứng "ai ... nấy ..."?', 'Ai đóng góp sáng kiến hay cho thư viện xanh, người nấy (hoặc nấy) đều được liên đội tuyên dương dưới cờ.', ['Ai là người đã đưa ra sáng kiến làm giá sách hình con thuyền cho thư viện xanh?', 'Các bạn tổ một đều rất hào hứng trang trí góc thư viện xanh của lớp năm.', 'Vì thư viện xanh có nhiều đầu sách mới nên giờ ra chơi hôm nay rất đông bạn đọc.'], 'Trong "Ai làm việc tốt, nấy đều phấn khởi" (hoặc "Ai... người ấy/nấy..."), cặp đại từ phiếm chỉ hô ứng gắn kết chặt hai vế câu ghép.'],
    ['Trong câu ghép "Lúa ngoài đồng đã chín rộ mà mưa giông lại kéo về liên miên.", kết từ "mà" ở giữa hai vế biểu thị quan hệ gì?', 'Quan hệ tương phản / trớ trêu (gần với "nhưng")', ['Quan hệ sở hữu (gần với "của")', 'Quan hệ phương tiện (gần với "bằng")', 'Quan hệ so sánh ngang bằng (gần với "như")'], 'Kết từ "mà" nối hai sự việc trái chiều gây lo lắng cho mùa gặt, mang sắc thái tương phản tương tự "nhưng".'],
    ['Trong câu ghép "Bạn chọn làm mô hình cầu vòm đá hay bạn muốn thử sức với mô hình cầu treo dây cáp?", kết từ "hay" nối hai vế theo quan hệ gì?', 'Quan hệ lựa chọn giữa hai phương án trong câu hỏi', ['Quan hệ nguyên nhân dẫn tới kết quả', 'Quan hệ tăng tiến thêm đặc điểm mới', 'Quan hệ nhượng bộ trước khó khăn'], 'Kết từ "hay" (hoặc) nối hai vế câu ghép nêu hai phương án để người nghe cân nhắc lựa chọn.'],
    ['Nhận định nào sau đây ĐÚNG khi viết câu ghép có cặp kết từ như "Vì... nên...", "Tuy... nhưng...", "Nếu... thì..."?', 'Giữa hai vế câu đã có từ nối ("nên, nhưng, thì") ở đầu vế 2, ta có thể đặt hoặc không đặt dấu phẩy ngăn cách hai vế, nhưng tuyệt đối KHÔNG ghép chéo nhầm cặp như "Vì... nhưng..." hay "Tuy... nên..."', ['Khi đã dùng "Tuy" ở vế 1 thì vế 2 bắt buộc phải dùng từ "nên" mới đúng', 'Giữa hai vế câu ghép bắt buộc phải đặt dấu chấm hỏi để ngắt hơi', 'Mỗi vế của câu ghép chỉ được phép có tối đa ba tiếng đơn'], 'Sự tương hợp ngữ nghĩa giữa hai từ trong cặp kết từ ("Vì–nên", "Tuy–nhưng", "Nếu–thì", "Không những–mà còn") là quy tắc ngữ pháp cốt lõi của câu ghép Lớp 5.']
  ]

  for (const [q, ans, wr, exp] of mediumBank) {
    if (col.count('medium') >= TARGET_NEW) break
    col.add('medium', q, ans, wr, exp)
  }

  // ============================================================================
  // HARD — Vận dụng Lớp 5: Các phép liên kết câu (lặp, thế, nối & phối hợp nhiều phép);
  // phát hiện & sửa lỗi câu ghép/dùng từ; cảm thụ điệp ngữ - nghĩa chuyển trong thơ văn Lớp 5;
  // lập luận nêu ý kiến, báo cáo/chương trình hoạt động & tục ngữ Lớp 5
  // ============================================================================
  const hardBank: readonly QA[] = [
    // 1. Các phép liên kết câu trong đoạn văn Lớp 5 (28 câu)
    [
      'Đọc hai câu văn: "Ngọn hải đăng Trường Sa Lớn sừng sững vươn cao giữa nền trời xanh thẳm. Ngọn hải đăng ấy là điểm tựa tin cậy cho bao con tàu vượt sóng đêm." Hai câu trên liên kết với nhau bằng phép liên kết nào?',
      'Phép lặp từ ngữ (lặp lại cụm từ "Ngọn hải đăng" kết hợp chỉ từ "ấy")',
      [
        'Chỉ dùng duy nhất phép nối bằng quan hệ từ "Tuy nhiên"',
        'Phép đảo vị ngữ lên trước chủ ngữ ở câu mở đầu',
        'Hai câu rời rạc hoàn toàn không có phép liên kết nào'
      ],
      'Câu thứ hai lặp lại từ ngữ chủ chốt "Ngọn hải đăng" của câu thứ nhất để duy trì chủ đề và gắn kết chặt hai câu (phép lặp).'
    ],
    [
      'Đọc hai câu văn: "Trần Quốc Toản tuổi còn nhỏ mà lòng yêu nước sôi sục. Người thiếu niên anh hùng ấy đã bóp nát quả cam lúc nào không biết." Câu thứ hai liên kết với câu thứ nhất bằng phép nào?',
      'Phép thế từ ngữ (dùng cụm từ đồng nghĩa chỉ cùng đối tượng "Người thiếu niên anh hùng ấy" thay cho "Trần Quốc Toản")',
      [
        'Phép lặp nguyên văn tên riêng "Trần Quốc Toản" ở câu sau',
        'Phép dùng từ nối "Mặt khác" ở đầu câu thứ hai',
        'Phép so sánh ngang bằng giữa hai câu đơn'
      ],
      'Thế bằng từ ngữ đồng nghĩa/cùng quy chiếu ("Người thiếu niên anh hùng ấy" thay cho "Trần Quốc Toản") vừa liên kết chặt vừa tôn vinh phẩm chất nhân vật, tránh lặp tên đơn điệu!'
    ],
    [
      'Đọc hai câu văn: "Rừng thảo quả vào mùa chín tỏa hương thơm nồng nàn khắp sườn núi Tây Bắc. Nhờ vậy, chỉ cần đi từ chân đèo đã cảm nhận ngay hơi thở ấm áp của rừng già." Cụm từ nào thực hiện phép nối giữa hai câu?',
      'Cụm từ nối "Nhờ vậy" ở đầu câu thứ hai',
      [
        'Danh từ riêng "Tây Bắc" ở cuối câu thứ nhất',
        'Cụm danh từ "chân đèo" ở giữa câu thứ hai',
        'Tính từ "nồng nàn" ở giữa câu thứ nhất'
      ],
      '"Nhờ vậy" là tổ hợp từ nối đặt đầu câu 2 để kết nối quan hệ nhân – quả với nội dung toàn bộ câu 1 (phép nối).'
    ],
    [
      'Đọc đoạn văn ngắn: "(1) Cây cầu gỗ thông bắc qua suối Mơ vừa được khánh thành sáng nay. (2) Tuy nhiên, để cây cầu luôn bền đẹp qua nhiều mùa mưa nắng, dân đảo đã thống nhất quy chế tải trọng xe qua lại." Từ câu (2) liên kết với câu (1) bằng những phép liên kết nào?',
      'Kết hợp cả PHÉP NỐI (dùng từ nối "Tuy nhiên") và PHÉP LẶP TỪ NGỮ (lặp lại từ "cây cầu")',
      [
        'Chỉ có duy nhất phép thế bằng đại từ xưng hô ngôi thứ nhất',
        'Chỉ có duy nhất phép lặp từ "sáng nay" ở cuối câu thứ hai',
        'Không có phép lặp và cũng không có từ ngữ nối nào cả'
      ],
      'Ở Lớp 5 mức vận dụng, một câu thường phối hợp đồng thời hai phép liên kết: "Tuy nhiên" (phép nối) + lặp lại "cây cầu" (phép lặp).'
    ],
    [
      'Đọc hai câu văn: "Hải Thượng Lãn Ông Lê Hữu Trác là danh y lỗi lạc của nền y học cổ truyền Việt Nam. Không chỉ giỏi y thuật, ông còn nêu tấm gương sáng ngời về y đức thương người nghèo khổ." Hai câu liên kết với nhau bằng những cách nào?',
      'Phép nối ("Không chỉ...") kết hợp phép thế bằng đại từ ("ông" thay thế cho "Hải Thượng Lãn Ông Lê Hữu Trác")',
      [
        'Phép lặp nguyên văn họ tên dài của danh y ở câu thứ hai',
        'Chỉ dùng dấu chấm hỏi để nối hai câu nghi vấn với nhau',
        'Dùng phép thế bằng từ trái nghĩa hoàn toàn với danh y'
      ],
      'Đại từ "ông" thực hiện phép thế cho danh từ riêng ở câu 1, đồng thời cấu trúc "Không chỉ... còn..." nối tăng tiến ý với câu 1.'
    ],
    [
      'Phân biệt PHÉP LẶP liên kết câu với LỖI LẶP TỪ vụng về trong đoạn văn ở điểm cốt lõi nào?',
      'Phép lặp dùng lại có chủ đích từ ngữ then chốt để giữ mạch chủ đề hoặc nhấn mạnh ý; còn lỗi lặp từ là lặp lại không cần thiết do vốn từ nghèo nàn làm câu văn nặng nề, lủng củng',
      [
        'Cứ lặp lại từ hai lần trong đoạn văn thì bất kể trường hợp nào cũng đều là lỗi sai',
        'Chỉ có danh từ riêng mới được dùng phép lặp, còn danh từ chung lặp lại đều là lỗi',
        'Phép lặp bắt buộc hai câu phải giống hệt nhau toàn bộ từ đầu đến cuối câu'
      ],
      'Biết phân biệt phép lặp có giá trị liên kết/tu từ với lỗi lặp từ rườm rà giúp học sinh biết khi nào nên giữ từ khóa, khi nào nên chuyển sang phép thế.'
    ],
    [
      'Đọc đoạn văn bị lỗi lặp từ: "Bến cảng quê em buổi sớm rất nhộn nhịp. Ở bến cảng, tàu thuyền cập vào bến cảng dỡ những sọt cá tươi lên bến cảng." Cách sửa nào vận dụng khéo léo phép thế và lược từ thừa giúp đoạn văn hay nhất?',
      '"Bến cảng quê em buổi sớm rất nhộn nhịp. Nơi đây, tàu thuyền tấp nập cập bờ dỡ từng sọt cá tươi lấp lánh lên cầu tàu."',
      [
        '"Bến cảng quê em rất nhộn nhịp. Bến cảng có nhiều bến cảng để tàu bến cảng dỡ cá."',
        '"Buổi sớm rất nhộn nhịp. Dỡ những sọt cá tươi lên." (xóa hết chủ ngữ làm mất nghĩa)',
        '"Bến cảng quê em buổi sớm rất vắng vẻ. Tuy nhiên chẳng có con tàu nào vào rừng cả."'
      ],
      'Dùng từ thay thế chỉ địa điểm "Nơi đây" cùng các từ gần gũi "cập bờ, cầu tàu" vừa giữ liên kết chặt chẽ với "Bến cảng quê em" vừa xóa sạch sự trùng lặp nặng nề.'
    ],
    [
      'Đọc hai câu: "Vịnh Hạ Long được UNESCO nhiều lần vinh danh là Di sản Thiên nhiên Thế giới. Kỳ quan vùng biển Đông Bắc này luôn khiến du khách năm châu trầm trồ kinh ngạc." Cụm từ nào ở câu 2 đã thực hiện phép thế cho "Vịnh Hạ Long"?',
      'Kỳ quan vùng biển Đông Bắc này',
      ['du khách năm châu', 'Di sản Thiên nhiên Thế giới', 'trầm trồ kinh ngạc'],
      'Cụm danh từ đồng quy chiếu "Kỳ quan vùng biển Đông Bắc này" ở câu 2 thay thế sang trọng, giàu thông tin cho "Vịnh Hạ Long" ở câu 1.'
    ],
    [
      'Chọn từ ngữ nối thích hợp nhất điền vào đầu câu (2) để tạo phép nối đúng logic: "(1) Sáng kiến cầu phao ghép từ thùng phuy nhựa tái chế của nhóm học sinh tuy còn giản dị về hình thức. (2) ..., mô hình ấy lại vô cùng hữu ích và dễ triển khai nhanh cho bà con vùng trũng mùa lũ."',
      'Thế nhưng (hoặc Tuy vậy / Ngược lại)',
      ['Vì vậy', 'Do đó', 'Hơn nữa'],
      'Câu (1) nêu hạn chế nhỏ ("tuy còn giản dị"), câu (2) khẳng định ưu điểm vượt trội ("vô cùng hữu ích") → phải dùng từ nối tương phản "Thế nhưng / Tuy vậy"!'
    ],
    [
      'Chọn từ ngữ nối thích hợp nhất điền vào đầu câu (2): "(1) Rừng ngập mặn ven đảo đã phát triển dày đặc suốt năm năm qua. (2) ..., bờ cát phía Nam không còn bị sóng lớn xâm thực và đàn cò trắng cũng kéo về làm tổ ngày một đông."',
      'Nhờ đó (hoặc Vì vậy / Bởi thế)',
      ['Tuy nhiên', 'Mặt khác', 'Trái lại'],
      'Câu (1) nêu nguyên nhân tích cực, câu (2) nêu hai kết quả tốt đẹp sinh ra từ đó → dùng từ nối nhân – quả "Nhờ đó / Vì vậy".'
    ],
    [
      'Chọn từ ngữ nối thích hợp nhất điền vào đầu câu (2) để bổ sung thêm luận điểm mới: "(1) Đọc sách mỗi ngày giúp học sinh tích lũy vốn từ ngữ phong phú, chuẩn xác. (2) ..., những trang sách nhân văn còn nuôi dưỡng lòng thấu cảm và ước mơ đẹp đẽ trong tâm hồn mỗi chúng ta."',
      'Không những thế (hoặc Hơn nữa / Bên cạnh đó)',
      ['Tuy nhiên', 'Thế mà', 'Ngược lại'],
      'Câu (2) bổ sung tăng tiến thêm một giá trị tinh thần cao đẹp của việc đọc sách bên cạnh lợi ích ngôn ngữ ở câu (1) → dùng "Không những thế / Hơn nữa / Bên cạnh đó".'
    ],
    [
      'Trong hai câu: "Đền Hùng nằm uy nghi trên núi Nghĩa Lĩnh thuộc tỉnh Phú Thọ. Đó là nơi hội tụ tâm thức hướng về cội nguồn của triệu triệu người con đất Việt.", đại từ "Đó" thực hiện phép liên kết gì?',
      'Phép thế (dùng đại từ chỉ định "Đó" thay thế cho "Đền Hùng trên núi Nghĩa Lĩnh thuộc tỉnh Phú Thọ")',
      [
        'Phép lặp nguyên văn cụm từ chỉ địa danh ở câu thứ nhất',
        'Phép dùng kết từ chỉ điều kiện – giả thiết giữa hai câu',
        'Phép so sánh không ngang bằng giữa hai ngọn núi'
      ],
      'Đại từ chỉ định "Đó" (hoặc "Đây, Ấy") đứng đầu câu sau quy chiếu toàn bộ địa danh ở câu trước là phép thế đại từ rất phổ biến.'
    ],
    [
      'Đọc đoạn văn 3 câu:\n"(1) Tháp Chàm Pô Na-ga đứng trầm mặc trên đồi Cù Lao nhìn ra dòng sông Cái hiền hòa. (2) Trải qua hơn một thiên niên kỉ nắng gió, những viên gạch nung đỏ của ngôi tháp cổ vẫn khít liền nhau không một vệt vữa thừa. (3) Chính kĩ thuật xây dựng bí ẩn ấy đã làm nên sức cuốn hút kì lạ của quần thể kiến trúc này."\nCâu (2) liên kết với câu (1), và câu (3) liên kết với câu (2) bằng những từ ngữ nào?',
      'Câu (2) thế "Tháp Chàm Pô Na-ga" bằng "ngôi tháp cổ"; câu (3) thế đặc điểm gạch khít không vữa bằng "kĩ thuật xây dựng bí ẩn ấy" và thế ngôi tháp bằng "quần thể kiến trúc này"',
      [
        'Cả ba câu chỉ dùng duy nhất phép nối bằng từ "Tuy nhiên" ở đầu mỗi câu',
        'Ba câu lặp lại nguyên văn cụm "Tháp Chàm Pô Na-ga" ở đầu cả ba câu',
        'Ba câu độc lập hoàn toàn không có bất kì từ ngữ quy chiếu nào'
      ],
      'Chuỗi phép thế đồng nghĩa – quy chiếu liên hoàn ("Tháp Chàm Pô Na-ga" → "ngôi tháp cổ" → "quần thể kiến trúc này", và chi tiết gạch khít → "kĩ thuật xây dựng bí ẩn ấy") tạo mạch văn cực kì tinh tế, chặt chẽ.'
    ],
    [
      'Những từ ngữ nào dưới đây thường chuyên dùng ở đầu câu để thực hiện PHÉP NỐI liên kết câu trong đoạn văn?',
      'Tuy nhiên, vì vậy, do đó, mặt khác, hơn nữa, tóm lại, đồng thời, trái lại, nhờ thế',
      [
        'Tôi, chúng tôi, nó, họ, bạn ấy, vị anh hùng ấy, nơi đây',
        'Xanh biếc, đỏ thắm, vàng óng, mênh mông, khúc khuỷu, rì rào',
        'Cây cầu, dòng sông, ngọn núi, bến cảng, hải đăng, con thuyền'
      ],
      'Các kết từ và tổ hợp từ chuyển tiếp ("tuy nhiên, vì vậy, mặt khác, hơn nữa, tóm lại...") là phương tiện chuẩn của phép nối giữa các câu.'
    ],
    [
      'Đọc hai câu: "Mẹ tảo tần thức khuya dậy sớm lo cho anh em tôi từng trang vở trắng. Sự hi sinh thầm lặng đó theo tôi đi suốt những năm tháng trưởng thành." Cụm từ "Sự hi sinh thầm lặng đó" thực hiện phép liên kết nào?',
      'Phép thế (dùng cụm danh từ khái quát hóa thay thế cho toàn bộ nội dung hành động tảo tần của mẹ ở câu thứ nhất)',
      [
        'Phép lặp từ ngữ vì câu thứ nhất cũng có sẵn chữ "hi sinh"',
        'Phép nối bằng quan hệ từ chỉ sự lựa chọn',
        'Lỗi dùng từ sai quy chiếu vì câu trước không nói về người mẹ'
      ],
      'Phép thế bậc cao ở Lớp 5 không chỉ thế cho 1 danh từ mà có thể dùng một cụm danh từ khái quát + chỉ từ "đó/ấy" thế cho cả sự việc ở câu trước!'
    ],
    [
      'Đọc hai câu: "Tre xanh gắn bó với người nông dân trên từng thửa ruộng. Tre xanh còn sát cánh cùng chiến sĩ nơi chiến hào giữ nước." Ngoài phép lặp "Tre xanh", từ nào ở câu thứ hai góp phần thực hiện thêm phép nối?',
      'Từ "còn" (bổ sung, nối tiếp ý song hành tăng tiến với câu trước)',
      [
        'Từ "chiến hào" (chỉ địa điểm chiến đấu)',
        'Từ "người nông dân" (nằm ở câu thứ nhất)',
        'Từ "giữ nước" (động từ ở cuối câu thứ hai)'
      ],
      'Phó từ liên kết "còn" (cũng, lại...) phối hợp cùng phép lặp chủ ngữ "Tre xanh" tạo mạch bổ sung ý rất tự nhiên.'
    ],
    [
      'Trong hai câu: "Buổi sáng, mặt vịnh êm đềm trong ánh bình minh hồng nhạt. Buổi chiều, mặt vịnh lại rực lên sắc vàng đồng dưới ráng hoàng hôn.", hai câu liên kết bằng những yếu tố nào?',
      'Phép lặp ("mặt vịnh"), phép nối/bổ sung ("lại") và mối tương ứng thời gian ("Buổi sáng" – "Buổi chiều")',
      [
        'Chỉ có duy nhất phép thế bằng đại từ nghi vấn "ai, gì"',
        'Dùng cặp kết từ chỉ nguyên nhân – kết quả giữa sáng và chiều',
        'Hai câu mắc lỗi mâu thuẫn thời gian cần xóa bỏ một câu'
      ],
      'Sự đối ứng trạng ngữ thời gian ("Buổi sáng" – "Buổi chiều") đi kèm phép lặp chủ đề "mặt vịnh" giúp đoạn tả cảnh chuyển mạch theo thời gian rất mượt.'
    ],
    [
      'Nếu câu thứ nhất viết: "Hai bạn Lan và Hương đều đạt giải cao trong kì thi Viết chữ đẹp." còn câu thứ hai viết: "Bạn ấy đã kiên trì luyện viết suốt hai năm qua." thì phép thế ở câu hai mắc nhược điểm gì?',
      'Mơ hồ nghĩa (không rõ "Bạn ấy" thay thế cho Lan hay thay thế cho Hương; nếu chỉ cả hai phải dùng "Cả hai bạn / Hai bạn ấy")',
      [
        'Dùng sai dấu chấm ở cuối câu kể thứ hai',
        'Viết sai chính tả tên kì thi Viết chữ đẹp',
        'Biến câu đơn thành câu hỏi tu từ không cần thiết'
      ],
      'Khi dùng đại từ thay thế trong phép thế, đối tượng được thay thế phải rõ ràng, không gây hiểu lầm giữa nhiều danh từ đứng trước!'
    ],
    [
      'Đọc hai câu: "Con kênh nhỏ dẫn nước ngọt vượt qua vùng đất phèn chua ra tận cánh đồng ven biển. Dòng mạch mát lành ấy đã hồi sinh hàng trăm héc-ta lúa hai vụ." Phép thế trong câu thứ hai có giá trị nghệ thuật gì ngoài chức năng liên kết?',
      'Cụm từ thế "Dòng mạch mát lành ấy" vừa tránh lặp từ "con kênh nhỏ" vừa mang hình ảnh ẩn dụ ca ngợi dòng kênh như mạch máu nuôi sống cánh đồng',
      [
        'Chỉ nhằm đếm chính xác chiều dài của con kênh tính bằng ki-lô-mét',
        'Làm câu văn trở nên khô khan như một bảng thống kê diện tích đất',
        'Phủ nhận vai trò dẫn nước ngọt của con kênh ở câu thứ nhất'
      ],
      'Phép thế bằng biểu thức giàu hình ảnh ("Dòng mạch mát lành ấy") vừa liên kết chặt ngữ pháp vừa nâng tầm biểu cảm văn học cho đoạn văn.'
    ],
    [
      'Chọn câu (2) sử dụng PHÉP THẾ ĐẠI TỪ chuẩn xác để nối tiếp câu (1): "(1) Những chiếc cối xay gió trắng muốt quay đều trên sườn đồi đảo Phú Quý."',
      'Chúng miệt mài biến nguồn gió biển dồi dào thành dòng điện sạch thắp sáng từng mái nhà trên đảo.',
      [
        'Những chiếc cối xay gió trắng muốt quay đều trên sườn đồi đảo Phú Quý rất cao.',
        'Ông ấy đã chèo chiếc thuyền thúng ra khơi câu mực từ lúc chiều muộn.',
        'Tuy nhiên, rừng thảo quả Tây Bắc mùa này đang bắt đầu chín đỏ dưới tán cây.'
      ],
      'Đại từ số nhiều "Chúng" ở đầu câu (2) quy chiếu chính xác "Những chiếc cối xay gió trắng muốt" và triển khai tiếp công năng của chúng.'
    ],
    [
      'Chọn câu (2) sử dụng PHÉP LẶP TỪ NGỮ có chủ ý hiệu quả nhất để nối tiếp câu (1): "(1) Hòa bình là ước vọng tha thiết của mọi trẻ em trên hành tinh xanh."',
      'Hòa bình cho các em mái trường yên tiếng trống và những giấc mơ trong trẻo không vương tiếng bom đạn.',
      [
        'Hòa bình là một từ ghép Hán Việt gồm hai tiếng có thanh huyền.',
        'Ở ngoài sân trường, các bạn học sinh đang nhảy dây rất vui vẻ.',
        'Chiếc cầu gỗ mới trên đảo vừa được sơn lại màu nâu sẫm.'
      ],
      'Lặp lại từ khóa "Hòa bình" ở đầu câu (2) vừa kết nối chặt chẽ vừa tạo âm hưởng điệp từ tha thiết, giàu sức thuyết phục.'
    ],
    [
      'Đọc đoạn văn:\n"(1) Thư viện lưu động trên xe buýt nhỏ đã vượt đèo dốc đến với điểm trường bản xa. (2) Vừa thấy chuyến xe tri thức dừng trước cổng, các em nhỏ đã ùa ra đón với ánh mắt rạng ngời. (3) Cuối buổi, bạn nào cũng ôm trước ngực một cuốn truyện tranh thơm mùi giấy mới."\nTừ ngữ nào ở câu (2) thực hiện phép thế cho câu (1), và từ ngữ nào ở câu (3) thực hiện phép nối thời gian?',
      'Câu (2): "chuyến xe tri thức" (phép thế cho "Thư viện lưu động trên xe buýt nhỏ"); Câu (3): "Cuối buổi" (liên kết trình tự thời gian)',
      [
        'Câu (2): "các em nhỏ" thế cho "đèo dốc"; Câu (3): "truyện tranh" là từ nối tương phản',
        'Đoạn văn chỉ dùng duy nhất phép lặp từ "xe buýt" ở cả ba câu',
        'Câu (3) dùng đại từ nghi vấn để bác bỏ nội dung của câu (1)'
      ],
      'Cách gọi giàu hình ảnh "chuyến xe tri thức" thế tuyệt đẹp cho "Thư viện lưu động trên xe buýt nhỏ", kết hợp mốc thời gian "Cuối buổi" khép đoạn trọn vẹn.'
    ],
    [
      'Trong hai câu: "Cây đước bám rễ chằng chịt giữ từng nắm phù sa nơi bãi bồi mũi Cà Mau. Cũng như đước, cây mắm kiên cường đi tiên phong lấn biển mở đất.", cụm từ "Cũng như đước" kết hợp những phép liên kết nào?',
      'Kết hợp phép nối so sánh tương đồng ("Cũng như...") với phép lặp từ ngữ ("đước")',
      [
        'Chỉ có phép thế bằng từ trái nghĩa đối lập giữa cây đước và cây mắm',
        'Chỉ có phép nối chỉ nguyên nhân – kết quả một chiều',
        'Không có phép liên kết nào vì hai câu nói về hai loài cây khác nhau'
      ],
      'Cấu trúc chuyển tiếp "Cũng như đước," vừa dùng quan hệ từ nối tương đồng ("Cũng như") vừa lặp lại danh từ "đước" để chuyển sang đối tượng thứ hai ("cây mắm") cực kì uyển chuyển.'
    ],
    [
      'Đọc đoạn kết một bài văn nghị luận nhỏ Lớp 5: "[...]. Tất cả các lí do trên cho thấy việc phân loại rác tại nguồn ở trường học là thói quen nhỏ nhưng mang lại lợi ích bền vững to lớn." Cụm từ "Tất cả các lí do trên" ở đầu câu kết thực hiện vai trò liên kết gì?',
      'Tổng kết, quy chiếu thâu tóm toàn bộ các luận điểm ở đoạn trước (phép thế khái quát kết hợp chuyển đoạn tổng kết)',
      [
        'Mở đầu một câu chuyện cổ tích thần kì không liên quan tới môi trường',
        'Đặt câu hỏi nghi vấn phủ nhận lợi ích của việc phân loại rác',
        'Lặp lại nguyên văn từng chữ của câu mở bài đầu tiên'
      ],
      'Tổ hợp "Tất cả các lí do trên" quy chiếu gọn toàn bộ chuỗi lí lẽ phía trước để rút ra kết luận thuyết phục.'
    ],
    [
      'Có thể thay từ nối "Tuy nhiên" trong hai câu: "Trời đã tối sẫm trên bến sông. Tuy nhiên, đội thợ vẫn thắp đèn pha lắp nốt tấm ván mặt cầu cuối cùng." bằng từ ngữ nối nào dưới đây mà giữ nguyên quan hệ nghĩa?',
      'Thế nhưng (hoặc Dẫu vậy / Song)',
      ['Vì thế', 'Bởi vậy', 'Chẳng hạn như'],
      '"Thế nhưng, Dẫu vậy, Tuy vậy, Song" đều cùng nhóm từ nối biểu thị quan hệ tương phản – vượt khó như "Tuy nhiên".'
    ],
    [
      'Có thể thay từ nối "Vì vậy" trong hai câu: "Mặt cầu gỗ vừa mới quét lớp dầu bảo quản chống mối mọt. Vì vậy, ban quản lí đã đặt biển hướng dẫn bà con tạm đi lối cầu phụ trong ngày hôm nay." bằng từ ngữ nào?',
      'Do đó (hoặc Bởi thế / Cho nên)',
      ['Trái lại', 'Tuy nhiên', 'Ngược lại'],
      '"Do đó, Bởi thế, Cho nên" cùng biểu thị quan hệ nguyên nhân – kết quả tương đương "Vì vậy".'
    ],
    [
      'Đọc hai câu: "Ông tôi trồng một khóm tre ngà vàng óng ngay cạnh cổng đá. Mỗi chiều gió nam thổi tới, khóm trúc vàng ấy lại xào xạc ngân khúc nhạc thanh bình." Vì sao dùng "khóm trúc vàng ấy" thay cho "khóm tre ngà vàng óng" vẫn đảm bảo liên kết mạch lạc?',
      'Vì trong vốn từ văn chương Việt Nam, "tre – trúc" gần gũi cùng họ và đi kèm chỉ từ quy chiếu "ấy" + đặc điểm "vàng" giúp người đọc nhận ra ngay cùng một đối tượng (phép thế gần nghĩa)',
      [
        'Vì người viết quên mất câu trước mình viết cây gì nên viết nhầm sang cây ăn quả',
        'Vì "khóm trúc vàng ấy" là phép nối bằng cặp kết từ giả thiết – kết quả',
        'Vì hai câu văn đang miêu tả hai khu vườn ở hai tỉnh hoàn toàn khác nhau'
      ],
      'Chỉ từ "ấy / đó / này" đi kèm từ ngữ gần nghĩa là dấu hiệu nhận diện phép thế đồng quy chiếu rất hiệu quả trong văn miêu tả.'
    ],
    [
      'Khi viết một đoạn văn khoảng 4–5 câu mà câu nào cũng chỉ dùng duy nhất một kiểu từ nối "Và... Và... Và..." ở đầu câu thì đoạn văn gặp hạn chế gì?',
      'Đơn điệu, thiếu tự nhiên; nên phối hợp linh hoạt phép lặp, phép thế (đại từ/từ đồng nghĩa) và các từ nối đa dạng phù hợp đúng quan hệ ý nghĩa',
      [
        'Đoạn văn đạt điểm tuyệt đối vì dùng càng nhiều chữ "Và" đầu câu càng hay',
        'Đoạn văn tự động chuyển thành thể thơ bốn chữ có vần lưng',
        'Các câu đơn trong đoạn tự động biến mất hết chủ ngữ'
      ],
      'Văn viết mạch lạc, sinh động là sự phối hợp hài hòa nhiều phép liên kết thay vì lạm dụng lặp đi lặp lại một từ nối cơ học.'
    ],

    // 2. Phát hiện & sửa lỗi câu ghép, kết từ, cấu trúc câu Lớp 5 (24 câu)
    [
      'Câu ghép "Tuy chiếc cầu mới bắc qua kênh không quá lớn nên nó đã giúp hai thôn đi lại thuận tiện hơn rất nhiều." mắc lỗi ngữ pháp nào?',
      'Dùng sai cặp kết từ không tương hợp ("Tuy ... nên ..."); phải sửa thành "Tuy ... nhưng ..." (hoặc đổi theo ý nhân quả phù hợp)',
      [
        'Thiếu dấu chấm hỏi ở cuối một câu kể thông thường',
        'Viết sai chính tả từ "thuận tiện" và từ "chiếc cầu"',
        'Câu hoàn toàn đúng ngữ pháp không cần chỉnh sửa gì'
      ],
      '"Tuy" chỉ tương phản còn "nên" chỉ kết quả — ghép chéo "Tuy... nên..." là lỗi sai cặp kết từ. Sửa đúng: "Tuy chiếc cầu mới... không quá lớn nhưng nó đã giúp...".'
    ],
    [
      'Câu "Vì các bạn tổ hai phân công nhiệm vụ rất hợp lí nhưng mô hình thuyền buồm của tổ hoàn thành sớm nhất lớp." mắc lỗi gì và sửa thế nào?',
      'Dùng sai kết từ "nhưng" trong quan hệ nhân – quả; cần thay "nhưng" bằng "nên" ("Vì... nên...")',
      [
        'Thừa chủ ngữ "mô hình thuyền buồm" ở vế câu thứ hai',
        'Phải đổi chữ "Vì" thành chữ "Để" và giữ nguyên chữ "nhưng"',
        'Phải xóa bỏ hoàn toàn vế câu thứ nhất mới thành câu ghép'
      ],
      'Phân công hợp lí là nguyên nhân dẫn tới kết quả hoàn thành sớm nhất → bắt buộc dùng cặp nhân – quả "Vì (Nhờ) ... nên ...".'
    ],
    [
      'Câu "Mặc dù thời tiết ngoài đảo chiều nay nắng ấm dịu dàng, nhưng chuyến tàu du lịch cập cảng rất đúng giờ." dùng cặp "Mặc dù ... nhưng ..." có hợp logic nghĩa không?',
      'Không hợp logic, vì "nắng ấm dịu dàng" và "tàu cập cảng đúng giờ" là hai sự việc thuận chiều (nhân – quả), không hề đối lập tương phản để dùng "Mặc dù... nhưng..."',
      [
        'Rất hợp logic vì nắng ấm luôn cản trở tàu thuyền cập cảng',
        'Chỉ sai ở chỗ viết thừa dấu phẩy đứng trước chữ "nhưng"',
        'Chỉ cần đổi chữ "nhưng" thành chữ "kẻo" là hợp lí'
      ],
      'Cặp "Mặc dù... nhưng..." chỉ dùng khi hai vế ngược chiều nhau. Với hai vế thuận chiều này phải sửa thành: "Nhờ thời tiết... nắng ấm dịu dàng nên chuyến tàu... cập cảng rất đúng giờ."'
    ],
    [
      'Dòng chữ "Nếu như tất cả chúng ta cùng chung tay tắt các thiết bị điện không cần thiết trong Giờ Trái Đất." mắc lỗi cấu tạo câu gì?',
      'Câu ghép bị cụt vế (mới chỉ có vế nêu giả thiết mở đầu bằng "Nếu như...", thiếu hẳn vế chính nêu kết quả "thì...")',
      [
        'Viết hoa sai tên chiến dịch "Giờ Trái Đất"',
        'Dùng thừa ba động từ chỉ hoạt động tiết kiệm điện',
        'Đã là một câu ghép hai vế hoàn chỉnh và chuẩn mực'
      ],
      'Đã mở đầu bằng "Nếu / Nếu như..." + cụm C–V thì bắt buộc phải có vế thứ hai nêu hệ quả ("..., thì nguồn năng lượng sạch sẽ được tiết kiệm đáng kể.").'
    ],
    [
      'Dòng chữ "Bởi vì những cánh rừng ngập mặn kiên cường chắn sóng suốt dọc dải bờ biển miền Tây Nam Bộ." mắc lỗi gì?',
      'Câu chưa hoàn chỉnh (mới có vế chỉ nguyên nhân mở đầu bằng "Bởi vì...", thiếu vế chính nêu kết quả)',
      [
        'Sai chính tả địa danh "Tây Nam Bộ"',
        'Dùng sai tính từ nhân hóa "kiên cường"',
        'Đã là câu đơn đầy đủ cả trạng ngữ, chủ ngữ và vị ngữ'
      ],
      'Cách sửa: hoặc thêm vế kết quả ("..., nên đê biển luôn được bảo vệ vững chắc."), hoặc bỏ "Bởi vì" để cụm C–V tự thành một câu đơn trọn vẹn.'
    ],
    [
      'Trong câu "Không những bạn Hà học giỏi môn Tiếng Việt mà môn Toán bạn ấy cũng giải bài rất thông minh.", vì sao câu ghép này hoàn toàn ĐÚNG và tự nhiên?',
      'Vì cặp "Không những ... mà ... (cũng) ..." nối đúng hai vế có cấu trúc C–V hoàn chỉnh theo quan hệ tăng tiến khen ngợi hai năng lực của Hà',
      [
        'Câu bị lỗi thiếu kết từ "nhưng" ở giữa hai môn học',
        'Câu bị lỗi lặp đại từ "bạn ấy" làm sai nghĩa câu',
        'Câu bị lỗi thiếu vị ngữ ở vế câu thứ nhất'
      ],
      'Biến thể "Không những ... mà ... cũng ..." là cấu trúc câu ghép tăng tiến rất chuẩn mực và mềm mại trong tiếng Việt.'
    ],
    [
      'Phát hiện lỗi dùng kết từ trong câu: "Chiếc bàn học này đóng bằng gỗ thông và rất nhẹ." — Cách diễn đạt nào chuẩn xác hơn về mặt quan hệ logic?',
      'Thay "và" bằng "nên" ("Chiếc bàn học này đóng bằng gỗ thông nên rất nhẹ.") hoặc viết "đóng bằng gỗ thông, vừa bền vừa nhẹ"',
      [
        'Thay "bằng" bằng "của" ("đóng của gỗ thông và rất nhẹ")',
        'Thay "và" bằng "hay" ("đóng bằng gỗ thông hay rất nhẹ")',
        'Xóa chữ "gỗ thông" để câu chỉ còn "Chiếc bàn học này bằng và nhẹ"'
      ],
      '"Đóng bằng gỗ thông" (chất liệu) và "rất nhẹ" (đặc điểm hệ quả) không cùng bình đẳng từ loại để nối ngang bằng "và"; dùng "nên" chỉ rõ quan hệ nhân – quả tự nhiên hơn hẳn.'
    ],
    [
      'Trong câu "Qua chuyến tham quan Bảo tàng Hải dương học Nha Trang, giúp chúng em hiểu sâu sắc sự kì diệu của thế giới đại dương.", lỗi ngữ pháp là gì và sửa thế nào gọn nhất?',
      'Lỗi thiếu chủ ngữ; sửa gọn nhất bằng cách bỏ từ "Qua" (hoặc bỏ từ "giúp" và thêm chủ ngữ "chúng em" ra sau dấu phẩy: "Qua chuyến tham quan..., chúng em hiểu sâu sắc...")',
      [
        'Lỗi sai chính tả địa danh Nha Trang; sửa thành nha trang',
        'Lỗi thừa vị ngữ; xóa bỏ toàn bộ cụm "hiểu sâu sắc sự kì diệu"',
        'Lỗi dùng sai dấu chấm cuối câu; phải đổi thành dấu chấm hỏi'
      ],
      'Bỏ "giúp" để "chúng em" đứng ngay sau dấu phẩy làm chủ ngữ cho động từ "hiểu sâu sắc..." (hoặc bỏ "Qua" để "Chuyến tham quan..." làm chủ ngữ cho "giúp...") đều khắc phục triệt để lỗi câu thiếu chủ ngữ.'
    ],
    [
      'Chọn câu ghép sử dụng ĐÚNG cặp từ hô ứng trong bốn câu sau:',
      'Mưa xuân vừa rắc nhẹ trên triền đồi, những mầm chè non đã bừng tỉnh mở lá biếc.',
      [
        'Mưa xuân vừa rắc nhẹ trên triền đồi, những mầm chè non càng bừng tỉnh bấy nhiêu.',
        'Mưa xuân bao nhiêu trên triền đồi, những mầm chè non đã bừng tỉnh tới đấy.',
        'Mưa xuân đâu rắc nhẹ trên triền đồi, những mầm chè non mới bừng tỉnh nấy.'
      ],
      'Các cặp từ hô ứng phải đi đúng đôi: "vừa ... đã ...", "càng ... càng ...", "bao nhiêu ... bấy nhiêu ...", "đâu ... đấy ...", "ai ... nấy ...".'
    ],
    [
      'Trong câu "Nhà trường trao giấy khen cho những bạn học sinh có thành tích xuất sắc và vượt khó học tốt.", kết từ "cho" và kết từ "và" thực hiện chức năng gì?',
      '"Cho" nối động từ "trao giấy khen" với đối tượng nhận; "và" nối hai cụm định ngữ song hành ("có thành tích xuất sắc" + "vượt khó học tốt")',
      [
        'Cả "cho" và "và" đều dùng để nối hai câu ghép tương phản nhau',
        '"Cho" là đại từ xưng hô, còn "và" là động từ chỉ hoạt động trao giải',
        'Câu mắc lỗi dùng thừa cả hai kết từ cần xóa bỏ hết'
      ],
      'Mỗi kết từ đảm nhiệm đúng một tầng quan hệ ngữ pháp giúp câu đơn mở rộng vẫn rành mạch, chặt chẽ.'
    ],
    [
      'Câu nào dưới đây mắc lỗi dùng từ ĐỒNG ÂM hoặc GẦN ÂM sai nghĩa trong văn cảnh?',
      'Sau buổi lao động dọn sạch bãi biển, cả chi đội tập trung dưới tán dừa để "bàng bạc" kế hoạch tuần tới.',
      [
        'Ánh trăng thu trải một màu trắng bàng bạc mênh mang trên mặt đầm sen.',
        'Sau buổi lao động, cả chi đội quây quần bàn bạc kế hoạch tuần tới.',
        'Những tấm huy chương bạc lấp lánh trên ngực áo các vận động viên trẻ.'
      ],
      '"Bàn bạc" (thảo luận, trao đổi công việc) mới đúng; còn "bàng bạc" là từ láy tả sắc trắng xám nhạt pha ánh sáng trải rộng (như sương khói, ánh trăng)!'
    ],
    [
      'Phát hiện từ dùng SAI nghĩa trong câu: "Nhờ tinh thần ngoan cố bám trụ giữa sóng to gió lớn, đoàn tàu cứu hộ đã đưa toàn bộ ngư dân vào bờ an toàn."',
      'Từ "ngoan cố" dùng sai sắc thái (mang nghĩa xấu: bướng bỉnh chống đối); phải sửa thành "kiên cường" (hoặc "ngoan cường / bền bỉ")',
      [
        'Từ "cứu hộ" dùng sai; phải sửa thành "du ngoạn"',
        'Từ "an toàn" dùng sai; phải sửa thành "nguy kịch"',
        'Từ "ngư dân" dùng sai; phải sửa thành "tiều phu"'
      ],
      'Nhầm lẫn giữa "ngoan cường" (kiên cường dũng cảm – nghĩa khen) với "ngoan cố" (cố chấp sai trái – nghĩa chê) là lỗi sắc thái từ vựng cần đặc biệt tránh.'
    ],
    [
      'Trong hai câu:\n(1) "Bác bảo vệ già đã gắn bó với ngôi trường suốt hai mươi năm."\n(2) "Nó luôn mở cổng đón chúng em với nụ cười hiền hậu."\nCâu (2) mắc lỗi nghiêm trọng gì khi dùng phép thế?',
      'Dùng sai đại từ thay thế "Nó" đối với người lớn tuổi đáng kính (vi phạm chuẩn mực lễ phép và sắc thái biểu cảm); phải thay bằng "Bác / Bác ấy / Ông"',
      [
        'Dùng sai dấu chấm ở cuối câu kể thứ hai',
        'Viết sai chính tả cụm từ "nụ cười hiền hậu"',
        'Thiếu cặp kết từ "Nếu... thì..." ở giữa câu thứ hai'
      ],
      'Trong tiếng Việt, đại từ "nó" không bao giờ dùng để quy chiếu người lớn tuổi, bậc đáng kính; phép thế phải đảm bảo cả chuẩn ngữ pháp lẫn văn hóa lễ nghĩa!'
    ],
    [
      'Câu ghép "Chiều buông xuống trên vịnh Lan Hạ; những chiếc thuyền buồm thu cánh nghỉ ngơi, còn ngọn hải đăng bắt đầu thắp lên ánh mắt vàng ấm áp." sử dụng phối hợp những cách nối vế câu nào?',
      'Vế 1 nối trực tiếp với cụm sau bằng dấu chấm phẩy (;); Vế 2 và Vế 3 nối với nhau bằng dấu phẩy kèm kết từ "còn"',
      [
        'Chỉ sử dụng duy nhất cặp kết từ "Vì ... nên ..." cho cả ba vế',
        'Chỉ là một câu đơn có ba trạng ngữ chỉ thời gian buổi chiều',
        'Dùng dấu chấm hỏi để tách rời ba câu đặc biệt không có chủ ngữ'
      ],
      'Câu ghép 3 vế phân tầng rất tinh tế: dấu chấm phẩy tách khung cảnh thời gian chung (vế 1) với hai hình ảnh đối ứng song hành nối qua kết từ "còn" (vế 2 & vế 3).'
    ],
    [
      'Chọn cách ghép hai câu đơn: "Nguồn năng lượng mặt trời trên đảo rất dồi dào." và "Người dân đã lắp đặt hệ thống pin quang điện cho toàn bộ trường học." thành một câu ghép đúng quan hệ nghĩa nhất:',
      'Vì nguồn năng lượng mặt trời trên đảo rất dồi dào nên người dân đã lắp đặt hệ thống pin quang điện cho toàn bộ trường học.',
      [
        'Tuy nguồn năng lượng mặt trời trên đảo rất dồi dào nhưng người dân đã lắp đặt hệ thống pin quang điện cho trường học.',
        'Giá mà nguồn năng lượng mặt trời trên đảo rất dồi dào thì người dân không lắp đặt hệ thống pin quang điện.',
        'Nguồn năng lượng mặt trời trên đảo rất dồi dào kẻo người dân lắp đặt hệ thống pin quang điện cho trường học.'
      ],
      'Hai câu đơn có mối liên hệ điều kiện thuận lợi / nguyên nhân → hành động ứng dụng hợp lí, nên ghép bằng "Vì (Nhờ)... nên..." là chuẩn nhất.'
    ],
    [
      'Trong câu "Cây cầu gỗ mới vừa khánh thành đã nối liền hai bờ suối, xóa tan nỗi lo đi đò mùa nước lũ của học sinh trên đảo.", dấu phẩy ở giữa câu ngăn cách hai bộ phận gì?',
      'Ngăn cách hai cụm vị ngữ cùng thuộc về một chủ ngữ "Cây cầu gỗ mới vừa khánh thành" (câu đơn có nhiều vị ngữ)',
      [
        'Ngăn cách hai vế của một câu ghép tương phản',
        'Ngăn cách trạng ngữ chỉ thời gian đứng đầu câu với chủ ngữ',
        'Ngăn cách hai danh từ riêng chỉ tên hai hòn đảo khác nhau'
      ],
      'Cả hai động từ "đã nối liền..." và "xóa tan..." đều do một chủ ngữ duy nhất "Cây cầu gỗ mới vừa khánh thành" thực hiện.'
    ],
    [
      'Phát hiện từ dùng sai trong câu: "Lễ kỉ niệm ngày thành lập trường diễn ra trong bầu không khí vô cùng trang trọng và lẻ tẻ."',
      'Từ "lẻ tẻ" (thưa thớt, rời rạc) mâu thuẫn hoàn toàn với không khí lễ kỉ niệm "vô cùng trang trọng"; cần thay bằng "ấm cúng / sôi nổi / náo nức"',
      [
        'Từ "kỉ niệm" viết sai; phải đổi thành "suy niệm"',
        'Từ "diễn ra" viết sai; phải đổi thành "bỏ qua"',
        'Từ "nhà trường" bị thiếu nên câu mất hoàn toàn vị ngữ'
      ],
      'Hai tính từ nối bằng "và" cùng miêu tả bầu không khí buổi lễ phải thống nhất, hài hòa về sắc thái; "lẻ tẻ" phá vỡ sự trang trọng của câu.'
    ],
    [
      'Trong câu "Bằng trí thông minh và đôi bàn tay khéo léo, người thợ trẻ đã phục chế thành công chiếc đồng hồ cổ của bến cảng.", nếu thay kết từ "Bằng" ở đầu câu bằng kết từ "Của" thì điều gì xảy ra?',
      'Câu văn trở nên sai ngữ pháp và vô nghĩa vì "Của" chỉ sở hữu chứ không thể mở đầu trạng ngữ chỉ phương tiện thực hiện hành động',
      [
        'Câu văn giữ nguyên ý nghĩa phương tiện và còn trang trọng hơn trước',
        'Câu văn chuyển thành câu ghép có hai cụm Chủ – Vị độc lập',
        'Từ "người thợ trẻ" tự động biến thành vị ngữ chính của câu'
      ],
      'Mỗi kết từ biểu thị một quan hệ ngữ nghĩa xác định: mở đầu trạng ngữ phương tiện phải dùng "Bằng / Với", không thể thay bằng "Của".'
    ],
    [
      'Chọn câu viết ĐÚNG chính tả và đúng nghĩa của cặp từ dễ nhầm "bàng hoàng / bàng quan":',
      'Trước khó khăn của bạn bè cùng lớp, chúng ta cần sẻ chia giúp đỡ chứ không nên giữ thái độ "bàng quan" đứng ngoài cuộc.',
      [
        'Trước cảnh đẹp hùng vĩ của vịnh Hạ Long, du khách giữ thái độ "bàng quan" say đắm ngắm nhìn.',
        'Nghe tin đội nhà giành chức vô địch, cả sân vận động vô cùng "bàng quan" reo hò.',
        'Chúng ta cần tích cực "bàng hoàng" tham gia trồng cây xanh quanh sân trường.'
      ],
      '"Bàng quan" là đứng ngoài nhìn một cách thờ ơ, dửng dưng không quan tâm; còn "bàng hoàng" là sững sờ, choáng váng bất ngờ!'
    ],
    [
      'Chọn câu dùng đúng cặp từ Hán Việt dễ nhầm "yếu điểm" và "điểm yếu":',
      'Chưa giữ bình tĩnh khi thuyết trình trước đám đông là "điểm yếu" mà Minh đang kiên trì khắc phục; còn giữ vững trụ giữa dòng chính là "yếu điểm" (điểm trọng yếu nhất) của phương án bắc cầu.',
      [
        '"Yếu điểm" có nghĩa là khuyết điểm kém cỏi nhất cần phải phê bình nghiêm khắc.',
        'Hai từ "yếu điểm" và "điểm yếu" hoàn toàn giống hệt nghĩa nhau trong mọi trường hợp.',
        '"Điểm yếu" có nghĩa là vị trí quan trọng bậc nhất quyết định thắng lợi của công trình.'
      ],
      'Phân biệt chuẩn tiếng Việt nâng cao Lớp 5: "điểm yếu" = mặt còn hạn chế, thiếu sót; còn "yếu điểm" (yếu = trọng yếu, thiết yếu) = điểm quan trọng nhất!'
    ],
    [
      'Trong câu ghép "Mặt biển tuy đang gợn sóng lăn tăn, nhưng dưới tầng nước sâu ba mét, rạn san hô vẫn hiện ra tĩnh lặng và rực rỡ sắc màu.", trạng ngữ "dưới tầng nước sâu ba mét" thuộc về vế câu nào?',
      'Thuộc về vế câu thứ hai (bổ sung không gian cho cụm C–V "rạn san hô / vẫn hiện ra tĩnh lặng và rực rỡ sắc màu")',
      [
        'Thuộc về vế câu thứ nhất để tả mặt biển trên không trung',
        'Làm chủ ngữ chính cho cả vế thứ nhất và vế thứ hai',
        'Là một vế câu ghép độc lập thứ ba có đủ Chủ – Vị'
      ],
      'Đặt ngay sau kết từ "nhưng" và trước chủ ngữ vế 2 "rạn san hô", cụm "dưới tầng nước sâu ba mét" là trạng ngữ chỉ nơi chốn riêng của vế 2.'
    ],
    [
      'Câu nào dưới đây dùng từ "chín" với tư cách là SỐ TỪ (đồng âm với tính từ "chín" trong lúa chín)?',
      'Đội thiết kế trẻ đã hoàn thiện chín bản vẽ chi tiết cho hệ thống cầu nối các đảo nhỏ.',
      [
        'Mùa thu, những trái hồng ngâm trong vườn bà đã chín đỏ mọng trên cành cao.',
        'Cơm trong nồi gang đã chín dẻo thơm lừng mùi gạo tám mới.',
        'Anh ấy suy nghĩ rất chín chắn trước khi đưa ra lời khuyên cho cả nhóm.'
      ],
      '"Chín bản vẽ" chỉ số lượng 9 (số từ), đồng âm với tính từ "chín" (quả chín, cơm chín, suy nghĩ chín chắn).'
    ],
    [
      'Sửa câu lủng củng: "Cây cầu này mà nếu chúng ta bảo dưỡng định kì hằng năm thì nên cây cầu sẽ rất bền." thành câu ghép chuẩn mực nhất:',
      'Nếu chúng ta bảo dưỡng định kì hằng năm thì cây cầu này sẽ rất bền.',
      [
        'Cây cầu này mà nếu tuy bảo dưỡng định kì nhưng thì nên rất bền.',
        'Vì nếu chúng ta bảo dưỡng định kì hằng năm nhưng cây cầu này sẽ rất bền.',
        'Mặc dù bảo dưỡng định kì hằng năm nên thì cây cầu này rất bền.'
      ],
      'Loại bỏ các từ nối thừa chồng chéo ("mà", "nên") và từ lặp "cây cầu", giữ đúng cặp kết từ chuẩn "Nếu ... thì ...".'
    ],
    [
      'Trong hai câu: "Con suối mùa khô hiền hòa chảy qua kẽ đá. Con suối mùa mưa lại hóa thành dòng thác bạc cuồn cuộn sức mạnh.", sự kết hợp phép lặp ("Con suối") với cấu trúc đối xứng ("mùa khô hiền hòa..." ↔ "mùa mưa lại hóa thành...") tạo hiệu quả gì?',
      'Vừa liên kết chặt hai câu cùng chủ đề, vừa làm nổi bật sự biến đổi đối lập đầy ấn tượng của con suối theo hai mùa',
      [
        'Gây lỗi lặp từ nặng nề khiến người đọc không hiểu đang tả con suối nào',
        'Chứng minh hai câu văn đang viết về hai con suối ở hai châu lục khác nhau',
        'Biến đoạn văn miêu tả thiên nhiên thành bản nội quy sử dụng nước sạch'
      ],
      'Phép lặp đi đôi với phép đối tạo nhịp điệu cân xứng và khắc họa sắc nét hai diện mạo tương phản của thiên nhiên.'
    ],

    // 3. Cảm thụ điệp từ/điệp ngữ, nghĩa chuyển & thơ văn đặc sắc Lớp 5 (26 câu)
    [
      'Đọc khổ thơ trong bài "Hạt gạo làng ta" (Trần Đăng Khoa):\n"Hạt gạo làng ta / Có bão tháng Bảy / Có mưa tháng Ba / Giọt mồ hôi sa / Những trưa tháng Sáu / Nước như ai nấu / Chết cả cá cờ / Cua ngoi lên bờ / Mẹ em xuống cấy..."\nĐiệp từ "Có" cùng hình ảnh đối lập "Cua ngoi lên bờ / Mẹ em xuống cấy" làm nổi bật điều gì?',
      'Nỗi vất vả gian truân tột cùng của người mẹ nông dân vượt qua thiên tai khắc nghiệt, nắng lửa để làm ra hạt gạo quý giá',
      [
        'Giới thiệu thời tiết tháng Sáu ở đồng bằng rất mát mẻ thuận lợi cho việc bắt cua cá',
        'Hướng dẫn kĩ thuật đun nước nóng ngoài ruộng để diệt cỏ dại trước khi cấy lúa',
        'Kể về trò chơi bắt cá cờ và cua đồng của trẻ em trong kì nghỉ hè'
      ],
      'Phép phóng đại/so sánh "Nước như ai nấu" và thế đối lập "Cua ngoi lên bờ >< Mẹ em xuống cấy" khắc sâu giọt mồ hôi tần tảo kết tinh trong từng hạt gạo.'
    ],
    [
      'Đọc đoạn thơ bài "Đất nước" (Nguyễn Đình Thi):\n"Trời xanh đây là của chúng ta / Núi rừng đây là của chúng ta / Những cánh đồng thơm mát / Những ngả đường bát ngát / Những dòng sông đỏ nặng phù sa."\nĐiệp ngữ "đây là của chúng ta" và điệp từ "Những" tạo nên âm hưởng, cảm xúc gì?',
      'Giọng thơ sảng khoái, dõng dạc tràn ngập niềm tự hào và ý thức làm chủ non sông đất nước độc lập, giàu đẹp',
      [
        'Giọng thơ buồn thương nuối tiếc cảnh vật quê hương đã lùi xa vào quá khứ',
        'Bản liệt kê địa giới hành chính để đo diện tích rừng và chiều dài sông ngòi',
        'Nỗi băn khoăn lo lắng vì các ngả đường quá rộng khó tìm lối đi'
      ],
      'Nhịp điệp dồn dập "đây là của chúng ta", "Những..." vang lên như khúc tráng ca kiêu hãnh khẳng định chủ quyền Tổ quốc tự do.'
    ],
    [
      'Đọc đoạn văn trong bài "Mùa thảo quả" (Ma Văn Kháng): "Gió tây lướt thướt bay qua rừng, quyến hương thảo quả đi, rải theo triền núi, đưa hương thảo quả ngọt lựng, thơm nồng vào những thôn xóm Chin San. Gió thơm. Cây cỏ thơm. Đất trời thơm." Điệp từ "thơm" trong ba câu ngắn liên tiếp cuối đoạn có tác dụng gì?',
      'Nhấn mạnh sự lan tỏa ngất ngây, thấm đẫm của hương thảo quả chín tràn ngập khắp mọi tầng không gian núi rừng',
      [
        'Cho thấy người viết bị thiếu vốn từ nên không tìm được tính từ nào khác ngoài chữ "thơm"',
        'Giải thích gió tây làm bay mất hết mùi hương khiến rừng thảo quả không còn mùi gì',
        'So sánh mùi thơm của thảo quả với mùi khói bếp của các thôn xóm vùng xuôi'
      ],
      'Ba câu ngắn "Gió thơm. Cây cỏ thơm. Đất trời thơm." với điệp từ "thơm" mở rộng dần biên độ không gian tạo ấn tượng khứu giác đặc biệt đậm đặc, say đắm.'
    ],
    [
      'Đọc khổ thơ bài "Trước cổng trời" (Nguyễn Đình Ảnh):\n"Giữa hai bên vách đá / Mở ra một khoảng trời / Có gió thoảng mây trôi / Cổng trời trên mặt đất?"\nVì sao tác giả gọi khoảng không gian trên đèo cao ấy là "Cổng trời trên mặt đất"?',
      'Vì đứng từ dưới nhìn lên khe đèo cao vút giữa hai vách đá dựng đứng, mây gió lồng lộng trông kì ảo như cánh cổng dẫn thẳng lên bầu trời',
      [
        'Vì ở trên đỉnh đèo người ta xây một cánh cổng sắt lớn sơn màu xanh da trời',
        'Vì nơi đó nằm thấp dưới thung lũng sâu không nhìn thấy bầu trời đâu cả',
        'Vì chỉ có máy bay mới bay qua được khe đá nhỏ hẹp ấy'
      ],
      'Hình ảnh "Cổng trời" vừa gợi độ cao hùng vĩ hiếm thấy của địa hình vùng núi phía Bắc vừa mang vẻ đẹp thơ mộng, kì thú.'
    ],
    [
      'Trong câu thơ "Đoàn thuyền đánh cá lại ra khơi / Câu hát căng buồm cùng gió khơi." (Huy Cận), hình ảnh "Câu hát căng buồm" sử dụng cách diễn đạt nghĩa chuyển độc đáo như thế nào?',
      'Biến niềm vui, khí thế lao động hào hứng trong tiếng hát của người ngư dân thành sức mạnh hữu hình cùng gió biển đẩy căng cánh buồm vươn khơi',
      [
        'Giải thích làn hơi thở khi hát của ngư dân mạnh hơn cả sức gió ngoài đại dương',
        'Cho biết hôm ấy biển hoàn toàn lặng gió nên ngư dân phải hát để thuyền trôi',
        'Miêu tả những dòng lời bài hát được viết bằng sơn trắng lên mặt vải buồm'
      ],
      'Kết hợp "câu hát" (tinh thần) với "gió khơi" (thiên nhiên) cùng làm "căng buồm" là sáng tạo nghệ thuật tuyệt đẹp tôn vinh niềm say mê lao động làm chủ biển trời.'
    ],
    [
      'Đọc đoạn thơ bài "Tiếng vọng" / "Ê-mi-li, con..." hoặc bài thơ về hòa bình Lớp 5: "Trái Đất này là của chúng mình / Quả bóng xanh bay giữa trời xanh / Bồ câu ơi, tiếng chim gù thương mến / Hải âu ơi, cánh chim vờn sóng biển." ("Bài ca về Trái Đất" – Định Hải). Hình ảnh ẩn dụ/so sánh "Quả bóng xanh" và lời gọi "Bồ câu ơi, Hải âu ơi" gợi thông điệp gì?',
      'Trái Đất tươi đẹp, thân thương, bình đẳng cho mọi trẻ em; kêu gọi tình đoàn kết hữu nghị và gìn giữ hòa bình cho hành tinh xanh',
      [
        'Hướng dẫn cách chế tạo quả bóng đá màu xanh để thi đấu thể thao quốc tế',
        'So sánh tốc độ bay của chim bồ câu trên đất liền với chim hải âu ngoài biển',
        'Miêu tả hiện tượng Trái Đất tự quay quanh Mặt Trời trong môn Khoa học'
      ],
      'Hình ảnh "Quả bóng xanh" gần gũi với tuổi thơ kết hợp phép nhân hóa gọi bồ câu, hải âu vang lên khúc ca hòa bình, nhân ái không biên giới.'
    ],
    [
      'Trong câu văn "Mùa xuân đã đánh thức dòng nhựa ấm ngủ yên suốt mùa đông chảy rần rật trong từng thớ vỏ cây bàng.", các từ "đánh thức", "ngủ yên", "chảy rần rật" đem lại hiệu quả biểu đạt gì?',
      'Nhân hóa kết hợp từ láy gợi cảm giúp người đọc cảm nhận được cả mạch sống mãnh liệt đang âm thầm chuyển mình bên trong thân cây tưởng chừng khô khẳng',
      [
        'Chứng minh cây bàng mùa đông đã bị chết khô hoàn toàn không thể sống lại',
        'Cho biết người làm vườn phải gõ vào thân cây bàng mỗi sáng để cây thức dậy',
        'Chỉ nhằm thông báo nhiệt độ không khí ngoài trời đã tăng lên ba mươi độ'
      ],
      'Cảm nhận được "dòng nhựa ấm... chảy rần rật" dưới lớp vỏ xù xì thể hiện sự quan sát tinh tế và tình yêu sự sống sâu sắc.'
    ],
    [
      'Đọc câu văn: "Hoàng hôn buông xuống, sông Hương đổi sang sắc tím biếc trầm mặc, thong thả trôi như một bản nhạc cổ điển dịu êm giữa lòng xứ Huế." Những biện pháp tu từ nào đã hòa quyện trong câu?',
      'Nhân hóa ("trầm mặc, thong thả trôi") và so sánh chuyển đổi liên tưởng ("như một bản nhạc cổ điển dịu êm")',
      [
        'Điệp ngữ nối tiếp ba lần và đặt câu hỏi nghi vấn cuối câu',
        'Sử dụng từ đồng âm khác nghĩa để tạo tiếng cười hài hước',
        'Dẫn lời nói trực tiếp của dòng sông bằng dấu ngoặc kép'
      ],
      'Tả dòng sông (thị giác) bằng vẻ tâm tư "trầm mặc" (nhân hóa) và so sánh với "bản nhạc cổ điển dịu êm" (thính giác) khắc họa trọn vẹn thần thái thơ mộng đất Cố đô.'
    ],
    [
      'Trong hai dòng thơ: "Nếu nhắm mắt trong vườn lộng gió / Sẽ được nghe nhiều tiếng chim hay" ("Nếu nhắm mắt nghe bà kể chuyện" / Vũ Quần Phương – "Đợi mẹ" / hoặc thơ thiếu nhi cảm nhận thiên nhiên), hành động "nhắm mắt" để "nghe" gợi cho em cách cảm nhận thế giới xung quanh như thế nào?',
      'Biết tĩnh tâm lắng nghe bằng cả thính giác và tâm hồn tinh tế sẽ phát hiện ra biết bao vẻ đẹp kì diệu, bình dị của thiên nhiên và cuộc sống',
      [
        'Khuyên học sinh khi đi dạo trong vườn cây nên nhắm mắt bước đi cho vui',
        'Cho rằng đôi mắt không có vai trò gì trong việc quan sát cảnh vật mùa xuân',
        'Giải thích loài chim chỉ cất tiếng hót khi không có ai mở mắt nhìn chúng'
      ],
      'Tạm khép thị giác để mở rộng thính giác và trí tưởng tượng là bài học sâu sắc về sự lắng nghe, trân trọng vẻ đẹp tinh vi quanh ta.'
    ],
    [
      'Trong câu "Ngọn đèn khuya của mẹ vẫn thức bền bỉ bên khung cửi, dệt cả ánh trăng đêm vào từng vuông vải ấm cho con.", từ "thức" và hình ảnh "dệt cả ánh trăng đêm" ca ngợi điều gì?',
      'Sự tảo tần thức khuya chịu thương chịu khó của người mẹ hòa quyện cùng vẻ đẹp thơ mộng của tình mẫu tử thiêng liêng',
      [
        'Kĩ thuật dùng sợi tơ phát sáng trong bóng tối để dệt vải công nghiệp',
        'Chiếc đèn dầu bị hỏng nút vặn nên không thể tắt đi suốt cả đêm dài',
        'Ánh trăng rằm chiếu sáng quá khiến người mẹ không thể đi ngủ sớm được'
      ],
      '"Ngọn đèn thức" (nhân hóa/hoán dụ cho người mẹ thức khuya) và "dệt cả ánh trăng" kết tinh vẻ đẹp lao động cần cù đầy chất thơ của mẹ.'
    ],
    [
      'Đọc đoạn trích bài "Nghìn năm văn hiến" (SGK Tiếng Việt 5): Văn Miếu – Quốc Tử Giám với 82 tấm bia tiến sĩ khắc tên những người đỗ đạt qua các triều đại là minh chứng hùng hồn cho truyền thống nào của dân tộc Việt Nam?',
      'Truyền thống hiếu học, coi trọng hiền tài và nền văn hiến lâu đời đáng tự hào của dân tộc Việt Nam',
      [
        'Nghề khai thác và chạm khắc đá xanh xuất khẩu sang các nước láng giềng',
        'Phong tục tổ chức hội đua thuyền truyền thống trên hồ Văn mỗi dịp hè',
        'Kiến trúc xây dựng các pháo đài quân sự phòng thủ bờ biển thời xưa'
      ],
      'Văn Miếu – Quốc Tử Giám (trường đại học đầu tiên của nước ta) cùng 82 bia đá tiến sĩ khẳng định truyền thống trọng tri thức, nghìn năm văn hiến của Việt Nam.'
    ],
    [
      'Trong bài đọc "Tiếng rao đêm" (Nguyễn Lê Tín Nhân), chi tiết người bán bánh giò thương tật lao vào đám cháy cứu em nhỏ rồi lặng lẽ bỏ đi để lại chiếc chân gỗ cháy dở gây xúc động mạnh vì sao?',
      'Sự đối lập giữa vẻ ngoài lam lũ, thiệt thòi bất hạnh với tấm lòng dũng cảm, cao thượng cứu người không màng danh lợi của người thương binh',
      [
        'Vì tiếng rao bán bánh giò ban đêm vang quá to làm cả khu phố tỉnh giấc',
        'Vì người bán bánh giò là một vận động viên chạy nhanh nhất thành phố',
        'Vì đám cháy diễn ra rất nhỏ nên ai đi ngang qua cũng dễ dàng dập tắt'
      ],
      'Hình tượng người thương binh nghèo xả thân cứu người giữa đêm lửa làm sáng ngời vẻ đẹp nhân cách cao cả ẩn sau cuộc đời bình dị.'
    ],
    [
      'Trong câu thơ "Tre xanh, xanh tự bao giờ? / Chuyện ngày xưa... đã có bờ tre xanh." (Nguyễn Duy), câu hỏi ở dòng đầu có phải dùng để tra cứu năm sinh học của loài tre không?',
      'Không; đó là câu hỏi gợi cảm xúc bâng khuâng để khẳng định sự gắn bó lâu đời tự ngàn xưa của cây tre với lịch sử và quê hương đất Việt',
      [
        'Có; nhà thơ yêu cầu các nhà thực vật học trả lời chính xác năm cây tre xuất hiện',
        'Đó là câu cầu khiến yêu cầu bà con nông dân trồng thêm tre xanh ven bờ ao',
        'Câu thơ mắc lỗi dùng dấu chấm hỏi sai vị trí ở cuối dòng lục'
      ],
      'Dòng lục đặt câu hỏi tu từ bâng khuâng và dòng bát tự trả lời ngay ("Chuyện ngày xưa... đã có bờ tre xanh") khắc sâu tính vĩnh hằng của tre làng trong cội nguồn dân tộc.'
    ],
    [
      'Trong câu "Những nhịp cầu nối bờ vui không chỉ bắc qua dòng suối sâu mà còn bắc nhịp yêu thương gắn kết trái tim người dân hai bản.", cụm từ "bắc nhịp yêu thương" dùng từ "bắc nhịp" theo nghĩa nào?',
      'Nghĩa chuyển (từ hoạt động lắp dầm cầu vật lí nối hai bờ đất chuyển sang chỉ sự kết nối giao lưu, thắt chặt tình cảm cộng đồng)',
      [
        'Nghĩa gốc chỉ việc đặt thước đo khoảng cách giữa hai mố cầu bê tông',
        'Từ đồng âm chỉ việc bắt nhịp cho dàn hợp xướng hát đúng phách nhạc',
        'Lỗi dùng từ sai chính tả vì phải viết là "bắt nhịp yêu thương" bằng chữ t'
      ],
      'Chơi chữ – chuyển nghĩa tinh tế từ "bắc cầu qua suối" sang "bắc nhịp yêu thương" nâng ý nghĩa công trình giao thông lên tầm gắn kết nhân văn.'
    ],
    [
      'Đọc hai dòng thơ: "Bác nằm trong giấc ngủ bình yên / Giữa một vầng trăng sáng dịu hiền." (Viễn Phương – "Viếng lăng Bác"). Cụm từ "giấc ngủ bình yên" thể hiện sắc thái tình cảm gì?',
      'Cách nói trang trọng, thành kính làm dịu nhẹ nỗi đau mất mát, như thấy Bác Hồ kính yêu vẫn đang an nghỉ thanh thản giữa lòng dân tộc',
      [
        'Miêu tả một buổi trưa Bác Hồ nghỉ ngơi ngắn sau giờ làm việc ở chiến khu',
        'Thông báo quy định giữ yên lặng vào ban đêm ở khu vực quảng trường Ba Đình',
        'So sánh ánh sáng đèn điện trong lăng với ánh nắng mặt trời buổi trưa'
      ],
      'Hình ảnh "giấc ngủ bình yên" cùng "vầng trăng sáng dịu hiền" gói trọn tấm lòng kính yêu vô hạn và ước nguyện Bác sống mãi cùng non sông.'
    ],
    [
      'Trong câu "Con sóng bạc đầu vỗ mãi vào ghềnh đá như gõ nhịp thời gian bất tận của biển khơi.", từ "bạc đầu" gợi đồng thời hai tầng hình ảnh nào?',
      'Vừa tả thực ngọn sóng tung bọt trắng xóa trên đỉnh sóng, vừa nhân hóa gợi vẻ già dặn, trường tồn ngàn năm của sóng biển',
      [
        'Cho biết dưới đáy biển có mỏ kim loại bạc đang trồi lên mặt nước',
        'Miêu tả đàn cá bạc má đang bơi nổi đầu lên sát ghềnh đá ven đảo',
        'Phê phán sóng biển làm phai bạc hết màu sơn của những con tàu gỗ'
      ],
      'Từ đa nghĩa / nhân hóa "sóng bạc đầu" kết tinh cả sắc trắng bọt sóng lẫn chiều sâu thời gian vĩnh cửu của đại dương.'
    ],
    [
      'Đọc đoạn văn: "Cây gạo đứng sừng sững đầu làng như một tháp đèn khổng lồ: hàng ngàn bông hoa là hàng ngàn ngọn lửa hồng tươi, hàng ngàn búp nõn là hàng ngàn ánh nến trong xanh." (Vũ Tú Nam). Phép điệp "hàng ngàn..." kết hợp chuỗi so sánh liên hoàn tạo ấn tượng gì?',
      'Làm bừng lên vẻ đẹp rực rỡ, trù phú và tràn trề nhựa sống thần kì của cây gạo mùa xuân từ tổng thể đến từng chi tiết hoa, búp',
      [
        'Cho biết tác giả đã đếm chính xác trên cây gạo có đúng hai ngàn bông và búp',
        'Cảnh báo nguy cơ cháy nổ vì trên cây gạo treo quá nhiều đèn dầu và nến thật',
        'Miêu tả cây gạo đang héo úa rụng lá vào những ngày cuối thu lạnh giá'
      ],
      'Từ hình ảnh bao quát "tháp đèn khổng lồ" triển khai thành điệp khúc "hàng ngàn... là hàng ngàn..." (lửa hồng tươi, ánh nến trong xanh) tạo bức tranh xuân lộng lẫy bậc nhất trong văn miêu tả tiểu học.'
    ],
    [
      'Trong câu "Giữa vùng cao nguyên đá Đồng Văn xám ngắt, những vạt hoa tam giác mạch vẫn phớt hồng kiên nhẫn nở, thắp lên hơi ấm dịu dàng trên đá lạnh.", vẻ đẹp nào được tôn vinh qua sự tương phản ấy?',
      'Sức sống bền bỉ, diệu kì của thiên nhiên (và cũng là hình ảnh con người vùng cao) vươn lên nở hoa tươi đẹp ngay giữa môi trường khắc nghiệt nhất',
      [
        'Chứng minh cây tam giác mạch không thể sống được ở vùng đất đồng bằng màu mỡ',
        'Khuyên bà con vùng cao nên đập bỏ hết đá tai mèo để trồng hoa hồng nhung',
        'Miêu tả thời tiết mùa hè nóng bức rực lửa trên cao nguyên đá Hà Giang'
      ],
      'Tương phản giữa "đá xám ngắt, đá lạnh" với sắc hoa "phớt hồng kiên nhẫn nở, thắp hơi ấm" làm bừng sáng vẻ đẹp nghị lực và chất thơ nơi địa đầu Tổ quốc.'
    ],
    [
      'Đọc khổ thơ: "Em vẽ làng xóm / Tre xanh, lúa xanh / Sông máng lượn quanh / Một dòng xanh mát / Trời mây bát ngát / Xanh ngắt mùa thu." (Định Hải). Việc sử dụng hàng loạt sắc độ từ "xanh" (tre xanh, lúa xanh, xanh mát, xanh ngắt) có bị coi là lỗi lặp từ không?',
      'Không; đây là nghệ thuật điệp và biến hóa sắc thái từ chỉ màu xanh để trải rộng bức tranh quê hương thanh bình, trù phú, ngập tràn sức sống',
      [
        'Có; bài thơ mắc lỗi lặp từ nặng nề vì hộp màu của bạn nhỏ chỉ có đúng một cây bút xanh',
        'Có; cần phải xóa bỏ ba chữ "xanh" và thay bằng các từ chỉ màu đen và xám',
        'Không; vì bốn từ "xanh" trong khổ thơ trên là bốn từ đồng âm hoàn toàn khác nghĩa'
      ],
      'Sự phối hợp các biến thể đồng nghĩa chỉ sắc độ xanh ("xanh, xanh mát, xanh ngắt") vẽ nên không gian làng quê Việt Nam hòa bình, tươi mát từ mặt đất tới bầu trời.'
    ],
    [
      'Trong câu "Mỗi tấm ván ghép lên mặt cầu là một lời hứa thầm lặng của người thợ đảo dành cho bước chân học trò ngày mai.", phép so sánh/ẩn dụ "tấm ván... là một lời hứa thầm lặng" có ý nghĩa gì?',
      'Tôn vinh tinh thần trách nhiệm và tình yêu thương thế hệ trẻ gửi gắm trong từng chi tiết lao động cẩn trọng của người thợ xây cầu',
      [
        'Cho biết trên mỗi tấm ván gỗ người thợ đều dùng sơn viết một bản cam kết dài',
        'Giải thích tấm ván gỗ quá mỏng nên người thợ chỉ mới hứa chứ chưa lắp xong',
        'Kể chuyện các em học sinh tự mình cưa gỗ đóng cầu mà không có người lớn giúp'
      ],
      'Ví vật chất cụ thể ("tấm ván") với giá trị tinh thần ("lời hứa thầm lặng") làm sáng lên chiều sâu nhân văn của công việc dựng cầu sau bão.'
    ],
    [
      'Đọc câu văn: "Tiếng đàn bầu lúc trầm lúc bổng, khi thiết tha như lời tâm tình của mẹ, khi ngân vang như tiếng sóng vỗ bờ cát quê hương." Nghệ thuật nổi bật tạo nên nhạc tính cho câu văn là:',
      'Cấu trúc cặp đôi đối xứng ("lúc... lúc...", "khi... khi...") kết hợp hai hình ảnh so sánh giàu cảm xúc quê hương, tình mẹ',
      [
        'Sử dụng toàn các từ đơn một tiếng không có bất kì từ ghép hay từ láy nào',
        'Dùng cặp kết từ chỉ nguyên nhân – kết quả để giải thích cấu tạo dây đàn bầu',
        'Dùng phép thế bằng đại từ nghi vấn ở cuối câu văn miêu tả'
      ],
      'Nhịp văn sóng đôi cân xứng cùng hai phép so sánh âm thanh truyền tải trọn vẹn cung bậc biến hóa kỳ diệu của tiếng đàn dân tộc.'
    ],
    [
      'Trong bài văn tả người Lớp 5 (ví dụ tả cô giáo, tả người thân, tả bác thợ mộc), chi tiết nào giúp khắc họa rõ nhất CÁ TÍNH và TÂM HỒN riêng của nhân vật thay vì tả ai cũng giống ai?',
      'Chọn lọc vài nét ngoại hình thật tiêu biểu (ánh mắt, đôi bàn tay...) gắn liền với cử chỉ, lời nói, hành động đặc trưng trong công việc và cách cư xử của người đó',
      [
        'Tả lần lượt đủ mười bộ phận khuôn mặt theo đúng một khuôn mẫu chung cho mọi người',
        'Chỉ ghi chép chính xác số đo chiều cao, cân nặng và tuổi tác theo giấy tờ',
        'Kể thật dài về phong cảnh thiên nhiên xung quanh mà không nhắc tới việc làm của nhân vật'
      ],
      'Nghệ thuật tả người Lớp 5 cốt ở chọn chi tiết "đắt" (đôi bàn tay chai sần miết thớ gỗ, ánh mắt ấm áp khích lệ...) kết nối ngoại hình với phẩm chất nội tâm.'
    ],
    [
      'Trong câu "Dòng phù sa đỏ hồng của sông Mê Kông bền bỉ nuôi lớn những cánh đồng lúa thơm chín tỉnh miền Tây như dòng sữa mẹ ngọt lành.", từ "nuôi lớn" và hình ảnh "dòng sữa mẹ" thể hiện sự kết hợp tu từ nào?',
      'Nhân hóa ("bền bỉ nuôi lớn") kết hợp so sánh ("như dòng sữa mẹ ngọt lành")',
      [
        'Chỉ có hiện tượng từ đồng âm khác nghĩa giữa tên sông và cánh đồng',
        'Phép nói ngược nhằm phê phán màu nước đục của sông mùa lũ',
        'Câu cầu khiến yêu cầu bà con khơi thông dòng chảy ra biển'
      ],
      'Nhân hóa hành động "bền bỉ nuôi lớn" đi liền phép so sánh với "dòng sữa mẹ" ca ngợi ân tình trù phú của dòng sông đối với vựa lúa phương Nam.'
    ],
    [
      'Đọc hai câu văn: "Bão tan. Mặt trời lại nhô lên từ phía rặng san hô đỏ, rọi những tia nắng vàng ấm đầu tiên hong khô giọt nước mưa cuối cùng trên nhịp cầu mới." Câu đơn ngắn hai chữ "Bão tan." đặt liền trước câu văn dài mở rộng tạo hiệu quả nhịp điệu gì?',
      'Câu ngắn gọn dứt khoát khép lại hoàn toàn tai ương giông bão, để câu dài tiếp theo trải rộng không gian bình minh hồi sinh tươi sáng, bình yên',
      [
        'Câu đầu bị lỗi thiếu vị ngữ cần phải ghép gộp chung vào câu sau mới đúng',
        'Làm đoạn văn trở nên đứt vụn không còn chút liên kết nội dung nào',
        'Báo hiệu một cơn bão khác mạnh hơn đang chuẩn bị kéo vào hòn đảo'
      ],
      'Sự đan xen nhịp ngắn ("Bão tan.") và nhịp dài thư thái mở ra bước ngoặt ánh sáng đầy nghệ thuật trong văn miêu tả – tự sự.'
    ],
    [
      'Trong câu "Cánh rừng đước đứng trầm ngâm nghe gió biển hát bài ca ngàn năm mở đất.", có bao nhiêu hình ảnh nhân hóa phối hợp với nhau?',
      '2 hình ảnh nhân hóa giao hòa: cánh rừng đước ("đứng trầm ngâm nghe") và gió biển ("hát bài ca")',
      [
        'Không có hình ảnh nhân hóa nào vì rừng và gió vốn phát ra âm thanh',
        'Chỉ có 1 phép so sánh ngang bằng dùng từ "như" ở cuối câu',
        'Có 3 danh từ riêng chỉ tên các vị anh hùng đi mở đất phương Nam'
      ],
      'Rừng đước lắng nghe trầm mặc còn gió biển cất tiếng hát sử thi tạo nên bức tranh thiên nhiên mang chiều sâu lịch sử mở cõi.'
    ],
    [
      'Trong cụm từ "mùa vàng" của câu "Bác nông dân mỉm cười mãn nguyện ngắm nhìn mùa vàng trải rộng đến tận chân đê.", từ "mùa vàng" mang vẻ đẹp ngữ nghĩa gì?',
      'Cách gọi giàu hình ảnh vừa gợi sắc vàng óng của đồng lúa chín rộ, vừa ẩn ý ca ngợi vụ mùa bội thu quý giá như vàng đem lại ấm no',
      [
        'Chỉ mùa thu có nhiều lá cây rừng khô vàng rụng đầy lối đi',
        'Cho biết bà con nông dân tìm thấy mỏ kim loại vàng ở dưới chân đê',
        'Là tên gọi hành chính của một tháng trong lịch dương hằng năm'
      ],
      '"Mùa vàng" kết tinh cả sắc màu thị giác của lúa chín lẫn giá trị ấm no, hạnh phúc của mùa gặt bội thu.'
    ],

    // 4. Lập luận nêu ý kiến, báo cáo/chương trình hoạt động & thành ngữ - tục ngữ Lớp 5 (21 câu)
    [
      'Khi viết đoạn văn nêu ý kiến TÁN THÀNH hoặc PHẢN ĐỐI một hiện tượng/vấn đề gần gũi (chương trình Tiếng Việt 5 GDPT 2018), cấu trúc lập luận thuyết phục nhất gồm những phần nào?',
      'Nêu rõ ý kiến của mình ở mở đoạn → Đưa ra các lí lẽ xác đáng kèm dẫn chứng thực tế cụ thể để làm sáng tỏ → Khẳng định lại ý kiến và nêu bài học/hành động ở kết đoạn',
      [
        'Chỉ ghi một dòng "Em đồng ý với ý kiến đó" rồi kể một câu chuyện cổ tích không liên quan',
        'Dùng lời lẽ gay gắt chê bai người có ý kiến khác mà không cần nêu lí do hay dẫn chứng nào',
        'Chép lại nguyên văn đề bài ba lần cho đủ độ dài mười dòng giấy'
      ],
      'Đoạn văn nghị luận nhỏ Lớp 5 rèn tư duy mạch lạc: Ý kiến rõ ràng + Lí lẽ hợp lí + Bằng chứng thực tế thuyết phục.'
    ],
    [
      'Khi lập một bản "Chương trình hoạt động" của chi đội (ví dụ: Ngày Chủ nhật xanh làm sạch bờ đảo), ba phần chính bắt buộc theo chuẩn Tiếng Việt 5 là gì?',
      '(1) Mục đích – (2) Phân công chuẩn bị – (3) Chương trình cụ thể (thời gian, nội dung từng việc, người phụ trách)',
      [
        '(1) Tả cảnh buổi sáng – (2) Kể chuyện cổ tích – (3) Cảm nghĩ về mùa hè',
        '(1) Quốc hiệu tiêu ngữ – (2) Lời hứa cá nhân – (3) Xin chữ kí phụ huynh',
        '(1) Bảng thống kê điểm số – (2) Danh sách sách thư viện – (3) Lời chúc Tết'
      ],
      'Cấu trúc chuẩn một bản Chương trình hoạt động Lớp 5 luôn gồm 3 mục rõ ràng: Mục đích → Phân công chuẩn bị → Chương trình cụ thể.'
    ],
    [
      'Khi viết hoặc trình bày một "Báo cáo thống kê / Báo cáo công việc" của tổ cuối tháng ở Lớp 5, ưu điểm của việc kết hợp bảng số liệu thống kê là gì?',
      'Giúp thông tin chính xác, trực quan, dễ so sánh đối chiếu kết quả giữa các thành viên hoặc các tuần chỉ trong nháy mắt',
      [
        'Giúp bản báo cáo biến thành một bài thơ giàu vần điệu và phép nhân hóa',
        'Cho phép người viết tự điền con số ước chừng không cần kiểm đếm thực tế',
        'Thay thế hoàn toàn tên tổ và nội dung công việc nên không cần ghi tiêu đề cột'
      ],
      'Bảng số liệu thống kê trong báo cáo phải trung thực, chính xác và có tiêu đề hàng/cột rõ ràng để minh chứng khách quan cho nhận xét.'
    ],
    [
      'Trong một cuộc thảo luận nhóm về chủ đề "Có nên dùng toàn bộ thời gian rảnh để chơi trò chơi điện tử không?", thái độ lắng nghe và phản hồi nào thể hiện văn hóa tranh luận văn minh Lớp 5?',
      'Chăm chú nghe hết ý bạn, ghi nhận điểm hợp lí rồi nêu lí lẽ và dẫn chứng khoa học để giải thích vì sao cần cân bằng thời gian với đọc sách, vận động, giúp gia đình',
      [
        'Ngắt lời bạn ngay khi bạn vừa nói câu đầu tiên và đập bàn bắt mọi người nghe mình',
        'Ngồi quay đi làm việc riêng không nghe ai nói rồi cuối giờ bỏ phiếu bừa',
        'Chế giễu ngoại hình của bạn có ý kiến khác thay vì bàn vào nội dung câu hỏi'
      ],
      'Tranh luận văn minh là tôn trọng người đối thoại, tập trung vào lí lẽ – bằng chứng và giữ thái độ cầu thị, xây dựng.'
    ],
    [
      'Câu tục ngữ "Cáo chết ba năm quay đầu về núi" (hoặc "Lá rụng về cội") trong chủ điểm "Nhớ nguồn" Lớp 5 gửi gắm đạo lí gì?',
      'Tình cảm gắn bó sâu nặng, thủy chung luôn hướng về quê hương, đất tổ cội nguồn sinh thành của con người',
      [
        'Tập tính sinh học săn mồi trên sườn núi đá của loài cáo rừng',
        'Cách ủ lá cây rụng quanh gốc để làm phân hữu cơ bón cho vườn cam',
        'Khuyên con người không bao giờ nên đi học tập hay làm việc xa quê'
      ],
      'Mượn hình ảnh tự nhiên lá rơi về gốc, chim thú nhớ rừng xưa, tục ngữ ca ngợi lòng thủy chung nhớ về quê cha đất tổ, nguồn cội dân tộc.'
    ],
    [
      'Câu tục ngữ "Bốn biển một nhà" và "Trái Đất rộng bao la, anh em ta bốn biển" thể hiện tinh thần chủ điểm nào của Tiếng Việt 5?',
      'Tinh thần hòa bình, hữu nghị, đoàn kết thân ái giữa các dân tộc trên toàn thế giới',
      [
        'Kiến thức đo diện tích bề mặt bốn đại dương lớn trên quả địa cầu',
        'Kĩ thuật thiết kế ngôi nhà nổi chống bão trên mặt vịnh kín gió',
        'Kinh nghiệm xem hướng gió biển trước mỗi chuyến tàu đánh cá xa bờ'
      ],
      'Hình ảnh "bốn biển một nhà" mở rộng tình nhân ái vượt qua biên giới quốc gia, coi nhân loại yêu hòa bình là anh em chung một mái nhà Trái Đất.'
    ],
    [
      'Thành ngữ "Muôn người như một" ca ngợi sức mạnh gì của cộng đồng và dân tộc?',
      'Sự đoàn kết thống nhất cao độ về ý chí và hành động của cả một tập thể, dân tộc lớn',
      [
        'Mười nghìn người trong thành phố đều mặc trang phục giống hệt màu nhau',
        'Mọi người đều làm theo một thói quen máy móc không ai chịu suy nghĩ sáng tạo',
        'Trong một cuộc thi chạy tất cả các vận động viên đều về đích cùng một giây'
      ],
      '"Muôn người như một" khẳng định khối đại đoàn kết đồng tâm hiệp lực làm nên những kì tích giữ nước và dựng nước.'
    ],
    [
      'Câu tục ngữ "Ăn kĩ no lâu, cày sâu tốt lúa" đúc kết kinh nghiệm và bài học gì?',
      'Kinh nghiệm nhà nông cày đất kĩ giúp lúa tốt tươi, đồng thời khuyên làm việc hay học tập đều phải chu đáo, sâu sắc mới đạt hiệu quả bền lâu',
      [
        'Chỉ cần nhai cơm thật chậm suốt hai tiếng thì cả ngày không cần uống nước',
        'Khi cày ruộng càng đào sâu xuống nhiều mét đất sét thì cây lúa càng mọc nhanh',
        'Khuyên học sinh chỉ cần học thật chậm một bài duy nhất trong suốt cả năm học'
      ],
      'Vừa là kinh nghiệm sinh hoạt – canh tác khoa học, vừa là triết lí rèn tính cẩn trọng, đào sâu bản chất trong học tập và lao động.'
    ],
    [
      'Thành ngữ "Rừng vàng biển bạc" nhắc nhở công dân Việt Nam hôm nay cả niềm tự hào lẫn trách nhiệm gì?',
      'Tự hào tài nguyên thiên nhiên đất nước phong phú quý giá, đồng thời phải biết khai thác hợp lí gắn với bảo vệ, tái tạo bền vững chứ không làm cạn kiệt',
      [
        'Tài nguyên rừng và biển của nước ta là vô tận nên cứ khai thác thoải mái không bao giờ hết',
        'Trong mọi khu rừng của Việt Nam đều có mỏ vàng và dưới đáy biển đều có mỏ bạc',
        'Chỉ cần bán gỗ rừng và hải sản thô chứ không cần phát triển khoa học kĩ thuật'
      ],
      'Hiểu đúng "Rừng vàng biển bạc" trong thời đại mới là gắn niềm tự hào non sông trù phú với ý thức bảo vệ môi trường sinh thái lâu dài.'
    ],
    [
      'Câu tục ngữ "Một con ngựa đau, cả tàu bỏ cỏ" ("tàu" ở đây là tàu ngựa/chuồng ngựa) ca ngợi truyền thống gì?',
      'Sự đồng cảm, sẻ chia nỗi đau và thương yêu đùm bọc lẫn nhau của những người cùng tập thể, cộng đồng, dân tộc',
      [
        'Cách phòng dịch bệnh lây lan trong trang trại chăn nuôi gia súc vùng thảo nguyên',
        'Thói quen bỏ dở bữa ăn khi thấy con vật nuôi của nhà hàng xóm chạy qua sân',
        'Chiếc tàu thủy chở cỏ khô bị hỏng máy không cập bến cảng đúng giờ được'
      ],
      'Lưu ý từ cổ "tàu" = chuồng ngựa (cùng một tàu/đàn); cả câu ẩn dụ sâu sắc cho tinh thần tương thân tương ái của đồng bào Việt Nam.'
    ],
    [
      'Câu tục ngữ "Thương người như thể thương thân" và câu "Lá lành đùm lá rách" bổ sung cho nhau như thế nào về lòng nhân ái?',
      'Từ tình cảm thấu hiểu, yêu thương người khác như chính mình ("thương người như thể thương thân") dẫn tới hành động thiết thực che chở, giúp đỡ người hoạn nạn ("lá lành đùm lá rách")',
      [
        'Hai câu có ý nghĩa hoàn toàn trái ngược và phủ định lẫn nhau',
        'Một câu nói về cách giữ gìn sức khỏe cá nhân, một câu nói về cách gói bánh chưng',
        'Cả hai câu đều khuyên chỉ nên giúp người khi mình đã trở nên thật giàu có'
      ],
      'Tình thương trong tâm hồn kết tinh thành hành động đùm bọc cụ thể tạo nên truyền thống nhân nghĩa trọn vẹn của dân tộc.'
    ],
    [
      'Thành ngữ "Công thành danh toại" có nghĩa là gì?',
      'Sự nghiệp hoàn thành tốt đẹp và tên tuổi, uy tín được khẳng định vẻ vang xứng đáng với công sức bỏ ra',
      [
        'Xây xong bức tường thành bao quanh một danh lam thắng cảnh cổ xưa',
        'Đặt tên mới thật kêu cho một công trình cầu đường vừa khởi công xây dựng',
        'Mong muốn nổi tiếng nhanh chóng mà không cần trải qua rèn luyện vất vả'
      ],
      '"Công" = sự nghiệp/kết quả, "thành" = hoàn thành, "danh" = tiếng thơm, "toại" = trọn vẹn như ý → thành tựu xứng đáng sau chặng đường nỗ lực.'
    ],
    [
      'Câu tục ngữ "Nhập gia tùy tục" khuyên chúng ta cách ứng xử văn hóa như thế nào khi đến thăm một vùng miền hoặc đất nước khác?',
      'Tìm hiểu và tôn trọng phong tục, tập quán, quy tắc văn hóa tốt đẹp của địa phương, cộng đồng nơi mình đến',
      [
        'Bắt buộc chủ nhà phải thay đổi hết nếp sinh hoạt theo ý thích riêng của khách',
        'Từ bỏ hoàn toàn tiếng mẹ đẻ và truyền thống văn hóa của quê hương mình',
        'Không bao giờ đi giao lưu hay tham quan những vùng có phong tục khác mình'
      ],
      '"Nhập gia tùy tục" là bài học ứng xử tinh tế, tôn trọng sự đa dạng văn hóa trong giao lưu cộng đồng và quốc tế.'
    ],
    [
      'Khi viết biên bản một cuộc họp chi đội ở Lớp 5, ba phần cấu trúc chính của biên bản và yêu cầu cao nhất đối với nội dung ghi biên bản là gì?',
      'Gồm Phần mở đầu (thời gian, địa điểm, thành phần), Phần nội dung (diễn biến, ý kiến, kết luận), Phần kết thúc (giờ bế mạc, chữ kí chủ tọa & thư kí); yêu cầu trung thực, chính xác khách quan',
      [
        'Viết giống một bài văn tả cảnh sân trường có nhiều phép so sánh và nhân hóa bay bổng',
        'Không cần ghi ngày giờ hay chữ kí ai cả, chỉ ghi cảm xúc riêng của bạn thư kí',
        'Thư kí được phép tự sửa lại kết quả biểu quyết của tập thể theo ý kiến cá nhân mình'
      ],
      'Biên bản là văn bản ghi nhận sự việc thực tế làm bằng chứng làm việc nên bắt buộc đúng thể thức 3 phần và tuyệt đối trung thực, chính xác.'
    ],
    [
      'Trong các lí lẽ bảo vệ ý kiến "Học sinh tiểu học rất nên tham gia làm việc nhà vừa sức mỗi ngày", lí lẽ nào dưới đây THUYẾT PHỤC và toàn diện nhất?',
      'Làm việc nhà vừa sức vừa rèn tính tự lập, kĩ năng sống ngăn nắp, vừa thể hiện lòng hiếu thảo sẻ chia nỗi vất vả với cha mẹ sau giờ làm việc',
      [
        'Làm việc nhà để được bố mẹ thưởng tiền mua thật nhiều bánh kẹo ngọt mỗi tối',
        'Làm hết mọi việc nặng trong nhà thay người lớn nên không cần làm bài tập ở trường nữa',
        'Chỉ làm việc nhà vào những hôm có cô giáo hoặc bạn bè đến thăm nhà mình để được khen'
      ],
      'Lí lẽ thuyết phục gắn kết giá trị rèn luyện phẩm chất – kĩ năng bản thân với tình cảm trách nhiệm ấm áp trong gia đình.'
    ],
    [
      'Thành ngữ "Nắng tốt dưa, mưa tốt lúa" giúp ta hiểu điều gì về mối quan hệ giữa thời tiết với sản xuất nông nghiệp và cách nhìn biện chứng của dân gian?',
      'Mỗi kiểu thời tiết (nắng hay mưa ở mức độ phù hợp) đều có mặt thuận lợi riêng cho từng loại cây trồng khác nhau nếu con người biết lựa theo tự nhiên mà canh tác hợp lí',
      [
        'Trồng dưa hấu thì tuyệt đối không bao giờ được tưới một giọt nước nào cho cây',
        'Cây lúa nước chỉ sống được trong bóng râm hoàn toàn không cần ánh nắng mặt trời',
        'Thời tiết nắng hay mưa đều không có ảnh hưởng gì đến năng suất mùa màng'
      ],
      'Câu tục ngữ thể hiện sự am hiểu đặc tính sinh học từng giống cây và tư duy linh hoạt tận dụng điều kiện tự nhiên của nhà nông.'
    ],
    [
      'Câu tục ngữ "Biết thì thưa thốt, không biết thì dựa cột mà nghe" khuyên học sinh thái độ gì trong học tập?',
      'Trung thực và khiêm tốn trong học hỏi: điều đã nắm chắc thì mạnh dạn trình bày, điều chưa rõ thì chăm chú lắng nghe để tiếp thu chứ không nói liều cho oai',
      [
        'Trong giờ học không bao giờ nên giơ tay phát biểu dù mình đã biết rất rõ câu trả lời',
        'Khi chưa hiểu bài chỉ được đứng tựa lưng vào cột lớp chứ không được hỏi thầy cô',
        'Ai nói to hơn trong cuộc thảo luận thì ý kiến người đó luôn luôn đúng'
      ],
      'Tục ngữ rèn thái độ cầu thị, khiêm nhường và trung thực với chính tri thức của bản thân.'
    ],
    [
      'Thành ngữ "Tre già măng mọc" mang ý nghĩa biểu tượng gì tươi sáng về các thế hệ người Việt Nam?',
      'Thế hệ trước truyền lửa, dìu dắt và thế hệ trẻ không ngừng lớn lên kế tục xứng đáng sự nghiệp xây dựng, bảo vệ Tổ quốc',
      [
        'Phải đốn bỏ hết cây tre già đi thì măng non dưới đất mới có chỗ nhú mầm lên được',
        'Người lớn tuổi không còn đóng góp được kinh nghiệm gì cho lớp thanh thiếu niên',
        'Chỉ trồng tre ở những khu rừng già trên núi cao mới thu hoạch được nhiều măng'
      ],
      '"Tre già măng mọc" khẳng định sức sống trường tồn, sự tiếp nối truyền thống vẻ vang không bao giờ vơi cạn của dân tộc.'
    ],
    [
      'Trong câu "Hòa bình không chỉ là bầu trời im tiếng súng mà còn là nụ cười ấm no, bình đẳng và yêu thương giữa con người với con người.", tác giả đã mở rộng khái niệm "hòa bình" sâu sắc như thế nào?',
      'Nâng hòa bình từ trạng thái không có chiến tranh lên tầm giá trị nhân văn tích cực: cuộc sống ấm no, công bằng và gắn kết yêu thương',
      [
        'Thu hẹp khái niệm hòa bình chỉ còn là chuyện cười đùa trong giờ ra chơi ở trường',
        'Phủ nhận hoàn toàn sự cần thiết của việc bảo vệ bầu trời im tiếng súng',
        'Giải thích cấu tạo ngữ âm của từ ghép Hán Việt "hòa bình" trong từ điển'
      ],
      'Cấu trúc tăng tiến "không chỉ là... mà còn là..." giúp định nghĩa hòa bình chạm tới chiều sâu hạnh phúc bền vững của con người.'
    ],
    [
      'Đọc đoạn kết bài văn chia tay mái trường Tiểu học của học sinh Lớp 5: "Mai này bước vào ngưỡng cửa trường Trung học cơ sở với bao chân trời mới, tiếng trống trường Tiểu học thân thương và bóng phượng đỏ góc sân vẫn sẽ mãi ngân vang trong hành trang kí ức tuổi thơ em." Các hình ảnh "ngưỡng cửa, chân trời mới, hành trang kí ức" đều thuộc hiện tượng từ vựng nào?',
      'Đều là các từ ngữ dùng theo NGHĨA CHUYỂN giàu hình ảnh ẩn dụ, diễn tả bước ngoặt trưởng thành và kỉ niệm tinh thần mang theo suốt đời',
      [
        'Đều là các từ dùng theo nghĩa gốc chỉ cánh cửa gỗ, đường chân trời biển và chiếc ba lô vải',
        'Đều là các từ đồng âm ngẫu nhiên làm câu văn bị mơ hồ khó hiểu',
        'Đều là các đại từ nghi vấn dùng để đặt câu hỏi về ngôi trường cấp hai'
      ],
      'Vận dụng nghĩa chuyển tinh tế ("ngưỡng cửa cấp học mới, chân trời tri thức, hành trang kí ức") tạo dư âm sâu lắng, trưởng thành đúng tâm thế học sinh cuối cấp Tiểu học.'
    ],
    [
      'Sắp xếp 4 câu sau thành một đoạn văn lập luận ngắn hoàn chỉnh về chủ đề "Bảo vệ nguồn nước ngọt trên đảo":\n(1) Bởi lẽ, nước ngọt trên đảo xa không dồi dào như đất liền mà phụ thuộc lớn vào lượng mưa tích trữ và mạch ngầm hữu hạn.\n(2) Mỗi người dân và học sinh trên đảo cần coi việc tiết kiệm, giữ sạch nguồn nước ngọt là thói quen tự giác hằng ngày.\n(3) Hơn nữa, chỉ một hành động xả rác hay hóa chất bừa bãi cũng có thể làm ô nhiễm cả hồ chứa chung của cộng đồng.\n(4) Vì vậy, từ việc khóa kĩ vòi nước sau khi dùng đến trồng cây giữ mạch nước quanh hồ đều là những hành động nhỏ góp phần giữ gìn sự sống xanh bền vững cho hòn đảo quê hương.',
      '(2) → (1) → (3) → (4)',
      [
        '(1) → (4) → (2) → (3)',
        '(4) → (3) → (1) → (2)',
        '(3) → (2) → (4) → (1)'
      ],
      'Mạch lập luận mẫu mực: Câu chủ đề nêu ý kiến (2) → Lí lẽ 1 mở đầu bằng "Bởi lẽ..." (1) → Lí lẽ 2 tăng tiến bằng "Hơn nữa..." (3) → Kết luận hành động bằng "Vì vậy..." (4).'
    ]
  ]

  for (const [q, ans, wr, exp] of hardBank) {
    if (col.count('hard') >= TARGET_NEW) break
    col.add('hard', q, ans, wr, exp)
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade5Questions()
