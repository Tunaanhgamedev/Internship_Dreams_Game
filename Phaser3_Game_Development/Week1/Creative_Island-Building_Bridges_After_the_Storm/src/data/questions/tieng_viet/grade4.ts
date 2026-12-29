import { tiengVietQuestions } from './seed'
import { TiengVietQuestionCollector } from './helpers'
import type { Question } from '../types'

type QA = readonly [
  question: string,
  correct: string,
  wrongs: readonly [string, string, string],
  explanation: string
]

function buildGrade4Questions(): readonly Question[] {
  const reserved = tiengVietQuestions.map(q => q.question)
  const col = new TiengVietQuestionCollector(4, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 4)

  // ============================================================================
  // EASY — Nhận biết Lớp 4: Danh từ (chung/riêng, quy tắc viết hoa), động từ, tính từ;
  // từ đơn - từ ghép - từ láy; dấu gạch ngang, ngoặc kép, ngoặc đơn cơ bản & vốn từ Lớp 4
  // ============================================================================
  const easyBank: readonly QA[] = [
    // 1. Danh từ chung, danh từ riêng & viết hoa (26 câu)
    ['Từ nào dưới đây là danh từ chỉ hiện tượng tự nhiên?', 'cơn giông', ['ào ạt', 'che chắn', 'ẩm thấp'], '"Cơn giông" gọi tên một hiện tượng thời tiết tự nhiên nên là danh từ.'],
    ['Trong câu "Đoàn thuyền đánh cá rời cảng Nha Trang lúc rạng đông.", danh từ riêng là:', 'Nha Trang', ['đoàn thuyền', 'bến cảng', 'rạng đông'], '"Nha Trang" là tên riêng của một thành phố biển nên là danh từ riêng và được viết hoa.'],
    ['Nhóm từ nào dưới đây gồm toàn các danh từ chung?', 'ngọn tháp, cây cầu, dòng kênh, bến phà', ['xây dựng, bắc nhịp, chèo lái, neo đậu', 'vững chãi, mênh mông, tấp nập, phẳng lặng', 'Trường Sơn, Cửu Long, Phú Quốc, Côn Đảo'], 'Cả bốn từ "ngọn tháp, cây cầu, dòng kênh, bến phà" đều gọi tên chung một loại sự vật.'],
    ['Trong các từ sau, từ nào là danh từ chỉ đơn vị tính đếm sự vật?', 'tấm (trong "tấm ván")', ['bào nhẵn', 'dẻo dai', 'nối liền'], '"Tấm" đứng trước danh từ "ván" để chỉ đơn vị sự vật nên là danh từ chỉ đơn vị.'],
    ['Từ nào dưới đây là danh từ chỉ khái niệm trừu tượng ở Lớp 4?', 'lòng dũng cảm', ['vượt sóng lớn', 'rất kiên cường', 'cầm chắc lái'], '"Lòng dũng cảm" gọi tên một phẩm chất tồn tại trong nhận thức nên là danh từ chỉ khái niệm.'],
    ['Cách viết hoa danh từ riêng chỉ tên người Việt Nam nào sau đây đúng quy tắc?', 'Trần Quốc Toản', ['Trần quốc Toản', 'trần Quốc Toản', 'Trần Quốc toản'], 'Tên riêng người Việt Nam phải viết hoa chữ cái đầu của tất cả các tiếng tạo thành tên.'],
    ['Cách viết hoa tên dãy núi và dòng sông nào sau đây đúng quy tắc Lớp 4?', 'núi Ba Vì, sông Hồng', ['Núi ba vì, Sông hồng', 'núi Ba vì, sông hồng', 'Núi Ba Vì, Sông Hồng (ở giữa câu)'], 'Ở giữa câu, danh từ chung "núi, sông" viết thường; tên riêng "Ba Vì, Hồng" viết hoa chữ đầu mỗi tiếng.'],
    ['Trong câu "Mỗi buổi chiều, đàn chim én lại chao liệng trên bầu trời đảo Lý Sơn.", có mấy danh từ riêng?', '1 danh từ riêng (Lý Sơn)', ['2 danh từ riêng', '3 danh từ riêng', '4 danh từ riêng'], 'Trong câu chỉ có duy nhất "Lý Sơn" là danh từ riêng chỉ địa danh.'],
    ['Từ nào dưới đây là danh từ chỉ thời gian?', 'mùa gặt', ['gặt hái', 'chín rộ', 'thơm phức'], '"Mùa gặt" gọi tên một khoảng thời gian thu hoạch lúa trong năm nên là danh từ.'],
    ['Trong câu "Cơn mưa xuân mang hơi ấm đánh thức mầm cây.", những từ nào là danh từ?', 'cơn mưa xuân, hơi ấm, mầm cây', ['mang, đánh thức, xuân', 'ấm, thức, mầm cây', 'cơn, mang, đánh thức'], '"Cơn mưa xuân", "hơi ấm" và "mầm cây" đều là các danh từ/cụm danh từ chỉ sự vật, hiện tượng.'],
    ['Nhóm từ nào dưới đây gồm toàn các danh từ chỉ nghề nghiệp?', 'kĩ sư, kiến trúc sư, thợ mộc, thủy thủ', ['thiết kế, đo đạc, cưa xẻ, điều khiển', 'chính xác, khéo léo, tỉ mỉ, dày dạn', 'bản vẽ, thước kẻ, lưỡi cưa, bánh lái'], 'Bốn từ "kĩ sư, kiến trúc sư, thợ mộc, thủy thủ" đều là danh từ chỉ người theo nghề nghiệp.'],
    ['Từ "cuộc" trong cụm từ "cuộc thám hiểm" thuộc loại từ nào?', 'Danh từ', ['Động từ', 'Tính từ', 'Đại từ'], '"Cuộc" là danh từ chỉ đơn vị gắn với hoạt động/sự kiện ("cuộc thi, cuộc họp, cuộc thám hiểm").'],
    ['Cách viết tên riêng địa danh nước ngoài phiên âm có gạch nối nào dưới đây đúng chuẩn SGK Tiếng Việt 4?', 'Pa-ri', ['Pa-Ri', 'pa-ri', 'PA-ri'], 'Tên địa lí nước ngoài phiên âm qua gạch nối chỉ viết hoa chữ cái đầu của bộ phận/tiếng đầu tiên: Pa-ri.'],
    ['Cách viết tên riêng nhà bác học nước ngoài phiên âm nào dưới đây đúng quy tắc?', 'Ê-đi-xơn', ['Ê-Đi-Xơn', 'ê-đi-xơn', 'Ê-đi-Xơn'], 'Tên người nước ngoài phiên âm có gạch nối viết hoa chữ cái đầu của mỗi bộ phận; trong một bộ phận chỉ viết hoa tiếng đầu: Ê-đi-xơn.'],
    ['Trong cụm từ "ba quyển từ điển mới", danh từ trung tâm chỉ đồ vật là:', 'từ điển', ['ba', 'quyển', 'mới'], '"Quyển" là danh từ chỉ đơn vị, còn "từ điển" là danh từ chỉ đồ vật trung tâm.'],
    ['Từ nào dưới đây là danh từ chỉ bộ phận của cây cầu?', 'nhịp cầu', ['bắc ngang', 'kiên cố', 'thẳng tắp'], '"Nhịp cầu" gọi tên một bộ phận cấu trúc của cây cầu nên là danh từ.'],
    ['Trong câu "Niềm vui ánh lên trong mắt các bạn nhỏ khi chiếc cầu thông xe.", từ "niềm vui" thuộc từ loại nào?', 'Danh từ', ['Động từ', 'Tính từ', 'Số từ'], 'Khi có từ "niềm, nỗi, sự, cuộc" đứng trước ("niềm vui"), cả tổ hợp chuyển thành danh từ.'],
    ['Cách viết tên trường học nào dưới đây đúng quy tắc viết hoa tên cơ quan, tổ chức ở Lớp 4?', 'Trường Tiểu học Hải Âu', ['trường tiểu học Hải âu', 'Trường tiểu Học hải Âu', 'trường Tiểu học hải âu'], 'Tên cơ quan, trường học viết hoa chữ cái đầu của tiếng đầu mỗi bộ phận và tên riêng: Trường Tiểu học Hải Âu.'],
    ['Từ nào dưới đây KHÔNG phải là danh từ?', 'nhanh thoăn thoắt', ['chim hải âu', 'ngọn hải đăng', 'làn sương sớm'], '"Nhanh thoăn thoắt" chỉ đặc điểm tốc độ nên là tính từ; ba từ còn lại là danh từ.'],
    ['Trong câu "Bác Hồ đọc Tuyên ngôn Độc lập tại quảng trường Ba Đình.", danh từ riêng chỉ địa điểm là:', 'Ba Đình', ['quảng trường', 'độc lập', 'tuyên ngôn'], '"Ba Đình" là tên riêng của quảng trường lịch sử ở Thủ đô Hà Nội.'],
    ['Nhóm từ nào dưới đây gồm toàn danh từ riêng?', 'Hội An, Huế, Côn Đảo, Bạch Đằng', ['phố cổ, kinh thành, quần đảo, cửa sông', 'cổ kính, mộng mơ, anh hùng, lịch sử', 'tham quan, du lịch, tưởng nhớ, bảo tồn'], '"Hội An, Huế, Côn Đảo, Bạch Đằng" đều là danh từ riêng chỉ địa danh Việt Nam.'],
    ['Từ "nỗi" thường kết hợp với tính từ/động từ đứng sau (ví dụ "nỗi nhớ") để tạo thành từ loại nào?', 'Danh từ', ['Động từ', 'Tính từ', 'Trạng ngữ'], 'Các từ "sự, cuộc, nỗi, niềm" đứng trước động từ/tính từ tạo thành danh từ chỉ khái niệm.'],
    ['Trong câu "Đàn bò thong thả gặm cỏ bên sườn đồi.", từ "đàn" là loại danh từ gì?', 'Danh từ chỉ tập hợp (đơn vị quy ước)', ['Danh từ riêng chỉ tên đất', 'Động từ chỉ hoạt động ăn', 'Tính từ chỉ màu sắc cỏ'], '"Đàn" (đàn bò, đàn chim) là danh từ chỉ đơn vị tập hợp sự vật.'],
    ['Từ nào dưới đây là danh từ chỉ hiện tượng thời tiết vùng biển?', 'thủy triều', ['dâng cao', 'rút xuống', 'mênh mang'], '"Thủy triều" gọi tên hiện tượng nước biển dâng lên rút xuống theo chu kì nên là danh từ.'],
    ['Trong câu "Truyền thống hiếu học là nét đẹp quý báu của dân tộc ta.", những từ nào là danh từ?', 'truyền thống, nét đẹp, dân tộc', ['hiếu học, quý báu, của', 'là, của, ta', 'quý báu, hiếu học, là'], '"Truyền thống", "nét đẹp", "dân tộc" đều là các danh từ trong câu.'],
    ['Cách viết tên tổ chức thiếu nhi nào dưới đây đúng quy tắc viết hoa Lớp 4?', 'Đội Thiếu niên Tiền phong Hồ Chí Minh', ['đội thiếu niên tiền phong Hồ Chí Minh', 'Đội thiếu niên tiền Phong Hồ chí Minh', 'đội Thiếu Niên tiền phong hồ chí minh'], 'Viết hoa chữ cái đầu mỗi bộ phận tạo thành tên tổ chức và danh từ riêng "Hồ Chí Minh".'],

    // 2. Động từ & Tính từ (28 câu)
    ['Từ nào dưới đây là động từ chỉ hoạt động?', 'lắp ghép', ['khung gỗ', 'chắc chắn', 'phẳng phiu'], '"Lắp ghép" diễn tả hành động tác động tạo nên vật thể nên là động từ chỉ hoạt động.'],
    ['Từ nào dưới đây là động từ chỉ trạng thái tâm lí, tình cảm?', 'yêu quý', ['bạn thân', 'hiền hòa', 'ngôi trường'], '"Yêu quý" chỉ trạng thái tình cảm bên trong của con người nên là động từ chỉ trạng thái.'],
    ['Nhóm từ nào dưới đây gồm toàn các động từ?', 'quan sát, suy nghĩ, chế tạo, thử nghiệm', ['mô hình, bản vẽ, linh kiện, động cơ', 'thông minh, sáng tạo, kiên trì, cẩn trọng', 'nhà máy, công xưởng, phòng học, bến tàu'], 'Cả bốn từ "quan sát, suy nghĩ, chế tạo, thử nghiệm" đều chỉ hoạt động trí óc và tay chân.'],
    ['Trong câu "Chiếc lá vàng khẽ rơi xuống mặt hồ tĩnh lặng.", động từ là từ nào?', 'rơi', ['chiếc lá', 'vàng', 'tĩnh lặng'], '"Rơi" diễn tả trạng thái chuyển động của chiếc lá nên là động từ.'],
    ['Những từ như "đã, đang, sẽ, hãy, đừng, chớ" thường đứng trước từ loại nào để bổ sung ý nghĩa?', 'Động từ (hoặc tính từ)', ['Danh từ riêng chỉ tên người', 'Danh từ chỉ đơn vị đo lường', 'Dấu ngoặc kép cuối câu'], 'Dấu hiệu nhận biết động từ rất quen thuộc ở Lớp 4 là kết hợp được với "đã, đang, sẽ, hãy, đừng, chớ".'],
    ['Trong câu "Các bạn học sinh đang hào hứng thảo luận phương án bắc cầu.", động từ chính nêu hoạt động là:', 'thảo luận', ['các bạn', 'học sinh', 'phương án'], '"Thảo luận" đi sau từ "đang hào hứng" là động từ chỉ hoạt động trao đổi ý kiến.'],
    ['Từ nào dưới đây là động từ chỉ trạng thái (không phải hoạt động tay chân bên ngoài)?', 'băn khoăn', ['chạy bộ', 'cưa gỗ', 'chèo thuyền'], '"Băn khoăn" diễn tả trạng thái suy nghĩ, trăn trở trong nội tâm.'],
    ['Trong câu "Đàn hải âu chao cánh bay vút lên tầng mây.", có hai động từ chỉ hoạt động nào?', 'chao, bay (bay vút)', ['đàn, hải âu', 'cánh, tầng mây', 'hải âu, tầng mây'], '"Chao" và "bay" đều là động từ chỉ chuyển động của đàn hải âu.'],
    ['Từ nào dưới đây là tính từ chỉ màu sắc ở mức độ cao?', 'đỏ rực', ['bông phượng', 'thắp sáng', 'mùa hè'], '"Đỏ rực" là tính từ gợi tả sắc đỏ tươi sáng, mạnh mẽ ở mức độ cao.'],
    ['Nhóm từ nào dưới đây gồm toàn các tính từ chỉ phẩm chất tốt đẹp của con người?', 'trung thực, tự trọng, nhân hậu, kiên cường', ['cầu đường, bến bãi, sông ngòi, núi đồi', 'khám phá, tìm tòi, ghi chép, đối chiếu', 'học sinh, thuyền trưởng, nghệ nhân, bác sĩ'], 'Cả bốn từ đều miêu tả đặc điểm tính cách, phẩm chất đạo đức nên là tính từ.'],
    ['Từ nào dưới đây là tính từ chỉ hình dáng kích thước?', 'mênh mông', ['đại dương', 'vượt sóng', 'con tàu'], '"Mênh mông" gợi tả không gian rộng lớn bao la nên là tính từ.'],
    ['Trong câu "Nước suối đầu nguồn trong veo và mát lạnh.", hai tính từ miêu tả nước suối là:', 'trong veo, mát lạnh', ['nước suối, đầu nguồn', 'suối, nguồn', 'nước, và'], '"Trong veo" và "mát lạnh" là hai tính từ miêu tả độ trong và nhiệt độ của nước suối.'],
    ['Từ nào dưới đây là tính từ chỉ âm thanh?', 'thánh thót', ['tiếng đàn', 'ngân lên', 'nhạc sĩ'], '"Thánh thót" miêu tả đặc điểm âm thanh trong trẻo, cao vút của tiếng chim hoặc tiếng đàn.'],
    ['Những từ chỉ mức độ như "rất, hơi, khá, lắm, quá, vô cùng" thường kết hợp với từ loại nào?', 'Tính từ (và một số động từ chỉ trạng thái)', ['Danh từ riêng chỉ địa danh', 'Danh từ chỉ đồ dùng học tập', 'Số đếm thứ tự đầu dòng'], 'Tính từ thường kết hợp tự nhiên với các từ chỉ mức độ như "rất đẹp, khá cao, mát quá".'],
    ['Trong các tính từ chỉ màu xanh dưới đây, tính từ nào gợi sắc xanh tươi non, mơn mởn của lá mới nhú?', 'xanh mởn', ['xanh xao', 'xanh thẳm', 'xanh đen'], '"Xanh mởn" gợi màu xanh non tươi đầy sức sống của chồi lá mới.'],
    ['Trong các tính từ sau, tính từ nào tự bản thân đã mang sắc thái mức độ cao nên KHÔNG ghép thêm từ "rất" phía trước?', 'trắng tinh', ['trắng', 'cao', 'đẹp'], '"Trắng tinh" là tính từ chỉ mức độ tuyệt đối (không nói "rất trắng tinh", chỉ nói "rất trắng").'],
    ['Từ nào dưới đây là tính từ chỉ vị giác?', 'ngọt thanh', ['quả bưởi', 'gọt vỏ', 'đĩa sứ'], '"Ngọt thanh" miêu tả vị ngọt nhẹ nhàng, mát dịu nên là tính từ.'],
    ['Trong câu "Giọng kể của bà trầm ấm làm cả căn phòng yên ả hẳn.", các tính từ trong câu là:', 'trầm ấm, yên ả', ['giọng kể, căn phòng', 'của bà, làm', 'kể, căn phòng'], '"Trầm ấm" tả giọng kể của bà; "yên ả" tả không gian căn phòng.'],
    ['Từ nào dưới đây KHÔNG phải là tính từ?', 'khám phá', ['kì vĩ', 'hiểm trở', 'bao la'], '"Khám phá" là động từ chỉ hoạt động tìm hiểu cái mới; ba từ còn lại là tính từ.'],
    ['Từ nào dưới đây KHÔNG phải là động từ?', 'vững chãi', ['gia cố', 'vận chuyển', 'quan sát'], '"Vững chãi" là tính từ chỉ đặc điểm chắc chắn; ba từ còn lại là động từ.'],
    ['Trong câu "Cây tre Việt Nam ngay thẳng, dẻo dai và bất khuất.", ba từ "ngay thẳng, dẻo dai, bất khuất" thuộc từ loại nào?', 'Tính từ', ['Danh từ', 'Động từ', 'Đại từ'], 'Cả ba từ đều nêu đặc điểm hình dáng và phẩm chất biểu tượng của cây tre nên là tính từ.'],
    ['Trong câu "Em luôn ghi nhớ lời thầy dạy về lòng tự trọng.", động từ chỉ hoạt động nhận thức là:', 'ghi nhớ (và dạy)', ['lời thầy', 'lòng tự trọng', 'về'], '"Ghi nhớ" và "dạy" là các động từ trong câu (còn "lòng tự trọng" là cụm danh từ).'],
    ['Từ nào dưới đây là tính từ gợi tả dáng đi nhanh nhẹn, gọn gàng?', 'thoăn thoắt', ['bước chân', 'băng qua', 'con dốc'], '"Thoăn thoắt" miêu tả đặc điểm nhịp độ cử động nhanh, khéo.'],
    ['Từ nào dưới đây là động từ chỉ sự biến đổi trạng thái trong tự nhiên?', 'tan chảy', ['tảng băng', 'lạnh buốt', 'mùa xuân'], '"Tan chảy" chỉ sự chuyển biến trạng thái từ rắn sang lỏng nên là động từ.'],
    ['Nhóm từ nào dưới đây sắp xếp đúng theo thứ tự: 1 danh từ – 1 động từ – 1 tính từ?', 'ngọn gió – thổi – mát rượi', ['ngọn gió – mát rượi – thổi', 'thổi – ngọn gió – mát rượi', 'mát rượi – ngọn gió – thổi'], '"Ngọn gió" là danh từ, "thổi" là động từ, "mát rượi" là tính từ.'],
    ['Trong câu "Những nhịp cầu mới nối liền đôi bờ hiền hòa.", động từ và tính từ lần lượt là:', 'Động từ: nối liền; Tính từ: mới, hiền hòa', ['Động từ: mới; Tính từ: nối liền, đôi bờ', 'Động từ: nhịp cầu; Tính từ: đôi bờ, mới', 'Động từ: hiền hòa; Tính từ: nhịp cầu, nối liền'], '"Nối liền" chỉ hoạt động/trạng thái kết nối (động từ); "mới, hiền hòa" chỉ đặc điểm (tính từ).'],
    ['Từ "ngủ" và từ "thức" trong câu "Ngọn đèn biển thức canh khi làng chài đã ngủ." thuộc từ loại nào?', 'Động từ chỉ trạng thái', ['Danh từ chỉ thời gian', 'Tính từ chỉ màu sắc', 'Danh từ chỉ đơn vị'], '"Thức" và "ngủ" đều là động từ chỉ trạng thái sinh hoạt.'],
    ['Tính từ nào dưới đây dùng để tả bầu trời đêm quang mây, nhìn rất cao và sâu?', 'cao vời vợi', ['thấp lè tè', 'ngắn ngủn', 'chật chội'], '"Cao vời vợi" là tính từ gợi chiều cao sâu thăm thẳm của bầu trời.'],

    // 3. Từ đơn, từ ghép, từ láy cơ bản (24 câu)
    ['Từ chỉ gồm một tiếng có nghĩa (ví dụ: cầu, sông, gỗ, sáng) được gọi là từ gì?', 'Từ đơn', ['Từ ghép', 'Từ láy', 'Cụm câu'], 'Từ đơn là từ chỉ cấu tạo bởi một tiếng có nghĩa độc lập.'],
    ['Trong câu "Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín." (Thép Mới), từ "tre" và từ "giữ" là loại từ gì xét theo cấu tạo?', 'Từ đơn', ['Từ láy âm', 'Từ ghép phân loại', 'Từ láy vần'], '"Tre" và "giữ" mỗi từ chỉ gồm 1 tiếng có nghĩa nên là từ đơn.'],
    ['Từ phức được tạo ra bằng cách ghép các tiếng có quan hệ với nhau về NGHĨA được gọi là gì?', 'Từ ghép', ['Từ đơn', 'Từ láy', 'Tiếng đơn'], 'Ghép các tiếng dựa trên quan hệ ý nghĩa tạo thành từ ghép (ví dụ: bàn ghế, xe đạp).'],
    ['Từ phức được tạo ra bằng cách phối hợp những tiếng có âm đầu hoặc vần (hoặc cả âm đầu và vần) lặp lại nhau gọi là gì?', 'Từ láy', ['Từ đơn', 'Từ ghép tổng hợp', 'Danh từ riêng'], 'Các tiếng có quan hệ hòa phối ngữ âm (lặp âm, vần) tạo nên từ láy (ví dụ: lung linh, lắt lẻo).'],
    ['Từ nào dưới đây là từ láy?', 'rì rào', ['núi rừng', 'ruộng đồng', 'thuyền buồm'], '"Rì rào" lặp âm đầu "r" gợi tả âm thanh gió/sóng; ba từ còn lại đều là từ ghép vì cả hai tiếng đều có nghĩa riêng.'],
    ['Từ nào dưới đây là từ ghép?', 'làng xóm', ['lấp lánh', 'xào xạc', 'chập chùng'], '"Làng" và "xóm" đều có nghĩa riêng chỉ khu dân cư, ghép lại thành từ ghép "làng xóm".'],
    ['Nhóm từ nào dưới đây gồm toàn các từ láy?', 'khúc khuỷu, mênh mông, thoang thoảng', ['cầu cống, đường sá, tàu bè', 'học hành, tươi tốt, buôn bán', 'máy bay, tàu hỏa, xe điện'], '"Khúc khuỷu, mênh mông, thoang thoảng" đều là từ láy gợi hình, gợi cảm.'],
    ['Nhóm từ nào dưới đây gồm toàn các từ ghép?', 'sông núi, bờ bãi, cây cỏ', ['lung linh, rực rỡ, lấp lánh', 'róc rách, rì rầm, xôn xao', 'nhỏ nhắn, xinh xắn, mũm mĩm'], '"Sông núi, bờ bãi, cây cỏ" đều gồm hai tiếng có nghĩa thực ghép lại nên là từ ghép.'],
    ['Trong câu "Gió thổi vi vu qua rặng phi lao.", từ nào là từ láy gợi âm thanh?', 'vi vu', ['gió thổi', 'phi lao', 'qua rặng'], '"Vi vu" là từ láy mô phỏng âm thanh tiếng gió thổi nhẹ trên cao.'],
    ['Từ nào dưới đây là từ đơn?', 'biển', ['biển đảo', 'mênh mang', 'dạt dào'], '"Biển" chỉ có 1 tiếng nên là từ đơn; "biển đảo" là từ ghép; "mênh mang, dạt dào" là từ láy.'],
    ['Từ "chăm chỉ" và từ "siêng năng" xét về cấu tạo đều thuộc nhóm từ lớn nào đối lập với từ đơn?', 'Từ phức', ['Từ đơn một tiếng', 'Danh từ riêng', 'Dấu câu'], 'Từ có từ hai tiếng trở lên (gồm cả từ ghép và từ láy) đều gọi chung là từ phức.'],
    ['Từ nào dưới đây là từ láy lặp lại phần VẦN (láy vần)?', 'bồi hồi', ['lung linh', 'mộc mạc', 'xinh xắn'], '"Bồi hồi" có âm đầu khác nhau (b / h) nhưng lặp lại hoàn toàn phần vần "ôi" và thanh huyền → từ láy vần.'],
    ['Từ nào dưới đây là từ láy lặp lại phụ âm ĐẦU (láy âm đầu)?', 'xinh xắn', ['lao xao', 'liêu xiêu', 'bâng khuâng'], '"Xinh xắn" lặp lại phụ âm đầu "x" (vần "inh" và "ăn" khác nhau) → từ láy âm đầu.'],
    ['Từ nào dưới đây là từ ghép chỉ đồ dùng học tập?', 'thước kẻ', ['nhỏ nhắn', 'vuông vức', 'phẳng phiu'], '"Thước" và "kẻ" đều có nghĩa, ghép lại gọi tên đồ dùng học tập → từ ghép.'],
    ['Từ nào dưới đây là từ láy gợi tả dáng vẻ gập ghềnh, khó đi của đường đèo?', 'khúc khuỷu', ['đường đèo', 'vách đá', 'sườn núi'], '"Khúc khuỷu" là từ láy âm đầu "kh" gợi hình dáng quanh co, gập ghềnh.'],
    ['Từ "cây cối" và "chợ búa" trong tiếng Việt hiện đại được xếp vào loại từ nào theo SGK Lớp 4?', 'Từ ghép (ghép tổng hợp)', ['Từ đơn', 'Danh từ riêng', 'Đại từ xưng hô'], 'Theo chương trình Tiếng Việt tiểu học, "cây cối, chợ búa, đường sá, xe cộ" là các từ ghép tổng hợp chỉ chung loại sự vật.'],
    ['Từ nào dưới đây là từ láy gồm ba tiếng?', 'sạch sành sanh', ['nhà văn hóa', 'xe đạp điện', 'đài phát thanh'], '"Sạch sành sanh" là từ láy ba tiếng lặp âm đầu "s" nhấn mạnh mức độ sạch hết hoàn toàn.'],
    ['Trong câu "Đêm trăng thanh, mặt biển lấp lánh ánh bạc.", có mấy từ phức?', '3 từ phức', ['1 từ phức', '2 từ phức', '4 từ phức'], '"Mặt biển" (từ ghép), "lấp lánh" (từ láy), "ánh bạc" (từ ghép) là 3 từ phức trong câu (còn "đêm, trăng, thanh" là các từ đơn).'],
    ['Từ nào dưới đây là từ ghép chỉ phương tiện giao thông?', 'tàu thủy', ['bập bềnh', 'lênh đênh', 'dập dềnh'], '"Tàu thủy" là từ ghép (phân loại tàu chạy dưới nước); ba từ còn lại là từ láy.'],
    ['Từ nào dưới đây là từ láy tả tâm trạng vui mừng rộn rã trong lòng?', 'hân hoan', ['vui mừng', 'hạnh phúc', 'tự hào'], '"Hân hoan" lặp phụ âm đầu "h" là từ láy; còn "vui mừng, hạnh phúc, tự hào" là từ ghép.'],
    ['Từ nào dưới đây là từ ghép gồm hai tiếng đều có nghĩa chỉ tình cảm yêu thương?', 'thương yêu', ['tha thiết', 'dịu dàng', 'ấm áp'], '"Thương" và "yêu" đều có nghĩa độc lập, ghép lại thành từ ghép tổng hợp "thương yêu".'],
    ['Từ nào dưới đây là từ láy gợi tả ánh sáng yếu và chập chờn trong đêm tối?', 'lập lòe', ['đèn dầu', 'ngọn lửa', 'tia chớp'], '"Lập lòe" là từ láy âm đầu "l" tả ánh sáng lúc ẩn lúc hiện như đom đóm.'],
    ['Từ nào dưới đây là từ ghép chỉ người làm công việc nghiên cứu khoa học?', 'nhà nghiên cứu', ['tỉ mẩn', 'cặm cụi', 'miệt mài'], '"Nhà nghiên cứu" là tổ hợp từ ghép định danh nghề nghiệp; ba từ còn lại là từ láy.'],
    ['Trong các từ "hoa hồng, hoa huệ, hoa cúc, hoa mai", các từ này thuộc loại từ nào?', 'Từ ghép', ['Từ láy âm', 'Từ láy vần', 'Từ đơn'], 'Cả bốn từ đều ghép tiếng "hoa" (loại lớn) với tên loài hoa cụ thể nên là từ ghép.'],

    // 4. Dấu câu Lớp 4 cơ bản, câu chủ đề & mở rộng vốn từ Lớp 4 (22 câu)
    ['Dấu câu nào thường đặt ở đầu dòng để đánh dấu lời nói trực tiếp của nhân vật trong đối thoại?', 'Dấu gạch ngang (–)', ['Dấu phẩy (,)', 'Dấu chấm hỏi (?)', 'Dấu ngoặc đơn ()'], 'Trong đoạn đối thoại, dấu gạch ngang đặt đầu dòng báo hiệu lời nói trực tiếp của từng nhân vật.'],
    ['Dấu câu nào dùng để đóng khung phần chú thích, giải thích bổ sung thêm thông tin trong câu (ví dụ năm sinh, địa danh)?', 'Dấu ngoặc đơn ( )', ['Dấu chấm than (!)', 'Dấu chấm hỏi (?)', 'Dấu phẩy (,)'], 'Dấu ngoặc đơn ( ) dùng để tách phần giải thích, chú thích bổ sung cho từ ngữ đứng trước.'],
    ['Khi dẫn tên một bức tranh, một bộ phim hoặc một cuốn sách trong câu văn, ta thường đặt tên đó trong dấu câu nào?', 'Dấu ngoặc kép (" ")', ['Dấu chấm hỏi (?)', 'Dấu chấm than (!)', 'Dấu phẩy (,)'], 'Theo chương trình Lớp 4, dấu ngoặc kép dùng để đánh dấu tên tác phẩm (sách, báo, phim, tranh...) được dẫn trong câu.'],
    ['Câu chủ đề của một đoạn văn thường có vai trò gì?', 'Nêu ý chính, ý bao quát của cả đoạn văn', ['Chỉ dùng để đặt câu hỏi kết thúc bài', 'Liệt kê số trang của quyển vở ghi', 'Thay thế cho nhan đề của toàn bộ cuốn sách'], 'Câu chủ đề giới thiệu nội dung khái quát mà các câu khác trong đoạn sẽ tập trung làm rõ.'],
    ['Từ nào dưới đây thuộc chủ điểm "Nhân hậu – Đoàn kết" ở Lớp 4?', 'đùm bọc', ['đơn độc', 'ích kỉ', 'lạnh nhạt'], '"Đùm bọc" thể hiện tấm lòng nhân ái, che chở giúp đỡ người gặp khó khăn.'],
    ['Từ nào dưới đây thuộc chủ điểm "Trung thực – Tự trọng"?', 'ngay thẳng', ['giấu giếm', 'quanh co', 'dối trá'], '"Ngay thẳng" chỉ phẩm chất trung thực, tôn trọng sự thật và lẽ phải.'],
    ['Từ "tự trọng" trong chủ điểm Lớp 4 được hiểu đúng nhất là gì?', 'Biết coi trọng và giữ gìn phẩm giá, danh dự tốt đẹp của chính mình', ['Tự cho mình là giỏi nhất và coi thường mọi người xung quanh', 'Luôn lo sợ không dám phát biểu bất kì ý kiến nào trên lớp', 'Chỉ làm việc tốt khi có người khác đứng bên cạnh khen thưởng'], '"Tự trọng" là coi trọng danh dự bản thân, tự giác làm điều đúng đắn dù không ai giám sát.'],
    ['Nhóm từ nào dưới đây thuộc chủ điểm "Ý chí – Nghị lực"?', 'kiên trì, bền bỉ, quyết tâm, vượt khó', ['nản lòng, bỏ cuộc, chùn bước, bi quan', 'thướt tha, yểu điệu, lộng lẫy, kiêu sa', 'phẳng lặng, êm đềm, nhàn nhã, thảnh thơi'], '"Kiên trì, bền bỉ, quyết tâm, vượt khó" đều ca ngợi ý chí và nghị lực vươn lên.'],
    ['Trong chủ điểm "Ước mơ", từ ngữ nào mang sắc thái đẹp đẽ, cao cả hướng về điều tốt lành cho cộng đồng?', 'ước mơ cao đẹp (khát vọng)', ['tham vọng ích kỉ', 'ảo tưởng viển vông', 'đòi hỏi vô lí'], 'Ước mơ chân chính, tốt đẹp vì mọi người được gọi là ước mơ cao đẹp hay khát vọng.'],
    ['Trong chủ điểm "Khám phá thế giới" (Du lịch – Thám hiểm), đồ dùng nào không thể thiếu để xác định vị trí và đường đi?', 'bản đồ và la bàn', ['phấn trắng và giẻ lau bảng', 'nồi cơm điện và chổi rơm', 'khung thêu và cuộn chỉ màu'], 'Bản đồ và la bàn là dụng cụ định hướng thiết yếu trong các chuyến du lịch, thám hiểm.'],
    ['Từ "thám hiểm" khác với từ "du lịch" thông thường ở điểm cốt lõi nào?', 'Thám hiểm là thăm dò, tìm hiểu những nơi xa lạ, hiểm trở, ít người biết tới', ['Thám hiểm là đi nghỉ mát ở khách sạn ngay trung tâm thành phố', 'Thám hiểm là đi dạo bộ quanh công viên gần nhà mỗi buổi chiều', 'Thám hiểm không cần chuẩn bị sức khỏe hay kiến thức địa lí'], '"Thám hiểm" gắn với khám phá vùng đất mới đầy thử thách để mở rộng hiểu biết khoa học.'],
    ['Trong chủ điểm "Cái đẹp", từ nào dùng để ca ngợi chủ yếu vẻ đẹp phẩm chất, tâm hồn bên trong của con người?', 'nết na (thùy mị, đôn hậu)', ['lộng lẫy', 'sặc sỡ', 'chói lọi'], '"Nết na, thùy mị, đôn hậu" ca ngợi vẻ đẹp tính nết, tâm hồn con người (khác với "sặc sỡ, lộng lẫy" tả hình thức bên ngoài).'],
    ['Trong chủ điểm "Cái đẹp", từ nào thường dùng để miêu tả vẻ đẹp kì vĩ, tráng lệ của thiên nhiên hoặc công trình lớn?', 'hùng vĩ (tráng lệ)', ['nhỏ nhắn', 'xinh xẻo', 'mũm mĩm'], '"Hùng vĩ, tráng lệ" dùng tả cảnh thiên nhiên rộng lớn hoặc kiến trúc đồ sộ, uy nghiêm.'],
    ['Từ nào dưới đây thuộc nhóm từ miêu tả "Đồ chơi – Trò chơi" dân gian thiếu nhi Việt Nam?', 'ô ăn quan', ['máy vi tính', 'kính hiển vi', 'đèn giao thông'], '"Ô ăn quan" là trò chơi dân gian rèn tư duy tính toán gắn bó với tuổi thơ Việt Nam.'],
    ['Trong chủ điểm "Dũng cảm", từ nào cùng nghĩa với "dũng cảm"?', 'quả cảm (gan dạ, anh dũng)', ['nhút nhát', 'e dè', 'khiếp sợ'], '"Quả cảm, gan dạ, anh dũng" đều là các từ cùng nghĩa với "dũng cảm".'],
    ['Trong câu "Nhà bác học Tô-mát Ê-đi-xơn (1847 – 1931) đã cống hiến hàng ngàn sáng chế cho nhân loại.", dấu ngoặc đơn dùng để làm gì?', 'Chú thích năm sinh và năm mất của nhà bác học Ê-đi-xơn', ['Đánh dấu lời nói trực tiếp của Ê-đi-xơn', 'Báo hiệu kết thúc một câu hỏi khó', 'Ngăn cách chủ ngữ với vị ngữ của câu'], 'Phần "(1847 – 1931)" bổ sung thông tin năm sinh, năm mất của nhân vật được nhắc tới trước đó.'],
    ['Trong câu "Em vừa đọc xong cuốn truyện \'Dế Mèn phiêu lưu kí\' của nhà văn Tô Hoài.", dấu ngoặc đơn hay ngoặc kép được dùng quanh tên truyện?', 'Dấu ngoặc kép (hoặc ngoặc đơn nháy trong câu trích) để đánh dấu tên tác phẩm văn học', ['Dấu chấm hỏi để hỏi tên tác giả', 'Dấu gạch ngang để chia đôi câu văn', 'Dấu chấm than để nêu mệnh lệnh'], 'Tên tác phẩm "Dế Mèn phiêu lưu kí" dẫn trong câu văn được đánh dấu bằng dấu ngoặc kép.'],
    ['Khi viết đơn xin tham gia Câu lạc bộ Sáng tạo kĩ thuật của trường ở Lớp 4, dòng trên cùng của lá đơn bắt buộc là gì?', 'Quốc hiệu và Tiêu ngữ ("Cộng hòa xã hội chủ nghĩa Việt Nam / Độc lập – Tự do – Hạnh phúc")', ['Chữ kí của học sinh làm đơn ở góc trái', 'Danh sách các bạn cùng xóm không học cùng trường', 'Lời cảm ơn đặt trước khi ghi tên đơn'], 'Một lá đơn đúng thể thức luôn mở đầu bằng Quốc hiệu và Tiêu ngữ trình bày trang trọng ở đầu trang.'],
    ['Khi tra một từ trong Từ điển tiếng Việt, bước đầu tiên em cần dựa vào đâu để lật đúng trang?', 'Chữ cái đầu tiên của từ cần tra theo đúng thứ tự bảng chữ cái a, ă, â, b, c...', ['Độ dài ngắn của lời giải thích ở cuối cuốn sách', 'Số lượng hình vẽ minh họa có trên bìa từ điển', 'Đọc tuần tự từng dòng từ trang 1 đến hết quyển'], 'Từ điển sắp xếp mục từ theo thứ tự bảng chữ cái: tìm chữ cái đầu → vần → dấu thanh.'],
    ['Từ nào dưới đây dùng để chỉ người có tinh thần lạc quan, yêu đời ngay cả trong gian khó?', 'lạc quan', ['bi quan', 'chán nản', 'tuyệt vọng'], '"Lạc quan" là thái độ tin tưởng vào tương lai tốt đẹp, không bi lụy trước khó khăn.'],
    ['Trong câu "Nhờ bàn tay khéo léo của nghệ nhân, khối đá thô ráp đã hóa thành bức tượng thanh thoát.", cặp tính từ đối lập miêu tả khối đá trước và sau khi tạc là:', 'thô ráp – thanh thoát', ['bàn tay – nghệ nhân', 'khối đá – bức tượng', 'khéo léo – nghệ nhân'], '"Thô ráp" (chưa gọt giũa) đối lập rõ nét với vẻ "thanh thoát" của bức tượng hoàn chỉnh.'],
    ['Từ nào dưới đây là danh từ chỉ công trình vượt sông tiêu biểu?', 'cầu dây văng', ['vững vàng lắm', 'đang bắc nhịp', 'rất hiện đại'], '"Cầu dây văng" là danh từ/cụm danh từ định danh một loại công trình cầu.']
  ]

  for (const [q, ans, wr, exp] of easyBank) {
    if (col.count('easy') >= TARGET_NEW) break
    col.add('easy', q, ans, wr, exp)
  }

  // ============================================================================
  // MEDIUM — Thông hiểu Lớp 4: Từ ghép tổng hợp vs. phân loại; từ láy âm / vần / cả âm và vần
  // (phân biệt từ ghép trùng âm đầu); xác định Chủ ngữ - Vị ngữ; 5 loại Trạng ngữ; từ điển & viết hoa tổ chức
  // ============================================================================
  const mediumBank: readonly QA[] = [
    // 1. Từ ghép tổng hợp vs. phân loại; từ láy âm / vần / toàn bộ & bẫy từ ghép trùng âm đầu (28 câu)
    ['Từ ghép nào dưới đây là từ ghép TỔNG HỢP (chỉ chung gộp nhiều sự vật cùng loại)?', 'tàu thuyền', ['tàu thủy', 'tàu hỏa', 'tàu ngầm'], '"Tàu thuyền" gộp chung các phương tiện đi trên nước (ghép tổng hợp); còn "tàu thủy, tàu hỏa, tàu ngầm" chỉ từng loại tàu cụ thể (ghép phân loại).'],
    ['Từ ghép nào dưới đây là từ ghép PHÂN LOẠI (tiếng thứ hai thu hẹp, chỉ rõ một loại nhỏ)?', 'bút chì', ['bút thước', 'sách vở', 'giấy bút'], '"Bút chì" chỉ một loại bút cụ thể (ghép phân loại); ba từ kia gộp hai đồ dùng học tập thành nghĩa chung (ghép tổng hợp).'],
    ['Nhóm từ nào dưới đây gồm toàn các từ ghép tổng hợp?', 'ruộng vườn, núi sông, mưa gió', ['hoa hồng, hoa cúc, hoa mai', 'bánh chưng, bánh giầy, bánh tét', 'xe đạp, xe máy, xe buýt'], '"Ruộng vườn, núi sông, mưa gió" đều ghép hai tiếng bình đẳng để chỉ khái niệm bao quát (ghép tổng hợp).'],
    ['Nhóm từ nào dưới đây gồm toàn các từ ghép phân loại?', 'cầu treo, cầu phao, cầu vòm', ['cầu cống, đường sá, nhà cửa', 'bàn ghế, quần áo, chăn màn', 'ông bà, cha mẹ, anh em'], '"Cầu treo, cầu phao, cầu vòm" dùng tiếng sau để phân biệt từng kiểu cầu cụ thể (ghép phân loại).'],
    ['Từ "tươi tốt" tuy có hai tiếng cùng bắt đầu bằng âm "t", nhưng vì sao được xếp là TỪ GHÉP chứ không phải từ láy?', 'Vì cả hai tiếng "tươi" và "tốt" đều có nghĩa thực độc lập, ghép lại bổ sung nghĩa cho nhau', ['Vì hai tiếng mang hai dấu thanh khác nhau', 'Vì từ này chỉ dùng để miêu tả động vật', 'Vì từ này có nhiều hơn bốn chữ cái'], 'Quy tắc vàng Lớp 4: nếu cả hai tiếng đều có nghĩa thực rõ ràng ("tươi" + "tốt") thì dù trùng phụ âm đầu vẫn là TỪ GHÉP!'],
    ['Trong bốn từ cùng lặp âm đầu "b" dưới đây, từ nào là TỪ GHÉP (không phải từ láy)?', 'buôn bán', ['bập bềnh', 'bâng khuâng', 'bỡ ngỡ'], '"Buôn" và "bán" đều là động từ có nghĩa riêng nên "buôn bán" là từ ghép tổng hợp; ba từ còn lại là từ láy.'],
    ['Trong bốn từ cùng bắt đầu bằng âm "m" dưới đây, từ nào là TỪ GHÉP?', 'mặt mũi', ['mênh mông', 'mũm mĩm', 'mộc mạc'], '"Mặt" và "mũi" đều là danh từ chỉ bộ phận khuôn mặt có nghĩa riêng → "mặt mũi" là từ ghép tổng hợp.'],
    ['Trong bốn từ cùng bắt đầu bằng âm "h" dưới đây, từ nào là TỪ GHÉP?', 'học hỏi', ['hối hả', 'hân hoan', 'hấp tấp'], '"Học" và "hỏi" đều là động từ có nghĩa độc lập nên "học hỏi" là từ ghép; ba từ kia là từ láy.'],
    ['Từ láy "liêu xiêu" thuộc kiểu từ láy nào?', 'Từ láy vần (lặp lại phần vần "iêu")', ['Từ láy âm đầu', 'Từ láy cả âm đầu và vần', 'Từ ghép phân loại'], '"Liêu xiêu" có hai phụ âm đầu khác nhau (l / x) nhưng lặp lại nguyên vần "iêu" và thanh ngang → láy vần.'],
    ['Từ láy "thăm thẳm" thuộc kiểu từ láy nào?', 'Từ láy cả âm đầu và vần (chỉ biến đổi dấu thanh)', ['Chỉ láy riêng phần vần', 'Chỉ láy riêng âm cuối', 'Từ ghép tổng hợp'], '"Thăm thẳm" lặp cả âm đầu "th" lẫn vần "ăm", chỉ đổi thanh ngang sang thanh hỏi để tăng sức gợi.'],
    ['Từ láy "đo đỏ" (hoặc "xanh xanh, tim tím") được cấu tạo theo kiểu láy nào và mang sắc thái nghĩa gì?', 'Láy cả âm đầu và vần, biểu thị mức độ màu sắc nhẹ hơn từ gốc ("hơi đỏ")', ['Từ ghép phân loại chỉ màu đỏ sẫm nhất', 'Từ đơn chỉ một loài hoa mùa hè', 'Láy vần biểu thị âm thanh vang dội'], 'Các tính từ láy toàn bộ "đo đỏ, tim tím, xanh xanh" làm giảm nhẹ mức độ màu sắc so với từ đơn "đỏ, tím, xanh".'],
    ['Từ nào dưới đây là từ láy cả âm đầu, vần và dấu thanh (láy hoàn toàn)?', 'ào ào', ['ầm ĩ', 'xào xạc', 'lộp độp'], '"Ào ào" lặp nguyên vẹn cả âm, vần và thanh huyền mô phỏng tiếng gió hoặc nước chảy mạnh.'],
    ['Trong từ láy "nhỏ nhắn", tiếng nào là tiếng gốc có nghĩa và kiểu láy là gì?', 'Tiếng gốc là "nhỏ", thuộc kiểu từ láy âm đầu ("nh")', ['Tiếng gốc là "nhắn", thuộc kiểu từ láy vần', 'Cả hai tiếng đều không có nghĩa nào cả', 'Đây là từ ghép phân loại chỉ kích thước'], '"Nhỏ" có nghĩa gốc, "nhắn" láy lại âm đầu "nh" tạo sắc thái dễ thương, cân đối.'],
    ['Từ ghép "nhà văn" và "thợ điện" thuộc loại từ ghép nào?', 'Từ ghép phân loại', ['Từ ghép tổng hợp', 'Từ láy âm đầu', 'Từ láy vần'], 'Tiếng thứ hai ("văn", "điện") phân loại rõ lĩnh vực chuyên môn của "nhà...", "thợ..." → từ ghép phân loại.'],
    ['Từ ghép "đất nước" và "giang sơn" thuộc loại từ ghép nào?', 'Từ ghép tổng hợp', ['Từ ghép phân loại', 'Từ láy vần', 'Từ đơn'], 'Ghép hai yếu tố bình đẳng ("đất + nước", "giang [sông] + sơn [núi]") để biểu thị nghĩa khái quát Tổ quốc → ghép tổng hợp.'],
    ['Từ nào dưới đây là từ láy VẦN (không lặp phụ âm đầu)?', 'lác đác', ['long lanh', 'rộn ràng', 'vững vàng'], '"Lác đác" có âm đầu khác nhau (l / đ) nhưng lặp hoàn toàn vần "ac" và thanh sắc → từ láy vần.'],
    ['Từ nào dưới đây là từ láy VẦN gợi tả dáng đi hoặc tâm trạng rối rít, luống cuống?', 'bối rối', ['bâng khuâng', 'bập bùng', 'bình tĩnh'], '"Bối rối" có phụ âm đầu khác nhau (b / r), lặp vần "ôi" và dấu sắc → từ láy vần.'],
    ['Trong các từ ghép với tiếng "bánh" sau: "bánh nướng, bánh dẻo, bánh cốm, bánh kẹo", từ nào KHÁC loại cấu tạo nghĩa với ba từ còn lại?', 'bánh kẹo', ['bánh nướng', 'bánh dẻo', 'bánh cốm'], '"Bánh nướng, bánh dẻo, bánh cốm" chỉ từng loại bánh cụ thể (phân loại); riêng "bánh kẹo" gộp chung bánh và kẹo (tổng hợp).'],
    ['Trong các từ sau: "chùa chiền, đền đài, miếu mạo", theo SGK Tiếng Việt 4 các từ này có đặc điểm gì cần lưu ý?', 'Đều là từ ghép tổng hợp (gồm các yếu tố Hán Việt/cổ có nghĩa gần nhau, không phải từ láy)', ['Đều là từ đơn một tiếng', 'Đều là danh từ riêng phải viết hoa', 'Đều là động từ chỉ hoạt động xây dựng'], '"Chiền, đài, mạo" vốn là các yếu tố cổ có nghĩa chỉ nơi thờ tự nên "chùa chiền, đền đài, miếu mạo" là từ ghép tổng hợp.'],
    ['Từ "nóng nực" và "lạnh lẽo" xét theo cấu tạo từ phức thuộc loại nào?', 'Từ láy âm đầu ("n" và "l")', ['Từ ghép phân loại', 'Từ láy vần', 'Từ đơn'], 'Chỉ có tiếng đầu ("nóng", "lạnh") có nghĩa gốc rõ ràng, tiếng sau láy âm đầu để nhấn mạnh cảm giác thời tiết.'],
    ['Trong câu "Con đường ngoằn ngoèo dẫn lên bản nhỏ thanh bình.", từ láy và từ ghép Hán Việt trong câu là:', 'Từ láy: ngoằn ngoèo; Từ ghép: thanh bình', ['Từ láy: con đường; Từ ghép: ngoằn ngoèo', 'Từ láy: bản nhỏ; Từ ghép: ngoằn ngoèo', 'Cả "ngoằn ngoèo" và "thanh bình" đều là từ đơn'], '"Ngoằn ngoèo" là từ láy âm "ng"; "thanh bình" là từ ghép Hán Việt (thanh = trong sáng/yên, bình = yên ổn).'],
    ['Từ ghép nào dưới đây là từ ghép phân loại chỉ một loại cảm xúc vui cụ thể?', 'vui tính', ['vui buồn', 'vui mừng', 'vui sướng'], '"Vui buồn" là ghép tổng hợp hai thái cực; "vui tính" thu hẹp chỉ nét tính cách vui vẻ.'],
    ['Từ nào dưới đây là từ láy toàn bộ có biến đổi phụ âm cuối và thanh điệu để giảm nhẹ mức độ?', 'đèm đẹp', ['bàn bạc', 'học hành', 'sách vở'], 'Từ "đèm đẹp" là từ láy toàn bộ (từ gốc "đẹp", biến đổi phụ âm cuối p → m và thanh điệu chỉ mức độ hơi đẹp); ba từ còn lại đều là từ ghép.'],
    ['Trong bốn từ sau: "cần cù, chăm chỉ, chịu khó, cặm cụi", từ nào là TỪ GHÉP?', 'chịu khó', ['cần cù', 'chăm chỉ', 'cặm cụi'], '"Chịu" và "khó" là hai tiếng khác âm có quan hệ nghĩa trực tiếp → từ ghép; ba từ còn lại là từ láy âm đầu "c / ch".'],
    ['Từ láy nào dưới đây gợi tả âm thanh tiếng lá khô vỡ nhẹ dưới bước chân mùa thu?', 'xào xạc', ['mênh mang', 'thênh thang', 'chót vót'], '"Xào xạc" là từ láy âm đầu "x" gợi tả âm thanh lá cọ xát hoặc lá khô dưới chân.'],
    ['Từ ghép nào dưới đây là từ ghép tổng hợp chỉ chung các công trình giao thông vượt sông, thoát nước?', 'cầu cống', ['cầu treo', 'cầu quay', 'cầu vượt'], '"Cầu cống" gộp chung cầu và cống (ghép tổng hợp); còn "cầu treo, cầu quay, cầu vượt" là ghép phân loại.'],
    ['Từ nào dưới đây là từ láy gợi tả vẻ mặt tươi tắn, rạng ngời sức sống?', 'rạng rỡ', ['khuôn mặt', 'ánh mắt', 'nụ cười'], '"Rạng rỡ" là từ láy âm đầu "r" tả vẻ tươi sáng, rạng ngời.'],
    ['Trong câu "Những cánh buồm nâu phấp phới giữa trùng khơi bao la.", hai từ láy trong câu là:', 'phấp phới, bao la', ['cánh buồm, trùng khơi', 'buồm nâu, giữa', 'những cánh, trùng khơi'], '"Phấp phới" (láy âm "ph") tả cánh buồm bay trước gió; "bao la" gợi không gian rộng mở.'],

    // 2. Xác định Chủ ngữ (CN) và Vị ngữ (VN) trong câu kể Lớp 4 (26 câu)
    ['Trong câu "Những chú chim hải âu trắng muốt đang sải cánh bay trên mặt vịnh.", chủ ngữ của câu là:', 'Những chú chim hải âu trắng muốt', ['đang sải cánh bay trên mặt vịnh', 'chim hải âu', 'trên mặt vịnh'], 'Toàn bộ cụm danh từ "Những chú chim hải âu trắng muốt" nêu đối tượng thực hiện hoạt động bay (chủ ngữ).'],
    ['Trong câu "Ngọn hải đăng cổ kính sừng sững đứng gác nơi mũi đảo tiền tiêu.", vị ngữ của câu là:', 'sừng sững đứng gác nơi mũi đảo tiền tiêu', ['Ngọn hải đăng cổ kính', 'Ngọn hải đăng', 'nơi mũi đảo tiền tiêu'], 'Cụm "sừng sững đứng gác nơi mũi đảo tiền tiêu" nêu trạng thái, hoạt động của chủ ngữ "Ngọn hải đăng cổ kính".'],
    ['Trong câu "Mùa xuân, dòng sông Hương khoác lên mình tấm áo lụa xanh biếc.", chủ ngữ của câu là:', 'dòng sông Hương', ['Mùa xuân', 'Mùa xuân, dòng sông Hương', 'tấm áo lụa xanh biếc'], '"Mùa xuân" là trạng ngữ chỉ thời gian; chủ ngữ thật sự của câu là "dòng sông Hương".'],
    ['Trong câu "Trên công trường cầu mới, các kĩ sư trẻ miệt mài kiểm tra từng mối hàn thép.", vị ngữ là:', 'miệt mài kiểm tra từng mối hàn thép', ['Trên công trường cầu mới', 'các kĩ sư trẻ', 'từng mối hàn thép'], '"Trên công trường cầu mới" là trạng ngữ, "các kĩ sư trẻ" là chủ ngữ, phần còn lại là vị ngữ.'],
    ['Trong câu kể "Ai thế nào?": "Bầu trời sau cơn mưa rào rất quang đãng và mát mẻ.", vị ngữ được tạo thành bởi từ loại/cụm từ nào?', 'Cụm tính từ ("rất quang đãng và mát mẻ")', ['Danh từ riêng chỉ tên địa lí', 'Chỉ gồm một danh từ đơn', 'Trạng ngữ chỉ phương tiện'], 'Trong câu kể "Ai thế nào?", vị ngữ thường do tính từ hoặc cụm tính từ đảm nhiệm.'],
    ['Trong câu kể "Ai là gì?": "Vịnh Hạ Long là di sản thiên nhiên thế giới nổi tiếng của Việt Nam.", vị ngữ bắt đầu từ chữ nào?', 'là di sản thiên nhiên thế giới nổi tiếng của Việt Nam', ['di sản thiên nhiên thế giới', 'Vịnh Hạ Long là', 'của Việt Nam'], 'Trong câu kể "Ai là gì?", vị ngữ nối với chủ ngữ bằng từ "là" + cụm danh từ phía sau.'],
    ['Trong câu "Tiếng suối chảy róc rách hòa cùng tiếng chim rừng líu lo tạo nên bản nhạc ban mai.", chủ ngữ là:', 'Tiếng suối chảy róc rách hòa cùng tiếng chim rừng líu lo', ['Tiếng suối', 'tạo nên bản nhạc ban mai', 'bản nhạc ban mai'], 'Toàn bộ phần trước động từ "tạo nên..." là chủ ngữ ghép nêu hai âm thanh hòa quyện tạo ra bản nhạc.'],
    ['Trong câu "Đoàn thám hiểm vượt đèo cao, băng qua suối xiết rồi dựng trại bên bìa rừng.", câu này có mấy vị ngữ nối tiếp nhau?', '3 cụm vị ngữ chỉ chuỗi hoạt động ("vượt đèo cao", "băng qua suối xiết", "rồi dựng trại bên bìa rừng")', ['Chỉ có 1 động từ đơn duy nhất', 'Không có vị ngữ nào trong câu', 'Có 3 chủ ngữ khác nhau hoàn toàn'], 'Một chủ ngữ "Đoàn thám hiểm" đi với chuỗi 3 hành động liên tiếp làm vị ngữ.'],
    ['Trong câu "Dưới ánh nắng ban mai, những giọt sương đêm còn đọng trên lá cỏ lấp lánh như ngọc.", chủ ngữ là:', 'những giọt sương đêm còn đọng trên lá cỏ', ['Dưới ánh nắng ban mai', 'những giọt sương đêm', 'lấp lánh như ngọc'], 'Sau trạng ngữ "Dưới ánh nắng ban mai,", cả cụm danh từ mở rộng "những giọt sương đêm còn đọng trên lá cỏ" là chủ ngữ; "lấp lánh như ngọc" là vị ngữ.'],
    ['Trong câu "Cây cầu gỗ thông do dân đảo chung sức dựng nên rất vững chãi trước mùa mưa lũ.", vị ngữ của câu là:', 'rất vững chãi trước mùa mưa lũ', ['do dân đảo chung sức dựng nên', 'Cây cầu gỗ thông', 'trước mùa mưa lũ'], 'Cụm "do dân đảo chung sức dựng nên" là định ngữ bổ nghĩa cho "Cây cầu gỗ thông" (chủ ngữ); vị ngữ chính là "rất vững chãi trước mùa mưa lũ".'],
    ['Trong câu "Ông bà, cha mẹ và thầy cô đều mong chúng em trở thành người có ích.", bộ phận chủ ngữ có đặc điểm gì?', 'Chủ ngữ gồm nhiều danh từ đồng chức vụ ghép lại ("Ông bà, cha mẹ và thầy cô")', ['Câu hoàn toàn không có chủ ngữ', 'Chủ ngữ là cụm từ "người có ích" ở cuối câu', 'Chủ ngữ chỉ gồm một từ "Ông"'], 'Ba danh từ "Ông bà, cha mẹ và thầy cô" kết hợp làm chủ ngữ chung cho vị ngữ "đều mong...".'],
    ['Chọn vị ngữ phù hợp để hoàn thành câu kể "Ai là gì?" với chủ ngữ "Tre xanh Việt Nam...":', 'là biểu tượng cho phẩm chất ngay thẳng, kiên cường của dân tộc ta.', ['đang rì rào đón làn gió mát từ dòng sông quê thổi vào.', 'mọc thành lũy dày đặc che mát suốt dọc con đường làng.', 'rất dẻo dai và gắn bó mật thiết với đời sống nhà nông.'], 'Vị ngữ bắt đầu bằng "là biểu tượng..." tạo đúng cấu trúc câu kể "Ai (Cái gì) là gì?".'],
    ['Trong câu "Sau tiếng còi hiệu của trọng tài, hai đội kéo co ghì chặt sợi dây thừng với quyết tâm cao nhất.", chủ ngữ là:', 'hai đội kéo co', ['Sau tiếng còi hiệu của trọng tài', 'tiếng còi hiệu của trọng tài', 'sợi dây thừng'], '"Sau tiếng còi hiệu của trọng tài" là trạng ngữ chỉ thời gian; chủ ngữ là "hai đội kéo co".'],
    ['Trong câu "Hương hoa bưởi tháng Ba thoang thoảng bay khắp ngõ nhỏ làng quê.", vị ngữ của câu là:', 'thoang thoảng bay khắp ngõ nhỏ làng quê', ['Hương hoa bưởi tháng Ba', 'tháng Ba', 'khắp ngõ nhỏ làng quê'], 'Chủ ngữ là "Hương hoa bưởi tháng Ba", phần nêu hoạt động/trạng thái lan tỏa là vị ngữ.'],
    ['Trong câu "Bằng đôi mắt tinh tường, người hoa tiêu già đã phát hiện ra dải đá ngầm từ xa.", chủ ngữ là:', 'người hoa tiêu già', ['Bằng đôi mắt tinh tường', 'đôi mắt tinh tường', 'dải đá ngầm từ xa'], '"Bằng đôi mắt tinh tường" là trạng ngữ chỉ phương tiện; chủ ngữ là "người hoa tiêu già".'],
    ['Trong câu "Lòng nhân hậu và sự trung thực làm nên vẻ đẹp đáng quý nhất của mỗi con người.", vị ngữ là:', 'làm nên vẻ đẹp đáng quý nhất của mỗi con người', ['Lòng nhân hậu', 'Lòng nhân hậu và sự trung thực', 'vẻ đẹp đáng quý nhất'], 'Chủ ngữ là "Lòng nhân hậu và sự trung thực"; vị ngữ bắt đầu từ động từ "làm nên...".'],
    ['Trong câu "Ngoài khơi xa, đoàn tàu kiểm ngư vẫn kiên cường bám biển giữ gìn chủ quyền.", chủ ngữ và vị ngữ được ngăn cách ở vị trí nào?', 'Đoàn tàu kiểm ngư / vẫn kiên cường bám biển giữ gìn chủ quyền', ['Ngoài khơi xa / đoàn tàu kiểm ngư vẫn kiên cường bám biển', 'Đoàn tàu / kiểm ngư vẫn kiên cường bám biển giữ gìn chủ quyền', 'Ngoài khơi xa, đoàn tàu kiểm ngư vẫn kiên cường / bám biển'], 'Trạng ngữ là "Ngoài khơi xa,"; chủ ngữ là "đoàn tàu kiểm ngư"; vị ngữ là "vẫn kiên cường bám biển giữ gìn chủ quyền".'],
    ['Trong câu "Những trang bản thảo viết tay của nhà bác học còn lưu giữ nguyên vẹn trong viện bảo tàng.", chủ ngữ là:', 'Những trang bản thảo viết tay của nhà bác học', ['Những trang bản thảo', 'nhà bác học', 'viện bảo tàng'], 'Toàn bộ cụm danh từ "Những trang bản thảo viết tay của nhà bác học" làm chủ ngữ.'],
    ['Trong câu "Mặt hồ Ba Bể buổi sớm phẳng lặng, trong xanh và mát rượi.", vị ngữ có cấu tạo gồm:', 'Ba tính từ song hành miêu tả đặc điểm ("phẳng lặng, trong xanh và mát rượi")', ['Ba danh từ riêng chỉ tên hồ nước', 'Ba động từ chỉ hoạt động chèo thuyền', 'Một cụm từ bắt đầu bằng chữ "là"'], 'Ba tính từ nối tiếp nhau làm vị ngữ cho câu kể "Cái gì thế nào?".'],
    ['Trong câu "Con chim sẻ nhỏ nhảy nhót trên cành chanh rồi cất tiếng hót lảnh lót.", chủ ngữ là:', 'Con chim sẻ nhỏ', ['cành chanh', 'tiếng hót lảnh lót', 'Con chim sẻ nhỏ nhảy nhót'], '"Con chim sẻ nhỏ" là chủ ngữ thực hiện hai hoạt động "nhảy nhót..." và "cất tiếng hót...".'],
    ['Trong câu "Vì mưa lũ kéo dài, chiếc cầu phao tạm ở bến dưới đã được gia cố thêm dây neo.", chủ ngữ là:', 'chiếc cầu phao tạm ở bến dưới', ['mưa lũ kéo dài', 'Vì mưa lũ kéo dài', 'thêm dây neo'], '"Vì mưa lũ kéo dài" là trạng ngữ chỉ nguyên nhân; chủ ngữ là "chiếc cầu phao tạm ở bến dưới".'],
    ['Trong câu "Ánh đèn từ ngọn hải đăng quét một vệt sáng vàng ấm áp qua màn sương đêm.", vị ngữ là:', 'quét một vệt sáng vàng ấm áp qua màn sương đêm', ['Ánh đèn', 'Ánh đèn từ ngọn hải đăng', 'ngọn hải đăng'], 'Chủ ngữ là "Ánh đèn từ ngọn hải đăng", vị ngữ bắt đầu từ động từ "quét...".'],
    ['Câu nào dưới đây có chủ ngữ đứng sau trạng ngữ chỉ nơi chốn?', 'Giữa đầm nước mênh mông, những đóa sen hồng vươn cao đón nắng hạ.', ['Những đóa sen hồng vươn cao đón nắng hạ giữa đầm nước mênh mông.', 'Sen hồng là loài hoa thanh khiết gắn bó với làng quê Việt Nam.', 'Hương sen mùa hạ thơm ngát cả một vùng đồng chiêm trũng.'], '"Giữa đầm nước mênh mông," là trạng ngữ chỉ nơi chốn đứng đầu câu, tiếp theo mới đến chủ ngữ "những đóa sen hồng".'],
    ['Trong câu "Tập thể lớp 4A là chi đội dẫn đầu phong trào Kế hoạch nhỏ của toàn liên đội.", chủ ngữ là:', 'Tập thể lớp 4A', ['chi đội dẫn đầu', 'phong trào Kế hoạch nhỏ', 'toàn liên đội'], '"Tập thể lớp 4A" đứng trước từ "là" giữ vai trò chủ ngữ của câu kể "Ai là gì?".'],
    ['Trong câu "Cánh rừng nguyên sinh trên đảo Cát Bà che chở cho hàng trăm loài động vật quý hiếm.", vị ngữ là:', 'che chở cho hàng trăm loài động vật quý hiếm', ['Cánh rừng nguyên sinh', 'trên đảo Cát Bà', 'Cánh rừng nguyên sinh trên đảo Cát Bà'], 'Chủ ngữ là cả cụm "Cánh rừng nguyên sinh trên đảo Cát Bà"; vị ngữ là "che chở cho hàng trăm loài động vật quý hiếm".'],
    ['Trong câu "Những hạt phù sa màu mỡ bồi đắp nên đồng bằng châu thổ phì nhiêu.", chủ ngữ của câu là:', 'Những hạt phù sa màu mỡ', ['đồng bằng châu thổ phì nhiêu', 'bồi đắp nên', 'màu mỡ'], '"Những hạt phù sa màu mỡ" là đối tượng thực hiện tác động "bồi đắp nên...".'],

    // 3. Trạng ngữ (thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện) (26 câu)
    ['Trạng ngữ là thành phần phụ của câu thường được ngăn cách với chủ ngữ và vị ngữ bằng dấu câu nào khi đứng ở đầu câu?', 'Dấu phẩy (,)', ['Dấu chấm hỏi (?)', 'Dấu hai chấm (:)', 'Dấu chấm than (!)'], 'Khi đứng đầu câu, trạng ngữ thường được tách với cụm chủ – vị bằng dấu phẩy (,).'],
    ['Trong câu "Dọc hai bên bờ kênh mới đào, hàng dừa xiêm đã bắt đầu trổ buồng sai trĩu.", trạng ngữ chỉ gì?', 'Nơi chốn', ['Thời gian', 'Nguyên nhân', 'Mục đích'], '"Dọc hai bên bờ kênh mới đào" xác định vị trí không gian nên là trạng ngữ chỉ nơi chốn.'],
    ['Trong câu "Từ lúc mặt trời chưa ló rạng, chợ cá ven biển đã nhộn nhịp tiếng nói cười.", trạng ngữ chỉ gì?', 'Thời gian', ['Nơi chốn', 'Phương tiện', 'Mục đích'], 'Cụm "Từ lúc mặt trời chưa ló rạng" xác định thời điểm diễn ra cảnh chợ cá.'],
    ['Trong câu "Nhờ thiết kế khung tam giác chịu lực thông minh, chiếc cầu gỗ vượt qua bài thử tải nặng rất dễ dàng.", trạng ngữ chỉ gì?', 'Nguyên nhân', ['Mục đích', 'Thời gian', 'Nơi chốn'], 'Mở đầu bằng "Nhờ..." giải thích lí do cầu chịu tải tốt nên là trạng ngữ chỉ nguyên nhân.'],
    ['Trong câu "Để bảo tồn rặng san hô quý quanh đảo, ban quản lí đã khoanh vùng phao bảo vệ nghiêm ngặt.", trạng ngữ chỉ gì?', 'Mục đích', ['Nguyên nhân', 'Phương tiện', 'Thời gian'], 'Mở đầu bằng "Để..." nêu mục tiêu hướng tới của hành động nên là trạng ngữ chỉ mục đích.'],
    ['Trong câu "Bằng những thanh tre già dẻo dai, các nghệ nhân đã đan nên chiếc cầu phao vững chắc.", trạng ngữ chỉ gì?', 'Phương tiện', ['Thời gian', 'Nơi chốn', 'Mục đích'], 'Mở đầu bằng "Bằng..." nêu chất liệu/phương tiện thực hiện công việc nên là trạng ngữ chỉ phương tiện.'],
    ['Những quan hệ từ nào thường mở đầu cho trạng ngữ chỉ MỤC ĐÍCH ở Lớp 4?', 'Để, nhằm, vì (vì lợi ích/mục tiêu hướng tới)', ['Tại, ở, trên, dưới, ven', 'Hôm qua, tuần trước, mùa thu', 'Bằng, với (dụng cụ cầm tay)'], 'Trạng ngữ chỉ mục đích thường bắt đầu bằng "Để..., Nhằm..., Vì (Tổ quốc / tương lai)...".'],
    ['Những từ nào thường mở đầu cho trạng ngữ chỉ NGUYÊN NHÂN ở Lớp 4?', 'Vì, do, nhờ, tại (lí do đã có)', ['Để, nhằm, hầu', 'Trên, dưới, giữa, ngoài', 'Sáng nay, năm ngoái, bao giờ'], 'Các từ "Vì, Do, Nhờ, Tại..." nêu lí do/nguyên nhân dẫn tới sự việc ở nồng cốt câu.'],
    ['Trong câu "Với tinh thần đoàn kết một lòng, nhân dân trên đảo đã khắc phục xong hậu quả cơn bão chỉ sau ba ngày.", trạng ngữ "Với tinh thần đoàn kết một lòng" chỉ gì?', 'Phương tiện (cách thức/phẩm chất làm điểm tựa thực hiện hoạt động)', ['Địa điểm cụ thể trên bản đồ', 'Thời điểm bắt đầu cơn bão', 'Tên riêng của hòn đảo'], 'Trạng ngữ mở đầu bằng "Bằng..., Với..." trả lời câu hỏi "Bằng gì? Với cái gì?" là trạng ngữ chỉ phương tiện.'],
    ['Trong câu "Vì tương lai xanh của hòn đảo, chúng em tích cực phân loại rác thải nhựa mỗi ngày.", trạng ngữ "Vì tương lai xanh của hòn đảo" chỉ gì?', 'Mục đích (trả lời câu hỏi "Vì cái gì / Để làm gì?")', ['Thời gian diễn ra buổi học', 'Địa điểm đặt thùng phân loại rác', 'Phương tiện vận chuyển rác thải'], 'Lưu ý phân biệt tinh tế: "Vì mưa to" là nguyên nhân đã xảy ra; còn "Vì tương lai xanh..." hướng tới mục tiêu phía trước nên là trạng ngữ chỉ MỤC ĐÍCH!'],
    ['Trong câu "Do sương mù dày đặc che khuất mặt vịnh, tàu cao tốc phải lùi giờ xuất bến ba mươi phút.", trạng ngữ là bộ phận nào?', 'Do sương mù dày đặc che khuất mặt vịnh', ['tàu cao tốc', 'phải lùi giờ xuất bến', 'ba mươi phút'], '"Do sương mù dày đặc che khuất mặt vịnh" là trạng ngữ chỉ nguyên nhân đứng đầu câu.'],
    ['Trong câu "Giữa khoảng sân gạch đỏ trước nhà, ông nội bày hai chậu cúc đại đóa vàng rực.", trạng ngữ trả lời cho câu hỏi nào?', 'Ở đâu?', ['Khi nào?', 'Vì sao?', 'Để làm gì?'], '"Giữa khoảng sân gạch đỏ trước nhà" là trạng ngữ chỉ nơi chốn nên trả lời câu hỏi "Ở đâu?".'],
    ['Trong câu "Mỗi độ tháng Tư về, hoa loa kèn trắng tinh khôi lại ngập tràn trên các con phố Hà Nội.", trạng ngữ chỉ thời gian là:', 'Mỗi độ tháng Tư về', ['hoa loa kèn trắng tinh khôi', 'trên các con phố Hà Nội', 'lại ngập tràn'], '"Mỗi độ tháng Tư về" đứng đầu câu bổ sung thông tin thời gian định kì hằng năm.'],
    ['Chọn trạng ngữ chỉ PHƯƠNG TIỆN phù hợp để điền vào đầu câu: "..., nhà thiên văn học có thể quan sát rõ các hố thiên thạch trên bề mặt Mặt Trăng."', 'Bằng chiếc kính thiên văn khúc xạ cỡ lớn', ['Vào những đêm rằm trời không gợn mây', 'Trên đỉnh đài quan sát cao hơn mực nước biển', 'Để lập bản đồ bề mặt của Mặt Trăng'], '"Bằng chiếc kính thiên văn..." nêu công cụ/phương tiện quan sát.'],
    ['Chọn trạng ngữ chỉ NGUYÊN NHÂN phù hợp để điền vào đầu câu: "..., cây lúa vùng đồng chiêm vẫn vươn lên xanh tốt."', 'Nhờ nguồn nước ngọt dẫn từ con kênh mới mở', ['Để kịp thu hoạch trước mùa mưa bão tháng Tám', 'Trên khắp những cánh đồng thẳng cánh cò bay', 'Vào vụ mùa bội thu của năm ngoái'], '"Nhờ nguồn nước ngọt..." nêu nguyên nhân giúp cây lúa xanh tốt.'],
    ['Chọn trạng ngữ chỉ MỤC ĐÍCH phù hợp để điền vào đầu câu: "..., em luôn ghi chép sổ tay từ vựng và đọc sách mỗi tối."', 'Để mở rộng vốn từ và viết văn giàu hình ảnh hơn', ['Nhờ cô giáo hướng dẫn cách chọn sách thiếu nhi hay', 'Bên chiếc bàn gỗ nhỏ đặt cạnh khung cửa sổ', 'Từ đầu năm học lớp Bốn đến nay'], '"Để mở rộng vốn từ..." chỉ mục tiêu rèn luyện của việc đọc sách, ghi sổ tay.'],
    ['Trong câu "Trên đỉnh đèo Hải Vân, vào những buổi sớm tinh mơ, mây trắng bồng bềnh vờn quanh vách núi.", câu có mấy trạng ngữ?', '2 trạng ngữ: 1 trạng ngữ chỉ nơi chốn và 1 trạng ngữ chỉ thời gian', ['Chỉ có 1 trạng ngữ chỉ nguyên nhân', 'Không có trạng ngữ nào mà có 2 chủ ngữ', 'Có 3 trạng ngữ chỉ phương tiện'], '"Trên đỉnh đèo Hải Vân" (nơi chốn) và "vào những buổi sớm tinh mơ" (thời gian) là hai trạng ngữ liên tiếp.'],
    ['Trong câu "Bằng giọng kể trầm bổng truyền cảm, cô hướng dẫn viên đưa cả đoàn ngược dòng lịch sử Bạch Đằng.", trạng ngữ là:', 'Bằng giọng kể trầm bổng truyền cảm', ['cô hướng dẫn viên', 'cả đoàn', 'lịch sử Bạch Đằng'], '"Bằng giọng kể trầm bổng truyền cảm" là trạng ngữ chỉ phương tiện.'],
    ['Trong câu "Nhằm khuyến khích học sinh rèn luyện thể thao, nhà trường tổ chức giải bơi lội mùa hè.", trạng ngữ chỉ gì?', 'Mục đích', ['Nguyên nhân', 'Thời gian', 'Nơi chốn'], 'Từ "Nhằm..." mở đầu trạng ngữ chỉ mục đích của việc tổ chức giải bơi.'],
    ['Trong câu "Tại xưởng mộc đầu đảo, suốt từ sáng tới chiều, tiếng cưa xẻ gỗ vang lên rộn rã.", hai trạng ngữ lần lượt thuộc loại nào?', 'Nơi chốn và Thời gian', ['Nguyên nhân và Mục đích', 'Phương tiện và Nguyên nhân', 'Thời gian và Mục đích'], 'Trạng ngữ 1 mở đầu bằng "Tại..." (nơi chốn), trạng ngữ 2 nêu khoảng thời gian "suốt từ sáng tới chiều".'],
    ['Trong câu "Chim én bay về phương Nam tránh rét khi gió mùa đông bắc tràn về.", bộ phận "khi gió mùa đông bắc tràn về" đứng cuối câu bổ sung ý nghĩa gì?', 'Thời gian diễn ra sự việc', ['Phương tiện bay của chim én', 'Tên riêng của loài chim', 'Chủ ngữ chính của câu'], 'Trạng ngữ chỉ thời gian ("khi gió mùa đông bắc tràn về") có thể đặt ở đầu câu hoặc cuối câu.'],
    ['Trong câu "Nhờ có rặng đước ven biển chắn sóng, bờ đất xóm chài không còn bị sạt lở mỗi mùa triều cường.", trạng ngữ trả lời câu hỏi nào?', 'Vì sao?', ['Để làm gì?', 'Bằng gì?', 'Ở đâu?'], '"Nhờ có rặng đước ven biển chắn sóng" là trạng ngữ chỉ nguyên nhân → trả lời câu hỏi "Vì sao?".'],
    ['Trong câu "Dưới đáy vịnh Nha Trang, những rạn san hô đa sắc màu tỏa sáng lung linh dưới tia nắng xuyên qua làn nước.", trạng ngữ đứng đầu câu là:', 'Dưới đáy vịnh Nha Trang', ['những rạn san hô đa sắc màu', 'dưới tia nắng', 'làn nước'], '"Dưới đáy vịnh Nha Trang" đứng đầu câu trước dấu phẩy là trạng ngữ chỉ nơi chốn.'],
    ['Trong câu "Để chuyến tàu ra đảo đúng lịch trình, các thủy thủ đã kiểm tra máy móc kĩ lưỡng từ đêm hôm trước.", trạng ngữ đầu câu chỉ gì?', 'Mục đích', ['Nơi chốn', 'Phương tiện', 'Nguyên nhân'], '"Để chuyến tàu ra đảo đúng lịch trình" là trạng ngữ chỉ mục đích.'],
    ['Trong câu "Bằng compa và thước thẳng, Minh vẽ hình thoi cân đối ngay trên giấy kẻ ô vuông.", trạng ngữ chỉ phương tiện là:', 'Bằng compa và thước thẳng', ['Minh', 'hình thoi cân đối', 'trên giấy kẻ ô vuông'], '"Bằng compa và thước thẳng" nêu dụng cụ học tập dùng để vẽ hình.'],
    ['Thêm trạng ngữ vào câu văn có tác dụng chính là gì?', 'Xác định rõ hoàn cảnh (thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện) và giúp liên kết các câu mạch lạc hơn', ['Thay thế hoàn toàn cho cả chủ ngữ và vị ngữ của câu', 'Biến mọi câu kể thành câu hỏi bắt buộc có dấu chấm hỏi', 'Làm câu văn mất đi ý nghĩa chính của hành động'], 'Trạng ngữ bổ sung thông tin hoàn cảnh cụ thể cho sự việc và góp phần nối kết mạch văn giữa các câu.'],

    // 4. Chọn từ đúng sắc thái nghĩa, viết hoa tổ chức/nước ngoài & kỹ năng văn bản Lớp 4 (20 câu)
    ['Trong ba từ cùng chỉ ước muốn: "ước mơ, ước ao, tham lam", từ nào mang nghĩa XẤU (tiêu cực)?', 'tham lam', ['ước mơ', 'ước ao', 'mong ước'], '"Tham lam" chỉ lòng ham muốn quá độ, ích kỉ cho riêng mình (nghĩa tiêu cực); các từ kia mang nghĩa đẹp.'],
    ['Trong các từ cùng chỉ ý chí: "kiên định, kiên trì, ngoan cố", từ nào mang sắc thái PHÊ PHÁN (tiêu cực) không dùng để khen?', 'ngoan cố', ['kiên định', 'kiên trì', 'bền chí'], '"Ngoan cố" chỉ thái độ bướng bỉnh giữ điều sai trái không chịu sửa (tiêu cực); còn "kiên định, kiên trì" là ca ngợi.'],
    ['Cách viết hoa tên cơ quan nào sau đây ĐÚNG quy tắc chính tả Lớp 4?', 'Bộ Giáo dục và Đào tạo', ['Bộ giáo dục và đào tạo', 'bộ Giáo Dục Và Đào Tạo', 'Bộ Giáo Dục và đào tạo'], 'Tên cơ quan nhiều bộ phận viết hoa chữ cái đầu của tiếng đầu mỗi bộ phận: Bộ (1) Giáo dục (2) và Đào tạo (3).'],
    ['Cách viết hoa tên địa danh nước ngoài nào sau đây ĐÚNG quy tắc phiên âm tiếng Việt ở Tiểu học?', 'Mát-xcơ-va', ['Mát-Xcơ-Va', 'mát-xcơ-va', 'Mát-xcơ-Va'], 'Một bộ phận gồm nhiều âm tiết nối bằng gạch ngang chỉ viết hoa chữ cái đầu của âm tiết thứ nhất: Mát-xcơ-va.'],
    ['Cách viết tên dãy núi cao nhất thế giới nào sau đây đúng quy tắc phiên âm SGK Lớp 4?', 'Hi-ma-lay-a', ['Hi-Ma-Lay-A', 'hi-ma-lay-a', 'Hi-ma-Lay-a'], 'Tên riêng phiên âm nối gạch ngang trong cùng một bộ phận chỉ viết hoa chữ cái đầu tiên: Hi-ma-lay-a.'],
    ['Điền từ thích hợp nhất vào câu: "Trước sóng to gió lớn, người thuyền trưởng vẫn giữ tay lái thật ... để đưa tàu cập cảng."', 'vững vàng', ['mềm mỏng', 'nhẹ nhõm', 'thướt tha'], '"Vững vàng" diễn tả sự chắc chắn, bình tĩnh làm chủ tay lái trước sóng gió.'],
    ['Điền từ thích hợp nhất vào câu: "Bức tranh thêu tay phố cổ Hội An đẹp một cách ... và hài hòa từng đường kim mũi chỉ."', 'tinh tế', ['hùng vĩ', 'đồ sộ', 'dữ dội'], 'Với tác phẩm thêu tay tỉ mỉ từng mũi chỉ, tính từ "tinh tế" phù hợp nhất (còn "hùng vĩ, đồ sộ" dùng cho núi non, công trình lớn).'],
    ['Trong các từ cùng chỉ hoạt động nhìn: "nhìn, liếc, ngắm, trừng", từ nào thể hiện việc nhìn chăm chú và thưởng thức vẻ đẹp của sự vật?', 'ngắm', ['liếc', 'trừng', 'nhòm'], '"Ngắm" (ngắm trăng, ngắm hoa) mang sắc thái nhìn lâu với tâm thế say mê thưởng thức cái đẹp.'],
    ['Trong các từ cùng chỉ hoạt động mang vật đi: "vác, xách, bế, kẹp", từ nào dùng đúng cho hành động nâng em bé trên vòng tay?', 'bế (ẵm)', ['vác', 'xách', 'kẹp'], '"Bế / ẵm" dùng cho việc ôm nâng em nhỏ bằng hai tay đầy âu yếm.'],
    ['Cách viết tên Huân chương cao quý nào sau đây đúng quy tắc viết hoa Lớp 4?', 'Huân chương Sao Vàng', ['huân chương sao vàng', 'Huân Chương sao Vàng', 'huân chương Sao vàng'], 'Viết hoa chữ cái đầu của danh từ chung chỉ danh hiệu/huân chương và tên riêng của huân chương: Huân chương Sao Vàng.'],
    ['Trong bài văn miêu tả cây cối Lớp 4, hai trình tự miêu tả phổ biến nhất ở phần thân bài là gì?', 'Tả từng bộ phận của cây hoặc tả từng thời kì phát triển của cây', ['Chỉ đếm số lá rụng dưới gốc cây theo từng phút', 'Chỉ kể tên các cửa hàng bán giống cây trong tỉnh', 'Chỉ chép các bài thơ lục bát nói về loài cây khác'], 'SGK Tiếng Việt 4 hướng dẫn tả cây cối theo từng bộ phận (gốc, thân, cành, lá, hoa, quả) hoặc theo từng mùa/thời kì phát triển.'],
    ['Trong bài văn miêu tả con vật Lớp 4, phần thân bài thường tập trung miêu tả hai phương diện chính nào?', 'Đặc điểm hình dáng (ngoại hình) và hoạt động, thói quen sinh hoạt của con vật', ['Giá bán con vật ở các khu chợ khác nhau', 'Cách chế biến thức ăn công nghiệp trong nhà máy', 'Lịch sử xây dựng các vườn thú trên thế giới'], 'Tả con vật đẹp và sinh động cần kết hợp tả ngoại hình tiêu biểu với hoạt động, thói quen ngộ nghĩnh của nó.'],
    ['Khi tóm tắt một câu chuyện đã đọc ở Lớp 4, yêu cầu quan trọng nhất là gì?', 'Nêu ngắn gọn, đúng trình tự các sự việc chính của cốt truyện bằng lời văn của mình', ['Chép lại nguyên văn toàn bộ các lời đối thoại dài trong truyện', 'Tự bịa thêm nhân vật mới làm thay đổi hoàn toàn kết thúc truyện', 'Chỉ ghi lại một câu đầu tiên và một câu cuối cùng của truyện'], 'Tóm tắt truyện là lược bỏ chi tiết phụ, giữ đúng chuỗi sự việc chính và ý nghĩa cốt lõi của truyện.'],
    ['Trong các từ sau: "ngoan cường, bất khuất, hiên ngang, yếu đuối", từ nào KHÔNG cùng nhóm nghĩa với ba từ còn lại?', 'yếu đuối', ['ngoan cường', 'bất khuất', 'hiên ngang'], '"Ngoan cường, bất khuất, hiên ngang" đều ca ngợi khí phách dũng cảm kiên cường; "yếu đuối" mang nghĩa ngược lại.'],
    ['Từ "lạc hậu" trái nghĩa trực tiếp với từ nào dưới đây trong chủ điểm Khám phá & Sáng tạo?', 'tiên tiến (hiện đại)', ['cũ kĩ', 'chậm trễ', 'thô sơ'], '"Tiên tiến / hiện đại" là từ trái nghĩa chuẩn xác với "lạc hậu".'],
    ['Trong câu "Đôi mắt của bé sáng long lanh như hai giọt sương mai.", tính từ "long lanh" gợi tả đặc điểm gì?', 'Ánh sáng trong suốt, phản chiếu lấp lánh và sinh động', ['Màu tối mờ đục không nhìn rõ mọi vật', 'Kích thước khổng lồ bao trùm cả bầu trời', 'Âm thanh vang vọng từ vách núi xa'], '"Long lanh" là tính từ từ láy chuyên tả vẻ trong trẻo, ánh sáng rung rinh của mắt sáng hoặc giọt nước.'],
    ['Khi thuật lại một sự việc em đã chứng kiến hoặc tham gia (ví dụ Ngày hội Trồng cây), người viết nên xưng hô ở ngôi nào và sắp xếp ý ra sao?', 'Xưng "em / tôi / chúng em" và kể theo trình tự thời gian: mở đầu → diễn biến chính → kết thúc & cảm nghĩ', ['Không nêu bất kì hoạt động nào mà chỉ chép bảng điểm học kì', 'Kể kết thúc trước rồi dừng luôn không nói sự việc diễn ra thế nào', 'Chỉ liệt kê danh sách dụng cụ mà không có người nào tham gia'], 'Bài văn thuật việc cá nhân tham gia dùng ngôi kể trực tiếp ("em / chúng em") theo trình tự thời gian rõ ràng.'],
    ['Cách viết tên tổ chức quốc tế vì trẻ em nào dưới đây đúng quy tắc viết hoa tên tổ chức?', 'Quỹ Nhi đồng Liên hợp quốc', ['quỹ nhi đồng liên hợp quốc', 'Quỹ nhi Đồng liên Hợp Quốc', 'quỹ Nhi đồng liên hợp Quốc'], 'Viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên tổ chức: Quỹ (1) Nhi đồng (2) Liên hợp quốc (3).'],
    ['Trong các từ ghép phân loại sau: "xanh biếc, xanh rì, xanh xao, xanh mướt", từ nào thường dùng riêng để tả nước da người mới ốm dậy?', 'xanh xao', ['xanh biếc', 'xanh rì', 'xanh mướt'], '"Xanh xao" tả sắc mặt nhợt nhạt, thiếu sức sống; còn "xanh biếc" tả trời/nước, "xanh rì, xanh mướt" tả cây cỏ.'],
    ['Trong câu "Cây sồi già sừng sững đứng giữa cánh đồng tuyết trắng như một tráng sĩ bất khuất.", từ Hán Việt "tráng sĩ" có nghĩa là gì?', 'Người có sức lực cường tráng, chí khí mạnh mẽ, dũng cảm', ['Người chuyên vẽ bản đồ đường biển trên giấy', 'Người buôn bán hàng hóa nhỏ ở chợ quê', 'Em bé mới chập chững tập đi những bước đầu'], '"Tráng sĩ" (tráng = mạnh mẽ, cường tráng; sĩ = người có chí khí) chỉ người anh hùng khỏe mạnh, giàu dũng khí.']
  ]

  for (const [q, ans, wr, exp] of mediumBank) {
    if (col.count('medium') >= TARGET_NEW) break
    col.add('medium', q, ans, wr, exp)
  }

  // ============================================================================
  // HARD — Vận dụng Lớp 4: Phân tích cấu trúc câu phức tạp (nhiều trạng ngữ, cụm C-V dài,
  // sửa câu lỗi); phân biệt công dụng dấu gạch ngang & ngoặc kép; tục ngữ - ca dao Lớp 4;
  // cảm thụ văn học & bố cục đoạn văn miêu tả/thuật việc
  // ============================================================================
  const hardBank: readonly QA[] = [
    // 1. Phân tích câu có cấu trúc mở rộng & sửa lỗi câu Lớp 4 (26 câu)
    [
      'Phân tích cấu tạo của câu: "Sáng sớm nay, trên bến cảng Sông Hàn, nhờ thời tiết nắng đẹp, đoàn thuyền du lịch xuất bến rất thuận lợi." Câu trên có các thành phần phụ nào đứng trước chủ ngữ?',
      '3 trạng ngữ liên tiếp: thời gian ("Sáng sớm nay"), nơi chốn ("trên bến cảng Sông Hàn"), nguyên nhân ("nhờ thời tiết nắng đẹp")',
      [
        '3 chủ ngữ khác nhau cùng thực hiện hành động xuất bến',
        '2 trạng ngữ chỉ phương tiện và 1 vị ngữ phụ đứng đầu câu',
        'Chỉ có 1 trạng ngữ duy nhất, còn lại đều là vị ngữ của câu'
      ],
      'Ba cụm trước chủ ngữ "đoàn thuyền du lịch" lần lượt trả lời cho "Khi nào?", "Ở đâu?" và "Vì sao?".'
    ],
    [
      'So sánh hai câu:\n(1) "Trên mặt hồ phẳng lặng, chiếc thuyền nan lướt nhẹ."\n(2) "Mặt hồ phẳng lặng in bóng những rặng liễu xanh."\nCụm từ liên quan đến "mặt hồ" ở hai câu giữ chức vụ ngữ pháp khác nhau thế nào?',
      'Ở câu (1) "Trên mặt hồ phẳng lặng" là trạng ngữ chỉ nơi chốn; ở câu (2) "Mặt hồ phẳng lặng" là chủ ngữ của câu',
      [
        'Ở cả hai câu, cụm từ về "mặt hồ" đều là trạng ngữ chỉ nơi chốn',
        'Ở cả hai câu, cụm từ về "mặt hồ" đều là vị ngữ chính',
        'Ở câu (1) là vị ngữ, còn ở câu (2) là trạng ngữ chỉ thời gian'
      ],
      'Có giới từ "Trên..." + dấu phẩy ở câu (1) làm trạng ngữ nơi chốn; bỏ giới từ ở câu (2) thì "Mặt hồ phẳng lặng" trực tiếp làm chủ ngữ cho động từ "in bóng".'
    ],
    [
      'Câu "Qua câu chuyện \'Người ăn xin\', cho chúng ta thấy tấm lòng nhân hậu sưởi ấm tình người." mắc lỗi ngữ pháp nào rất hay gặp ở học sinh Lớp 4?',
      'Câu thiếu chủ ngữ (do nhầm trạng ngữ "Qua câu chuyện..." là chủ ngữ rồi thêm từ "cho" làm mất chủ thể)',
      [
        'Câu thiếu hoàn toàn dấu chấm ở cuối dòng văn bản',
        'Câu dùng thừa ba tính từ chỉ màu sắc không cần thiết',
        'Câu viết sai tên riêng của tác phẩm văn học trong ngoặc'
      ],
      'Lỗi kinh điển: "Qua..., cho chúng ta thấy..." thiếu chủ ngữ! Sửa đúng: bỏ "Qua" ("Câu chuyện... cho chúng ta thấy...") hoặc bỏ "cho" ("Qua câu chuyện..., chúng ta thấy...").'
    ],
    [
      'Cách sửa nào dưới đây khắc phục ĐÚNG lỗi thiếu thành phần chính trong câu: "Với chiếc cầu gỗ mới bắc qua suối Mơ, đã giúp các em nhỏ đi học an toàn mùa mưa."?',
      'Bỏ từ "Với" và dấu phẩy: "Chiếc cầu gỗ mới bắc qua suối Mơ đã giúp các em nhỏ đi học an toàn mùa mưa." (hoặc sửa vế sau có chủ ngữ riêng)',
      [
        'Giữ nguyên chữ "Với" và xóa bỏ luôn phần "đã giúp các em nhỏ đi học an toàn"',
        'Đổi dấu chấm cuối câu thành dấu chấm hỏi mà giữ nguyên mọi từ',
        'Thêm chữ "Bởi vì" vào trước chữ "Với" để câu có hai trạng ngữ'
      ],
      'Khi bỏ giới từ "Với" và dấu phẩy, cụm danh từ "Chiếc cầu gỗ mới bắc qua suối Mơ" trở thành chủ ngữ hợp thức cho vị ngữ "đã giúp...".'
    ],
    [
      'Trong câu "Những hạt mưa xuân mỏng manh, ấm áp rơi nhẹ xuống luống rau cải non, đánh thức từng mầm lá xanh mướt.", xác định đúng ranh giới giữa Chủ ngữ và Vị ngữ:',
      'Chủ ngữ: "Những hạt mưa xuân mỏng manh, ấm áp" / Vị ngữ: "rơi nhẹ xuống luống rau cải non, đánh thức từng mầm lá xanh mướt"',
      [
        'Chủ ngữ: "Những hạt mưa xuân" / Vị ngữ: "mỏng manh, ấm áp rơi nhẹ xuống luống rau"',
        'Chủ ngữ: "Những hạt mưa xuân mỏng manh, ấm áp rơi nhẹ xuống luống rau cải non" / Vị ngữ: "đánh thức từng mầm lá"',
        'Trạng ngữ: "Những hạt mưa xuân mỏng manh" / Chủ ngữ: "luống rau cải non"'
      ],
      'Hai tính từ "mỏng manh, ấm áp" là định ngữ bổ nghĩa cho danh từ "hạt mưa xuân" trong cụm chủ ngữ; phần vị ngữ bắt đầu từ động từ "rơi nhẹ...".'
    ],
    [
      'Phát hiện lỗi cấu tạo trong dòng chữ: "Những bông hoa hướng dương rực rỡ sắc vàng đang vươn mình về phía mặt trời buổi sớm." — Dòng này đã là câu hoàn chỉnh chưa?',
      'Đã là câu hoàn chỉnh: Chủ ngữ là "Những bông hoa hướng dương rực rỡ sắc vàng", Vị ngữ là "đang vươn mình về phía mặt trời buổi sớm"',
      [
        'Chưa thành câu vì hoàn toàn không có động từ làm vị ngữ',
        'Chưa thành câu vì thiếu chủ ngữ chỉ có trạng ngữ nơi chốn',
        'Bị thừa hai chủ ngữ đứng chèn vào sau dấu chấm hỏi'
      ],
      'Từ "đang" đánh dấu rõ phần vị ngữ "đang vươn mình về phía mặt trời buổi sớm", câu hoàn toàn chuẩn ngữ pháp.'
    ],
    [
      'Trái lại, dòng chữ nào dưới đây CHƯA thành câu hoàn chỉnh (mới chỉ là một cụm danh từ được mở rộng dài)?',
      'Những chiếc thuyền buồm nâu chở đầy ắp cá tôm lấp lánh ánh bạc sau chuyến ra khơi dài ngày.',
      [
        'Những chiếc thuyền buồm nâu chở đầy ắp cá tôm đang rẽ sóng tiến vào bến cảng.',
        'Sau chuyến ra khơi dài ngày, những chiếc thuyền buồm nâu đều đầy ắp cá tôm.',
        'Đoàn thuyền buồm nâu trở về bến cảng với khoang tàu đầy ắp cá tôm tươi rói.'
      ],
      'Trong "Những chiếc thuyền buồm nâu chở đầy ắp cá tôm lấp lánh ánh bạc sau chuyến ra khơi dài ngày.", phần "chở đầy ắp..." chỉ là định ngữ xác định chiếc thuyền nào, chưa có vị ngữ chính báo thuyền ấy làm gì/ra sao!'
    ],
    [
      'Trong câu "Từ trong vòm lá xanh um, vang lên tiếng hót trong trẻo của chim họa mi.", trật tự thành phần chính có điểm gì đặc biệt?',
      'Đảo vị ngữ ("vang lên") lên trước chủ ngữ ("tiếng hót trong trẻo của chim họa mi") để nhấn mạnh âm thanh bất ngờ',
      [
        'Câu không có chủ ngữ và cũng không có trạng ngữ chỉ nơi chốn',
        '"Từ trong vòm lá xanh um" là chủ ngữ chính của động từ "vang lên"',
        '"Chim họa mi" là trạng ngữ chỉ mục đích đứng ở cuối câu'
      ],
      'Sau trạng ngữ "Từ trong vòm lá xanh um,", câu đảo động từ vị ngữ "vang lên" ra trước chủ ngữ "tiếng hót trong trẻo của chim họa mi" nhằm nhấn mạnh tiếng hót.'
    ],
    [
      'Trong câu "Nhờ bàn tay chăm sóc tận tụy của bác làm vườn, mảnh đất sỏi đá cằn cỗi năm xưa nay đã hóa thành vườn cam trĩu quả.", từ loại của từ "cằn cỗi" và từ "trĩu" là gì?',
      'Cả hai đều là tính từ miêu tả sự thay đổi đối lập kỳ diệu của mảnh vườn nhờ sức lao động',
      [
        'Cả hai đều là danh từ riêng chỉ tên giống cây ăn quả',
        '"Cằn cỗi" là động từ chỉ hành động, còn "trĩu" là danh từ đơn vị',
        'Cả hai đều là quan hệ từ mở đầu trạng ngữ chỉ mục đích'
      ],
      '"Cằn cỗi" (khô kiệt dinh dưỡng) và "trĩu" (nặng cành vì sai quả) là hai tính từ tạo thế đối lập tôn vinh bàn tay lao động.'
    ],
    [
      'Xác định từ loại của từ "mơ ước" trong hai câu sau:\n(1) "Chúng em luôn mơ ước xây dựng những cây cầu thông minh vượt biển."\n(2) "Những mơ ước tuổi thơ luôn trong sáng và đẹp đẽ."',
      'Ở câu (1) "mơ ước" là động từ (đi sau "luôn"); ở câu (2) "mơ ước" chuyển thành danh từ (đi sau từ chỉ lượng "Những" làm chủ ngữ)',
      [
        'Ở cả hai câu "mơ ước" đều là tính từ chỉ màu sắc',
        'Ở câu (1) là danh từ riêng, còn ở câu (2) là trạng ngữ thời gian',
        'Ở câu (1) là tính từ, còn ở câu (2) là động từ chỉ hoạt động tay chân'
      ],
      'Hiện tượng chuyển loại linh hoạt trong tiếng Việt Lớp 4: đứng sau "đã/đang/luôn" là động từ; đứng sau "những/các/niềm" làm chủ ngữ là danh từ!'
    ],
    [
      'Xác định từ loại của từ "kỉ niệm" trong hai câu:\n(1) "Bức ảnh này là một kỉ niệm đẹp của lớp 4B."\n(2) "Toàn trường long trọng kỉ niệm ngày Nhà giáo Việt Nam."',
      'Câu (1): danh từ (đi sau "một"); Câu (2): động từ (đi sau "long trọng", chỉ hoạt động tổ chức lễ nhớ ơn)',
      [
        'Cả hai câu đều là tính từ chỉ đặc điểm hình dáng bức ảnh',
        'Câu (1): động từ; Câu (2): danh từ chỉ đơn vị đo lường',
        'Cả hai câu đều là từ láy âm đầu "k" không phân biệt từ loại'
      ],
      '"Một kỉ niệm đẹp" là cụm danh từ; còn "long trọng kỉ niệm..." là cụm động từ chỉ hoạt động.'
    ],
    [
      'Câu nào dưới đây dùng từ "bàn" với tư cách là ĐỘNG TỪ (không phải danh từ chỉ đồ vật)?',
      'Cả nhóm đang sôi nổi bàn cách gia cố trụ cầu gỗ cho vững hơn.',
      [
        'Trên chiếc bàn gỗ thông có trải sẵn tờ bản vẽ kĩ thuật lớn.',
        'Tổ trực nhật kê lại bốn dãy bàn học thẳng tắp theo vạch gạch.',
        'Mỗi bàn trong phòng thí nghiệm đều được trang bị một kính lúp.'
      ],
      '"Bàn" (bàn bạc, thảo luận) đi sau phó từ "đang sôi nổi" là động từ; ba câu còn lại "bàn" là danh từ chỉ đồ gỗ.'
    ],
    [
      'Trong câu "Mặc dù cơn giông kéo đến bất ngờ, nhờ đã chằng buộc dây neo từ trước, những chiếc thuyền câu vẫn an toàn trong vũng vịnh.", cụm "nhờ đã chằng buộc dây neo từ trước" giữ chức vụ gì?',
      'Trạng ngữ chỉ nguyên nhân giải thích vì sao thuyền vẫn an toàn giữa cơn giông',
      [
        'Chủ ngữ chính của động từ "kéo đến bất ngờ"',
        'Vị ngữ chính của câu kể "Ai là gì?"',
        'Trạng ngữ chỉ địa điểm neo đậu của đoàn tàu lớn'
      ],
      'Cụm "nhờ đã chằng buộc dây neo từ trước" bổ sung nguyên nhân trực tiếp đảm bảo an toàn cho những chiếc thuyền câu.'
    ],
    [
      'Chọn câu viết ĐÚNG ngữ pháp và logic nghĩa khi kết hợp trạng ngữ chỉ mục đích với chủ ngữ của câu:',
      'Để bài thuyết trình về biển đảo thêm sinh động, nhóm em đã sưu tầm nhiều tranh ảnh tư liệu quý.',
      [
        'Để bài thuyết trình về biển đảo thêm sinh động, những bức tranh ảnh đã tự đi vào thư viện.',
        'Để học giỏi môn Tiếng Việt hơn, quyển từ điển nằm im trên giá gỗ suốt cả năm.',
        'Nhằm vượt qua con suối an toàn, dòng nước lũ chảy xiết cuốn trôi cành khô.'
      ],
      'Chủ ngữ thực hiện hành động ("nhóm em") phải thống nhất với chủ thể có mục đích ở trạng ngữ ("Để bài thuyết trình... thêm sinh động").'
    ],
    [
      'Trong câu "Cây phượng già trước cổng trường – người bạn thân thiết của bao thế hệ học trò – lại thắp lửa mỗi độ hè sang.", chủ ngữ và vị ngữ chính là:',
      'Chủ ngữ: "Cây phượng già trước cổng trường" / Vị ngữ: "lại thắp lửa mỗi độ hè sang" (phần giữa hai gạch ngang là chú thích)',
      [
        'Chủ ngữ: "người bạn thân thiết" / Vị ngữ: "của bao thế hệ học trò"',
        'Trạng ngữ: "Cây phượng già trước cổng trường" / Chủ ngữ: "mỗi độ hè sang"',
        'Chủ ngữ: "bao thế hệ học trò" / Vị ngữ: "trước cổng trường"'
      ],
      'Phần đặt giữa hai dấu gạch ngang chú thích bổ sung cho chủ ngữ "Cây phượng già trước cổng trường"; vị ngữ là "lại thắp lửa mỗi độ hè sang".'
    ],
    [
      'Từ "cân nhắc" trong câu "Kĩ sư trưởng cân nhắc kĩ lưỡng từng phương án nối dầm cầu." thuộc từ loại nào và cấu tạo từ gì?',
      'Động từ (chỉ hoạt động suy xét, đắn đo) – Từ ghép',
      [
        'Danh từ (chỉ cái cân đĩa bằng sắt) – Từ đơn',
        'Tính từ (chỉ khối lượng nặng nhẹ) – Từ láy vần',
        'Trạng ngữ chỉ nơi chốn – Danh từ riêng'
      ],
      '"Cân" và "nhắc" (ướm thử độ nặng nhẹ) ghép lại thành từ ghép chuyển nghĩa chỉ hoạt động suy xét kĩ lưỡng (động từ).'
    ],
    [
      'Phát hiện lỗi lặp ý thừa từ trong câu: "Chú hải âu sải đôi cánh bay lên trên cao bầu trời xanh." và chọn cách sửa gọn, hay nhất:',
      'Chú hải âu sải đôi cánh bay vút lên bầu trời xanh.',
      [
        'Chú hải âu sải đôi cánh cánh bay bay lên trên cao trên bầu trời xanh.',
        'Sải đôi cánh bay lên trên cao bầu trời xanh của chú hải âu.',
        'Trên cao bầu trời xanh sải đôi cánh bay lên.'
      ],
      'Cụm "lên trên cao bầu trời" thừa từ lủng củng; sửa thành "bay vút lên bầu trời xanh" vừa giàu hình ảnh vừa gọn chuẩn.'
    ],
    [
      'Trong câu "Sự kiên trì rèn luyện mỗi ngày đã biến cậu bé nhút nhát năm nào thành nhà vô địch bơi lội của trường.", cụm từ "Sự kiên trì rèn luyện mỗi ngày" đóng vai trò gì?',
      'Chủ ngữ của câu (cụm danh từ mở đầu bằng danh từ "Sự")',
      [
        'Trạng ngữ chỉ thời gian vì có từ "mỗi ngày" ở cuối cụm',
        'Vị ngữ phụ đứng trước danh từ riêng',
        'Phần chú thích có thể xóa bỏ mà câu vẫn đủ chủ ngữ'
      ],
      'Danh từ "Sự" biến cả cụm "Sự kiên trì rèn luyện mỗi ngày" thành cụm danh từ giữ chức vụ chủ ngữ đứng trước vị ngữ "đã biến...".'
    ],
    [
      'Chọn câu sử dụng tính từ miêu tả mức độ ĐÚNG chuẩn tiếng Việt (không mắc lỗi ghép thừa từ chỉ mức độ):',
      'Mặt nước hồ Gươm buổi sớm thu xanh biếc và phẳng lặng.',
      [
        'Mặt nước hồ Gươm buổi sớm thu rất xanh biếc cực kì quá.',
        'Bông hoa huệ trắng muốt tinh khôi vô cùng hơi trắng lắm.',
        'Đêm mùa đông ngoài đảo xa hơi tối đen kịt vô cùng.'
      ],
      'Các tính từ tuyệt đối như "xanh biếc, trắng muốt, tối đen kịt" tự mang mức độ cao nhất, không ghép chồng chéo "rất... cực kì quá" hay "hơi... vô cùng".'
    ],
    [
      'Trong câu "Đọc sách không chỉ giúp ta mở mang tri thức mà còn bồi đắp tâm hồn nhân ái.", chủ ngữ của câu là bộ phận nào?',
      'Đọc sách (tổ hợp động từ dùng ở vị trí chủ ngữ nêu hoạt động được bàn tới)',
      [
        'tri thức và tâm hồn nhân ái',
        'ta (người đọc sách)',
        'Câu trên hoàn toàn bị lỗi thiếu chủ ngữ'
      ],
      '"Đọc sách" đứng đầu câu nêu đối tượng được nhận xét ("giúp ta mở mang tri thức...") nên đóng vai trò chủ ngữ hợp lệ.'
    ],
    [
      'Sắp xếp các bộ phận sau thành câu có 2 trạng ngữ đúng chuẩn và giàu nhịp điệu: "trên đỉnh hải đăng Trường Sa / giữa đêm biển động / ngọn đèn dẫn luồng vẫn kiên cường tỏa sáng"',
      'Giữa đêm biển động, trên đỉnh hải đăng Trường Sa, ngọn đèn dẫn luồng vẫn kiên cường tỏa sáng.',
      [
        'Vẫn kiên cường tỏa sáng giữa đêm biển động ngọn đèn trên đỉnh hải đăng Trường Sa dẫn luồng.',
        'Ngọn đèn trên đỉnh vẫn kiên cường dẫn luồng tỏa sáng giữa đêm Trường Sa hải đăng biển động.',
        'Trường Sa vẫn kiên cường giữa đêm biển động tỏa sáng trên đỉnh hải đăng ngọn đèn dẫn luồng.'
      ],
      'Đặt hai trạng ngữ (thời gian/hoàn cảnh → nơi chốn) ngăn cách bằng dấu phẩy ở đầu câu làm nổi bật hình ảnh "ngọn đèn dẫn luồng vẫn kiên cường tỏa sáng".'
    ],
    [
      'Trong bốn câu dưới đây, câu nào có từ "của" là DANH TỪ (chỉ tài sản, của cải) chứ không phải từ nối sở hữu?',
      'Người nông dân quý trọng từng hạt thóc vì đó là của làm ra bằng mồ hôi công sức.',
      [
        'Chiếc cầu dây văng này là niềm tự hào của người dân thành phố biển.',
        'Giọng hót trong trẻo của chim sơn ca vang vọng khắp sườn đồi.',
        'Những trang vở sạch đẹp của bạn Lan được trưng bày ở góc học tập.'
      ],
      'Trong "của làm ra bằng mồ hôi công sức" (hoặc "nhặt được của rơi"), "của" là danh từ chỉ của cải, tài sản!'
    ],
    [
      'Trong bốn câu sau, câu nào dùng từ "hay" với vai trò là TÍNH TỪ?',
      'Cuốn truyện khoa học viễn tưởng mà cậu giới thiệu thật hay và cuốn hút.',
      [
        'Mỗi chiều Chủ nhật, ông nội hay dẫn em ra bờ hồ ngắm chim bồ câu.',
        'Em chưa biết ngày mai lớp mình tập trung ở sân trường hay ở nhà đa năng.',
        'Vừa hay tin cầu mới thông xe, bà con hai bờ suối đã nô nức sang thăm nhau.'
      ],
      'Trong "thật hay và cuốn hút", "hay" là tính từ; ở các câu còn lại "hay" lần lượt là phó từ ("thường hay"), từ nối ("hoặc") và động từ ("biết tin").'
    ],
    [
      'Câu nào dưới đây viết hoa ĐÚNG toàn bộ các tên riêng địa danh và danh hiệu trong câu?',
      'Trường Tiểu học Kim Đồng tọa lạc bên dòng sông Thu Bồn hiền hòa của tỉnh Quảng Nam.',
      [
        'trường tiểu học Kim đồng tọa lạc bên dòng Sông thu bồn hiền hòa của Tỉnh quảng nam.',
        'Trường tiểu Học kim Đồng tọa lạc bên dòng sông Thu bồn hiền hòa của tỉnh Quảng nam.',
        'Trường Tiểu học Kim Đồng tọa lạc bên dòng Sông Thu Bồn hiền hòa của Tỉnh Quảng Nam.'
      ],
      'Viết hoa đúng tên trường "Trường Tiểu học Kim Đồng", tên riêng "Thu Bồn", "Quảng Nam"; các danh từ chung "dòng sông, tỉnh" viết thường.'
    ],
    [
      'Trong câu "Những rặng tre làng đan cành vào nhau, kiên cường chắn gió bão cho từng mái ngói bình yên.", biện pháp nghệ thuật và cấu tạo vị ngữ có điểm gì nổi bật?',
      'Phép nhân hóa ("kiên cường chắn gió bão") kết hợp hai cụm vị ngữ nối tiếp làm nổi bật vẻ đẹp che chở của tre làng',
      [
        'Chỉ sử dụng toàn danh từ riêng nước ngoài có dấu gạch nối',
        'Không có động từ hay tính từ nào trong toàn bộ phần vị ngữ',
        'Sử dụng câu hỏi để phủ nhận vai trò chắn bão của lũy tre'
      ],
      'Câu có hai cụm vị ngữ ("đan cành vào nhau" và "kiên cường chắn gió bão...") kết hợp nhân hóa ca ngợi phẩm chất tre Việt Nam.'
    ],
    [
      'Tìm cặp từ gồm 1 từ ghép tổng hợp và 1 từ ghép phân loại cùng chứa tiếng "đường":',
      'Ghép tổng hợp: "đường sá" — Ghép phân loại: "đường thủy" (hoặc "đường bộ, đường sắt")',
      [
        'Ghép tổng hợp: "đường nhựa" — Ghép phân loại: "đường sá"',
        'Ghép tổng hợp: "đường mòn" — Ghép phân loại: "đường phố"',
        'Ghép tổng hợp: "đường phèn" — Ghép phân loại: "đường cát"'
      ],
      '"Đường sá" chỉ chung các loại đường đi (tổng hợp); "đường thủy / đường bộ" phân loại cụ thể từng loại hình giao thông.'
    ],

    // 2. Phân biệt công dụng dấu gạch ngang, ngoặc kép, ngoặc đơn Lớp 4 (24 câu)
    [
      'Trong câu "Tuyến tàu cao tốc Rạch Giá – Phú Quốc rút ngắn đáng kể thời gian ra đảo.", dấu gạch ngang có tác dụng gì?',
      'Nối hai địa danh đánh dấu điểm đầu và điểm cuối của một tuyến hành trình (quan hệ liên kết)',
      [
        'Đánh dấu chỗ bắt đầu lời nói trực tiếp của thuyền trưởng',
        'Tách phần chú thích năm thành lập thành phố biển',
        'Đánh dấu các ý liệt kê đầu dòng trong bản nội quy tàu'
      ],
      'Dấu gạch ngang đặt giữa hai địa danh "Rạch Giá – Phú Quốc" biểu thị mối liên kết không gian của tuyến tàu.'
    ],
    [
      'Trong câu "Cái đuôi dài – bộ phận giúp chú sóc giữ thăng bằng tuyệt vời khi chuyền cành – cong vút lên như bông lau.", hai dấu gạch ngang dùng để làm gì?',
      'Đánh dấu bộ phận chú thích, giải thích rõ công dụng của cái đuôi sóc ngay trong câu văn',
      [
        'Đánh dấu lời đối thoại giữa chú sóc với bác gấu rừng',
        'Nối các âm tiết trong một tên riêng nước ngoài phiên âm',
        'Thay thế cho dấu chấm hỏi ở cuối một câu nghi vấn'
      ],
      'Cặp dấu gạch ngang bao quanh cụm giải thích giữ chức năng đánh dấu phần chú thích trong câu.'
    ],
    [
      'Trong từ "ô-xi" hoặc tên riêng "An-đéc-xen", dấu gạch nối (ngắn hơn dấu gạch ngang ngữ pháp) dùng để làm gì?',
      'Nối các tiếng trong một từ mượn hoặc tên riêng nước ngoài phiên âm sang tiếng Việt',
      [
        'Đánh dấu lời nói trực tiếp của nhà văn An-đéc-xen',
        'Ngăn cách chủ ngữ với vị ngữ của câu kể "Ai là gì?"',
        'Báo hiệu danh sách các dụng cụ thí nghiệm hóa học'
      ],
      'Dấu gạch nối liên kết các tiếng phiên âm của một từ đa tiết mượn từ tiếng nước ngoài.'
    ],
    [
      'Phân biệt tác dụng của dấu ngoặc kép trong hai câu sau:\n(1) Bác Hồ nói: "Tôi chỉ có một sự ham muốn, ham muốn tột bậc, là làm sao cho nước ta được hoàn toàn độc lập..."\n(2) Đàn kiến thợ đã xây nên cả một "thành phố ngầm" kì vĩ dưới gốc sồi.',
      'Ở câu (1) dẫn lời nói trực tiếp nguyên văn; ở câu (2) đánh dấu từ ngữ được dùng với ý nghĩa đặc biệt (ví von tổ kiến như thành phố)',
      [
        'Ở cả hai câu dấu ngoặc kép đều chỉ dùng để đánh dấu tên một bộ phim hoạt hình',
        'Ở câu (1) đánh dấu từ dùng nghĩa mỉa mai; ở câu (2) dẫn lời nói trực tiếp của con kiến',
        'Ở cả hai câu dấu ngoặc kép đều dùng để thay thế cho dấu phẩy liệt kê'
      ],
      'Câu (1) sau dấu hai chấm là lời dẫn trực tiếp; câu (2) "thành phố ngầm" là cách gọi ẩn dụ/đặc biệt dành cho hệ thống tổ kiến.'
    ],
    [
      'Trong câu "Bài thơ \'Tre Việt Nam\' của nhà thơ Nguyễn Duy đã ca ngợi vẻ đẹp kiên cường, thủy chung của dân tộc.", dấu ngoặc kép quanh cụm "Tre Việt Nam" dùng để làm gì?',
      'Đánh dấu tên của một tác phẩm văn học được dẫn ra trong câu',
      [
        'Báo hiệu lời đối thoại trực tiếp giữa hai cây tre trong rừng',
        'Chú thích năm sáng tác của bài thơ lục bát',
        'Đánh dấu từ ngữ bị viết sai chính tả cần sửa lại'
      ],
      'Theo chuẩn kiến thức Lớp 4, dấu ngoặc kép dùng để đánh dấu tên bài thơ, truyện, sách, báo, bức tranh được viện dẫn.'
    ],
    [
      'Khi nào dấu ngoặc kép dẫn lời nói trực tiếp PHẢI đi kèm với dấu hai chấm đứng ngay trước nó?',
      'Khi lời dẫn trực tiếp là một câu trọn vẹn đứng sau bộ phận giới thiệu người nói (ví dụ: Thầy dặn: "...")',
      [
        'Khi đánh dấu một từ đơn lẻ dùng với nghĩa đặc biệt nằm ngay giữa dòng vị ngữ',
        'Khi đặt tên một tờ báo thiếu nhi làm chủ ngữ ở đầu câu văn',
        'Mọi dấu ngoặc kép trong tiếng Việt đều bắt buộc phải có dấu chấm hỏi đi trước'
      ],
      'Dẫn nguyên văn câu nói của nhân vật sau động từ "nói, hỏi, bảo, dặn..." thì dùng dấu hai chấm kết hợp dấu ngoặc kép.'
    ],
    [
      'Trong câu "Chú tắc kè hoa được mệnh danh là \'bậc thầy ngụy trang\' của rừng nhiệt đới.", vì sao không đặt dấu hai chấm trước cụm "bậc thầy ngụy trang"?',
      'Vì cụm từ trong ngoặc kép hòa trực tiếp vào mạch ngữ pháp của câu để đánh dấu danh xưng mang ý nghĩa đặc biệt, không phải lời thoại độc lập',
      [
        'Vì câu văn bị in thiếu dấu hai chấm do lỗi đánh máy',
        'Vì "bậc thầy ngụy trang" là tên một quốc gia nước ngoài',
        'Vì trước dấu ngoặc kép không bao giờ được phép có chữ "là"'
      ],
      'Từ ngữ dùng với nghĩa đặc biệt nằm liền mạch làm bổ ngữ trong câu thì chỉ đóng ngoặc kép, không tách bằng dấu hai chấm.'
    ],
    [
      'Đọc đoạn văn:\n"Để chuẩn bị cho chuyến dã ngoại học tập, mỗi tổ cần mang theo:\n– Một sổ ghi chép thực địa;\n– Một kính lúp cầm tay;\n– Một túi đựng mẫu lá khô."\nDấu gạch ngang trong đoạn trên có tác dụng gì?',
      'Đánh dấu các ý trong một đoạn liệt kê giúp bản hướng dẫn rõ ràng, dễ theo dõi',
      [
        'Đánh dấu lời đối thoại qua lại của ba bạn tổ trưởng',
        'Tách phần chú thích giải thích nghĩa của từ "thực địa"',
        'Nối hai danh từ riêng chỉ điểm đầu và điểm cuối chuyến đi'
      ],
      'Đặt ở đầu mỗi dòng sau dấu hai chấm trong văn bản hướng dẫn, dấu gạch ngang đánh dấu từng mục liệt kê.'
    ],
    [
      'Trong câu "Sông Cửu Long (chín dòng sông rồng đổ ra biển Đông) bồi đắp phù sa màu mỡ cho vựa lúa miền Nam.", có thể thay cặp dấu ngoặc đơn bằng cặp dấu nào mà vẫn giữ nguyên chức năng chú thích?',
      'Cặp dấu gạch ngang (– chín dòng sông rồng đổ ra biển Đông –)',
      [
        'Cặp dấu chấm hỏi (? ... ?)',
        'Cặp dấu chấm than (! ... !)',
        'Hai dấu hai chấm liên tiếp (: ... :)'
      ],
      'Cả dấu ngoặc đơn ( ) và cặp dấu gạch ngang – ... – đều có thể dùng để đánh dấu bộ phận chú thích trong câu.'
    ],
    [
      'Câu nào dưới đây sử dụng dấu ngoặc kép ĐÚNG quy tắc?',
      'Bác gác đèn biển tự hào gọi ngọn hải đăng thân yêu là "đôi mắt không ngủ của đảo xa".',
      [
        'Bác gác đèn biển "tự hào gọi" ngọn hải đăng thân yêu là đôi mắt của đảo xa.',
        '"Bác gác đèn biển" tự hào gọi ngọn hải đăng: thân yêu là đôi mắt không ngủ.',
        'Bác gác đèn biển tự hào: gọi "ngọn hải đăng" thân yêu là đôi mắt không ngủ.'
      ],
      'Cụm "đôi mắt không ngủ của đảo xa" là cách gọi giàu hình ảnh mang ý nghĩa đặc biệt nên đặt trong dấu ngoặc kép.'
    ],
    [
      'Câu nào dưới đây sử dụng dấu gạch ngang CHƯA ĐÚNG?',
      'Đàn chim én – đang bay lượn rợp trời báo hiệu mùa xuân ấm áp đã về.',
      [
        'Đàn chim én – sứ giả thân quen của mùa xuân – đang bay lượn rợp trời.',
        'Giai đoạn 2025 – 2030, hòn đảo sẽ xây thêm hai cây cầu nối vịnh phía Bắc.',
        'Mẹ dịu dàng hỏi:\n– Hôm nay ở lớp con có điều gì vui kể mẹ nghe nào?'
      ],
      'Đặt một dấu gạch ngang đơn lẻ ngăn cách trực tiếp chủ ngữ "Đàn chim én" với vị ngữ "đang bay lượn..." là sai ngữ pháp.'
    ],
    [
      'Trong câu "Giai đoạn 1945 – 1954 là chặng đường kháng chiến anh dũng bảo vệ nền độc lập của dân tộc ta.", dấu gạch ngang giữa "1945 – 1954" biểu thị ý nghĩa gì?',
      'Liên kết hai mốc thời gian chỉ khoảng thời gian kéo dài từ năm 1945 đến năm 1954',
      [
        'Thực hiện phép trừ toán học lấy 1945 trừ đi 1954',
        'Đánh dấu lời nói trực tiếp của nhân vật lịch sử',
        'Phiên âm một từ tiếng nước ngoài sang tiếng Việt'
      ],
      'Dấu gạch ngang nối hai mốc năm biểu thị quan hệ liên kết giới hạn thời gian ("từ... đến...").'
    ],
    [
      'Trong câu "Tờ báo \'Thiếu niên Tiền phong và Nhi đồng\' gắn bó thân thiết với nhiều thế hệ học trò Việt Nam.", dấu ngoặc kép dùng với công dụng nào?',
      'Đánh dấu tên riêng của một ấn phẩm báo chí được dẫn trong câu',
      [
        'Đánh dấu lời suy nghĩ thầm kín trong óc của một nhân vật',
        'Đánh dấu từ ngữ dùng theo nghĩa châm biếm ngược lại',
        'Báo hiệu một danh sách liệt kê các đồ dùng học tập'
      ],
      'Tên tờ báo được đóng ngoặc kép để phân biệt rõ nhan đề ấn phẩm với các từ ngữ xung quanh trong câu.'
    ],
    [
      'Trong truyện, khi tác giả viết: Lan thầm nghĩ: "Mình nhất định sẽ tự tay gấp tặng bà một trăm ngôi sao giấy!", dấu ngoặc kép đánh dấu điều gì?',
      'Đánh dấu ý nghĩ trực tiếp trong tâm trí nhân vật (được dẫn nguyên văn như lời nói bên trong)',
      [
        'Đánh dấu tên một cuốn tiểu thuyết lịch sử nổi tiếng',
        'Đánh dấu lời thông báo phát trên loa phát thanh của trường',
        'Chú thích nghĩa khoa học của ngôi sao trên bầu trời'
      ],
      'Ngoài lời nói phát ra thành tiếng, dấu hai chấm kèm ngoặc kép còn dùng dẫn nguyên văn ý nghĩ trực tiếp của nhân vật.'
    ],
    [
      'Trong câu "Cầu Hiền Lương bắc qua sông Bến Hải (tỉnh Quảng Trị) là chứng tích lịch sử thiêng liêng của đất nước.", phần trong dấu ngoặc đơn bổ sung thông tin cho từ ngữ nào?',
      'Bổ sung thông tin vị trí hành chính cho địa danh "sông Bến Hải / Cầu Hiền Lương"',
      [
        'Giải thích nghĩa của từ "thiêng liêng" ở cuối câu',
        'Bổ sung chủ ngữ cho câu hỏi ở đoạn văn tiếp theo',
        'Đánh dấu tên tác giả đã viết bài kí về dòng sông'
      ],
      'Phần "(tỉnh Quảng Trị)" đứng ngay sau "sông Bến Hải" để chú thích rõ địa phương nơi có cây cầu và dòng sông ấy.'
    ],
    [
      'Chọn câu viết ĐÚNG cả quy tắc dấu hai chấm, dấu ngoặc kép và viết hoa lời dẫn trực tiếp:',
      'Nhà bác học Ê-đi-xơn từng khẳng định: "Thiên tài là một phần trăm cảm hứng và chín mươi chín phần trăm mồ hôi."',
      [
        'Nhà bác học Ê-đi-xơn từng khẳng định: "thiên tài là một phần trăm cảm hứng và chín mươi chín phần trăm mồ hôi."',
        'Nhà bác học Ê-đi-xơn: từng khẳng định "Thiên tài là một phần trăm cảm hứng."',
        'Nhà bác học Ê-Đi-Xơn từng khẳng định "thiên tài là một phần trăm cảm hứng":'
      ],
      'Chữ đầu tiên của câu nói dẫn trực tiếp trong dấu ngoặc kép bắt buộc phải viết hoa ("Thiên tài..."), và tên phiên âm viết đúng "Ê-đi-xơn".'
    ],
    [
      'Trong câu "Rừng cọ quê tôi được ví như \'vương quốc của những mặt trời xanh\' mỗi buổi trưa hè.", dấu ngoặc kép làm nổi bật điều gì?',
      'Hình ảnh ví von độc đáo, giàu chất thơ dùng với ý nghĩa đặc biệt để ca ngợi rừng cọ',
      [
        'Tên chính thức ghi trên giấy khai sinh của một quốc gia châu Âu',
        'Lời đối thoại qua lại giữa hai bác nông dân đi hái lá cọ',
        'Một câu khẩu hiệu hành chính treo ở cổng ủy ban xã'
      ],
      'Cụm từ giàu hình ảnh nghệ thuật dùng với nghĩa đặc biệt được đặt trong ngoặc kép để tạo điểm nhấn thẩm mĩ.'
    ],
    [
      'Khi chuyển một đoạn hội thoại dùng dấu gạch ngang đầu dòng sang cách viết liền trong một dòng văn dùng dấu ngoặc kép, dấu câu nào giữ nguyên trước lời thoại?',
      'Dấu hai chấm (:) đứng sau lời dẫn giới thiệu nhân vật nói',
      [
        'Dấu gạch ngang vẫn phải đặt chồng bên trong dấu ngoặc kép',
        'Phải xóa bỏ dấu hai chấm và thay bằng dấu chấm hỏi',
        'Không cần giữ lại bộ phận giới thiệu ai là người đang nói'
      ],
      'Dù trình bày xuống dòng gạch đầu dòng hay viết liền đóng ngoặc kép, sau lời dẫn ("Lan hỏi:", "Bố bảo:") đều dùng dấu hai chấm (:).'
    ],
    [
      'Trong câu "Các bộ phận chính của một cây cầu treo gồm: trụ tháp, dây cáp chủ, dây treo và dầm mặt cầu.", vì sao KHÔNG dùng dấu ngoặc kép sau dấu hai chấm ở câu này?',
      'Vì sau dấu hai chấm ở đây là bộ phận liệt kê các thành phần sự vật, không phải lời nói trực tiếp của nhân vật',
      [
        'Vì câu này là câu cảm thán bộc lộ nỗi buồn sâu sắc',
        'Vì sau dấu hai chấm không bao giờ được phép dùng dấu ngoặc kép',
        'Vì "trụ tháp" là danh từ riêng chỉ tên một thành phố lớn'
      ],
      'Dấu hai chấm báo hiệu liệt kê thì viết tiếp trực tiếp các mục liệt kê ngăn cách bằng dấu phẩy, không đóng ngoặc kép.'
    ],
    [
      'Trong câu "Bức tranh sơn mài \'Đêm hội phố cổ\' của họa sĩ trẻ đạt giải Nhất triển lãm mùa xuân.", nếu bỏ dấu ngoặc kép quanh cụm "Đêm hội phố cổ" sẽ gây bất lợi gì?',
      'Người đọc khó nhận ra ngay ranh giới nhan đề bức tranh với các từ ngữ thông thường xung quanh',
      [
        'Câu văn sẽ biến thành câu thiếu cả chủ ngữ lẫn vị ngữ',
        'Từ "họa sĩ" sẽ tự động chuyển từ danh từ sang động từ',
        'Câu văn bắt buộc phải đổi dấu chấm cuối câu thành dấu hỏi'
      ],
      'Dấu ngoặc kép giúp định danh rõ ràng tên riêng của tác phẩm nghệ thuật trong dòng văn.'
    ],
    [
      'Trong câu "Cụm danh từ – tổ hợp từ do danh từ làm trung tâm – thường đảm nhiệm chức vụ chủ ngữ trong câu.", cặp dấu gạch ngang có vai trò tương đương với từ nối giải thích nào?',
      'Tương đương phần giải thích "tức là / là một..." làm rõ khái niệm đứng ngay trước nó',
      [
        'Tương đương từ nghi vấn "vì sao?" dùng để hỏi nguyên nhân',
        'Tương đương từ cầu khiến "hãy!" dùng để ra mệnh lệnh',
        'Tương đương cặp từ "tuy... nhưng..." chỉ quan hệ tương phản'
      ],
      'Phần chêm chú thích giữa hai dấu gạch ngang giải thích trực tiếp khái niệm "Cụm danh từ" đứng trước.'
    ],
    [
      'Trong câu "Chuyến đò ngang sông Gianh (nay đã được thay thế bằng cây cầu bê tông vĩnh cửu) mãi là kỉ niệm đẹp trong kí ức tuổi thơ ông tôi.", tác dụng của phần trong ngoặc đơn là:',
      'Cung cấp thông tin cập nhật hiện tại để đối chiếu với hình ảnh chuyến đò trong kí ức xưa mà không làm đứt mạch câu chính',
      [
        'Phủ nhận hoàn toàn việc ông tôi từng có tuổi thơ ở bên sông Gianh',
        'Đánh dấu lời nói trực tiếp của người lái đò trên sông Gianh',
        'Báo hiệu câu văn đã kết thúc hoàn toàn ngay tại chữ "vĩnh cửu"'
      ],
      'Dấu ngoặc đơn khéo léo gói thông tin bổ sung về hiện tại, giúp mạch câu chính "Chuyến đò... mãi là kỉ niệm đẹp..." vẫn liền lạc.'
    ],
    [
      'Trong câu "Thấy bạn lúng túng làm rớt vật liệu nhưng lại đổ tại gió thổi, Minh nhẹ nhàng bảo: \'Dám nhận lỗi mới thật sự là người bản lĩnh cậu ạ!\'", bài học và cách dùng dấu câu trong câu là:',
      'Dùng dấu hai chấm + ngoặc dẫn trực tiếp lời khuyên chân thành về lòng trung thực, tự trọng',
      [
        'Dùng dấu ngoặc đơn để chú thích tên một cuốn sách địa lí',
        'Dùng dấu gạch nối để phiên âm tên riêng của bạn Minh',
        'Dùng dấu ngoặc kép để chê bai gió biển thổi quá mạnh'
      ],
      'Câu kết hợp chuẩn dấu dẫn lời thoại trực tiếp với thông điệp chủ điểm "Trung thực – Tự trọng" của Lớp 4.'
    ],
    [
      'Nhận định nào sau đây tổng kết ĐÚNG sự khác nhau giữa dấu gạch ngang (–) và dấu gạch nối (-) trong chương trình Tiếng Việt 4?',
      'Dấu gạch ngang là một dấu câu (dùng trong đối thoại, liệt kê, chú thích, liên kết); còn dấu gạch nối chỉ dùng nối các tiếng trong từ phiên âm/từ mượn',
      [
        'Hai dấu này hoàn toàn giống hệt nhau về kích thước và mọi chức năng ngữ pháp',
        'Dấu gạch nối chỉ đặt ở cuối câu thay dấu chấm, còn dấu gạch ngang nối âm tiết từ mượn',
        'Chỉ có thơ lục bát mới được phép dùng dấu gạch ngang và dấu gạch nối'
      ],
      'SGK Tiếng Việt 4 phân biệt rõ: dấu gạch ngang (dài hơn, có khoảng trắng hai bên) là dấu câu; dấu gạch nối (ngắn, viết sát giữa các tiếng như Pa-ri) không phải dấu câu.'
    ],

    // 3. Tục ngữ, thành ngữ, ca dao Lớp 4 (26 câu)
    [
      'Câu tục ngữ "Lửa thử vàng, gian nan thử sức" khuyên con người điều gì trong chủ điểm "Ý chí – Nghị lực"?',
      'Khó khăn, thử thách chính là môi trường rèn luyện và chứng tỏ bản lĩnh, nghị lực vững vàng của con người',
      [
        'Muốn biết sức mình khỏe đến đâu thì phải đứng gần bếp lửa đang cháy lớn',
        'Gặp công việc gian nan vất vả thì nên tránh xa để giữ gìn sức lực',
        'Chỉ những người thợ kim hoàn nấu vàng mới cần có sức khỏe dẻo dai'
      ],
      'Như lửa nung mới biết vàng thật, gian nan thử thách làm sáng lên phẩm chất và ý chí kiên cường của con người.'
    ],
    [
      'Câu tục ngữ "Thắng không kiêu, bại không nản" dạy chúng ta thái độ sống như thế nào?',
      'Khi thành công vẫn giữ thái độ khiêm tốn; khi gặp thất bại không bi quan bỏ cuộc mà kiên trì vươn lên',
      [
        'Khi thắng cuộc thi thì được phép tự hào chê bai đội thua cuộc',
        'Khi thua một lần thì không bao giờ nên tham gia thử sức lần thứ hai',
        'Trong mọi cuộc thi đấu không cần quan tâm tới kết quả hay sự cố gắng'
      ],
      'Tục ngữ nêu phương châm bản lĩnh: bình tĩnh, khiêm nhường lúc thuận lợi và bền chí lúc vấp ngã.'
    ],
    [
      'Câu tục ngữ "Cây ngay không sợ chết đứng" thuộc chủ điểm nào của Tiếng Việt Lớp 4 và có nghĩa bóng là gì?',
      'Chủ điểm Trung thực – Tự trọng: người sống ngay thẳng, chính trực luôn đĩnh đạc, không sợ bị hiểu lầm hay vu oan',
      [
        'Chủ điểm Khám phá rừng xanh: cây mọc thẳng thì không bao giờ cần tưới nước',
        'Chủ điểm Thể thao: đứng thẳng lưng khi tập thể dục sẽ không bị mỏi chân',
        'Chủ điểm Mĩ thuật: khi vẽ cây cổ thụ phải dùng thước kẻ vẽ thân thật thẳng'
      ],
      'Mượn hình ảnh cây mọc thẳng vững gốc trước gió bão, tục ngữ đề cao bản lĩnh của người sống trung thực, ngay thẳng.'
    ],
    [
      'Câu tục ngữ "Đói cho sạch, rách cho thơm" gửi gắm bài học đạo đức sâu sắc nào?',
      'Dù trong hoàn cảnh thiếu thốn, nghèo khó đến đâu cũng phải sống trong sạch, giữ trọn lòng tự trọng và nhân phẩm',
      [
        'Trước khi ngồi vào bàn ăn cơm phải giặt sạch quần áo và xịt nước hoa thơm',
        'Người có hoàn cảnh khó khăn thì không nên đi ra ngoài giao tiếp với ai',
        'Quần áo bị rách một chỗ nhỏ thì phải đem bỏ đi mua bộ mới ngay'
      ],
      '"Sạch" và "thơm" là hình ảnh ẩn dụ cho danh dự, phẩm giá thanh cao không gì làm vấy bẩn được.'
    ],
    [
      'Câu tục ngữ "Tốt gỗ hơn tốt nước sơn" dạy ta cách đánh giá cái đẹp như thế nào trong chủ điểm "Cái đẹp"?',
      'Phẩm chất, đạo đức và giá trị thực bên trong quý giá, bền lâu hơn vẻ hào nhoáng hình thức bên ngoài',
      [
        'Khi đóng bàn ghế gỗ tuyệt đối không được quét sơn bảo vệ mặt ngoài',
        'Một công trình đẹp chỉ cần bên trong chắc còn bên ngoài lem luốc thế nào cũng được',
        'Mua đồ gỗ chỉ cần chọn màu sơn thật bóng là chắc chắn gỗ bên trong tốt'
      ],
      '"Gỗ" chỉ phẩm chất, nội dung cốt lõi bên trong; "nước sơn" chỉ hình thức bên ngoài — tục ngữ đề cao giá trị thực chất, tâm hồn.'
    ],
    [
      'Câu tục ngữ "Cái nết đánh chết cái đẹp" nhấn mạnh vai trò của điều gì ở mỗi con người?',
      'Đề cao tính nết, phẩm hạnh hiền thảo đáng quý trọng hơn cả nhan sắc bề ngoài',
      [
        'Khuyên con người không cần ăn mặc gọn gàng, lịch sự khi đi ra đường',
        'Cho rằng người có ngoại hình ưa nhìn thì không bao giờ có tính nết tốt',
        'Khuyên mọi người nên xóa bỏ tất cả các môn nghệ thuật làm đẹp'
      ],
      'Cách nói nhấn mạnh dân gian khẳng định vẻ đẹp đạo đức, nết na mới tạo nên giá trị bền vững nhất của con người.'
    ],
    [
      'Câu ca dao "Có cứng mới đứng đầu gió" ca ngợi phẩm chất nào?',
      'Người có bản lĩnh vững vàng, ý chí kiên cường mới đương đầu và trụ vững trước những thử thách cam go nhất',
      [
        'Chỉ những bức tường xây bằng đá tảng mới chắn được gió mùa đông bắc',
        'Khi có gió bão lớn thì nên chạy ra đứng ở nơi cao và trống trải nhất',
        'Cây nào thân thật cứng mà không biết uốn dẻo thì không bao giờ gãy'
      ],
      '"Đứng đầu gió" tượng trưng vị trí mũi nhọn đầy sóng gió; "có cứng" là có thực lực và bản lĩnh kiên định.'
    ],
    [
      'Câu tục ngữ "Chớ thấy sóng cả mà ngã tay chèo" (hoặc "mà rã tay chèo") khuyên chúng ta điều gì?',
      'Đừng vì thấy khó khăn, thử thách lớn trước mắt mà vội hoang mang, nhụt chí bỏ cuộc',
      [
        'Khi đi thuyền gặp sóng lớn thì nên buông mái chèo ra cho thuyền tự trôi',
        'Chỉ nên tập chèo thuyền trong ao nhỏ hoàn toàn không có gợn sóng nào',
        'Sóng biển càng cao thì thuyền nan càng đi nhanh mà không cần người lái'
      ],
      '"Sóng cả" (sóng lớn) là ẩn dụ cho gian nan lớn; giữ vững "tay chèo" là giữ vững ý chí làm chủ hoàn cảnh để vượt qua.'
    ],
    [
      'Câu tục ngữ "Hiền dữ phải đâu là tính sẵn / Phần nhiều do giáo dục mà nên." (Hồ Chí Minh) khẳng định vai trò quyết định của điều gì?',
      'Sự giáo dục, rèn luyện và học tập có vai trò to lớn trong việc hình thành nhân cách tốt đẹp của con người',
      [
        'Tính cách mỗi người đã cố định hoàn toàn từ lúc mới sinh không thể thay đổi',
        'Trẻ nhỏ không cần học tập hay nghe lời dạy bảo cũng tự khắc nên người tài',
        'Chỉ những người lớn tuổi mới cần rèn luyện đạo đức và lối sống'
      ],
      'Hai câu thơ của Bác Hồ khẳng định con người trở nên thiện lương, tài đức chủ yếu nhờ quá trình giáo dục và tự rèn luyện.'
    ],
    [
      'Thành ngữ "Gan vàng dạ sắt" ca ngợi người có phẩm chất như thế nào?',
      'Tinh thần dũng cảm phi thường, ý chí sắt đá không lay chuyển trước mọi hiểm nguy',
      [
        'Người thợ đúc kim loại giỏi pha chế hợp kim vàng với sắt',
        'Người có tính cách lạnh lùng không bao giờ trò chuyện với bạn bè',
        'Người có sức khỏe ăn uống tốt không bao giờ bị đau bụng'
      ],
      '"Vàng" và "sắt" tượng trưng cho độ bền vững, quý giá không gì khuất phục được ý chí và lòng dũng cảm.'
    ],
    [
      'Câu tục ngữ "Một miếng khi đói bằng một gói khi no" thuộc chủ điểm "Nhân hậu – Đoàn kết" có ý nghĩa gì?',
      'Sự giúp đỡ, sẻ chia kịp thời lúc người khác đang gặp hoạn nạn, túng thiếu đáng quý gấp bội lúc bình thường',
      [
        'Khi đang đói bụng thì chỉ nên ăn đúng một miếng nhỏ chứ không ăn cả gói',
        'Khi đã ăn no rồi thì nên đem cất bánh gói vào tủ lạnh để dành hôm sau',
        'So sánh khối lượng của một miếng bánh nhỏ với cả một gói bánh lớn'
      ],
      'Tục ngữ tôn vinh giá trị nhân văn của sự cứu giúp đúng lúc người khác đang cần điểm tựa nhất.'
    ],
    [
      'Câu tục ngữ "Người sống đống vàng" thể hiện quan niệm nhân văn nào của dân tộc ta?',
      'Con người và sinh mạng, sức lao động sáng tạo của con người quý giá hơn mọi của cải vật chất',
      [
        'Mỗi người dân đều nên tích trữ một đống vàng lớn ở trong ngôi nhà mình',
        'Chỉ những người giàu có nhiều vàng bạc mới được mọi người tôn trọng',
        'Vàng bạc châu báu quý giá hơn sức khỏe và tình nghĩa con người'
      ],
      'Đặt con người lên trên hết ("Còn người còn của"), tục ngữ khẳng định con người là vốn quý nhất trên đời.'
    ],
    [
      'Thành ngữ "Nước chảy đá mòn" gần nghĩa nhất với câu tục ngữ nào cùng chủ điểm "Ý chí – Nghị lực"?',
      'Có công mài sắt, có ngày nên kim',
      [
        'Đói cho sạch, rách cho thơm',
        'Tốt gỗ hơn tốt nước sơn',
        'Ăn quả nhớ kẻ trồng cây'
      ],
      'Dòng nước mềm mại nhưng chảy bền bỉ ngày đêm vẫn làm mòn tảng đá cứng — biểu tượng tuyệt đẹp của lòng kiên trì.'
    ],
    [
      'Câu tục ngữ "Có vất vả mới thanh nhàn / Không dưng ai dễ cầm tàn che cho" khuyên nhủ điều gì?',
      'Phải trải qua lao động, học tập chăm chỉ vất vả thì mới tạo dựng được cuộc sống tốt đẹp, thành đạt; không có thành quả nào tự nhiên mà đến',
      [
        'Ra đường trời nắng phải tự cầm ô chứ đừng nhờ người khác cầm hộ',
        'Càng làm việc nhàn hạ từ nhỏ thì lớn lên càng tự nhiên giỏi giang',
        'Chiếc tàn che nắng ngày xưa rất nặng nên không ai cầm nổi một mình'
      ],
      'Tục ngữ nhắc nhở thế hệ trẻ nỗ lực tự lập, đổ mồ hôi rèn luyện hôm nay để gặt hái trái ngọt ngày mai.'
    ],
    [
      'Thành ngữ "Đồng cam cộng khổ" nói về mối quan hệ gắn bó như thế nào?',
      'Cùng nhau chia sẻ cả niềm vui ngọt bùi lẫn những nỗi vất vả, gian khổ không rời bỏ nhau',
      [
        'Hai vùng quê cùng trồng chung một giống cam ngọt và khổ qua',
        'Chỉ kết bạn với nhau lúc vui vẻ thuận lợi, còn lúc khó khăn thì ai lo phận nấy',
        'Thi đua xem ai chịu được vị đắng của mướp đắng giỏi hơn'
      ],
      '"Cam" (ngọt) và "khổ" (đắng/vất vả) đi đôi thể hiện tình đoàn kết thủy chung trọn vẹn trong mọi hoàn cảnh.'
    ],
    [
      'Câu ca dao "Khôn ngoan đối đáp người ngoài / Gà cùng một mẹ chớ hoài đá nhau." khuyên răn điều gì?',
      'Anh chị em một nhà, bạn bè cùng tập thể phải biết hòa thuận, nhường nhịn đùm bọc nhau, không tranh chấp chia rẽ',
      [
        'Nuôi gà trong sân phải nhốt tách riêng từng con để chúng khỏi mổ nhau',
        'Khi gặp người lạ bên ngoài thì nên tranh cãi thật gay gắt để tỏ ra khôn ngoan',
        'Trong lớp học không được phép trao đổi thảo luận ý kiến khác nhau'
      ],
      'Hình ảnh ẩn dụ "gà cùng một mẹ" nhắc nhở tình anh em ruột thịt và đồng bào chung cội nguồn phải đoàn kết yêu thương nhau.'
    ],
    [
      'Thành ngữ "Miệng nói tay làm" ca ngợi tác phong làm việc như thế nào?',
      'Năng động, thiết thực, lời nói đi đôi với hành động bắt tay thực hiện ngay',
      [
        'Vừa nhai thức ăn trong miệng vừa viết bài vào vở học trên lớp',
        'Hứa hẹn rất nhiều điều hay nhưng không bao giờ bắt tay thực hiện',
        'Làm việc hấp tấp không suy nghĩ trước sau nên hay phải sửa lại'
      ],
      '"Miệng nói tay làm" đề cao sự thống nhất giữa lời nói và hành động tích cực, hiệu quả.'
    ],
    [
      'Câu tục ngữ "Đi hỏi già, về nhà hỏi trẻ" có hàm ý thú vị gì về kinh nghiệm và sự thật thà?',
      'Ra ngoài hỏi người cao tuổi để học kinh nghiệm từng trải; về nhà hỏi trẻ nhỏ vì trẻ thơ hồn nhiên, trung thực có sao nói vậy',
      [
        'Mọi kiến thức khoa học khó đều chỉ cần hỏi em bé mẫu giáo là giải được',
        'Người ở độ tuổi trung niên không bao giờ biết đường đi lối lại trong làng',
        'Khi đi xa về tuyệt đối không được trò chuyện với cha mẹ mà chỉ nói với em nhỏ'
      ],
      'Tục ngữ đúc kết hóm hỉnh mà sâu sắc: trân trọng vốn sống uyên bác của bậc cao niên và nét hồn nhiên trung thực của trẻ nhỏ.'
    ],
    [
      'Thành ngữ "Cầu được ước thấy" diễn tả niềm vui gì trong chủ điểm "Ước mơ"?',
      'Điều hằng mong ước bấy lâu nay đã trở thành hiện thực đúng như lòng mong mỏi',
      [
        'Đứng ở đầu bên này cây cầu có thể ước lượng rõ chiều dài cầu bằng mắt',
        'Mỗi khi đi qua một cây cầu mới thì phải nhắm mắt ước một điều bí mật',
        'Mơ ước những điều quá xa vời không bao giờ có thể xảy ra trong đời thực'
      ],
      'Từ "cầu" ở đây là động từ "mong cầu" — "Cầu được ước thấy" chỉ sự toại nguyện trọn vẹn điều mong ước.'
    ],
    [
      'Câu tục ngữ "Chuông có đánh mới kêu, đèn có khêu mới tỏ" gợi cho học sinh suy nghĩ gì về việc học tập?',
      'Trí tuệ và năng lực con người cần được chủ động rèn luyện, trao đổi học hỏi thì mới phát huy sáng tỏ',
      [
        'Đèn điện hiện đại bây giờ cũng phải dùng que tre khêu bấc mới sáng được',
        'Trong giờ tự học ở thư viện nên gõ chuông thật to để không buồn ngủ',
        'Ai sinh ra đã thông minh thì không cần đọc sách hay làm bài tập nữa'
      ],
      'Hình ảnh chuông đánh mới ngân, bấc đèn khêu mới sáng khích lệ tinh thần tích cực tư duy, rèn giũa bản thân.'
    ],
    [
      'Thành ngữ "Vào sinh ra tử" thường dùng để ca ngợi ai?',
      'Những chiến sĩ, con người dũng cảm từng xông pha qua nhiều nơi hiểm nguy gian khổ để bảo vệ Tổ quốc và nhân dân',
      [
        'Những du khách đi tham quan các hang động du lịch an toàn dịp cuối tuần',
        'Những người hay lo sợ không dám bước chân ra khỏi cổng làng mình',
        'Những vận động viên đang khởi động nhẹ nhàng trước buổi tập chạy'
      ],
      '"Vào sinh ra tử" khắc họa lòng quả cảm vượt qua lằn ranh hiểm nguy, hi sinh vì nghĩa lớn.'
    ],
    [
      'Câu tục ngữ "Ở hiền gặp lành" thể hiện niềm tin đạo đức nào của nhân dân ta?',
      'Sống nhân hậu, lương thiện, hay giúp người sẽ nhận lại được tình cảm tốt đẹp và điều may mắn, bình an',
      [
        'Chỉ cần ngồi yên không làm việc gì cả thì điều may mắn tự tìm đến cửa',
        'Người hiền lành là người thấy việc sai trái cũng im lặng bỏ qua hết',
        'Chọn ở những ngôi nhà xây nơi đất bằng phẳng sẽ không bao giờ có mưa'
      ],
      'Tục ngữ gieo niềm tin hướng thiện: gieo nhân lành, sống tử tế nhân ái sẽ gặt quả ngọt bình an.'
    ],
    [
      'Thành ngữ "Thẳng như ruột ngựa" dùng để nhận xét người có tính cách thế nào?',
      'Bộc trực, thẳng thắn, nghĩ sao nói vậy không quanh co giấu giếm trong lòng',
      [
        'Người chạy nhanh và bền sức như chú ngựa đua trên thảo nguyên',
        'Người có dáng đứng rất thẳng khi xếp hàng chào cờ sáng thứ Hai',
        'Người khéo léo nói lời vòng vo để không ai đoán được ý nghĩ thật'
      ],
      '"Thẳng như ruột ngựa" chỉ tính cách trung thực, bộc trực, không để bụng hay quanh co.'
    ],
    [
      'Câu ca dao "Dù ai nói ngả nói nghiêng / Lòng ta vẫn vững như kiềng ba chân." đề cao phẩm chất gì?',
      'Sự kiên định, giữ vững lập trường đúng đắn và niềm tin của mình, không dao động trước lời bàn ra tán vào',
      [
        'Cách rèn chiếc kiềng sắt ba chân để bắc nồi nấu bếp củi cho khỏi nghiêng',
        'Bảo thủ không bao giờ chịu lắng nghe bất kì lời góp ý đúng đắn nào của thầy cô',
        'Khi đứng nói chuyện với bạn bè phải đứng dạng chân giống hình chiếc kiềng'
      ],
      'Phép so sánh với "kiềng ba chân" vững chãi tôn vinh bản lĩnh kiên định trước thử thách và dư luận.'
    ],
    [
      'Câu tục ngữ "Học ăn, học nói, học gói, học mở" khuyên con người rèn luyện toàn diện điều gì?',
      'Từ nếp sinh hoạt, lời ăn tiếng nói giao tiếp đến cách làm việc khéo léo, cư xử tinh tế đều cần học hỏi chu đáo',
      [
        'Chỉ cần học nghề gói bánh chưng và mở hộp quà ở cửa hàng tạp hóa',
        'Trẻ em chỉ cần học cách cầm đũa ăn cơm chứ không cần học văn hóa ở trường',
        'Khi nhận được gói quà thì phải mở ngay lập tức trước mặt mọi người'
      ],
      '"Ăn, nói, gói, mở" bao quát cả văn hóa ứng xử, giao tiếp thanh lịch lẫn sự tháo vát, chừng mực trong đời sống.'
    ],
    [
      'Thành ngữ "Kề vai sát cánh" kết hợp với "Chung lưng đấu cật" cùng tôn vinh sức mạnh nào trên Đảo Sáng Chế?',
      'Sức mạnh đoàn kết cộng đồng cùng chia sẻ trách nhiệm dựng xây những cây cầu nối bờ sau bão',
      [
        'Trò chơi xếp hàng đo chiều cao của các thành viên trong câu lạc bộ',
        'Sự cạnh tranh gay gắt để giành phần vật liệu gỗ tốt về riêng nhóm mình',
        'Thói quen ỷ lại chờ nhóm khác làm xong cầu rồi mình mới đi qua'
      ],
      'Cả hai thành ngữ đều khắc họa tinh thần đồng tâm hiệp lực — giá trị cốt lõi giúp cộng đồng vượt qua thiên tai.'
    ],

    // 4. Cảm thụ văn học Lớp 4 & câu chủ đề / bố cục đoạn văn (24 câu)
    [
      'Đọc đoạn văn của Thép Mới: "Tre xung phong vào xe tăng, đại bác. Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín. Tre hi sinh để bảo vệ con người. Tre, anh hùng lao động! Tre, anh hùng chiến đấu!" Việc lặp lại từ "Tre", từ "giữ" cùng phép nhân hóa tạo nên giọng điệu và ý nghĩa gì?',
      'Giọng văn dồn dập, hào sảng, tôn vinh cây tre như người chiến sĩ – người công dân Việt Nam kiên cường, thủy chung với Tổ quốc',
      [
        'Giọng văn buồn bã tiếc thương vì rừng tre bị chặt hết để lấy đất xây nhà',
        'Bản hướng dẫn kĩ thuật trồng tre lấy măng ở các vùng đồi trung du',
        'Chứng minh cây tre cứng hơn thép nên không thể bị đạn pháo làm gãy'
      ],
      'Phép nhân hóa kết hợp điệp từ "Tre, giữ, anh hùng" nâng hình ảnh cây tre bình dị thành biểu tượng bất khuất của dân tộc Việt Nam.'
    ],
    [
      'Đọc khổ thơ trong bài "Truyện cổ nước mình" (Lâm Thị Mỹ Dạ): "Tôi yêu truyện cổ nước tôi / Vừa nhân hậu lại tuyệt vời sâu xa / Thương người rồi mới thương ta / Yêu nhau dù mấy cách xa cũng tìm." Hai dòng thơ sau giúp em hiểu nét đẹp cốt lõi nào trong truyện cổ tích Việt Nam?',
      'Đạo lí vị tha nhân hậu (biết thương người trước khi nghĩ cho mình) và tình nghĩa thủy chung son sắt',
      [
        'Truyện cổ tích Việt Nam chỉ kể về các chuyến đi thám hiểm sang châu lục khác',
        'Khuyên con người chỉ nên yêu thương người ở xa chứ không cần quan tâm người gần',
        'Cho rằng mọi nhân vật trong truyện cổ tích đều có phép thuật biến hóa'
      ],
      '"Thương người rồi mới thương ta" đúc kết vẻ đẹp lòng nhân ái vị tha sâu sắc của tâm hồn Việt qua kho tàng truyện cổ.'
    ],
    [
      'Đọc khổ thơ bài "Tre Việt Nam" (Nguyễn Duy): "Bão bùng thân bọc lấy thân / Tay ôm tay níu tre gần nhau thêm / Thương nhau tre chẳng ở riêng / Lũy thành từ đó mà nên hỡi người." Hình ảnh ẩn chứa sau lũy tre đan tay ôm níu trong bão bùng là bài học gì?',
      'Càng trong gian nguy bão tố, con người Việt Nam càng thương yêu đùm bọc, đoàn kết chặt chẽ tạo nên bức thành vững chãi bảo vệ đất nước',
      [
        'Trồng cây tre quá sát nhau sẽ làm cành tre bị rối khó đốn chặt khi thu hoạch',
        'Khi có bão lớn mọi người nên chạy ra đứng nấp dưới gốc bụi tre ven sông',
        'Giải thích hiện tượng rễ tre mọc lan ngang dưới mặt đất ẩm mùa mưa'
      ],
      'Phép nhân hóa "thân bọc lấy thân, tay ôm tay níu, thương nhau" biến lũy tre thành biểu tượng bất diệt của sức mạnh đại đoàn kết dân tộc.'
    ],
    [
      'Đọc câu văn miêu tả sầu riêng của Mai Văn Tạo: "Hoa sầu riêng trổ vào cuối năm. Gió đưa hương thơm ngát như hương cau, hương bưởi tỏa khắp khu vườn." Tác giả so sánh hương hoa sầu riêng với hương cau, hương bưởi có tác dụng gì?',
      'Dùng hai mùi hương quen thuộc, thanh tao của vườn quê Việt Nam để giúp người đọc chưa từng ngửi hoa sầu riêng cũng hình dung rõ nét hương thơm quyến rũ ấy',
      [
        'Cho biết trong vườn sầu riêng bắt buộc phải trồng xen cây cau và cây bưởi mới ra hoa',
        'Chê hương hoa sầu riêng nhạt nhòa không có nét riêng biệt nào đáng nhớ',
        'Giải thích mùa đông miền Nam lạnh buốt khiến hoa cau và hoa bưởi nở muộn'
      ],
      'Lấy cái gần gũi thân thuộc (hương cau, hương bưởi) để gợi tả cái đặc sản phương Nam là nghệ thuật so sánh tinh tế giúp đánh thức khứu giác người đọc.'
    ],
    [
      'Trong bài "Đoàn thuyền đánh cá" (Huy Cận), câu thơ "Biển cho ta cá như lòng mẹ / Nuôi lớn đời ta tự buổi nào." gợi lên tình cảm gì của người ngư dân đối với biển?',
      'Lòng biết ơn sâu nặng và sự gắn bó máu thịt coi biển quê hương dịu hiền, hào phóng như người mẹ nuôi dưỡng bao thế hệ',
      [
        'Tâm lí ỷ lại chỉ chờ biển tự đưa cá lên bờ mà không cần ra khơi lao động',
        'Nỗi sợ hãi trước sự mênh mông lạnh lẽo của đại dương vào ban đêm',
        'Nhận xét nguồn cá biển đang cạn dần không còn đủ nuôi sống làng chài'
      ],
      'So sánh biển cho cá với "lòng mẹ nuôi lớn đời ta" thể hiện tình yêu biển thiết tha và lòng tri ân thiên nhiên quê hương.'
    ],
    [
      'Đọc câu văn: "Mùa xuân, lá bàng mới nảy trông như những ngọn lửa xanh. Sang hè, lá lên thật dày, ánh sáng xuyên qua chỉ còn là màu ngọc bích." (Đoàn Giỏi). Tác giả đã quan sát lá bàng theo trình tự nào và bằng giác quan nào nổi bật nhất?',
      'Quan sát theo trình tự thời gian các mùa (xuân → hè) bằng thị giác tinh tế về sự biến chuyển sắc độ màu xanh',
      [
        'Quan sát từ ngọn cây xuống rễ cây chỉ trong một buổi sáng mùa đông bằng thính giác',
        'Quan sát hương vị quả bàng chín rụng bằng vị giác và khứu giác',
        'Chỉ đo kích thước chiều rộng phiến lá bàng bằng thước kẻ nhựa'
      ],
      'Từ "ngọn lửa xanh" non tơ mùa xuân đến sắc "màu ngọc bích" dày dặn mùa hè cho thấy tài quan sát thị giác tinh vi theo dòng thời gian.'
    ],
    [
      'Chọn câu mở đoạn đóng vai trò CÂU CHỦ ĐỀ phù hợp nhất cho đoạn văn sau: "[...] Thân cầu uốn vồng nhẹ nhàng bằng những tấm gỗ thông vàng óng ghép khít nhau. Hai bên lan can được chạm hình sóng nước mềm mại và sơn màu trắng ngà nổi bật trên nền suối biếc. Đứng từ xa nhìn lại, cây cầu như một nét vẽ duyên dáng nối hai sườn đồi xanh."',
      'Cây cầu gỗ mới trên Đảo Sáng Chế không chỉ vững chắc mà còn mang vẻ đẹp thật thanh thoát, hài hòa.',
      [
        'Sáng hôm qua trên đảo có một cơn mưa rào kéo dài gần hai tiếng đồng hồ.',
        'Trong hộp đồ nghề của bác thợ mộc có hai chiếc cưa sắt và một hộp đinh dài.',
        'Các bạn học sinh lớp Bốn đang xếp hàng mượn sách ở thư viện nhà trường.'
      ],
      'Các câu sau tập trung tả dáng uốn, mặt gỗ vàng óng, lan can chạm sóng duyên dáng → câu chủ đề phải khái quát vẻ đẹp thanh thoát, hài hòa của cây cầu.'
    ],
    [
      'Đọc đoạn văn tả chim công: "(1) Công thường đi từng đôi trên thảm cỏ rừng thưa lúc nắng sớm. (2) Mỗi khi múa, chú công đực xòe rộng chiếc đuôi thành một chiếc quạt khổng lồ điểm hàng trăm mặt nguyệt xanh biếc óng ánh vàng đồng. (3) Những bước chân uyển chuyển nhịp nhàng làm cả vòm đuôi rung rinh lấp lánh như muôn ánh hào quang. (4) Quả không hổ danh chim công là vũ công lộng lẫy bậc nhất của rừng xanh!" Câu chủ đề tổng kết ý cả đoạn nằm ở câu thứ mấy?',
      'Câu (4) ở cuối đoạn — khái quát tôn vinh chim công là vũ công lộng lẫy bậc nhất của rừng xanh',
      [
        'Câu (1) vì câu đầu lúc nào cũng bắt buộc là câu chủ đề của mọi đoạn văn',
        'Đoạn văn hoàn toàn lạc đề vì vừa tả cỏ rừng vừa tả chiếc quạt giấy',
        'Không câu nào nói về vẻ đẹp múa của chim công trong đoạn văn trên'
      ],
      'Ba câu đầu tả chi tiết khung cảnh và điệu múa xòe đuôi rực rỡ, để câu (4) ở cuối đoạn đúc kết khái quát đầy thuyết phục.'
    ],
    [
      'Trong bài văn miêu tả đồ vật hoặc cây cối Lớp 4, việc lồng ghép kỉ niệm gắn bó của bản thân với sự vật ấy ở phần cuối bài có ý nghĩa gì?',
      'Làm bài văn giàu tình cảm chân thực, không bị khô khan liệt kê như bản mô tả kĩ thuật thuần túy',
      [
        'Làm bài văn bị coi là lạc sang văn kể chuyện cổ tích và bị trừ điểm',
        'Thay thế hoàn toàn cho việc quan sát hình dáng, màu sắc của sự vật',
        'Chỉ nhằm kéo dài số dòng chữ cho kín mặt trang giấy kiểm tra'
      ],
      'Văn miêu tả hay luôn hòa quyện giữa quan sát tinh tế (hình dáng, đặc điểm) với tình cảm, kỉ niệm gắn bó chân thành của người viết.'
    ],
    [
      'Đọc hai câu văn: "Con lạch nhỏ cạn khô trơ sỏi đá suốt mùa nắng hạn. Vậy mà chỉ sau trận mưa rào đầu hạ, dòng nước đã ăm ắp trôi, ríu rít vỗ về hai bờ cỏ mật xanh rì." Từ láy "ăm ắp" và từ nhân hóa "ríu rít vỗ về" gợi tả sự hồi sinh thế nào?',
      'Mực nước dâng đầy tràn trề sức sống ("ăm ắp") cùng âm thanh tươi vui, âu yếm đánh thức cỏ cây đôi bờ ("ríu rít vỗ về")',
      [
        'Cơn lũ dữ cuốn sạt lở hết hai bờ đất khiến cỏ mật bị ngập úng chết khô',
        'Con lạch vẫn cạn trơ sỏi đá chưa có một giọt nước mưa nào chảy xuống',
        'Đàn chim sẻ sà xuống nhặt sỏi dưới lòng lạch khô vào buổi chiều'
      ],
      '"Ăm ắp" gợi hình ảnh đầy đặn mát lành, còn "ríu rít vỗ về" nhân hóa tiếng nước chảy nhẹ nhàng đầy tình thương với bờ cỏ.'
    ],
    [
      'Trong khổ thơ "Nếu chúng mình có phép lạ / Bắt hạt giống nảy mầm nhanh / Chớp mắt thành cây đầy quả / Tha hồ hái chén ngọt lành." (Định Hải), ước mơ của các bạn nhỏ thể hiện nét đẹp gì của tâm hồn tuổi thơ?',
      'Ước mơ hồn nhiên, giàu trí tưởng tượng và hướng tới việc đem lại niềm vui, sự no ấm tốt lành cho cuộc sống',
      [
        'Thái độ lười lao động không muốn tự tay trồng và tưới một cây xanh nào',
        'Mong muốn dùng phép thuật để tranh giành hoa quả của người khác',
        'Nỗi buồn chán vì cây ăn quả trong vườn không bao giờ ra trái ngọt'
      ],
      'Bài thơ "Nếu chúng mình có phép lạ" bay bổng những ước mơ nhân ái, hồn nhiên muốn làm thế giới tươi đẹp, hòa bình, ấm no.'
    ],
    [
      'Đọc câu văn: "Trưa hè, tiếng võng kẽo kẹt hòa nhịp cùng lời bà ru trầm bổng đưa tuổi thơ tôi trôi êm như con thuyền nhỏ giữa dòng sông mát." Nghệ thuật nổi bật làm nên chất thơ của câu văn là:',
      'Kết hợp từ láy tượng thanh/gợi cảm ("kẽo kẹt, trầm bổng") với phép so sánh giàu liên tưởng ("trôi êm như con thuyền nhỏ giữa dòng sông mát")',
      [
        'Sử dụng liên tiếp bốn trạng ngữ chỉ mục đích và nguyên nhân ở đầu câu',
        'Dùng dấu ngoặc đơn và dấu gạch nối để giải thích cấu tạo chiếc võng đay',
        'Đặt câu hỏi để tìm hiểu chiều dài thực tế của dòng sông quê ngoại'
      ],
      'Âm thanh "kẽo kẹt, trầm bổng" hòa vào hình ảnh so sánh giấc ngủ trưa êm đềm như con thuyền trên sông mát gợi kỉ niệm tuổi thơ sâu lắng.'
    ],
    [
      'Khi viết phần Mở bài theo kiểu GIÁN TIẾP cho bài văn tả cây bàng trước lớp học, cách mở bài nào dưới đây đúng là mở bài gián tiếp?',
      'Nhắc lại kỉ niệm những buổi ra chơi râm mát tuổi học trò dưới vòm lá sân trường, từ đó dẫn dắt tự nhiên vào hình ảnh cây bàng già gắn bó trước cửa lớp.',
      [
        'Viết ngay một câu duy nhất: "Trước cửa lớp 4A của em có trồng một cây bàng rất to và mát."',
        'Kể chi tiết quy trình sản xuất giấy viết vở từ gỗ bạch đàn trong nhà máy công nghiệp.',
        'Liệt kê danh sách ba mươi lăm bạn học sinh của lớp 4A theo thứ tự bảng chữ cái.'
      ],
      'Mở bài trực tiếp giới thiệu ngay đối tượng ở câu đầu; còn mở bài gián tiếp đi từ kỉ niệm, khung cảnh, mùa... liên quan rồi dẫn tự nhiên tới đối tượng miêu tả.'
    ],
    [
      'Khi viết phần Kết bài theo kiểu MỞ RỘNG cho bài văn tả chú chó trung thành của gia đình, cách viết nào đúng là kết bài mở rộng?',
      'Từ tình cảm yêu quý chú chó nhà mình, mở rộng suy nghĩ về sự gắn bó thân thiết và trách nhiệm yêu thương, bảo vệ các loài vật nuôi quanh con người.',
      [
        'Chỉ viết đúng một câu ngắn: "Em rất yêu quý chú chó Mực của nhà em." rồi chấm hết bài.',
        'Quay lại tả tiếp chi tiết bốn bàn chân và chiếc đuôi của chú chó chưa kịp tả ở thân bài.',
        'Chuyển sang kể về chuyến đi tắm biển Nha Trang của gia đình vào kì nghỉ hè năm ngoái.'
      ],
      'Kết bài không mở rộng chỉ nêu cảm nghĩ gói gọn về đối tượng rồi dừng; kết bài mở rộng nâng lên thành suy ngẫm, liên hệ rộng hơn và dư âm sâu sắc.'
    ],
    [
      'Đọc đoạn văn: "Ngọn đèn bàn nhỏ bé tỏa vòng sáng vàng dịu trên trang vở trắng. Ngoài hiên, gió đêm thu se lạnh khẽ lay cành mộc hương tỏa mùi thơm thanh khiết vào khung cửa sổ. Trong khoảng sáng ấm áp ấy, tiếng ngòi bút sột soạt đều đặn viết tiếp ước mơ của cậu học trò nhỏ." Các chi tiết trong đoạn phối hợp những giác quan nào?',
      'Thị giác (ánh sáng vàng dịu, trang vở trắng), xúc giác (gió se lạnh, ấm áp), khứu giác (hương mộc thơm thanh khiết) và thính giác (tiếng bút sột soạt)',
      [
        'Chỉ có duy nhất vị giác khi nếm các món bánh ngọt đặt trên bàn học',
        'Chỉ có duy nhất thính giác nghe tiếng còi tàu vang dội ngoài bến cảng',
        'Không sử dụng giác quan nào mà chỉ nêu các số liệu đo đạc bằng thước'
      ],
      'Đoạn văn huy động đa giác quan (nhìn, cảm nhận hơi lạnh/ấm, ngửi hương hoa, nghe tiếng ngòi bút) tạo bức tranh đêm học bài sống động, truyền cảm.'
    ],
    [
      'Trong câu "Cơn bão đi qua để lại những cành cây gãy ngổn ngang, nhưng ngay sáng hôm sau tiếng cưa, tiếng búa dựng lại nhịp cầu đã vang lên rộn rã khắp hòn đảo.", từ nối "nhưng" và từ láy "rộn rã" làm nổi bật điều gì?',
      'Sự chuyển biến mạnh mẽ từ khung cảnh thiệt hại sau bão sang khí thế lao động khẩn trương, lạc quan phục hồi cuộc sống của người dân đảo',
      [
        'Sự buồn bã cam chịu của dân đảo ngồi nhìn cây cầu gãy không ai sửa chữa',
        'Cơn bão vẫn đang tiếp tục thổi mạnh hơn vào buổi sáng ngày hôm sau',
        'Người dân trên đảo chặt nốt những cây xanh còn lại để mở sân bóng đá'
      ],
      'Quan hệ tương phản qua từ "nhưng" cùng âm hưởng "rộn rã" tôn vinh sức sống quật cường, tinh thần chung tay xây dựng lại quê hương sau bão.'
    ],
    [
      'Đọc hai dòng thơ: "Quê hương mỗi người chỉ một / Như là chỉ một mẹ thôi." (Đỗ Trung Quân). Phép so sánh quê hương với "mẹ" có sức lay động sâu sắc vì sao?',
      'Khẳng định vị trí duy nhất, thiêng liêng không gì thay thế được của quê hương nơi sinh thành, nuôi dưỡng mỗi con người',
      [
        'Vì tên địa danh quê hương của ai cũng được đặt giống hệt tên của người mẹ',
        'Vì mỗi người chỉ được phép sinh sống cố định ở một ngôi nhà suốt cả cuộc đời',
        'Chỉ nhằm đếm số lượng từ đơn xuất hiện trong hai dòng thơ lục bát'
      ],
      'Đặt quê hương ngang hàng với người mẹ duy nhất nâng tình yêu quê hương thành tình cảm máu thịt thiêng liêng sâu thẳm nhất.'
    ],
    [
      'Trong câu "Những bậc đá rêu phong dẫn lên cổng thành cổ nằm im lìm như đang cất giữ bao câu chuyện thầm kín của trăm năm trước.", từ ghép "rêu phong" và phép nhân hóa "cất giữ câu chuyện" gợi vẻ đẹp gì?',
      'Vẻ đẹp cổ kính, trầm mặc nhuốm màu thời gian lịch sử của di tích quê hương',
      [
        'Vẻ hiện đại sáng bóng của tòa nhà kính vừa mới khánh thành hôm qua',
        'Cảnh trơn trượt nguy hiểm cần phải phá bỏ hết các bậc đá cổ đi',
        'Không khí ồn ào náo nhiệt của khu vui chơi giải trí cuối tuần'
      ],
      '"Rêu phong" gợi dấu ấn thời gian lâu đời, kết hợp nhân hóa "cất giữ bao câu chuyện" làm di tích cổ hiện lên trang nghiêm, giàu chiều sâu văn hóa.'
    ],
    [
      'Chọn từ láy thay thế cho cụm "rất nhỏ và nhiều" trong câu: "Mưa xuân rơi (rất nhỏ và nhiều) như rắc bụi phấn trắng trên vòm nhãn." để câu văn giàu hình ảnh nhất:',
      'lất phất (hoặc li ti, phơi phới)',
      ['ào ạt', 'xối xả', 'ầm ầm'],
      'Mưa xuân nhẹ như bụi phấn bay thì dùng từ láy "lất phất / li ti" mới chuẩn xác; còn "ào ạt, xối xả, ầm ầm" là mưa rào, mưa bão lớn.'
    ],
    [
      'Khi viết một bức thư thăm hỏi và chia sẻ với các bạn học sinh vùng vừa chịu ảnh hưởng bão lũ (Tập làm văn Lớp 4), giọng điệu và nội dung nào phù hợp nhất?',
      'Chân thành, đồng cảm, động viên ấm áp và chia sẻ món quà nhỏ (sách vở, đồ dùng) với thái độ trân trọng tình bạn',
      [
        'Khoe thật nhiều đồ chơi đắt tiền và chuyến đi nghỉ mát sang trọng của mình',
        'Dùng giọng ra lệnh yêu cầu các bạn phải trả lời thư ngay trong ngày mai',
        'Chỉ chép lại bản tin dự báo thời tiết mà không có lời hỏi thăm nào'
      ],
      'Thư thăm hỏi bạn vùng thiên tai cần thể hiện sự sẻ chia nhân ái, tế nhị, khích lệ tinh thần vượt khó đúng tinh thần "Lá lành đùm lá rách".'
    ],
    [
      'Đọc câu văn: "Dòng kênh xanh thẳng tắp vươn dài ra cánh đồng như một nét kẻ bạc hào phóng đem dòng nước mát nuôi lúa đương thì." Từ "hào phóng" được dùng nhân hóa cho dòng kênh có ý nghĩa gì?',
      'Ca ngợi dòng kênh dồi dào nguồn nước ngọt, rộng mở ban tặng phù sa và sự sống trù phú cho cả cánh đồng lớn',
      [
        'Cho biết dòng kênh được xây tốn rất nhiều tiền bạc của hợp tác xã',
        'Phê phán dòng kênh làm chảy lãng phí hết nước ngọt ra ngoài biển mặn',
        'Giải thích dòng kênh chỉ có nước vào đúng một ngày duy nhất trong năm'
      ],
      '"Hào phóng" (rộng rãi, sẵn lòng ban tặng) nhân hóa vẻ đẹp trù phú, ân tình của công trình thủy lợi nuôi dưỡng mùa màng.'
    ],
    [
      'Sắp xếp 4 câu sau thành đoạn văn miêu tả "Cây cầu gỗ sau cơn mưa" theo trình tự quan sát từ bao quát đến chi tiết hợp lí nhất:\n(1) Từng tấm ván mặt cầu vừa được nước mưa gội sạch ánh lên màu nâu mật ấm áp dưới nắng mới.\n(2) Cơn mưa chiều vừa tạnh, chiếc cầu gỗ bắc qua suối Mơ hiện ra tươi tắn như vừa khoác tấm áo mới.\n(3) Trên thành lan can, vài giọt nước còn đọng tròn xoe, lấp lánh như những hạt pha lê nhỏ trước làn gió nhẹ.\n(4) Không lâu sau, tiếng bước chân và tiếng cười nói của bà con qua cầu lại ngân vang làm bừng sáng cả góc đảo.',
      '(2) → (1) → (3) → (4)',
      [
        '(3) → (1) → (4) → (2)',
        '(4) → (2) → (3) → (1)',
        '(1) → (4) → (2) → (3)'
      ],
      'Mạch miêu tả chuẩn xác: cái nhìn bao quát ngay sau mưa (2) → chi tiết mặt ván cầu (1) → chi tiết giọt nước trên lan can (3) → nhịp sống con người trở lại trên cầu (4).'
    ],
    [
      'Trong câu "Mỗi trang sách hay mở ra trước mắt em một chân trời tri thức mới mẻ và kì thú.", cụm từ "chân trời tri thức" gợi hình ảnh gì?',
      'Ví thế giới hiểu biết rộng lớn, vô tận mà sách mang lại giống như đường chân trời bao la luôn mời gọi khám phá',
      [
        'Cho biết chỉ khi mang sách ra đứng ở bờ biển nhìn chân trời mới đọc hiểu được',
        'Giới hạn kiến thức trong sách chỉ gói gọn ở các bài học về bầu trời và mây',
        'Khuyên học sinh chỉ nên ngắm bìa sách từ đằng xa chứ không cần mở trang ruột'
      ],
      'Ẩn ý ví von "chân trời tri thức" mở ra không gian hiểu biết khoáng đạt, khơi dậy niềm say mê đọc sách và khám phá.'
    ],
    [
      'Đọc hai dòng thơ: "Ví mà đổi phận làm trai được / Thì sự anh hùng há bấy nhiêu!" (Bà Huyện Thanh Quan / Hồ Xuân Hương — thơ xưa nói chí khí nữ anh hùng). Trong chủ điểm "Dũng cảm" Lớp 4 (như gương Hai Bà Trưng, Bà Triệu), truyền thống phụ nữ Việt Nam nổi bật qua phẩm chất nào?',
      'Anh hùng, bất khuất, giàu lòng yêu nước và khí phách hiên ngang chẳng kém đấng nam nhi khi Tổ quốc lâm nguy',
      [
        'Chỉ quen làm việc thêu thùa trong nhà, không bao giờ tham gia giữ nước',
        'Luôn chờ đợi sự che chở chứ không dám đứng lên lãnh đạo nghĩa quân',
        'Chỉ tham gia các lễ hội mùa xuân khi đất nước đã hoàn toàn thái bình'
      ],
      'Hình tượng Hai Bà Trưng, Bà Triệu ("Tôi muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ...") khẳng định khí phách anh hùng bất khuất của phụ nữ Việt Nam.'
    ]
  ]

  for (const [q, ans, wr, exp] of hardBank) {
    if (col.count('hard') >= TARGET_NEW) break
    col.add('hard', q, ans, wr, exp)
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade4Questions()
