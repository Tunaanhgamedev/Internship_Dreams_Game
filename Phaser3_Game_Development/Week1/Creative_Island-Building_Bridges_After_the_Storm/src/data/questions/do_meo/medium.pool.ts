import { buildDoMeoPool, type DoMeoTuple } from './helpers'
import type { Question } from '../types'

const mediumItems: readonly DoMeoTuple[] = [
  [
    'Dọc theo một bên lan can cây cầu dài 20 m, đội thợ cắm các lá cờ trang trí cách đều nhau 4 m, tính cả hai đầu cầu đều có cờ. Hỏi một bên lan can đó có tất cả bao nhiêu lá cờ?',
    'Có 6 lá cờ',
    ['Có 5 lá cờ', 'Có 4 lá cờ', 'Có 7 lá cờ'],
    'Đoạn 20 m chia cách 4 m được 20 : 4 = 5 khoảng; vì cắm cả hai đầu cầu nên số cờ là 5 + 1 = 6 lá cờ.'
  ],
  [
    'Quanh một hồ nước hình tròn chu vi 30 m trên đảo, người ta trồng các cây dừa cảnh cách đều nhau 5 m. Hỏi quanh hồ có tất cả bao nhiêu cây dừa?',
    'Có 6 cây dừa',
    ['Có 7 cây dừa', 'Có 5 cây dừa', 'Có 8 cây dừa'],
    'Trên đường tròn khép kín, điểm đầu trùng điểm cuối nên số cây đúng bằng số khoảng: 30 : 5 = 6 cây!'
  ],
  [
    'Một con ếch ở dưới đáy giếng sâu 7 m. Mỗi buổi sáng ếch nhảy lên được 3 m, nhưng ban đêm trơn nên tụt xuống 2 m. Hỏi đến ngày thứ mấy con ếch nhảy lên tới miệng giếng?',
    'Ngày thứ 5',
    ['Ngày thứ 7', 'Ngày thứ 6', 'Ngày thứ 4'],
    'Sau 4 ngày đêm đầy đủ, ếch ở độ cao 4 × (3 - 2) = 4 m. Sáng ngày thứ 5 ếch nhảy thêm 3 m đạt 4 + 3 = 7 m thoát khỏi giếng!'
  ],
  [
    'Rán một chiếc bánh đa cá trên chảo nhỏ phải rán chín cả 2 mặt, mỗi mặt mất 2 phút, mà chảo mỗi lần chỉ đặt vừa tối đa 2 chiếc bánh. Hỏi cần ít nhất bao nhiêu phút để rán chín cả 3 chiếc bánh?',
    'Ít nhất 6 phút',
    ['Ít nhất 8 phút', 'Ít nhất 12 phút', 'Ít nhất 4 phút'],
    'Lượt 1 (2 phút): rán mặt A của bánh 1 & 2. Lượt 2 (2 phút): lật mặt B bánh 1, lấy bánh 2 ra đặt mặt A bánh 3 vào. Lượt 3 (2 phút): rán mặt B của bánh 2 & 3. Tổng 6 phút!'
  ],
  [
    'Bốn bạn Tuấn, Hùng, Dũng, Minh thi giải cờ vua. Biết Tuấn xếp trên Hùng, Minh xếp dưới Dũng, và Hùng xếp ngay trên Dũng. Ai là người giành giải Nhất?',
    'Bạn Tuấn giải Nhất',
    ['Bạn Hùng giải Nhất', 'Bạn Dũng giải Nhất', 'Bạn Minh giải Nhất'],
    'Thứ tự từ cao xuống thấp là: Tuấn > Hùng > Dũng > Minh, vậy Tuấn đứng đầu giành giải Nhất.'
  ],
  [
    'Em có hai chiếc bình không có vạch chia: một bình 7 lít và một bình 4 lít, nguồn nước suối dồi dào. Cần ít nhất mấy lần đong đầy bình để lấy được đúng 6 lít nước trong bình 7 lít?',
    'Đong đầy 2 lần bình 7 lít',
    ['Không thể đong được 6 lít', 'Đong đầy 5 lần bình 4 lít', 'Chỉ cần đong 1 lần bình 7 lít'],
    'Lần 1: Đầy bình 7L rót sang đầy bình 4L (còn 3L), đổ bỏ bình 4L rồi trút 3L sang bình 4L (bình 4L còn thiếu 1L). Lần 2: Đầy bình 7L rót bù 1L cho đầy bình 4L → trong bình 7L còn đúng 6 lít!'
  ],
  [
    'Một học sinh viết liên tiếp các số tự nhiên từ 1 đến 20 lên bảng. Hỏi bạn ấy đã viết tất cả bao nhiêu chữ số?',
    '31 chữ số',
    ['20 chữ số', '30 chữ số', '29 chữ số'],
    'Từ 1 đến 9 có 9 số (9 chữ số); từ 10 đến 20 có 11 số có hai chữ số (22 chữ số). Tổng = 9 + 22 = 31 chữ số.'
  ],
  [
    'Nhìn qua tấm gương phẳng treo đối diện, em thấy chiếc đồng hồ kim (không ghi chữ số) đang chỉ 3 giờ đúng. Hỏi thực tế đồng hồ đang chỉ mấy giờ?',
    'Đang chỉ 9 giờ đúng',
    ['Đang chỉ 3 giờ đúng', 'Đang chỉ 6 giờ đúng', 'Đang chỉ 12 giờ đúng'],
    'Qua gương phẳng đối xứng trái – phải, tổng giờ nhìn thấy và giờ thực bằng 12 giờ: 12 - 3 = 9 giờ đúng!'
  ],
  [
    'Nhìn qua gương phẳng thấy một chiếc đồng hồ kim không ghi số chỉ 4 giờ 20 phút. Biết qua gương tổng giờ thực và giờ ảnh bằng 11 giờ 60 phút, hỏi đồng hồ thực đang chỉ mấy giờ?',
    '7 giờ 40 phút',
    ['8 giờ 40 phút', '7 giờ 20 phút', '8 giờ 20 phút'],
    'Lấy 11 giờ 60 phút trừ đi 4 giờ 20 phút ta được chính xác 7 giờ 40 phút!'
  ],
  [
    'Năm nay tổng số tuổi của hai chị em Lan là 18 tuổi. Hỏi sau 4 năm nữa, tổng số tuổi của hai chị em Lan là bao nhiêu?',
    'Tổng là 26 tuổi',
    ['Tổng là 22 tuổi', 'Tổng là 24 tuổi', 'Tổng là 30 tuổi'],
    'Sau 4 năm nữa, mỗi người đều tăng thêm 4 tuổi nên tổng số tuổi của cả hai chị em tăng thêm 4 + 4 = 8 tuổi: 18 + 8 = 26 tuổi!'
  ],
  [
    'Có một thanh gỗ dài 12 m. Mỗi phút bác thợ mộc cưa đứt rời được một đoạn dài 2 m. Hỏi bác mất tất cả bao nhiêu phút để cưa hết thanh gỗ đó thành các đoạn 2 m?',
    'Mất đúng 5 phút',
    ['Mất đúng 6 phút', 'Mất đúng 4 phút', 'Mất đúng 7 phút'],
    'Thanh gỗ 12 m chia thành 6 đoạn 2 m. Để cắt thành 6 đoạn rời chỉ cần cưa 5 nhát (nhát thứ 5 tự tách đôi 2 đoạn cuối), mỗi nhát 1 phút nên mất 5 phút!'
  ],
  [
    'Trong hộp tối có 6 đôi găng tay len giống hệt nhau về kiểu dáng màu xanh (gồm 6 chiếc tay trái và 6 chiếc tay phải rời nhau). Không nhìn vào hộp, cần lấy ra ít nhất bao nhiêu chiếc để chắc chắn ghép được 1 đôi găng đeo đúng hai bàn tay trái – phải?',
    'Ít nhất 7 chiếc',
    ['Ít nhất 2 chiếc', 'Ít nhất 3 chiếc', 'Ít nhất 6 chiếc'],
    'Khác với bít tất (hai chân giống nhau), găng tay phân biệt tay trái và tay phải! Trường hợp xấu nhất 6 chiếc đầu toàn là găng tay trái; chiếc thứ 7 chắc chắn là tay phải để ghép đủ 1 đôi!'
  ],
  [
    'Trong giỏ kín có 4 quả táo đỏ, 5 quả táo xanh và 6 quả táo vàng. Không nhìn vào giỏ, phải lấy ra ít nhất bao nhiêu quả để chắc chắn trong số lấy ra có ĐỦ CẢ 3 MÀU táo?',
    'Ít nhất 12 quả',
    ['Ít nhất 4 quả', 'Ít nhất 10 quả', 'Ít nhất 11 quả'],
    'Trường hợp xấu nhất ta bốc hết toàn bộ hai nhóm nhiều nhất trước (6 vàng + 5 xanh = 11 quả mới có 2 màu). Quả thứ 12 chắc chắn là táo đỏ để đủ cả 3 màu!'
  ],
  [
    'Một cửa hàng trên đảo khuyến mãi: cứ gom đủ 3 vỏ chai thủy tinh rỗng thì đổi miễn phí được 1 chai nước trái cây mới. Bạn Hải mua 9 chai nước trái cây. Hỏi Hải uống được tối đa bao nhiêu chai (tính cả các chai đổi thêm)?',
    'Uống tối đa 13 chai',
    ['Uống tối đa 12 chai', 'Uống tối đa 14 chai', 'Uống tối đa 11 chai'],
    'Uống 9 chai đầu có 9 vỏ → đổi được 3 chai mới (tổng 12). Uống hết 3 chai đó lại có 3 vỏ → đổi thêm được 1 chai nữa là 13 chai (còn 1 vỏ không đủ đổi)!'
  ],
  [
    'Một đoàn thám hiểm gồm 7 thành viên gặp nhau tại trạm hải đăng, ai cũng đập tay chúc mừng với từng người còn lại đúng 1 lần. Có tất cả bao nhiêu cái đập tay?',
    '21 cái đập tay',
    ['14 cái đập tay', '42 cái đập tay', '28 cái đập tay'],
    'Mỗi người đập tay với 6 người kia, chia đôi vì mỗi cặp tính 1 lần: 7 × 6 : 2 = 21 cái đập tay.'
  ],
  [
    'Hai bạn An và Bình đứng trong một hàng dọc mua vé qua phà. An đếm thấy trước mặt mình có 5 người; Bình đếm thấy sau lưng mình có 4 người, và An đứng ngay sát trước mặt Bình. Cả hàng có bao nhiêu người?',
    'Cả hàng 11 người',
    ['Cả hàng 10 người', 'Cả hàng 9 người', 'Cả hàng 12 người'],
    'Trước An có 5 người → An đứng thứ 6. An đứng ngay trước Bình → Bình đứng thứ 7. Sau Bình còn 4 người → tổng cả hàng là 7 + 4 = 11 người!'
  ],
  [
    'Ngược lại, cũng trong một hàng dọc khác, An đứng thứ 6 tính từ đầu hàng xuống, Bình đứng thứ 6 tính từ cuối hàng lên, và giữa An với Bình có đúng 2 bạn. Hỏi hàng đó có ÍT NHẤT bao nhiêu người?',
    'Ít nhất 8 người',
    ['Ít nhất 14 người', 'Ít nhất 12 người', 'Ít nhất 10 người'],
    'Để tổng số người ít nhất thì Bình vượt lên đứng phía trước An (hai phần đếm chồng lên nhau): Bình đứng vị trí thứ 3 từ đầu hàng, giữa có vị trí 4 và 5, An đứng thứ 6, sau An thêm 2 người (vị trí 7, 8) để Bình là thứ 6 từ dưới lên (8,7,6,5,4,3) → chỉ có 8 người!'
  ],
  [
    'Một trang sách mở ra có tích của hai số trang liền kề nhau bằng 132. Hỏi tổng của hai số trang sách đó bằng bao nhiêu?',
    'Tổng bằng 23',
    ['Tổng bằng 21', 'Tổng bằng 25', 'Tổng bằng 27'],
    'Hai số tự nhiên liên tiếp có tích bằng 132 là 11 và 12 (vì 11 × 12 = 132). Tổng hai số trang là 11 + 12 = 23.'
  ],
  [
    'Tìm số tiếp theo hợp quy luật nhất của dãy số: 2, 3, 5, 9, 17, ...',
    'Số tiếp theo là 33',
    ['Số tiếp theo là 31', 'Số tiếp theo là 25', 'Số tiếp theo là 34'],
    'Hiệu giữa hai số liên tiếp lần lượt nhân đôi: +1, +2, +4, +8, nên bước tiếp theo cộng 16: 17 + 16 = 33.'
  ],
  [
    'Tìm số còn thiếu hợp quy luật của dãy số: 1, 8, 27, 64, ...',
    'Số tiếp theo là 125',
    ['Số tiếp theo là 100', 'Số tiếp theo là 81', 'Số tiếp theo là 128'],
    'Đây là dãy lập phương các số tự nhiên liên tiếp: 1³, 2³, 3³, 4³, nên số tiếp theo là 5³ = 125.'
  ],
  [
    'Bốn chiếc bánh trung thu nặng bằng nhau và thêm một quả cân 100 g đặt ở đĩa trái thì vừa thăng bằng với hai chiếc bánh như thế và một quả cân 500 g ở đĩa phải. Mỗi chiếc bánh nặng bao nhiêu gam?',
    'Nặng 200 gam',
    ['Nặng 150 gam', 'Nặng 250 gam', 'Nặng 300 gam'],
    'Bớt ở cả hai đĩa cân đi 2 chiếc bánh và 100 g: còn lại 2 chiếc bánh nặng bằng 500 - 100 = 400 g => mỗi chiếc bánh nặng 200 g.'
  ],
  [
    'Một người thợ mộc ghép các que diêm bằng nhau nối tiếp thành một hàng các hình vuông liền cạnh nhau (hình vuông sau chung 1 cạnh đứng với hình vuông trước). Để tạo ra 10 hình vuông thẳng hàng như vậy cần bao nhiêu que diêm?',
    'Cần 31 que diêm',
    ['Cần 40 que diêm', 'Cần 30 que diêm', 'Cần 34 que diêm'],
    'Hình vuông đầu tiên cần 4 que; 9 hình vuông tiếp theo mỗi hình chỉ cần ghép thêm 3 que mới: 4 + 9 × 3 = 31 que diêm.'
  ],
  [
    'Trên mặt một tờ giấy phẳng, kẻ 3 đường thẳng phân biệt cắt nhau từng đôi một và không đồng quy tại một điểm. Chúng chia tờ giấy thành tối đa bao nhiêu miền riêng biệt?',
    'Tối đa 7 miền',
    ['Tối đa 6 miền', 'Tối đa 8 miền', 'Tối đa 5 miền'],
    '1 đường chia 2 miền; đường 2 cắt đường 1 thêm 2 miền (=4); đường 3 cắt cả hai đường trước thêm 3 miền: 1 + 1 + 2 + 3 = 7 miền.'
  ],
  [
    'Ba nhát cắt thẳng bằng dao qua một chiếc bánh kem tròn phẳng (không xê dịch các miếng bánh giữa chừng) có thể chia mặt bánh thành tối đa bao nhiêu phần?',
    'Tối đa 7 phần',
    ['Tối đa 6 phần', 'Tối đa 8 phần', 'Tối đa 9 phần'],
    'Trên mặt phẳng 2 chiều (chỉ cắt từ trên xuống, không cắt ngang chiều dày), 3 đường thẳng cắt nhau đôi một không đồng quy chia bánh thành tối đa 1 + (1+2+3) = 7 phần!'
  ],
  [
    'Còn nếu dùng 3 nhát cắt thẳng trong không gian 3 chiều (2 nhát vuông góc từ trên xuống chia tư và 1 nhát cắt ngang giữa thân bánh) qua một khối đậu phụ hình lập phương, ta thu được tối đa mấy miếng nhỏ?',
    'Tối đa 8 miếng',
    ['Tối đa 6 miếng', 'Tối đa 7 miếng', 'Tối đa 9 miếng'],
    'Mỗi nhát cắt đi qua cả 3 chiều không gian chia đôi toàn bộ các phần hiện có: 2 × 2 × 2 = 8 miếng nhỏ!'
  ],
  [
    'Một bể cá cảnh có 10 con cá vàng đang bơi. Không may có 2 con bị ngạt, nhưng chẳng ai vớt ra khỏi bể, rồi bác chủ thả thêm 3 con ốc nhỏ làm sạch rêu vào bể. Hỏi lúc đó bên trong bể có bao nhiêu con cá?',
    'Vẫn có 10 con cá',
    ['Chỉ còn 8 con cá', 'Có tất cả 11 con cá', 'Có tất cả 13 con cá'],
    '2 con cá bị ngạt chưa vớt ra nên vẫn nằm trong bể (8 sống + 2 ngạt = 10 con cá); còn 3 con thả thêm là ốc chứ không phải cá!'
  ],
  [
    'Ba chú mèo cùng rình bắt chuột: 3 chú mèo bắt được 3 con chuột trong đúng 3 phút. Với tốc độ không đổi đó, cần bao nhiêu chú mèo để bắt được 30 con chuột trong vòng 30 phút?',
    'Chỉ cần 3 chú mèo',
    ['Cần 30 chú mèo', 'Cần 10 chú mèo', 'Cần 9 chú mèo'],
    'Trong 3 phút, 3 chú mèo bắt được 3 chuột => cứ mỗi 3 phút cả nhóm 3 chú mèo bắt thêm 3 chuột. Trong 30 phút (gấp 10 lần thời gian), chính 3 chú mèo đó bắt được 3 × 10 = 30 con chuột!'
  ],
  [
    'Trên bàn có 5 đồng xu xếp hàng ngang đang có 3 đồng mặt Sấp và 2 đồng mặt Ngửa. Nếu mỗi lượt bắt buộc phải lật đồng thời đúng 2 đồng xu bất kì, có thể làm cho cả 5 đồng xu cùng trở thành mặt Ngửa (0 đồng mặt Sấp) được không?',
    'Không thể làm được',
    ['Làm được sau 2 lượt', 'Làm được sau 3 lượt', 'Làm được sau 5 lượt'],
    'Mỗi lần lật 2 đồng xu, số đồng mặt Sấp chỉ thay đổi +2, 0 hoặc -2 nên tính chẵn – lẻ của số mặt Sấp luôn bất biến. Ban đầu có 3 Sấp (lẻ) nên không bao giờ đưa về 0 Sấp (chẵn) được!'
  ],
  [
    'Ngược lại, nếu trên bàn có 4 đồng xu đang ở trạng thái: Sấp – Ngửa – Sấp – Ngửa, và mỗi lượt được lật đồng thời 2 đồng xu cạnh nhau, cần ít nhất mấy lượt để cả 4 đồng xu đều ra mặt Ngửa?',
    'Cần ít nhất 2 lượt',
    ['Cần ít nhất 1 lượt', 'Cần ít nhất 3 lượt', 'Không thể làm được'],
    'Lượt 1: lật cặp xu thứ 2 và thứ 3 (Ngửa – Sấp thành Sấp – Ngửa) ta được dãy Sấp – Sấp – Ngửa – Ngửa. Lượt 2: lật cặp xu thứ 1 và thứ 2 ta được Ngửa – Ngửa – Ngửa – Ngửa!'
  ],
  [
    'Một đoàn tàu hàng dài 200 m chạy đều với vận tốc 20 m/s đi qua một cây cầu sắt dài 400 m. Tính từ lúc đầu tàu vừa chạm mố cầu bên này đến lúc toa cuối cùng rời hẳn mố cầu bên kia mất bao nhiêu giây?',
    'Mất đúng 30 giây',
    ['Mất đúng 20 giây', 'Mất đúng 10 giây', 'Mất đúng 25 giây'],
    'Để toa cuối rời hẳn cầu, đầu tàu phải đi hết chiều dài cầu cộng thêm chính chiều dài đoàn tàu: (400 + 200) : 20 = 30 giây!'
  ],
  [
    'Hai bạn cùng khởi hành một lúc đi bộ vòng quanh bờ hồ dài 600 m từ cùng một vạch xuất phát nhưng đi NGƯỢC CHIỀU nhau với tốc độ 60 m/phút và 40 m/phút. Sau mấy phút hai bạn gặp lại nhau lần đầu?',
    'Sau đúng 6 phút',
    ['Sau đúng 10 phút', 'Sau đúng 15 phút', 'Sau đúng 12 phút'],
    'Đi ngược chiều quanh hồ khép kín, tổng quãng đường hai bạn đi được đến lúc gặp nhau đúng bằng 1 vòng hồ: 600 : (60 + 40) = 6 phút.'
  ],
  [
    'Một tháng nào đó trong năm có tới 5 ngày Chủ nhật, trong đó có đúng 3 ngày Chủ nhật rơi vào ngày chẵn. Hỏi ngày 15 của tháng đó là thứ mấy?',
    'Là ngày thứ Bảy',
    ['Là ngày Chủ nhật', 'Là ngày thứ Sáu', 'Là ngày thứ Hai'],
    'Các ngày Chủ nhật liên tiếp cách nhau 7 ngày nên luân phiên Chẵn – Lẻ. Để có 3 Chủ nhật chẵn trong 5 Chủ nhật thì thứ tự phải là Chẵn – Lẻ – Chẵn – Lẻ – Chẵn, chỉ có bộ ngày (2, 9, 16, 23, 30)! Ngày 16 là Chủ nhật nên ngày 15 là thứ Bảy!'
  ],
  [
    'Từ các chữ số 0, 2, 5 có thể lập được tất cả bao nhiêu số tự nhiên có BA chữ số khác nhau?',
    'Lập được 4 số',
    ['Lập được 6 số', 'Lập được 3 số', 'Lập được 5 số'],
    'Chữ số hàng trăm không thể bằng 0 nên chỉ có 2 cách chọn (2 hoặc 5); hai chữ số còn lại hoán vị có 2 cách: 2 × 2 = 4 số (205, 250, 502, 520).'
  ],
  [
    'Trong các số từ 1 đến 50, có bao nhiêu số vừa chia hết cho 2 vừa chia hết cho 3?',
    'Có tất cả 8 số',
    ['Có tất cả 16 số', 'Có tất cả 9 số', 'Có tất cả 10 số'],
    'Số vừa chia hết cho 2 vừa chia hết cho 3 là bội của 6: 6, 12, 18, 24, 30, 36, 42, 48 — có đúng 8 số.'
  ],
  [
    'Một giỏ trứng gà có số trứng ít hơn 30 quả. Khi xếp vào các vỉ 4 quả thì thừa 1 quả, xếp vào vỉ 5 quả cũng thừa 1 quả (và giỏ có nhiều hơn 5 quả). Trong giỏ có bao nhiêu quả trứng?',
    'Có 21 quả trứng',
    ['Có 16 quả trứng', 'Có 25 quả trứng', 'Có 26 quả trứng'],
    'Bớt đi 1 quả thì số trứng chia hết cho cả 4 và 5 (là bội của 20). Dưới 30 quả chỉ có 20 + 1 = 21 quả trứng!'
  ],
  [
    'Ba người bạn An, Bình, Chi mỗi người yêu thích đúng một môn học khác nhau: Toán, Tiếng Việt, Mĩ thuật. Biết An không thích Toán, Bình không thích Toán và cũng không thích Mĩ thuật. Hỏi Chi thích môn nào?',
    'Chi thích môn Toán',
    ['Chi thích Tiếng Việt', 'Chi thích Mĩ thuật', 'Không xác định được'],
    'Bình không thích Toán và Mĩ thuật => Bình thích Tiếng Việt. Cả An và Bình đều không thích Toán => Chi chắc chắn thích môn Toán (và An thích Mĩ thuật).'
  ],
  [
    'Một con thuyền máy xuôi dòng từ bến A đến bến B với tốc độ 20 km/h, rồi ngược dòng từ B về A với tốc độ 12 km/h (nước chảy đều). Vận tốc của dòng nước là bao nhiêu?',
    'Dòng nước 4 km/h',
    ['Dòng nước 8 km/h', 'Dòng nước 6 km/h', 'Dòng nước 16 km/h'],
    'Vận tốc xuôi trừ vận tốc ngược bằng 2 lần vận tốc dòng nước: (20 - 12) : 2 = 4 km/h.'
  ],
  [
    'Bác thợ hàn có 4 đoạn xích ngắn, mỗi đoạn gồm 3 mắt xích nối với nhau. Bác muốn nối cả 4 đoạn thành một sợi xích thẳng dài gồm 12 mắt. Nếu mở 1 mắt xích rồi hàn khép lại tốn 1 lần rèn, bác chỉ cần tối thiểu mấy lần rèn?',
    'Chỉ cần 3 lần rèn',
    ['Phải cần 4 lần rèn', 'Chỉ cần 2 lần rèn', 'Phải cần 5 lần rèn'],
    'Tháo tung cả 3 mắt xích của riêng ĐOẠN THỨ NHẤT ra làm 3 vòng nối rời, rồi dùng đúng 3 vòng đó móc nối 3 đoạn còn lại với nhau — chỉ tốn 3 lần mở và hàn!'
  ],
  [
    'Có một tờ giấy A4 mỏng dày 0,1 mm. Giả sử tờ giấy đủ rộng để gấp đôi liên tiếp 10 lần, độ dày của tập giấy sau lần gấp thứ 10 sẽ xấp xỉ bao nhiêu?',
    'Khoảng hơn 10 cm',
    ['Khoảng đúng 1 mm', 'Khoảng đúng 1 cm', 'Khoảng hơn 10 m'],
    'Sau 10 lần gấp đôi, số lớp giấy là 2¹⁰ = 1 024 lớp. Độ dày = 1 024 × 0,1 mm = 102,4 mm ≈ 10,24 cm!'
  ],
  [
    'Một chiếc cân đĩa thăng bằng có 1 viên gạch ở đĩa trái; đĩa phải đặt nửa viên gạch giống hệt thế kèm quả cân 1 kg thì hai bên cân bằng. Hỏi một viên gạch nguyên nặng bao nhiêu ki-lô-gam?',
    'Nặng đúng 2 kg',
    ['Nặng đúng 1,5 kg', 'Nặng đúng 1 kg', 'Nặng đúng 3 kg'],
    'Bớt nửa viên gạch ở cả hai bên đĩa cân: nửa viên gạch còn lại bên trái nặng đúng bằng quả cân 1 kg => cả viên gạch nặng 2 kg!'
  ],
  [
    'Một cuốn sách truyện thiếu nhi được đánh số trang bắt đầu từ trang 1 đến hết trang 60. Nếu xé rời tờ giấy có chứa trang số 17 ra khỏi gáy sách thì trang nằm ở mặt sau của đúng tờ giấy ấy mang số mấy?',
    'Mang trang số 18',
    ['Mang trang số 16', 'Mang trang số 43', 'Mang trang số 44'],
    'Theo quy tắc in sách chuẩn đánh số từ trang 1 (mặt lẻ ở bên phải, mặt sau là số chẵn kế tiếp): tờ bắt đầu bằng trang lẻ 17 luôn có mặt sau là trang chẵn 18!'
  ],
  [
    'Trong phòng đọc thư viện có một số bàn dài. Nếu mỗi bàn xếp 4 bạn ngồi thì còn 3 bạn chưa có chỗ; nếu mỗi bàn xếp 5 bạn ngồi thì lại vừa khít không thừa chỗ nào. Phòng đọc có bao nhiêu bạn học sinh?',
    'Có 15 bạn học sinh',
    ['Có 12 bạn học sinh', 'Có 19 bạn học sinh', 'Có 20 bạn học sinh'],
    'Tăng từ 4 lên 5 bạn/bàn giúp xếp thêm được đúng 3 bạn đang đứng => có 3 chiếc bàn! Số học sinh là 3 × 5 = 15 bạn (kiểm tra: 3 × 4 + 3 = 15).'
  ],
  [
    'Một đàn vịt trời đang bay, bỗng gặp một con vịt khác bay ngược chiều kêu lên: "Chào trăm bạn!". Con vịt đầu đàn đáp: "Chúng tôi không đủ một trăm đâu: phải thêm cả đàn chúng tôi nữa, thêm một nửa đàn, thêm một phần tư đàn và thêm cả bạn nữa mới tròn 100!". Đàn vịt có bao nhiêu con?',
    'Đàn có 36 con vịt',
    ['Đàn có 40 con vịt', 'Đàn có 32 con vịt', 'Đàn có 48 con vịt'],
    'Bớt 1 con vịt khách đi còn 99 con ứng với (1 + 1 + 1/2 + 1/4) = 11/4 đàn. Vậy số vịt của đàn là 99 : (11/4) = 36 con!'
  ],
  [
    'Hai ngọn nến dài bằng nhau nhưng làm bằng hai loại sáp khác nhau: nến A cháy hết trong 4 giờ, nến B cháy hết trong 2 giờ. Thắp cả hai ngọn nến cùng một lúc, sau bao lâu thì phần còn lại của nến A cao gấp đôi phần còn lại của nến B?',
    'Sau 1 giờ 20 phút',
    ['Sau đúng 1 giờ chẵn', 'Sau 1 giờ 30 phút', 'Sau đúng 45 phút'],
    'Sau t giờ: chiều cao còn lại của A là (1 - t/4), của B là (1 - t/2). Giải 1 - t/4 = 2(1 - t/2) => 3t/4 = 1 => t = 4/3 giờ = 1 giờ 20 phút!'
  ],
  [
    'Mỗi sáng bác đưa thư đi qua 4 hòn đảo nhỏ A, B, C, D nối với nhau bằng các cây cầu: từ A có 2 cầu sang B, từ B có 3 cầu sang C, từ C có 2 cầu sang D. Bác có tất cả bao nhiêu cách chọn lộ trình đi một mạch từ A qua B, C tới D?',
    'Có tất cả 12 cách',
    ['Có tất cả 7 cách', 'Có tất cả 9 cách', 'Có tất cả 10 cách'],
    'Theo quy tắc nhân các chặng độc lập nối tiếp: 2 × 3 × 2 = 12 lộ trình khác nhau.'
  ],
  [
    'Một hình chữ nhật có chu vi 20 cm. Nếu tăng chiều dài thêm 2 cm và giảm chiều rộng đi 2 cm thì diện tích hình chữ nhật mới thay đổi thế nào so với hình ban đầu (biết ban đầu chiều dài lớn hơn chiều rộng)?',
    'Diện tích luôn giảm đi',
    ['Diện tích giữ nguyên', 'Diện tích luôn tăng lên', 'Tăng thêm đúng 4 cm²'],
    'Gọi hai cạnh là a > b. Diện tích mới (a + 2)(b - 2) = ab - 2(a - b) - 4, luôn NHỎ HƠN ab một lượng là 2(a - b) + 4!'
  ],
  [
    'Một khối gỗ hình lập phương cạnh 4 dm (ghép từ 64 khối lập phương nhỏ cạnh 1 dm) được quét sơn xanh kín cả 6 mặt ngoài. Hỏi có bao nhiêu khối nhỏ chỉ bị dính sơn ở ĐÚNG 1 MẶT?',
    'Có 24 khối nhỏ',
    ['Có 16 khối nhỏ', 'Có 8 khối nhỏ', 'Có 32 khối nhỏ'],
    'Trên mỗi mặt 4×4 có phần lõi giữa 2×2 = 4 khối không chạm cạnh nên chỉ sơn 1 mặt. Cả 6 mặt có 6 × 4 = 24 khối!'
  ],
  [
    'Cũng khối gỗ lập phương 4×4×4 sơn kín 6 mặt ngoài ở trên, có bao nhiêu khối nhỏ cạnh 1 dm nằm khuất bên trong KHÔNG dính sơn mặt nào?',
    'Có 8 khối bên trong',
    ['Có 1 khối bên trong', 'Có 4 khối bên trong', 'Có 16 khối bên trong'],
    'Bóc bỏ lớp vỏ dày 1 khối ở hai đầu mỗi chiều (4 - 2 = 2), phần lõi không dính sơn là khối 2×2×2 = 8 khối nhỏ!'
  ],
  [
    'Trong một chiếc túi có 3 tấm thẻ: Thẻ 1 hai mặt đều màu Đỏ; Thẻ 2 hai mặt đều màu Xanh; Thẻ 3 một mặt Đỏ một mặt Xanh. Rút ngẫu nhiên 1 thẻ đặt nằm lên bàn, thấy mặt ngửa lên có màu Đỏ. Khả năng mặt úp bên dưới cũng màu Đỏ là bao nhiêu?',
    'Bằng 2 phần 3',
    ['Bằng 1 phần 2', 'Bằng 1 phần 3', 'Bằng 3 phần 4'],
    'Có 3 mặt Đỏ đồng khả năng đang ngửa lên (2 mặt của Thẻ Đỏ-Đỏ và 1 mặt của Thẻ Đỏ-Xanh). Trong 2 trên 3 trường hợp đó ta đang nhìn vào Thẻ Đỏ-Đỏ nên mặt dưới cũng Đỏ với xác suất 2/3!'
  ],
  [
    'Một con vi khuẩn cứ sau mỗi 20 phút lại phân đôi một lần (1 thành 2, 2 thành 4...). Lúc 8 giờ 00 sáng đặt 1 con vào ống nghiệm thì đến 10 giờ 00 sáng ống nghiệm vừa đầy. Nếu ban đầu lúc 8 giờ 00 đặt sẵn 2 con vi khuẩn như thế vào ống thì ống đầy lúc mấy giờ?',
    'Đầy lúc 9 giờ 40 phút',
    ['Đầy lúc 9 giờ 00 phút', 'Đầy lúc 9 giờ 20 phút', 'Đầy lúc 9 giờ 30 phút'],
    'Bắt đầu từ 2 con nghĩa là tiết kiệm được đúng 1 chu kì phân đôi đầu tiên (từ 1 thành 2 mất 20 phút) => đầy sớm hơn 20 phút là lúc 9 giờ 40 phút!'
  ],
  [
    'Một người đi chợ mua một con gà giá 150 nghìn đồng, đưa cho bác bán hàng tờ 200 nghìn đồng. Bác bán hàng sang tiệm bên đổi lấy tiền lẻ rồi thối lại cho khách 50 nghìn. Lát sau chủ tiệm bên phát hiện tờ 200 nghìn là tiền đồ chơi in nhầm nên bác bán hàng phải đền lại 200 nghìn thật. Bác bán hàng thực chất bị thiệt tổng cộng bao nhiêu (gồm giá con gà và tiền mặt)?',
    'Thiệt 200 nghìn đồng',
    ['Thiệt 400 nghìn đồng', 'Thiệt 350 nghìn đồng', 'Thiệt 250 nghìn đồng'],
    'Tiệm bên đổi tiền hòa vốn (đưa 200k lẻ, nhận lại 200k đền). Chỉ có vị khách cầm đi 1 con gà (150k) + 50k tiền thối = tổng thiệt hại của bác bán hàng đúng bằng 200 nghìn đồng!'
  ],
  [
    'Có 5 chiếc hộp xếp nối nhau đánh số 1, 2, 3, 4, 5. Một chú sóc trốn trong một hộp và mỗi đêm bắt buộc phải nhảy sang một hộp sát cạnh nó. Làm sao mở kiểm tra mỗi sáng chỉ 1 hộp mà chắc chắn bắt gặp chú sóc trong không quá 6 sáng?',
    'Kiểm tra dãy 2, 3, 4, 4, 3, 2',
    ['Kiểm tra hộp 3 suốt 6 sáng', 'Kiểm tra dãy 1, 2, 3, 4, 5, 1', 'Không thể chắc chắn gặp được'],
    'Nếu sáng đầu sóc ở vị trí chẵn (2 hoặc 4), dãy 2 → 3 → 4 sẽ chặn bắt được trong 3 sáng đầu; nếu ban đầu sóc ở vị trí lẻ (1, 3, 5), đến sáng thứ 4 sóc ở vị trí chẵn và dãy lùi 4 → 3 → 2 chắc chắn bắt kịp!'
  ],
  [
    'Một giải cờ tướng có các đấu thủ thi đấu vòng tròn 1 lượt (ai cũng gặp mỗi người còn lại đúng 1 ván), ban tổ chức đếm được tổng cộng đúng 28 ván cờ đã diễn ra. Hỏi giải đấu có bao nhiêu đấu thủ tham gia?',
    'Có 8 đấu thủ',
    ['Có 7 đấu thủ', 'Có 9 đấu thủ', 'Có 14 đấu thủ'],
    'Số ván đấu là n × (n - 1) : 2 = 28 => n × (n - 1) = 56 = 8 × 7, vậy có đúng 8 đấu thủ!'
  ],
  [
    'Chữ số tận cùng (hàng đơn vị) của hiệu hai tích: (1 × 3 × 5 × 7 × 9) − (2 × 4 × 6 × 8) bằng bao nhiêu?',
    'Chữ số tận cùng là 1',
    ['Chữ số tận cùng là 5', 'Chữ số tận cùng là 3', 'Chữ số tận cùng là 9'],
    'Tích các số lẻ có thừa số 5 nên tận cùng bằng 5 (945); tích 2 × 4 × 6 × 8 = 384 tận cùng bằng 4. Hiệu 945 - 384 = 561 có chữ số tận cùng bằng 5 - 4 = 1!'
  ],
  [
    'Trên đảo có một giống cây lạ: cứ mỗi cành lớn mọc ra 4 cành nhỡ, mỗi cành nhỡ mọc ra 4 cành nhỏ, không còn cành nào khác. Đếm tổng cộng cả cành lớn, cành nhỡ và cành nhỏ trên cây có 42 cành. Hỏi cây có mấy cành lớn?',
    'Có 2 cành lớn',
    ['Có 3 cành lớn', 'Có 4 cành lớn', 'Có 6 cành lớn'],
    'Mỗi cụm tính từ 1 cành lớn gồm: 1 cành lớn + 4 cành nhỡ + 16 cành nhỏ = 21 cành. Tổng có 42 cành nên số cành lớn là 42 : 21 = 2 cành!'
  ],
  [
    'Bốn chiếc cân lò xo cùng chỉ số tổng khi cân từng cặp ba túi gạo A, B, C như sau: A + B = 15 kg, B + C = 17 kg, C + A = 16 kg. Hỏi cả ba túi gạo A + B + C nặng tổng cộng bao nhiêu ki-lô-gam?',
    'Nặng tổng 24 kg',
    ['Nặng tổng 48 kg', 'Nặng tổng 22 kg', 'Nặng tổng 26 kg'],
    'Cộng ba kết quả cân lại thì mỗi túi xuất hiện đúng 2 lần: 2(A + B + C) = 15 + 17 + 16 = 48 kg => A + B + C = 24 kg!'
  ],
  [
    'Một số tự nhiên có hai chữ số, biết rằng nếu viết thêm chữ số 3 vào bên trái số đó thì được số mới gấp 7 lần số ban đầu. Số có hai chữ số ban đầu là số nào?',
    'Số ban đầu là 50',
    ['Số ban đầu là 45', 'Số ban đầu là 60', 'Số ban đầu là 35'],
    'Viết thêm chữ số 3 vào bên trái số có hai chữ số tức là cộng thêm 300: 300 + x = 7x => 6x = 300 => x = 50 (kiểm tra: 350 = 7 × 50)!'
  ],
  [
    'Trong một phòng họp có 10 người. Một số người bắt tay làm quen với nhau (không ai tự bắt tay mình). Khẳng định nào dưới đây LUÔN ĐÚNG trong mọi trường hợp?',
    'Luôn có ít nhất 2 người có cùng số cái bắt tay',
    ['Tất cả mọi người đều có số cái bắt tay khác nhau', 'Tổng số lượt người được bắt tay luôn là một số lẻ', 'Chắc chắn có 1 người bắt tay với cả 9 người kia'],
    'Nếu có người bắt tay 0 lần thì không ai bắt tay đủ 9 lần => số cái bắt tay mỗi người chỉ nhận tối đa 9 giá trị (0..8 hoặc 1..9). Có 10 người nên theo nguyên lí Dirichlet chắc chắn có ít nhất 2 người bằng số lần bắt tay!'
  ],
  [
    'Từ một tờ bìa hình chữ nhật kích thước 8 cm × 18 cm, bác thợ mộc muốn cắt thành ĐÚNG 2 MẢNH rồi ghép khít lại thành một hình vuông mà không thừa mẩu nào. Cạnh của hình vuông ghép được dài bao nhiêu?',
    'Cạnh hình vuông 12 cm',
    ['Cạnh hình vuông 13 cm', 'Cạnh hình vuông 10 cm', 'Cạnh hình vuông 14 cm'],
    'Tổng diện tích không đổi bằng 8 × 18 = 144 cm² (và cắt kiểu bậc thang 2 bậc cao 4 cm, ngang 6 cm ghép khít hoàn hảo), nên cạnh hình vuông là √144 = 12 cm!'
  ],
  [
    'Bác thuyền trưởng hỏi tuổi cậu thủy thủ trẻ. Cậu cười đáp: "Lấy tuổi cháu 3 năm sau nhân với 3, rồi trừ đi 3 lần tuổi cháu của 3 năm trước thì ra đúng tuổi cháu hiện nay!". Cậu thủy thủ hiện bao nhiêu tuổi?',
    'Hiện nay 18 tuổi',
    ['Hiện nay 15 tuổi', 'Hiện nay 21 tuổi', 'Hiện nay 24 tuổi'],
    'Gọi tuổi hiện nay là x: 3(x + 3) - 3(x - 3) = (3x + 9) - (3x - 9) = 18! Biểu thức triệt tiêu x và cho ngay đáp số 18 tuổi!'
  ],
  [
    'Hai chiếc đồng hồ cát loại 7 phút và loại 4 phút được dùng để canh đúng 9 phút luộc măng rừng. Cách canh nào dưới đây cho kết quả CHÍNH XÁC 9 phút ngay từ lúc bắt đầu lật đồng hồ?',
    'Lật cả hai; phút 4 lật lại đồng hồ 4; phút 7 lật lại đồng hồ 7; khi đồng hồ 4 hết ở phút 8 thì lật ngược đồng hồ 7 đang chảy được 1 phút lại',
    ['Lật đồng hồ 7 phút chảy hết rồi lật tiếp đồng hồ 4 phút chảy hết là được đúng 9 phút', 'Lật đồng hồ 4 phút hai lần liên tiếp rồi đếm nhẩm thêm sáu mươi giây bằng miệng', 'Không thể dùng đồng hồ cát 7 phút và 4 phút để đo chính xác khoảng thời gian 9 phút'],
    'Ở phút 7 đồng hồ 7 vừa hết được lật lại, còn đồng hồ 4 (đã lật ở phút 4) còn 1 phút. Đúng phút 8 đồng hồ 4 hết, lúc này đồng hồ 7 vừa chảy xuống dưới đúng 1 phút cát → lật ngược đồng hồ 7 cho phần 1 phút ấy chảy về mất 1 phút nữa: 8 + 1 = 9 phút!'
  ],
  [
    'Trong các phân số 11/13, 15/17, 19/21 và 23/25, không cần quy đồng mẫu số phức tạp, bằng nhận xét phần bù tới 1 ta biết ngay phân số nào LỚN NHẤT?',
    'Phân số 23/25 lớn nhất',
    ['Phân số 11/13 lớn nhất', 'Phân số 15/17 lớn nhất', 'Phân số 19/21 lớn nhất'],
    'Cả bốn phân số đều thiếu 2 phần đơn vị nữa thì bằng 1 (phần bù lần lượt là 2/13, 2/17, 2/21, 2/25). Vì 2/25 nhỏ nhất nên 1 - 2/25 = 23/25 là lớn nhất!'
  ],
  [
    'Một chú kiến bò từ đỉnh A ở góc dưới mặt trước của chiếc hộp lập phương cạnh 10 cm sang đỉnh đối diện xa nhất G ở góc trên mặt sau bằng cách bò dọc trên bề mặt ngoài vỏ hộp. Để đường đi ngắn nhất, kiến nên bò qua mấy mặt hộp và bình phương quãng đường ngắn nhất đó là bao nhiêu?',
    'Qua 2 mặt, bình phương là 500 cm²',
    ['Qua 3 mặt, bình phương là 300 cm²', 'Qua 2 mặt, bình phương là 400 cm²', 'Qua 2 mặt, bình phương là 600 cm²'],
    'Trải phẳng 2 mặt hộp liền kề thành hình chữ nhật có chiều dài 20 cm và chiều rộng 10 cm, đường đi ngắn nhất là đường chéo: d² = 20² + 10² = 400 + 100 = 500 cm²!'
  ],
  [
    'Một đoàn du khách có 25 người nói được tiếng Anh, 18 người nói được tiếng Pháp, 5 người nói được cả hai thứ tiếng trên và ai trong đoàn cũng nói được ít nhất một trong hai thứ tiếng ấy. Đoàn du khách có tất cả bao nhiêu người?',
    'Đoàn có 38 người',
    ['Đoàn có 43 người', 'Đoàn có 48 người', 'Đoàn có 33 người'],
    'Theo quy tắc bù trừ tập hợp: lấy tổng hai nhóm trừ đi phần giao bị tính hai lần: 25 + 18 - 5 = 38 người.'
  ],
  [
    'Cho ba tấm thẻ chữ số rời: thẻ [1], thẻ [2] và thẻ [6]. Nếu được phép xoay ngược tấm thẻ [6] để biến thành chữ số [9], số tự nhiên lớn nhất có ba chữ số ghép được từ ba tấm thẻ đó là số nào?',
    'Số lớn nhất là 921',
    ['Số lớn nhất là 621', 'Số lớn nhất là 912', 'Số lớn nhất là 612'],
    'Xoay ngược tấm thẻ [6] thành chữ số [9], rồi xếp các chữ số giảm dần từ hàng trăm xuống hàng đơn vị ta được số lớn nhất là 921!'
  ],
  [
    'Một chiếc thang gỗ có 15 bậc đánh số từ 1 (dưới cùng) đến 15 (trên cùng). Bác thợ sơn đang đứng ở bậc chính giữa của chiếc thang. Bác leo lên 3 bậc, tụt xuống 5 bậc, rồi leo tiếp 9 bậc thì chạm đúng bậc trên cùng. Kiểm tra xem bậc chính giữa ban đầu là bậc số mấy?',
    'Đứng ở bậc số 8',
    ['Đứng ở bậc số 7', 'Đứng ở bậc số 9', 'Đứng ở bậc số 6'],
    'Thang 15 bậc có bậc chính giữa là (15 + 1) : 2 = bậc số 8 (kiểm tra: 8 + 3 - 5 + 9 = 15, chạm đúng bậc trên cùng!).'
  ],
  [
    'Có 16 que diêm xếp thành 5 hình vuông rời nhau thì thiếu diêm, nhưng người ta đã xếp được 5 hình vuông bằng nhau liền nhau kiểu chữ thập (1 hình ở tâm và 4 hình xung quanh chung cạnh với tâm). Hình chữ thập 5 ô vuông đó thực chất dùng bao nhiêu que diêm?',
    'Dùng 16 que diêm',
    ['Dùng 20 que diêm', 'Dùng 15 que diêm', 'Dùng 17 que diêm'],
    'Ô vuông chính giữa dùng 4 que; mỗi ô trong 4 ô xung quanh gắn vào 1 cạnh của ô tâm nên chỉ cần thêm 3 que mới: 4 + 4 × 3 = 16 que diêm!'
  ],
  [
    'Hai bố con thi đếm bước chân dọc bờ kè dài 60 m. Cứ mỗi bước chân của bố dài 60 cm, còn mỗi bước chân của con dài 40 cm (cùng xuất phát sát vạch số 0). Hỏi tính cả vạch xuất phát và vạch đích 60 m, có tất cả bao nhiêu vị trí dấu chân hai bố con trùng khít lên nhau?',
    'Có 51 vị trí trùng nhau',
    ['Có 50 vị trí trùng nhau', 'Có 100 vị trí trùng nhau', 'Có 49 vị trí trùng nhau'],
    'BCNN(60, 40) = 120 cm = 1,2 m. Trên đoạn 60 m có 60 : 1,2 = 50 khoảng trùng nhau; tính cả vạch xuất phát 0 m là 50 + 1 = 51 vị trí!'
  ],
  [
    'Trong một rổ có cả cam và quýt, tổng cộng 20 quả. Biết rằng nếu lấy bất kì 12 quả nào từ rổ ra thì trong 12 quả đó cũng luôn có ít nhất 1 quả cam. Hỏi trong rổ có ÍT NHẤT bao nhiêu quả cam?',
    'Ít nhất 9 quả cam',
    ['Ít nhất 8 quả cam', 'Ít nhất 12 quả cam', 'Ít nhất 11 quả cam'],
    'Để bốc 12 quả bất kì luôn dính cam thì tổng số quýt tối đa chỉ được là 11 quả (vì nếu có 12 quả quýt sẽ có trường hợp bốc toàn quýt!). Vậy số cam ít nhất là 20 - 11 = 9 quả!'
  ],
  [
    'Một chiếc cân đĩa bị lệch cánh tay đòn nên không chính xác, nhưng bác chủ tiệm vẫn cân đúng 2 kg đường cho khách bằng cách: lần 1 đặt quả cân 1 kg bên trái đong túi đường 1 bên phải; lần 2 đặt quả cân 1 kg bên phải đong túi đường 2 bên trái rồi gộp hai túi lại? Thực tế tổng hai túi đường đó so với 2 kg thật như thế nào?',
    'Nặng hơn 2 kg thật',
    ['Bằng đúng 2 kg thật', 'Nhẹ hơn 2 kg thật', 'Bằng đúng 1,5 kg thật'],
    'Gọi tỉ số hai cánh tay đòn là k ≠ 1 (k > 0): lần 1 được k (kg), lần 2 được 1/k (kg). Theo bất đẳng thức Cauchy với k ≠ 1: k + 1/k > 2 nên khách luôn nhận được NHIỀU HƠN 2 kg!'
  ],
  [
    'Một tờ lịch treo tường tháng 8 (có 31 ngày) có tổng các số ngày của cả 4 ngày thứ Tư trong tháng bằng 66. Hỏi ngày mùng 1 tháng 8 năm đó là thứ mấy?',
    'Là ngày thứ Năm',
    ['Là ngày thứ Tư', 'Là ngày thứ Ba', 'Là ngày thứ Sáu'],
    'Gọi ngày thứ Tư đầu tiên là x, bốn ngày thứ Tư là x, x+7, x+14, x+21 => tổng 4x + 42 = 66 => 4x = 24 => x = 6 (ngày 6/8 là thứ Tư, còn ngày 6+28=34 > 31 nên tháng đúng có 4 thứ Tư). Suy ngược từ 6/8 là thứ Tư: 5/8 thứ Ba, 4/8 thứ Hai, 3/8 Chủ nhật, 2/8 thứ Bảy, 1/8 là thứ Năm!'
  ],
  [
    'Có 6 chiếc thẻ ghi lần lượt các chữ số 1, 2, 3, 4, 5, 6. Cần rút ra ít nhất bao nhiêu chiếc thẻ (không nhìn) để chắc chắn tổng các số trên các thẻ rút ra lớn hơn hoặc bằng 10?',
    'Ít nhất 4 chiếc thẻ',
    ['Ít nhất 3 chiếc thẻ', 'Ít nhất 5 chiếc thẻ', 'Ít nhất 2 chiếc thẻ'],
    'Trường hợp xấu nhất rút 3 thẻ nhỏ nhất chỉ được 1 + 2 + 3 = 6 < 10; nhưng khi rút 4 thẻ thì tổng nhỏ nhất có thể là 1 + 2 + 3 + 4 = 10 ≥ 10 (luôn đạt)!'
  ],
  [
    'Bốn chiếc thuyền câu A, B, C, D cập bến lần lượt ở 4 thời điểm khác nhau. Biết A không về cuối cùng; B về sớm hơn C nhưng muộn hơn D; và D không phải thuyền về đầu tiên. Hỏi thuyền nào cập bến ĐẦU TIÊN?',
    'Thuyền A về đầu tiên',
    ['Thuyền D về đầu tiên', 'Thuyền B về đầu tiên', 'Thuyền C về đầu tiên'],
    'Từ giả thiết có thứ tự D → B → C (3 vị trí). Vì D không về đầu tiên nên D đứng thứ 2, B thứ 3, C thứ 4; vị trí đầu tiên còn lại chắc chắn thuộc về thuyền A!'
  ],
  [
    'Một số có ba chữ số tận cùng bằng chữ số 4. Nếu chuyển chữ số 4 ở hàng đơn vị đó lên đầu (hàng trăm) và giữ nguyên thứ tự hai chữ số kia thì được số mới lớn hơn số cũ 189 đơn vị. Số ban đầu là số nào?',
    'Số ban đầu là 234',
    ['Số ban đầu là 214', 'Số ban đầu là 324', 'Số ban đầu là 154'],
    'Gọi hai chữ số đầu là N (từ 10 đến 99), số cũ là 10N + 4 và số mới là 400 + N. Ta có (400 + N) - (10N + 4) = 189 => 396 - 9N = 189 => 9N = 207 => N = 23. Vậy số ban đầu là 234 (kiểm tra: 423 - 234 = 189)!'
  ],
  [
    'Một hộp gỗ không nắp được đóng từ các tấm ván dày 1 cm, đo kích thước PHỦ BÌ bên ngoài là dài 12 cm, rộng 10 cm và cao 6 cm. Hỏi dung tích lòng hộp chứa được bên trong là bao nhiêu cm³?',
    'Dung tích 400 cm³',
    ['Dung tích 720 cm³', 'Dung tích 320 cm³', 'Dung tích 480 cm³'],
    'Chiều dài và chiều rộng lòng hộp trừ đi 2 vách hai bên: 12 - 2 = 10 cm và 10 - 2 = 8 cm. Vì hộp không nắp nên chiều cao chỉ trừ 1 tấm đáy: 6 - 1 = 5 cm. Dung tích = 10 × 8 × 5 = 400 cm³!'
  ],
  [
    'Từ 1 giờ trưa đến 5 giờ chiều cùng ngày, một chiếc đồng hồ quả lắc cứ đúng mỗi giờ tròn (1 giờ, 2 giờ, 3 giờ, 4 giờ, 5 giờ) lại gõ số tiếng chuông đúng bằng số giờ lúc đó (không gõ ở nửa giờ). Tổng cộng đồng hồ đã gõ bao nhiêu tiếng chuông?',
    'Gõ tất cả 15 tiếng',
    ['Gõ tất cả 14 tiếng', 'Gõ tất cả 12 tiếng', 'Gõ tất cả 10 tiếng'],
    'Cộng số tiếng chuông từ mốc 1 giờ đến mốc 5 giờ: 1 + 2 + 3 + 4 + 5 = 15 tiếng chuông.'
  ],
  [
    'Một đội gồm 12 học sinh xếp thành 1 hàng ngang rồi điểm số 1, 2, 1, 2... từ trái sang phải; các bạn số 2 bước ra khỏi hàng. Những bạn số 1 còn lại dồn sát lại và tiếp tục điểm 1, 2, 1, 2... từ trái sang phải rồi các bạn số 2 lại bước ra, cứ lặp lại cho đến khi chỉ còn đúng 1 bạn duy nhất trên sân. Bạn còn lại cuối cùng ban đầu đứng ở vị trí số mấy tính từ bên trái?',
    'Vị trí số 1 đầu hàng',
    ['Vị trí số 8 trong hàng', 'Vị trí số 12 cuối hàng', 'Vị trí số 7 trong hàng'],
    'Mỗi lượt điểm 1, 2 loại các vị trí chẵn nên bạn đứng đầu hàng bên trái (vị trí số 1) luôn luôn điểm số "1" ở mọi vòng và trụ lại đến cuối cùng!'
  ],
  [
    'Ngược lại với câu trên: vẫn 12 bạn xếp hàng ngang điểm 1, 2, 1, 2... từ trái sang phải, nhưng mỗi vòng các bạn điểm SỐ 1 bước ra ngoài, chỉ giữ lại các bạn điểm SỐ 2 để xếp tiếp vòng sau! Hỏi bạn trụ lại cuối cùng ban đầu đứng ở vị trí số mấy tính từ trái sang?',
    'Đứng ở vị trí số 8',
    ['Đứng ở vị trí số 12', 'Đứng ở vị trí số 6', 'Đứng ở vị trí số 10'],
    'Vòng 1 giữ các vị trí bội của 2: {2, 4, 6, 8, 10, 12}. Vòng 2 giữ vị trí chẵn của dãy đó (bội của 4): {4, 8, 12}. Vòng 3 giữ vị trí thứ hai của {4, 8, 12} (lũy thừa lớn nhất của 2 không vượt quá 12 là 2³ = 8): chính là bạn ở vị trí số 8!'
  ],
  [
    'Hai anh em chia nhau 15 viên bi sao cho số bi của anh nhiều hơn số bi của em, nhưng số bi của anh không vượt quá gấp đôi số bi của em. Có tất cả bao nhiêu cách chia số lượng bi thỏa mãn điều kiện đó?',
    'Có đúng 3 cách chia',
    ['Có đúng 2 cách chia', 'Có đúng 4 cách chia', 'Có đúng 5 cách chia'],
    'Gọi số bi của em là x thì số bi của anh là 15 - x. Điều kiện: x < 15 - x ≤ 2x <=> 2x < 15 và 3x ≥ 15 <=> 5 ≤ x ≤ 7. Vậy em nhận 5, 6 hoặc 7 viên (anh nhận 10, 9 hoặc 8 viên) — có đúng 3 cách!'
  ],
  [
    'Trong các số tự nhiên từ 100 đến 999 (tất cả các số có ba chữ số), có bao nhiêu số đọc xuôi từ trái sang phải hay đọc ngược từ phải sang trái đều giống hệt nhau (số đối xứng)?',
    'Có tất cả 90 số',
    ['Có tất cả 81 số', 'Có tất cả 100 số', 'Có tất cả 99 số'],
    'Số đối xứng có ba chữ số có dạng aba: chữ số đầu a có 9 cách chọn (1..9, đồng thời quyết định luôn chữ số cuối a), chữ số giữa b có 10 cách chọn (0..9) => 9 × 10 = 90 số!'
  ]
]

export const questions: readonly Question[] = buildDoMeoPool('medium', mediumItems, 64)
