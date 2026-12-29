import { tiengVietQuestions } from './seed'
import { TiengVietQuestionCollector } from './helpers'
import type { Question } from '../types'

type QA = readonly [
  question: string,
  correct: string,
  wrongs: readonly [string, string, string],
  explanation: string
]

function buildGrade6Questions(): readonly Question[] {
  const reserved = tiengVietQuestions.map(q => q.question)
  const col = new TiengVietQuestionCollector(6, reserved)
  const TARGET_NEW = 96 // 4 seed + 96 new = 100 unique per difficulty (300 total for Grade 6)

  // ============================================================================
  // EASY — Nhận biết Ngữ văn 6: Truyền thuyết, cổ tích, thần thoại, truyện đồng thoại;
  // ngôi kể thứ nhất/thứ ba; luật thơ lục bát; từ thuần Việt & từ mượn (Hán Việt, Âu - Mĩ)
  // ============================================================================
  const easyBank: readonly QA[] = [
    // 1. Truyền thuyết, cổ tích, thần thoại, truyện đồng thoại Lớp 6 (26 câu)
    ['Đặc trưng nổi bật nhất giúp phân biệt thể loại TRUYỀN THUYẾT với truyện cổ tích là gì?', 'Truyền thuyết kể về các nhân vật và sự kiện có liên quan đến lịch sử thời quá khứ, thể hiện thái độ và cách đánh giá của nhân dân đối với lịch sử', ['Truyền thuyết chỉ kể về loài vật được nhân hóa có tính cách như trẻ em hiện đại', 'Truyền thuyết hoàn toàn không bao giờ sử dụng bất kì chi tiết tưởng tượng kì ảo nào', 'Truyền thuyết được viết bằng thể thơ lục bát bởi một tác giả hiện đại có tên cụ thể'], 'Truyền thuyết luôn gắn với cái lõi sự kiện/nhân vật lịch sử dân tộc (như thời Hùng Vương, khởi nghĩa Lam Sơn), phủ lớp yếu tố kì ảo tôn vinh công lao tiền nhân.'],
    ['Tác phẩm "Con Rồng cháu Tiên" thuộc thể loại văn học dân gian nào?', 'Truyền thuyết', ['Truyện ngụ ngôn', 'Truyện cười dân gian', 'Kịch lịch sử'], '"Con Rồng cháu Tiên" là truyền thuyết mở đầu thời đại Hùng Vương giải thích cội nguồn cao quý và tình đoàn kết của dân tộc Việt Nam.'],
    ['Tác phẩm "Sơn Tinh, Thủy Tinh" phản ánh hiện tượng tự nhiên và khát vọng lịch sử nào của cư dân Việt cổ?', 'Hiện tượng lũ lụt hằng năm ở lưu vực sông Hồng và sức mạnh, ước mơ chế ngự thiên tai bảo vệ mùa màng của nhân dân ta', ['Cách chế tạo thuyền buồm vượt biển đi buôn bán với các nước phương Tây', 'Nguồn gốc hình thành các mỏ khoáng sản kim loại đồng ở vùng trung du', 'Phong tục tổ chức thi giải đố chữ Hán trong cung đình thời phong kiến'], 'Hình tượng Sơn Tinh dâng núi thắng Thủy Tinh dâng nước phản ánh công cuộc trị thủy đắp đê chống lũ kiên cường thời dựng nước.'],
    ['Trong truyền thuyết "Bánh chưng, bánh giầy", nhân vật Lang Liêu được vua Hùng truyền ngôi nhờ phẩm chất và ý nghĩa lễ vật nào?', 'Sự hiếu thảo, chăm chỉ lao động và biết trân trọng hạt gạo – thành quả nông nghiệp nuôi sống con người, tượng trưng cho Trời và Đất', ['Tìm được nhiều châu báu sơn hào hải vị hiếm có dưới đáy biển Đông', 'Có sức khỏe phi thường nhổ bật cả bụi tre ngà đầu làng đánh giặc', 'Giải được bài toán cân voi hóc búa của sứ giả nước ngoài mang tới'], 'Bánh chưng vuông tượng Đất, bánh giầy tròn tượng Trời làm từ gạo nếp thơm đề cao văn minh lúa nước và lòng hiếu thảo.'],
    ['Truyền thuyết "Sự tích Hồ Gươm" gắn liền với cuộc khởi nghĩa lịch sử nào của dân tộc ta ở thế kỉ XV?', 'Cuộc khởi nghĩa Lam Sơn chống quân Minh do Lê Lợi lãnh đạo', ['Cuộc kháng chiến chống quân Ân xâm lược thời Hùng Vương thứ sáu', 'Chiến thắng Bạch Đằng chống quân Nam Hán của Ngô Quyền năm 938', 'Cuộc khởi nghĩa Hai Bà Trưng mùa xuân năm 40 sau Công nguyên'], 'Chiếc gươm thần Thuận Thiên do Long Quân cho Lê Lợi mượn và trả lại trên hồ Tả Vọng gắn với khởi nghĩa Lam Sơn và khát vọng hòa bình.'],
    ['Thể loại TRUYỆN CỔ TÍCH thường tập trung kể về đối tượng nhân vật nào và gửi gắm ước mơ gì của nhân dân?', 'Kể về số phận các kiểu nhân vật đời thường (người mồ côi, người em út, người bất hạnh, người thông minh...), thể hiện ước mơ công lí "ở hiền gặp lành"', ['Chỉ kể về các vị thần khổng lồ sáng tạo ra vũ trụ, mặt trời và mặt trăng thuở sơ khai', 'Ghi chép chính xác ngày tháng năm diễn ra các trận đánh lịch sử có thật từng chi tiết', 'Trình bày các số liệu khoa học giải thích biến đổi khí hậu toàn cầu'], 'Cổ tích hướng về số phận con người nhỏ bé trong xã hội với niềm tin đạo đức thiện thắng ác, công bằng chiến thắng bất công.'],
    ['Trong truyện cổ tích "Sọ Dừa", vẻ đẹp cốt lõi mà tác giả dân gian muốn khẳng định qua nhân vật Sọ Dừa là gì?', 'Trân trọng tài năng, phẩm chất tốt đẹp bên trong con người chứ không đánh giá qua vẻ bề ngoài khiếm khuyết', ['Đề cao phép thuật biến hóa của các vị tiên trên thượng giới', 'Phê phán nghề chăn bò thuê trên các cánh đồng miền núi', 'Giải thích nguồn gốc cây dừa xiêm mọc dọc bờ biển miền Trung'], 'Sọ Dừa mang ngoại hình dị biệt nhưng thông minh, hiếu thảo, tài đức vẹn toàn — bài học nhân văn về giá trị nội tâm con người.'],
    ['Nhân vật chính trong truyện cổ tích "Em bé thông minh" thuộc kiểu nhân vật cổ tích quen thuộc nào?', 'Kiểu nhân vật thông minh (dùng trí tuệ dân gian sắc sảo vượt qua các thử thách, câu đố hóc búa)', ['Kiểu nhân vật dũng sĩ có sức mạnh cơ bắp diệt chằn tinh cứu công chúa', 'Kiểu nhân vật mang lốt vật xấu xí rồi trút bỏ lốt thành chàng trai khôi ngô', 'Kiểu nhân vật ngốc nghếch làm mọi việc máy móc gây tiếng cười châm biếm'], 'Em bé thông minh tiêu biểu cho trí khôn dân gian nhạy bén dựa trên vốn sống thực tiễn phong phú.'],
    ['Truyện cổ tích "Cây khế" gửi gắm bài học đạo đức dân gian nào qua kết cục của hai anh em?', 'Ca ngợi người em hiền lành, chăm chỉ, biết đủ và phê phán thói tham lam ích kỉ vô độ của người anh', ['Hướng dẫn cách trồng cây khế ngọt cho sai quả vào dịp cuối thu', 'Giải thích nguồn gốc các hòn đảo chứa vàng ở ngoài khơi biển xa', 'Khuyên mọi người nên may túi vải thật to rộng đến mười hai gang'], 'Hình ảnh túi ba gang (biết đủ, thật thà) đối lập túi mười hai gang (tham lam tự rước họa) là bài học nhân quả sâu sắc.'],
    ['Thể loại THẦN THOẠI (như "Thần Trụ Trời") có đặc điểm nổi bật nào?', 'Là thể loại tự sự dân gian ra đời sớm nhất, kể về các vị thần nhằm giải thích nguồn gốc vũ trụ, muôn loài và các hiện tượng tự nhiên bằng trí tưởng tượng hồn nhiên', ['Là thể loại kí ghi chép người thật việc thật trong các chuyến du hành hiện đại', 'Là truyện viết bằng văn vần lục bát phản ánh sinh hoạt làng quê thế kỉ XIX', 'Là văn bản hành chính ban hành nội quy bảo vệ di tích lịch sử'], 'Thần thoại ra đời từ thuở bình minh nhân loại với nhân vật trung tâm là các vị thần có tầm vóc vũ trụ sáng tạo thế giới.'],
    ['TRUYỆN ĐỒNG THOẠI (như "Bài học đường đời đầu tiên" trích \'Dế Mèn phiêu lưu kí\' của Tô Hoài) có đặc trưng gì?', 'Là truyện viết cho thiếu nhi, lấy loài vật hoặc đồ vật làm nhân vật được nhân hóa vừa mang đặc tính sinh học tự nhiên của loài vừa phản chiếu tâm lí, tính cách con người', ['Là truyện dân gian truyền miệng không có tên tác giả cụ thể', 'Là văn bản thông tin chỉ cung cấp kiến thức giải phẫu côn trùng khô khan', 'Là kịch bản sân khấu chỉ gồm toàn lời đối thoại không có lời người kể'], 'Truyện đồng thoại kết hợp tài tình tập tính loài vật sinh động với bài học làm người gần gũi lứa tuổi thiếu nhi.'],
    ['Văn bản "Bài học đường đời đầu tiên" được trích từ tác phẩm nổi tiếng nào và của nhà văn nào?', 'Trích từ "Dế Mèn phiêu lưu kí" của nhà văn Tô Hoài', ['Trích từ "Đất rừng phương Nam" của nhà văn Đoàn Giỏi', 'Trích từ "Quê nội" của nhà văn Võ Quảng', 'Trích từ "Tuổi thơ dữ dội" của nhà văn Phùng Quán'], '"Bài học đường đời đầu tiên" nằm ở chương I kiệt tác đồng thoại "Dế Mèn phiêu lưu kí" (1941) của Tô Hoài.'],
    ['Truyện đồng thoại "Giọt sương đêm" (Trần Đức Tiến) kể về vị khách đặc biệt nào ngủ trọ ở xóm Bờ Giậu giúp Bọ Dừa tỉnh ngộ nhớ quê nhà?', 'Thằn Lằn báo tin và chính Giọt sương đêm lạnh rơi xuống cổ làm Bọ Dừa bừng tỉnh nhớ quê hương sau bao năm mải mê buôn bán xa quê', ['Chú Dế Trũi rủ Bọ Dừa đóng bè cỏ đi chu du khắp năm châu bốn biển', 'Chim Cốc hung dữ mổ sập căn chòi lá của ông giáo Cóc dưới chân đê', 'Đàn Kiến Lửa khiêng chiếc lá sồi làm cầu qua vũng nước mưa đầu xóm'], 'Một giọt sương đêm thanh khiết rơi trên lá trúc ở xóm Bờ Giậu đã đánh thức nỗi nhớ quê sâu thẳm trong lòng bác Bọ Dừa.'
    ],
    ['Trong truyện ngắn "Bức tranh của em gái tôi" (Tạ Duy Anh), nhân vật cô em gái Mèo có năng khiếu đặc biệt ở môn nghệ thuật nào?', 'Hội họa (vẽ tranh với tâm hồn trong sáng, nhân hậu)', ['Biểu diễn đàn tì bà cổ truyền', 'Điêu khắc tượng gỗ dân gian', 'Sáng tác kịch bản múa rối nước'], 'Bé Phương (Mèo) say mê tự pha chế màu vẽ và đoạt giải Nhất quốc tế với bức tranh "Anh trai tôi" đầy tình thương trong trẻo.'],
    ['Trong truyện ngắn "Vừa nhắm mắt vừa mở cửa sổ" (Nguyễn Ngọc Thuần), người bố đã dạy cậu bé trò chơi thú vị gì trong khu vườn?', 'Nhắm mắt lại chạm tay và ngửi hương để đoán đúng tên từng bông hoa, lắng nghe bước chân để nhận ra khoảng cách và trân trọng món quà cuộc sống', ['Dùng kính viễn vọng quan sát các chòm sao trên bầu trời mùa hạ', 'Đóng những chiếc chong chóng tre cắm dọc bờ rào đón gió chiều', 'Tập chèo xuồng ba lá qua con rạch nhỏ dẫn ra cánh đồng sen'], 'Nhắm mắt cảm nhận khu vườn bằng xúc giác, khứu giác, thính giác dạy cậu bé mở rộng cánh cửa tâm hồn tinh tế và yêu thương.'
    ],
    ['Chi tiết kì ảo (chi tiết hoang đường, thần kì) trong truyền thuyết và cổ tích có vai trò gì?', 'Tăng sức hấp dẫn lôi cuốn cho câu chuyện, đồng thời thể hiện sự tôn kính anh hùng hoặc ước mơ công lí, sức mạnh kì diệu của nhân dân', ['Chứng minh người xưa không phân biệt được ban ngày với ban đêm', 'Dùng làm số liệu thống kê chính xác cho môn Lịch sử và Địa lí', 'Làm giảm giá trị nhân văn của các nhân vật chính diện trong truyện'], 'Chi tiết kì ảo (Gióng vươn vai thành tráng sĩ, niêu cơm Thạch Sanh ăn hết lại đầy...) là phương tiện nghệ thuật giàu ý nghĩa biểu tượng.'
    ],
    ['Cốt truyện của một văn bản truyện tự sự thường là gì?', 'Chuỗi các sự việc chính được sắp xếp theo một trình tự nhất định và có mối liên hệ nhân quả/logic chặt chẽ với nhau từ mở đầu đến kết thúc', ['Danh sách tất cả các tính từ chỉ màu sắc có mặt trong văn bản', 'Lời giới thiệu tiểu sử năm sinh quê quán của tác giả ở cuối trang', 'Số lượng dòng chữ và dấu chấm phẩy được nhà in trình bày'], 'Cốt truyện kết nối các sự việc nòng cốt xoay quanh xung đột/thử thách để bộc lộ tính cách nhân vật và chủ đề tác phẩm.'
    ],
    ['Nhân vật chính trong truyện tự sự được nhận diện qua dấu hiệu nào?', 'Là nhân vật xuất hiện xuyên suốt các sự việc quan trọng và giữ vai trò trung tâm trong việc thể hiện chủ đề, tư tưởng của tác phẩm', ['Là bất kì nhân vật nào chỉ xuất hiện thoáng qua ở câu cuối cùng', 'Bắt buộc lúc nào cũng phải là một vị vua hoặc một vị thần trên trời', 'Là người biên tập cuốn sách giáo khoa in văn bản truyện đó'], 'Nhân vật chính (như Dế Mèn, Thánh Gióng, Thạch Sanh, người anh trai trong "Bức tranh của em gái tôi") dẫn dắt trục sự kiện và tư tưởng truyện.'
    ],
    ['Trong truyện "Gió lạnh đầu mùa" (Thạch Lam), hành động đẹp đẽ nào của hai chị em Sơn và Lan đối với bé Hiên khiến người đọc xúc động?', 'Thương Hiên nghèo co ro trong manh áo rách giữa gió bấc đầu mùa nên bàn nhau đem chiếc áo bông cũ ấm áp tặng cho Hiên', ['Mời Hiên đi xem gánh xiếc lưu động vừa về biểu diễn ở sân chợ huyện', 'Chia cho Hiên quyển tập vẽ màu nước mới mua trên phố tỉnh', 'Dạy Hiên cách đếm các ngôi sao sáng trên bầu trời đêm mùa đông'], 'Tấm lòng thơm thảo, trong sáng của chị em Sơn – Lan cùng cách cư xử tế nhị, nhân hậu của hai người mẹ tỏa hơi ấm tình người giữa gió lạnh đầu mùa.'
    ],
    ['Trong bài kí "Cô Tô" của nhà văn Nguyễn Tuân, cảnh mặt trời mọc trên biển đảo Cô Tô được quan sát vào thời điểm nào?', 'Buổi bình minh rực rỡ, tinh khôi ngay sau khi trận bão dữ dội vừa đi qua', ['Buổi hoàng hôn mùa đông âm u đầy sương mù dày đặc', 'Đêm khuya không trăng sao khi cơn bão đang ở cấp mạnh nhất', 'Buổi trưa nắng hạn kéo dài suốt ba tháng không có mưa'], 'Sau trận bão gội sạch chân trời, mặt trời nhô lên trên biển Cô Tô "tròn trĩnh phúc hậu như lòng đỏ một quả trứng thiên nhiên đầy đặn".'
    ],
    ['Thể loại HỒI KÍ trong chương trình Ngữ văn 6 có đặc trưng cơ bản là gì?', 'Ghi lại những sự việc có thật trong quá khứ mà chính tác giả (người kể xưng "tôi") đã trực tiếp trải qua hoặc chứng kiến, gắn với cảm xúc hồi tưởng chân thực', ['Sáng tạo hoàn toàn các phép thuật thần tiên không có thật ngoài đời', 'Dự đoán các phát minh công nghệ ở thế kỉ XXV trong tương lai xa', 'Chỉ gồm các dòng thơ bốn chữ gieo vần chân đều đặn'], 'Hồi kí kết hợp tính xác thực của kí ức đời sống/lịch sử với cảm xúc chủ quan chân thành của người trực tiếp chứng kiến.'
    ],
    ['Thể loại DU KÍ (như văn bản "Hang Én" của Hà My) tập trung ghi chép nội dung gì?', 'Hành trình chuyến đi khám phá một vùng đất, thắng cảnh có thật cùng những quan sát thiên nhiên, văn hóa và trải nghiệm, cảm xúc của người viết', ['Cuộc tranh luận triết học trừu tượng trong một phòng họp đóng kín', 'Các định lí hình học phẳng và công thức tính diện tích đa giác', 'Câu chuyện loài kiến và loài ve sầu nói chuyện bằng tiếng người'], 'Du kí đưa người đọc đồng hành qua từng chặng đường khám phá cảnh quan thiên nhiên kì vĩ với trải nghiệm sống động.'
    ],
    ['Trong truyền thuyết "Thánh Gióng", chi tiết bà con làng xóm vui lòng góp gạo nuôi cậu bé Gióng ăn mãi không no thể hiện điều gì?', 'Tinh thần đoàn kết toàn dân: sức mạnh đánh giặc cứu nước của người anh hùng được nuôi dưỡng từ chính tình thương và sức mạnh của nhân dân', ['Sự hiếu kì muốn xem một cậu bé ăn hết bao nhiêu nồi cơm mỗi ngày', 'Nạn đói kém mất mùa đang xảy ra ở khắp các làng quê thời cổ', 'Phong tục thi nấu cơm ngon giữa các thôn xóm vào dịp đầu xuân'], 'Gióng lớn lên bằng cơm gạo, cà muối của bà con — biểu tượng sâu sắc cho sức mạnh anh hùng bắt rễ từ khối đại đoàn kết nhân dân.'
    ],
    ['Trong truyện cổ tích "Thạch Sanh", âm thanh của vật thần kì nào do Thạch Sanh gảy lên đã khiến quân mười tám nước chư hầu bủn rủn tay chân, xin cởi giáp quy hàng?', 'Tiếng đàn thần (gợi lòng nhân ái, khát vọng hòa bình và nỗi nhớ quê hương khiến quân giặc tự tan rã không cần đổ máu)', ['Tiếng trống đồng sấm sét làm sập toàn bộ chiến thuyền quân giặc', 'Tiếng tù và bằng sừng tê giác gọi gió bão cuốn trôi doanh trại', 'Tiếng chuông vàng treo trên đỉnh tháp đá cao giữa kinh thành'], 'Tiếng đàn thần của Thạch Sanh là biểu tượng nhân đạo tuyệt đẹp của tâm hồn Việt: lấy chính nghĩa, nhân văn và yêu chuộng hòa bình cảm hóa kẻ thù.'
    ],
    ['Sau khi dẹp tan quân xâm lược, cả Thánh Gióng (bay về trời không màng bổng lộc) và Hồ Gươm (trả lại gươm thần giữa hồ xanh) đều thể hiện nét đẹp truyền thống nào của dân tộc ta?', 'Đánh giặc vì nghĩa lớn bảo vệ Tổ quốc và khát vọng tha thiết được sống trong hòa bình bền lâu sau chiến thắng', ['Ước muốn mở rộng chinh phạt sang lãnh thổ các quốc gia láng giềng', 'Sự tiếc nuối vì mất đi những vũ khí bằng sắt và đồng quý giá', 'Quan niệm người anh hùng không được phép sống gần gũi với dân làng'], 'Bay về trời / trả gươm báu khẳng định chí khí vô tư cao đẹp và bản chất yêu chuộng hòa bình ngàn đời của dân tộc Việt Nam.'
    ],
    ['Trong văn bản tự sự, phần lời văn thuật lại sự việc, giới thiệu bối cảnh và miêu tả ngoại hình, hành động nhân vật thuộc về ai?', 'Lời của người kể chuyện', ['Chỉ thuộc về lời đối thoại của nhân vật phụ', 'Lời chú thích của nhà xuất bản ở bìa sau', 'Lời mục lục tra cứu ở đầu cuốn sách'], 'Văn bản truyện phân biệt rõ lời người kể chuyện (dẫn dắt, miêu tả, trần thuật) và lời nhân vật (đối thoại hoặc độc thoại).'
    ],

    // 2. Ngôi kể thứ nhất & ngôi kể thứ ba (22 câu)
    ['Trong văn bản tự sự, khi người kể chuyện giấu mình đi (không xưng "tôi") và gọi tên các nhân vật (Thánh Gióng, Thạch Sanh, Sơn, Lan...), truyện được kể theo ngôi nào?', 'Ngôi thứ ba', ['Ngôi thứ nhất', 'Ngôi thứ hai đối thoại trực tiếp', 'Không có ngôi kể nào cả'], 'Kể theo ngôi thứ ba, người kể giấu mặt, gọi nhân vật bằng tên/danh xưng của họ và có thể linh hoạt quan sát rộng khắp mọi không gian.'
    ],
    ['Trong văn bản "Bài học đường đời đầu tiên", nhân vật Dế Mèn trực tiếp xưng "tôi" để kể lại câu chuyện của chính mình. Đó là ngôi kể nào?', 'Ngôi thứ nhất', ['Ngôi thứ ba', 'Ngôi kể giấu mặt khách quan', 'Ngôi kể truyền thuyết cổ đại'], 'Khi người kể xưng "tôi" (hoặc "chúng tôi") trực tiếp tham gia, chứng kiến câu chuyện thì đó là ngôi kể thứ nhất.'
    ],
    ['Ưu điểm nổi bật của việc sử dụng NGÔI KỂ THỨ NHẤT (như người anh xưng "tôi" trong \'Bức tranh của em gái tôi\') là gì?', 'Giúp nhân vật trực tiếp bộc lộ chân thực, sâu sắc những diễn biến tâm lí, sự ăn năn hối hận tinh vi bên trong nội tâm của chính mình', ['Cho phép người kể biết rõ mọi bí mật ở những nơi mà nhân vật "tôi" chưa từng đặt chân tới hay nghe kể lại', 'Giúp câu chuyện hoàn toàn loại bỏ hết mọi cảm xúc chủ quan của con người', 'Bắt buộc câu chuyện phải kết thúc bằng sự xuất hiện của ông Bụt'], 'Ngôi thứ nhất tạo độ tin cậy tâm tình rất cao, đặc biệt đắc địa khi khám phá chiều sâu tự nhận thức, hối hận của nhân vật.'
    ],
    ['Ưu điểm nổi bật của NGÔI KỂ THỨ BA (như trong các truyền thuyết, cổ tích và truyện \'Gió lạnh đầu mùa\') là gì?', 'Người kể có điểm nhìn linh hoạt, bao quát tự do nhiều không gian, thời gian và thế giới nội tâm của nhiều nhân vật khác nhau', ['Người kể trực tiếp xưng "tôi" đóng vai nhân vật chính trong mọi cảnh', 'Chỉ được phép kể những gì diễn ra trong vòng một giờ đồng hồ', 'Không được phép miêu tả cảnh thiên nhiên hay ngoại hình nhân vật'], 'Ngôi thứ ba mở rộng tầm bao quát khách quan, linh hoạt dịch chuyển điểm nhìn giữa các tuyến nhân vật và bối cảnh.'
    ],
    ['Nếu đổi ngôi kể trong "Bài học đường đời đầu tiên" từ ngôi thứ nhất ("tôi" – Dế Mèn tự kể) sang ngôi thứ ba (gọi "Dế Mèn"), sắc thái câu chuyện sẽ thay đổi như thế nào?', 'Câu chuyện bớt đi giọng tự thú, tự kiểm điểm thấm thía đầy day dứt của chính người trong cuộc khi nhìn lại lỗi lầm tuổi trẻ', ['Nội dung cốt truyện sẽ biến thành truyện cổ tích thần kì có phép biến hóa', 'Nhân vật Dế Choắt sẽ trở thành kẻ hung hăng trêu chọc chị Cốc', 'Bối cảnh bờ cỏ đầm nước sẽ biến thành thành phố hiện đại trên mặt trăng'], 'Dế Mèn tự xưng "tôi" kể lại bài học đường đời khiến lời ăn năn trước nấm mộ Dế Choắt chân thành, thấm thía hơn bất kì lời phán xét từ bên ngoài nào.'
    ],
    ['Các truyền thuyết dân gian ("Thánh Gióng", "Sơn Tinh, Thủy Tinh", "Sự tích Hồ Gươm") đều được kể theo ngôi kể nào?', 'Ngôi thứ ba', ['Ngôi thứ nhất do chính vua Hùng xưng "tôi" viết lại', 'Ngôi thứ nhất do Rùa Vàng trực tiếp cầm bút ghi nhật kí', 'Không có người kể chuyện dẫn dắt sự việc'], 'Kho tàng truyền thuyết và cổ tích dân gian truyền miệng đều sử dụng ngôi kể thứ ba với giọng điệu ngưỡng vọng hoặc đồng cảm của cộng đồng.'
    ],
    ['Khi viết bài văn "Kể lại một trải nghiệm đáng nhớ của bản thân" (Tập làm văn Lớp 6), học sinh bắt buộc phải lựa chọn ngôi kể nào?', 'Ngôi thứ nhất (xưng "tôi" hoặc "em") vì chính người viết là người trực tiếp trải qua câu chuyện ấy', ['Ngôi thứ ba giấu mình hoàn toàn và không nhắc gì tới bản thân', 'Không dùng bất kì từ xưng hô nào trong suốt cả bài viết dài', 'Đóng vai một vị thần trong thần thoại để giải thích nguồn gốc núi lửa'], 'Kể trải nghiệm cá nhân của chính mình đòi hỏi dùng ngôi thứ nhất ("tôi / em") để tái hiện sự việc và cảm xúc, bài học rút ra chân thực nhất.'
    ],
    ['Trong đoạn trích: "Tôi đứng lặng rất lâu trước bức tranh \'Anh trai tôi\'. Nhìn ánh mắt trong veo của nhân vật trong tranh, tôi bỗng thấy ngỡ ngàng rồi xấu hổ.", người kể chuyện là ai?', 'Nhân vật người anh trai (kể theo ngôi thứ nhất xưng "tôi")', ['Cô em gái Mèo (kể theo ngôi thứ nhất)', 'Người chú họa sĩ đứng bên cạnh (kể theo ngôi thứ ba)', 'Mẹ của hai anh em đứng ngoài phòng triển lãm'], 'Người xưng "tôi" đứng ngắm bức tranh "Anh trai tôi" với cảm xúc ngỡ ngàng → tự hào → xấu hổ chính là người anh trai.'
    ],
    ['Trong câu văn: "Thạch Sanh vội vã xuống hang sâu cứu công chúa, chẳng ngờ Lý Thông trên miệng hang đã nhẫn tâm lấp đá hòng cướp công.", câu văn được trần thuật ở ngôi nào?', 'Ngôi thứ ba', ['Ngôi thứ nhất do Thạch Sanh xưng "tôi"', 'Ngôi thứ nhất do Lý Thông xưng "tôi"', 'Lời độc thoại trực tiếp trong dấu ngoặc kép'], 'Người kể giấu mình, gọi tên cả hai nhân vật "Thạch Sanh" và "Lý Thông" → ngôi kể thứ ba.'
    ],
    ['Trong văn bản hồi kí và du kí (như "Hang Én"), người kể chuyện thường xưng như thế nào và nhân vật "tôi" ấy là ai?', 'Kể theo ngôi thứ nhất (xưng "tôi / chúng tôi"), trong đó người kể chính là tác giả ngoài đời thực trực tiếp tham gia hành trình', ['Kể theo ngôi thứ ba hoàn toàn hư cấu không có chuyến đi thật nào', 'Nhân vật "tôi" là một chú chim én được nhân hóa biết viết nhật kí', 'Không có sự xuất hiện của con người trong toàn bộ bài du kí'], 'Khác với truyện hư cấu (nhân vật "tôi" do nhà văn sáng tạo), trong hồi kí/du kí người xưng "tôi" chính là bản thân tác giả ghi lại trải nghiệm thật.'
    ],
    ['Khi nhân vật tự nói thầm với chính mình trong tâm trí (không phát ra lời đối đáp với người khác), hình thức ngôn ngữ đó trong truyện gọi là gì?', 'Độc thoại nội tâm', ['Đối thoại tập thể', 'Lời chú thích địa danh', 'Thành ngữ dân gian'], 'Lời nhân vật tự suy tư, chất vấn trong lòng mình gọi là độc thoại nội tâm.'
    ],
    ['Trong câu chuyện kể ở ngôi thứ nhất, có phải chữ "tôi" nào xuất hiện trong văn bản cũng đều là người kể chuyện không?', 'Không phải lúc nào cũng vậy: cần phân biệt chữ "tôi" trong lời dẫn của người kể chuyện với chữ "tôi" nằm trong lời thoại trực tiếp của một nhân vật khác!', ['Đúng tuyệt đối: mọi chữ "tôi" trong bất kì cuốn sách nào cũng chỉ cùng một người', 'Trong truyện ngôi thứ ba không bao giờ nhân vật được xưng "tôi" khi đối thoại', 'Chữ "tôi" chỉ là kết từ dùng để nối hai vế câu ghép'], 'Lưu ý quan trọng Lớp 6: truyện ngôi thứ ba vẫn có chữ "tôi" nằm trong dấu ngoặc kép/gạch đầu dòng khi nhân vật nói chuyện! Muốn xác định ngôi kể phải nhìn vào LỜI NGƯỜI KỂ CHUYỆN (ngoài lời thoại)!'
    ],
    ['Áp dụng quy tắc vừa nêu, xác định ngôi kể của đoạn sau:\nSơn Tinh dõng dạc thưa với Vua Hùng:\n– Xin bệ hạ hãy cho tôi được rước Mị Nương về núi Tản Viên!\nĐoạn trích trên thuộc văn bản kể theo ngôi nào?', 'Ngôi thứ ba (vì ở lời người kể chuyện gọi "Sơn Tinh, Vua Hùng"; còn chữ "tôi" chỉ nằm trong lời đối thoại trực tiếp của nhân vật Sơn Tinh)', ['Ngôi thứ nhất vì có xuất hiện chữ "tôi" ở dòng thứ hai', 'Vừa là ngôi thứ nhất vừa không có người kể chuyện', 'Ngôi kể của thể loại văn bản thông tin hành chính'], 'Nhìn vào lời người kể ("Sơn Tinh dõng dạc thưa với Vua Hùng:") thấy người kể giấu mặt → ngôi kể thứ ba!'
    ],
    ['Trong bài thơ có yếu tố tự sự "Đêm nay Bác không ngủ" (Minh Huệ), câu chuyện đêm ở lán rừng chiến dịch giữa anh đội viên và Bác Hồ được thuật lại qua điểm nhìn ngôi kể nào?', 'Ngôi thứ ba (người kể giấu mặt gọi "Anh đội viên", "Bác", đồng cảm sâu sắc với tâm trạng anh đội viên)', ['Ngôi thứ nhất do anh đội viên trực tiếp xưng "tôi" suốt bài thơ', 'Ngôi thứ nhất do người dân công hỏa tuyến xưng "tôi" kể lại', 'Không có bất kì nhân vật hay sự việc nào trong bài thơ'], 'Nhà thơ dùng ngôi thứ ba ("Anh đội viên thức dậy / Thấy trời khuya lắm rồi / Mà sao Bác vẫn ngồi...") để khắc họa khách quan mà thiết tha hình tượng Bác và tình cảm người chiến sĩ.'
    ],
    ['Trong bài thơ "Lượm" (Tố Hữu), nhà thơ trực tiếp xuất hiện trong câu chuyện gặp gỡ chú bé liên lạc ở Huế và xưng hô như thế nào?', 'Xưng hô thân mật "chú – cháu" (người kể chuyện xuất hiện ở ngôi thứ nhất xưng "tôi / chú" gắn bó trực tiếp với nhân vật Lượm)', ['Nhà thơ hoàn toàn giấu mặt không tham gia cuộc gặp ngày Huế đổ máu', 'Lượm là người trực tiếp xưng "tôi" kể lại toàn bộ bài thơ bốn chữ', 'Hai nhân vật xưng hô xa cách như hai người chưa từng trò chuyện'], '"Ngày Huế đổ máu / Chú Hà Nội về / Tình cờ chú cháu / Gặp nhau Hàng Bè" — người kể trực tiếp xuất hiện xưng "chú" đầy trìu mến, xúc động.'
    ],
    ['Trong bài thơ văn xuôi / thơ tự sự trữ tình "Mây và sóng" (Ta-go), ai là người xưng "con" kể lại cuộc trò chuyện tưởng tượng với những người trên mây, trong sóng cho mẹ nghe?', 'Em bé (kể theo ngôi thứ nhất xưng "con" trò chuyện trực tiếp với mẹ)', ['Người mẹ xưng "tôi" kể lại chuyện ngày thơ ấu của bà', 'Đám mây trên bầu trời xưng "tôi" kể về chuyến bay qua biển', 'Một du khách đi ngang qua bãi biển kể theo ngôi thứ ba'], 'Em bé xưng "con" thuật lại lời mời gọi của mây, của sóng và cách em sáng tạo trò chơi để luôn được ở trong vòng tay mẹ.'
    ],
    ['Trong văn bản truyền thuyết, yếu tố "lõi sự thật lịch sử" của truyện "Thánh Gióng" là gì?', 'Các cuộc chiến đấu anh dũng chống ngoại xâm bảo vệ bờ cõi và thành tựu rèn đúc vũ khí bằng sắt của người Việt cổ thời đại Hùng Vương', ['Chuyện một cậu bé ba tuổi không nói cười bỗng cao trượng rưỡi trong một ngày', 'Chuyện ngựa sắt phun ra lửa đỏ thiêu cháy cả một cánh rừng tre', 'Chuyện người anh hùng cả người lẫn ngựa bay thẳng lên mây về trời'], 'Chiến công giữ nước và kĩ thuật luyện sắt (roi sắt, giáp sắt, ngựa sắt) là cốt lõi lịch sử có thật; các chi tiết vươn vai, phun lửa, bay về trời là lớp áo kì ảo.'
    ],
    ['Chi tiết "vết chân ngựa sắt biến thành những hồ ao liên tiếp ở vùng Sóc Sơn và tre bị lửa thiêu ngả màu vàng óng thành tre đằng ngà" ở cuối truyện "Thánh Gióng" có ý nghĩa gì?', 'Gắn câu chuyện anh hùng với dấu tích địa hình, cảnh vật quê hương có thật để khẳng định niềm tin tưởng nhớ bất diệt của nhân dân', ['Chứng minh vùng Sóc Sơn xưa kia vốn nằm ở sát bờ biển Đông', 'Hướng dẫn bà con cách đốt tre xanh để tạo ra giống tre mới làm nhà', 'Phê phán ngựa sắt giẫm làm lún mặt đường đi lại của dân làng'], 'Những dấu tích thiên nhiên hiện hữu như lời chứng thiêng liêng giữ hình bóng người anh hùng sống mãi trong cảnh sắc quê hương.'
    ],
    ['Khi nhân vật được miêu tả qua ngoại hình, hành động, ngôn ngữ và suy nghĩ nội tâm trong truyện, mục đích cao nhất của các chi tiết miêu tả ấy là gì?', 'Làm bộc lộ rõ nét tính cách, phẩm chất của nhân vật và gửi gắm bài học, tư tưởng của tác phẩm', ['Chỉ nhằm kéo dài dung lượng trang in cho đủ độ dày cuốn sách', 'Thay thế hoàn toàn cốt truyện nên truyện không cần có sự việc nào', 'Giúp người đọc đo chính xác cân nặng của nhân vật ngoài đời'], 'Mọi phương diện khắc họa nhân vật (ngoại hình, cử chỉ, lời nói, nội tâm) đều quy tụ vào việc làm sáng tỏ tính cách và thông điệp nhân văn.'
    ],
    ['Trong truyện "Bài học đường đời đầu tiên", thái độ của Dế Mèn chuyển biến theo trình tự nào từ đầu đến cuối văn bản?', 'Từ kiêu căng, xốc nổi tự phụ về sức mạnh → bày trò trêu chọc dại dột gây cái chết thương tâm của Dế Choắt → bàng hoàng, ân hận thấm thía rút ra bài học đường đời', ['Từ nhút nhát yếu ớt → tập võ trở nên kiêu ngạo → bỏ trốn khỏi bờ đầm không hối hận', 'Luôn khiêm tốn, điềm đạm biết bênh vực kẻ yếu ngay từ dòng đầu tiên của truyện', 'Từ buồn bã cô đơn → vui sướng hãnh diện khi thấy chị Cốc mổ nhầm bạn'], 'Hành trình nhận thức từ ngạo mạn, nông nổi đến cú sốc ân hận sâu sắc làm nên giá trị giáo dục vượt thời gian của đoạn trích.'
    ],
    ['Trong truyện cổ tích, kiểu kết thúc phổ biến nhất ("kết thúc có hậu") thể hiện điều gì?', 'Nhân vật hiền lành, lương thiện vượt qua hoạn nạn được hưởng hạnh phúc xứng đáng; kẻ độc ác, tham lam bị trừng trị — thể hiện ước mơ công lí của nhân dân', ['Mọi nhân vật tốt đẹp đều phải chịu bi kịch đau khổ không lối thoát', 'Câu chuyện bỏ lửng giữa chừng không cho biết số phận nhân vật ra sao', 'Kẻ gian ác dùng mưu mẹo luôn giành chiến thắng cuối cùng'], 'Kết thúc có hậu là đặc trưng thẩm mĩ – đạo đức tiêu biểu của truyện cổ tích dân gian Việt Nam.'
    ],
    ['Điểm khác biệt cơ bản giữa truyện đồng thoại hiện đại (như \'Dế Mèn phiêu lưu kí\') với truyện ngụ ngôn cổ điển là gì?', 'Truyện đồng thoại mở rộng bức tranh phiêu lưu, tâm lí tuổi thơ giàu chất thơ và khám phá thế giới; còn truyện ngụ ngôn thường rất ngắn gọn, dồn nén trực tiếp vào một bài học triết lí/luân lí sắc bén', ['Truyện đồng thoại cấm tuyệt đối việc nhân hóa các loài động vật nhỏ', 'Truyện ngụ ngôn luôn dài hàng trăm trang chia thành mười mấy chương', 'Hai thể loại hoàn toàn giống hệt nhau về độ dài và thời điểm ra đời'], 'Truyện đồng thoại kiến tạo cả một thế giới tuổi thơ sinh động giàu trải nghiệm thẩm mĩ chứ không chỉ đóng khung trong một minh họa luân lí ngắn.'
    ],

    // 3. Thơ lục bát & kí Lớp 6 (26 câu)
    ['Một cặp câu thơ LỤC BÁT chuẩn gồm hai dòng thơ có số tiếng (chữ) như thế nào?', 'Một dòng 6 tiếng (dòng lục) đứng trên và một dòng 8 tiếng (dòng bát) đứng dưới liên tiếp nhau', ['Hai dòng đều có đúng 7 tiếng bằng nhau (7–7)', 'Một dòng 4 tiếng đi kèm một dòng 5 tiếng (4–5)', 'Hai dòng đều có đúng 8 tiếng bằng nhau (8–8)'], '"Lục" là 6, "bát" là 8 — thể thơ lục bát kết cấu từng cặp dòng 6 tiếng và dòng 8 tiếng nối tiếp không hạn định độ dài bài thơ.'
    ],
    ['Trong thể thơ lục bát, các tiếng thuộc nhóm thanh nào được xếp vào THANH BẰNG (B)?', 'Thanh ngang (không dấu) và thanh huyền', ['Thanh sắc và thanh nặng', 'Thanh hỏi và thanh ngã', 'Thanh sắc, thanh hỏi, thanh ngã, thanh nặng'], 'Trong luật thơ tiếng Việt: Thanh Bằng (B) gồm thanh ngang và thanh huyền; 4 thanh còn lại (sắc, hỏi, ngã, nặng) thuộc Thanh Trắc (T).'
    ],
    ['Trong thể thơ lục bát, các tiếng thuộc nhóm thanh nào được xếp vào THANH TRẮC (T)?', 'Thanh sắc, thanh hỏi, thanh ngã và thanh nặng', ['Thanh ngang và thanh huyền', 'Chỉ riêng một mình thanh nặng', 'Thanh huyền và thanh hỏi'], 'Bốn thanh có độ gãy/cao gắt hoặc trầm nặng (sắc, hỏi, ngã, nặng) tạo thành nhóm thanh Trắc (T).'
    ],
    ['Theo quy luật bằng – trắc chuẩn ở các vị trí chẵn (2 – 4 – 6 – 8) của cặp thơ lục bát, dòng lục (6 tiếng) có phối thanh ở tiếng thứ 2 – 4 – 6 như thế nào?', 'Tiếng 2: Bằng (B) – Tiếng 4: Trắc (T) – Tiếng 6: Bằng (B)', ['Tiếng 2: Trắc (T) – Tiếng 4: Bằng (B) – Tiếng 6: Trắc (T)', 'Cả ba tiếng 2, 4, 6 đều bắt buộc phải là thanh Trắc', 'Tiếng 2: Bằng (B) – Tiếng 4: Bằng (B) – Tiếng 6: Trắc (T)'], 'Khẩu quyết luật lục bát rất dễ nhớ: "Nhất tam ngũ bất luận, nhị tứ lục phân minh" → Dòng lục (2–4–6) là B – T – B!'
    ],
    ['Theo quy luật bằng – trắc chuẩn ở dòng bát (8 tiếng) của thơ lục bát, các tiếng thứ 2 – 4 – 6 – 8 có phối thanh như thế nào?', 'Tiếng 2: Bằng (B) – Tiếng 4: Trắc (T) – Tiếng 6: Bằng (B) – Tiếng 8: Bằng (B)', ['Tiếng 2: Trắc – Tiếng 4: Bằng – Tiếng 6: Trắc – Tiếng 8: Trắc', 'Tiếng 2: Bằng – Tiếng 4: Bằng – Tiếng 6: Trắc – Tiếng 8: Bằng', 'Cả bốn tiếng 2, 4, 6, 8 đều bắt buộc là thanh ngang'], 'Ở dòng bát (2–4–6–8) luật chuẩn là B – T – B – B, trong đó tiếng 6 và tiếng 8 cùng là thanh Bằng nhưng đối lập trầm – bổng (một huyền, một ngang)!'
    ],
    ['Đặc điểm phối thanh tinh tế giữa tiếng thứ 6 và tiếng thứ 8 trong dòng bát chuẩn của thơ lục bát là gì?', 'Cả hai đều là thanh Bằng, nhưng nếu tiếng thứ 6 là thanh huyền thì tiếng thứ 8 là thanh ngang (và ngược lại) để tạo độ trầm bổng du dương', ['Cả tiếng 6 và tiếng 8 đều bắt buộc mang dấu sắc hoặc dấu nặng', 'Hai tiếng 6 và 8 bắt buộc phải có cùng một dấu huyền giống hệt nhau', 'Tiếng 6 là thanh Bằng còn tiếng 8 bắt buộc là thanh Trắc'], 'Ví dụ: "Nghĩa mẹ như nước trong nguồn (huyền) chảy ra (ngang)" hoặc "Một cây làm chẳng nên non / Ba cây chụm lại nên hòn (huyền) núi cao (ngang)" — sự luân phiên huyền ↔ ngang ở tiếng 6 và 8 tạo nhạc điệu êm ái đặc trưng của lục bát!'
    ],
    ['Trong hai cặp câu lục bát liên tiếp, tiếng thứ 8 của dòng bát trên sẽ gieo vần (hiệp vần) với tiếng thứ mấy của dòng lục kế tiếp ngay dưới nó?', 'Gieo vần với tiếng thứ 6 (tiếng cuối) của dòng lục kế tiếp', ['Gieo vần với tiếng thứ 2 của dòng lục kế tiếp', 'Gieo vần với tiếng thứ 4 của dòng lục kế tiếp', 'Không gieo vần với dòng lục kế tiếp mà ngắt hẳn'], 'Chuỗi móc xích vần lục bát: 6 lục → 6 bát; rồi 8 bát → 6 lục tiếp theo → 6 bát tiếp theo... nối liền mạch nhạc suốt toàn bài!'
    ],
    ['Xác định các tiếng hiệp vần với nhau trong cặp ca dao lục bát:\n"Trong đầm gì đẹp bằng sen,\nLá xanh bông trắng lại chen nhị vàng."', 'Tiếng "sen" (tiếng 6 dòng lục) hiệp vần với tiếng "chen" (tiếng 6 dòng bát)', ['Tiếng "đầm" hiệp vần với tiếng "trắng"', 'Tiếng "sen" hiệp vần với tiếng "vàng"', 'Tiếng "đẹp" hiệp vần với tiếng "xanh"'], 'Vần lưng của lục bát nằm ở tiếng thứ 6 dòng lục ("sen") gieo xuống tiếng thứ 6 dòng bát ("chen") — cùng vần "en" thanh Bằng.'
    ],
    ['Cách ngắt nhịp phổ biến và truyền thống nhất của thơ lục bát là nhịp nào?', 'Nhịp chẵn (như 2/2/2 ở dòng lục và 4/4 hoặc 2/2/2/2 ở dòng bát)', ['Luôn ngắt nhịp lẻ 1/5 và 1/7 ở mọi câu thơ', 'Không bao giờ có chỗ ngắt nhịp ở giữa dòng thơ', 'Luôn ngắt nhịp 5/1 ở dòng lục và 7/1 ở dòng bát'], 'Thơ lục bát mang âm hưởng nhịp chẵn êm đềm, cân đối như nhịp võng đưa, nhịp chèo khua: thường gặp nhất là 2/2/2 và 4/4 (2/2/2/2).'
    ],
    ['Dòng thơ lục trong câu ca dao "Công cha / như núi / ngất trời" được ngắt theo nhịp nào?', 'Nhịp 2/2/2', ['Nhịp 3/3', 'Nhịp 1/5', 'Nhịp 4/2'], 'Cụm từ tự nhiên chia đều "Công cha / như núi / ngất trời" theo nhịp chẵn 2/2/2.'
    ],
    ['Thế nhưng trong câu lục bát biến thể nhịp (để nhấn mạnh cảm xúc): "Một mình / lặng ngắm / bóng nga, / Rộn đường / gần với / nỗi xa / bời bời." hoặc câu "Con đi / trăm núi / ngàn khe / Chưa bằng / muôn nỗi / tái tê / lòng bầm" (Tố Hữu), dòng lục "Con đi / trăm núi / ngàn khe" có nhịp là:', 'Nhịp chẵn 2/2/2 hài hòa với nhịp 2/2/2/2 của dòng bát', ['Nhịp 1/2/3 không đều', 'Nhịp 5/1 gãy khúc', 'Nhịp 1/4/1'], 'Cặp lục bát của Tố Hữu giữ nhịp chẵn 2/2/2 – 2/2/2/2 truyền thống da diết như lời hát ru thương mẹ.'
    ],
    ['Khi một cặp thơ lục bát có số tiếng tăng thêm hoặc giảm bớt (ví dụ câu lục 7 tiếng hoặc câu bát 9–10 tiếng trong ca dao), hiện tượng đó được gọi là gì?', 'Lục bát biến thể', ['Thơ thất ngôn bát cú Đường luật', 'Thơ năm chữ ngụ ngôn', 'Văn xuôi nghị luận xã hội'], 'Ca dao dân gian đôi khi co giãn linh hoạt số tiếng hoặc phá cách nhịp/thanh gọi là "lục bát biến thể" để diễn tả tự nhiên lời ăn tiếng nói giàu cảm xúc.'
    ],
    ['Cặp ca dao sau có phải là lục bát biến thể không và biến thể ở đâu?\n" Đứng bên ni đồng, ngó bên tê đồng, mênh mông bát ngát,\nĐứng bên tê đồng, ngó bên ni đồng, bát ngát mênh mông."', 'Có; đây là lục bát biến thể kéo dài số tiếng mỗi dòng (12 tiếng) để mở rộng không gian cánh đồng quê mênh mông trù phú', ['Không; đây là văn bản thông tin báo cáo diện tích ruộng đất', 'Có; biến thể rút ngắn mỗi dòng chỉ còn đúng ba tiếng đơn', 'Không; đây là hai dòng lục bát chuẩn đúng 6 tiếng và 8 tiếng'], 'Kéo dài dòng thơ thành 12 tiếng đối xứng hai vế ("bên ni đồng... bên tê đồng...") mà vẫn giữ vần lưng lục bát ("ngát" – "ngát") cực kì độc đáo để trải rộng tầm mắt bát ngát!'
    ],
    ['Vần được gieo vào tiếng cuối của dòng thơ gọi là VẦN CHÂN; còn vần được gieo vào một tiếng nằm ở giữa dòng thơ (như tiếng thứ 6 của dòng bát trong lục bát) gọi là gì?', 'Vần lưng', ['Vần trắc đơn', 'Thanh điệu mở', 'Từ đồng âm'], 'Thơ lục bát kết hợp cả vần chân (tiếng 6 cuối dòng lục, tiếng 8 cuối dòng bát) và vần lưng (tiếng 6 nằm lưng chừng giữa dòng bát)!'
    ],
    ['Trong bài ca dao:\n"Anh đi anh nhớ quê nhà,\nNhớ canh rau muống, nhớ cà dầm tương."\nNhững món ăn dân dã nào được nhắc tới để gửi gắm nỗi nhớ quê hương da diết?', 'Canh rau muống và cà dầm tương', ['Bánh chưng xanh và mứt sen trần', 'Phở bò nóng và cốm làng Vòng', 'Cá thu nướng và gỏi sứa biển'], 'Những món ăn bình dị nhất của bữa cơm quê ("canh rau muống, cà dầm tương") lại chính là hồn cốt quê nhà in sâu trong tim người đi xa.'
    ],
    ['Trong bài thơ lục bát "Việt Nam quê hương ta" (Nguyễn Đình Thi):\n"Việt Nam đất nước ta ơi!\nMênh mông biển lúa đâu trời đẹp hơn.\nCánh cò bay lả rập rờn,\nMây mờ che đỉnh Trường Sơn sớm chiều."\nTiếng "hơn" (cuối dòng 2) đã gieo vần chuẩn xuống những tiếng nào ở cặp câu sau?', 'Gieo xuống tiếng "rờn" (tiếng 6 dòng 3) và tiếng "Sơn" (tiếng 6 dòng 4)', ['Gieo xuống tiếng "cò" và tiếng "mờ"', 'Gieo xuống tiếng "cánh" và tiếng "mây"', 'Gieo xuống tiếng "lả" và tiếng "đỉnh"'], 'Chuỗi hiệp vần chuẩn mực: "ơi" – "trời" (6–6), rồi "hơn" (8) → "rờn" (6) → "Sơn" (6) cùng vần "ơn" thanh Bằng!'
    ],
    ['Bài thơ "Chuyện cổ tích về loài người" của nhà thơ Xuân Quỳnh được viết theo thể thơ nào?', 'Thơ năm chữ (ngũ ngôn)', ['Thơ lục bát truyền thống', 'Thơ thất ngôn tứ tuyệt', 'Thơ lục bát biến thể mười hai chữ'], '"Trời sinh ra trước nhất / Chỉ toàn là trẻ con..." được sáng tác bằng thể thơ 5 chữ giàu tính kể chuyện hồn nhiên, âu yếm.'
    ],
    ['Bài thơ "Lượm" của Tố Hữu được sáng tác theo thể thơ nào giúp gợi dáng vẻ nhanh nhẹn, hồn nhiên của chú bé liên lạc?', 'Thơ bốn chữ', ['Thơ lục bát', 'Thơ tám chữ', 'Thơ tự do không vần'], 'Nhịp thơ bốn chữ (2/2) ngắn gọn, dồn dập vui tươi ("Chú bé loắt choắt / Cái xắc xinh xinh / Cái chân thoăn thoắt / Cái đầu nghênh nghênh") khắc họa thần thái chú bé Lượm.'
    ],
    ['Bài thơ "Đêm nay Bác không ngủ" của Minh Huệ được viết theo thể thơ nào?', 'Thơ năm chữ', ['Thơ lục bát', 'Thơ bảy chữ', 'Thơ bốn chữ'], 'Thể thơ năm chữ dung dị, tự nhiên rất thích hợp để vừa kể câu chuyện đêm chiến dịch vừa bộc lộ tình cảm sâu lắng giữa Bác Hồ và anh đội viên.'
    ],
    ['Trong kí (hồi kí, du kí, tùy bút), yếu tố "phi hư cấu" có nghĩa là gì?', 'Tôn trọng sự thật khách quan: viết về con người thật, địa điểm thật, sự kiện thật đã diễn ra chứ không bịa đặt cốt truyện giả tưởng', ['Bắt buộc tác giả không được bộc lộ bất kì tình cảm yêu mến nào với quê hương', 'Chỉ được phép viết bằng các kí hiệu toán học thay cho chữ cái', 'Tất cả các nhân vật trong bài kí đều phải là cây cối hoặc muông thú'], 'Tính xác thực (phi hư cấu) là ranh giới cốt lõi phân biệt kí với truyện hư cấu (cổ tích, đồng thoại, truyện ngắn giả tưởng).'
    ],
    ['Trong các văn bản kí viết về sông nước quê hương ở Lớp 6, cái "tôi" trữ tình của tác giả bộc lộ rõ nhất qua đâu?', 'Qua những cảm xúc say mê, liên tưởng phong phú và niềm tự hào sâu sắc trước vẻ đẹp thiên nhiên, lịch sử, con người đất nước', ['Qua việc từ chối không miêu tả bất kì dòng sông hay cánh đồng nào', 'Qua bảng kê khai chi phí vé tàu xe đi lại của chuyến công tác', 'Qua các phép chứng minh hình học không gian phức tạp'], 'Trong kí văn học, sự thật đời sống luôn thấm đẫm cảm xúc, suy tư và dấu ấn ngôn từ độc đáo của cái "tôi" tác giả.'
    ],
    ['Chọn từ điền đúng vào chỗ trống để hoàn chỉnh luật vần câu lục bát: "Con cò bay lả bay la / Bay từ cửa phủ bay ra cánh ..."', 'đồng', ['rừng', 'sông', 'biển'], 'Tiếng thứ 6 dòng lục ("la") đã vần với tiếng thứ 6 dòng bát ("ra"); tiếng thứ 8 dòng bát phải là thanh Bằng (huyền) đối thanh với "ra" (ngang) để chỉ cánh đồng quê: "cánh đồng"!'
    ],
    ['Chọn tiếng điền đúng luật bằng – trắc và vần vào chỗ trống dòng bát: "Dù ai nói ngả nói nghiêng / Lòng ta vẫn vững như ... ba chân."', 'kiềng', ['ghế', 'bàn', 'đá'], 'Vị trí tiếng thứ 6 dòng bát phải là thanh Bằng và hiệp vần "iêng" với tiếng thứ 6 dòng lục ("nghiêng") → "kiềng" ("kiềng ba chân")!'
    ],
    ['Trong câu ca dao "Tháp Mười đẹp nhất bông sen / Việt Nam đẹp nhất có tên Bác Hồ.", hai tiếng nào hiệp vần với nhau?', 'sen – tên', ['Mười – Nam', 'nhất – nhất', 'bông – Bác'], 'Tiếng thứ 6 dòng lục ("sen") gieo vần lưng chuẩn xác với tiếng thứ 6 dòng bát ("tên") cùng vần "en/ên".'
    ],
    ['Vẻ đẹp âm nhạc truyền thống của thể thơ lục bát khiến nó đặc biệt gắn bó với thể loại văn học dân gian nào của người Việt?', 'Ca dao, dân ca (và truyện thơ Nôm truyền thống)', ['Thần thoại suy nguyên bằng văn xuôi', 'Kịch nói hiện đại chia hồi cảnh', 'Văn bản báo cáo thống kê khoa học'], 'Hơn 90% kho tàng ca dao, lời hát ru dân ca Việt Nam được sáng tác bằng thể thơ lục bát mềm mại, dễ nhớ, đi sâu vào tâm thức dân tộc.'
    ],
    ['Khi đọc diễn cảm một bài thơ lục bát trữ tình ca ngợi quê hương, gia đình, giọng đọc chung thường như thế nào?', 'Nhẹ nhàng, tha thiết, ngắt nhịp chẵn uyển chuyển và ngân vang tự nhiên ở các tiếng gieo vần Bằng', ['Đọc gằn từng tiếng rời rạc như đọc khẩu lệnh tập đội hình', 'Đọc thật nhanh không ngắt hơi ở cuối dòng lục và dòng bát', 'Lên giọng hỏi gắt ở tất cả các tiếng mang thanh huyền'], 'Nhịp chẵn êm đềm và vần Bằng nối tiếp đòi hỏi giọng đọc sâu lắng, uyển chuyển để truyền tải nhạc điệu tâm tình của thơ lục bát.'
    ],

    // 4. Từ thuần Việt vs. Từ mượn & Văn bản thông tin/nghị luận cơ bản Lớp 6 (25 câu)
    ['Bộ phận từ vựng gốc do chính nhân dân ta sáng tạo ra từ lâu đời gọi tên các sự vật, hoạt động cơ bản gần gũi (như: đất, nước, sông, núi, ăn, ở, cày, bừa...) được gọi là gì?', 'Từ thuần Việt', ['Từ mượn Hán Việt', 'Từ mượn tiếng Anh', 'Thuật ngữ ngoại lai'], 'Từ thuần Việt là lớp từ bản địa cốt lõi làm nền tảng cho kho tàng từ vựng tiếng Việt.'
    ],
    ['Trong tiếng Việt, bộ phận từ mượn chiếm số lượng lớn nhất và gắn bó lâu đời nhất đến từ ngôn ngữ nào?', 'Tiếng Hán', ['Tiếng Tây Ban Nha', 'Tiếng Ả Rập', 'Tiếng Phần Lan'], 'Do giao lưu lịch sử – văn hóa lâu dài, từ mượn gốc Hán (nhất là lớp từ Hán Việt đọc theo âm Việt hóa) chiếm tỉ lệ lớn nhất trong các lớp từ mượn.'
    ],
    ['Nhóm từ nào dưới đây gồm toàn các TỪ THUẦN VIỆT?', 'núi sông, cây cỏ, thuyền bè, chèo lái', ['giang sơn, thảo mộc, hàng hải, phi cơ', 'ô tô, ra-đi-ô, vi-ta-min, in-tơ-nét', 'độc lập, tự do, bình đẳng, bác ái'], '"Núi sông, cây cỏ, thuyền bè, chèo lái" đều là những từ thuần Việt mộc mạc, gần gũi.'
    ],
    ['Nhóm từ nào dưới đây gồm toàn các TỪ HÁN VIỆT?', 'quốc gia, độc lập, hòa bình, vĩ đại', ['nhà cửa, ruộng đồng, con thuyền, mái chèo', 'xà phòng, cà phê, săm lốp, bu-lông', 'lấp lánh, rì rào, ngoằn ngoèo, khấp khểnh'], '"Quốc gia, độc lập, hòa bình, vĩ đại" đều là các từ mượn gốc Hán đọc theo âm Hán Việt mang sắc thái trang trọng, khái quát.'
    ],
    ['Các từ như "ra-đi-ô, vi-ta-min, pa-nô, áp-phích, bu-lông, tuốc-nơ-vít" thuộc nhóm từ mượn nào?', 'Từ mượn các ngôn ngữ châu Âu (Ấn – Âu, như tiếng Pháp, tiếng Anh) chưa Việt hóa hoàn toàn nên viết phiên âm có gạch nối', ['Từ thuần Việt cổ xuất hiện từ thời Hùng Vương', 'Từ mượn Hán Việt dùng trong thơ Đường luật', 'Từ tượng thanh mô phỏng tiếng động tự nhiên'], 'Các từ mượn Ấn – Âu khi phiên âm đa tiết chưa hòa nhập như từ đơn Việt thường dùng dấu gạch nối giữa các tiếng.'
    ],
    ['Các từ như "xà phòng, săm, lốp, bom, ga, cà phê" vốn có nguồn gốc mượn từ tiếng Pháp, nhưng vì sao khi viết KHÔNG dùng dấu gạch nối?', 'Vì chúng đã được Việt hóa cao độ, hòa nhập quen thuộc vào đời sống tiếng Việt như các từ thông thường', ['Vì chúng vốn là từ Hán Việt xuất phát từ chữ Nôm', 'Vì người viết quên đặt dấu gạch nối do lỗi chính tả', 'Vì chúng là danh từ riêng chỉ tên các thành phố châu Âu'], 'Những từ mượn Âu – Mĩ đã Việt hóa sâu (về âm đọc và thói quen sử dụng hằng ngày) thì viết tách từng tiếng không cần gạch nối.'
    ],
    ['Việc mượn từ của ngôn ngữ nước ngoài (khi sử dụng hợp lí, đúng lúc đúng chỗ) có tác dụng tích cực gì đối với tiếng Việt?', 'Làm giàu thêm vốn từ tiếng Việt, giúp biểu đạt chính xác các khái niệm khoa học, văn hóa mới hoặc tạo sắc thái trang trọng khi cần thiết', ['Nhằm xóa bỏ hoàn toàn lớp từ thuần Việt của cha ông để lại', 'Làm tiếng Việt trở nên khó hiểu để người bình thường không đọc được', 'Chỉ dùng để trang trí cho văn bản có nhiều dấu gạch nối đẹp mắt'], 'Vay mượn từ vựng có chọn lọc là quy luật phát triển tự nhiên giúp ngôn ngữ giàu sức biểu đạt trước sự phát triển của thời đại.'
    ],
    ['Ngược lại, thói quen chêm xen tùy tiện tiếng nước ngoài hoặc lạm dụng từ Hán Việt cầu kì khi đã có từ thuần Việt giản dị, dễ hiểu sẽ gây tác hại gì?', 'Làm lời nói, bài viết trở nên kiểu cách thiếu tự nhiên, khó hiểu và làm mất đi sự trong sáng của tiếng Việt', ['Giúp bài văn tự động được cộng thêm điểm sáng tạo ngôn từ', 'Biến câu đơn thông thường thành câu ghép tăng tiến', 'Giúp người nghe hiểu nhanh hơn gấp nhiều lần so với từ thuần Việt'], 'Giữ gìn sự trong sáng của tiếng Việt đòi hỏi không lạm dụng từ mượn khi từ thuần Việt đã diễn đạt giản dị, chính xác và truyền cảm.'
    ],
    ['Trong hai câu: (1) "Phụ nữ Việt Nam anh hùng, bất khuất, trung hậu, đảm đang." và (2) "Mẹ đi chợ mua rau về nấu bữa tối cho cả nhà.", vì sao ở câu (1) dùng từ Hán Việt "Phụ nữ" mà không thay bằng "Đàn bà"?', 'Vì từ Hán Việt "Phụ nữ" mang sắc thái trang trọng, tôn vinh khái quát phù hợp với lời ngợi ca truyền thống dân tộc', ['Vì từ "đàn bà" là từ mượn tiếng Anh mới du nhập gần đây', 'Vì hai từ "phụ nữ" và "đàn bà" là hai từ trái nghĩa nhau hoàn toàn', 'Vì từ "phụ nữ" là động từ còn "đàn bà" là tính từ'], 'Từ Hán Việt thường mang sắc thái trang trọng, khái quát, tôn kính rất thích hợp trong văn phong chính luận, nghi lễ, ngợi ca.'
    ],
    ['Trong Văn bản thông tin thuật lại một sự kiện (chương trình Ngữ văn 6), yếu tố SA-PÔ (đoạn chữ in đậm nằm ngay dưới nhan đề bài báo/bản tin) có chức năng gì?', 'Tóm tắt ngắn gọn thông tin cốt lõi, hấp dẫn nhất của sự kiện để thu hút và định hướng nhanh cho người đọc trước khi vào nội dung chi tiết', ['Ghi danh sách tài liệu tham khảo và chữ kí của tổng biên tập', 'Giải thích nghĩa của tất cả các từ láy có trong bài viết', 'Thay thế hoàn toàn phần nội dung chính nên bài viết không cần đoạn nào khác'], 'Sa-pô (chapeau) đứng ngay sau nhan đề giúp độc giả nắm bắt tức thì tâm điểm sự kiện.'
    ],
    ['Trong văn bản thông tin, các yếu tố như hình ảnh chụp thực tế, sơ đồ, biểu đồ, bảng biểu, dòng thời gian (timeline) được gọi chung là gì?', 'Phương tiện giao tiếp phi ngôn ngữ', ['Biện pháp tu từ ẩn dụ hình thức', 'Thành phần trạng ngữ chỉ nguyên nhân', 'Cốt truyện kì ảo dân gian'], 'Hình ảnh, sơ đồ, đồ thị đi kèm chữ viết là phương tiện phi ngôn ngữ giúp thông tin trực quan, sinh động và dễ tiếp nhận.'
    ],
    ['Một văn bản thông tin thuật lại một lễ hội truyền thống (ví dụ Lễ hội Đền Hùng, Hội Gióng) thường sắp xếp các sự việc chính theo trình tự nào?', 'Trình tự thời gian diễn ra sự kiện (từ công tác chuẩn bị, khai mạc phần lễ đến diễn biến phần hội và kết thúc)', ['Trình tự ngẫu nhiên đảo lộn phần bế mạc lên trước phần chuẩn bị mà không nêu mốc giờ', 'Chỉ phân tích luật bằng trắc của các bài thơ không nhắc gì đến hoạt động lễ hội', 'Chỉ bàn luận đúng – sai về một câu tục ngữ không gắn với địa điểm nào'], 'Thuật lại một sự kiện theo trình tự thời gian (kèm mốc giờ/ngày rõ ràng) giúp người đọc hình dung mạch diễn biến khách quan, mạch lạc.'
    ],
    ['Trong văn bản NGHỊ LUẬN (trình bày ý kiến về một hiện tượng đời sống ở Lớp 6), ba yếu tố cốt lõi tạo nên sức thuyết phục của bài viết là gì?', 'Ý kiến (luận điểm) rõ ràng – Lí lẽ sắc bén – Bằng chứng cụ thể, xác thực', ['Cốt truyện li kì – Chi tiết phép thuật – Nhân vật loài vật biết nói', 'Vần lưng lục bát – Thanh bằng thanh trắc – Nhịp chẵn hai hai', 'Quốc hiệu tiêu ngữ – Chữ kí chủ tọa – Dấu đỏ của cơ quan'], 'Tam giác cốt lõi của văn nghị luận Ngữ văn 6 là: Ý kiến (nêu quan điểm) + Lí lẽ (giải thích vì sao) + Bằng chứng (sự thật thực tế chứng minh).'
    ],
    ['Trong văn nghị luận Lớp 6, LÍ LẼ khác với BẰNG CHỨNG ở điểm nào?', 'Lí lẽ là những lời giải thích, phân tích đạo lí/logic trả lời "Vì sao?"; còn bằng chứng là những con người, sự việc, số liệu có thật trong thực tế dùng để kiểm chứng lí lẽ ấy', ['Lí lẽ là những bức ảnh chụp màu, còn bằng chứng là các câu hỏi tu từ', 'Lí lẽ và bằng chứng hoàn toàn giống nhau không có gì phân biệt được', 'Bằng chứng là do người viết tự tưởng tượng hư cấu ra cho hấp dẫn'], 'Nắm vững: Lí lẽ = phân tích lí do hợp logic; Bằng chứng = tấm gương, câu chuyện thực tế, số liệu xác thực làm điểm tựa cho lí lẽ.'
    ],
    ['Từ nào dưới đây là từ mượn tiếng Anh thông dụng trong lĩnh vực Công nghệ thông tin đã quen thuộc ở Lớp 6?', 'in-tơ-nét', ['giang sơn', 'thuyền buồm', 'cây đa'], '"In-tơ-nét" (cùng "mê-ga-bai", "e-mail") là từ mượn gốc tiếng Anh chỉ mạng máy tính toàn cầu.'
    ],
    ['Từ "hải phận" và "lãnh hải" trong bản tin chủ quyền biển đảo thuộc lớp từ nào?', 'Từ Hán Việt (mang tính chính xác, trang trọng của thuật ngữ pháp lí – địa lí quốc gia)', ['Từ thuần Việt khẩu ngữ hằng ngày của trẻ nhỏ', 'Từ mượn tiếng Pháp chỉ dụng cụ đánh bắt cá', 'Từ láy gợi tả âm thanh tiếng sóng vỗ bờ'], '"Hải phận, lãnh hải" là từ Hán Việt chính xác, trang trọng dùng trong văn bản pháp luật và chủ quyền quốc gia.'
    ],
    ['Tìm từ thuần Việt tương ứng về nghĩa với từ Hán Việt "thảo mộc":', 'cỏ cây (cây cỏ)', ['sông núi', 'chim muông', 'mây gió'], '"Thảo" = cỏ, "mộc" = cây gỗ → "thảo mộc" tương ứng nghĩa với từ thuần Việt "cỏ cây / cây cỏ".'
    ],
    ['Tìm từ thuần Việt tương ứng về nghĩa với từ Hán Việt "nhi đồng":', 'trẻ em (trẻ nhỏ)', ['người già', 'thợ thủ công', 'người đi biển'], '"Nhi đồng" là từ Hán Việt đồng nghĩa với "trẻ em / trẻ nhỏ".'
    ],
    ['Tìm từ thuần Việt tương ứng về nghĩa với từ Hán Việt "bằng hữu":', 'bạn bè', ['thầy trò', 'cha con', 'làng xóm'], '"Bằng" và "hữu" đều có nghĩa là bạn → "bằng hữu" tương ứng với từ thuần Việt "bạn bè".'
    ],
    ['Tìm từ thuần Việt tương ứng về nghĩa với từ Hán Việt "gia phụ" (hoặc "thân phụ"):', 'cha (bố)', ['mẹ', 'anh cả', 'em út'], '"Phụ" trong "thân phụ / phụ thân" là từ Hán Việt trang trọng chỉ người cha (còn "thân mẫu / mẫu thân" chỉ người mẹ).'
    ],
    ['Trong văn bản thông tin, nhan đề và các đề mục nhỏ in đậm ở đầu mỗi phần có tác dụng gì?', 'Nêu khái quát chủ đề toàn bài và đánh dấu cấu trúc từng phần thông tin giúp người đọc dễ định vị, nắm bắt mạch nội dung', ['Chỉ dùng để trang trí cho trang giấy đỡ trống trải', 'Thay thế cho dấu chấm kết thúc các câu văn bên dưới', 'Báo hiệu đó là lời đối thoại của nhân vật thần thoại'], 'Hệ thống nhan đề – đề mục (heading) tổ chức thông tin khoa học, rõ ràng theo từng khía cạnh.'
    ],
    ['Khi đọc hiểu một văn bản thông tin giải thích hiện tượng tự nhiên (ví dụ: Vì sao có thủy triều?), mục đích chính của văn bản là gì?', 'Cung cấp tri thức khoa học khách quan, chính xác về nguyên nhân và cơ chế diễn ra hiện tượng', ['Bộc lộ nỗi buồn riêng tư qua các vần thơ lục bát biến thể', 'Kể chuyện thần Nước đánh nhau với thần Núi thời cổ đại', 'Ban hành mệnh lệnh xử phạt hành chính đối với tàu thuyền'], 'Văn bản thông tin khoa học hướng tới truyền đạt tri thức xác thực, khách quan, dễ hiểu.'
    ],
    ['Từ "khán giả" và từ "thính giả" đều là từ Hán Việt chỉ người thưởng thức, nhưng khác nhau ở điểm nào?', '"Khán giả" là người XEM (xem biểu diễn, xem thi đấu); còn "thính giả" là người NGHE (nghe đài phát thanh, nghe hòa nhạc/diễn thuyết)', ['"Khán giả" là người đọc sách; còn "thính giả" là người vẽ tranh', 'Hai từ hoàn toàn đồng nghĩa tuyệt đối dùng thay nhau mọi lúc', '"Khán giả" là người biểu diễn trên sân khấu; "thính giả" là trọng tài'], '"Khán" = xem bằng mắt, "thính" = nghe bằng tai, "độc giả" = người đọc sách báo!'
    ],
    ['Cũng theo quy tắc yếu tố Hán Việt "giả" (người), từ "độc giả" có nghĩa là gì?', 'Người đọc (bạn đọc sách, báo, tác phẩm văn học)', ['Người sống một mình trên đảo hoang không có ai bên cạnh', 'Người chuyên pha chế thuốc chữa bệnh từ lá cây rừng', 'Người điều khiển dàn nhạc giao hưởng trên sân khấu'], '"Độc" (trong độc thư / đọc) + "giả" (người) = "độc giả" (người đọc sách báo; khác hẳn yếu tố đồng âm "độc" = một mình hay chất độc!).'
    ],
    ['Trong câu "Đội thám hiểm sử dụng la bàn và hệ thống định vị GPS để vẽ sơ đồ hang động.", các từ mượn chuyên môn đóng vai trò gì?', 'Gọi tên chính xác các thiết bị công nghệ – kĩ thuật hiện đại phục vụ khảo sát khoa học', ['Làm câu văn trở nên mơ hồ không ai hiểu đội thám hiểm mang gì', 'Tạo phép nhân hóa biến thiết bị điện tử thành nhân vật cổ tích', 'Thay thế hoàn toàn cho chủ ngữ và động từ chính của câu'], 'Thuật ngữ và tên viết tắt quốc tế thông dụng như GPS giúp diễn đạt ngắn gọn, chuẩn xác thiết bị kĩ thuật hiện đại.'
    ]
  ]

  for (const [q, ans, wr, exp] of easyBank) {
    if (col.count('easy') >= TARGET_NEW) break
    col.add('easy', q, ans, wr, exp)
  }

  // ============================================================================
  // MEDIUM — Thông hiểu Ngữ văn 6: Giải nghĩa yếu tố Hán Việt thông dụng & lỗi dùng từ Hán Việt;
  // phân biệt Ẩn dụ vs. Hoán dụ; cấu tạo Cụm danh từ - Cụm động từ - Cụm tính từ; dấu chấm phẩy
  // ============================================================================
  const mediumBank: readonly QA[] = [
    // 1. Giải nghĩa yếu tố Hán Việt & phân biệt đồng âm Hán Việt (26 câu)
    ['Yếu tố Hán Việt "hải" trong các từ "hải đăng, hải đảo, hải sản, lãnh hải" có nghĩa là gì?', 'Biển', ['Núi cao', 'Sông dài', 'Bầu trời'], '"Hải" có nghĩa là biển (hải đăng = đèn biển, hải đảo = đảo ngoài biển, hải sản = sản vật biển).'
    ],
    ['Trong bốn từ Hán Việt dưới đây, từ nào có yếu tố "thiên" mang nghĩa là "NGHÌN (1.000)" chứ KHÔNG mang nghĩa là "TRỜI"?', 'thiên niên kỉ', ['thiên nhiên', 'thiên thanh', 'thiên hạ'], 'Phân biệt đồng âm Hán Việt: "thiên" trong thiên nhiên, thiên thanh (xanh da trời), thiên hạ nghĩa là TRỜI; còn "thiên" trong thiên niên kỉ (1.000 năm), thiên lí (ngàn dặm) nghĩa là NGHÌN!'
    ],
    ['Trong bốn từ Hán Việt sau, từ nào có yếu tố "đồng" mang nghĩa là "CÙNG (chung nhau)" chứ KHÔNG mang nghĩa là "TRẺ EM" hay "KIM LOẠI ĐỒNG"?', 'đồng tâm', ['nhi đồng', 'mục đồng', 'đồng thoại'], '"Đồng" trong nhi đồng, mục đồng, đồng thoại nghĩa là TRẺ EM; còn "đồng" trong đồng tâm, đồng hành, đồng chí, đồng bào nghĩa là CÙNG!'
    ],
    ['Yếu tố Hán Việt "gia" trong "gia đình, gia phả, gia sản, quốc gia" có nghĩa là gì, và khác gì với "gia" trong "gia tăng, tham gia"?', 'Trong "gia đình, gia sản..." "gia" nghĩa là NHÀ; còn trong "gia tăng, tham gia" "gia" nghĩa là THÊM VÀO', ['Ở cả hai nhóm từ, "gia" đều có chung một nghĩa duy nhất là ngôi nhà gỗ', 'Trong "gia đình" "gia" nghĩa là thêm vào; trong "gia tăng" "gia" nghĩa là nhà', 'Trong cả hai nhóm từ, "gia" đều chỉ người chuyên nghiên cứu khoa học'], 'Nắm chắc đồng âm yếu tố Hán Việt: gia (1) = nhà (gia đình), gia (2) = thêm vào (gia tốc, gia cố, gia tăng), gia (3) = người chuyên sâu (chuyên gia, tác giả/tác gia)!'
    ],
    ['Vậy yếu tố "gia" đặt ở cuối các từ "khoa học gia, sử gia, họa gia, chuyên gia" có nghĩa là gì?', 'Người có chuyên môn giỏi, tinh thông trong một lĩnh vực nhất định', ['Ngôi nhà làm việc của cơ quan nhà nước', 'Sự cộng thêm số lượng vào bản thống kê', 'Vùng đất nằm ở biên giới xa xôi'], 'Khi đứng sau tên ngành/nghề ("sử gia, chuyên gia, triết gia"), yếu tố "gia" chỉ người chuyên sâu, bậc thầy trong lĩnh vực đó.'
    ],
    ['Yếu tố Hán Việt "tân" trong "tân tiến, tân binh, canh tân" có nghĩa là gì và trái nghĩa với yếu tố Hán Việt nào?', 'Nghĩa là MỚI; trái nghĩa với yếu tố "cựu" hoặc "cổ" (cũ, xưa)', ['Nghĩa là BẾN NƯỚC; trái nghĩa với yếu tố "sơn" (núi)', 'Nghĩa là NHỎ BÉ; trái nghĩa với yếu tố "đại" (to lớn)', 'Nghĩa là ĐÊM TỐI; trái nghĩa với yếu tố "minh" (sáng)'], '"Tân" = mới (tân binh = lính mới, canh tân = đổi mới), đối lập với "cựu / cổ" (tân – cựu, cổ – kim).'
    ],
    ['Yếu tố Hán Việt "bất" (như trong "bất khuất, bất diệt, bất phân thắng bại") và "vô" (như trong "vô tận, vô tư, vô giá") có điểm chung về nghĩa là gì?', 'Đều là yếu tố phủ định mang nghĩa "không, chẳng"', ['Đều chỉ số lượng rất nhiều hàng vạn', 'Đều chỉ phương hướng Đông và Tây', 'Đều chỉ các loài hoa quý trên núi cao'], '"Bất" (không: bất khuất = không khuất phục) và "vô" (không có: vô tận = không có điểm tận cùng) là hai yếu tố phủ định Hán Việt quan trọng nhất.'
    ],
    ['Hiểu đúng yếu tố "vô" (= không thể định nổi / không có gì sánh kịp), từ "vô giá" trong câu "Độc lập, tự do là báu vật vô giá của dân tộc." có nghĩa là gì?', 'Quý giá đến tột bậc, không thể đo đếm hay định giá bằng tiền bạc được', ['Không có chút giá trị nào cả nên có thể bỏ đi dễ dàng', 'Có giá bán rất rẻ ai cũng mua được ngoài chợ phiên', 'Chưa kịp dán nhãn ghi giá tiền ở trong cửa hàng sách'], 'Rất nhiều người nhầm "vô giá" với "vô giá trị"! "Vô giá" = quý đến mức không giá nào đo xuể; còn "vô giá trị" mới là không có giá trị!'
    ],
    ['Yếu tố Hán Việt "minh" trong "bình minh, quang minh, minh bạch, thông minh" gắn với nét nghĩa cốt lõi nào?', 'Sáng, rõ ràng, sáng suốt', ['Tối tăm, mờ mịt, bí ẩn', 'Biển rộng, sông sâu, thác lớn', 'Ghi khắc chữ lên bia đá'], '"Minh" nghĩa gốc là ánh sáng, rõ rệt → bình minh (trời hửng sáng), minh bạch (rõ ràng trong sạch), thông minh (trí tuệ sáng suốt).'
    ],
    ['Tuy nhiên trong từ "đồng minh" hoặc "liên minh", yếu tố "minh" lại mang nghĩa Hán Việt khác là gì?', 'Thề ước, gắn kết cùng sát cánh bên nhau vì mục tiêu chung', ['Ánh sáng ban mai rọi trên mặt biển', 'Sự im lặng không phát biểu ý kiến', 'Tên một triều đại cổ ở phương Tây'], '"Minh" trong minh ước, liên minh, đồng minh nghĩa là lời thề gắn kết hợp lực cùng nhau.'
    ],
    ['Yếu tố Hán Việt "sĩ" trong "chiến sĩ, bác sĩ, họa sĩ, nghệ sĩ, học sĩ" dùng để chỉ ai?', 'Người có học thức, có nghề nghiệp chuyên môn đáng trân trọng hoặc người chiến đấu vì nghĩa vụ', ['Dụng cụ dùng để đo đạc bản đồ địa chất', 'Đơn vị tính khối lượng hàng hóa trên tàu biển', 'Cảnh sắc thiên nhiên vào mùa thu lá vàng'], '"Sĩ" chỉ người trí thức, người làm nghề chuyên môn hoặc người lính ("chiến sĩ").'
    ],
    ['Yếu tố Hán Việt "thủy" trong "thủy triều, thủy điện, thủy lợi, thủy thủ" có nghĩa là gì, và khác gì với "thủy" trong "chung thủy, nguyên thủy"?', 'Nhóm 1 "thủy" nghĩa là NƯỚC; còn trong "chung thủy, nguyên thủy" yếu tố "thủy" nghĩa là BẮT ĐẦU (đầu – cuối)', ['Ở cả hai nhóm, "thủy" đều chỉ dòng nước chảy trên sông', 'Trong "thủy điện" nghĩa là bắt đầu; trong "nguyên thủy" nghĩa là nước', 'Cả hai yếu tố đều chỉ loài cây mọc dưới đầm lầy'], '"Thủy" (nước) ≠ "thủy" (khởi đầu: nguyên thủy = buổi ban đầu, chung thủy = có cuối có đầu, trước sau như một)!'
    ],
    ['Yếu tố Hán Việt "bảo" trong "bảo tồn, bảo vệ, bảo quản" khác nghĩa với "bảo" trong "quốc bảo, gia bảo, châu bảo (châu báu)" như thế nào?', 'Trong "bảo tồn, bảo vệ" nghĩa là GIỮ GÌN; còn trong "quốc bảo, gia bảo" nghĩa là VẬT QUÝ BÁU', ['Cả hai đều có nghĩa duy nhất là lời dặn dò của người lớn', 'Trong "bảo vệ" nghĩa là viên ngọc; trong "quốc bảo" nghĩa là canh gác', 'Cả hai đều là từ thuần Việt không liên quan tới yếu tố Hán Việt'], '"Bảo" (giữ gìn, che chở) và "bảo" (báu vật: quốc bảo = bảo vật quốc gia) là hai yếu tố Hán Việt đồng âm cần phân biệt rõ.'
    ],
    ['Từ Hán Việt "hồi hương" có nghĩa là gì?', 'Trở về quê hương bản quán', ['Mùi hương thơm tỏa ra từ bông hoa quế', 'Gửi thư thăm hỏi người thân đang ở xa', 'Mở mang xây dựng một vùng đất hoang mới'], '"Hồi" = quay về (hồi kí, thu hồi), "hương" = quê hương (cố hương, tha hương) → "hồi hương" = trở về quê hương.'
    ],
    ['Trong hai từ "cố hương" và "tha hương", cặp yếu tố "cố" và "tha" giúp phân biệt nghĩa hai từ như thế nào?', '"Cố hương" là quê hương cũ thân thương của mình; còn "tha hương" là đất khách quê người nơi xa lạ', ['Cả hai từ đều chỉ ngôi làng nơi mình vừa mới chuyển đến hôm qua', '"Cố hương" là vùng đất nước ngoài; "tha hương" là ngôi nhà của tổ tiên', 'Hai từ đều chỉ mùi hương của cánh đồng lúa chín mùa thu'], '"Cố" = cũ/xưa gắn bó (cố hương = quê cũ), "tha" = khác/nơi khác (tha hương = ở nơi đất khách).'
    ],
    ['Câu nào dưới đây mắc lỗi LẶP NGHĨA thừa từ do không hiểu nghĩa yếu tố Hán Việt?', 'Đội cứu hộ đã hoàn thành nhiệm vụ bảo vệ an toàn cho "người ngư dân đánh cá" trên đảo.', ['Đội cứu hộ đã hoàn thành nhiệm vụ bảo vệ an toàn cho ngư dân trên đảo.', 'Bà con ngư dân phấn khởi vươn khơi bám biển sau khi cầu cảng mới hoàn thành.', 'Những người dân chài dày dạn kinh nghiệm nhìn sắc mây đoán hướng gió rất giỏi.'], '"Ngư" = cá, "dân" = người dân → bản thân "ngư dân" đã có nghĩa đầy đủ là "người dân đánh cá"; nói "người ngư dân đánh cá" bị lặp thừa cả chữ "người" lẫn chữ "đánh cá"!'
    ],
    ['Tương tự, cụm từ nào dưới đây cũng mắc lỗi LẶP NGHĨA thừa từ giữa yếu tố Hán Việt và thuần Việt?', 'đường quốc lộ của quốc gia (hoặc cây cổ thụ già lâu năm)', ['con đường quốc lộ huyết mạch', 'cây đa cổ thụ đầu làng', 'ngọn hải đăng sừng sững'], '"Quốc lộ" vốn đã là đường lớn của quốc gia, "cổ thụ" vốn đã là cây già lâu năm ("cổ" = xưa/già, "thụ" = cây) — ghép thêm "già lâu năm" là lỗi lặp nghĩa Hán Việt!'
    ],
    ['Câu nào dưới đây mắc lỗi dùng từ Hán Việt KHÔNG phù hợp hoàn cảnh giao tiếp đời thường (gây khiên cưỡng, thiếu tự nhiên)?', 'Tan học về, bé Bi chạy vào bếp nói với mẹ: "Thưa phu nhân, nhi đồng rất đói bụng xin được ẩm thực!"', ['Trong buổi lễ tưởng niệm, toàn trường dành một phút mặc niệm tri ân các anh hùng liệt sĩ.', 'Bản tuyên bố chung khẳng định tình hữu nghị bền vững giữa nhân dân hai nước.', 'Văn Miếu – Quốc Tử Giám là biểu tượng rạng ngời của truyền thống hiếu học Việt Nam.'], '"Phu nhân, nhi đồng, ẩm thực" mang sắc thái trang trọng/nghi lễ hoặc khái quát, đem dùng trong lời em bé xin mẹ ăn cơm ở bếp là sáo rỗng, kệch cỡm.'
    ],
    ['Phát hiện từ Hán Việt dùng SAI nghĩa trong câu: "Bạn Tuấn luôn yếu điểm môn Bơi lội nên mùa hè này bạn đăng kí lớp tập bơi cơ bản."', 'Dùng sai "yếu điểm" (điểm trọng yếu quan trọng); phải sửa thành "yếu ở môn Bơi lội" hoặc "có điểm yếu ở môn Bơi lội"', ['Dùng sai từ "đăng kí"; phải sửa thành "biên soạn"', 'Dùng sai từ "cơ bản"; phải sửa thành "cổ điển"', 'Câu hoàn toàn chuẩn xác không có từ nào dùng sai'], 'Lỗi nhầm "yếu điểm" (= điểm quan trọng nhất) với "điểm yếu / nhược điểm" (= mặt hạn chế) được rèn kĩ trong phần sửa lỗi dùng từ Ngữ văn 6.'
    ],
    ['Phát hiện từ Hán Việt dùng SAI trong câu: "Các nhà khoa học đã tìm thấy nhiều di tích truyền nhiễm quý giá của nền văn hóa Đông Sơn."', 'Dùng sai từ "truyền nhiễm" (chỉ bệnh tật lây lan); phải sửa thành "di chỉ / di vật cổ / giá trị truyền thống"', ['Dùng sai từ "khoa học"; phải sửa thành "nghệ thuật"', 'Dùng sai từ "văn hóa"; phải sửa thành "khí tượng"', 'Từ "truyền nhiễm" dùng rất hay để khen đồ đồng cổ'], '"Truyền nhiễm" chỉ sự lây truyền mầm bệnh; dùng cho di sản văn hóa khảo cổ là sai hoàn toàn nghĩa và sắc thái.'
    ],
    ['Yếu tố Hán Việt "đại" và "tiểu" tạo thành cặp từ trái nghĩa nào chỉ quy mô tác phẩm hoặc công trình?', 'đại công trình – tiểu cảnh', ['đại dương – hải đảo', 'tiểu thuyết – truyện ngắn', 'đại biểu – khán giả'], '"Đại" = to lớn (đại công trình, đại lộ, vĩ đại), đối lập trực tiếp với "tiểu" = nhỏ (tiểu cảnh, tiểu học, tiểu đội).'
    ],
    ['Trong từ Hán Việt "bán đảo" (ví dụ bán đảo Sơn Trà), yếu tố "bán" có nghĩa là gì?', 'Một nửa (vùng đất có ba mặt giáp biển, một mặt nối liền với đất liền nên như "một nửa là đảo")', ['Trao đổi hàng hóa lấy tiền ở bến cảng', 'Khoảng cách rất xa ngoài khơi đại dương', 'Đỉnh núi đá cao nhất nằm ở giữa đảo'], '"Bán" = một nửa (bán cầu, bán kính, bán nguyệt, bán đảo), hoàn toàn khác với từ thuần Việt đồng âm "mua bán"!'
    ],
    ['Vậy từ Hán Việt "bán nguyệt" (như "hồ Bán Nguyệt") gợi hình dáng mặt hồ như thế nào?', 'Hình nửa vầng trăng tròn (cong đều một bên như trăng khuyết nửa vành)', ['Hình vuông vức có bốn góc bằng nhau', 'Hình ngôi sao năm cánh nhọn tỏa ra', 'Hình đường thẳng tắp kéo dài hai cây số'], '"Bán" = một nửa, "nguyệt" = mặt trăng → "bán nguyệt" là hình nửa vầng trăng.'
    ],
    ['Yếu tố Hán Việt "sơn" (núi) và "thủy" (nước) ghép lại trong cụm "tranh sơn thủy" chỉ bức tranh vẽ đề tài gì?', 'Tranh vẽ phong cảnh núi non và sông nước thiên nhiên hữu tình', ['Tranh chân dung khắc họa khuôn mặt một người anh hùng', 'Tranh tĩnh vật chỉ vẽ một bình hoa cúc đặt trên bàn gỗ', 'Bản vẽ kĩ thuật lắp ráp mạch điện chiếu sáng trong nhà'], '"Tranh sơn thủy" là thể loại tranh phong cảnh truyền thống lấy núi ("sơn") và nước ("thủy") làm trung tâm hài hòa.'
    ],
    ['Trong từ "tiền tiêu" ("đảo tiền tiêu của Tổ quốc"), yếu tố "tiền" có nghĩa là gì?', 'Phía trước mặt, tuyến đầu (vị trí đứng mũi chịu sào canh giữ ở phía trước nhất)', ['Đồng xu kim loại dùng để trao đổi mua bán hàng hóa', 'Thời gian buổi tối sau khi mặt trời đã lặn hẳn', 'Sự yên tĩnh vắng lặng không có bóng tàu thuyền'], '"Tiền" = phía trước / trước (tiền tiêu, tiền phương, tiền nhân), đối lập với "hậu" = phía sau (hậu phương, hậu thế); đồng âm khác nghĩa với "kim tiền"!'
    ],
    ['Yếu tố Hán Việt "hộ" trong "cứu hộ, bảo hộ, hộ đê" mang nghĩa là gì?', 'Che chở, giúp đỡ, giữ gìn bảo vệ an toàn', ['Một cánh cửa sổ nhỏ mở ra hướng Nam', 'Đơn vị đo chiều sâu của mực nước sông', 'Sự di chuyển nhanh từ đảo vào đất liền'], '"Hộ" (bảo hộ, cứu hộ, hộ đê, hộ tống) có nghĩa là giữ gìn, che chở, ứng cứu bảo vệ.'
    ],

    // 2. Phân biệt Ẩn dụ vs. Hoán dụ Lớp 6 (26 câu)
    ['Cơ sở cốt lõi nhất để phân biệt biện pháp tu từ ẨN DỤ với biện pháp tu từ HOÁN DỤ là gì?', 'Ẩn dụ dựa trên quan hệ TƯƠNG ĐỒNG (có nét giống nhau ngầm ẩn); còn hoán dụ dựa trên quan hệ TƯƠNG CẬN (gần gũi, đi đôi gắn liền nhau trong thực tế)', ['Ẩn dụ luôn có từ "như, tựa như"; còn hoán dụ luôn có từ "hơn, kém"', 'Ẩn dụ chỉ dùng trong văn xuôi; còn hoán dụ chỉ dùng trong thơ lục bát', 'Hai biện pháp hoàn toàn giống nhau không thể tách biệt được'], 'Chìa khóa vàng Lớp 6: Giống nhau (so sánh ngầm, lược bỏ vế được so sánh & từ so sánh) → ẨN DỤ; Gần nhau / đi liền thực tế (bộ phận – toàn thể, vật chứa – vật bị chứa, dấu hiệu – sự vật) → HOÁN DỤ!'
    ],
    ['Trong câu thơ "Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ." (Viễn Phương), hình ảnh "mặt trời trong lăng" sử dụng biện pháp tu từ nào?', 'Ẩn dụ (ví Bác Hồ kính yêu với mặt trời vì có nét tương đồng: đem lại ánh sáng độc lập, sự sống ấm áp và vĩnh hằng cho dân tộc)', ['Hoán dụ (lấy bộ phận cơ thể để chỉ toàn thể con người)', 'So sánh trực tiếp có đầy đủ cả hai vế A, B và từ "như"', 'Nói quá nhằm phóng đại nhiệt độ bên trong lăng'], 'Lược bỏ vế A ("Bác Hồ"), chỉ nêu trực tiếp vế B ("mặt trời trong lăng") dựa trên quan hệ tương đồng rực rỡ, vĩ đại → phép ẩn dụ đặc sắc.'
    ],
    ['Trong câu thơ "Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm." (Hoàng Trung Thông), hình ảnh "Bàn tay ta" sử dụng biện pháp tu từ nào?', 'Hoán dụ (lấy một bộ phận cơ thể gắn trực tiếp với lao động là "bàn tay" để chỉ toàn thể người lao động)', ['Ẩn dụ (vì bàn tay có hình dáng giống hệt viên sỏi đá)', 'So sánh ngang bằng giữa bàn tay và hạt cơm trắng', 'Điệp ngữ vòng lặp lại từ đầu dòng xuống cuối dòng'], '"Bàn tay" là bộ phận cơ thể của người lao động (quan hệ bộ phận – toàn thể đi liền nhau trong thực tế) → phép hoán dụ!'
    ],
    ['Trong câu "Cả trường hân hoan đón chào năm học mới dưới nắng thu vàng.", cụm từ "Cả trường" sử dụng biện pháp tu từ nào?', 'Hoán dụ (lấy vật chứa đựng là "trường" để chỉ toàn thể thầy cô giáo và học sinh đang học tập trong trường)', ['Ẩn dụ (vì ngôi trường có nét giống hệt tia nắng mùa thu)', 'Nhân hóa vì các bức tường gạch tự bước ra sân xếp hàng', 'Liệt kê đầy đủ tên của từng lớp học từ khối 6 đến khối 9'], 'Lấy không gian/vật chứa đựng ("cả trường, cả lớp, cả đảo, cả làng, trái đất") chỉ những con người sống trong đó là phép hoán dụ rất phổ biến.'
    ],
    ['Trong câu thơ "Người Cha mái tóc bạc / Đốt lửa cho anh nằm" (\'Đêm nay Bác không ngủ\' – Minh Huệ), cụm từ "Người Cha" gọi Bác Hồ theo biện pháp tu từ nào?', 'Ẩn dụ (dựa trên sự tương đồng về tình yêu thương, chăm sóc ân cần bao la của Bác dành cho chiến sĩ như người cha hiền đối với con)', ['Hoán dụ lấy trang phục bên ngoài chỉ người chiến sĩ', 'So sánh không ngang bằng có sử dụng từ "chẳng bằng"', 'Câu hỏi tu từ bộc lộ sự ngạc nhiên của anh đội viên'], 'Bác Hồ và người cha có nét tương đồng sâu sắc về phẩm chất yêu thương, chở che → gọi Bác là "Người Cha" thuộc phép ẩn dụ phẩm chất.'
    ],
    ['Còn trong câu thơ "Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay." (Tố Hữu), hình ảnh "Áo chàm" dùng biện pháp tu từ nào để chỉ đồng bào Việt Bắc?', 'Hoán dụ (lấy dấu hiệu trang phục truyền thống gắn bó thường ngày là chiếc áo nhuộm chàm để chỉ người dân Việt Bắc)', ['Ẩn dụ vì chiếc áo màu chàm có hình dáng giống con người', 'Nhân hóa vì chiếc áo vải tự mình bước đi trên đường đèo', 'So sánh ngang bằng giữa chiếc áo chàm và buổi chia tay'], 'Trang phục gắn liền thực tế với người mặc ("áo chàm" → đồng bào Việt Bắc, "áo nâu" → nông dân, "áo trắng" → học trò/y bác sĩ) là hoán dụ lấy dấu hiệu của sự vật để gọi sự vật!'
    ],
    ['Trong câu ca dao "Thuyền về có nhớ bến chăng / Bến thì một dạ khăng khít đợi thuyền.", hai hình ảnh "thuyền" và "bến" sử dụng biện pháp tu từ nào?', 'Ẩn dụ ("thuyền" ẩn dụ cho người đi xa, "bến" ẩn dụ cho người ở lại thủy chung chờ đợi dựa trên nét tương đồng gắn bó – chia xa)', ['Hoán dụ lấy bộ phận mũi thuyền chỉ toàn bộ chiếc tàu thủy', 'Chỉ đơn thuần là văn bản thông tin báo giờ tàu cập bến sông', 'So sánh trực tiếp có mặt từ so sánh "tựa như" ở giữa câu'], 'Mượn hình ảnh tương đồng về hoàn cảnh dịch chuyển ("thuyền") và đứng yên gắn bó đợi chờ ("bến") để nói chuyện tình nghĩa con người là ẩn dụ truyền thống tuyệt đẹp của ca dao.'
    ],
    ['Trong câu thơ "Đầu xanh có tội tình gì / Má hồng đến quá nửa thì chưa thôi." (Nguyễn Du), các cụm "đầu xanh" (chỉ người tuổi còn trẻ) và "má hồng" (chỉ người phụ nữ đẹp) thuộc biện pháp tu từ nào?', 'Hoán dụ (lấy đặc điểm/bộ phận tiêu biểu trên cơ thể là mái tóc còn xanh và gò má hồng để chỉ người trẻ tuổi, người phụ nữ tài sắc)', ['Ẩn dụ chuyển đổi cảm giác từ thính giác sang thị giác', 'So sánh ngang bằng giữa mái tóc xanh với tán lá rừng', 'Liệt kê các màu sắc trên bảng pha màu của họa sĩ'], 'Mái tóc xanh ("đầu xanh") và đôi "má hồng" là đặc điểm bộ phận gắn trực tiếp trên cơ thể người trẻ, người con gái → phép hoán dụ.'
    ],
    ['So sánh hai câu:\n(1) "Mặt biển sáng nay phẳng lặng như một tấm gương bạc."\n(2) "Tấm gương bạc khổng lồ của vịnh biển sáng nay in rõ từng đám mây hồng."\nBiện pháp tu từ ở câu (1) và câu (2) khác nhau thế nào?', 'Câu (1) là SO SÁNH (có đủ cả "Mặt biển", từ "như" và "tấm gương bạc"); câu (2) là ẨN DỤ (ẩn đi "mặt biển", gọi thẳng là "Tấm gương bạc khổng lồ")', ['Câu (1) là ẩn dụ còn câu (2) là so sánh ngang bằng', 'Cả hai câu đều là phép hoán dụ lấy vật chứa chỉ vật bị chứa', 'Câu (2) không có biện pháp tu từ nào vì nói về chiếc gương thật'], 'Thấy rõ bản chất ẩn dụ là "so sánh ngầm": khi ẩn vế A và từ so sánh đi, dùng thẳng tên vế B ("Tấm gương bạc khổng lồ") để gọi vế A thì so sánh chuyển thành ẩn dụ!'
    ],
    ['Trong câu tục ngữ "Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao.", ngoài phép ẩn dụ chung về đoàn kết, cặp số từ "Một" và "Ba" xét riêng về cơ chế lấy con số cụ thể chỉ số ít/số nhiều khái quát thuộc phép tu từ nào?', 'Hoán dụ (lấy cái cụ thể là "một cây, ba cây" để chỉ cái trừu tượng/khái quát là sự đơn lẻ ít ỏi và sự tập hợp đông đảo)', ['Nhân hóa trò chuyện trực tiếp với ba cái cây trên núi', 'Ẩn dụ chuyển đổi cảm giác giữa vị giác và khứu giác', 'Dẫn lời nói trực tiếp của người trồng rừng'], 'Lấy con số cụ thể ("một, ba, trăm, ngàn") để biểu thị khái niệm trừu tượng "số ít đơn độc" và "số nhiều đoàn kết" là kiểu hoán dụ thứ tư trong chương trình Ngữ văn THCS!'
    ],
    ['Trong câu thơ "Về thăm nhà Bác làng Sen / Có hàng râm bụt thắp lên lửa hồng." (Nguyễn Đức Mậu), từ "thắp" và hình ảnh "lửa hồng" dùng để tả hoa râm bụt nở đỏ là biện pháp tu từ nào?', 'Ẩn dụ ("thắp" ẩn dụ cách thức cho việc hoa bung nở; "lửa hồng" ẩn dụ hình thức cho những bông hoa râm bụt đỏ rực)', ['Hoán dụ vì bên dưới hàng rào râm bụt có đốt bếp củi thật', 'So sánh có từ "giống như" đứng ngay trước chữ "lửa hồng"', 'Nói giảm nói tránh nhằm làm dịu bớt cái nắng mùa hè'], 'Hoa râm bụt màu đỏ rực có nét tương đồng hình ảnh với "lửa hồng", quá trình nở bừng sáng tương đồng với "thắp lên" → ẩn dụ kép cực kì sinh động.'
    ],
    ['Trong câu "Đổ mồ hôi, sôi nước mắt mới dựng nên được cơ nghiệp và nhịp cầu vững chãi hôm nay.", cụm "đổ mồ hôi, sôi nước mắt" dùng biện pháp tu từ gì để chỉ sự lao động vất vả, gian truân?', 'Hoán dụ (lấy hiện tượng/dấu hiệu sinh lí đi kèm trực tiếp khi lao động nặng nhọc là mồ hôi, nước mắt để chỉ quá trình lao động cực nhọc)', ['Ẩn dụ chuyển đổi âm thanh thành khối hình học', 'So sánh ngang bằng giữa giọt mồ hôi với nước suối', 'Đặt câu hỏi nghi vấn về thời tiết oi bức mùa hè'], 'Mồ hôi đổ ra là dấu hiệu thực tế gắn liền với lao động vất vả (quan hệ tương cận nhân – quả / dấu hiệu – trạng thái) → phép hoán dụ.'
    ],
    ['Trong câu thơ "Cháu chiến đấu hôm nay / Vì lòng yêu Tổ quốc / Vì xóm làng thân thuộc / Bà ơi, cũng vì bà / Vì tiếng gà cục tác / Ổ trứng hồng tuổi thơ." (Xuân Quỳnh), "tiếng gà cục tác, ổ trứng hồng" gợi lên kỉ niệm quê hương bình dị theo cơ chế tu từ nào?', 'Hoán dụ (lấy những âm thanh, hình ảnh cụ thể gần gũi gắn liền với làng quê để gợi toàn bộ cuộc sống quê hương thanh bình, tuổi thơ êm đềm)', ['Ẩn dụ vì tiếng gà có hình dáng giống hệt ngọn súng chiến đấu', 'Phóng đại kích thước ổ trứng gà to bằng quả đồi', 'Chơi chữ dựa trên các từ đồng âm khác nghĩa'], 'Những chi tiết cụ thể gắn bó máu thịt trong không gian làng quê ("tiếng gà cục tác, ổ trứng hồng") đại diện cho cả quê hương bình dị yêu dấu → hoán dụ.'
    ],
    ['Trong câu " Dưới trăng quyên đã gọi hè / Đầu tường lửa lựu lập lòe đơm bông." (Nguyễn Du), hình ảnh "lửa lựu" sử dụng biện pháp tu từ nào?', 'Ẩn dụ (gọi màu hoa lựu đỏ rực đầu hè là "lửa" dựa trên nét tương đồng về sắc đỏ tươi ấm nóng)', ['Hoán dụ lấy vật chứa đựng chỉ vật bị chứa đựng', 'So sánh không ngang bằng giữa hoa lựu và tiếng chim quyên', 'Liệt kê bốn mùa xuân, hạ, thu, đông trong vườn'], 'Hoa lựu đỏ thắm lấp ló trong vòm lá xanh như những đốm lửa nhỏ → "lửa lựu" là ẩn dụ hình thức đặc sắc.'
    ],
    ['Trong câu "Mỗi khi đội bóng ghi bàn, cả khán đài lại vỡ òa trong tiếng reo hò cổ vũ.", cụm từ "cả khán đài" là biện pháp tu từ nào?', 'Hoán dụ (lấy vật chứa đựng là "khán đài" để chỉ đông đảo khán giả đang ngồi trên khán đài)', ['Ẩn dụ vì bậc xi măng khán đài giống hệt quả bóng tròn', 'So sánh khán đài với mặt biển ngày có sóng lớn', 'Điệp ngữ cách quãng lặp lại bốn lần trong câu'], '"Khán đài" là nơi chứa người xem → hoán dụ lấy vật chứa đựng chỉ vật bị chứa đựng.'
    ],
    ['Trong câu tục ngữ "Ăn quả nhớ kẻ trồng cây", hình ảnh "ăn quả" và "kẻ trồng cây" sử dụng biện pháp tu từ nào?', 'Ẩn dụ ("ăn quả" ẩn dụ cho người hưởng thụ thành quả tốt đẹp; "kẻ trồng cây" ẩn dụ cho người đã dày công lao động, gây dựng nên thành quả ấy)', ['Hoán dụ lấy bộ phận chiếc lá để chỉ toàn bộ thân cây', 'Chỉ là lời dặn dò thuần túy về kĩ thuật thu hoạch vườn cam', 'So sánh trực tiếp có mặt từ "tựa như" ở giữa câu'], 'Dựa trên nét tương đồng giữa mối quan hệ trồng cây – hái quả với mối quan hệ sáng tạo công lao – thừa hưởng thành quả trong xã hội → phép ẩn dụ triết lí sâu sắc.'
    ],
    ['Trong câu "Chân sút trẻ mang áo số 10 đã ghi bàn thắng quyết định cho đội tuyển trường.", cụm từ "Chân sút trẻ" dùng biện pháp tu từ gì?', 'Hoán dụ (lấy bộ phận cơ thể trực tiếp thực hiện cú sút bóng là "chân" để chỉ toàn thể cầu thủ bóng đá)', ['Ẩn dụ chuyển đổi cảm giác từ vị giác sang xúc giác', 'So sánh cầu thủ với trái bóng lăn trên sân cỏ', 'Câu cảm thán dùng từ cảm thán "Chao ôi"'], 'Cũng giống như "tay chèo cừ khôi, tay cờ xuất sắc, chân sút chủ lực", lấy bộ phận cơ thể gắn với tài năng để gọi con người đó là phép hoán dụ.'
    ],
    ['Trong câu thơ "Cha lại dắt con đi trên cát mịn / Ánh nắng chảy đầy vai." (\'Những cánh buồm\' – Hoàng Trung Thông), động từ "chảy" trong "Ánh nắng chảy đầy vai" thuộc biện pháp tu từ nào?', 'Ẩn dụ (chuyển đổi cảm giác / hình thức: cảm nhận ánh nắng rực rỡ tràn trề bằng thị giác như một dòng chất lỏng vàng óng chảy tràn trên vai)', ['Hoán dụ lấy bờ cát mịn để chỉ đại dương bao la', 'So sánh có từ "như" đứng giữa chữ "nắng" và chữ "vai"', 'Dẫn lời đối thoại trực tiếp của người cha trên bãi biển'], 'Ánh nắng không phải chất lỏng nhưng được tả là "chảy đầy vai" nhờ sự liên tưởng tương đồng tinh tế về độ tràn đầy, óng ả → phép ẩn dụ.'
    ],
    ['Trong câu "Xe vẫn chạy vì miền Nam phía trước / Chỉ cần trong xe có một trái tim." (Phạm Tiến Duật), hình ảnh "một trái tim" giàu sức gợi nhờ kết hợp biện pháp tu từ nào?', 'Hoán dụ (lấy bộ phận "trái tim" chỉ người chiến sĩ lái xe) đồng thời mang sắc thái ẩn dụ tôn vinh lòng yêu nước nồng nàn và ý chí quyết tâm bất khuất', ['Chỉ là thông báo kĩ thuật về động cơ chạy bằng xăng của xe tải', 'So sánh ngang bằng giữa kính chắn gió với con đường Trường Sơn', 'Liệt kê các bộ phận cơ khí của chiếc xe vận tải quân sự'], 'Trước hết "một trái tim" trong buồng lái là hoán dụ bộ phận – toàn thể chỉ người lính lái xe, đồng thời hội tụ biểu tượng nhiệt huyết yêu nước kiên cường.'
    ],
    ['Trong câu "Đội thuyền buồm của đảo có mười tay chèo dày dạn sóng gió.", cụm từ "mười tay chèo" dùng biện pháp tu từ nào?', 'Hoán dụ (lấy bộ phận "tay" gắn với mái chèo để chỉ mười thủy thủ / vận động viên chèo thuyền)', ['Ẩn dụ vì cánh tay có màu nâu giống gỗ đóng thuyền', 'Nhân hóa vì mười mái chèo gỗ tự biết nói chuyện với nhau', 'So sánh số lượng thuyền viên với mười ngọn sóng biển'], '"Mười tay chèo" là phép hoán dụ lấy bộ phận cơ thể chỉ toàn thể người lao động/vận động viên.'
    ],
    ['Trong hai dòng thơ "Con ở miền Nam ra thăm lăng Bác / Đã thấy trong sương hàng tre bát ngát / Ôi! Hàng tre xanh xanh Việt Nam / Bão táp mưa sa đứng thẳng hàng." (Viễn Phương), hình ảnh "Hàng tre... Bão táp mưa sa đứng thẳng hàng" ngoài tả thực hàng tre bên lăng còn mang ý nghĩa tu từ gì?', 'Ẩn dụ cho phẩm chất kiên cường, đoàn kết, bất khuất vượt qua mọi gian khổ bão giông của con người và dân tộc Việt Nam', ['Hoán dụ lấy vật chứa đựng chỉ các tòa nhà xung quanh quảng trường', 'Chỉ nhằm dự báo hôm nhà thơ ra thăm lăng đang có cơn bão lớn', 'So sánh chiều cao cây tre với chiều cao cột cờ Ba Đình'], 'Từ hàng tre thực bên lăng Bác mở ra tầng nghĩa ẩn dụ phẩm chất: cốt cách ngay thẳng, hiên ngang bất khuất của dân tộc Việt Nam trước "bão táp mưa sa".'
    ],
    ['Trong câu "Bác Hồ đã đi xa nhưng tư tưởng và tấm gương đạo đức của Người còn sống mãi với non sông.", từ "non sông" (núi và sông) xét theo nguồn gốc hình thành biểu trưng cho đất nước thuộc cơ chế tu từ nào?', 'Hoán dụ (lấy hai thành phần địa lí tiêu biểu cấu thành lãnh thổ là núi và sông để chỉ toàn thể đất nước, Tổ quốc)', ['Ẩn dụ chuyển đổi cảm giác từ khứu giác sang thính giác', 'So sánh không ngang bằng giữa ngọn núi và dòng sông', 'Điệp ngữ nối tiếp ở đầu câu và cuối câu'], 'Núi ("non") và sông là hai bộ phận tự nhiên gắn liền cấu tạo nên lãnh thổ đất nước (bộ phận – toàn thể) → gốc hoán dụ chỉ Tổ quốc.'
    ],
    ['Trong câu "Giọng hát cô ca sĩ ngọt ngào, ấm áp thấm sâu vào lòng người nghe.", các tính từ "ngọt ngào" (vị giác) và "ấm áp" (xúc giác) dùng để tả "giọng hát" (thính giác) là biện pháp tu từ nào?', 'Ẩn dụ chuyển đổi cảm giác', ['Hoán dụ lấy vật chứa đựng chỉ vật bị chứa đựng', 'So sánh ngang bằng giữa giọng hát và đường phèn', 'Nhân hóa gọi sự vật tự nhiên bằng danh từ thân tộc'], 'Lấy từ ngữ vốn thuộc vị giác ("ngọt ngào") và xúc giác ("ấm áp") để miêu tả đối tượng cảm nhận bằng thính giác ("giọng hát") là ẩn dụ chuyển đổi cảm giác.'
    ],
    ['Trong câu "Mùa xuân, cả khu vườn khoác lên mình tấm áo gấm hoa rực rỡ.", hình ảnh "tấm áo gấm hoa" (kết hợp nhân hóa "khoác") ẩn dụ cho sự vật thực tế nào của khu vườn?', 'Thảm cỏ xanh và muôn loài hoa lá đua nở đầy sắc màu phủ khắp khu vườn mùa xuân', ['Một tấm vải gấm thật được bác làm vườn đem căng che nắng cho cây', 'Bức tường gạch xây bao quanh bốn phía của khu vườn nhỏ', 'Đàn bướm rừng bay ngang qua bầu trời phía trên khu vườn'], 'Dựa trên sự tương đồng về vẻ rực rỡ nhiều hoa văn màu sắc bao phủ bề mặt, "tấm áo gấm hoa" là ẩn dụ hình thức cho thảm hoa lá mùa xuân.'
    ],
    ['Trong câu "Thị thành và nông thôn cùng chung sức xây dựng đất nước giàu mạnh.", hai từ "thị thành" và "nông thôn" dùng biện pháp gì?', 'Hoán dụ (lấy địa điểm/không gian sinh sống là thành thị và nông thôn để chỉ người dân sống ở thành thị và người dân sống ở nông thôn)', ['Ẩn dụ vì đường phố có hình dáng giống cánh đồng lúa', 'So sánh hơn kém giữa diện tích thành phố và làng quê', 'Từ đồng âm ngẫu nhiên không có liên hệ với cư dân'], 'Không gian cư trú ("thị thành, nông thôn") dùng để chỉ cộng đồng con người sống tại đó → hoán dụ lấy vật chứa đựng chỉ vật bị chứa đựng.'
    ],
    ['Tác dụng chung quan trọng nhất của cả hai biện pháp tu từ Ẩn dụ và Hoán dụ trong văn chương là gì?', 'Làm tăng sức gợi hình, gợi cảm, giúp lời văn cô đọng hàm súc và khơi gợi những liên tưởng sâu sắc, thú vị cho người đọc', ['Giúp câu văn kéo dài số lượng chữ gấp ba lần cách diễn đạt thông thường', 'Giúp các con số thống kê trong báo cáo tài chính chính xác đến hàng thập phân', 'Loại bỏ hoàn toàn cảm xúc cá nhân của tác giả ra khỏi bài thơ'], 'Cả ẩn dụ lẫn hoán dụ đều tạo tính hàm súc ("ý tại ngôn ngoại"), giàu hình tượng và sức biểu cảm thẩm mĩ.'
    ],

    // 3. Cấu tạo Cụm danh từ, Cụm động từ, Cụm tính từ (27 câu)
    ['Một CỤM TỪ (cụm danh từ, cụm động từ, cụm tính từ) đầy đủ trong tiếng Việt Lớp 6 thường gồm mấy phần cấu tạo?', '3 phần: Phần phụ trước – Phần trung tâm – Phần phụ sau', ['Chỉ có 2 phần: Chủ ngữ và Vị ngữ', '4 phần bắt buộc phải có dấu phẩy ngăn cách', 'Chỉ gồm duy nhất 1 từ đơn không có phụ ngữ'], 'Mô hình cấu tạo chung của cụm danh từ, cụm động từ, cụm tính từ đều gồm 3 phần: Phụ trước + Trung tâm + Phụ sau.'
    ],
    ['Trong cụm danh từ "tất cả những nhịp cầu gỗ vững chãi ấy", phần TRUNG TÂM là từ ngữ nào?', 'nhịp cầu (hoặc nhịp / cầu)', ['tất cả những', 'gỗ vững chãi', 'ấy'], '"Tất cả những" là phần phụ trước (tổng lượng + số lượng); "nhịp cầu" là danh từ trung tâm; "gỗ vững chãi ấy" là phần phụ sau (miêu tả đặc điểm + chỉ định vị trí).'
    ],
    ['Trong cụm danh từ "ba chiếc thuyền buồm đỏ thắm kia", các từ ở PHẦN PHỤ TRƯỚC ("ba") bổ sung ý nghĩa gì cho danh từ trung tâm?', 'Bổ sung ý nghĩa về số lượng', ['Bổ sung ý nghĩa chỉ định vị trí xa gần', 'Miêu tả đặc điểm màu sắc của cánh buồm', 'Nêu thời điểm xuất phát của con thuyền'], 'Phần phụ trước của cụm danh từ thường chỉ tổng lượng ("tất cả, cả, toàn bộ") và số lượng/ước lượng ("ba, những, các, mấy, mỗi").'
    ],
    ['Trong cụm danh từ "ngọn hải đăng cổ kính trên mỏm đá ấy", từ "ấy" đứng ở cuối PHẦN PHỤ SAU có chức năng gì?', 'Chỉ định vị trí của sự vật trong không gian hoặc thời gian, xác định ranh giới khép lại cụm danh từ', ['Chỉ số lượng chính xác của các ngọn hải đăng', 'Đóng vai trò động từ chính làm vị ngữ của câu', 'Bổ sung ý nghĩa thời gian "đã, đang, sẽ"'], 'Các chỉ từ "này, kia, ấy, đó, nọ" thường đứng cuối phần phụ sau của cụm danh từ để xác định sự vật trong không gian/thời gian.'
    ],
    ['Tổ hợp nào dưới đây là một CỤM DANH TỪ?', 'những giọt sương đêm long lanh trên phiến lá ấy', ['đang long lanh đọng trên phiến lá sen xanh', 'rất trong trẻo và mát lành lúc bình minh', 'đã nhanh chóng tan biến dưới nắng mặt trời'], 'Trung tâm là danh từ "giọt sương" đi kèm phụ trước "những" và phụ sau "đêm long lanh trên phiến lá ấy" → cụm danh từ (ba phương án kia là cụm động từ và cụm tính từ).'
    ],
    ['Trong cụm động từ "vẫn đang miệt mài gia cố mố cầu phía Bắc", ĐỘNG TỪ TRUNG TÂM là từ nào?', 'gia cố', ['vẫn đang', 'miệt mài', 'mố cầu phía Bắc'], '"Vẫn đang miệt mài" là phần phụ trước (tiếp diễn, thời gian, cách thức); "gia cố" là động từ trung tâm; "mố cầu phía Bắc" là phần phụ sau chỉ đối tượng.'
    ],
    ['Trong cụm động từ "hãy suy nghĩ thật kĩ trước khi trả lời", từ "hãy" ở phần phụ trước bổ sung ý nghĩa gì cho động từ trung tâm "suy nghĩ"?', 'Ý nghĩa cầu khiến (khuyên bảo, yêu cầu)', ['Ý nghĩa phủ định bác bỏ hành động', 'Ý nghĩa hành động đã hoàn thành trong quá khứ', 'Ý nghĩa chỉ số lượng các câu trả lời'], 'Các phụ ngữ đứng trước động từ như "hãy, đừng, chớ" bổ sung ý nghĩa cầu khiến.'
    ],
    ['Trong cụm động từ "chưa tìm ra phương án nối cáp tối ưu", từ "chưa" ở phần phụ trước bổ sung ý nghĩa gì?', 'Ý nghĩa phủ định (gắn với thời điểm hiện tại hành động chưa xảy ra)', ['Ý nghĩa khẳng định mức độ tuyệt đối', 'Ý nghĩa cầu khiến ra mệnh lệnh', 'Ý nghĩa chỉ địa điểm diễn ra hoạt động'], 'Các phụ ngữ "không, chưa, chẳng" đứng trước động từ bổ sung ý nghĩa phủ định.'
    ],
    ['Trong cụm động từ "đã hoàn thành xuất sắc bản thiết kế cầu vòm", phần phụ sau ("xuất sắc", "bản thiết kế cầu vòm") bổ sung những thông tin gì cho động từ "hoàn thành"?', 'Bổ sung mức độ/kết quả ("xuất sắc") và đối tượng của hành động ("bản thiết kế cầu vòm")', ['Chỉ bổ sung tổng lượng của danh từ đứng đầu câu', 'Đóng vai trò chỉ từ khép lại một cụm danh từ', 'Bổ sung ý nghĩa mệnh lệnh "hãy, đừng, chớ"'], 'Phần phụ sau của cụm động từ rất phong phú: nêu đối tượng, hướng, địa điểm, thời gian, mục đích, cách thức/kết quả cho động từ trung tâm.'
    ],
    ['Tổ hợp nào dưới đây là một CỤM ĐỘNG TỪ?', 'sẽ khẩn trương bắc nhịp cầu phao qua khúc suối cạn', ['toàn bộ những tấm ván cầu phao bằng gỗ thông ấy', 'vô cùng vững chãi và an toàn trước dòng nước xiết', 'ba nhịp cầu phao mới dựng ở bến sông quê ngoại'], 'Có phụ từ thời gian "sẽ" + cách thức "khẩn trương" đứng trước động từ trung tâm "bắc" + đối tượng/địa điểm phía sau → cụm động từ.'
    ],
    ['Trong cụm tính từ "vẫn còn rất trong xanh như ngọc bích", TÍNH TỪ TRUNG TÂM là từ nào?', 'trong xanh', ['vẫn còn', 'rất', 'như ngọc bích'], '"Vẫn còn, rất" là phần phụ trước (tiếp diễn, mức độ); "trong xanh" là tính từ trung tâm; "như ngọc bích" là phần phụ sau (so sánh làm rõ mức độ/sắc thái).'
    ],
    ['Trong cụm tính từ "đẹp đến ngỡ ngàng dưới ánh bình minh", phần phụ sau "đến ngỡ ngàng" bổ sung ý nghĩa gì cho tính từ "đẹp"?', 'Chỉ mức độ cao và sức tác động của vẻ đẹp', ['Chỉ sự phủ định hoàn toàn vẻ đẹp của bình minh', 'Đóng vai trò danh từ chỉ đơn vị đo đạc', 'Chỉ mệnh lệnh yêu cầu người khác phải ngắm nhìn'], 'Phần phụ sau của cụm tính từ thường nêu mức độ ("lắm, quá, cực kì, đến ngỡ ngàng"), phạm vi hoặc hình ảnh so sánh ("như tranh vẽ").'
    ],
    ['Tổ hợp nào dưới đây là một CỤM TÍNH TỪ?', 'rất hiền hòa và êm ả vào những chiều lặng gió', ['những con sóng hiền hòa vỗ nhẹ vào bãi cát ấy', ['đang rì rào vỗ sóng vào bãi cát trắng mịn'][0], 'một vùng vịnh biển kín gió ở phía Nam hòn đảo'], 'Trung tâm là cặp tính từ "hiền hòa (và) êm ả", có phụ trước chỉ mức độ "rất" và phụ sau chỉ thời gian/hoàn cảnh → cụm tính từ.'
    ],
    ['Trong câu "Chàng Dế Mèn cường tráng ấy đang hãnh diện rung râu trước cửa hang.", xác định đúng loại cụm từ làm Chủ ngữ và Vị ngữ:', 'Chủ ngữ là một Cụm danh từ ("Chàng Dế Mèn cường tráng ấy"); Vị ngữ là một Cụm động từ ("đang hãnh diện rung râu trước cửa hang")', ['Chủ ngữ là Cụm động từ; Vị ngữ là Cụm danh từ', 'Cả Chủ ngữ và Vị ngữ đều là Cụm tính từ chỉ màu sắc', 'Câu chỉ gồm hai từ đơn không có bất kì cụm từ mở rộng nào'], '"Chàng Dế Mèn cường tráng ấy" có danh từ trung tâm "Dế Mèn"; "đang hãnh diện rung râu..." có động từ trung tâm "rung".'
    ],
    ['Trong câu "Bầu trời đảo Cô Tô sau trận bão thật trong trẻo biết bao!", phần Vị ngữ "thật trong trẻo biết bao" thuộc loại cụm từ nào?', 'Cụm tính từ (tính từ trung tâm "trong trẻo", phụ trước "thật", phụ sau cảm thán mức độ "biết bao")', ['Cụm danh từ có danh từ chỉ đơn vị đứng trước', 'Cụm động từ chỉ hoạt động di chuyển của đám mây', 'Một danh từ riêng chỉ tên quần đảo vùng Đông Bắc'], 'Trung tâm vị ngữ là tính từ "trong trẻo" được mở rộng cả phía trước ("thật") lẫn phía sau ("biết bao") → cụm tính từ.'
    ],
    ['Trong cụm danh từ "một bài học đường đời thấm thía", từ "một" và cụm "thấm thía" lần lượt nằm ở vị trí nào so với trung tâm "bài học (đường đời)"?', '"một" ở phần phụ trước (chỉ số lượng); "thấm thía" ở phần phụ sau (nêu đặc điểm tính chất)', ['Cả "một" và "thấm thía" đều nằm ở phần phụ trước', 'Cả "một" và "thấm thía" đều là động từ trung tâm', '"thấm thía" ở phần phụ trước còn "một" ở phần phụ sau'], 'Số từ "một" đứng trước danh từ chỉ lượng; tính từ "thấm thía" đứng sau danh từ làm định ngữ miêu tả đặc điểm.'
    ],
    ['Trong các từ chỉ số lượng đứng ở phần phụ trước cụm danh từ: "những, các, một, mỗi", hai từ "những" và "các" khác nhau tinh tế ở điểm nào?', '"Các" hàm ý chỉ toàn bộ các sự vật xác định trong nhóm đang nói tới; còn "những" thường chỉ một bộ phận sự vật có đặc điểm riêng cần nhấn mạnh phân biệt', ['"Các" chỉ dùng cho số ít là 1 vật; còn "những" dùng cho số 0', 'Hai từ hoàn toàn không thể đứng trước danh từ chung trong tiếng Việt', '"Những" chỉ dùng cho con người; còn "các" chỉ dùng cho loài cây'], 'Ví dụ: "Các bạn học sinh lớp 6A" (toàn bộ lớp) khác với "Những bạn học sinh đạt điểm 10 của lớp 6A" (một bộ phận có đặc điểm nổi bật).'
    ],
    ['Trong cụm động từ "vừa mới cập bến cảng an toàn", các phụ từ "vừa mới" đứng ở phần trước bổ sung ý nghĩa gì?', 'Ý nghĩa quan hệ thời gian (hành động vừa diễn ra cách thời điểm nói rất gần)', ['Ý nghĩa phủ định hoàn toàn hành động cập bến', 'Ý nghĩa so sánh ngang bằng giữa hai bến cảng', 'Ý nghĩa cầu khiến yêu cầu tàu không được cập bến'], 'Các phụ từ "đã, vừa, mới, vừa mới, đang, sẽ, sắp" đứng trước động từ xác định mốc thời gian của hành động.'
    ],
    ['Trong cụm tính từ "hơi se lạnh lúc sương sớm", phụ từ "hơi" ở phần trước biểu thị mức độ như thế nào so với "rất lạnh" hay "cực kì lạnh"?', 'Biểu thị mức độ thấp, nhẹ nhàng vừa thoáng cảm nhận thấy', ['Biểu thị mức độ lạnh buốt dữ dội nhất của băng giá', 'Phủ định hoàn toàn cảm giác lạnh của buổi sáng', 'Biến tính từ "se lạnh" thành danh từ riêng'], 'Thang mức độ phụ trước của cụm tính từ rất tinh vi: "hơi / khá" (nhẹ – vừa) < "rất / quá / cực kì / vô cùng" (cao).'
    ],
    ['Trong câu "Em bé thông minh đã giải được câu đố hóc búa của viên sứ thần.", có những cụm danh từ nào?', '2 cụm danh từ mở rộng: "Em bé thông minh" (làm chủ ngữ) và "câu đố hóc búa của viên sứ thần" (làm phụ ngữ sau trong cụm động từ vị ngữ)', ['Không có cụm danh từ nào vì tất cả đều là động từ đơn', 'Chỉ có duy nhất 1 cụm tính từ là "viên sứ thần"', 'Có 4 cụm động từ đứng nối tiếp nhau làm chủ ngữ'], 'Một cụm danh từ không chỉ làm chủ ngữ ("Em bé thông minh") mà còn có thể nằm bên trong phần phụ sau của cụm động từ ("giải được [câu đố hóc búa của viên sứ thần]")!'
    ],
    ['Xác định phần trung tâm của cụm danh từ "toàn bộ sáu mươi tấm ván lát cầu bằng gỗ lim ấy":', 'tấm ván (trong đó "tấm" là danh từ chỉ đơn vị, "ván" là danh từ chỉ sự vật)', ['toàn bộ sáu mươi', 'lát cầu bằng gỗ lim', 'gỗ lim ấy'], 'Khi có danh từ chỉ đơn vị đi kèm danh từ chỉ vật ("tấm ván, con thuyền, bức tranh"), cả kết hợp "danh từ đơn vị + danh từ sự vật" giữ vai trò hạt nhân trung tâm của cụm danh từ.'
    ],
    ['Trong cụm động từ "cũng đồng tình ủng hộ sáng kiến xây cầu mới", phụ từ "cũng" ở phần trước bổ sung ý nghĩa gì?', 'Ý nghĩa sự đồng nhất, tiếp nối tương tự (người này có cùng thái độ/hành động giống với người khác)', ['Ý nghĩa ngăn cấm không cho thực hiện hành động', 'Ý nghĩa thời gian sẽ xảy ra vào mười năm sau', 'Ý nghĩa chỉ địa điểm xây dựng cây cầu mới'], 'Các phụ từ "cũng, vẫn, cứ, còn, đều" đứng trước động từ biểu thị sự tiếp diễn, đồng nhất hoặc đồng loạt.'
    ],
    ['Trong cụm tính từ "nhỏ bé trước biển cả mênh mông", phần phụ sau "trước biển cả mênh mông" bổ sung ý nghĩa gì cho tính từ trung tâm "nhỏ bé"?', 'Nêu phạm vi, bối cảnh đối chiếu làm rõ sự nhỏ bé', ['Chỉ số lượng chính xác của những con sóng biển', 'Đóng vai trò phụ ngữ cầu khiến đứng trước động từ', 'Phủ định hoàn toàn độ rộng của biển cả'], 'Phần phụ sau cụm tính từ có thể nêu phạm vi/đối tượng đối chiếu ("giỏi về Toán", "nhỏ bé trước biển cả mênh mông").'
    ],
    ['Khi rút gọn cụm danh từ "những ngọn sóng bạc đầu cao ngất ngoài khơi xa ấy" về chỉ còn 1 danh từ sự vật cốt lõi nhất để kiểm tra từ trung tâm, ta giữ lại từ nào?', 'sóng (hoặc ngọn sóng)', ['những', 'bạc đầu', 'ngoài khơi xa'], 'Thao tác lược bỏ các phụ ngữ trước ("những") và phụ ngữ sau ("bạc đầu cao ngất ngoài khơi xa ấy") giúp tìm ra ngay hạt nhân trung tâm "ngọn sóng / sóng".'
    ],
    ['Trong cụm động từ "đừng bao giờ nản lòng trước thử thách đầu tiên", có cả phụ ngữ cầu khiến và phụ ngữ thời gian/khẳng định toàn phần nào ở phía trước "nản lòng"?', '"đừng" (cầu khiến khuyên can) kết hợp "bao giờ" (nhấn mạnh ở mọi thời điểm)', ['"trước" và "thử thách"', '"thử thách" và "đầu tiên"', 'Không có bất kì phụ ngữ nào đứng trước "nản lòng"'], '"Đừng bao giờ" đứng ở phần phụ trước nhấn mạnh lời khuyên kiên định trong mọi hoàn cảnh đối với động từ trạng thái "nản lòng".'
    ],
    ['Trong cụm tính từ "xanh ngắt một màu từ chân đồi tới đỉnh mây", phần trung tâm là từ nào?', 'xanh ngắt', ['một màu', 'từ chân đồi', 'tới đỉnh mây'], 'Tính từ "xanh ngắt" là trung tâm; phần phụ sau "một màu từ chân đồi tới đỉnh mây" mở rộng ấn tượng không gian bao la đồng nhất của sắc xanh.'
    ],
    ['Việc mở rộng từ đơn thành cụm danh từ, cụm động từ, cụm tính từ trong câu văn có tác dụng chính là gì?', 'Giúp thông tin trong câu trở nên chi tiết, cụ thể, chính xác hơn và miêu tả hình ảnh, cảm xúc sinh động hơn', ['Làm câu văn bị sai cấu trúc ngữ pháp Chủ ngữ – Vị ngữ', 'Biến mọi câu kể thành câu đặc biệt không thể phân tích được', 'Chỉ dùng trong văn bản hành chính chứ không dùng trong văn học'], 'Mở rộng thành phần câu bằng cụm từ là công cụ ngữ pháp quan trọng bậc nhất giúp lời văn Lớp 6 giàu chi tiết và sắc thái biểu cảm.'
    ],

    // 4. Dấu chấm phẩy (;), dấu ngoặc kép & từ vựng/văn bản thông tin Lớp 6 (20 câu)
    [
      'Trong câu "Dưới ánh trăng thu, dòng sông lấp lánh như dải lụa bạc; hai bên bờ, lũy tre làng rì rào hát khúc ca thanh bình; xa xa, ánh đèn xóm chài nhấp nháy ấm áp.", dấu chấm phẩy (;) dùng để làm gì?',
      'Đánh dấu ranh giới giữa các vế của một câu ghép có cấu tạo phức tạp (khi bản thân mỗi vế đã dùng dấu phẩy để tách trạng ngữ riêng)',
      [
        'Kết thúc hoàn toàn ba câu đơn không liên quan gì đến nhau',
        'Báo hiệu lời nói trực tiếp của lũy tre làng trong đêm trăng',
        'Thay thế cho dấu chấm hỏi ở cuối các câu nghi vấn'
      ],
      'Khi các vế câu ghép dài và bên trong từng vế đã có dấu phẩy, dùng dấu chấm phẩy (;) phân tách tầng bậc các vế câu cực kì sáng rõ!'
    ],
    [
      'Trong câu "Để lắp hoàn chỉnh mô hình cầu treo, nhóm chúng tôi chia làm ba bộ phận: tổ một gia cố hai trụ tháp gỗ, kiểm tra đế neo; tổ hai đan hệ dây cáp chính và dây treo thẳng đứng; tổ ba ghép các thanh dầm mặt cầu phẳng khít.", dấu chấm phẩy có tác dụng gì?',
      'Đánh dấu ranh giới giữa các bộ phận trong một phép liệt kê phức tạp (khi bên trong từng ý liệt kê đã có dấu phẩy hoặc nhiều chi tiết dài)',
      [
        'Đánh dấu từ ngữ được dùng với hàm ý châm biếm mỉa mai',
        'Nối các âm tiết của một tên riêng nước ngoài phiên âm',
        'Tách chủ ngữ ra khỏi vị ngữ trong một câu đơn ngắn'
      ],
      'Hai công dụng cốt lõi của dấu chấm phẩy (;) ở Ngữ văn 6: (1) ngăn cách các vế câu ghép phức tạp; (2) ngăn cách các bộ phận trong phép liệt kê phức tạp.'
    ],
    [
      'Vì sao trong câu đơn giản "Trong hộp bút có thước kẻ, bút chì, cục tẩy." ta dùng dấu phẩy mà KHÔNG nên dùng dấu chấm phẩy?',
      'Vì đây chỉ là phép liệt kê các từ ngữ đơn giản, ngắn gọn cùng cấp độ, dùng dấu phẩy là hoàn toàn đủ và tự nhiên',
      [
        'Vì dấu chấm phẩy chỉ được phép dùng trong các bài thơ lục bát',
        'Vì danh từ chỉ đồ dùng học tập cấm đứng cạnh dấu chấm phẩy',
        'Vì câu này là câu hỏi cần dùng dấu chấm hỏi sau mỗi đồ vật'
      ],
      'Dấu phẩy dùng cho liệt kê đơn giản cùng bậc; chỉ khi các mục liệt kê dài, nhiều tầng ý hoặc có dấu phẩy bên trong mới nâng lên dấu chấm phẩy (;).'
    ],
    [
      'Trong câu "Dế Mèn tự cho mình là \'tay ghê gớm, có thể sắp đứng đầu thiên hạ rồi\'.", dấu ngoặc kép đánh dấu điều gì?',
      'Trích dẫn trực tiếp lời tự đánh giá chủ quan, kiêu ngạo của chính nhân vật Dế Mèn trong văn bản gốc',
      [
        'Đánh dấu tên một cuốn từ điển sinh học về các loài côn trùng',
        'Chú thích năm xuất bản đầu tiên của cuốn truyện đồng thoại',
        'Báo hiệu một danh sách liệt kê các loài chim sống bên bờ đầm'
      ],
      'Khi viết văn phân tích nhân vật Lớp 6, đặt nguyên văn cụm từ của tác phẩm trong dấu ngoặc kép là cách trích dẫn bằng chứng chuẩn mực.'
    ],
    [
      'Trong câu "Một số người vô ý thức đã biến khúc kênh trong xanh đầu xóm thành nơi tập kết đủ thứ \'quà tặng\' từ túi ni-lông và vỏ chai nhựa.", dấu ngoặc kép quanh chữ "quà tặng" có tác dụng gì?',
      'Đánh dấu từ ngữ được dùng với ý nghĩa đặc biệt mang sắc thái mỉa mai, phê phán hành vi xả rác làm ô nhiễm dòng kênh',
      [
        'Khen ngợi túi ni-lông và vỏ chai nhựa là những món quà thật sự quý giá',
        'Đánh dấu tên chính thức của một lễ hội văn hóa truyền thống ven sông',
        'Dẫn nguyên văn lời chúc mừng sinh nhật của một bạn học sinh trong xóm'
      ],
      'Ở Ngữ văn 6, dấu ngoặc kép đánh dấu từ dùng với nghĩa đặc biệt bao gồm cả nghĩa ẩn dụ ví von đẹp đẽ lẫn nghĩa ngược hàm ý mỉa mai, châm biếm!'
    ],
    [
      'Từ "chân" trong câu nào dưới đây là nghĩa chuyển theo phương thức HOÁN DỤ (khác với "chân bàn, chân núi, chân tường" chuyển nghĩa theo phương thức ẩn dụ hình thức/vị trí)?',
      'Anh ấy có chân trong đội tuyển bóng chuyền của trường Trung học cơ sở Hải Âu.',
      [
        'Dưới chân núi Tản Viên, mây trắng giăng mờ mỗi buổi sớm thu.',
        'Bác thợ mộc kê lại bốn chiếc chân tủ gỗ cho thật cân bằng.',
        'Những chiếc cọc tràm đóng sâu làm vững chân đê ngăn mặn.'
      ],
      'Phân biệt nâng cao Lớp 6: "chân núi, chân tủ, chân đê" dựa trên vị trí phần dưới cùng đỡ vật (tương đồng vị trí → ẩn dụ từ vựng); còn "có chân trong đội tuyển" lấy bộ phận cơ thể ("chân") chỉ tư cách một thành viên/con người trong đội (bộ phận – toàn thể → hoán dụ từ vựng)!'
    ],
    [
      'Trong văn bản thông tin thuật lại một sự kiện bằng SƠ ĐỒ DÒNG THỜI GIAN (Timeline), ưu thế lớn nhất của cách trình bày này là gì?',
      'Giúp người đọc nắm bắt nhanh chóng các mốc giờ/ngày tháng và sự kiện trọng tâm tương ứng theo một trục trực quan liên tục',
      [
        'Giúp người đọc thưởng thức vần lưng và nhịp chẵn của thơ lục bát',
        'Che giấu thời điểm diễn ra sự kiện để tạo yếu tố bất ngờ như truyện trinh thám',
        'Thay thế hoàn toàn nhu cầu kiểm chứng độ chính xác của thông tin'
      ],
      'Dòng thời gian (timeline) kết hợp kí hiệu đồ họa với từ khóa ngắn gọn làm nổi bật trình tự diễn biến sự kiện.'
    ],
    [
      'Khi viết bài văn "Kể lại một truyền thuyết hoặc cổ tích bằng lời văn của em" ở Lớp 6, người viết CẦN GIỮ NGUYÊN và ĐƯỢC SÁNG TẠO ở phạm vi nào?',
      'Giữ nguyên các nhân vật chính, chuỗi sự việc cốt lõi và chủ đề tư tưởng của truyện gốc; được phép diễn đạt bằng từ ngữ riêng, bổ sung vừa phải chi tiết miêu tả cảm xúc/khung cảnh hợp lí',
      [
        'Được phép sửa kết thúc cho Thủy Tinh đánh thắng Sơn Tinh và Thánh Gióng đầu hàng giặc Ân',
        'Bắt buộc phải học thuộc lòng chép lại đúng từng dấu phẩy của văn bản trong sách giáo khoa',
        'Đổi ngôi kể sang cho nhân vật dùng điện thoại thông minh và ô tô điện thời hiện đại'
      ],
      'Kể lại truyện dân gian bằng lời văn cá nhân đòi hỏi trung thành với cốt truyện & hồn cốt dân gian, đồng thời tránh chép vẹt nguyên văn.'
    ],
    [
      'Trong câu "Mặt trời của bắp thì nằm trên đồi / Mặt trời của mẹ, em nằm trên lưng." (Nguyễn Khoa Điềm), có mấy từ "mặt trời" được dùng theo nghĩa gốc và mấy từ là ẩn dụ tu từ?',
      'Từ "Mặt trời" thứ nhất ("của bắp") là nghĩa gốc chỉ thiên thể chiếu nắng nuôi cây bắp; từ "Mặt trời" thứ hai ("của mẹ") là ẩn dụ chỉ em bé là nguồn sống, niềm hi vọng ấm áp nhất đời mẹ',
      [
        'Cả hai từ "Mặt trời" đều dùng theo nghĩa gốc chỉ ngôi sao trung tâm Hệ Mặt Trời',
        'Cả hai từ "Mặt trời" đều là phép hoán dụ lấy vật chứa chỉ vật bị chứa',
        'Hai từ "Mặt trời" là hai từ đồng âm hoàn toàn không có nét nghĩa nào giống nhau'
      ],
      'Đặt sóng đôi "Mặt trời của bắp" (thiên nhiên – nghĩa gốc) với "Mặt trời của mẹ" (đứa con – ẩn dụ) làm ngời sáng tình mẫu tử thiêng liêng của người mẹ Tà-ôi.'
    ],
    [
      'Khi đọc câu văn trong bài "Cô Tô" (Nguyễn Tuân): "Mặt trời nhú lên dần dần, rồi lên cho kì hết. Tròn trĩnh phúc hậu như lòng đỏ một quả trứng thiên nhiên đầy đặn.", phép so sánh ở câu thứ hai độc đáo ở điểm nào?',
      'So sánh vầng mặt trời bình minh vĩ đại với hình ảnh gần gũi, trù phú "lòng đỏ quả trứng thiên nhiên đầy đặn" kèm từ nhân hóa "phúc hậu", gợi cảm giác ấm no, hiền hòa, viên mãn sau bão',
      [
        'Chỉ nhằm thông báo kích thước đường kính mặt trời nhỏ bằng quả trứng gà',
        'Gợi cảm giác oi bức ngột ngạt báo hiệu một cơn bão mới sắp kéo tới đảo',
        'Sử dụng phép hoán dụ lấy dấu hiệu trang phục để chỉ người dân đảo Cô Tô'
      ],
      'Liên tưởng thẩm mĩ độc đáo của Nguyễn Tuân biến cảnh bình minh hùng vĩ thành bức tranh thiên nhiên hiền hậu, sinh sôi tràn trề phúc lành.'
    ],
    [
      'Trong biên bản một cuộc họp hoặc thảo luận nhóm ở Lớp 6, ngôn ngữ sử dụng cần đảm bảo đặc điểm nào?',
      'Khách quan, ngắn gọn, chính xác, rõ ràng; không dùng lối nói bóng gió mơ hồ hay thêm thắt bình luận cảm tính cá nhân của người ghi',
      [
        'Giàu ẩn dụ chuyển đổi cảm giác và các vần thơ lục bát du dương',
        'Dùng nhiều từ ngữ phóng đại quá sự thật để biên bản thêm kịch tính',
        'Chỉ ghi ý kiến của những bạn thân với thư kí còn ý kiến khác bỏ qua'
      ],
      'Tính chuẩn mực, khách quan, tường minh là yêu cầu bắt buộc của văn bản hành chính – thông tin như biên bản.'
    ],
    [
      'Câu nào dưới đây đặt dấu chấm phẩy (;) CHƯA HỢP LÍ?',
      'Sáng nay; em đi bộ đến trường cùng bạn Minh trên con đường rợp bóng phượng.',
      [
        'Mùa xuân, đảo nhỏ rực hồng sắc đào phai; mùa hạ, vòm phượng vĩ lại thắp lửa đỏ thắm góc trường.',
        'Hồ sơ dự thi Sáng tạo kĩ thuật gồm: bản thuyết minh ý tưởng, dài không quá năm trang; bản vẽ thiết kế mặt cắt cầu; mô hình thu nhỏ tỉ lệ 1 : 50.',
        'Tre giữ làng, giữ nước, giữ mái nhà tranh; tre hi sinh thầm lặng để chở che cuộc sống bình yên của con người.'
      ],
      'Giữa trạng ngữ ngắn "Sáng nay" và chủ ngữ "em" trong một câu đơn chỉ dùng dấu phẩy (,), tuyệt đối không đặt dấu chấm phẩy (;).'
    ],
    [
      'Từ "đồng thoại" trong thuật ngữ văn học "truyện đồng thoại" được cấu tạo từ hai yếu tố Hán Việt nào?',
      '"Đồng" = trẻ em (nhi đồng) + "thoại" = câu chuyện / lời kể → truyện kể viết dành cho trẻ em với thế giới nhân hóa hồn nhiên',
      [
        '"Đồng" = cùng nhau + "thoại" = điện thoại → cuộc gọi chung của nhiều người',
        '"Đồng" = cánh đồng lúa + "thoại" = đối thoại → cuộc nói chuyện ngoài ruộng',
        '"Đồng" = kim loại đồng + "thoại" = khắc chữ → bài văn khắc trên chuông đồng'
      ],
      'Giải nghĩa từ nguyên Hán Việt ("đồng" = trẻ em, "thoại" = lời kể/truyện) giúp học sinh nắm chắc bản chất thể loại truyện đồng thoại.'
    ],
    [
      'Trong cụm từ "những cánh buồm kiêu hãnh vượt sóng dữ ấy", từ "kiêu hãnh" ngoài giữ vai trò phụ ngữ miêu tả trong cụm danh từ còn tạo hiệu quả tu từ gì?',
      'Nhân hóa cánh buồm mang tư thế tự tin, hiên ngang của con người làm chủ biển khơi',
      [
        'Phê phán cánh buồm tự phụ giống tính xấu của Dế Mèn lúc đầu truyện',
        'Tạo phép hoán dụ lấy vật bị chứa chỉ vật chứa đựng trên bờ cảng',
        'Chỉ đơn thuần xác định chất liệu vải may cánh buồm là sợi bông'
      ],
      'Trong ngữ cảnh vượt sóng dữ, "kiêu hãnh" mang sắc thái ngợi ca tư thế hiên ngang, bất khuất (khác hẳn "kiêu căng, ngạo mạn").'
    ],
    [
      'Trong các từ phức sau: "sơn hà, giang sơn, quốc gia, xã tắc", điểm chung về nghĩa và sắc thái của cả bốn từ là gì?',
      'Đều là các từ Hán Việt đồng nghĩa chỉ đất nước, Tổ quốc với sắc thái trang trọng, thiêng liêng',
      [
        'Đều là các từ láy thuần Việt gợi tả âm thanh sóng nước',
        'Đều là các từ mượn tiếng Pháp chỉ phương tiện giao thông',
        'Đều là các từ trái nghĩa dùng để phân biệt miền núi với đồng bằng'
      ],
      '"Sơn hà, giang sơn, quốc gia, xã tắc" tạo thành chùm từ Hán Việt trang trọng biểu trưng cho non sông đất nước độc lập.'
    ],
    [
      'Khi viết đoạn văn (khoảng 150–200 chữ) ghi lại cảm xúc về một bài thơ lục bát ở Lớp 6, người viết nên sử dụng ngôi nào và kết nối nội dung với nghệ thuật ra sao?',
      'Dùng ngôi thứ nhất ("em / tôi") để bộc lộ trực tiếp cảm xúc chân thành, đồng thời gắn cảm xúc ấy với các từ ngữ, hình ảnh, nhịp điệu lục bát, biện pháp tu từ tiêu biểu của bài thơ',
      [
        'Chỉ tóm tắt khô khan bài thơ bằng ngôi thứ ba mà không nêu bất kì cảm xúc hay nét nghệ thuật nào',
        'Chép lại nguyên văn bài thơ ba lần rồi đếm tổng số dấu thanh huyền có trong bài',
        'Biến bài thơ lục bát thành đề tài tranh luận phê bình lỗi chính tả của tác giả dân gian'
      ],
      'Đoạn văn biểu cảm về thơ lục bát phải hòa quyện rung động cá nhân (ngôi thứ nhất) với những tín hiệu nghệ thuật đắt giá (vần, nhịp, từ ngữ, ẩn dụ, nhân hóa) đã khơi dậy cảm xúc đó.'
    ],
    [
      'Trong câu "Cây tre Việt Nam mộc mạc, thanh cao, chí khí như người." (Thép Mới), cụm tính từ/danh từ vị ngữ sử dụng biện pháp tu từ nào để tổng kết vẻ đẹp cây tre?',
      'Nhân hóa ("mộc mạc, thanh cao, chí khí") kết hợp so sánh trực tiếp ("như người")',
      [
        'Chỉ dùng phép hoán dụ lấy vật chứa đựng chỉ vật bị chứa đựng',
        'Dùng lối nói mỉa mai đặt trong dấu ngoặc kép',
        'Chỉ liệt kê các bộ phận sinh học rễ, thân, lá của cây tre'
      ],
      'Ba phẩm chất đạo đức cao đẹp của con người ("mộc mạc, thanh cao, chí khí") gắn cho cây tre rồi khẳng định trực tiếp "như người" kết tinh hồn cốt bài kí.'
    ],
    [
      'Trong cụm động từ "đang lặng lẽ dệt nên tấm thảm xanh giữ đất nơi bãi bồi", động từ "dệt" được dùng với giá trị gì khi nói về rễ cây đước, cây mắm?',
      'Ẩn dụ cách thức (ví quá trình rễ cây đan xen bền bỉ tạo mảng rừng ngập mặn xanh mướt giống như bàn tay nghệ nhân dệt tấm thảm quý)',
      [
        'Nghĩa gốc chỉ việc đặt khung cửi gỗ ngoài bãi bùn để dệt vải lụa',
        'Từ đồng âm không có nét tương đồng nào với sự đan kết thành tấm',
        'Lỗi dùng từ sai ngữ cảnh cần phải xóa bỏ động từ "dệt"'
      ],
      'Động từ trung tâm "dệt" mang nghĩa ẩn dụ làm quá trình sinh trưởng giữ đất của rừng ngập mặn hiện lên đầy tính nghệ thuật và công phu.'
    ],
    [
      'Phân biệt nghĩa của hai từ Hán Việt gần âm dễ nhầm: "bàng hoàng" và "bàng bạc" trong văn miêu tả – tự sự Lớp 6:',
      '"Bàng hoàng" chỉ trạng thái tâm lí sững sờ, choáng váng sâu sắc (như Dế Mèn bàng hoàng trước cái chết của Dế Choắt); còn "bàng bạc" tả sắc sáng trắng nhạt trải rộng mờ ảo của sương, khói, ánh trăng',
      [
        '"Bàng hoàng" dùng để tả màu nước biển xanh; còn "bàng bạc" chỉ cuộc họp bàn công việc',
        'Hai từ hoàn toàn đồng nghĩa có thể thay thế cho nhau trong mọi câu văn',
        '"Bàng hoàng" là danh từ chỉ đồ trang sức; "bàng bạc" là động từ chỉ việc trao đổi'
      ],
      'Nắm chắc nghĩa và phạm vi miêu tả của các từ láy/ghép gần âm giúp học sinh dùng từ chuẩn xác trong cả đọc hiểu lẫn viết văn.'
    ],
    [
      'Trong câu "Nhờ cây cầu mới nối liền hai bờ vịnh, đảo nhỏ không còn là \'ốc đảo cô đơn\' mỗi mùa biển động nữa.", cụm từ "ốc đảo cô đơn" đặt trong ngoặc kép mang hiệu quả diễn đạt gì?',
      'Kết hợp ẩn dụ/nhân hóa ("cô đơn") đánh dấu cách gọi giàu hình ảnh về tình trạng bị chia cắt giao thông trước kia, làm nổi bật ý nghĩa kết nối to lớn của cây cầu mới',
      [
        'Cho biết hòn đảo này nằm ở giữa sa mạc cát nóng châu Phi',
        'Dẫn nguyên văn lời nói trực tiếp của một chú ốc biển sống quanh đảo',
        'Báo hiệu tên riêng hành chính bắt buộc ghi trên tấm biển đầu cầu'
      ],
      'Dấu ngoặc kép làm nổi bật hình ảnh biểu trưng đầy cảm xúc, nhấn mạnh sự đổi thay tươi sáng khi công trình cầu nối thông đôi bờ.'
    ]
  ]

  for (const [q, ans, wr, exp] of mediumBank) {
    if (col.count('medium') >= TARGET_NEW) break
    col.add('medium', q, ans, wr, exp)
  }

  // ============================================================================
  // HARD — Vận dụng Ngữ văn 6: Phân loại 4 kiểu Ẩn dụ & 4 kiểu Hoán dụ; mở rộng câu bằng
  // cụm từ; phân tích sâu chi tiết nghệ thuật trong văn bản Ngữ văn 6; tạo lập văn bản & sửa lỗi
  // ============================================================================
  const hardBank: readonly QA[] = [
    // 1. Phân loại 4 kiểu Ẩn dụ & 4 kiểu Hoán dụ (28 câu)
    [
      'Theo chương trình Ngữ văn THCS (Lớp 6), bốn kiểu ẨN DỤ thường gặp được phân loại dựa trên nét tương đồng nào?',
      'Ẩn dụ hình thức – Ẩn dụ cách thức – Ẩn dụ phẩm chất – Ẩn dụ chuyển đổi cảm giác',
      [
        'Ẩn dụ bộ phận – Ẩn dụ vật chứa – Ẩn dụ dấu hiệu – Ẩn dụ cụ thể',
        'Ẩn dụ thời gian – Ẩn dụ nơi chốn – Ẩn dụ nguyên nhân – Ẩn dụ mục đích',
        'Ẩn dụ âm đầu – Ẩn dụ phần vần – Ẩn dụ thanh điệu – Ẩn dụ toàn bộ'
      ],
      'Bốn kiểu ẩn dụ chuẩn là: hình thức (giống hình dáng/màu sắc), cách thức (giống cách thực hiện), phẩm chất (giống tính chất/giá trị), chuyển đổi cảm giác (từ giác quan này sang giác quan khác).'
    ],
    [
      'Ngược lại, bốn kiểu HOÁN DỤ thường gặp được phân loại dựa trên những mối quan hệ gần gũi (tương cận) nào?',
      'Lấy bộ phận chỉ toàn thể – Lấy vật chứa đựng chỉ vật bị chứa đựng – Lấy dấu hiệu của sự vật chỉ sự vật – Lấy cái cụ thể chỉ cái trừu tượng',
      [
        'Hoán dụ hình thức – Hoán dụ cách thức – Hoán dụ phẩm chất – Hoán dụ chuyển đổi cảm giác',
        'Hoán dụ ngang bằng – Hoán dụ không ngang bằng – Hoán dụ âm thanh – Hoán dụ hoạt động',
        'Hoán dụ danh từ – Hoán dụ động từ – Hoán dụ tính từ – Hoán dụ đại từ'
      ],
      'Không nhầm lẫn hai bảng phân loại: 4 kiểu tương đồng thuộc Ẩn dụ; 4 kiểu tương cận (bộ phận – toàn thể, vật chứa – vật bị chứa, dấu hiệu – sự vật, cụ thể – trừu tượng) thuộc Hoán dụ!'
    ],
    [
      'Trong hai dòng thơ "Ơi con chim chiền chiện / Hót chi mà vang trời / Từng giọt long lanh rơi / Tôi đưa tay tôi hứng." (\'Mùa xuân nho nhỏ\' – Thanh Hải), hình ảnh "Từng giọt long lanh rơi" (chỉ tiếng chim hót) thuộc kiểu ẩn dụ nào?',
      'Ẩn dụ chuyển đổi cảm giác (tiếng chim hót vốn cảm nhận bằng thính giác được chuyển thành "giọt long lanh" nhìn thấy bằng thị giác và đưa tay hứng bằng xúc giác)',
      [
        'Hoán dụ lấy bộ phận cơ thể chỉ toàn thể loài chim chiền chiện',
        'Ẩn dụ phẩm chất ca ngợi đức tính khiêm tốn của người lao động',
        'Hoán dụ lấy vật chứa đựng là bầu trời để chỉ đám mây mùa xuân'
      ],
      'Tiếng chim ngân vang trong trẻo ngưng đọng thành "giọt long lanh" hữu hình có thể đưa tay hứng lấy là đỉnh cao của ẩn dụ chuyển đổi cảm giác (thính giác → thị giác → xúc giác).'
    ],
    [
      'Trong câu tục ngữ "Ăn quả nhớ kẻ trồng cây", động từ/cụm động từ "ăn quả" (hưởng thụ thành quả) và "trồng cây" (lao động sáng tạo gây dựng) thuộc kiểu ẩn dụ nào?',
      'Ẩn dụ cách thức (dựa trên sự tương đồng về cách thức thực hiện hành động: tạo dựng công sức và tiếp nhận hưởng thành quả)',
      [
        'Ẩn dụ chuyển đổi cảm giác giữa vị ngọt của quả và âm thanh gió',
        'Hoán dụ lấy dấu hiệu trang phục để chỉ người nông dân trồng vườn',
        'Ẩn dụ hình thức chỉ dựa trên màu sắc tròn trịa của quả cây'
      ],
      'Tương đồng giữa cách thức hành động cụ thể ("ăn quả", "trồng cây") với cách thức hành động xã hội khái quát ("hưởng thụ", "gây dựng") là ẩn dụ cách thức.'
    ],
    [
      'Trong khổ thơ bài "Lượm" (Tố Hữu): "Cháu nằm trên lúa / Tay nắm chặt bông / Lúa thơm mùi sữa / Hồn bay giữa đồng..." và hình ảnh gọi Lượm ở đoạn khác hay gọi các anh hùng là "những ngôi sao sáng của dân tộc", cách gọi người anh hùng là "ngôi sao sáng" thuộc kiểu ẩn dụ nào?',
      'Ẩn dụ phẩm chất (dựa trên sự tương đồng về vẻ đẹp cao quý, tỏa sáng bất diệt của nhân cách anh hùng với ánh sáng vĩnh hằng của ngôi sao)',
      [
        'Ẩn dụ chuyển đổi cảm giác từ khứu giác sang vị giác',
        'Hoán dụ lấy vật chứa đựng chỉ vật bị chứa đựng',
        'Hoán dụ lấy bộ phận bàn tay chỉ toàn thể chú bé liên lạc'
      ],
      'Lấy phẩm chất tỏa sáng, cao đẹp của sự vật tự nhiên ("ngôi sao", "mặt trời", "Người Cha") để ngầm ví phẩm chất cao quý của con người là ẩn dụ phẩm chất.'
    ],
    [
      'Trong câu thơ "Đầu tường lửa lựu lập lòe đơm bông" (Nguyễn Du) hoặc "Trăm hoa đua nở thắp hồng sườn đồi", hình ảnh "lửa lựu" thuộc kiểu ẩn dụ nào?',
      'Ẩn dụ hình thức (dựa trên nét tương đồng về màu sắc đỏ rực giữa bông hoa lựu với ngọn lửa)',
      [
        'Ẩn dụ chuyển đổi cảm giác từ thính giác sang xúc giác',
        'Hoán dụ lấy cái cụ thể chỉ cái trừu tượng trong toán học',
        'Ẩn dụ phẩm chất chỉ lòng trung thực của người trồng cây'
      ],
      'Sự giống nhau về hình dáng, màu sắc bên ngoài (màu đỏ hoa lựu ↔ màu đỏ đốm lửa) tạo nên ẩn dụ hình thức.'
    ],
    [
      'Trong câu thơ "Một tiếng chim kêu sáng cả rừng." (Khương Hữu Dụng), động từ/tính từ "sáng" gắn với "tiếng chim kêu" là kiểu ẩn dụ gì?',
      'Ẩn dụ chuyển đổi cảm giác (âm thanh tiếng chim hót trong trẻo buổi bình minh cảm nhận bằng thính giác được diễn tả bằng ấn tượng bừng sáng của thị giác)',
      [
        'Hoán dụ lấy vật chứa đựng là khu rừng để chỉ đàn chim',
        'Ẩn dụ hình thức vì con chim có bộ lông phát ra tia điện sáng',
        'Chỉ là câu tả thực mặt trời mọc không có biện pháp tu từ nào'
      ],
      'Tiếng chim (thính giác) làm "sáng cả rừng" (thị giác) diễn tả khoảnh khắc âm thanh đánh thức không gian bừng tỉnh tinh khôi.'
    ],
    [
      'Trong câu thơ "Vì sao? Trái Đất nặng ân tình / Nhắc mãi tên Người: Hồ Chí Minh." (Tố Hữu), từ "Trái Đất" thuộc kiểu hoán dụ nào?',
      'Hoán dụ lấy vật chứa đựng ("Trái Đất") để chỉ vật bị chứa đựng (nhân loại, con người sống trên Trái Đất)',
      [
        'Hoán dụ lấy bộ phận cơ thể chỉ toàn thể một con người',
        'Ẩn dụ chuyển đổi cảm giác từ xúc giác sang thị giác',
        'Ẩn dụ hình thức dựa trên hình khối cầu của hành tinh'
      ],
      '"Trái Đất" là ngôi nhà chung chứa đựng nhân loại → dùng "Trái Đất nặng ân tình / Nhắc mãi tên Người" là hoán dụ lấy vật chứa đựng chỉ loài người tiến bộ khắp năm châu.'
    ],
    [
      'Trong hai dòng thơ bài "Lượm" (Tố Hữu): "Ngày Huế đổ máu / Chú Hà Nội về", hình ảnh "Huế đổ máu" kết hợp những kiểu hoán dụ nào?',
      '"Huế" là hoán dụ lấy vật chứa đựng (thành phố) chỉ nhân dân Huế; "đổ máu" là hoán dụ lấy dấu hiệu của sự vật (máu đổ) để chỉ cuộc chiến đấu, sự hi sinh mất mát khi giặc Pháp tái chiếm',
      [
        'Cả hai đều là ẩn dụ chuyển đổi cảm giác giữa màu đỏ và tiếng súng',
        'Chỉ là cách nói quá không có bất kì phép hoán dụ nào',
        '"Huế" là ẩn dụ hình thức cho dòng sông Hương vào buổi chiều tà'
      ],
      'Chỉ trong bốn chữ "Ngày Huế đổ máu" đã nén chặt hai tầng hoán dụ ("Huế" → đồng bào chiến sĩ Huế; "đổ máu" → chiến tranh khốc liệt và sự hi sinh), cực kì hàm súc!'
    ],
    [
      'Trong câu thơ "Sen tàn cúc lại nở hoa / Sầu dài ngày ngắn đông đà sang xuân." (Nguyễn Du), việc dùng "sen" (để chỉ mùa hạ) và "cúc" (để chỉ mùa thu) thuộc kiểu hoán dụ nào?',
      'Hoán dụ lấy dấu hiệu đặc trưng của sự vật (loài hoa nở tiêu biểu từng mùa) để chỉ chính mùa thời gian đó',
      [
        'Ẩn dụ chuyển đổi cảm giác giữa hương sen và hương cúc',
        'Hoán dụ lấy bộ phận cơ thể người để chỉ người trồng hoa',
        'So sánh không ngang bằng giữa vẻ đẹp hoa sen và hoa cúc'
      ],
      'Hoa sen là dấu hiệu tiêu biểu gắn liền với mùa hạ, hoa cúc gắn với mùa thu → "Sen tàn cúc lại nở hoa" là hoán dụ dấu hiệu diễn tả bước chuyển thời gian từ hạ sang thu đầy thi vị!'
    ],
    [
      'Trong câu ca dao "Bàn tay vàng của những người thợ gốm Bát Tràng đã thổi hồn vào đất sét.", cụm từ "Bàn tay vàng" phối hợp hai biện pháp tu từ nào?',
      '"Bàn tay" là hoán dụ (bộ phận chỉ người thợ / tài nghệ lao động); còn định ngữ "vàng" là ẩn dụ phẩm chất (chỉ sự khéo léo tài hoa, quý giá tuyệt vời)',
      [
        'Người thợ gốm đeo đôi găng tay đúc bằng kim loại vàng thật khi nhào đất',
        'Chỉ có duy nhất phép điệp ngữ lặp lại danh từ riêng Bát Tràng',
        'Chỉ là phép so sánh trực tiếp có mặt từ so sánh "giống hệt"'
      ],
      'Phân tích tinh tế: "bàn tay" (hoán dụ bộ phận) + "vàng" (ẩn dụ giá trị quý báu, tài hoa) kết tinh thành biểu trưng ca ngợi nghệ nhân lành nghề.'
    ],
    [
      'Trong câu thơ "Đổ mồ hôi, sôi nước mắt" hay câu thơ Tố Hữu "Mồ hôi mà đổ xuống đồng / Lúa mọc trùng trùng sáng cả đồi nương.", hình ảnh "mồ hôi" gắn với công sức lao động theo phép tu từ gì?',
      'Hoán dụ lấy dấu hiệu đi liền của sự vật/hoạt động ("mồ hôi") để chỉ sự lao động cần cù, vất vả của người nông dân',
      [
        'Ẩn dụ hình thức vì giọt mồ hôi có hình giống hạt thóc vàng',
        'Nói giảm nói tránh nhằm che giấu nỗi vất vả trên cánh đồng',
        'Ẩn dụ chuyển đổi cảm giác từ vị mặn sang âm thanh'
      ],
      'Giọt mồ hôi là kết quả sinh lí tất yếu gắn chặt với hoạt động lao động nặng nhọc ngoài đồng → phép hoán dụ dấu hiệu.'
    ],
    [
      'Trong câu "Mười năm trồng cây, trăm năm trồng người." (Hồ Chí Minh), bên cạnh ẩn dụ sâu sắc "trồng người" (bồi dưỡng, giáo dục con người), cặp số từ "mười năm" và "trăm năm" thuộc kiểu hoán dụ nào?',
      'Hoán dụ lấy cái cụ thể ("mười năm, trăm năm") để chỉ cái khái quát/trừu tượng (khoảng thời gian trước mắt trung hạn và tầm nhìn chiến lược lâu dài hàng thế hệ)',
      [
        'Quy định chính xác mọi loài cây gỗ đều thu hoạch đúng ngày kỉ niệm 10 năm và giáo dục kéo dài đúng 100 năm chẵn',
        'Hoán dụ lấy vật chứa đựng chỉ vật bị chứa đựng trong nhà trường',
        'Ẩn dụ chuyển đổi cảm giác giữa thời gian và không gian'
      ],
      'Con số ước lệ cụ thể "mười năm – trăm năm" biểu trưng cho lợi ích ngắn/trung hạn và lợi ích chiến lược lâu dài bền vững (cụ thể chỉ trừu tượng), đi đôi với ẩn dụ cách thức "trồng người".'
    ],
    [
      'Xác định kiểu ẩn dụ trong câu văn: "Ngoài thềm, tiếng sáo trúc buông từng giọt êm mượt trong đêm trăng thanh."',
      'Ẩn dụ chuyển đổi cảm giác (âm thanh tiếng sáo – thính giác được cảm nhận như "từng giọt" – thị giác, và "êm mượt" – xúc giác)',
      [
        'Ẩn dụ phẩm chất ca ngợi đức tính dũng cảm của cây trúc',
        'Hoán dụ lấy bộ phận ống trúc chỉ người nghệ sĩ thổi sáo',
        'Hoán dụ lấy vật chứa đựng là cái thềm chỉ ngôi nhà ngói'
      ],
      'Sự giao thoa thính giác → thị giác ("từng giọt") → xúc giác ("êm mượt") làm tiếng sáo đêm trăng trở nên hữu hình, mềm mại đến kì diệu.'
    ],
    [
      'Xác định kiểu hoán dụ trong câu văn: "Sau hồi còi báo hiệu thông cầu, những chiếc mũ bảo hộ màu cam trên công trường đồng loạt reo vang vỗ tay chúc mừng."',
      'Hoán dụ lấy dấu hiệu trang phục đặc trưng ("những chiếc mũ bảo hộ màu cam") để chỉ các kĩ sư và công nhân xây dựng cầu',
      [
        'Ẩn dụ hình thức vì người công nhân có hình tròn giống chiếc mũ nhựa',
        'Hoán dụ lấy cái cụ thể chỉ cái trừu tượng về số lượng',
        'Ẩn dụ chuyển đổi cảm giác từ màu cam sang tiếng vỗ tay'
      ],
      'Chiếc mũ bảo hộ màu cam là trang phục gắn liền với người kĩ sư, công nhân trên công trường → hoán dụ lấy dấu hiệu của sự vật để gọi sự vật.'
    ],
    [
      'Trong câu thơ "Thác bao nhiêu thác cũng qua / Thênh thênh là chiếc thuyền ta trên đời." (Tố Hữu), hình ảnh "thác" và "chiếc thuyền ta trên đời" thuộc kiểu ẩn dụ nào?',
      '"Thác" ẩn dụ cho bao gian nan hiểm trở của cuộc đời/cách mạng; "chiếc thuyền ta" ẩn dụ cho con người/sự nghiệp vượt qua thử thách một cách ung dung, tự chủ',
      [
        'Hoán dụ lấy bộ phận mái chèo để chỉ toàn bộ dòng sông lớn',
        'Chỉ là câu văn thông tin hướng dẫn kĩ thuật chèo thuyền vượt thác đá',
        'Ẩn dụ chuyển đổi cảm giác từ vị đắng sang vị ngọt'
      ],
      'Tương đồng giữa hành trình con thuyền vượt ghềnh thác trên sông với hành trình con người vượt gian nguy trên đường đời tạo nên hình tượng ẩn dụ triết lí hào sảng.'
    ],
    [
      'Trong câu "Gửi miền Bắc lòng miền Nam chung thủy / Đang xông lên chống Mĩ tuyến đầu." (Lê Anh Xuân), hai địa danh "miền Bắc" và "miền Nam" được dùng theo kiểu hoán dụ nào?',
      'Hoán dụ lấy vật chứa đựng (vùng lãnh thổ địa lí) để chỉ đồng bào, chiến sĩ sống và chiến đấu ở miền Bắc, miền Nam',
      [
        'Ẩn dụ hình thức so sánh bản đồ hai miền với hai loài hoa',
        'Hoán dụ lấy bộ phận cơ thể con người chỉ toàn thể con người',
        'Ẩn dụ chuyển đổi cảm giác giữa phương hướng và nhiệt độ'
      ],
      'Dùng tên vùng đất ("miền Bắc, miền Nam") để chỉ con người nơi ấy có tấm lòng "chung thủy, đang xông lên" là hoán dụ vật chứa – vật bị chứa.'
    ],
    [
      'Trong câu văn miêu tả "Giọng nói chua chát khiến người nghe chạnh lòng", tính từ "chua chát" (vốn chỉ vị giác) dùng cho "giọng nói" (thính giác/tâm trạng) là kiểu ẩn dụ gì?',
      'Ẩn dụ chuyển đổi cảm giác (từ vị chua, vị chát nơi đầu lưỡi chuyển sang diễn tả âm điệu lời nói đượm nỗi xót xa, cay đắng)',
      [
        'Hoán dụ lấy bộ phận đôi môi chỉ người đang cất tiếng nói',
        'Ẩn dụ hình thức dựa trên màu xanh của quả chanh chua',
        'So sánh trực tiếp có mặt từ so sánh "chẳng kém gì"'
      ],
      '"Giọng nói chua chát, lời nói ngọt ngào, giọng ấm áp, màu sắc chói gắt/mát mắt" đều là hệ thống ẩn dụ chuyển đổi cảm giác rất giàu sức biểu cảm trong tiếng Việt.'
    ],
    [
      'Trong câu "Hàng vạn trái tim trên sân vận động Mỹ Đình cùng hòa chung nhịp đập khi Quốc ca vang lên.", cụm "Hàng vạn trái tim" thuộc kiểu hoán dụ nào?',
      'Hoán dụ lấy một bộ phận cơ thể tiêu biểu cho tình cảm thiêng liêng ("trái tim") để chỉ hàng vạn người dân/cổ động viên có mặt trên sân',
      [
        'Hoán dụ lấy vật chứa đựng là sân vận động để chỉ mặt cỏ xanh',
        'Ẩn dụ chuyển đổi cảm giác từ âm thanh Quốc ca sang màu đỏ',
        'Chỉ là phép đếm y học trong phòng khám sức khỏe định kì'
      ],
      'Chọn bộ phận "trái tim" thay vì bộ phận khác vừa thực hiện phép hoán dụ chỉ hàng vạn con người, vừa nhấn mạnh cảm xúc yêu nước, tự hào đang dâng trào.'
    ],
    [
      'Trong câu thơ "Bác đã đi rồi sao, Bác ơi! / Mùa thu đang đẹp, nắng xanh trời." (Tố Hữu), cụm từ "nắng xanh trời" chứa nét ẩn dụ chuyển đổi/kết hợp độc đáo nào?',
      'Dùng màu "xanh" của bầu trời ghép trực tiếp làm tính chất của "nắng" ("nắng xanh trời" = nắng chiếu làm bừng lên cả bầu trời thu xanh trong cao rộng), tạo sự cô đọng thị giác cao độ',
      [
        'Cho biết tia nắng mặt trời hôm đó đổi sang màu xanh lá cây thay vì màu vàng',
        'Hoán dụ lấy trang phục áo xanh để chỉ các chiến sĩ cảnh vệ',
        'Phủ nhận hoàn toàn sự có mặt của ánh nắng vào tiết mùa thu'
      ],
      'Kết cấu cô đọng "nắng xanh trời" dồn nén cả nguyên nhân ("nắng" rọi) và kết quả không gian ("xanh trời") tạo đối lập nghẹn ngào giữa cảnh thu tươi đẹp với nỗi đau Bác ra đi.'
    ],
    [
      'Trong thành ngữ "Áo rách khéo vá hơn lành vụng may" hay "Nhường cơm sẻ áo", hai từ "cơm" và "áo" trong "Nhường cơm sẻ áo" thuộc kiểu hoán dụ nào?',
      'Hoán dụ lấy cái cụ thể tiêu biểu ("cơm, áo") để chỉ chung các nhu cầu vật chất thiết yếu nuôi sống con người (lương thực, trang phục, của cải sinh hoạt)',
      [
        'Quy định khi làm từ thiện chỉ được phép tặng đúng cơm trắng và áo sơ mi, không được tặng gạo hay chăn ấm',
        'Ẩn dụ chuyển đổi cảm giác từ mùi cơm chín sang độ mềm của vải',
        'Hoán dụ lấy bộ phận cơ thể người chỉ người thợ dệt vải'
      ],
      'Cụ thể hóa khái niệm trừu tượng "điều kiện sinh hoạt thiết yếu" bằng hai vật gần gũi nhất là "cơm, áo" thuộc kiểu hoán dụ lấy cái cụ thể chỉ cái trừu tượng/khái quát.'
    ],
    [
      'Trong câu "Những búp măng non của đất nước đang hăng hái thi đua rèn đức luyện tài.", cụm từ "những búp măng non" gọi lứa tuổi thiếu nhi theo kiểu ẩn dụ nào?',
      'Ẩn dụ hình thức kết hợp phẩm chất (dựa trên sự tương đồng giữa măng non mới nhú đầy sức sống sẽ lớn thành tre vững chãi với lứa tuổi thiếu nhi non trẻ là tương lai của đất nước)',
      [
        'Hoán dụ lấy vật chứa đựng là rừng tre để chỉ ngôi trường tiểu học',
        'Ẩn dụ chuyển đổi cảm giác từ vị đắng của măng sang tiếng trống Đội',
        'Chỉ là văn bản sinh học hướng dẫn cách chăm sóc rừng tre lấy măng'
      ],
      'Liên hệ với "Tre già măng mọc", hình ảnh "búp măng non" là ẩn dụ quen thuộc, trìu mến dành cho thế hệ thiếu niên, nhi đồng.'
    ],
    [
      'Trong câu "Sau ba hồi trống giục, cả bến sông rợp bóng cờ hoa bỗng im phăng phắc chờ giây phút cắt băng thông cầu.", cụm từ "cả bến sông" thuộc kiểu hoán dụ nào?',
      'Hoán dụ lấy vật chứa đựng/không gian ("cả bến sông") để chỉ toàn thể đông đảo người dân đang tập trung trên bến sông ấy',
      [
        'Nhân hóa vì dòng nước dưới bến sông tự nín thở không chảy nữa',
        'Ẩn dụ chuyển đổi cảm giác từ màu cờ đỏ sang sự yên lặng',
        'Hoán dụ lấy bộ phận bàn chân để chỉ người thợ xây cầu'
      ],
      '"Im phăng phắc chờ giây phút cắt băng..." là trạng thái của đám đông con người đứng trên bến → lấy không gian chứa đựng ("cả bến sông") chỉ con người nơi đó.'
    ],
    [
      'Xác định kiểu ẩn dụ trong câu: "Cô ấy trang điểm và chọn gam màu áo rất nhã, toát lên vẻ đẹp thanh lịch, dịu mát cả ánh nhìn." (từ "dịu mát" dùng cho màu sắc trang phục):',
      'Ẩn dụ chuyển đổi cảm giác (dùng cảm giác nhiệt độ xúc giác "dịu mát" để miêu tả ấn tượng hài hòa, dễ chịu của màu sắc thu nhận qua thị giác)',
      [
        'Hoán dụ lấy dấu hiệu chiếc áo để gọi nghề nghiệp của cô gái',
        'Ẩn dụ cách thức chỉ quy trình cắt may một bộ áo dài truyền thống',
        'Nói quá phóng đại nhiệt độ của tấm vải xuống mức đóng băng'
      ],
      'Trong mĩ thuật và ngôn ngữ ("gam màu nóng, gam màu lạnh, sắc màu dịu mát"), ta chuyển cảm giác nhiệt độ xúc giác sang cảm thụ màu sắc thị giác → ẩn dụ chuyển đổi cảm giác.'
    ],
    [
      'Trong câu "Đội cờ vua của lớp 6A góp mặt hai cây cờ xuất sắc nhất khối.", từ "cây cờ" (tương tự "tay vợt, cây bút trẻ") gọi kì thủ cờ vua bằng cơ chế nào?',
      'Kết hợp ẩn dụ/hoán dụ định danh người tài năng gắn với vật dụng biểu trưng của bộ môn ("cờ", "bút", "vợt")',
      [
        'Chỉ hai cột cờ bằng inox dựng ở trước sân vận động của trường',
        'Là từ mượn tiếng Pháp phiên âm chưa hoàn chỉnh sang tiếng Việt',
        'Là ẩn dụ chuyển đổi cảm giác từ thính giác sang khứu giác'
      ],
      'Các cấu trúc "cây bút trẻ, tay vợt cừ khôi, cây cờ xuất sắc" mượn công cụ/dấu hiệu nghề nghiệp gắn liền để gọi chủ thể tài năng.'
    ],
    [
      'Trong hai câu thơ Kiều (Nguyễn Du) được giới thiệu mở rộng về ẩn dụ – hoán dụ: "Rầu rầu ngọn cỏ gió điu hiu" và "Người buồn cảnh có vui đâu bao giờ", khi dùng "ngọn cỏ, cành cây" cụ thể để gợi cả bức tranh thiên nhiên rộng lớn hoặc dùng "giọt thu" chỉ giọt lệ mùa thu, còn trong câu ca dao "Gần mực thì đen, gần đèn thì rạng", "mực" và "đèn" thuộc kiểu ẩn dụ nào?',
      'Ẩn dụ phẩm chất (mượn thuộc tính đen tối của "mực" để chỉ môi trường/người xấu, và thuộc tính tỏa sáng của "đèn" để chỉ môi trường/người tốt đẹp, trí tuệ)',
      [
        'Hoán dụ lấy bộ phận hộp bút để chỉ người học trò đi thi thời xưa',
        'Chỉ là hướng dẫn giữ vệ sinh bàn tay khi mài mực tàu dưới ánh đèn dầu',
        'Ẩn dụ chuyển đổi cảm giác từ âm thanh tiếng đọc bài sang màu đen'
      ],
      'Dựa trên tương đồng về tính chất – giá trị tác động ("mực làm đen" ↔ cái xấu làm vẩn đục; "đèn tỏa sáng" ↔ cái tốt làm rạng rỡ tâm hồn), đây là ẩn dụ phẩm chất kinh điển.'
    ],
    [
      'So sánh hiệu quả diễn đạt giữa câu thông thường "Các y bác sĩ thức trắng đêm cứu chữa bệnh nhân." với câu dùng hoán dụ "Những chiếc áo blouse trắng thức trắng đêm giành giật sự sống cho bệnh nhân.":',
      'Câu dùng hoán dụ ("Những chiếc áo blouse trắng") vừa gợi ngay hình ảnh thị giác tinh khôi, tận tụy đặc trưng của ngành y giữa đêm bệnh viện, vừa tạo sắc thái trân trọng, xúc động sâu sắc hơn',
      [
        'Câu dùng hoán dụ làm người đọc hiểu lầm là chiếc áo vải tự đi lại mà không có bác sĩ nào',
        'Câu dùng hoán dụ ngắn hơn câu thông thường đúng mười chữ cái nên tiết kiệm mực in',
        'Hai câu hoàn toàn không có sự khác biệt nào về hình ảnh hay cảm xúc thẩm mĩ'
      ],
      'Hoán dụ chọn đúng nét dấu hiệu thị giác giàu biểu trưng nhất ("chiếc áo blouse trắng") làm hình tượng người thầy thuốc hiện lên trực tiếp trước mắt người đọc đầy cảm xúc.'
    ],
    [
      'Trong câu thơ "Còn trời, còn nước, còn non / Còn cô bán rượu anh còn say sưa." (Ca dao) và câu "Non cao những ngóng cùng trông / Suối khô dòng lệ chờ mong tháng ngày." (Tản Đà), hình ảnh "Suối khô dòng lệ" kết hợp những biện pháp tu từ nào?',
      'Nhân hóa ("Non cao ngóng trông, Suối chờ mong") kết hợp ẩn dụ/phóng đại ("dòng lệ" ẩn dụ cho dòng nước suối cạn như khóc cạn nước mắt vì nhớ thương)',
      [
        'Chỉ dùng phép liệt kê các danh từ riêng chỉ địa danh miền núi',
        'Chỉ dùng từ mượn tiếng Anh để giải thích chu trình bốc hơi nước suối',
        'Dùng dấu chấm phẩy để ngăn cách bốn vế của một câu ghép tương phản'
      ],
      'Núi non biết "ngóng trông", con suối cạn được nhìn thành "suối khô dòng lệ chờ mong" hòa quyện nhân hóa với ẩn dụ tạo nỗi nhớ thiên nhiên – con người sâu thẳm.'
    ],

    // 2. Mở rộng thành phần chính của câu bằng cụm từ & phân tích hiệu quả (24 câu)
    [
      'So sánh hai câu:\n(1) "Chim hót."\n(2) "Những chú chim sơn ca nhỏ nhắn đang cất tiếng hót trong trẻo trên vòm thông xanh."\nỞ câu (2), Chủ ngữ và Vị ngữ đã được mở rộng bằng cách nào?',
      'Mở rộng Chủ ngữ từ danh từ đơn "Chim" thành cụm danh từ "Những chú chim sơn ca nhỏ nhắn"; mở rộng Vị ngữ từ động từ đơn "hót" thành cụm động từ "đang cất tiếng hót trong trẻo trên vòm thông xanh"',
      [
        'Biến câu đơn thành một câu ghép có bốn cụm Chủ – Vị tách biệt hoàn toàn',
        'Xóa bỏ hoàn toàn Chủ ngữ và Vị ngữ cũ để thay bằng bốn trạng ngữ chỉ nguyên nhân',
        'Đổi câu kể thông thường thành câu cầu khiến ra mệnh lệnh cho chim ngừng hót'
      ],
      'Câu (2) giữ nguyên nòng cốt câu đơn (1 cụm C–V) nhưng mở rộng cả CN và VN thành cụm danh từ, cụm động từ giàu chi tiết hình dáng, âm thanh và không gian.'
    ],
    [
      'Trong câu "Cơn gió mùa hạ mang hương sen thơm ngát từ đầm làng thổi mát cả hiên nhà.", thành phần Chủ ngữ được mở rộng đến đâu?',
      'Chủ ngữ là cụm danh từ "Cơn gió mùa hạ"; còn từ động từ "mang..." trở đi thuộc thành phần Vị ngữ (gồm hai hành động liên tiếp của cơn gió)',
      [
        'Chủ ngữ kéo dài đến hết chữ "đầm làng", chỉ còn "thổi mát cả hiên nhà" là vị ngữ',
        'Chủ ngữ chỉ có duy nhất một từ đơn "gió", còn "Cơn" là trạng ngữ',
        'Toàn bộ câu là một cụm danh từ chưa có thành phần vị ngữ'
      ],
      'Xác định đúng ranh giới cụm từ: "Cơn gió mùa hạ" (cụm danh từ làm CN) / "mang hương sen thơm ngát từ đầm làng thổi mát cả hiên nhà" (cụm động từ làm VN).'
    ],
    [
      'Ngược lại, trong câu "Cơn gió mang hương sen thơm ngát từ đầm làng ấy đã xua tan cái oi ả buổi trưa hè.", cụm "mang hương sen thơm ngát từ đầm làng ấy" lúc này nằm trong thành phần nào? Vì sao?',
      'Nằm trong phần phụ sau của Cụm danh từ làm Chủ ngữ ("Cơn gió ... ấy") vì có chỉ từ "ấy" khép lại cụm danh từ trước động từ vị ngữ chính "đã xua tan..."!',
      [
        'Vẫn là Vị ngữ chính của câu còn "đã xua tan..." là trạng ngữ chỉ thời gian',
        'Là một vế câu ghép độc lập nối bằng cặp kết từ tương phản',
        'Là thành phần cảm thán tách biệt hoàn toàn khỏi nghĩa của câu'
      ],
      'Dấu hiệu ngữ pháp cực hay ở Lớp 6: chỉ từ "ấy" đặt cuối đóng khung toàn bộ "Cơn gió [mang hương sen thơm ngát từ đầm làng] ấy" thành 1 Cụm danh từ làm Chủ ngữ cho vị ngữ "đã xua tan..."!'
    ],
    [
      'Mở rộng Vị ngữ tính từ đơn trong câu "Mặt biển êm." thành một Cụm tính từ giàu sức gợi hình nhất:',
      'Mặt biển buổi sớm vẫn còn rất êm ả như một tấm thảm lụa xanh trải dài tới chân mây.',
      [
        'Mặt biển buổi sớm có rất nhiều tàu thuyền đánh cá đang nổ máy ra khơi.',
        'Mặt biển là nơi sinh sống của hàng nghìn loài cá và san hô rực rỡ.',
        'Chúng em cùng nhau đi dạo dọc bãi cát nhìn ra mặt biển quê hương.'
      ],
      'Giữ tính từ trung tâm "êm (êm ả)" và bổ sung phụ ngữ trước ("vẫn còn rất") + phụ ngữ sau so sánh ("như một tấm thảm lụa xanh...") tạo đúng Cụm tính từ làm vị ngữ.'
    ],
    [
      'Trong câu văn của Tô Hoài: "Đôi cánh tôi, trước kia ngắn hủn hoẳn, bây giờ thành cái áo dài kín xuống tận chấm đuôi.", bộ phận "cái áo dài kín xuống tận chấm đuôi" thuộc loại cụm từ nào và chứa biện pháp tu từ gì?',
      'Là một Cụm danh từ (danh từ trung tâm "cái áo", phụ sau "dài kín xuống tận chấm đuôi") đồng thời mang hình ảnh ẩn dụ/so sánh ngầm đôi cánh Dế Mèn trưởng thành đẹp như tấm áo choàng dài',
      [
        'Là một Cụm động từ chỉ hoạt động bay nhảy của chú Dế Mèn trên cỏ',
        'Là một Cụm tính từ chỉ sự buồn bã tự ti về ngoại hình của Dế Choắt',
        'Là trạng ngữ chỉ thời gian quá khứ lúc Dế Mèn mới nở ra khỏi trứng'
      ],
      'Phụ ngữ sau "dài kín xuống tận chấm đuôi" mở rộng danh từ ẩn dụ "cái áo" giúp người đọc hình dung trực quan vẻ chững chạc, cường tráng của đôi cánh Dế Mèn.'
    ],
    [
      'Phân tích cấu tạo cụm danh từ "tất cả những chi tiết kì ảo giàu ý nghĩa nhân văn trong truyện cổ tích ấy":\n- Phần phụ trước: ?\n- Phần trung tâm: ?\n- Phần phụ sau: ?',
      'Phụ trước: "tất cả những" | Trung tâm: "chi tiết" | Phụ sau: "kì ảo giàu ý nghĩa nhân văn trong truyện cổ tích ấy"',
      [
        'Phụ trước: "tất cả" | Trung tâm: "những chi tiết kì ảo" | Phụ sau: "ấy"',
        'Phụ trước: "chi tiết" | Trung tâm: "ý nghĩa nhân văn" | Phụ sau: "truyện cổ tích"',
        'Phụ trước: "tất cả những chi tiết" | Trung tâm: "kì ảo" | Phụ sau: "nhân văn ấy"'
      ],
      '"Tất cả" (tổng lượng) + "những" (số lượng) = phụ trước; "chi tiết" = danh từ trung tâm; toàn bộ phần miêu tả đặc điểm, phạm vi và chỉ từ "ấy" = phụ sau.'
    ],
    [
      'Phân tích cấu tạo cụm động từ "đã kiên trì thử nghiệm ba mẫu dầm cầu chịu lực suốt tuần qua":\n- Phần phụ trước: ?\n- Phần trung tâm: ?\n- Phần phụ sau: ?',
      'Phụ trước: "đã kiên trì" | Trung tâm: "thử nghiệm" | Phụ sau: "ba mẫu dầm cầu chịu lực suốt tuần qua"',
      [
        'Phụ trước: "đã" | Trung tâm: "kiên trì" | Phụ sau: "thử nghiệm ba mẫu dầm cầu"',
        'Phụ trước: "đã kiên trì thử nghiệm" | Trung tâm: "dầm cầu" | Phụ sau: "suốt tuần qua"',
        'Phụ trước: "ba mẫu" | Trung tâm: "chịu lực" | Phụ sau: "suốt tuần qua"'
      ],
      '"Đã" (thời gian) + "kiên trì" (cách thức) đứng trước bổ nghĩa cho động từ trung tâm "thử nghiệm"; phía sau nêu đối tượng ("ba mẫu dầm cầu chịu lực") và thời lượng ("suốt tuần qua").'
    ],
    [
      'Phân tích cấu tạo cụm tính từ "cực kì rực rỡ dưới ánh mặt trời nhiệt đới":\n- Phần phụ trước: ?\n- Phần trung tâm: ?\n- Phần phụ sau: ?',
      'Phụ trước: "cực kì" | Trung tâm: "rực rỡ" | Phụ sau: "dưới ánh mặt trời nhiệt đới"',
      [
        'Phụ trước: "cực kì rực rỡ" | Trung tâm: "ánh mặt trời" | Phụ sau: "nhiệt đới"',
        'Phụ trước: "dưới" | Trung tâm: "cực kì" | Phụ sau: "rực rỡ ánh mặt trời"',
        'Không có phần phụ trước, "cực kì rực rỡ" là một từ đơn duy nhất'
      ],
      '"Cực kì" là phụ ngữ chỉ mức độ cao đứng trước tính từ trung tâm "rực rỡ"; "dưới ánh mặt trời nhiệt đới" là phụ ngữ sau chỉ bối cảnh không gian/điều kiện.'
    ],
    [
      'Nếu lược bỏ hết các phụ ngữ trong câu văn của Nguyễn Tuân: "Mặt trời nhú lên dần dần, rồi lên cho kì hết." thành câu tối giản "Mặt trời lên.", câu văn sẽ mất đi giá trị biểu đạt nào?',
      'Mất đi nhịp chuyển động từ tốn, trang trọng từng nấc một ("dần dần") đến độ viên mãn trọn vẹn dứt khoát ("cho kì hết") của khoảnh khắc bình minh kì vĩ trên biển Cô Tô',
      [
        'Câu văn trở nên sai ngữ pháp vì "Mặt trời lên." thiếu vị ngữ',
        'Câu văn chuyển từ ngôi kể thứ ba sang ngôi kể thứ nhất xưng "tôi"',
        'Không mất đi bất kì sắc thái nào mà còn súc tích hay hơn văn Nguyễn Tuân'
      ],
      'Các phụ ngữ sau trong cụm động từ ("nhú lên dần dần", "lên cho kì hết") chính là linh hồn khắc họa nhịp điệu thiên nhiên sống động của bậc thầy ngôn từ Nguyễn Tuân.'
    ],
    [
      'Trong câu "Tiếng đàn của Thạch Sanh vừa cất lên đã làm mười tám nước chư hầu bủn rủn tay chân.", chủ ngữ của câu được mở rộng bằng loại phụ ngữ sau nào?',
      'Cụm danh từ chủ ngữ "Tiếng đàn của Thạch Sanh" có phụ ngữ sau là kết cấu sở hữu ("của Thạch Sanh") xác định rõ chủ nhân tiếng đàn thần',
      [
        'Chủ ngữ mở rộng bằng ba số từ đứng ở phần phụ trước',
        'Chủ ngữ là một cụm tính từ chỉ âm thanh trầm bổng',
        'Chủ ngữ là cụm "mười tám nước chư hầu" đứng ở cuối câu'
      ],
      'Danh từ trung tâm "Tiếng đàn" được giới hạn xác định nhờ phụ ngữ sau "của Thạch Sanh".'
    ],
    [
      'Câu nào dưới đây mở rộng thành phần TRẠNG NGỮ bằng một cụm danh từ giàu hình ảnh (chứ không chỉ mở rộng Chủ ngữ hay Vị ngữ)?',
      'Dưới bóng râm mát rượi của cây đa cổ thụ nghìn năm tuổi ấy, các cụ già đang thong thả đánh cờ.',
      [
        'Cây đa cổ thụ nghìn năm tuổi ấy đang tỏa bóng râm mát rượi khắp đầu làng.',
        'Đầu làng, những cụ già râu tóc bạc phơ như tiên ông đang đánh cờ.',
        'Các cụ già đang đánh những ván cờ tướng vô cùng gay cấn và thú vị.'
      ],
      'Sau giới từ "Dưới", trạng ngữ nơi chốn được mở rộng thành cả một cụm danh từ chi tiết: "bóng râm mát rượi của cây đa cổ thụ nghìn năm tuổi ấy".'
    ],
    [
      'Trong câu "Em rất tự hào về truyền thống hiếu học ngàn đời của quê hương mình.", vị ngữ thuộc loại cụm từ nào (xét kỹ từ trung tâm "tự hào")?',
      'Cụm tính từ / động từ trạng thái tâm lí (trung tâm "tự hào", phụ trước chỉ mức độ "rất", phụ sau nêu đối tượng/phạm vi "về truyền thống hiếu học ngàn đời của quê hương mình")',
      [
        'Cụm danh từ có danh từ trung tâm là "truyền thống"',
        'Trạng ngữ chỉ nguyên nhân đứng ở cuối câu đơn',
        'Một từ đơn duy nhất không có phần phụ trước và phụ sau'
      ],
      'Trung tâm vị ngữ "tự hào" nhận phụ từ mức độ "rất" phía trước và cụm giới từ rất dài "về [cụm danh từ...]" phía sau làm rõ niềm tự hào hướng tới điều gì.'
    ],
    [
      'Trong một cụm danh từ dài, có thể chứa một cụm động từ hoặc cụm tính từ nhỏ hơn nằm ở phần phụ sau không? Hãy chỉ ra ví dụ đúng:',
      'Có thể; ví dụ trong cụm danh từ "chiếc cầu gỗ mới vừa bắc qua suối Mơ sáng nay", phần phụ sau chứa cả tính từ "mới" và cụm động từ "vừa bắc qua suối Mơ sáng nay" bổ nghĩa cho "chiếc cầu gỗ"',
      [
        'Tuyệt đối không thể; bên trong cụm danh từ chỉ được phép chứa toàn danh từ đơn',
        'Chỉ có cụm tính từ mới chứa được danh từ riêng, còn cụm danh từ thì không',
        'Nếu có động từ xuất hiện ở phụ sau thì cụm danh từ đó bị coi là lỗi ngữ pháp'
      ],
      'Cấu trúc lồng ghép (cụm từ trong cụm từ) là đặc điểm rất linh hoạt của ngữ pháp tiếng Việt giúp định danh chi tiết sự vật.'
    ],
    [
      'Xác định lỗi sai trong cách mở rộng cụm danh từ sau: "Tất cả mỗi một những học sinh của lớp 6B đều tham gia trồng cây."',
      'Dùng chồng chéo, mâu thuẫn các từ chỉ lượng ở phần phụ trước ("Tất cả" + "mỗi" + "một" + "những" không thể đứng liền nhau); cần sửa gọn thành "Tất cả các bạn học sinh của lớp 6B..." hoặc "Mỗi học sinh của lớp 6B..."',
      [
        'Sai ở phần phụ sau "của lớp 6B" vì tên lớp không được đi sau chữ "của"',
        'Sai ở động từ "tham gia" vì phải đổi thành tính từ chỉ màu sắc',
        'Câu hoàn toàn chuẩn mực, càng nhiều từ chỉ lượng ghép liền càng nhấn mạnh'
      ],
      'Ở phần phụ trước cụm danh từ, mỗi vị trí (tổng lượng, số lượng/phân phối) chỉ chọn từ tương hợp nhau ("tất cả các / tất cả những", hoặc "mỗi / từng", không nhồi "tất cả mỗi một những")!'
    ],
    [
      'Xác định lỗi sai trong cách mở rộng cụm động từ sau: "Đoàn tàu cao tốc đã đang sẽ rời bến cảng ra đảo Phú Quý."',
      'Ghép mâu thuẫn ba phụ từ chỉ ba thời điểm trái ngược nhau (quá khứ "đã" + hiện tại "đang" + tương lai "sẽ") trước cùng một động từ; phải chọn đúng 1 mốc thời gian phù hợp thực tế',
      [
        'Sai ở danh từ riêng "Phú Quý" vì không dùng dấu gạch nối phiên âm',
        'Sai ở cụm "rời bến cảng" vì động từ "rời" không được có phụ ngữ sau',
        'Cách viết "đã đang sẽ" rất đúng khi tàu chạy cả hôm qua, hôm nay và ngày mai'
      ],
      'Các phụ từ thời gian ở phần phụ trước cụm động từ phải nhất quán logic với thời điểm diễn ra hành động.'
    ],
    [
      'Trong hai câu:\n(1) "Gió thổi."\n(2) "Những làn gió biển mặn mòi đầu hạ thổi lồng lộng qua vòm phi lao xanh rì."\nViệc mở rộng câu (1) thành câu (2) đã đánh thức thêm những giác quan nào của người đọc?',
      'Đánh thức cả vị giác/khứu giác ("mặn mòi"), xúc giác/thính giác ("thổi lồng lộng") và thị giác ("vòm phi lao xanh rì"), thay vì chỉ thông báo khô khan như câu (1)',
      [
        'Làm câu văn mất đi thông tin chính là hiện tượng gió đang chuyển động',
        'Chỉ bổ sung duy nhất thông tin về năm dương lịch diễn ra cơn gió',
        'Biến câu miêu tả thiên nhiên thành một định nghĩa vật lí trong sách giáo khoa'
      ],
      'Mở rộng câu bằng cụm từ giàu tính từ, từ láy là chìa khóa vàng nâng câu thông báo khô khan thành văn miêu tả nghệ thuật.'
    ],
    [
      'Trong câu "Sự hối hận muộn màng của Dế Mèn bên nấm mộ người bạn xấu số đã để lại bài học thấm thía cho bao thế hệ bạn đọc nhỏ tuổi.", Chủ ngữ là một Cụm danh từ có danh từ trung tâm là gì?',
      'Sự hối hận (cụm danh từ kéo dài hết chữ "người bạn xấu số")',
      [
        'Dế Mèn (còn "Sự hối hận muộn màng" là trạng ngữ chỉ thời gian)',
        'nấm mộ (còn phần trước là vị ngữ đảo lên đầu câu)',
        'bài học thấm thía (nằm ở phần cuối của câu văn)'
      ],
      'Danh từ khái niệm "Sự hối hận" làm trung tâm, được mở rộng bằng chuỗi phụ ngữ sau "muộn màng / của Dế Mèn / bên nấm mộ người bạn xấu số" tạo thành Chủ ngữ rất sâu sắc.'
    ],
    [
      'Chọn cách mở rộng Chủ ngữ cho câu "... đã nối liền hai bờ suối chia cắt sau trận lũ đêm qua." sao cho vừa đúng cấu tạo Cụm danh từ vừa thể hiện tinh thần đoàn kết của dân đảo:',
      'Cây cầu gỗ thông vững chãi thấm đẫm mồ hôi chung sức của cả xóm đảo ấy',
      [
        'Đang khẩn trương cưa gỗ và đóng đinh suốt từ lúc tờ mờ sáng',
        'Vì trận lũ đêm qua đổ về từ thượng nguồn quá nhanh và bất ngờ',
        'Rất kiên cường, dũng cảm và không quản ngại mưa gió lạnh buốt'
      ],
      'Chỉ có phương án "Cây cầu gỗ thông vững chãi... ấy" là một Cụm danh từ hoàn chỉnh hợp logic với vị ngữ "... đã nối liền hai bờ suối...".'
    ],
    [
      'Trong câu "Bức tranh \'Anh trai tôi\' không chỉ đạt giải Nhất cuộc thi mà còn mở ra bước ngoặt thức tỉnh tâm hồn người anh.", phần Vị ngữ gồm mấy cụm động từ?',
      '2 cụm động từ nối tăng tiến qua cặp "không chỉ ... mà còn ..." ("đạt giải Nhất cuộc thi" và "mở ra bước ngoặt thức tỉnh tâm hồn người anh")',
      [
        'Chỉ gồm 1 cụm tính từ chỉ màu sắc của bức tranh đoạt giải',
        'Gồm 2 cụm danh từ làm vị ngữ không có bất kì động từ nào',
        'Không có vị ngữ vì cả câu là tên của một tác phẩm hội họa'
      ],
      'Hai cụm động từ mở rộng nối bằng "không chỉ... mà còn..." khắc họa trọn vẹn cả thành công nghệ thuật lẫn sức mạnh cảm hóa nhân văn của bức tranh.'
    ],
    [
      'Trong cụm danh từ "mỗi nhành san hô đỏ rực dưới làn nước trong veo nơi rạn đá ngầm kia", có bao nhiêu từ/cụm từ đóng vai trò phụ ngữ miêu tả, xác định ở PHẦN PHỤ SAU danh từ trung tâm "nhành san hô"?',
      '3 lớp thông tin ở phần phụ sau: đặc điểm màu sắc ("đỏ rực") + vị trí không gian ("dưới làn nước trong veo nơi rạn đá ngầm") + chỉ từ xác định ("kia")',
      [
        'Không có phần phụ sau nào vì tất cả đều thuộc phần phụ trước',
        'Chỉ có duy nhất từ "mỗi" nằm ở phần phụ sau cùng',
        'Chỉ có từ "nhành" là phần phụ sau của danh từ "san hô"'
      ],
      '"Mỗi" là phụ trước; "nhành san hô" là trung tâm; phần phụ sau xếp lớp rất trật tự: đặc điểm → không gian định vị → chỉ từ "kia" khép cụm!'
    ],
    [
      'Trong cụm tính từ "dũng cảm một cách lặng thầm không màng danh lợi", phần phụ sau bổ sung sắc thái gì cho tính từ trung tâm "dũng cảm"?',
      'Làm rõ biểu hiện cao thượng, khiêm nhường của lòng dũng cảm (cống hiến thầm lặng vì nghĩa cử đẹp chứ không phô trương)',
      [
        'Phủ định hoàn toàn lòng dũng cảm của nhân vật được nói tới',
        'Chuyển tính từ "dũng cảm" thành danh từ chỉ đơn vị đo lường',
        'Chỉ thời điểm hành động sẽ diễn ra trong tương lai xa'
      ],
      'Phụ ngữ sau cụ thể hóa phẩm chất "dũng cảm" mang chiều sâu nhân cách khiêm tốn, vị tha.'
    ],
    [
      'Khi viết văn, có phải lúc nào mở rộng tất cả các câu thành cụm từ thật dài cũng đều là hay nhất không?',
      'Không; cần kết hợp hài hòa giữa những câu mở rộng cụm từ giàu chi tiết miêu tả với những câu ngắn gọn, cô đọng đúng chỗ để tạo nhịp điệu linh hoạt và điểm nhấn cảm xúc',
      [
        'Đúng tuyệt đối; câu nào dưới ba mươi chữ đều là câu viết yếu kém cần kéo dài thêm',
        'Không; trong bài văn Ngữ văn 6 chỉ nên viết toàn câu hai chữ gồm 1 từ đơn CN và 1 từ đơn VN',
        'Chỉ có phần Mở bài mới được dùng cụm từ, còn Thân bài cấm dùng cụm danh từ'
      ],
      'Làm chủ ngữ pháp là biết mở rộng cụm từ khi cần khắc họa chi tiết và biết co gọn câu súc tích khi cần tạo nốt nhấn cảm xúc.'
    ],
    [
      'Trong câu "Những kỉ niệm êm đềm bên mái hiên trường Tiểu học vẫn luôn tỏa sáng ấm áp trong kí ức tuổi thơ tôi.", xác định đúng cặp trung tâm (hạt nhân) tối giản của Chủ ngữ và Vị ngữ:',
      'Hạt nhân Chủ ngữ: "kỉ niệm" — Hạt nhân Vị ngữ: "tỏa sáng"',
      [
        'Hạt nhân Chủ ngữ: "mái hiên" — Hạt nhân Vị ngữ: "tuổi thơ"',
        'Hạt nhân Chủ ngữ: "những" — Hạt nhân Vị ngữ: "vẫn luôn"',
        'Hạt nhân Chủ ngữ: "trường Tiểu học" — Hạt nhân Vị ngữ: "kí ức"'
      ],
      'Bóc tách các tầng phụ ngữ trước/sau, ta tìm thấy trục hạt nhân ngữ pháp chính xác: "(Những) kỉ niệm... / (vẫn luôn) tỏa sáng...".'
    ],
    [
      'Tìm câu văn đã mở rộng phụ ngữ sau cho động từ "lắng nghe" bằng một Cụm danh từ chứa phép nhân hóa:',
      'Giữa rừng khuya yên tĩnh, chúng tôi nín thở lắng nghe lời thì thầm tâm tình của dòng suối nhỏ qua kẽ đá.',
      [
        'Trong giờ Ngữ văn, cả lớp chăm chú lắng nghe cô giáo đọc bài thơ lục bát.',
        'Các thủy thủ lắng nghe bản tin dự báo thời tiết phát qua máy bộ đàm.',
        'Em luôn lắng nghe những lời khuyên bảo ân cần của ông bà và cha mẹ.'
      ],
      'Cụm danh từ làm phụ ngữ sau cho động từ "lắng nghe" là "lời thì thầm tâm tình của dòng suối nhỏ qua kẽ đá" — trong đó dòng suối được nhân hóa biết "thì thầm tâm tình"!'
    ],

    // 3. Phân tích sâu chi tiết nghệ thuật trong văn bản Ngữ văn 6 (26 câu)
    [
      'Trong truyện "Bức tranh của em gái tôi" (Tạ Duy Anh), vì sao khi đứng trước bức tranh đoạt giải Nhất vẽ chính mình trong luồng sáng rực rỡ và trong trẻo, người anh trai lại trải qua chuỗi tâm trạng: "giật sững người → ngỡ ngàng → hãnh diện → rồi xấu hổ, muốn khóc"?',
      'Vì trước vẻ đẹp hoàn hảo, bao dung mà tâm hồn nhân hậu của em gái dành cho mình, người anh bỗng soi chiếu thấy rõ sự đố kị, nhỏ nhen trước kia của bản thân để tự thức tỉnh, thanh lọc tâm hồn',
      [
        'Vì người anh thấy bức tranh vẽ chưa giống màu áo sơ mi thật của mình ngoài đời',
        'Vì người anh buồn khi không phải chính mình là người cầm cọ vẽ bức tranh đoạt giải',
        'Vì phòng trưng bày triển lãm quá đông người làm người anh bị ngộp thở choáng váng'
      ],
      'Sức mạnh cảm hóa kì diệu của lòng nhân hậu và nghệ thuật chân chính khiến con người tự soi mình, vượt qua thói ích kỉ đố kị để trưởng thành hơn.'
    ],
    [
      'Ở cuối truyện "Bài học đường đời đầu tiên" (Tô Hoài), hình ảnh Dế Mèn "đứng lặng giờ lâu" trước nấm mộ Dế Choắt và nghĩ về lời trăn trối khuyên bỏ thói hung hăng bậy bạ thể hiện giá trị nhân văn gì?',
      'Sự thức tỉnh lương tri sâu sắc: biết đau đớn ăn năn thật sự trước lỗi lầm và biến vấp ngã đầu đời thành bài học rèn nhân cách khiêm tốn, biết nghĩ tới người khác',
      [
        'Nỗi sợ hãi chỉ lo chị Cốc quay lại tìm mình để mổ trả thù',
        'Thái độ dửng dưng cho rằng cái chết của Dế Choắt hoàn toàn do Choắt ốm yếu',
        'Quyết định lấp kín cửa hang không bao giờ bước ra thế giới bên ngoài nữa'
      ],
      'Khoảnh khắc "đứng lặng giờ lâu" trầm tư hối lỗi đánh dấu bước chuyển từ một chú dế ngạo mạn xốc nổi sang một con người biết tự vấn và trưởng thành.'
    ],
    [
      'Trong bài thơ "Đêm nay Bác không ngủ" (Minh Huệ), vì sao nhà thơ miêu tả đến lần thứ ba thức dậy anh đội viên "hốt hoảng giật mình" rồi từ năn nỉ Bác đi ngủ chuyển sang "Lòng vui sướng mênh mông / Anh thức luôn cùng Bác"?',
      'Vì khi nghe Bác giãi bày nỗi lo thương đoàn dân công ngủ ngoài rừng lạnh mưa rơi, anh đội viên thấu hiểu tầm vóc tình thương bao la của Bác và tìm thấy niềm hạnh phúc lớn lao khi được đồng cảm, sát cánh bên Người',
      [
        'Vì trời đã sáng hẳn và đến giờ đơn vị phải xuất phát hành quân ngay lập tức',
        'Vì ngọn lửa bếp củi trong lán đã tắt hết khiến căn lán trở nên quá lạnh không ngủ được',
        'Vì anh đội viên được phân công thay phiên đứng gác ở ngoài cửa lán rừng'
      ],
      'Bước chuyển tâm trạng từ lo lắng bồn chồn sang "vui sướng mênh mông / thức luôn cùng Bác" là đỉnh cao nghệ thuật khắc họa sự thấu cảm thiêng liêng giữa lãnh tụ và chiến sĩ.'
    ],
    [
      'Khổ thơ kết bài "Đêm nay Bác không ngủ" (Minh Huệ): "Đêm nay Bác ngồi đó / Đêm nay Bác không ngủ / Vì một lẽ thường tình / Bác là Hồ Chí Minh." sâu sắc ở cụm từ "lẽ thường tình" như thế nào?',
      'Điều phi thường (vị lãnh tụ thức trắng đêm lo cho từng người dân công, chiến sĩ) lại trở thành điều tự nhiên, bình dị nhất bởi cả cuộc đời Bác Hồ vốn sống trọn vẹn vì nước, vì dân',
      [
        'Cho biết người cao tuổi thường xuyên bị mất ngủ vào ban đêm là chuyện sinh lí bình thường',
        'Giải thích đêm nào đi chiến dịch tất cả mọi người trong doanh trại cũng đều thức trắng',
        'Chỉ nhằm tạo vần chân hiệp với tên riêng ở dòng thơ cuối cùng'
      ],
      'Hai chữ "thường tình" giản dị mà vĩ đại: thương dân, lo cho dân đã là bản chất tự nhiên suốt đời của Chủ tịch Hồ Chí Minh.'
    ],
    [
      'Trong bài thơ "Lượm" (Tố Hữu), việc lặp lại nguyên vẹn hai khổ thơ mở đầu ("Chú bé loắt choắt / Cái xắc xinh xinh...") ở phần cuối bài thơ sau khi Lượm đã anh dũng hi sinh mang ý nghĩa nghệ thuật gì?',
      'Khẳng định sự bất tử của người thiếu niên anh hùng: Lượm vẫn mãi hồn nhiên, yêu đời, sống mãi trong trái tim nhà thơ và trong lòng quê hương đất nước',
      [
        'Cho biết thông tin Lượm hi sinh trên cánh đồng lúa chỉ là một giấc mơ chưa xảy ra',
        'Do tác giả chép lặp lại khổ đầu để bài thơ bốn chữ cân đối số dòng chẵn',
        'Giới thiệu một chú bé liên lạc khác có ngoại hình giống hệt Lượm mới vào đơn vị'
      ],
      'Kết cấu đầu cuối tương ứng biến hình ảnh chú bé liên lạc nhí nhảnh, dũng cảm vượt lên cái chết, hóa thân bất diệt cùng đồng lúa quê hương.'
    ],
    [
      'Trong bài thơ "Mây và sóng" (Ta-go), vì sao em bé từ chối cả hai lời mời gọi hấp dẫn (đi chơi cùng bình minh vàng, vầng trăng bạc trên mây và ca hát ngao du cùng sóng biển) để sáng tạo hai trò chơi "con là mây, mẹ là trăng" và "con là sóng, mẹ là bến bờ kì lạ"?',
      'Vì tình yêu mẹ tha thiết: với em, không niềm vui thần tiên nào xa rời mẹ sánh bằng hạnh phúc được quấn quýt trong vòng tay yêu thương bao dung của mẹ',
      [
        'Vì em bé sợ độ cao trên tầng mây và không biết bơi ngoài biển rộng',
        'Vì trời sắp tối và mẹ nghiêm khắc cấm em bé bước ra khỏi cổng nhà',
        'Vì những người trên mây và trong sóng không cho em mang đồ chơi theo'
      ],
      'Thiên nhiên vũ trụ kì thú đến đâu cũng được em bé đưa về hòa vào tình mẫu tử: con là mây ôm ấp vầng trăng mẹ, con là sóng lăn vào bến bờ lòng mẹ bao la.'
    ],
    [
      'Hình ảnh kết thúc bài "Mây và sóng": "Con lăn, lăn, lăn mãi rồi sẽ cười vang vỡ tan vào lòng mẹ. Và không ai trên thế gian này biết mẹ con mình ở chốn nào." gợi chiều sâu triết lí gì về tình mẫu tử?',
      'Tình mẫu tử hòa quyện rộng lớn, vĩnh cửu và thiêng liêng đến mức hiện hữu khắp vũ trụ mà lại ấm áp, riêng tư không gì chia cắt nổi',
      [
        'Hai mẹ con đi trốn vào một hang đá bí mật để không người hàng xóm nào tìm thấy',
        'Con sóng biển đánh mạnh làm vỡ chiếc thuyền nhỏ trên bãi cát chiều',
        'Em bé chạy nhanh quá nên bị vấp ngã vào lòng mẹ và bật khóc'
      ],
      'Sự hòa tan tuyệt đối của sóng-con vào bến-bờ-mẹ nâng tình mẹ con gia đình thành vẻ đẹp vô biên mang tầm vóc vũ trụ của thơ Ta-go.'
    ],
    [
      'Trong bài thơ "Chuyện cổ tích về loài người" (Xuân Quỳnh), vì sao nhà thơ hư cấu "Trời sinh ra trước nhất / Chỉ toàn là trẻ con", rồi từ đó mẹ, bà, bố, mặt trời, cây cỏ, sông biển, thầy giáo... mới lần lượt sinh ra?',
      'Cách cắt nghĩa độc đáo giàu tình yêu thương khẳng định: mọi vẻ đẹp của thiên nhiên, gia đình, văn hóa và tri thức trên thế giới này đều tồn tại vì trẻ em, hướng tới nuôi dưỡng chăm sóc trẻ em lớn khôn',
      [
        'Nhằm trình bày chính xác giả thuyết khoa học tiến hóa địa chất của Trái Đất',
        'Chứng minh theo lịch sử sinh học trẻ em có thể tự sống một mình trước khi có mặt trời',
        'Phủ nhận vai trò sinh thành của ông bà, cha mẹ đối với con cháu trong gia đình'
      ],
      '"Lí giải" ngược theo logic của trái tim yêu trẻ thơ, Xuân Quỳnh đặt trẻ em vào trung tâm của mọi tình yêu thương, che chở của gia đình và nhân loại.'
    ],
    [
      'Trong bài kí "Cô Tô" (Nguyễn Tuân), cảnh sinh hoạt quanh cái giếng nước ngọt ở ria đảo với hình ảnh anh hùng Châu Hòa Mãn gánh nước ngọt lên thuyền và chị Châu Hòa Mãn địu con dịu dàng như biển cả là mẹ hiền mớm cá cho lũ con lành gửi gắm thông điệp gì?',
      'Sức sống bình dị, trù phú, ấm áp tình người và ý chí gắn bó xây dựng, giữ gìn biển đảo quê hương bền vững ngay sau cơn bão dữ',
      [
        'Nỗi lo âu thiếu nước ngọt trầm trọng khiến cư dân đảo muốn rời bỏ đảo về đất liền',
        'Chỉ đơn thuần ghi chép kích thước độ sâu của chiếc giếng đá cổ trên đảo Cô Tô',
        'Miêu tả cảnh vắng vẻ đìu hiu của bến đá khi các đoàn thuyền đã bỏ đi hết'
      ],
      'Từ cảnh bình minh tráng lệ đến cảnh giếng nước ngọt tấp nập đầm ấm tình gia đình – đồng đội, Nguyễn Tuân ca ngợi nhịp sống thanh bình bất diệt nơi tiền tiêu Tổ quốc.'
    ],
    [
      'Trong truyện "Vừa nhắm mắt vừa mở cửa sổ" (Nguyễn Ngọc Thuần), lời người bố nói về món quà của Tí: "Một món quà bao giờ cũng đẹp. Khi ta nhận hay cho một món quà, ta cũng đẹp lây vì món quà đó." dạy bài học nhân sinh sâu sắc nào?',
      'Trân trọng tấm lòng chân thành gửi gắm trong mỗi món quà bình dị; sự trao tặng và đón nhận bằng tình yêu thương làm đẹp thêm tâm hồn cả người trao lẫn người nhận',
      [
        'Món quà nào được gói bằng giấy bóng kính đắt tiền thì người nhận mới trở nên xinh đẹp',
        'Chỉ nên nhận những món quà sang trọng còn quà quê giản dị như trái ổi thì không quý',
        'Khi tặng quà cho người khác nhất định phải yêu cầu họ tặng lại món quà giá trị tương đương'
      ],
      'Trái ổi vườn bình dị của bạn Tí trở nên vô giá bởi tình bạn trong sáng; biết nâng niu tấm lòng người khác chính là mở rộng cánh cửa tâm hồn nhân ái.'
    ],
    [
      'Trong truyền thuyết "Sơn Tinh, Thủy Tinh", việc Vua Hùng ra điều kiện sính lễ gồm "một trăm ván cơm nếp, một trăm nệp bánh chưng và voi chín ngà, gà chín cựa, ngựa chín hồng mao" có ý nghĩa nghệ thuật gì?',
      'Vừa gắn liền với sản vật tiêu biểu của vùng đất Phong Châu rừng núi – nông nghiệp (nghiêng sự thuận lợi tự nhiên về vị thần Núi của cư dân bản địa), vừa tạo thử thách kì thú làm nổi bật tài năng Sơn Tinh',
      [
        'Chứng minh thời Hùng Vương ở đồng bằng có nuôi rất nhiều gà chín cựa trong mỗi gia đình',
        'Thể hiện Vua Hùng tham lam muốn thu gom thật nhiều lễ vật quý vào kho hoàng cung',
        'Nhằm giúp Thủy Tinh dưới biển dễ dàng tìm đủ sính lễ sớm hơn Sơn Tinh trên núi'
      ],
      'Các lễ vật đều thuộc sản vật đất liền – núi rừng thể hiện sự ưu ái kín đáo và tâm thức gắn bó máu thịt với đất tổ núi Tản sông Đà của cư dân Văn Lang.'
    ],
    [
      'Trong truyền thuyết "Sự tích Hồ Gươm", vì sao Lê Thận nhặt được lưỡi gươm ở dưới nước (miền biển/sông), còn Lê Lợi lại bắt được chuôi gươm nạm ngọc ở trên cành cây đa trong rừng, và khi tra vào nhau lại vừa như in?',
      'Biểu trưng cho sự hội tụ thống nhất ý chí cứu nước từ miền xuôi/miền biển đến miền núi rừng, trên dưới đồng lòng của toàn thể dân tộc trong cuộc khởi nghĩa Lam Sơn',
      [
        'Do người thợ rèn đánh rơi hai mảnh của thanh kiếm ở hai nơi khác nhau khi đi buôn',
        'Chỉ là sự trùng hợp ngẫu nhiên không mang bất kì hàm ý biểu tượng nào của dân gian',
        'Chứng minh thanh gươm làm bằng gỗ cây đa nên mới treo được ở trên cành cao'
      ],
      'Lưỡi gươm dưới nước + chuôi gươm trên rừng khớp lại vừa in là hình tượng nghệ thuật tuyệt diệu về sức mạnh đoàn kết toàn dân từ miền ngược đến miền xuôi, thuận cả ý Trời lòng Dân.'
    ],
    [
      'Trong bài ca dao:\n"Công cha như núi ngất trời,\nNghĩa mẹ như nước ở ngoài Biển Đông.\nNúi cao biển rộng mênh mông,\nCù lao chín chữ ghi lòng con ơi!"\nThành ngữ Hán Việt "Cù lao chín chữ" (chín chữ cù lao) nói về điều gì?',
      'Chín công lao vất vả to lớn của cha mẹ từ lúc sinh thành đến khi nuôi dạy, che chở cho con khôn lớn nên người',
      [
        'Chín hòn đảo cù lao nằm giữa dòng sông Tiền và sông Hậu ở miền Tây',
        'Chín chữ cái đầu tiên mà em bé học viết khi mới đến trường khai tâm',
        'Chín ngọn núi cao nhất nằm dọc bờ Biển Đông của đất nước Việt Nam'
      ],
      '"Cù lao" (vất vả nhọc nhằn; khác hẳn địa danh "cù lao" bãi nổi giữa sông!) cùng "chín chữ" (sinh, cúc, phủ, súc, trưởng, dục, cố, phục, phúc) kết tinh đạo hiếu ngàn đời.'
    ],
    [
      'Trong bài ca dao:\n"Chiều chiều ra đứng ngõ sau,\nTrông về quê mẹ ruột đau chín chiều."\nHình ảnh "chiều chiều", không gian "ngõ sau" và cách nói "ruột đau chín chiều" diễn tả tâm trạng gì của người phụ nữ xưa lấy chồng xa quê?',
      'Nỗi nhớ quê hương, nhớ mẹ hiền âm thầm, da diết, quặn thắt lặp đi lặp lại mỗi buổi hoàng hôn nơi đất khách',
      [
        'Niềm vui háo hức đứng ở ngõ sau chờ đoàn hát chèo đi ngang qua làng',
        'Cơn đau bụng thực thể do ăn uống không hợp nguồn nước ở vùng quê mới',
        'Thói quen ra ngõ sau ngắm chiều tà để đo hướng gió báo thời tiết ngày mai'
      ],
      'Thời gian "chiều chiều" (gợi buồn nhớ), vị trí lặng lẽ "ngõ sau" và ẩn dụ/phóng đại "ruột đau chín chiều" khắc sâu nỗi thương nhớ mẹ già quê cũ đến xé lòng.'
    ],
    [
      'Trong văn bản "Hang Én" (Hà My), cách tác giả miêu tả con người trở nên bé nhỏ khi bước vào vòm hang khổng lồ với hàng vạn cánh chim én chao liệng dưới giếng trời ánh sáng rọi xuống khơi gợi thái độ ứng xử nào với thiên nhiên?',
      'Sự ngưỡng mộ, khiêm nhường trước vẻ đẹp kì vĩ nguyên sơ của tạo hóa và ý thức trân trọng, gìn giữ không làm tổn hại hệ sinh thái tự nhiên',
      [
        'Mong muốn xây dựng ngay đường bê tông lớn và đèn cao áp chiếu khắp lòng hang',
        'Cảm giác thất vọng vì đường rừng vào hang hiểm trở không có sóng điện thoại',
        'Ý định săn bắt chim én trong hang mang về thành phố nuôi làm chim cảnh'
      ],
      'Bài du kí đánh thức cảm thức kính ngưỡng vẻ đẹp hoang sơ tuyệt mĩ của thiên nhiên Việt Nam để con người sống hài hòa, có trách nhiệm với tự nhiên.'
    ],
    [
      'Trong truyện "Gió lạnh đầu mùa" (Thạch Lam), chi tiết cuối truyện khi mẹ Hiên mang trả chiếc áo bông cũ, mẹ Sơn không những không trách phạt hai con mà còn âu yếm ôm con và cho mẹ Hiên vay năm hào may áo mới cho Hiên làm sáng lên vẻ đẹp gì?',
      'Tình người ấm áp, lòng tự trọng trong sạch của người nghèo (mẹ Hiên) hòa quyện cùng tấm lòng nhân hậu, tế nhị của người khá giả (mẹ Sơn), xóa nhòa khoảng cách giàu nghèo',
      [
        'Sự tiếc rẻ chiếc áo bông cũ kỉ niệm nên mẹ Sơn bắt buộc phải đòi lại bằng được',
        'Thái độ lạnh nhạt của người lớn làm tắt ngấm lòng tốt hồn nhiên của trẻ thơ',
        'Sự giàu có dư dả tiền bạc của gia đình Sơn ở phố chợ huyện năm ấy'
      ],
      'Cái kết của Thạch Lam tỏa hơi ấm nhân văn dịu nhẹ mà sâu thẳm: trẻ thơ hồn nhiên thương người, người nghèo giữ trọn lòng tự trọng, người giúp đỡ cư xử bao dung tinh tế.'
    ],
    [
      'Trong đoạn trích miêu tả ngoại hình Dế Mèn (Tô Hoài): "Đôi càng tôi mẫm bóng. Những cái vuốt ở chân, ở khoeo cứ cứng dần và nhọn hoắt... Đầu tôi to ra và nổi từng tảng, rất bướng.", hệ thống tính từ đắt giá ("mẫm bóng, nhọn hoắt, nổi từng tảng, rất bướng") có vai trò kép gì?',
      'Vừa khắc họa sống động vẻ cường tráng khỏe đẹp sinh học của chú dế thanh niên, vừa ngầm dự báo nét tính cách kiêu hãnh, bướng bỉnh dễ dẫn tới hành động xốc nổi sau đó',
      [
        'Chỉ sao chép nguyên xi tài liệu sinh vật học mà không liên quan gì tới tính cách Dế Mèn',
        'Nhằm làm người đọc ghét bỏ ngoại hình xấu xí đáng sợ của loài dế mèn ngoài đồng',
        'Chứng minh Dế Mèn là một dũng sĩ hoàn hảo không bao giờ mắc bất kì sai lầm nào'
      ],
      'Ngoại hình trong văn Tô Hoài luôn thống nhất hữu cơ với tính cách: vẻ đẹp khỏe khoắn đi liền nét "rất bướng" chuẩn bị tâm lí tự nhiên cho bi kịch ngạo mạn với chị Cốc.'
    ],
    [
      'Đối lập với ngoại hình cường tráng của Dế Mèn, Dế Choắt được tả: "người gầy gò và dài lêu nghêu như một gã nghiện thuốc phiện... cánh chỉ ngắn củn đến giữa lưng... mặt mũi lúc nào cũng ngẩn ngẩn ngơ ngơ". Thủ pháp ĐỐI LẬP giữa hai nhân vật ở đây có tác dụng gì?',
      'Làm nổi bật thế tương phản mạnh – yếu để phơi bày rõ thái độ khinh khỉnh, thiếu lòng trắc ẩn đùm bọc kẻ yếu của Dế Mèn trước khi nhận bài học đắt giá',
      [
        'Khuyên người đọc chỉ nên kết bạn với người khỏe mạnh, không nên chơi với người ốm yếu',
        'Chứng minh Dế Choắt mới là kẻ có lỗi khi đào hang nông sát vách nhà Dế Mèn',
        'Ca ngợi vẻ đẹp ngoại hình thanh mảnh lịch lãm của nhân vật Dế Choắt'
      ],
      'Thế đối lập ngoại hình làm phép thử nhân cách: đứng trước một người bạn yếu ớt cần che chở, thói trịch thượng ích kỉ của Dế Mèn càng bộc lộ rõ để rồi nỗi ân hận cuối truyện càng sâu sắc.'
    ],
    [
      'Trong truyện "Giọt sương đêm" (Trần Đức Tiến), vì sao suốt đêm ở xóm Bờ Giậu, Bọ Dừa giàu có từng trải lại thức trắng không chợp mắt được chỉ vì một giọt sương lạnh rơi trúng cổ?',
      'Giọt sương lạnh và âm thanh bình dị của xóm cỏ đánh thức kí ức tuổi thơ trong lành bị lãng quên sau bao năm mải mê thương trường, thôi thúc ông trở về quê cũ sáng hôm sau',
      [
        'Vì giọt sương có chứa độc tố làm cổ Bọ Dừa bị tê buốt đau nhức suốt đêm',
        'Vì Bọ Dừa lo lắng kẻ trộm ở xóm Bờ Giậu lấy mất chiếc cặp da đựng hàng hóa',
        'Vì ông giáo Cóc và Thằn Lằn nói chuyện quá ồn ào ngay dưới gốc trúc'
      ],
      'Hình ảnh "giọt sương đêm" là biểu tượng thanh khiết gột rửa bụi bặm toan tính vật chất, đánh thức cội nguồn quê hương trong tâm hồn con người.'
    ],
    [
      'Trong truyền thuyết "Con Rồng cháu Tiên", chi tiết Lạc Long Quân (nòi Rồng ở miền nước thẳm) kết duyên cùng Âu Cơ (dòng Tiên ở vùng núi cao) rồi sinh ra bọc trăm trứng nở trăm người con mang ý nghĩa biểu tượng sâu xa nào?',
      'Sự kết hợp hài hòa giữa non và nước hình thành giang sơn Việt Nam, đồng thời giải thích nguồn gốc cao quý và khẳng định năm mươi bốn dân tộc trên đất Việt đều là anh em ruột thịt chung một bọc ("đồng bào")',
      [
        'Giải thích sự chia cắt vĩnh viễn không bao giờ qua lại giữa cư dân miền núi và miền biển',
        'Chứng minh tổ tiên người Việt cổ chỉ sinh sống bằng nghề săn bắn trên đỉnh núi cao',
        'Kể chuyện giải trí thuần túy không gắn với ý thức cội nguồn hay đoàn kết dân tộc'
      ],
      'Hình tượng "bọc trăm trứng" là sáng tạo văn hóa độc nhất vô nhị trên thế giới của người Việt để khắc sâu nghĩa "đồng bào" thương yêu đùm bọc nhau muôn đời.'
    ],
    [
      'Trong truyền thuyết "Thánh Gióng", vì sao khi roi sắt gãy, Gióng không lùi bước tìm vũ khí sắt khác mà nhổ ngay những cụm tre cạnh đường quật tan quân giặc?',
      'Khẳng định trong cuộc chiến tranh chính nghĩa vệ quốc, cả cỏ cây quê hương đất nước (cây tre bình dị ngàn đời) cũng hóa thành vũ khí sắc bén sát cánh cùng người anh hùng diệt giặc',
      [
        'Vì tre tươi mềm dẻo nhưng nặng gấp mười lần cây roi đúc bằng sắt đặc',
        'Vì quân giặc Ân chỉ sợ màu xanh của lá tre chứ không sợ vũ khí kim loại',
        'Vì nhà vua chưa kịp rèn thêm chiếc roi sắt dự phòng thứ hai cho tráng sĩ'
      ],
      'Từ vũ khí sắt (tinh hoa kĩ thuật) đến bụi tre làng (thiên nhiên đất mẹ), chi tiết nhổ tre đánh giặc nâng tầm sức mạnh chiến tranh nhân dân: mỗi ngọn tre, tấc đất quê hương đều đánh giặc!'
    ],
    [
      'Trong bài thơ lục bát ca dao:\n"Rủ nhau xem cảnh Kiếm Hồ,\nXem cầu Thê Húc, xem chùa Ngọc Sơn.\nĐài Nghiên, Tháp Bút chưa mòn,\nHỏi ai gây dựng nên non nước này?"\nCâu hỏi tu từ ở dòng bát cuối cùng có tác dụng gì?',
      'Khơi dậy niềm tự hào về vẻ đẹp văn hiến Thủ đô đồng thời nhắc nhở thế hệ sau lòng biết ơn tiền nhân và trách nhiệm giữ gìn, bồi đắp non nước',
      [
        'Hỏi thông tin để tìm đúng họ tên vị kiến trúc sư đã vẽ bản thiết kế cầu Thê Húc',
        'Bày tỏ sự nghi ngờ vì không biết Hồ Gươm được đào từ thế kỉ thứ mấy',
        'Phàn nàn vì Đài Nghiên và Tháp Bút bằng đá chưa được sơn sửa mới lại'
      ],
      'Từ bức tranh thắng cảnh văn hóa ("Kiếm Hồ, cầu Thê Húc, chùa Ngọc Sơn, Đài Nghiên, Tháp Bút"), câu hỏi tu từ cuối bài lắng đọng thành lời nhắc nhớ tri ân nguồn cội và trách nhiệm công dân.'
    ],
    [
      'Trong câu thơ "Cầu Thê Húc màu son, cong như con tôm, dẫn vào đền Ngọc Sơn." (giới thiệu thắng cảnh Hồ Gươm), vẻ đẹp của phép so sánh "cong như con tôm" nằm ở đâu?',
      'Hình ảnh so sánh dân dã, chính xác và hóm hỉnh, làm dáng vòm cong gỗ đỏ của chiếc cầu cổ hiện lên mềm mại, sống động ngay trên mặt nước hồ xanh',
      [
        'Cho biết dưới gầm cầu Thê Húc người dân nuôi rất nhiều tôm càng xanh lớn',
        'Chê chiếc cầu gỗ xây bị cong vênh không thẳng tắp như cầu bê tông hiện đại',
        'Dùng phép ẩn dụ chuyển đổi cảm giác từ vị ngọt của tôm sang màu đỏ son'
      ],
      'Lấy hình ảnh con tôm uốn lưng quen thuộc để ví dáng cầu vồng gỗ sơn son tạo ấn tượng thị giác vừa chân thực vừa đậm hồn Việt.'
    ],
    [
      'Trong văn bản nghị luận Lớp 6 bàn về hiện tượng "Lãng phí nguồn nước sạch và điện năng trong trường học", đâu là CẶP LÍ LẼ – BẰNG CHỨNG khớp nhau chặt chẽ và thuyết phục nhất?',
      'Lí lẽ: Thói quen nhỏ bỏ quên thiết bị điện, nước gây thất thoát tài nguyên quý giá chung. — Bằng chứng: Thực tế nhiều buổi ra về vẫn còn hai ba phòng học để quạt trần quay và vòi rửa tay rò rỉ nước suốt đêm.',
      [
        'Lí lẽ: Nước sạch rất quý giá với sự sống. — Bằng chứng: Câu chuyện cổ tích Thạch Sanh dùng niêu cơm thần đãi quân mười tám nước.',
        'Lí lẽ: Cần tiết kiệm điện trong lớp học. — Bằng chứng: Vịnh Hạ Long có gần hai nghìn hòn đảo đá vôi lớn nhỏ trên mặt biển.',
        'Lí lẽ: Mọi học sinh đều thích đọc truyện đồng thoại. — Bằng chứng: Ngọn hải đăng trên đảo phát sáng bằng pin năng lượng mặt trời.'
      ],
      'Bằng chứng trong văn nghị luận đời sống phải có thật, tiêu biểu và gắn trực tiếp để chứng minh chính xác cho lí lẽ vừa nêu.'
    ],
    [
      'Trong văn bản "Trái Đất – cái nôi của sự sống" (văn bản thông tin Ngữ văn 6), hình ảnh ẩn dụ ngay ở nhan đề gọi Trái Đất là "cái nôi" có giá trị biểu đạt gì?',
      'Gợi hình ảnh Trái Đất êm ái, chở che, bao bọc và nuôi dưỡng muôn loài sinh vật cùng con người từ thuở sơ khai như chiếc nôi mẹ hiền nâng giấc trẻ thơ, từ đó đánh thức trách nhiệm bảo vệ hành tinh',
      [
        'Giải thích Trái Đất đung đưa qua lại trong vũ trụ giống chuyển động lắc của chiếc nôi mây',
        'Cho biết hình dạng địa lí của Trái Đất lõm sâu ở giữa như chiếc nôi gỗ dài',
        'Chứng minh chỉ có trẻ sơ sinh mới được Trái Đất cung cấp bầu khí quyển để thở'
      ],
      'Ngay trong văn bản thông tin khoa học, một nhan đề giàu ẩn dụ nhân văn ("cái nôi của sự sống") đã kết nối tri thức sinh thái với tình yêu và ý thức bảo vệ hành tinh xanh.'
    ],
    [
      'Đọc hai dòng lục bát:\n"Ngọt bùi nhớ lúc đắng cay,\nQua sông nhớ suối, có ngày nhớ đêm."\nNhững biện pháp nghệ thuật nào đã kết hợp tạo nên chiều sâu triết lí cho cặp câu ca dao?',
      'Ẩn dụ ("ngọt bùi – đắng cay", "qua sông – nhớ suối", "ngày – đêm") kết hợp phép đối xứng tương phản và điệp từ "nhớ" để khuyên con người sống thủy chung, trọn nghĩa vẹn tình khi đã thành công, sung sướng',
      [
        'Chỉ đơn thuần liệt kê các vị thức ăn và các địa hình sông suối miền trung du',
        'Sử dụng từ mượn châu Âu có gạch nối để giải thích sự luân phiên ngày và đêm',
        'Dùng phép nói giảm nói tránh nhằm khuyên người đi đò qua sông không sợ nước sâu'
      ],
      'Ba cặp hình ảnh ẩn dụ đối lập ("ngọt bùi >< đắng cay", "sông >< suối", "ngày >< đêm") xoay quanh điệp từ "nhớ" tạc nên đạo lí thủy chung uống nước nhớ nguồn.'
    ],

    // 4. Tạo lập văn bản Lớp 6 & Sửa lỗi tổng hợp (21 câu)
    [
      'Khi viết bài văn "Kể lại một trải nghiệm của bản thân" (Ngữ văn 6), yếu tố nào phân biệt bài văn trải nghiệm sâu sắc với một bản liệt kê hành trình khô khan ("Sáng em đi..., trưa em ăn..., chiều em về...")?',
      'Tập trung khắc họa rõ tình huống/sự việc đáng nhớ nhất kèm diễn biến tâm trạng, cảm xúc chân thực của người viết và bài học nhận thức, trưởng thành rút ra sau trải nghiệm ấy',
      [
        'Kể dàn trải từng phút một từ lúc đánh răng buổi sáng đến lúc đắp chăn đi ngủ tối',
        'Thêm vào thật nhiều phép thuật thần tiên như cưỡi mây bay qua biển cho li kì',
        'Chuyển toàn bộ ngôi kể sang ngôi thứ ba để không ai biết đó là chuyện của mình'
      ],
      'Trọng tâm của bài văn kể trải nghiệm Lớp 6 nằm ở điểm nhấn sự việc ý nghĩa, cảm xúc nội tâm sống động và sự thay đổi nhận thức/tình cảm của bản thân sau trải nghiệm.'
    ],
    [
      'Khi viết bài văn "Thuyết minh thuật lại một sự kiện (một sinh hoạt văn hóa / lễ hội)" ở Lớp 6, người viết cần kết hợp các phương thức biểu đạt như thế nào cho đúng đặc trưng kiểu bài?',
      'Lấy thuyết minh – thông tin xác thực theo trình tự thời gian/không gian làm trục chính, kết hợp hài hòa yếu tố tự sự, miêu tả cảnh sắc – không khí và cảm nhận ngắn gọn phù hợp',
      [
        'Biến toàn bộ bài thuyết minh thành bài văn tranh luận phê phán các bạn cùng lớp',
        'Hư cấu thêm các trận đánh nhau giữa thần Núi và thần Nước diễn ra ngay trên sân lễ hội',
        'Chỉ ghi vỏn vẹn ba gạch đầu dòng ngày giờ mà không thuật lại bất kì diễn biến hoạt động nào'
      ],
      'Bài thuyết minh thuật lại sự kiện cần cung cấp thông tin khách quan (thời gian, địa điểm, quy mô, trình tự hoạt động chính) đồng thời tái hiện không khí sống động của sự kiện.'
    ],
    [
      'Trong đoạn văn ghi lại cảm xúc về một bài thơ lục bát, câu mở đoạn cần đáp ứng yêu cầu cơ bản nào?',
      'Giới thiệu rõ tên bài thơ (hoặc câu ca dao), tên tác giả (nếu có) và nêu ấn tượng, cảm xúc khái quát sâu đậm nhất của người viết về bài thơ đó',
      [
        'Phân tích chi tiết ngay dấu chấm phẩy ở dòng cuối mà không cho biết đang nói về bài thơ nào',
        'Kể tiểu sử đầy đủ của tất cả các nhà thơ cùng thời kì với tác giả bài thơ',
        'Đặt ba câu hỏi kiểm tra xem người đọc có thuộc lòng bài thơ lục bát đó không'
      ],
      'Câu mở đoạn chuẩn mực định vị ngay đối tượng cảm nhận (tác phẩm + tác giả) và định hướng tông cảm xúc chủ đạo cho toàn đoạn.'
    ],
    [
      'Phát hiện lỗi ngữ pháp trong câu: "Bằng ngòi bút miêu tả tinh tế của Tô Hoài trong \'Bài học đường đời đầu tiên\', đã khắc họa thành công hình ảnh chú Dế Mèn vừa đáng trách vừa đáng thương."',
      'Lỗi câu thiếu chủ ngữ (do đặt từ "Bằng" ở đầu câu biến toàn bộ vế trước dấu phẩy thành trạng ngữ phương tiện); sửa bằng cách bỏ từ "Bằng" và dấu phẩy (hoặc sửa thành "Bằng ngòi bút..., Tô Hoài đã khắc họa...")',
      [
        'Lỗi dùng sai dấu ngoặc kép quanh nhan đề văn bản "Bài học đường đời đầu tiên"',
        'Lỗi dùng hai tính từ trái chiều "đáng trách" và "đáng thương" trong cùng một câu',
        'Câu hoàn toàn chuẩn ngữ pháp, không thiếu bất kì thành phần chính nào'
      ],
      'Tách riêng chủ ngữ "Tô Hoài" ra sau dấu phẩy ("Bằng ngòi bút miêu tả tinh tế..., Tô Hoài đã khắc họa...") hoặc bỏ "Bằng" giúp câu khôi phục cấu trúc Chủ – Vị hoàn chỉnh.'
    ],
    [
      'Phát hiện lỗi dùng từ Hán Việt sai nghĩa trong câu: "Trước vẻ đẹp hùng vĩ của hang Sơn Đoòng, đoàn du khách ai nấy đều vô cùng \'bàng quan\' và thán phục."',
      'Từ "bàng quan" (thờ ơ đứng ngoài cuộc) dùng sai hoàn toàn; phải thay bằng "choáng ngợp / ngỡ ngàng / trầm trồ"',
      [
        'Từ "hùng vĩ" dùng sai; phải thay bằng "nhỏ nhắn"',
        'Từ "thán phục" dùng sai; phải thay bằng "chê trách"',
        'Từ "du khách" dùng sai; phải thay bằng "khán giả"'
      ],
      'Cảm xúc trước kì quan thiên nhiên đi cùng "thán phục" phải là "choáng ngợp, ngỡ ngàng, trầm trồ", không thể là "bàng quan" (dửng dưng).'
    ],
    [
      'Phát hiện lỗi logic / quy chiếu trong câu: "Bước qua cây cầu gỗ mới sơn thơm mùi nhựa thông, dòng suối Mơ hiện ra trong vắt dưới nắng mai."',
      'Chủ ngữ của câu ("dòng suối Mơ") không thể là chủ thể thực hiện hành động "Bước qua cây cầu gỗ..." ở cụm đầu câu; cần sửa thành: "Bước qua cây cầu gỗ..., chúng tôi thấy dòng suối Mơ hiện ra trong vắt..."',
      [
        'Sai ở chỗ gỗ thông mới sơn không bao giờ có mùi thơm của nhựa gỗ',
        'Sai ở tính từ "trong vắt" vì nước suối buổi sáng luôn luôn có màu đục',
        'Câu hoàn toàn hợp logic vì dòng suối tự bước đi trên mặt cầu gỗ được'
      ],
      'Lỗi lệch chủ thể giữa phần phụ trạng thái đầu câu ("Bước qua cây cầu...") với chủ ngữ câu ("dòng suối Mơ"): người bước qua cầu là "chúng tôi / du khách", không phải dòng suối!'
    ],
    [
      'Chọn câu viết ĐÚNG chính tả và đúng nghĩa của cặp từ Hán Việt dễ nhầm "tham quan / thăm quan":',
      'Cuối học kì I, khối Sáu trường em được đi "tham quan" Khu di tích lịch sử Đền Hùng.',
      [
        'Cuối học kì I, khối Sáu trường em được đi "thăm quan" Khu di tích lịch sử Đền Hùng.',
        'Hai cách viết "tham quan" và "thăm quan" đều đúng chuẩn từ điển tiếng Việt như nhau.',
        'Phải viết là "thăm quang" có chữ g ở cuối mới đúng quy tắc chính tả.'
      ],
      'Chuẩn chính tả từ Hán Việt Ngữ văn 6: "tham" (tham dự, đến tận nơi tìm hiểu) + "quan" (xem, quan sát) = "tham quan" (viết "thăm quan" là lỗi nhầm sang từ thuần Việt "thăm hỏi")!'
    ],
    [
      'Chọn từ viết ĐÚNG chính tả chuẩn từ nguyên Hán Việt trong các cặp dễ nhầm sau:',
      'sáp nhập (không viết "sát nhập") và tựu trung (không viết "tựu chung")',
      [
        'sát nhập và tựu chung mới là hai cách viết đúng chuẩn chính tả',
        'xáp nhập bằng chữ x và tựu chung bằng chữ ch mới đúng',
        'sát nhặp và tịu trung mới đúng quy tắc âm vần tiếng Việt'
      ],
      '"Sáp" = cắm/ghép gộp vào ("sáp nhập"); "tựu trung" ("trung" = ở giữa/bên trong, nghĩa là gom lại xét ở điểm cốt lõi chung nhất) — chuẩn mực chính tả tiếng Việt!'
    ],
    [
      'Chọn từ viết ĐÚNG chính tả trong cặp từ dễ nhầm "chẩn đoán / chuẩn đoán" và "bàng hoàng / bàn hoàn":',
      'chẩn đoán và bàng hoàng',
      [
        'chuẩn đoán và bàn hoàn',
        'chuẫn đoán và bàng hoàn',
        'chẩn đoán và bàn hoàng'
      ],
      '"Chẩn" trong bắt mạch, thăm khám ("chẩn mạch, hội chẩn, chẩn đoán") là viết đúng chuẩn từ Hán Việt (viết "chuẩn đoán" là sai chính tả phổ biến).'
    ],
    [
      'Trong câu "Cuộc thi thiết kế \'Nhịp cầu Sáng tạo\' thu hút đông đảo học sinh tham gia: khối Sáu góp mặt năm mô hình cầu tre chịu lực; khối Bảy mang đến bốn mô hình cầu vòm gỗ; khối Tám gây ấn tượng với ba mô hình cầu quay tự động.", hệ thống dấu câu (ngoặc kép, hai chấm, chấm phẩy) đã phối hợp chuẩn xác như thế nào?',
      'Ngoặc kép đánh dấu tên cuộc thi; dấu hai chấm báo hiệu phần liệt kê giải thích quy mô tham gia; dấu chấm phẩy ngăn cách ba vế liệt kê song hành của ba khối lớp',
      [
        'Dấu hai chấm dùng để dẫn lời thoại trực tiếp của thầy hiệu trưởng trong lễ khai mạc',
        'Dấu chấm phẩy bị dùng sai, bắt buộc phải đổi tất cả thành dấu chấm hỏi',
        'Dấu ngoặc kép dùng để mỉa mai tên cuộc thi chưa hay'
      ],
      'Câu văn mẫu mực minh họa sự phối hợp ba dấu câu trọng tâm của Ngữ văn 6: ngoặc kép (tên riêng sự kiện/tác phẩm) + hai chấm (báo liệt kê) + chấm phẩy (tách các vế liệt kê phức tạp).'
    ],
    [
      'Khi thuyết trình và thảo luận nhóm về một vấn đề đời sống trong tiết Nói và nghe Lớp 6, người nói cần kết hợp ngôn ngữ nói với yếu tố phi ngôn ngữ nào để tăng sức thuyết phục?',
      'Ánh mắt giao tiếp tự tin với người nghe, giọng nói rõ ràng có nhấn nhá ngữ điệu, cử chỉ tay vừa phải kết hợp sơ đồ/hình ảnh minh họa trực quan',
      [
        'Cúi gằm mặt đọc một mạch thật nhanh tờ giấy soạn sẵn từ chữ đầu đến chữ cuối không nhìn ai',
        'Nói thật to át hết mọi câu hỏi của các bạn dưới lớp để chứng tỏ mình đúng',
        'Đứng quay lưng hẳn về phía người nghe và chỉ nhìn chăm chăm lên màn hình chiếu'
      ],
      'Kĩ năng Nói và nghe GDPT 2018 chú trọng sự tương tác tự nhiên: làm chủ nội dung (ý kiến – lí lẽ – bằng chứng) đi đôi với phong thái tự tin, ánh mắt và phương tiện trực quan.'
    ],
    [
      'Trong bài văn nghị luận về hiện tượng "Nói lời cảm ơn và xin lỗi trong đời sống hằng ngày của học sinh", câu nào dưới đây đóng vai trò là một LUẬN ĐIỂM (ý kiến) sắc sảo nhất?',
      'Lời cảm ơn và xin lỗi chân thành tuy giản dị nhưng là thước đo văn hóa ứng xử, lòng tự trọng và sự tôn trọng người khác của mỗi con người.',
      [
        'Sáng hôm qua bạn Minh lỡ dẫm vào chân bạn Nam ở hành lang lớp Sáu A.',
        'Từ "cảm ơn" và từ "xin lỗi" đều là các động từ ghép gồm có hai tiếng trong tiếng Việt.',
        'Ở thư viện trường em mới nhập thêm hai trăm cuốn truyện đồng thoại rất hấp dẫn.'
      ],
      'Luận điểm phải là một nhận định khái quát nêu rõ quan điểm, đánh giá bản chất giá trị của vấn đề nghị luận.'
    ],
    [
      'Đọc cặp câu ca dao lục bát:\n"Bầu ơi thương lấy bí cùng,\nTuy rằng khác giống nhưng chung một giàn."\nTrong câu ca dao "Bầu ơi thương lấy bí cùng...", có sự phối hợp tuyệt đẹp của những biện pháp tu từ nào?',
      'Nhân hóa (gọi "Bầu ơi", khuyên "thương lấy") kết hợp ẩn dụ ("bầu, bí" ẩn dụ cho những con người/dân tộc tuy khác nét riêng nhưng cùng sống trên một đất nước "chung một giàn")',
      [
        'Chỉ đơn thuần là kinh nghiệm trồng xen canh cây bầu và cây bí trên cùng một giàn tre',
        'Sử dụng phép hoán dụ lấy bộ phận cơ thể người chỉ người làm vườn',
        'Sử dụng phép nói quá để phóng đại năng suất thu hoạch quả bầu mùa hạ'
      ],
      'Phép nhân hóa tâm tình ("Bầu ơi thương lấy...") lồng trong hệ thống ẩn dụ toàn bài ("bầu, bí, chung một giàn") nâng câu chuyện vườn quê thành bài ca đại đoàn kết dân tộc bất hủ.'
    ],
    [
      'Trong hai dòng thơ lục bát:\n"Cày đồng đang buổi ban trưa,\nMồ hôi thánh thót như mưa ruộng cày." (Ca dao)\nSự kết hợp giữa từ láy tượng hình/thanh "thánh thót", phép so sánh và nói quá ("như mưa ruộng cày") tạo hiệu quả nghệ thuật gì?',
      'Khắc họa ấn tượng mạnh mẽ nỗi nhọc nhằn vất vả dãi nắng cày sâu của người nông dân để làm ra từng hạt thóc dẻo thơm',
      [
        'Cho biết đúng vào buổi trưa hôm ấy trời bỗng đổ một cơn mưa rào thật xuống ruộng',
        'Tả cảnh mát mẻ nhàn nhã của cánh đồng vào buổi trưa mùa thu có mưa bụi',
        'Sử dụng phép ẩn dụ chuyển đổi cảm giác giữa mùi hương lúa và tiếng sấm'
      ],
      '"Thánh thót" (từng giọt rơi liên tiếp) + so sánh phóng đại "như mưa ruộng cày" làm hiện lên trực quan công sức mồ hôi thấm đẫm từng thửa ruộng.'
    ],
    [
      'Trong câu văn "Cây cầu mới bắc qua vịnh nhỏ là \'sợi dây đàn\' ngân vang khúc nhạc đổi mới của hòn đảo trẻ.", từ trung tâm của cụm danh từ vị ngữ sau chữ "là" và biện pháp tu từ đi kèm là:',
      'Trung tâm cụm danh từ vị ngữ là "sợi dây đàn" (gồm danh từ đơn vị "sợi" + "dây đàn"), sử dụng phép ẩn dụ hình thức/cách thức gợi dáng cầu thanh mảnh và nhịp sống sôi động trên đảo',
      [
        'Trung tâm cụm danh từ là "hòn đảo trẻ", không sử dụng biện pháp tu từ nào',
        'Toàn bộ phần sau chữ "là" là một cụm tính từ chỉ độ dài của cây cầu',
        'Sử dụng phép hoán dụ lấy vật chứa đựng chỉ người nhạc sĩ đánh đàn trên cầu'
      ],
      'Sau hệ từ "là", cụm danh từ mở rộng lấy hình ảnh ẩn dụ "sợi dây đàn" làm trung tâm, phát triển thêm phụ ngữ sau "ngân vang khúc nhạc đổi mới...".'
    ],
    [
      'Kiểm tra quy luật thanh điệu (B – T) và hiệp vần để chọn dòng bát đúng chuẩn nhất nối tiếp dòng lục: "Sáng ra đứng ngắm cầu vồng,"',
      'Bảy màu rực rỡ bắc vòng qua mây.',
      [
        'Bảy sắc tươi thắm vắt ngang bầu trời.',
        'Cầu vồng đẹp quá ở trên đỉnh đồi.',
        'Lung linh bảy sắc đẹp trên đỉnh đồi.'
      ],
      'Kiểm tra chuẩn luật lục bát cho dòng bát "Bảy màu (B) rực rỡ (T) bắc vòng (B-huyền, vần ông với vồng) qua mây (B-ngang)": hoàn hảo cả vần lưng, luật B–T lẫn đối thanh huyền–ngang 6–8!'
    ],
    [
      'Trong câu "Đọc \'Dế Mèn phiêu lưu kí\', ta không chỉ say mê những chuyến phiêu lưu kì thú mà còn thấm thía bài học về lòng nhân ái và tinh thần kết đoàn muôn loài.", từ "thấm thía" vốn có nghĩa liên quan cảm giác thấm sâu, dùng cho "bài học" tạo hiệu quả gì?',
      'Diễn tả sự tiếp nhận bài học không phải hời hợt bên ngoài mà ngấm sâu vào nhận thức, tình cảm, để lại ấn tượng lâu bền trong tâm hồn người đọc',
      [
        'Cho biết trang sách giấy bị nước mưa thấm ướt nhòe hết dòng chữ in',
        'Là lỗi dùng từ sai ngữ cảnh vì "thấm thía" chỉ được dùng cho gia vị nấu ăn',
        'Tạo phép hoán dụ lấy tên tác giả Tô Hoài thay cho tên tác phẩm'
      ],
      'Động từ/tính từ nghĩa chuyển "thấm thía" diễn tả độ sâu sắc của sự rung động, giác ngộ tư tưởng từ tác phẩm văn chương.'
    ],
    [
      'Phân biệt sắc thái của hai từ Hán Việt "tự hào" và "tự phụ" trong việc giáo dục nhân cách Lớp 6 (liên hệ nhân vật Dế Mèn):',
      '"Tự hào" là niềm vui chính đáng, trân trọng những giá trị tốt đẹp của tập thể/dân tộc/bản thân mà vẫn khiêm tốn cầu tiến; còn "tự phụ" là tự đánh giá mình quá cao rồi kiêu căng, coi thường người khác',
      [
        'Hai từ hoàn toàn đồng nghĩa và đều là phẩm chất đáng khen ngợi của tuổi trẻ',
        '"Tự phụ" là phẩm chất tốt đẹp biết tự lập phụ giúp gia đình không nhờ vả ai',
        '"Tự hào" mang nghĩa tiêu cực cần phải loại bỏ giống như tính hung hăng của Dế Mèn'
      ],
      'Ranh giới giữa "tự tin, tự trọng, tự hào" (tích cực) với "tự phụ, tự cao, tự đại" (tiêu cực – căn bệnh của Dế Mèn đầu truyện) là bài học đạo đức cốt lõi của Ngữ văn 6.'
    ],
    [
      'Trong văn bản thông tin đa phương thức (kết hợp chữ viết với bản đồ, hình ảnh, chú thích ảnh), dòng chữ ngắn đặt ngay bên dưới mỗi bức ảnh minh họa có vai trò gì?',
      'Chú thích rõ nội dung, địa điểm/thời gian hoặc ý nghĩa của bức ảnh, kết nối trực tiếp bức ảnh với phần văn bản chữ đang thuyết minh',
      [
        'Lặp lại nguyên văn toàn bộ đoạn mở bài dài mười dòng của văn bản',
        'Đưa ra một câu đố mẹo không liên quan tới bức ảnh để thử trí độc giả',
        'Có thể ghi nội dung trái ngược hẳn với bức ảnh mà không ảnh hưởng gì'
      ],
      'Lời chú thích ảnh (caption) là cầu nối không thể thiếu giúp phương tiện phi ngôn ngữ gắn kết chính xác, chặt chẽ với mạch thông tin ngôn ngữ.'
    ],
    [
      'Sắp xếp 4 câu sau thành đoạn văn nghị luận hoàn chỉnh bàn về "Vai trò của sách đối với sự trưởng thành tâm hồn":\n(1) Không chỉ mở mang tri thức khoa học về thế giới tự nhiên rộng lớn, những trang văn chương chân chính còn dạy ta biết rung động trước cái đẹp và xót thương trước nỗi đau của con người.\n(2) Trong hành trình lớn lên của mỗi học sinh, sách luôn là người bạn đồng hành thầm lặng mà vô cùng quý giá.\n(3) Nhờ sự bồi đắp âm thầm ấy, ta biết sống nhân hậu, khiêm nhường hơn như nhận ra bài học từ Dế Mèn hay xúc động trước bức tranh của cô em gái nhỏ.\n(4) Bởi vậy, dành thời gian đọc và suy ngẫm một cuốn sách hay mỗi ngày chính là cách chúng ta tự gieo hạt giống thiện lương cho tâm hồn mình.',
      '(2) → (1) → (3) → (4)',
      [
        '(1) → (4) → (2) → (3)',
        '(3) → (2) → (4) → (1)',
        '(4) → (1) → (3) → (2)'
      ],
      'Mạch nghị luận chặt chẽ: Nêu luận điểm mở đoạn (2) → Phân tích lí lẽ tăng tiến (1) → Đưa bằng chứng văn học cụ thể (3) → Kết luận bài học hành động (4).'
    ],
    [
      'Đọc câu kết tổng hợp kiến thức Tiếng Việt 6: "Từ truyền thuyết \'Thánh Gióng\' hào hùng đến những vần lục bát ca dao êm đềm, dòng chảy văn học dân tộc luôn bồi đắp phù sa nhân ái cho tâm hồn người Việt trẻ." Hình ảnh "dòng chảy văn học... bồi đắp phù sa nhân ái" sử dụng biện pháp tu từ nào?',
      'Ẩn dụ liên hoàn (ví truyền thống văn học dân tộc với một dòng sông lớn bền bỉ chảy qua thời gian, và những giá trị đạo đức nhân ái là lớp "phù sa" màu mỡ nuôi dưỡng tâm hồn thế hệ trẻ)',
      [
        'Hoán dụ lấy dấu hiệu trang phục để chỉ các nhà văn hiện đại Việt Nam',
        'Chỉ là câu văn thông tin địa lí mô tả lưu lượng phù sa của hệ thống sông Hồng',
        'Sử dụng từ mượn châu Âu có dấu gạch nối để giải thích thuật ngữ văn học'
      ],
      'Hình tượng ẩn dụ liên hoàn "dòng chảy văn học – bồi đắp phù sa nhân ái" khép lại đẹp đẽ hành trình Ngữ văn 6 với tình yêu tiếng Việt và cội nguồn văn hóa dân tộc.'
    ]
  ]

  for (const [q, ans, wr, exp] of hardBank) {
    if (col.count('hard') >= TARGET_NEW) break
    col.add('hard', q, ans, wr, exp)
  }

  const extraEasy: readonly QA[] = [
    ['Trong truyền thuyết "Cây tre trăm đốt" (truyện cổ tích thần kì Lớp 6), câu thần chú bốn chữ giúp các đốt tre rời tự ghép liền thành cây tre dài là gì?', 'Khắc nhập, khắc nhập!', ['Mở cửa, mở cửa!', 'Vươn cao, vươn cao!', 'Bay lên, bay lên!'], 'Ông Bụt dạy anh Khoai câu thần chú "Khắc nhập, khắc nhập!" để trăm đốt tre dính liền nhau, và "Khắc xuất, khắc xuất!" để tách rời ra.'],
    ['Trong truyện thần thoại Việt Nam "Thần Trụ Trời", vị thần đã dùng vật gì để chống tách Trời và Đất ra xa nhau?', 'Đào đất, đập đá đắp thành một cái cột vừa cao vừa to để đội Trời lên', ['Dùng cây cung thần bắn chín mặt trời rụng xuống biển', 'Dùng chiếc quạt ba tiêu quạt dập tắt ngọn lửa núi cao', 'Dùng sợi dây mây buộc vòm trời vào đỉnh núi Tản Viên'], 'Thần Trụ Trời một mình đào đất đắp đá dựng cột chống Trời, sau khi Trời cao khô cứng mới phá cột ném đất đá đi khắp nơi thành núi đồi, hải đảo.'],
    ['Trong thơ lục bát, tiếng thứ 1, thứ 3, thứ 5 của dòng lục và tiếng thứ 1, 3, 5, 7 của dòng bát có bắt buộc tuân theo thanh Bằng – Trắc cố định không?', 'Không bắt buộc ("Nhất, tam, ngũ, thất bất luận" — tự do về thanh điệu)', ['Bắt buộc tất cả các tiếng lẻ đều phải mang dấu sắc', 'Bắt buộc tất cả các tiếng lẻ đều phải mang dấu huyền', 'Bắt buộc tiếng thứ 1 và thứ 3 phải gieo vần với nhau'], 'Trong luật thơ lục bát, các vị trí tiếng lẻ (1, 3, 5, 7) được tự do thanh điệu giúp câu thơ mềm mại, linh hoạt tự nhiên.'],
    ['Từ nào dưới đây là từ mượn Hán Việt đồng nghĩa với cụm từ thuần Việt "lòng yêu thương con người"?', 'nhân ái', ['hải phận', 'thảo mộc', 'sơn thủy'], '"Nhân" = người, "ái" = yêu thương → "nhân ái" (cùng "nhân đạo, bác ái") là từ Hán Việt chỉ lòng yêu thương con người.'],
    ['Văn bản "Hồ Chí Minh và Tuyên ngôn Độc lập" (Bùi Đình Phong – Ngữ văn 6) thuộc loại văn bản nào?', 'Văn bản thông tin thuật lại một sự kiện lịch sử trọng đại theo trình tự thời gian', ['Truyện truyền thuyết dân gian thời đại các Vua Hùng', 'Truyện đồng thoại nhân hóa các đồ vật trong phòng làm việc', 'Bài thơ lục bát biến thể ca ngợi cảnh sắc mùa thu Hà Nội'], 'Văn bản cung cấp thông tin xác thực theo mốc ngày tháng về quá trình Bác Hồ chuẩn bị, soạn thảo và đọc bản "Tuyên ngôn Độc lập" lịch sử ngày 2/9/1945.'],
    ['Trong truyện tự sự, "người kể chuyện" và "tác giả" có phải lúc nào cũng là một không?', 'Không phải lúc nào cũng là một: trong truyện hư cấu, người kể chuyện là vai do tác giả sáng tạo ra để thuật chuyện (ví dụ nhân vật Dế Mèn xưng "tôi" không phải bản thân nhà văn Tô Hoài ngoài đời)', ['Đúng tuyệt đối: hễ truyện xưng "tôi" là con dế thì ngoài đời tác giả cũng là con dế', 'Trong mọi cuốn sách không bao giờ tồn tại khái niệm người kể chuyện', 'Tác giả chỉ là người vẽ tranh bìa chứ không viết lời văn trong truyện'], 'Phân biệt rõ tác giả (nhà văn sáng tác ngoài đời) với người kể chuyện (hình tượng/điểm nhìn trần thuật bên trong tác phẩm; riêng hồi kí/du kí phi hư cấu thì hai vai mới trùng nhau).'
    ]
  ]
  for (const [q, ans, wr, exp] of extraEasy) {
    if (col.count('easy') >= TARGET_NEW) break
    col.add('easy', q, ans, wr, exp)
  }

  const extraHard: readonly QA[] = [
    [
      'Trong hai câu thơ "Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay." (Tố Hữu), ngoài phép hoán dụ "Áo chàm", cụm từ "Cầm tay nhau biết nói gì hôm nay" diễn tả chiều sâu cảm xúc gì?',
      'Tình cảm lưu luyến, nghẹn ngào quá đỗi sâu nặng giữa người cán bộ kháng chiến và đồng bào Việt Bắc đến mức lời nói trở nên bất lực, chỉ còn cái nắm tay truyền hơi ấm',
      [
        'Hai người mới quen nhau lần đầu nên ngại ngùng không có chuyện gì để trao đổi',
        'Sự bất đồng ngôn ngữ khiến người miền xuôi không hiểu tiếng của đồng bào vùng cao',
        'Lời trách móc giận hờn vì buổi tiễn đưa diễn ra quá vội vã trong mưa rừng'
      ],
      'Câu hỏi tu từ kết hợp cử chỉ "cầm tay nhau" không nói nên lời diễn tả trạng thái "ý tại ngôn ngoại" — tình nghĩa tràn đầy vượt lên trên mọi ngôn từ.'
    ],
    [
      'Phân tích cấu tạo ngữ pháp và phép tu từ trong câu văn: "Những trang lưu bút cuối năm thơm mùi mực mới ấy là chiếc cầu nhỏ nối kỉ niệm hôm nay với ước mơ ngày mai."',
      'Câu có Chủ ngữ là cụm danh từ ("Những trang lưu bút cuối năm thơm mùi mực mới ấy") và Vị ngữ chứa cụm danh từ ẩn dụ ("chiếc cầu nhỏ nối kỉ niệm hôm nay với ước mơ ngày mai")',
      [
        'Câu không có Chủ ngữ mà chỉ gồm hai trạng ngữ chỉ thời gian nối bằng chữ "là"',
        'Phần sau chữ "là" là một cụm động từ sử dụng phép hoán dụ lấy bộ phận chỉ toàn thể',
        'Câu ghép gồm bốn vế câu độc lập ngăn cách bằng dấu chấm phẩy'
      ],
      'Ví "những trang lưu bút" với "chiếc cầu nhỏ nối kỉ niệm... với ước mơ..." là ẩn dụ cách thức/chức năng nằm trọn trong cụm danh từ làm vị ngữ.'
    ],
    [
      'Trong văn bản thông tin "Diễn biến Chiến dịch Điện Biên Phủ" (infographic đồ họa thông tin Ngữ văn 6), việc kết hợp màu sắc, mũi tên chỉ đợt tiến công với các hộp chữ ngắn gọn đem lại hiệu quả đọc hiểu vượt trội nào so với một trang chữ thuần túy?',
      'Giúp người đọc bao quát tức thì cấu trúc ba đợt chiến dịch, mối liên hệ nhân quả – tiến triển thời gian và ghi nhớ các mốc sự kiện lịch sử chính xác, sinh động hơn',
      [
        'Nhằm thay thế hoàn toàn môn Lịch sử bằng môn Mĩ thuật trang trí màu nước',
        'Cho phép người đọc không cần đọc chữ số ngày tháng mà chỉ cần ngắm màu nền',
        'Biến văn bản thông tin khách quan thành truyện truyền thuyết có yếu tố thần kì'
      ],
      'Infographic (đồ họa thông tin) phát huy sức mạnh cộng hưởng giữa kênh ngôn ngữ súc tích và kênh thị giác cấu trúc không gian – thời gian.'
    ],
    [
      'Phát hiện lỗi dùng từ không hợp phong cách và nghĩa trong câu: "Anh hùng Thánh Gióng đã \'tọa lạc\' lên lưng ngựa sắt để lao ra chiến trường diệt giặc Ân."',
      'Từ Hán Việt "tọa lạc" chỉ vị trí nằm cố định của công trình kiến trúc, đền chùa, tòa nhà trên một khu đất — không dùng cho hành động nhảy/cưỡi lên lưng ngựa của con người!',
      [
        'Từ "chiến trường" dùng sai; phải sửa thành "sân vận động"',
        'Từ "ngựa sắt" dùng sai; phải sửa thành "ngựa gỗ thông"',
        'Từ "tọa lạc" dùng rất sáng tạo và đúng chuẩn ngữ pháp tiếng Việt'
      ],
      '"Tọa lạc" (tọa = ngồi/đặt, lạc = nơi chốn yên vị) chỉ dùng cho bất động sản, di tích, công trình ("Ngôi chùa tọa lạc bên sườn đồi"); với người cưỡi ngựa phải dùng "phóng / nhảy lên lưng ngựa"!'
    ],
    [
      'Trong cặp lục bát ca dao:\n"Đường vô xứ Nghệ quanh quanh,\nNon xanh nước biếc như tranh họa đồ."\nNhận xét nào đánh giá đầy đủ nhất vẻ đẹp phối hợp giữa nhạc điệu lục bát và biện pháp tu từ của cặp câu trên?',
      'Từ láy "quanh quanh" gợi đường đèo uốn lượn mềm mại, hiệp vần lưng chuẩn với "xanh", mở ra thành ngữ "non xanh nước biếc" kết hợp phép so sánh "như tranh họa đồ" tôn vinh cảnh sắc thiên nhiên xứ Nghệ tuyệt mĩ',
      [
        'Câu thơ chỉ nhằm cảnh báo đường vào xứ Nghệ quá ngoằn ngoèo khó đi lại bằng xe ngựa',
        'Cặp câu mắc lỗi thất luật vì tiếng thứ sáu dòng lục không gieo vần với dòng bát',
        'Sử dụng phép hoán dụ lấy bức tranh giấy để phê phán núi sông thiếu sức sống thật'
      ],
      'Sự hòa quyện giữa nhạc điệu (vần "quanh – xanh – tranh" vừa vần chân – lưng vừa giàu âm vang mở), màu sắc ("xanh – biếc") và so sánh ("như tranh họa đồ") tạo nên tuyệt bút ca dao phong cảnh đất nước.'
    ]
  ]
  for (const [q, ans, wr, exp] of extraHard) {
    if (col.count('hard') >= TARGET_NEW) break
    col.add('hard', q, ans, wr, exp)
  }

  return col.build()
}

export const questions: readonly Question[] = buildGrade6Questions()
