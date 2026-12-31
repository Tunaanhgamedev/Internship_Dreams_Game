import { buildDoMeoPool, type DoMeoTuple } from './helpers'
import type { Question } from '../types'

const easyItems: readonly DoMeoTuple[] = [
  [
    'Cái gì luôn đi theo em dưới ánh nắng mặt trời nhưng cứ vào chỗ tối hoàn toàn lại biến mất?',
    'Cái bóng của em',
    ['Đôi giày của em', 'Chiếc cặp sách', 'Chiếc mũ vải'],
    'Cái bóng xuất hiện khi cơ thể cản ánh sáng và biến mất khi không còn nguồn sáng.'
  ],
  [
    'Cái gì có cổ, có hai tay áo đàng hoàng nhưng lại chẳng có đầu và chẳng có bàn tay?',
    'Chiếc áo sơ mi',
    ['Con búp bê vải', 'Chiếc ghế tựa gỗ', 'Cây đàn ghi-ta'],
    'Chiếc áo có cổ áo và hai ống tay áo nhưng không có đầu hay bàn tay như người.'
  ],
  [
    'Quả gì tên gọi nghe rất chua nhưng thực chất lại dùng để treo lơ lửng đánh nhịp báo giờ ở trường học?',
    'Quả chuông đồng',
    ['Quả chanh tươi', 'Quả khế chua', 'Quả sấu xanh'],
    'Trong tiếng Việt, "quả chuông" gọi bằng từ "quả" nhưng là vật đúc bằng kim loại dùng để gõ báo hiệu.'
  ],
  [
    'Con gì không có chân, không có cánh mà vẫn bò nhanh qua bãi cỏ và vắt ngang hai bờ như sợi dây?',
    'Con đường mòn',
    ['Con chim sẻ', 'Con ngựa vằn', 'Con cua đồng'],
    'Cách nói nhân hóa gọi "con đường" tuy không có chân nhưng trải dài băng qua đồi cỏ.'
  ],
  [
    'Cái gì càng gọt giũa nhiều lần thì thân mình lại càng ngắn dần đi?',
    'Cây bút chì gỗ',
    ['Cây thước nhựa', 'Quyển vở trắng', 'Cục tẩy cao su'],
    'Mỗi lần gọt đầu bút chì cho nhọn để viết thì thân bút chì gỗ lại ngắn đi một đoạn.'
  ],
  [
    'Cái gì bình thường nằm cuộn gọn một góc, nhưng hễ trời đổ mưa là xòe tròn che trên đầu người đi đường?',
    'Chiếc ô che mưa',
    ['Chiếc quạt giấy', 'Đôi ủng cao su', 'Chiếc khăn quàng'],
    'Chiếc ô (dù) gấp gọn khi nắng ráo và bung tròn ra che mưa nắng trên đầu.'
  ],
  [
    'Con gì mang tiếng là "sông" hoặc "suối" không phải loài thú nhưng lại có "đầu nguồn" và có "cửa"?',
    'Con sông lớn',
    ['Con cá chép', 'Con tôm càng', 'Con rùa biển'],
    'Con sông có đầu nguồn nơi bắt đầu chảy và cửa sông nơi đổ ra biển.'
  ],
  [
    'Cái gì chứa đầy chữ nghĩa và hình vẽ nhưng bản thân nó lại không biết đọc một chữ nào?',
    'Quyển sách giáo khoa',
    ['Đài phát thanh', 'Chiếc kính lúp', 'Hộp bút màu'],
    'Quyển sách lưu giữ chữ viết và tranh ảnh cho con người đọc chứ tự nó không biết đọc.'
  ],
  [
    'Cái gì có lưỡi sắc bén nhưng không có miệng, giúp bác thợ mộc xẻ thẳng từng tấm ván cầu?',
    'Cái cưa tay',
    ['Cái búa đinh', 'Cái thước dây', 'Cái đục tròn'],
    'Cái cưa có "lưỡi cưa" nhiều răng sắc dùng để xẻ gỗ.'
  ],
  [
    'Cái gì có bốn chân vững chãi, lưng phẳng phiu nâng đỡ sách vở cho em ngồi viết mỗi ngày?',
    'Chiếc bàn học',
    ['Chiếc bảng đen', 'Chiếc cặp da', 'Cây đèn học'],
    'Bàn học có bốn chân bàn và mặt bàn phẳng để đặt sách vở học bài.'
  ],
  [
    'Con gì ban ngày mở to hai mắt tròn xoe ngủ gật, đêm tối mới bay ra bắt chuột ngoài đồng?',
    'Con chim cú mèo',
    ['Con gà mái mơ', 'Con chim bồ câu', 'Con vịt xiêm'],
    'Chim cú mèo là loài chim kiếm ăn ban đêm có đôi mắt rất tinh trong bóng tối.'
  ],
  [
    'Cái gì không có chân tay mà vẫn trèo qua được ngọn núi cao và luồn qua khe cửa hẹp?',
    'Làn gió thổi',
    ['Tảng đá lớn', 'Cây cổ thụ', 'Ngôi nhà ngói'],
    'Không khí chuyển động tạo thành gió có thể thổi vượt qua đỉnh núi và lùa qua khe cửa.'
  ],
  [
    'Quả gì không mọc trên cây, bên trong chứa toàn không khí mà các bạn nhỏ rất thích đá trên sân cỏ?',
    'Quả bóng đá',
    ['Quả bưởi đào', 'Quả dưa hấu', 'Quả dừa xiêm'],
    'Quả bóng bơm căng hơi dùng để thi đấu thể thao chứ không phải trái cây.'
  ],
  [
    'Cái gì người mua biết, người bán biết, nhưng người trực tiếp dùng nó lại không bao giờ nhìn thấy?',
    'Chiếc gậy dò đường của người khiếm thị',
    ['Chiếc mũ bảo hiểm đi xe đạp', 'Chiếc đồng hồ đeo cổ tay', 'Đôi găng tay len mùa đông'],
    'Người khiếm thị dùng gậy dò đường bằng xúc giác nên không nhìn thấy chiếc gậy bằng mắt.'
  ],
  [
    'Cái gì khi sạch tinh tươm thì có màu đen hoặc xanh thẫm, còn khi viết đầy bài học lên lại hóa nhiều vệt trắng?',
    'Tấm bảng lớp học',
    ['Tờ giấy kiểm tra', 'Quyển sổ ghi chép', 'Chiếc khăn trải bàn'],
    'Bảng đen (hoặc bảng xanh) khi lau sạch có màu sẫm, khi thầy cô viết phấn trắng lên sẽ phủ nét trắng.'
  ],
  [
    'Cây gì không có lá, không có hoa, không có rễ mà lại tỏa sáng ấm áp giữa phòng khi mất điện?',
    'Cây nến sáp',
    ['Cây bàng non', 'Cây tre ngà', 'Cây xương rồng'],
    'Tiếng Việt gọi là "cây nến" nhưng làm bằng sáp và bấc bông để thắp sáng.'
  ],
  [
    'Hạt gì rơi từ bầu trời xuống làm ướt mái nhà nhưng chẳng ai đem gieo xuống đất để mọc thành cây được?',
    'Hạt mưa rào',
    ['Hạt đậu xanh', 'Hạt ngô nếp', 'Hạt lúa giống'],
    '"Hạt mưa" là giọt nước rơi từ đám mây xuống chứ không phải hạt giống thực vật.'
  ],
  [
    'Con gì có hai cái càng to khỏe, tám cái chân nhỏ mà lúc nào đi dạo trên bãi cát cũng bò ngang?',
    'Con cua biển',
    ['Con ốc hương', 'Con sao biển', 'Con cá ngựa'],
    'Cấu tạo khớp chân đặc biệt khiến loài cua luôn di chuyển sang ngang.'
  ],
  [
    'Cái gì chỉ có một chân đứng yên ở ngã tư đường mà có tới ba con mắt xanh, đỏ, vàng điều khiển xe cộ?',
    'Cột đèn giao thông',
    ['Biển chỉ dẫn tên phố', 'Trạm chờ xe buýt', 'Lan can thành cầu'],
    'Cột đèn tín hiệu giao thông có một trụ đứng và ba bóng đèn màu đỏ, vàng, xanh.'
  ],
  [
    'Cái gì khi em cười với nó thì nó cười lại với em, khi em nhăn mặt thì nó cũng nhăn mặt theo ngay?',
    'Tấm gương soi',
    ['Bức tranh tường', 'Khung cửa gỗ', 'Tấm rèm vải'],
    'Gương phẳng phản chiếu nguyên vẹn biểu cảm của người đứng trước gương.'
  ],
  [
    'Một con mèo trèo lên cây cau cao 4 mét để trốn chó, hỏi khi tụt xuống đất bằng đường cũ nó phải tụt bao nhiêu mét?',
    'Đúng 4 mét',
    ['Đúng 8 mét', 'Đúng 2 mét', 'Đúng 6 mét'],
    'Leo lên độ cao 4 mét thì khi tụt trở xuống mặt đất theo thân cây cũng đi đúng quãng đường 4 mét.'
  ],
  [
    'Mẹ có 6 chiếc kẹo chia đều cho 3 anh em, sau đó mẹ ăn 1 chiếc kẹo khác trong hộp. Mỗi anh em nhận được mấy chiếc?',
    'Đúng 2 chiếc',
    ['Đúng 1 chiếc', 'Đúng 3 chiếc', 'Đúng 5 chiếc'],
    '6 chiếc chia đều cho 3 anh em thì mỗi người được 6 : 3 = 2 chiếc; việc mẹ ăn chiếc khác trong hộp không ảnh hưởng.'
  ],
  [
    'Bác tài xế lái một chiếc xe tải nặng 5 tấn đi qua cây cầu gỗ giới hạn tải trọng 4 tấn mà cầu không hề gãy. Vì sao?',
    'Bác tài xế đi bộ qua cầu',
    ['Chiếc xe tải tự bay qua suối', 'Cây cầu tự dài gấp đôi', 'Xe tải biến thành thuyền'],
    'Đề nói "bác tài xế" đi qua cầu chứ bác không lái chiếc xe tải 5 tấn lên cầu!'
  ],
  [
    'Nếu em ném một viên đá màu trắng xuống mặt nước Biển Đỏ thì viên đá sẽ trở nên thế nào?',
    'Viên đá bị ướt',
    ['Biến thành màu đỏ tươi', 'Nổi bồng bềnh trên sóng', 'Tan hết như viên đường'],
    'Biển Đỏ vẫn là nước biển thông thường (không phải thùng sơn đỏ), nên viên đá ném xuống chỉ bị ướt và chìm!'
  ],
  [
    'Trong năm dương lịch, có bao nhiêu tháng có đúng 30 ngày?',
    '4 tháng trong năm',
    ['5 tháng trong năm', '6 tháng trong năm', '7 tháng trong năm'],
    'Đề hỏi "có ĐÚNG 30 ngày" (không phải "ít nhất 30 ngày"): chỉ có 4 tháng là tháng 4, tháng 6, tháng 9 và tháng 11!'
  ],
  [
    'Cái gì người ta chỉ dùng sau khi đã đập vỡ lớp vỏ bên ngoài của nó?',
    'Quả trứng gà',
    ['Quả bóng chuyền', 'Chiếc bát sứ', 'Chiếc ấm trà'],
    'Muốn nấu ăn với trứng gà, ta phải đập vỡ vỏ trứng để lấy lòng đỏ và lòng trắng bên trong.'
  ],
  [
    'Con vật nào mang tiếng là "cá" nhưng lại là thú có vú thở bằng phổi và phải ngoi lên mặt biển phun nước?',
    'Con cá voi xanh',
    ['Con cá chép vàng', 'Con cá trích biển', 'Con cá rô đồng'],
    'Cá voi (và cá heo) thuộc lớp Thú sống ở biển, hô hấp bằng phổi chứ không thở bằng mang như cá.'
  ],
  [
    'Cái gì không bao giờ đặt câu hỏi nhưng lúc nào có tiếng chuông reo người ta cũng phải bấm nút "trả lời"?',
    'Chiếc điện thoại',
    ['Chiếc đồng hồ cát', 'Chiếc đèn bàn học', 'Chiếc quạt trần'],
    'Khi điện thoại đổ chuông, ta thường nói "trả lời điện thoại" dù bản thân chiếc máy không tự đặt câu hỏi.'
  ],
  [
    'Trên bàn có 4 ngọn nến đang cháy sáng. Gió thổi qua làm tắt mất 1 ngọn nến, sau đó không ai chạm vào. Sáng hôm sau trên bàn còn lại mấy cây nến?',
    'Còn 1 cây nến',
    ['Còn 3 cây nến', 'Còn 4 cây nến', 'Không còn cây nào'],
    '3 ngọn nến không tắt đã cháy hết sạch sáp suốt đêm; chỉ riêng 1 cây bị gió thổi tắt sớm là còn nguyên trên bàn!'
  ],
  [
    'Cầu gì rực rỡ bảy màu hiện lên trên bầu trời sau cơn mưa rào nhưng không một chiếc xe nào đi qua được?',
    'Cầu vồng sau mưa',
    ['Cầu treo dây cáp', 'Cầu phao qua suối', 'Cầu vòm bằng đá'],
    'Cầu vồng là hiện tượng tán sắc ánh sáng mặt trời qua giọt nước mưa chứ không phải cây cầu vật lí.'
  ],
  [
    'Con gì có cánh mỏng trong suốt, hễ bay là là sát mặt sân thì trời sắp mưa, bay cao thì trời nắng?',
    'Con chuồn chuồn',
    ['Con bọ rùa đỏ', 'Con sâu đo xanh', 'Con kiến ba khoang'],
    'Theo kinh nghiệm dân gian: "Chuồn chuồn bay thấp thì mưa, bay cao thì nắng, bay vừa thì râm."'
  ],
  [
    'Từ tiếng Việt nào để nguyên là đồ vật bắc qua sông cho xe chạy, bỏ dấu huyền đi lại thành dụng cụ thả xuống nước bắt cá?',
    'Cầu và Câu',
    ['Đò và Đo', 'Bè và Be', 'Phà và Pha'],
    '"Cầu" là công trình bắc qua sông, bỏ dấu huyền thành "Câu" (cần câu, câu cá).'
  ],
  [
    'Từ tiếng Việt nào để nguyên là chất lỏng trắng ngọt nuôi lớn em bé, đổi dấu ngã thành dấu hỏi lại thành hành động khắc phục chỗ hỏng của cây cầu?',
    'Sữa và Sửa',
    ['Nước và Nướng', 'Đường và Đưởng', 'Bánh và Bảnh'],
    '"Sữa" đổi dấu ngã thành dấu hỏi được từ "Sửa" (sửa cầu, sửa chữa).'
  ],
  [
    'Theo câu đồng dao quen thuộc "O tròn như quả trứng gà", chữ cái tiếng Việt nào được miêu tả là "đội mũ" chóp nhọn trên đầu?',
    'Chữ cái Ô',
    ['Chữ cái Ơ', 'Chữ cái Ă', 'Chữ cái U'],
    'Theo câu đồng dao Tiểu học: "O tròn như quả trứng gà, Ô thì đội mũ, Ơ thời thêm râu."'
  ],
  [
    'Nhà Nam có 4 anh chị em gồm: anh Hai, chị Ba, chị Tư. Hỏi người em út thứ tư trong nhà tên là gì?',
    'Tên là Nam',
    ['Tên là Năm', 'Tên là Út', 'Tên là Sáu'],
    'Đề bài đã giới thiệu ngay từ đầu "Nhà Nam có 4 anh chị em" nên người thứ tư chính là Nam!'
  ],
  [
    'Một chiếc thuyền gỗ neo trên bến cảng có sức chứa tối đa 15 người. Lúc này đã có 15 người ngồi trên thuyền, một chú mèo nhỏ nhảy thêm xuống thuyền thì thuyền có chìm ngay không?',
    'Thuyền vẫn nổi an toàn',
    ['Thuyền chìm ngay lập tức', 'Thuyền lật úp tại chỗ', 'Thuyền gãy làm đôi'],
    'Giới hạn 15 người luôn có hệ số an toàn theo tải trọng trung bình hàng chục kg/người; một chú mèo nhỏ nặng 1–2 kg không làm chìm thuyền!'
  ],
  [
    'Bác bảo vệ kể rằng: "Đêm qua đang trực gác tỉnh táo, tôi nằm mơ thấy cơn bão làm trôi chiếc xuồng ở bến sau!". Câu kể của bác có điểm nào vô lí?',
    'Đang thức tỉnh táo thì không thể nằm mơ',
    ['Ban đêm trên đảo không bao giờ có bão', 'Chiếc xuồng gỗ không thể nổi trên nước', 'Bến sau không được phép buộc dây xuồng'],
    'Đã nói "đang trực gác tỉnh táo" (không ngủ) thì không thể đồng thời "nằm mơ" được!'
  ],
  [
    'Hai người cha và hai người con cùng ra bến đảo câu cá, mỗi người câu được đúng 1 con cá mang về mà trong giỏ tổng cộng chỉ có 3 con cá. Vì sao?',
    'Đó là ông nội, bố và cháu trai',
    ['Một con cá tự biến thành nước', 'Một người không cầm cần câu', 'Giỏ cá bị thủng rơi mất cá'],
    'Ông nội, bố và con trai chỉ có 3 người nhưng vừa có đủ 2 người cha (ông và bố) vừa có đủ 2 người con (bố và cháu)!'
  ],
  [
    'Cái gì càng chứa nhiều lỗ thủng khắp mình thì lại càng giữ được nhiều nước bên trong?',
    'Miếng bọt biển rửa bát',
    ['Chiếc cốc thủy tinh', 'Chiếc xô bằng nhựa', 'Chiếc nồi bằng nhôm'],
    'Miếng mút bọt biển có hàng nghìn lỗ xốp li ti tạo lực mao dẫn thấm giữ nước rất tốt.'
  ],
  [
    'Thứ gì em có thể "giữ" bằng lời hứa với bạn bè nhưng lại không thể cầm nắm bằng bàn tay hay cất vào chiếc hộp gỗ?',
    'Giữ lời hứa',
    ['Giữ chìa khóa', 'Giữ quyển vở', 'Giữ chiếc bút'],
    '"Giữ lời hứa" là giữ uy tín tinh thần chứ không phải đồ vật hữu hình cất vào hộp được.'
  ],
  [
    'Con vật nào lúc mới nở sống hoàn toàn dưới nước thở bằng mang và có đuôi bơi như cá, khi lớn lên lại rụng đuôi mọc bốn chân nhảy lên bờ?',
    'Con nòng nọc hóa ếch',
    ['Con cá vàng cảnh', 'Con rùa núi đá', 'Con chim bói cá'],
    'Ấu trùng của ếch là nòng nọc sống dưới nước, sau quá trình biến thái sẽ rụng đuôi, mọc chân thành ếch.'
  ],
  [
    'Trên bản đồ giấy tỉ lệ thu nhỏ, nơi nào có sông sâu biển rộng mà không hề có một giọt nước ướt nào, có rừng rậm mà chẳng có chiếc lá nào?',
    'Tấm bản đồ địa lí',
    ['Ống nhòm hàng hải', 'Chiếc la bàn từ', 'Quả cầu pha lê'],
    'Trên bản đồ địa lí có vẽ kí hiệu sông, biển, rừng núi, thành phố nhưng tất cả đều nằm phẳng khô trên mặt giấy.'
  ],
  [
    'Cái gì ban ngày ngủ yên không chớp mắt trên đỉnh mũi đá, đêm xuống mới mở mắt sáng quắc quay vòng dẫn đường cho tàu thuyền?',
    'Ngọn đèn hải đăng',
    ['Cột thu lôi sắt', 'Cánh quạt điện gió', 'Trạm đo lượng mưa'],
    'Ngọn hải đăng bật đèn pha xoay tròn vào ban đêm hoặc khi sương mù để định vị an toàn cho tàu biển.'
  ],
  [
    'Mỗi con gà có 2 chân, mỗi con thỏ có 4 chân. Trong sân có 2 con gà, 1 con thỏ và bạn Minh đang đứng cho chúng ăn. Tổng cộng trên mặt sân có bao nhiêu cái chân?',
    'Tổng cộng 10 cái chân',
    ['Tổng cộng 8 cái chân', 'Tổng cộng 12 cái chân', 'Tổng cộng 6 cái chân'],
    '2 con gà (4 chân) + 1 con thỏ (4 chân) + bạn Minh đứng trong sân (2 chân) = 10 cái chân! Đừng quên đếm chân bạn Minh.'
  ],
  [
    'Nếu hôm qua là ngày thứ Bảy thì ngày mốt (ngày kia, tức hai ngày sau hôm nay) là thứ mấy trong tuần?',
    'Ngày thứ Ba',
    ['Ngày thứ Hai', 'Ngày thứ Tư', 'Ngày Chủ nhật'],
    'Hôm qua thứ Bảy => hôm nay Chủ nhật => ngày mai thứ Hai => ngày mốt là thứ Ba.'
  ],
  [
    'Một chiếc khăn mặt vải bông phơi ngoài nắng gió mất 30 phút thì khô. Nếu phơi 3 chiếc khăn như thế trải rời nhau trên cùng sào phơi rộng thì mất bao lâu?',
    'Mất khoảng 30 phút',
    ['Mất khoảng 90 phút', 'Mất khoảng 60 phút', 'Mất khoảng 15 phút'],
    'Ba chiếc khăn trải rời nhau cùng đón nắng gió song song một lúc nên đều khô sau khoảng 30 phút.'
  ],
  [
    'Cái gì không có miệng, không có lưỡi mà hễ ai cất tiếng gọi từ vách núi bên này nó lại đáp trả y hệt từng chữ từ vách núi bên kia?',
    'Tiếng vang vách núi',
    ['Cơn mưa rào hạ', 'Ánh nắng ban mai', 'Đám mây đầu đèo'],
    'Sóng âm đập vào vách núi đá dội ngược trở lại tai tạo ra hiện tượng tiếng vang lặp lại lời gọi.'
  ],
  [
    'Bánh gì tên nghe rất ngọt ngào nhưng thợ máy lại lắp bằng thép có nhiều răng khớp vào nhau để truyền chuyển động cho cần cẩu?',
    'Bánh răng cơ khí',
    ['Bánh chưng nhân đậu', 'Bánh dẻo trung thu', 'Bánh cốm làng Vòng'],
    'Chi tiết máy hình tròn có khía răng quanh vành gọi là "bánh răng" chứ không phải bánh ăn được.'
  ],
  [
    'Em có một hộp diêm chỉ còn đúng 1 que, bước vào căn lều lạnh có 1 bếp dầu hỏa, 1 cây đèn cầy và 1 bó củi khô. Em phải làm cháy vật nào đầu tiên?',
    'Đốt cháy que diêm',
    ['Đốt cháy cây đèn cầy', 'Đốt cháy bếp dầu hỏa', 'Đốt cháy bó củi khô'],
    'Muốn châm lửa cho bất kì vật nào trong lều, trước hết phải quẹt cho chính que diêm cháy lên đã!'
  ],
  [
    'Con vật nào trên cạn nổi tiếng mang cả "ngôi nhà cứng" trên lưng, hễ gặp nguy hiểm là rụt đầu và bốn chân vào trong trú ẩn?',
    'Con rùa cạn',
    ['Con thỏ trắng', 'Con sóc nâu', 'Con nhím rừng'],
    'Chiếc mai rùa cứng cáp gắn liền cơ thể giống như ngôi nhà bảo vệ chú rùa.'
  ],
  [
    'Quả gì tên gọi gắn với bầu trời đất nước, hình tròn xoay quanh trục nghiêng đặt trên bàn học giúp em tìm vị trí các châu lục?',
    'Quả địa cầu',
    ['Quả cầu mây', 'Quả bóng bàn', 'Quả lắc đồng hồ'],
    'Mô hình thu nhỏ của Trái Đất đặt trên giá xoay trong lớp học Địa lí được gọi là "quả địa cầu".'
  ],
  [
    'Mắt gì không nằm trên khuôn mặt người hay con vật, mà đan đều tăm tắp giúp bác ngư dân giữ cá lại cho nước chảy qua?',
    'Mắt lưới đánh cá',
    ['Mắt kính râm đen', 'Mắt thần cửa gỗ', 'Mắt xích xe đạp'],
    'Các ô trống hình thoi đều nhau trên tấm lưới đánh cá được gọi là "mắt lưới".'
  ],
  [
    'Mũi gì không dùng để thở hay ngửi hương hoa, mà luôn vươn nhọn ra phía trước rẽ sóng đưa con tàu tiến ra khơi?',
    'Mũi tàu thủy',
    ['Mũi kim khâu', 'Mũi giày vải', 'Mũi tên tre'],
    'Phần đầu nhọn phía trước của thân tàu thuyền dùng để rẽ nước giảm lực cản gọi là "mũi tàu".'
  ],
  [
    'Chân gì không biết bước đi một bước nào, nhưng lại đứng vững suốt ngày đêm dưới lòng sông sâu để gánh toàn bộ mặt cầu bên trên?',
    'Chân trụ cầu',
    ['Chân bàn học', 'Chân kiềng bếp', 'Chân máy ảnh'],
    'Hệ thống cọc và trụ bê tông dưới lòng sông nâng đỡ dầm cầu được gọi là "chân cầu / trụ cầu".'
  ],
  [
    'Răng gì không dùng để nhai cơm, xếp thành hai dãy nhỏ xíu trên áo khoác, kéo con trượt một lượt là khép chặt hai vạt áo?',
    'Răng khóa kéo áo',
    ['Răng lược chải đầu', 'Răng bừa ruộng lúa', 'Răng nĩa ăn bánh'],
    'Dây khóa kéo (phéc-mơ-tuya) hoạt động nhờ hai hàng "răng khóa" cài khít xen kẽ nhau khi kéo con trượt.'
  ],
  [
    'Một rổ cam có 8 quả. Em chia cho 8 bạn nhỏ mỗi bạn đúng 1 quả cam, thế mà chia xong nhìn vào rổ vẫn còn nguyên 1 quả cam! Vì sao?',
    'Bạn cuối nhận cả rổ lẫn cam',
    ['Quả cam tự tách làm đôi', 'Một bạn trả lại vỏ cam', 'Em đếm nhầm số bạn nhỏ'],
    '7 bạn đầu cầm quả cam rời, còn bạn thứ 8 được trao luôn chiếc rổ có sẵn quả cam thứ 8 nằm bên trong!'
  ],
  [
    'Từ lúc 7 giờ sáng đến 11 giờ trưa cùng ngày, cây cầu nâng trên đảo mở cho tàu qua 3 lần, mỗi lần mở mất 10 phút. Hỏi từ 7 giờ đến 11 giờ tổng cộng có bao nhiêu giờ đồng hồ trôi qua?',
    'Đúng 4 giờ đồng hồ',
    ['Đúng 3 giờ 30 phút', 'Đúng 4 giờ 30 phút', 'Đúng 3 giờ đồng hồ'],
    'Thời gian trôi từ 7 giờ sáng đến 11 giờ trưa luôn là 11 - 7 = 4 giờ đồng hồ, không phụ thuộc cầu mở mấy lần!'
  ],
  [
    'Chữ số nào khi viết ra giấy rồi xoay ngược tờ giấy 180 độ lại biến thành một chữ số lớn hơn nó đúng 3 đơn vị?',
    'Chữ số 6 thành số 9',
    ['Chữ số 8 thành số 8', 'Chữ số 1 thành số 1', 'Chữ số 0 thành số 0'],
    'Chữ số 6 khi lật ngược 180 độ sẽ thành chữ số 9, và 9 - 6 = 3 đơn vị!'
  ],
  [
    'Trong một đàn chim bồ câu đang đậu trên hai cành cây: nếu 1 con từ cành trên bay xuống cành dưới thì hai cành bằng nhau, còn hiện tại cành trên có 4 con, cành dưới có 2 con. Tổng cả đàn có mấy con?',
    'Có 6 con bồ câu',
    ['Có 8 con bồ câu', 'Có 5 con bồ câu', 'Có 7 con bồ câu'],
    'Đề bài đã cho sẵn cành trên có 4 con và cành dưới có 2 con nên tổng số chim là 4 + 2 = 6 con!'
  ],
  [
    'Loài chim nào có đôi cánh khỏe nhưng không dùng để bay lên trời mà dùng như hai mái chèo bơi lặn cực nhanh dưới làn nước biển lạnh giá Nam Cực?',
    'Chim cánh cụt',
    ['Chim hải âu trắng', 'Chim đà điểu châu Phi', 'Chim công rừng xanh'],
    'Chim cánh cụt tiến hóa đôi cánh thành vây bơi điêu luyện dưới nước lạnh vùng Nam bán cầu.'
  ],
  [
    'Cái gì càng thêm nhiều củi khô vào thì càng lớn mạnh, nhưng hễ đổ cho nó uống một xô nước đầy thì nó tắt ngấm ngay?',
    'Ngọn lửa bếp củi',
    ['Mầm cây non xanh', 'Con cá vàng nhỏ', 'Tảng băng nước đá'],
    'Ngọn lửa cháy lớn khi thêm nhiên liệu (củi khô) nhưng bị dập tắt ngay khi dội nước.'
  ],
  [
    'Khi nào nhìn vào con số 2 trên mặt đồng hồ treo tường mà ta lại đọc đúng là "mười phút"?',
    'Khi kim phút chỉ vào số 2',
    ['Khi kim giờ chỉ vào số 2', 'Khi đồng hồ bị hết pin', 'Khi nhìn đồng hồ qua gương'],
    'Trên mặt đồng hồ kim, mỗi vạch số cách nhau 5 phút nên kim phút chỉ số 2 ứng với 2 × 5 = 10 phút.'
  ],
  [
    'Bác nông dân có 12 con cừu trên đồng cỏ. Cơn mưa giông kéo tới, trừ 9 con kịp chạy vào chuồng gỗ còn lại chạy lạc hết sang sườn đồi bên cạnh. Trong chuồng gỗ lúc ấy có mấy con cừu?',
    'Có 9 con cừu',
    ['Có 3 con cừu', 'Có 12 con cừu', 'Có 21 con cừu'],
    'Cụm từ "trừ 9 con kịp chạy vào chuồng gỗ" cho biết chính xác có 9 con đang ở trong chuồng gỗ!'
  ],
  [
    'Cái gì mỗi sáng đều mọc ở đằng Đông, chiều tối lặn về đằng Tây nhưng chẳng phải cái cây nào dưới đất?',
    'Ông Mặt Trời',
    ['Ngọn gió mùa thu', 'Đám mây mưa đen', 'Con sóng thủy triều'],
    'Do Trái Đất tự quay từ Tây sang Đông nên ta thấy Mặt Trời mọc ở hướng Đông và lặn ở hướng Tây.'
  ],
  [
    'Hoa gì không mọc trên cành cây, không có hương thơm nhưng lại nở bung rực rỡ thành chùm sáng trên bầu trời đêm giao thừa?',
    'Pháo hoa đêm hội',
    ['Hoa hướng dương vàng', 'Hoa phượng vĩ đỏ', 'Hoa quỳnh nở đêm'],
    'Pháo hoa bắn lên bầu trời đêm Tết bung tỏa các tia sáng rực rỡ tựa bông hoa khổng lồ.'
  ],
  [
    'Nhà gì không xây bằng gạch ngói trên mặt đất mà trôi nổi bập bềnh trên mặt vịnh để ngư dân nuôi cá biển?',
    'Nhà bè nuôi cá',
    ['Nhà sàn gỗ núi cao', 'Nhà kính trồng rau', 'Nhà ga xe lửa'],
    'Nhà bè được kết trên hệ thống phao nổi trên mặt vịnh kín gió để sinh hoạt và nuôi trồng thủy sản.'
  ],
  [
    'Vàng gì không cất trong két sắt, không đúc thành nhẫn đeo tay, mà trải khắp cánh đồng mỗi độ mùa gặt tới làm bà con vui sướng?',
    'Màu vàng lúa chín',
    ['Vàng thỏi nguyên chất', 'Lá vàng mùa thu rụng', 'Cát vàng dưới lòng suối'],
    'Cánh đồng lúa chín vàng ươm đem lại ấm no thường được ví von đẹp đẽ là "biển vàng" của quê hương.'
  ],
  [
    'Biển gì nhỏ gọn treo ngay đầu cây cầu mới để nhắc nhở mọi xe cộ đi chậm lại chứ chẳng có con sóng hay con cá nào?',
    'Biển báo giao thông',
    ['Biển Đông rộng lớn', 'Biển Hồ Tây Nguyên', 'Biển mây đỉnh núi'],
    'Từ đồng âm "biển" trong "biển báo giao thông" là tấm bảng chỉ dẫn quy tắc đi đường an toàn.'
  ],
  [
    'Sao gì không lấp lánh trên bầu trời đêm mà nằm dưới đáy biển nông, có năm cánh xòe đều bò chậm trên rạn đá?',
    'Con sao biển',
    ['Ngôi sao Bắc Đẩu', 'Ngôi sao chổi sáng', 'Đèn ông sao giấy'],
    'Sao biển là loài động vật da gai sống dưới biển có hình dáng năm cánh giống ngôi sao.'
  ],
  [
    'Ngựa gì nhỏ xíu không bao giờ chạy trên thảo nguyên cỏ xanh, mà bơi thẳng đứng bằng chiếc đuôi cong bám vào rặng san hô dưới biển?',
    'Con cá ngựa',
    ['Con ngựa vằn', 'Con ngựa gỗ', 'Con hà mã'],
    'Cá ngựa (hải mã) là loài cá biển có phần đầu trông giống đầu ngựa và bơi thẳng đứng dưới nước.'
  ],
  [
    'Áo gì không may bằng vải bông hay sợi len, mà mặc vào giúp người đi thuyền luôn nổi an toàn trên mặt sóng?',
    'Chiếc áo phao cứu sinh',
    ['Chiếc áo dài lụa', 'Chiếc áo sơ mi trắng', 'Chiếc áo len cổ lọ'],
    'Áo phao chứa vật liệu xốp nhẹ tạo lực đẩy nổi giúp đảm bảo an toàn khi đi tàu thuyền trên sông biển.'
  ],
  [
    'Cây gì đứng thẳng bên vệ đường quốc lộ, không ra hoa kết trái mà trên thân ghi con số cho tài xế biết còn bao xa tới bến cảng?',
    'Cột cây số đường bộ',
    ['Cây phượng vĩ đỏ', 'Cây bàng sân trường', 'Cây dừa ven biển'],
    'Cột mốc báo khoảng cách ki-lô-mét dọc bên đường trong tiếng Việt được gọi thân thuộc là "cột cây số".'
  ],
  [
    'Lá gì không mọc từ cành cây, làm bằng vải bạt dày đón gió biển căng phồng đẩy con thuyền lướt sóng ra khơi?',
    'Lá buồm thuyền biển',
    ['Lá sen mặt hồ', 'Lá cọ xòe tròn', 'Lá chuối gói bánh'],
    'Cách gọi chuyển nghĩa "lá buồm" (cánh buồm) chỉ tấm vải lớn lắp trên cột thuyền để đón sức gió.'
  ],
  [
    'Tay gì không có năm ngón cầm bút, gắn trên trục vô lăng buồng lái giúp bác thuyền trưởng điều khiển hướng con tàu?',
    'Tay lái con tàu',
    ['Tay áo khoác gió', 'Tay vịn cầu thang', 'Tay nắm ngăn kéo'],
    'Bộ phận điều khiển hướng chuyển động của tàu thuyền, xe cộ được gọi là "tay lái".'
  ]
]

export const questions: readonly Question[] = buildDoMeoPool('easy', easyItems, 64)
