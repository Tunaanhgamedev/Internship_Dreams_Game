import { buildDoMeoPool, type DoMeoTuple } from './helpers'
import type { Question } from '../types'

const hardItems: readonly DoMeoTuple[] = [
  [
    'Trên đảo Hiệp Sĩ và Kẻ Dối Trá (Hiệp sĩ luôn nói thật, Kẻ dối trá luôn nói dối), em gặp hai cư dân An và Bình. An nói: "Ít nhất một trong hai chúng tôi là Kẻ dối trá." Kết luận nào dưới đây CHẮC CHẮN ĐÚNG?',
    'An là Hiệp sĩ, còn Bình là Kẻ dối trá',
    ['Cả An và Bình đều là Hiệp sĩ', 'Cả An và Bình đều là Kẻ dối trá', 'An là Kẻ dối trá, Bình là Hiệp sĩ'],
    'Nếu An là Kẻ dối trá thì câu "ít nhất một người là Kẻ dối trá" lại hóa thành sự thật (mâu thuẫn!). Vậy An buộc phải là Hiệp sĩ (nói thật), suy ra người là Kẻ dối trá chính là Bình!'
  ],
  [
    'Cũng trên hòn đảo đó, cư dân X nói với du khách: "Tôi và anh Y có cùng bản tính (hoặc cùng nói thật, hoặc cùng nói dối)." Dù chưa biết X là ai, chỉ nghe câu này du khách biết chắc chắn bản tính của Y là gì?',
    'Y chắc chắn là Hiệp sĩ nói thật',
    ['Y chắc chắn là Kẻ dối trá', 'X chắc chắn là Hiệp sĩ nói thật', 'Không thể suy ra bản tính của Y'],
    'Xét 2 trường hợp của X: Nếu X nói thật => X và Y cùng nói thật => Y nói thật. Nếu X nói dối => câu "X và Y cùng bản tính" là sai => Y khác X nên Y vẫn là người nói thật!'
  ],
  [
    'Ba cư dân M, N, P trên đảo Thật – Dối đứng cạnh nhau. M nói: "Cả ba chúng tôi đều nói dối." N nói: "Trong ba chúng tôi có đúng một người nói thật." Hỏi ai là người nói thật?',
    'Chỉ riêng N nói thật',
    ['Chỉ riêng P nói thật', 'Cả N và P nói thật', 'Chỉ riêng M nói thật'],
    'M không thể nói thật (vì nếu M thật thì cả 3 không thể đều dối) => M nói dối, tức có ít nhất 1 người nói thật. Nếu N cũng nói dối thì chỉ còn P có thể thật, nhưng nếu chỉ P thật thì câu của N ("có đúng 1 người thật") lại thành đúng (mâu thuẫn!). Vậy N nói thật và M, P nói dối!'
  ],
  [
    'Có 27 viên ngọc trai bề ngoài giống hệt nhau, trong đó có 1 viên ngọc giả nhẹ hơn 26 viên thật. Dùng cân đĩa hai bên không có quả cân, cần tối thiểu bao nhiêu lần cân để CHẮC CHẮN tìm ra viên ngọc giả?',
    'Tối thiểu 3 lần cân',
    ['Tối thiểu 4 lần cân', 'Tối thiểu 2 lần cân', 'Tối thiểu 5 lần cân'],
    'Mỗi lần cân chia tập nghi vấn thành 3 phần đều nhau: 27 → 9 (lần 1: cân 9 với 9) → 3 (lần 2: cân 3 với 3) → 1 (lần 3: cân 1 với 1). Vì 3³ = 27 nên chỉ cần 3 lần cân!'
  ],
  [
    'Tổng quát bài toán cân ngọc: biết trước có 1 viên giả NHẸ HƠN trong số 80 viên ngọc giống hệt nhau. Với đúng 4 lần cân trên cân đĩa hai bên không quả cân, ta có chắc chắn tìm ra viên giả không?',
    'Chắc chắn tìm ra trong 4 lần cân',
    ['Không thể, cần ít nhất 5 lần cân', 'Không thể, cần ít nhất 6 lần cân', 'Tìm được ngay chỉ với 3 lần cân'],
    'Với k lần cân đĩa (biết trước giả nhẹ hơn), ta phân biệt tối đa 3ᵏ viên. Vì 3⁴ = 81 ≥ 80 (cân lần 1 đặt 27 vs 27, để ngoài 26) nên 4 lần cân chắc chắn tìm ra!'
  ],
  [
    'Trên bàn có 20 viên sỏi. Hai người chơi bốc luân phiên, mỗi lượt được phép bốc 1, 2 hoặc 3 viên sỏi; ai bốc được viên sỏi cuối cùng là người thắng. Người đi trước phải bốc mấy viên ở lượt đầu tiên để nắm chắc phần thắng?',
    'Người đi trước sẽ thua nếu đối thủ chơi chuẩn',
    ['Bốc 1 viên ở lượt đầu tiên', 'Bốc 2 viên ở lượt đầu tiên', 'Bốc 3 viên ở lượt đầu tiên'],
    'Mỗi cặp lượt có thể đưa tổng sỏi giảm đi đúng 1 + 3 = 4 viên. Vì 20 chia hết sẵn cho 4 (20 = 4 × 5), người đi SAU luôn có chiến thuật bốc (4 - k) viên để ăn trọn viên thứ 20!'
  ],
  [
    'Đổi luật một chút cho bàn sỏi 20 viên: mỗi lượt vẫn bốc 1, 2 hoặc 3 viên, nhưng ai phải bốc viên sỏi CUỐI CÙNG sẽ bị THUA (trò chơi Nim ngược). Lần này người đi trước cần bốc mấy viên ở lượt đầu để chắc chắn thắng?',
    'Bốc 3 viên để lại 17 viên',
    ['Bốc 1 viên để lại 19 viên', 'Bốc 2 viên để lại 18 viên', 'Người đi trước vẫn luôn thua'],
    'Để ép đối thủ bốc viên cuối cùng (còn 1 viên), ta cần giữ số sỏi để lại sau lượt mình luôn chia 4 dư 1 (17 → 13 → 9 → 5 → 1). Lượt đầu bốc 20 - 17 = 3 viên là chắc thắng!'
  ],
  [
    'Hai bạn chơi trò bốc sỏi trên đống 30 viên, mỗi lượt được bốc từ 1 đến 4 viên sỏi, ai bốc được viên cuối cùng sẽ thắng. Lượt đầu tiên người đi trước phải bốc mấy viên để nắm chiến thuật tất thắng?',
    'Người đi trước không có nước tất thắng',
    ['Phải bốc đúng 4 viên sỏi', 'Phải bốc đúng 2 viên sỏi', 'Phải bốc đúng 3 viên sỏi'],
    'Chu kì bất biến ở đây là 1 + 4 = 5 viên. Vì 30 chia hết cho 5, bất kì người đi trước bốc k viên (1..4) thì người đi sau chỉ việc bốc (5 - k) viên để giữ bội của 5 đến 0!'
  ],
  [
    'Còn nếu đống sỏi có 33 viên, mỗi lượt được bốc từ 1 đến 4 viên và ai bốc viên cuối cùng sẽ thắng, người đi trước phải bốc mấy viên ngay lượt đầu để chắc chắn thắng?',
    'Bốc đúng 3 viên sỏi',
    ['Bốc đúng 1 viên sỏi', 'Bốc đúng 2 viên sỏi', 'Bốc đúng 4 viên sỏi'],
    'Ta cần để lại bội của 5 cho đối thủ. Vì 33 chia 5 dư 3 nên lượt đầu bốc đúng 3 viên (để lại 30 viên), các lượt sau luôn bốc bù cho đủ 5 là thắng tuyệt đối!'
  ],
  [
    'Một chiếc xe Jeep thám hiểm sa mạc chỉ chở được tối đa lượng xăng đủ chạy 300 km (kể cả bình xăng chính). Tại vạch xuất phát có kho xăng lớn và xe được phép lập các điểm cất giấu xăng dọc đường rồi quay về lấy thêm. Cần tiêu tốn tối thiểu lượng xăng ứng với bao nhiêu km để xe đi sâu vào sa mạc đúng 400 km?',
    'Ứng với 600 km xăng',
    ['Ứng với 500 km xăng', 'Ứng với 700 km xăng', 'Ứng với 900 km xăng'],
    'Chuyến 1: Mang 300 km xăng đi đến mốc 100 km, để lại 100 km xăng ở đó rồi dùng 100 km xăng quay về kho (tốn 300). Chuyến 2: Đổ đầy 300 km xăng chạy tới mốc 100 km (còn 200), nạp 100 km đã giấu cho đầy lại 300 km rồi chạy thẳng thêm 300 km tới mốc 400 km! Tổng đúng 600 km xăng!'
  ],
  [
    'Bốn người thám hiểm qua chiếc cầu treo hẹp ban đêm với 1 đèn pin (mỗi lượt tối đa 2 người cùng qua, tốc độ tính theo người đi chậm hơn, phải có người cầm đèn quay lại). Thời gian qua cầu của 4 người lần lượt là 1 phút, 2 phút, 7 phút và 10 phút. Thời gian ngắn nhất để cả 4 người sang bờ bên kia là bao nhiêu?',
    'Ngắn nhất 17 phút',
    ['Ngắn nhất 19 phút', 'Ngắn nhất 20 phút', 'Ngắn nhất 18 phút'],
    'Nếu để người 1 phút dắt lần lượt tốn 10+1+7+1+2 = 21 phút. Chiến thuật tối ưu: (1,2) sang = 2p; (1) về = 1p; (7,10) cùng sang = 10p; (2) về = 2p; (1,2) sang = 2p. Tổng = 2+1+10+2+2 = 17 phút!'
  ],
  [
    'Khác với cặp số trên, nếu thời gian qua cầu đêm của 4 người lần lượt là 1 phút, 4 phút, 5 phút và 10 phút (vẫn 1 đèn pin, tối đa 2 người/lượt), thời gian NGẮN NHẤT để cả 4 người qua cầu là bao nhiêu?',
    'Ngắn nhất 21 phút',
    ['Ngắn nhất 23 phút', 'Ngắn nhất 20 phút', 'Ngắn nhất 22 phút'],
    'So sánh 2 chiến thuật: Chiến thuật ghép đôi chậm (1,4 sang 4p + 1 về 1p + 5,10 sang 10p + 4 về 4p + 1,4 sang 4p = 23 phút); Chiến thuật người 1 phút dắt từng người: (1,10 sang 10p + 1 về 1p + 1,5 sang 5p + 1 về 1p + 1,4 sang 4p = 21 phút)! Vì 2×4 > 1+5 nên người 1 phút tự dắt nhanh hơn, chỉ mất 21 phút!'
  ],
  [
    'Một bàn cờ hình chữ nhật kích thước 5 × 5 (gồm 25 ô vuông đơn vị) có các ô tô xen kẽ đen – trắng như bàn cờ vua, trong đó 4 ô góc đều màu Đen. Một chú bọ cánh cứng đậu ở mỗi ô vuông. Khi thổi còi, mỗi chú bọ bắt buộc phải bò sang một ô kề cạnh với ô cũ của nó. Sau tiếng còi chắc chắn xảy ra hiện tượng gì?',
    'Ít nhất 1 ô Trắng có từ 2 chú bọ trở lên',
    ['Mỗi ô vuông vẫn có thể chứa đúng 1 chú bọ', 'Ít nhất 1 ô Đen có từ 3 chú bọ trở lên', 'Tất cả 25 chú bọ đều dồn vào các ô màu Đen'],
    'Bàn cờ 5×5 có 13 ô Đen và 12 ô Trắng. Mỗi bước sang ô kề cạnh luôn đổi màu ô, nên cả 13 chú bọ đang ở ô Đen buộc phải bò sang 12 ô Trắng → theo nguyên lí Dirichlet chắc chắn có ít nhất 1 ô Trắng chứa ≥ 2 chú bọ (và ít nhất 1 ô Đen bị bỏ trống)!'
  ],
  [
    'Có thể dùng các viên gạch hình chữ T (mỗi viên gồm 4 ô vuông đơn vị ghép hình chữ T) để lát kín hoàn toàn một sân vuông kích thước 6 × 6 (36 ô vuông) mà không chồng chéo và không thừa ra ngoài không?',
    'Không thể lát kín bằng số lẻ viên chữ T',
    ['Lát kín dễ dàng với đúng 9 viên chữ T', 'Chỉ lát kín được khi đặt viên đầu ở tâm', 'Phải xoay chéo viên gạch chữ T mới kín'],
    'Tô màu đen – trắng xen kẽ sân 6×6 ta có 18 ô Đen và 18 ô Trắng. Mỗi viên chữ T luôn phủ 3 ô màu này + 1 ô màu kia (chênh lệch chẵn lẻ 1 lẻ). Với 36 : 4 = 9 viên (số lẻ!), tổng số ô Đen mà 9 viên chữ T phủ luôn là tổng của 9 số lẻ = một SỐ LẺ, không bao giờ bằng 18 (số chẵn) được!'
  ],
  [
    'Trong các số tự nhiên từ 1 đến 1 000, có bao nhiêu số KHÔNG chia hết cho 2 và cũng KHÔNG chia hết cho 5?',
    'Có đúng 400 số',
    ['Có đúng 300 số', 'Có đúng 500 số', 'Có đúng 450 số'],
    'Theo quy tắc bù trừ (hoặc hàm Euler trong mỗi chục 10 số có đúng 4 số tận cùng là 1, 3, 7, 9): 1 000 - (500 + 200 - 100) = 400 số!'
  ],
  [
    'Tích P = 1 × 2 × 3 × ... × 25 (tức 25 giai thừa) khi nhân ra kết quả đầy đủ có tận cùng bằng bao nhiêu chữ số 0 liên tiếp?',
    'Tận cùng 6 chữ số 0',
    ['Tận cùng 5 chữ số 0', 'Tận cùng 4 chữ số 0', 'Tận cùng 7 chữ số 0'],
    'Mỗi cặp thừa số 2 × 5 tạo ra một chữ số 0 tận cùng. Từ 1 đến 25 có [25/5] = 5 bội của 5, và riêng số 25 = 5×5 đóng góp thêm 1 thừa số 5 nữa: 5 + 1 = 6 chữ số 0!'
  ],
  [
    'Trên bảng viết 10 số tự nhiên từ 1 đến 10. Mỗi lượt, một học sinh xóa đi 2 số bất kì a, b trên bảng và viết thay vào đó số (a + b - 1). Sau 9 lượt xóa và thay như thế, trên bảng chỉ còn lại đúng 1 số duy nhất. Số cuối cùng đó là bao nhiêu?',
    'Luôn bằng đúng 46',
    ['Luôn bằng đúng 55', 'Luôn bằng đúng 45', 'Phụ thuộc thứ tự chọn số'],
    'Đại lượng bất biến: mỗi lượt tổng tất cả các số trên bảng giảm đi đúng 1 đơn vị. Tổng ban đầu là 1 + 2 + ... + 10 = 55; sau 9 lượt giảm đi 9 nên số cuối cùng luôn là 55 - 9 = 46!'
  ],
  [
    'Một tòa tháp cổ có cầu thang xoắn. An và Bình cùng bước lên từ chân tháp với tốc độ không đổi riêng của mỗi người trên một thang cuốn đang tự chạy đều đi lên: An bước nhanh được 30 bậc trên thang thì lên tới đỉnh; Bình bước chậm hơn chỉ bước 20 bậc trên thang cũng lên tới đỉnh, biết trong cùng một đơn vị thời gian An bước được gấp 3 lần số bước của Bình. Nếu thang cuốn dừng hẳn đứng yên, cầu thang có bao nhiêu bậc lộ ra bên ngoài?',
    'Thang có 40 bậc',
    ['Thang có 50 bậc', 'Thang có 60 bậc', 'Thang có 45 bậc'],
    'An bước 30 bậc, Bình bước 20 bậc mà tốc độ bước của An gấp 3 Bình => thời gian đi của Bình gấp (20 / 30) × 3 = 2 lần thời gian của An! Gọi số bậc thang cuốn đẩy giúp An là d thì thang đẩy giúp Bình là 2d. Ta có 30 + d = 20 + 2d => d = 10 => tổng số bậc là 30 + 10 = 40 bậc!'
  ],
  [
    'Trên một chiếc đồng hồ kim chạy đều đặn suốt một ngày đêm trọn vẹn (24 giờ, tính từ sau 0 giờ 00 đến hết 24 giờ 00), kim giờ và kim phút trùng khít lên nhau tất cả bao nhiêu lần?',
    'Trùng nhau 22 lần',
    ['Trùng nhau 24 lần', 'Trùng nhau 23 lần', 'Trùng nhau 20 lần'],
    'Trong mỗi 12 giờ, kim phút quay 12 vòng còn kim giờ quay 1 vòng nên hiệu số vòng là 12 - 1 = 11 lần gặp nhau. Vậy trong 24 giờ hai kim chỉ trùng nhau 2 × 11 = 22 lần (không phải 24 lần)!'
  ],
  [
    'Bốn nghi phạm A, B, C, D được hỏi về việc ai đã vô tình làm gãy chốt gỗ mô hình cầu. Biết chỉ có ĐÚNG 1 NGƯỜI làm và trong 4 lời khai dưới đây chỉ có ĐÚNG 1 LỜI KHAI ĐÚNG SỰ THẬT:\n- A nói: "B đã làm gãy."\n- B nói: "D đã làm gãy."\n- C nói: "Tôi không làm gãy."\n- D nói: "B nói dối đấy!"\nAi là người đã làm gãy chốt gỗ?',
    'Chính C đã làm gãy',
    ['Chính B đã làm gãy', 'Chính D đã làm gãy', 'Chính A đã làm gãy'],
    'Lời của B và D đối lập trực tiếp nhau ("D làm" vs "B nói dối") nên chắc chắn trong {B, D} có đúng 1 câu ĐÚNG! Vì cả 4 người chỉ có duy nhất 1 câu đúng nên cả A và C đều nói SAI. C nói "Tôi không làm" là SAI => chính C đã làm!'
  ],
  [
    'Ngược lại, nếu vẫn 4 lời khai y hệt như trên (A: "B làm"; B: "D làm"; C: "Tôi không làm"; D: "B nói dối"), nhưng lần này biết có tới 3 LỜI KHAI ĐÚNG và chỉ có ĐÚNG 1 LỜI KHAI SAI (và vẫn chỉ 1 người làm), thì ai là người đã làm?',
    'Chính B đã làm gãy',
    ['Chính A đã làm gãy', 'Chính C đã làm gãy', 'Chính D đã làm gãy'],
    'Giữa B và D vẫn có đúng 1 câu sai! Vì toàn bộ chỉ có 1 câu sai nên A và C đều phải nói ĐÚNG. A nói đúng ("B làm") => B là người làm (khi đó B đổ cho D là câu sai duy nhất, còn C và D đều đúng)!'
  ],
  [
    'Có 5 hải tặc thông minh tuyệt đối (xếp bậc từ 1 cao nhất đến 5 thấp nhất) chia 100 đồng vàng. Người bậc cao nhất đề xuất phương án chia; nếu nhận được ÍT NHẤT 50% số phiếu đồng ý (tính cả người đề xuất) thì thông qua, nếu dưới 50% thì người đề xuất bị ném xuống biển và người kế tiếp lên đề xuất. Hải tặc bậc 1 tối đa giữ được cho mình bao nhiêu đồng vàng?',
    'Giữ tối đa 98 đồng vàng',
    ['Giữ tối đa 97 đồng vàng', 'Giữ tối đa 99 đồng vàng', 'Giữ tối đa 96 đồng vàng'],
    'Quy nạp ngược: Còn {4,5} → 4 chia (100, 0). Còn {3,4,5} → 3 mua phiếu của 5 bằng 1 đồng: (99, 0, 1). Còn {2,3,4,5} → 2 chỉ cần 2/4 phiếu nên mua phiếu của 4 bằng 1 đồng: (99, 0, 1, 0). Còn đủ {1,2,3,4,5} → 1 cần 3/5 phiếu nên cho 3 và 5 mỗi người 1 đồng để thắng 2: phương án (98, 0, 1, 0, 1), giữ 98 đồng!'
  ],
  [
    'Có 10 túi đồng xu, mỗi túi có 20 đồng. Trong 9 túi thật, mỗi đồng nặng đúng 10 g; riêng 1 túi giả có tất cả các đồng nặng 11 g. Dùng cân điện tử hiện số gam chính xác, chỉ được cân ĐÚNG 1 LẦN, cần đặt lên bàn cân tối thiểu tổng cộng bao nhiêu đồng xu để chắc chắn xác định được túi giả?',
    'Đặt 45 đồng xu lên cân',
    ['Đặt 55 đồng xu lên cân', 'Đặt 50 đồng xu lên cân', 'Đặt 10 đồng xu lên cân'],
    'Bí quyết tiết kiệm xu: Túi thứ nhất KHÔNG cần lấy đồng nào (lấy 0 đồng), các túi 2..10 lần lượt lấy 1, 2, 3, ..., 9 đồng! Tổng số đồng là 0 + 1 + 2 + ... + 9 = 45 đồng (nặng chuẩn 450 g). Nếu cân chỉ 450 + k gam (k = 0..9) thì túi giả chính là túi thứ (k + 1)!'
  ],
  [
    'Một con kiến xuất phát từ một đỉnh của khối lập phương. Mỗi bước kiến bò dọc theo một cạnh sang một đỉnh kề bên sao cho KHÔNG đi qua bất kì đỉnh nào quá 1 lần (trừ việc có được phép quay về đỉnh xuất phát hay không). Hỏi kiến có thể đi qua tất cả 8 đỉnh mỗi đỉnh 1 lần rồi bước thêm 1 cạnh quay về đúng đỉnh xuất phát ban đầu không?',
    'Có thể thực hiện được trọn vẹn',
    ['Không thể vì số đỉnh là chẵn', 'Không thể vì bậc mỗi đỉnh là lẻ', 'Chỉ đi qua tối đa được 7 đỉnh'],
    'Đồ thị 8 đỉnh của hình lập phương là đồ thị hai phía cân bằng (4 đỉnh chẵn, 4 đỉnh lẻ) và có chu trình Hamilton khép kín rất đẹp đi qua đủ 8 đỉnh rồi trở về đỉnh đầu sau 8 cạnh!'
  ],
  [
    'Thế nhưng nếu thay khối lập phương bằng đồ thị 7 cây cầu thành phố Königsberg nổi tiếng của nhà toán học Euler (nối 2 bờ sông và 2 hòn đảo, trong đó ba vùng đất có 3 cây cầu nối tới và một hòn đảo trung tâm có 5 cây cầu nối tới), có thể đi dạo qua tất cả 7 cây cầu mỗi cầu ĐÚNG 1 LẦN không?',
    'Không thể đi được dù xuất phát ở đâu',
    ['Đi được nếu xuất phát từ đảo giữa', 'Đi được nếu kết thúc ở đảo giữa', 'Đi được từ bất kì bờ sông nào'],
    'Cả 4 vùng đất (4 đỉnh đồ thị) đều có bậc lẻ (3, 3, 3, 5). Theo định lí Euler, đường đi qua mọi cạnh đúng 1 lần chỉ tồn tại khi số đỉnh bậc lẻ bằng 0 hoặc 2!'
  ],
  [
    'Trên mặt phẳng cho 6 điểm phân biệt, cứ nối từng cặp hai điểm bằng một đoạn thẳng màu Đỏ hoặc màu Xanh (tổng cộng 15 đoạn thẳng). Phát biểu nào dưới đây LUÔN ĐÚNG với mọi cách tô màu?',
    'Chắc chắn có ít nhất 1 tam giác cùng màu ba cạnh',
    ['Có thể tô khéo để không có tam giác nào cùng màu', 'Luôn có cả 1 tam giác Đỏ lẫn 1 tam giác Xanh', 'Phải có ít nhất 7 điểm mới tạo tam giác cùng màu'],
    'Định lí Ramsey R(3,3) = 6 kinh điển: Từ điểm A nối ra 5 đoạn nên có ít nhất 3 đoạn cùng màu (giả sử Đỏ tới B, C, D). Nếu giữa B, C, D có cạnh nào Đỏ thì ghép với A thành tam giác Đỏ; nếu không thì cả 3 cạnh BC, CD, DB đều màu Xanh tạo thành tam giác Xanh!'
  ],
  [
    'Một căn phòng hình tròn có 4 bức tranh treo ở 4 góc đối xứng; mỗi bức có công tắc đèn riêng bật/tắt mà bạn bị bịt mắt không nhìn thấy đèn sáng hay tắt. Mỗi lượt bạn được chọn chạm đảo trạng thái một số công tắc tùy ý, sau đó căn phòng bị xoay ngẫu nhiên; chỉ khi cả 4 đèn cùng SÁNG cửa mới tự mở ngay. Với trường hợp dễ hơn chỉ có 2 công tắc đối diện nhau trên bàn xoay tròn, cần tối đa mấy lượt để CHẮC CHẮN mở được cửa?',
    'Chắc chắn mở trong tối đa 3 lượt',
    ['Không bao giờ đảm bảo mở được cửa', 'Chắc chắn mở ngay sau đúng 1 lượt', 'Chắc chắn mở trong tối đa 2 lượt'],
    'Lượt 1: Bấm cả 2 công tắc (nếu ban đầu cùng tắt → mở ngay; nếu ban đầu 1 sáng 1 tắt → vẫn còn 1 sáng 1 tắt). Lượt 2: Bấm chỉ 1 công tắc (nếu chạm đúng cái đang tắt → cả 2 sáng mở ngay; nếu chạm cái đang sáng → cả 2 chuyển về cùng tắt). Lượt 3: Bấm cả 2 công tắc → cả 2 cùng bật sáng mở cửa chắc chắn 100%!'
  ],
  [
    'Có một hũ chứa 50 viên kẹo Chanh và 51 viên kẹo Dâu (cùng nhiều kẹo dự phòng bên ngoài). Cứ mỗi lần bạn bốc ngẫu nhiên 2 viên trong hũ ra: nếu 2 viên CÙNG VỊ thì bỏ cả hai đi và thả vào hũ 1 viên kẹo Chanh; nếu 2 viên KHÁC VỊ thì bỏ viên Chanh đi và thả trả lại viên Dâu vào hũ. Sau 100 lần làm như vậy trong hũ chỉ còn 1 viên kẹo cuối cùng. Viên kẹo đó vị gì?',
    'Chắc chắn là viên kẹo vị Dâu',
    ['Chắc chắn là viên kẹo vị Chanh', 'Hai vị có cơ hội ngang nhau 50%', 'Phụ thuộc vào thứ tự bốc ngẫu nhiên'],
    'Xét số kẹo Dâu: Nếu bốc (Chanh, Chanh) → số kẹo Dâu giảm 0; nếu bốc (Dâu, Dâu) → số kẹo Dâu giảm 2; nếu bốc (Chanh, Dâu) → trả lại Dâu nên số kẹo Dâu giảm 0! Vậy tính CHẴN – LẺ của số kẹo Dâu bất biến. Ban đầu có 51 viên Dâu (số lẻ) nên khi còn 1 viên cuối cùng, số kẹo Dâu không thể là 0 (chẵn) mà bắt buộc là 1 viên Dâu!'
  ],
  [
    'Một con ốc sên bò lên cây cột trơn cao 100 cm. Ban ngày nó bò lên được 1 cm, nhưng mỗi đêm khi ốc sên ngủ, cây cột cao su kì lạ lại giãn dài đều toàn bộ thân cột thêm 100 cm (làm vị trí ốc sên cũng dãn theo đúng tỉ lệ trên thân cột: ví dụ đang ở giữa cột thì sau khi cột giãn vẫn ở giữa cột!). Hỏi ốc sên có bao giờ bò tới đỉnh cột được không?',
    'Vẫn tới đỉnh cột dù mất rất lâu',
    ['Không bao giờ tới vì cột giãn nhanh hơn', 'Tới đỉnh cột ngay sau đúng 100 ngày', 'Ốc sên ngày càng lùi sát xuống gốc cột'],
    'Nghịch lí ốc sên trên dây cao su: Ngày 1 ốc đạt tỉ lệ 1/100 chiều dài cột; ngày 2 bò thêm 1/200 (tổng tỉ lệ 1/100 + 1/200); ngày k đạt tổng chuỗi điều hòa (1/100) × (1 + 1/2 + 1/3 + ... + 1/k). Vì chuỗi điều hòa phân kì tiến ra vô cùng nên tổng tỉ lệ chắc chắn vượt tới 1 (chạm đỉnh cột)!'
  ],
  [
    'Một dãy 7 ô vuông liên tiếp đánh số từ 1 đến 7. Ban đầu đặt 1 quân cờ ở ô số 1. Hai người chơi luân phiên di chuyển quân cờ sang phải 1 ô hoặc 2 ô; ai đưa được quân cờ vào đúng ô đích số 7 sẽ thắng. Người đi trước nên đẩy quân cờ sang ô số mấy ở nước đầu tiên để chắc chắn thắng?',
    'Người đi trước không có nước chắc thắng',
    ['Đẩy sang ô số 2 ngay nước đầu', 'Đẩy sang ô số 3 ngay nước đầu', 'Đẩy sang ô nào cũng chắc thắng'],
    'Tính ngược các ô thua (ô mà đến lượt mình đứng đó sẽ thua): ô 7 là đích; ô 4 là ô thua vì từ 4 chỉ lên được 5 hoặc 6 (đối thủ lên 7 thắng ngay); lùi thêm 3 ô thì ô 1 chính là ô thua (1 → 2 hoặc 3 thì người đi sau luôn đẩy quân cờ vào đúng ô 4 rồi về 7)!'
  ],
  [
    'Nếu đổi dãy trên thành 8 ô vuông đánh số từ 1 đến 8 (quân cờ xuất phát ở ô số 1, mỗi lượt vẫn tiến sang phải 1 hoặc 2 ô, ai tới ô 8 thắng), người đi trước phải đưa quân cờ đến ô số mấy ngay lượt đầu để chắc chắn thắng?',
    'Đưa quân cờ đến ô số 2',
    ['Đưa quân cờ đến ô số 3', 'Người đi trước vẫn luôn thua', 'Đi ô 2 hay ô 3 đều thắng'],
    'Các ô điểm tựa chắc thắng khi trao lượt cho đối thủ là 8 - 3 = 5 và 5 - 3 = 2! Từ ô 1, người đi trước tiến 1 bước tới ô 2, sau đó đối thủ đi 1 hay 2 bước thì ta đi (3 - bước đó) để luôn chiếm ô 5 rồi chiếm ô 8!'
  ],
  [
    'Trong một gia đình có hai con (giả sử xác suất sinh trai và gái độc lập bằng nhau và bằng 1/2, không có sinh đôi cùng trứng). Bạn biết thông tin: "Gia đình đó có ít nhất một người con là con trai." Hỏi xác suất để cả hai người con đều là con trai bằng bao nhiêu?',
    'Xác suất bằng 1/3',
    ['Xác suất bằng 1/2', 'Xác suất bằng 1/4', 'Xác suất bằng 2/3'],
    'Không gian mẫu ban đầu gồm 4 khả năng đồng xác suất: (Trai, Trai), (Trai, Gái), (Gái, Trai), (Gái, Gái). Biết có ít nhất 1 trai nên loại (Gái, Gái), còn lại 3 khả năng đều nhau và chỉ có 1 khả năng (Trai, Trai) => xác suất là 1/3!'
  ],
  [
    'Vẫn câu hỏi xác suất gia đình hai con ở trên, nhưng nếu thông tin cụ thể hơn: "Người con ĐẦU LÒNG (con cả) của gia đình đó là con trai", thì xác suất để cả hai người con đều là con trai lúc này bằng bao nhiêu?',
    'Xác suất bằng 1/2',
    ['Xác suất bằng 1/3', 'Xác suất bằng 1/4', 'Xác suất bằng 2/3'],
    'Khi chỉ rõ con đầu lòng là Trai, không gian mẫu thu hẹp chỉ còn đúng 2 khả năng đồng xác suất là (Trai, Trai) và (Trai, Gái) => xác suất người thứ hai cũng là Trai bằng đúng 1/2!'
  ],
  [
    'Ba nhà toán học ngồi quanh bàn, trên trán mỗi người được dán một số nguyên dương sao cho số của một người bằng TỔNG hai số của hai người kia (họ nhìn thấy số trên trán hai người bạn nhưng không thấy số của mình). Lượt 1: A nói "Tôi chưa biết số của mình", B nói "Tôi chưa biết", C nói "Tôi cũng chưa biết". Ngay đầu Lượt 2, A mỉm cười nói: "Tôi biết rồi, số của tôi là 50!". Biết ở Lượt 1 nếu ai thấy hai người kia bằng nhau thì đã đoán ra ngay (vì số không thể bằng 0), hỏi cặp số của B và C có thể là cặp nào dưới đây?',
    'B là 20 và C là 30',
    ['B là 25 và C là 25', 'B là 10 và C là 40', 'B là 15 và C là 35'],
    'Kiểm tra quy nạp: Nếu (B,C) = (25,25) thì A đã biết ngay ở Lượt 1 (mâu thuẫn!). Nếu (B,C) = (20,30), A băn khoăn giữa 50 và 10. Nhưng nếu A = 10 thì (A,B) = (10,20), khi ấy ở Lượt 1 C nhìn thấy (10,20) sẽ loại C = 10 (vì nếu C=10 thì B thấy 10,10 đã biết ngay ở Lượt 1!) nên C đã đoán ra C = 30 ngay cuối Lượt 1! Do C nói "chưa biết" ở Lượt 1 nên A loại được A = 10 và khẳng định A = 50 ở đầu Lượt 2!'
  ],
  [
    'Cho một tờ giấy hình vuông cạnh 1 m. Cần chọn ít nhất bao nhiêu điểm bất kì bên trong (hoặc trên cạnh) hình vuông đó để CHẮC CHẮN luôn tồn tại ít nhất hai điểm có khoảng cách không vượt quá √2 / 2 mét (~0,707 m)?',
    'Ít nhất 5 điểm',
    ['Ít nhất 4 điểm', 'Ít nhất 6 điểm', 'Ít nhất 9 điểm'],
    'Chia hình vuông cạnh 1 m thành 4 hình vuông nhỏ cạnh 0,5 m. Đường chéo mỗi hình vuông nhỏ dài 0,5 × √2 = √2 / 2 m. Với 5 điểm đặt vào 4 hình vuông nhỏ (Dirichlet), chắc chắn có 1 hình vuông nhỏ chứa ≥ 2 điểm, khoảng cách giữa chúng ≤ √2 / 2 m! (Với 4 điểm đặt ở 4 góc thì khoảng cách nhỏ nhất là 1 m > 0,707 m).'
  ],
  [
    'Một chiếc bánh pizza hình tròn được cắt bởi 4 nhát cắt thẳng xuyên suốt từ mép này sang mép kia (không cắt ngang độ dày). Số miếng bánh nhiều nhất có thể tạo ra từ 4 nhát cắt thẳng đó là bao nhiêu?',
    'Tối đa 11 miếng',
    ['Tối đa 10 miếng', 'Tối đa 12 miếng', 'Tối đa 8 miếng'],
    'Công thức dãy bánh lười (Lazy caterer): nhát cắt thứ k cắt qua cả (k - 1) đường trước tạo thêm k miếng mới. Với n = 4 nhát cắt: 1 + (1 + 2 + 3 + 4) = 11 miếng!'
  ],
  [
    'Bác thợ điện có một sợi cáp ngầm gồm 3 ruột dây đồng giống hệt nhau chạy xuyên dưới đáy vịnh từ bờ Bắc sang bờ Nam (hai đầu dây thò ra nhưng chưa đánh nhãn 1, 2, 3). Bác đang đứng ở bờ Bắc cùng 1 chiếc đồng hồ đo thông mạch (biết 2 đầu dây có nối thông nhau không) và các mẩu dây nối tắt. Để tự tay dán nhãn phân biệt chính xác cả 3 sợi ở cả hai bờ, bác phải đi xuồng qua vịnh ÍT NHẤT mấy lượt một chiều?',
    'Ít nhất 2 lượt qua vịnh',
    ['Chỉ cần 1 lượt qua vịnh', 'Ít nhất 3 lượt qua vịnh', 'Ít nhất 4 lượt qua vịnh'],
    'Ở bờ Bắc: nối tắt dây A với B, để rời dây C. Chèo sang bờ Nam (lượt 1): đo tìm sợi không thông với sợi nào → đó chính là C! Nối C với một trong hai sợi kia (gọi là X), để rời sợi Y. Chèo về bờ Bắc (lượt 2): tháo mối nối A–B rồi đo với C → sợi thông với C là X, sợi còn lại là Y; từ đó biết trọn vẹn cả 3 sợi A, B, C!'
  ],
  [
    'Một đoàn tàu cao tốc và một người đi xe đạp đi cùng chiều trên hai đường song song. Đoàn tàu vượt qua người đi xe đạp (từ lúc đầu tàu ngang xe đạp đến lúc đuôi tàu vượt qua xe đạp) hết 10 giây. Ngay sau đó đoàn tàu gặp một người đi bộ đi NGƯỢC CHIỀU (vận tốc người đi bộ bằng 1/3 vận tốc xe đạp) và vượt qua người đi bộ hết 6 giây. Biết vận tốc xe đạp là 6 m/s, chiều dài đoàn tàu là bao nhiêu?',
    'Đoàn tàu dài 120 m',
    ['Đoàn tàu dài 100 m', 'Đoàn tàu dài 150 m', 'Đoàn tàu dài 140 m'],
    'Vận tốc xe đạp = 6 m/s => vận tốc đi bộ = 2 m/s. Gọi vận tốc tàu là v: chiều dài tàu L = 10 × (v - 6) = 6 × (v + 2) => 10v - 60 = 6v + 12 => 4v = 72 => v = 18 m/s. Vậy L = 10 × (18 - 6) = 120 m!'
  ],
  [
    'Trên đảo có 15 chú tắc kè đổi màu: 3 chú màu Đỏ, 5 chú màu Vàng và 7 chú màu Xanh. Cứ mỗi khi hai chú tắc kè KHÁC MÀU gặp nhau thì cả hai cùng đồng loạt biến thành màu thứ ba (ví dụ 1 Đỏ gặp 1 Vàng thì cả hai biến thành 2 Xanh). Hỏi có thể xảy ra thời điểm tất cả 15 chú tắc kè trên đảo đều biến thành CÙNG MỘT MÀU duy nhất không?',
    'Không bao giờ cùng một màu được',
    ['Có thể tất cả cùng biến thành Xanh', 'Có thể tất cả cùng biến thành Vàng', 'Có thể tất cả cùng biến thành Đỏ'],
    'Xét số dư khi chia cho 3 của hiệu hai nhóm màu bất kì: mỗi lần gặp nhau số lượng ba màu thay đổi (-1, -1, +2) nên hiệu giữa hai màu chỉ thay đổi 0, +3 hoặc -3 (bất biến theo mod 3!). Ban đầu (3, 5, 7) có ba số dư mod 3 hoàn toàn khác nhau là (0, 2, 1), nên không bao giờ có hai nhóm màu nào bằng nhau (lại càng không thể có hai nhóm cùng về 0)!'
  ],
  [
    'Nếu trên đảo có 4 chú tắc kè Đỏ, 6 chú tắc kè Vàng và 7 chú tắc kè Xanh (tổng 17 chú; hai chú khác màu gặp nhau cùng biến thành màu thứ ba), nếu cả đàn hội tụ về cùng một màu duy nhất thì đó bắt buộc phải là màu nào?',
    'Toàn bộ 17 chú màu Vàng',
    ['Toàn bộ 17 chú màu Xanh', 'Toàn bộ 17 chú màu Đỏ', 'Không thể về cùng một màu'],
    'Ban đầu (4, 6, 7) có số dư chia 3 là (1, 0, 1): hai nhóm Đỏ và Xanh có cùng số dư chia 3 nên có thể cùng giảm về 0. Thực hiện: 1 cặp (Đỏ, Vàng) gặp nhau → (3, 5, 9), rồi 2 cặp (Vàng, Xanh) gặp nhau → (7, 3, 7), sau đó 7 cặp (Đỏ, Xanh) gặp nhau → (0, 17, 0) toàn màu Vàng!'
  ],
  [
    'Hai người chơi đặt các quân cờ Domino kích thước 1 × 2 lên bàn cờ vuông 8 × 8 ban đầu trống không (mỗi quân phủ đúng 2 ô vuông kề cạnh chưa bị chiếm). Ai đến lượt mình không đặt thêm được quân nào nữa là thua. Ai có chiến thuật chắc chắn thắng?',
    'Người đi sau chắc chắn thắng',
    ['Người đi trước chắc chắn thắng', 'Trò chơi luôn kết thúc hòa', 'Ai giữ góc bàn cờ trước sẽ thắng'],
    'Bàn cờ 8×8 có tâm đối xứng nằm đúng tại giao điểm 4 ô giữa (không thuộc riêng 1 ô nào). Hễ người đi trước đặt quân Domino ở đâu thì người đi sau luôn đặt được một quân Domino ở vị trí ĐỐI XỨNG TÂM hoàn hảo (không bao giờ tự đè lên quân vừa đặt), nên người đi sau luôn có nước đi cuối cùng!'
  ],
  [
    'Một số nguyên dương N khi chia cho 3 dư 2, chia cho 5 dư 3 và chia cho 7 dư 2. Tìm giá trị nhỏ nhất có thể của số nguyên dương N đó (bài toán Hàn Tín điểm binh kinh điển)?',
    'Giá trị nhỏ nhất là 23',
    ['Giá trị nhỏ nhất là 18', 'Giá trị nhỏ nhất là 38', 'Giá trị nhỏ nhất là 53'],
    'N chia cho cả 3 và 7 đều dư 2 nên N - 2 là bội chung của 3 và 7 (tức bội của 21): N có dạng 21k + 2. Với k = 1 ta được N = 23; kiểm tra 23 chia 5 = 4 dư 3 thỏa mãn hoàn toàn!'
  ],
  [
    'Tìm số tự nhiên nhỏ nhất có tính chất: khi chia cho 3 dư 1, chia cho 4 dư 2, chia cho 5 dư 3 và chia cho 6 dư 4?',
    'Số nhỏ nhất là 58',
    ['Số nhỏ nhất là 46', 'Số nhỏ nhất là 62', 'Số nhỏ nhất là 118'],
    'Nhận xét thông minh: ở cả bốn phép chia, số dư đều kém số chia đúng 2 đơn vị! Vậy nếu cộng thêm 2 vào số cần tìm thì (N + 2) chia hết cho cả 3, 4, 5, 6. BCNN(3, 4, 5, 6) = 60 => N = 60 - 2 = 58!'
  ],
  [
    'Một con tàu tuần tra đi từ đảo A đến đảo B lúc trời lặng gió mất 3 giờ. Hôm có dòng hải lưu chảy xuôi từ A đến B, tàu tắt máy thả trôi tự do theo dòng nước từ A đến B sẽ mất 12 giờ. Hỏi hôm đó nếu tàu bật máy chạy ngược dòng hải lưu từ B quay về A thì mất bao nhiêu giờ?',
    'Mất đúng 4 giờ',
    ['Mất đúng 5 giờ', 'Mất đúng 6 giờ', 'Mất đúng 4,5 giờ'],
    'Lấy quãng đường AB làm 1 đơn vị: vận tốc riêng của tàu là 1/3 (quãng đường/giờ), vận tốc dòng hải lưu là 1/12. Khi đi ngược dòng từ B về A, vận tốc thực còn 1/3 - 1/12 = 3/12 = 1/4 => thời gian đi hết 4 giờ!'
  ],
  [
    'Có 5 chiếc chìa khóa rời giống hệt nhau dùng để mở 5 ổ khóa hành lí riêng biệt nhưng đã bị trộn lẫn hết. Trong trường hợp xấu nhất, cần thử tra chìa vào ổ tối đa bao nhiêu lần để phân loại ghép đúng từng chiếc chìa với ổ khóa của nó?',
    'Tối đa 10 lần thử',
    ['Tối đa 15 lần thử', 'Tối đa 25 lần thử', 'Tối đa 14 lần thử'],
    'Ổ thứ nhất chỉ cần thử tối đa 4 chìa (nếu cả 4 chìa đầu không mở thì chìa thứ 5 chắc chắn khớp mà không cần thử!). Tương tự ổ 2 tối đa 3 lần, ổ 3 tối đa 2 lần, ổ 4 tối đa 1 lần, ổ 5 còn 1 chìa tự khớp: 4 + 3 + 2 + 1 = 10 lần thử!'
  ],
  [
    'Một khối phô mai lập phương 3 × 3 × 3 gồm 27 ô nhỏ (có 1 ô tâm ở chính giữa). Một chú chuột gặm hết từng ô một, mỗi lần chỉ chuyển sang một ô kề mặt với ô vừa ăn. Hỏi chú chuột có thể ăn hết cả 27 ô sao cho ô TÂM ở chính giữa là ô được ăn CUỐI CÙNG (ô thứ 27) không?',
    'Không thể kết thúc ở ô tâm',
    ['Làm được nếu bắt đầu từ ô đỉnh', 'Làm được nếu bắt đầu từ giữa mặt', 'Làm được từ bất kì ô ngoài nào'],
    'Tô màu đen – trắng xen kẽ 27 ô theo không gian 3 chiều: đặt 8 ô đỉnh màu Đen thì toàn bộ khối có 14 ô Đen và 13 ô Trắng, trong đó ô TÂM mang màu Trắng! Mọi đường đi qua 27 ô luân phiên màu bắt buộc phải có dạng Đen → Trắng → ... → Đen (cả ô đầu lẫn ô cuối thứ 27 đều phải màu Đen), nên không bao giờ kết thúc tại ô tâm màu Trắng được!'
  ],
  [
    'Cho bảng số 3 × 3 (ma phương bậc 3) điền đủ các số từ 1 đến 9 mỗi ô một số sao cho tổng 3 số trên mỗi hàng ngang, mỗi cột dọc và hai đường chéo chính đều bằng nhau. Ô nằm CHÍNH GIỮA bảng bắt buộc phải điền số mấy?',
    'Bắt buộc điền số 5',
    ['Bắt buộc điền số 4', 'Bắt buộc điền số 6', 'Điền số lẻ nào cũng được'],
    'Tổng 9 số từ 1..9 là 45 => tổng mỗi hàng bằng 45 : 3 = 15. Cộng 4 đường đi qua ô tâm x (hàng giữa + cột giữa + 2 đường chéo) bằng 4 × 15 = 60, mặt khác tổng đó gồm cả 9 ô cộng thêm 3 lần ô tâm: 45 + 3x = 60 => 3x = 15 => x = 5!'
  ],
  [
    'Một tờ giấy hình vuông được gấp đôi làm 2 phần chữ nhật chồng lên nhau, rồi gấp đôi tiếp lần thứ hai theo chiều vuông góc thành 4 lớp vuông chồng khít nhau. Nếu dùng kéo cắt 1 nhát thẳng đi qua chính giữa song song với cạnh chứa nếp gấp đôi đầu tiên (cắt đứt hoàn toàn qua cả hai mép đối diện), khi mở phẳng tờ giấy ra sẽ thu được bao nhiêu mảnh giấy rời?',
    'Có thể ra 3 mảnh rời',
    ['Luôn ra đúng 4 mảnh rời', 'Luôn ra đúng 5 mảnh rời', 'Luôn ra đúng 2 mảnh rời'],
    'Nhát cắt chia 4 lớp giấy thành 8 phần lớp nhỏ, nhưng các nếp gấp giữ dính các lớp liền nhau ở gáy gấp: cắt song song với một nếp gấp và vuông góc với nếp gấp kia chia tờ giấy ban đầu thành đúng 3 dải chữ nhật (2 dải hẹp hai mép và 1 dải rộng gấp đôi ở giữa) = 3 mảnh rời!'
  ],
  [
    'Hai bạn An và Bình hẹn gặp nhau ở thư viện đảo, nhưng chỉ nhớ khoảng thời gian từ 14 giờ đến 15 giờ. Họ quy ước ai đến trước chỉ chờ đúng 15 phút rồi về nếu người kia chưa tới. Giả sử thời điểm đến trong khoảng 1 giờ đó của hai người hoàn toàn độc lập và phân bố đều, xác suất hai bạn gặp được nhau là bao nhiêu?',
    'Xác suất bằng 7/16',
    ['Xác suất bằng 1/4', 'Xác suất bằng 1/2', 'Xác suất bằng 9/16'],
    'Trên hình vuông đơn vị 1×1 biểu diễn thời điểm đến (x, y), miền không gặp nhau (|x - y| > 1/4) gồm hai tam giác vuông cân cạnh 3/4 ở hai góc có tổng diện tích 2 × (1/2 × 3/4 × 3/4) = 9/16. Vậy xác suất gặp nhau là 1 - 9/16 = 7/16!'
  ],
  [
    'Bẻ một que gỗ thẳng dài 1 m tại hai điểm chọn độc lập để chia que thành 3 đoạn có tổng độ dài 1 m. Để 3 đoạn gỗ đó ghép lại được thành một HÌNH TAM GIÁC, điều kiện cần và đủ đối với độ dài đoạn dài nhất trong 3 đoạn là gì?',
    'Đoạn dài nhất phải nhỏ hơn 0,5 m',
    ['Đoạn dài nhất phải bằng đúng 0,5 m', 'Đoạn dài nhất nhỏ hơn 0,75 m là đủ', 'Bất kì 3 đoạn nào tổng 1 m đều ghép được'],
    'Theo bất đẳng thức tam giác, đoạn dài nhất c phải nhỏ hơn tổng hai đoạn kia (a + b). Vì a + b + c = 1 m nên c < 1 - c <=> 2c < 1 <=> mọi đoạn đều phải nhỏ hơn 0,5 m!'
  ],
  [
    'Trên bảng viết số 123456789 (ghép liền các chữ số từ 1 đến 9). Dù em hoán vị đổi chỗ 9 chữ số đó theo bất kì thứ tự nào để tạo thành một số mới có 9 chữ số khác nhau từ 1 đến 9, số tạo thành LUÔN chia hết cho số nào dưới đây?',
    'Luôn chia hết cho 9',
    ['Luôn chia hết cho 6', 'Luôn chia hết cho 11', 'Luôn chia hết cho 4'],
    'Tổng các chữ số luôn không đổi bằng 1 + 2 + ... + 9 = 45 chia hết cho 9, nên mọi hoán vị của 9 chữ số 1..9 đều luôn chia hết cho 9 (và là hợp số)!'
  ],
  [
    'Có một dãy 100 chiếc tủ khóa đánh số từ 1 đến 100 ban đầu đều đóng. Lần này chỉ có các học sinh mang số hiệu CHẴN (2, 4, 6, ..., 100) lần lượt đi qua: học sinh mang số 2k sẽ đảo trạng thái (đóng ↔ mở) tất cả các tủ có số hiệu là bội của 2k. Hỏi cuối cùng có bao nhiêu chiếc tủ đang MỞ?',
    'Có đúng 7 chiếc tủ mở',
    ['Có đúng 5 chiếc tủ mở', 'Có đúng 10 chiếc tủ mở', 'Có đúng 50 chiếc tủ mở'],
    'Các tủ mang số lẻ không bao giờ bị chạm tới (luôn đóng). Đặt số hiệu tủ chẵn là 2m (với m = 1..50): học sinh số 2k chạm vào tủ 2m khi và chỉ khi k là ước của m! Vậy bài toán quy gọn hoàn toàn về bài toán 50 tủ với m = 1..50: tủ 2m mở khi m có lẻ ước (m là số chính phương ≤ 50: m ∈ {1, 4, 9, 16, 25, 36, 49}) — có đúng 7 tủ mở (tủ 2, 8, 18, 32, 50, 72, 98)!'
  ],
  [
    'Ba thùng dầu A, B, C lúc đầu chứa một lượng dầu khác nhau, tổng cộng 24 lít. Lần 1 rót từ A sang B và C lượng dầu đúng bằng lượng dầu đang có sẵn ở B và C. Lần 2 rót từ B sang A và C lượng dầu đúng bằng lượng dầu hiện có ở A và C. Lần 3 rót từ C sang A và B lượng dầu đúng bằng lượng dầu hiện có ở A và B. Sau 3 lần rót thì cả ba thùng đều có đúng 8 lít dầu! Hỏi LÚC ĐẦU thùng A chứa bao nhiêu lít dầu?',
    'Lúc đầu thùng A có 13 lít',
    ['Lúc đầu thùng A có 11 lít', 'Lúc đầu thùng A có 14 lít', 'Lúc đầu thùng A có 12 lít'],
    'Giải ngược từ cuối (8, 8, 8): Trước lần 3 (A, B vừa được nhân đôi) là (4, 4, 16). Trước lần 2 (A, C vừa được nhân đôi) là (2, 14, 8). Trước lần 1 (B, C vừa được nhân đôi) là (13, 7, 4)! Vậy lúc đầu thùng A có 13 lít!'
  ],
  [
    'Một cuộc đua xe đạp đường trường gồm hai chặng bằng nhau về quãng đường: chặng 1 leo đèo và chặng 2 đổ đèo. Một cua-rơ leo hết chặng 1 với vận tốc trung bình chỉ đạt 15 km/h. Anh ta cần đổ đèo chặng 2 với vận tốc bao nhiêu để vận tốc trung bình trên TOÀN BỘ cả hai chặng đạt đúng 30 km/h?',
    'Không có vận tốc hữu hạn nào đạt được',
    ['Cần chạy chặng 2 với tốc độ 45 km/h', 'Cần chạy chặng 2 với tốc độ 60 km/h', 'Cần chạy chặng 2 với tốc độ 90 km/h'],
    'Gọi mỗi chặng dài S km (tổng 2S km). Để đạt vận tốc trung bình 30 km/h cho cả quãng đường 2S km, tổng thời gian cho phép là 2S / 30 = S / 15 giờ. Nhưng riêng chặng 1 đi 15 km/h đã ngốn trọn S / 15 giờ rồi (còn 0 giây cho chặng 2!) nên dù đi nhanh cỡ nào cũng không thể đạt trung bình 30 km/h!'
  ],
  [
    'Một chiếc canô cứu hộ chạy từ trạm thượng nguồn xuống trạm hạ nguồn mất 2 giờ, và chạy ngược từ hạ nguồn về thượng nguồn mất 3 giờ (công suất máy và vận tốc nước không đổi). Hỏi một chiếc phao gỗ không động cơ thả trôi theo dòng nước từ thượng nguồn xuống hạ nguồn sẽ mất bao nhiêu giờ?',
    'Phao trôi mất 12 giờ',
    ['Phao trôi mất 6 giờ', 'Phao trôi mất 10 giờ', 'Phao trôi mất 8 giờ'],
    'Vận tốc xuôi v + u = 1/2 (quãng đường/giờ); vận tốc ngược v - u = 1/3. Hiệu hai vận tốc bằng 2u = 1/2 - 1/3 = 1/6 => vận tốc dòng nước u = 1/12 (quãng đường/giờ). Vậy phao trôi tự do mất đúng 12 giờ!'
  ],
  [
    'Trên một vòng tròn có 12 đồng xu nằm cách đều nhau ở vị trí 12 con số mặt đồng hồ, tất cả đều đang ngửa. Hai người chơi luân phiên lấy đi 1 đồng xu hoặc 2 đồng xu NẰM CẠNH NHAU trên vòng tròn ban đầu (chỗ đã lấy trống ra thì hai đồng hai bên chỗ trống KHÔNG được tính là cạnh nhau). Ai lấy được đồng xu cuối cùng sẽ thắng. Ai có chiến thuật chắc thắng?',
    'Người đi sau luôn chắc thắng',
    ['Người đi trước lấy 1 đồng chắc thắng', 'Người đi trước lấy 2 đồng chắc thắng', 'Người đi trước thắng sau đúng 5 lượt'],
    'Ngay sau nước đầu tiên của người đi trước (lấy 1 xu hoặc 2 xu cạnh nhau), vòng tròn bị cắt thành một chuỗi thẳng gồm 11 xu hoặc 10 xu. Người đi sau chỉ việc lấy ở chính giữa (lấy 1 xu nếu còn 11, lấy 2 xu nếu còn 10) để chia chuỗi thành HAI PHẦN BẰNG NHAU đối xứng (5 – 5 hoặc 4 – 4), rồi từ đó bắt chước đối xứng mọi nước của người đi trước để ăn đồng cuối cùng!'
  ],
  [
    'Trong hộp có các tấm thẻ đánh số từ 1 đến 20. Phải rút ngẫu nhiên không nhìn ít nhất bao nhiêu tấm thẻ để CHẮC CHẮN trong các thẻ rút ra luôn có hai tấm thẻ có TỔNG bằng 21?',
    'Rút ít nhất 11 tấm thẻ',
    ['Rút ít nhất 10 tấm thẻ', 'Rút ít nhất 12 tấm thẻ', 'Rút ít nhất 2 tấm thẻ'],
    'Ghép 20 số thành 10 cặp có tổng bằng 21: (1,20), (2,19), ..., (10,11). Theo nguyên lí Dirichlet, rút 10 thẻ có thể rơi vào mỗi cặp 1 thẻ; nhưng rút đến thẻ thứ 11 chắc chắn có ít nhất 1 cặp đủ cả 2 thẻ cộng lại bằng 21!'
  ],
  [
    'Vẫn hộp 20 tấm thẻ đánh số từ 1 đến 20 ở trên, nhưng câu hỏi khó hơn: phải rút ít nhất bao nhiêu tấm thẻ để CHẮC CHẮN trong các thẻ rút ra có hai tấm thẻ có HIỆU bằng 5?',
    'Rút ít nhất 11 tấm thẻ',
    ['Rút ít nhất 6 tấm thẻ', 'Rút ít nhất 10 tấm thẻ', 'Rút ít nhất 16 tấm thẻ'],
    'Chia 20 số theo số dư chia 5 thành 5 chuỗi cách 5: {1,6,11,16}, {2,7,12,17}, {3,8,13,18}, {4,9,14,19}, {5,10,15,20}. Trong mỗi chuỗi 4 số, chỉ chọn được tối đa 2 số không kề nhau (ví dụ 1 và 11). Vậy cả 5 chuỗi chọn tối đa 5 × 2 = 10 thẻ chưa có cặp nào hiệu bằng 5. Thẻ thứ 11 bắt buộc tạo ra một cặp hiệu đúng bằng 5!'
  ],
  [
    'Một bảng vuông 4 × 4 gồm 16 bóng đèn nhỏ. Mỗi công tắc hàng sẽ đảo trạng thái cả 4 bóng trên hàng đó; mỗi công tắc cột đảo trạng thái cả 4 bóng trên cột đó. Ban đầu toàn bộ 16 bóng đều TẮT, riêng đúng 1 bóng ở góc trên bên trái đang SÁNG. Liệu có dãy bấm công tắc hàng/cột nào đưa được cả 16 bóng về trạng thái TẮT HẾT không?',
    'Không có cách bấm nào tắt hết được',
    ['Tắt hết được sau 4 lần bấm công tắc', 'Tắt hết được sau 8 lần bấm công tắc', 'Tắt hết được sau 15 lần bấm công tắc'],
    'Xét hình chữ nhật con 2×2 gồm 4 ô bất kì (giao của 2 hàng và 2 cột): mỗi lần bấm 1 hàng hoặc 1 cột bất kì luôn đảo trạng thái của 0 hoặc 2 ô trong hình 2×2 đó, nên tính chẵn – lẻ của số đèn sáng trong hình 2×2 bất biến! Ở góc trên trái hình 2×2 đang có 1 đèn sáng (số lẻ), nên không bao giờ đưa về 0 đèn sáng (số chẵn) được!'
  ],
  [
    'Cho 9 điểm xếp thành lưới vuông đều 3 × 3 trên giấy. Không nhấc bút khỏi mặt giấy, cần vẽ một đường gấp khúc gồm ÍT NHẤT bao nhiêu đoạn thẳng nối tiếp để đi qua tất cả 9 điểm đó (được phép kéo dài đoạn thẳng vượt ra ngoài khung lưới 3 × 3)?',
    'Ít nhất 4 đoạn thẳng',
    ['Ít nhất 5 đoạn thẳng', 'Ít nhất 3 đoạn thẳng', 'Ít nhất 6 đoạn thẳng'],
    'Bài toán "Think outside the box" kinh điển: nếu bó hẹp trong khung 3×3 phải mất 5 đoạn, nhưng khi kéo dài nét bút vượt ra ngoài khung lưới một ô ta vẽ được đường gấp khúc chỉ gồm 4 đoạn thẳng đi qua trọn vẹn cả 9 điểm (và 3 đoạn là bất khả thi vì mỗi đường chỉ qua tối đa 3 điểm của lưới 3×3, 3 đoạn nối tiếp trùng 2 đầu mút chỉ qua tối đa 3+2+2 = 7 < 9 điểm, hoặc tổng tối đa 3×3 - 2 = 7 điểm nếu nối đỉnh tại điểm lưới, tối đa 3+3+2 = 8 < 9 điểm)!'
  ],
  [
    'Một bể nước có hai vòi cấp và một vòi tháo ở đáy: vòi A chảy một mình đầy bể trong 3 giờ, vòi B chảy một mình đầy bể trong 4 giờ, còn vòi tháo C tháo cạn bể đầy trong 6 giờ. Nếu bể đang cạn mà mở đồng thời cả ba vòi A, B và C cùng một lúc thì sau bao lâu bể sẽ đầy nước?',
    'Đầy sau 2 giờ 24 phút',
    ['Đầy sau 2 giờ 30 phút', 'Đầy sau 2 giờ 15 phút', 'Đầy sau đúng 2 giờ'],
    'Trong 1 giờ, lượng nước thực tăng thêm trong bể là 1/3 + 1/4 - 1/6 = (4 + 3 - 2)/12 = 5/12 bể. Vậy thời gian đầy bể là 12/5 giờ = 2,4 giờ = 2 giờ 24 phút!'
  ],
  [
    'Có 64 đội tuyển rô-bốt tham gia vòng chung kết. Thể thức đặc biệt "Nhánh thắng – Nhánh thua" quy định một đội chỉ bị loại khỏi giải khi đã THUA ĐỦ 2 TRẬN (đội vô địch cuối cùng có thể chưa thua trận nào hoặc đã thua 1 trận). Hỏi toàn giải đấu có thể diễn ra ÍT NHẤT bao nhiêu trận để xác định nhà vô địch?',
    'Ít nhất 126 trận đấu',
    ['Ít nhất 63 trận đấu', 'Ít nhất 127 trận đấu', 'Ít nhất 128 trận đấu'],
    'Để tìm ra 1 đội vô địch duy nhất, cả 63 đội còn lại đều phải bị loại (mỗi đội nhận đúng 2 trận thua → cần 63 × 2 = 126 trận thua). Nếu đội vô địch toàn thắng (0 trận thua), mỗi trận tạo ra đúng 1 đội thua nên số trận ít nhất chính là 126 trận (và nhiều nhất 127 trận nếu đội vô địch cũng thua 1 trận)!'
  ],
  [
    'Một chú kiến đứng ở tâm một chiếc đĩa quay tròn bán kính 1 m đang quay đều với tốc độ 1 vòng mỗi phút. Chú kiến bò thẳng từ tâm đĩa hướng dọc theo một đường bán kính vẽ trên mặt đĩa ra tới mép đĩa với tốc độ bò so với mặt đĩa là 1 m/phút. Hỏi từ lúc xuất phát ở tâm đến lúc chạm mép đĩa, chú kiến mất bao lâu và khi ấy chiếc đĩa đã quay được bao nhiêu vòng?',
    'Mất 1 phút, đĩa quay 1 vòng',
    ['Mất 2 phút, đĩa quay 2 vòng', 'Mất π phút, đĩa quay π vòng', 'Kiến không bao giờ tới mép đĩa'],
    'Chuyển động quay của đĩa vuông góc với phương bán kính nên hoàn toàn không làm thay đổi vận tốc dọc theo vạch bán kính trên đĩa! Khoảng cách theo vạch bán kính là 1 m, vận tốc dọc vạch là 1 m/phút nên kiến chạm mép sau đúng 1 phút (đúng lúc đĩa quay tròn 1 vòng)!'
  ],
  [
    'Một mật khẩu mở két sắt gồm 3 chữ số khác nhau. Thám tử thử 4 mã số và nhận được gợi ý chính xác như sau:\n- 682: Có 1 chữ số đúng và đặt ĐÚNG vị trí.\n- 614: Có 1 chữ số đúng nhưng đặt SAI vị trí.\n- 206: Có 2 chữ số đúng nhưng cả hai đều đặt SAI vị trí.\n- 738: Không có chữ số nào đúng.\n- 780: Có 1 chữ số đúng nhưng đặt SAI vị trí.\nMật khẩu 3 chữ số đó là gì?',
    'Mật khẩu là 042',
    ['Mật khẩu là 062', 'Mật khẩu là 402', 'Mật khẩu là 204'],
    'Từ (738) loại 7, 3, 8. Từ (780) suy ra 0 đúng nhưng không ở cuối. Giữa (682) và (614): chữ số 6 không thể đúng (vì nếu 6 đúng ở đầu trong 682 thì ở 614 nó cũng ở đầu chứ không thể sai vị trí!) => loại 6, suy ra từ (682) chữ số 2 đúng ở vị trí CUỐI (__2). Từ (206) có 0 và 2 đúng sai vị trí => 0 không ở giữa và không ở cuối nên 0 đứng ĐẦU (0_2). Từ (614) cần 1 chữ số đúng đặt sai vị trí cho ô GIỮA => không thể là 1 (đang ở giữa), vậy chính là 4! Ghép lại: 042!'
  ],
  [
    'Trên một hòn đảo hình tròn, một ngọn hải đăng đặt tại tâm O và bức tường bao bờ đảo là đường tròn bán kính R. Một người chèo xuồng từ tâm O bị sương mù che khuất nhưng luôn bơi được với vận tốc tối đa bằng 1/4 vận tốc chạy của người canh bờ chạy dọc trên đường tròn biên (v_xuồng = v/4, v_bờ = v). Nếu người chèo xuồng khéo léo lượn vòng ở vùng tâm để luôn giữ mình ngược hướng tâm với người canh bờ trước khi lao thẳng ra biên, tại bán kính r tối đa gần tới bao nhiêu phần của R thì xuồng vẫn còn quay góc nhanh hơn người trên bờ?',
    'Trong vùng bán kính r < R/4',
    ['Chỉ tại đúng một điểm tâm r = 0', 'Trong toàn bộ vùng r < R/2', 'Trong vùng bán kính r < 3R/4'],
    'Vận tốc góc tối đa của người trên bờ là ω_bờ = v / R. Tại bán kính r, vận tốc góc của xuồng chạy tiếp tuyến là ω_xuồng = (v/4) / r = v / (4r). Khi r < R/4 thì ω_xuồng > ω_bờ nên xuồng luôn điều chỉnh nằm đối tâm (cách người trên bờ nửa vòng πR = 3,14R), để từ biên r ≈ R/4 chỉ cần bơi thẳng 0,75R (tốn thời gian 3R/v < 3,14R/v) cập bờ thoát kịp trước khi người canh chạy tới!'
  ],
  [
    'Liệu có thể viết một hàng ngang gồm 10 số sao cho tổng của 4 số liên tiếp bất kì luôn DƯƠNG, nhưng tổng của cả 10 số cộng lại lại là một số ÂM không?',
    'Hoàn toàn có thể viết được',
    ['Không thể vì 10 lớn hơn hai lần 4', 'Không thể vì mọi số đều phải dương', 'Chỉ làm được khi tổng bằng đúng 0'],
    'Ví dụ dãy (-3, -3, 10, -3, -3, -3, 10, -3, -3, -3): mọi cụm 4 số liên tiếp đều chứa một số 10 ở vị trí 3 hoặc 7 và ba số -3 nên tổng luôn bằng +1 > 0, nhưng tổng cả 10 số là 2×10 + 8×(-3) = -4 < 0!'
  ],
  [
    'Nhưng nếu kéo dài hàng ngang trên lên thành 11 số với yêu cầu: tổng của 4 số liên tiếp bất kì luôn DƯƠNG và tổng của 7 số liên tiếp bất kì luôn ÂM, thì dãy 11 số như vậy có tồn tại không?',
    'Không tồn tại dãy 11 số như vậy',
    ['Vẫn tồn tại vô số dãy 11 số', 'Chỉ tồn tại khi các số là phân số', 'Tồn tại khi số chính giữa bằng 0'],
    'Lập bảng 7 hàng (mỗi hàng là 4 số liên tiếp từ vị trí i đến i+3 với i = 1..7): tổng cả bảng gồm 7 hàng Dương nên tổng > 0; mặt khác đọc bảng theo 4 cột (mỗi cột là 7 số liên tiếp từ j đến j+6 với j = 1..4) đều Âm nên tổng < 0 — mâu thuẫn tuyệt đối!'
  ],
  [
    'Một thanh sô-cô-la hình chữ nhật chia sẵn thành lưới 6 × 8 gồm 48 ô vuông nhỏ. Mỗi lần bẻ, em chỉ được cầm 1 mảnh đang có và bẻ thẳng theo rãnh thành 2 mảnh nhỏ hơn (không được xếp chồng nhiều mảnh để bẻ cùng lúc). Cần tất cả bao nhiêu lần bẻ để tách rời toàn bộ 48 ô vuông nhỏ?',
    'Luôn cần đúng 47 lần bẻ',
    ['Cần tối thiểu 12 lần bẻ', 'Cần tối thiểu 24 lần bẻ', 'Tùy cách bẻ từ 14 đến 47 lần'],
    'Bất biến số mảnh: ban đầu có 1 mảnh nguyên; mỗi lần bẻ đúng 1 mảnh thành 2 mảnh chỉ làm tổng số mảnh tăng thêm đúng 1! Muốn từ 1 mảnh thành 48 mảnh rời bắt buộc phải bẻ đúng 48 - 1 = 47 lần dù bẻ theo thứ tự nào!'
  ],
  [
    'Có 9 đồng xu bề ngoài giống hệt nhau gồm 8 đồng thật nặng bằng nhau và 1 đồng giả KHÁC khối lượng (chưa biết nặng hơn hay nhẹ hơn đồng thật), kèm thêm 1 đồng xu chuẩn đã đánh dấu thật ở ngoài. Dùng cân đĩa hai bên, cần tối thiểu mấy lần cân để xác định được chiếc đồng xu giả trong 9 đồng kia?',
    'Tối thiểu 3 lần cân',
    ['Tối thiểu 2 lần cân', 'Tối thiểu 4 lần cân', 'Tối thiểu 5 lần cân'],
    'Có 9 đồng × 2 khả năng (nặng/nhẹ) = 18 trạng thái cần phân biệt, trong khi 2 lần cân đĩa chỉ có tối đa 3² = 9 kết quả cân nên không đủ; với 3 lần cân (3³ = 27) ta chắc chắn tìm ra đồng giả!'
  ],
  [
    'Trên mặt hồ tròn yên ả, 3 chú vịt con cùng bơi ngẫu nhiên độc lập đến 3 vị trí bất kì trên mặt hồ. Xác suất để cả 3 chú vịt cùng nằm trọn trong MỘT NỬA MẶT HỒ (có một đường kính chia đôi mặt hồ sao cho cả 3 chú vịt nằm cùng một phía của đường kính đó) bằng bao nhiêu khi xét vị trí góc quanh tâm hồ?',
    'Xác suất bằng 3/4',
    ['Xác suất bằng 1/2', 'Xác suất bằng 1/4', 'Xác suất bằng 3/8'],
    'Chiếu 3 vị trí theo tia từ tâm ra biên: mỗi chú vịt mở đầu một cung nửa vòng tròn theo chiều kim đồng hồ chứa cả hai chú kia với xác suất (1/2) × (1/2) = 1/4. Ba sự kiện rời nhau cho tổng xác suất 3 × (1/4) = 3/4!'
  ],
  [
    'Một con robot nhảy trên trục số nguyên xuất phát từ điểm 0. Bước thứ 1 robot nhảy độ dài 1 đơn vị (sang +1 hoặc -1), bước thứ 2 nhảy 2 đơn vị, ..., bước thứ k nhảy k đơn vị (trái hoặc phải tùy chọn). Cần tối thiểu bao nhiêu bước nhảy để robot dừng lại đúng tại điểm có tọa độ +10?',
    'Tối thiểu 4 bước nhảy',
    ['Tối thiểu 5 bước nhảy', 'Tối thiểu 6 bước nhảy', 'Tối thiểu 3 bước nhảy'],
    'Sau 3 bước tổng tối đa là 1 + 2 + 3 = 6 < 10. Sau 4 bước tổng là 1 + 2 + 3 + 4 = 10 vừa khít đạt tọa độ +10 bằng 4 bước tiến liên tiếp!'
  ],
  [
    'Vẫn chú robot nhảy bước thứ k dài k đơn vị từ điểm 0 như trên, nhưng lần này đích đến là tọa độ +9. Cần tối thiểu bao nhiêu bước nhảy để robot dừng đúng tại điểm +9?',
    'Tối thiểu 5 bước nhảy',
    ['Tối thiểu 4 bước nhảy', 'Tối thiểu 6 bước nhảy', 'Tối thiểu 7 bước nhảy'],
    'Tổng S_k = 1 + 2 + ... + k phải ≥ 9 và cùng tính chẵn lẻ với 9 (vì đổi dấu bước j làm tổng giảm 2j là số chẵn). Với k = 4 thì S_4 = 10 (chẵn); với k = 5 thì S_5 = 15 (lẻ, nhảy +1 + 2 - 3 + 4 + 5 = 9) nên cần tối thiểu 5 bước!'
  ],
  [
    'Một bàn cờ vua 8 × 8 đặt 8 quân Xe sao cho không có hai quân Xe nào ăn được nhau (mỗi hàng có đúng 1 quân Xe và mỗi cột có đúng 1 quân Xe). Nếu bàn cờ tô hai màu Đen – Trắng xen kẽ chuẩn, số lượng quân Xe đứng trên các ô màu Đen luôn có tính chất bất biến nào?',
    'Luôn là một số chẵn (0, 2, 4, 6 hoặc 8)',
    ['Luôn bằng đúng 4 quân Xe trên ô Đen', 'Có thể là bất kì số nào từ 0 đến 8', 'Luôn là một số lẻ (1, 3, 5 hoặc 7)'],
    'Ô ở hàng i, cột j có màu xác định bởi tính chẵn lẻ của (i + j). Cộng (i + j) của cả 8 quân Xe bằng 2 × (1+2+...+8) = 72 (số chẵn), suy ra số quân Xe có (i + j) lẻ (cùng một màu ô) luôn là một số chẵn!'
  ],
  [
    'Hai đội kéo co A và B có lực kéo không đổi: lần 1, 4 bạn giống nhau của đội A kéo hòa với 5 bạn giống nhau của đội B. Lần 2, 1 bạn đội A và 2 bạn đội B đứng chung một đầu dây đấu với chú gấu máy ở đầu kia thì cũng vừa hòa. Ở lần 3, cần đúng bao nhiêu bạn đội A để kéo hòa với (chú gấu máy + 3 bạn đội B)?',
    'Cần đúng 5 bạn đội A',
    ['Cần đúng 4 bạn đội A', 'Cần đúng 6 bạn đội A', 'Cần đúng 7 bạn đội A'],
    'Đặt sức kéo mỗi bạn đội B là 4 đơn vị thì mỗi bạn đội A có sức kéo 5 đơn vị (vì 4A = 5B = 20). Sức kéo chú gấu máy là 1A + 2B = 5 + 8 = 13 đơn vị. Vậy (gấu máy + 3B) = 13 + 12 = 25 đơn vị = đúng 5 bạn đội A!'
  ],
  [
    'Trong một giải đấu bóng bàn có 10 vận động viên thi đấu vòng tròn 1 lượt (không có trận hòa). Kết thúc giải, người ta tính tổng bình phương số trận thắng của cả 10 người và tổng bình phương số trận thua của cả 10 người. Hai tổng bình phương này có quan hệ gì với nhau?',
    'Hai tổng luôn bằng nhau tuyệt đối',
    ['Tổng bình phương trận thắng lớn hơn', 'Tổng bình phương trận thua lớn hơn', 'Tùy thuộc kết quả từng trận cụ thể'],
    'Mỗi người đấu 9 trận nên l_i = 9 - w_i. Tổng (w_i² - l_i²) = tổng (w_i - l_i)(w_i + l_i) = 9 × (tổng w_i - tổng l_i) = 9 × 0 = 0 (vì tổng số trận thắng cả giải luôn bằng tổng số trận thua) => hai tổng bình phương luôn bằng nhau!'
  ],
  [
    'Một con dốc lên đỉnh hải đăng dài 3 km. Xe điện leo lên dốc với vận tốc 20 km/h và thả trôi xuống đúng con dốc đó với vận tốc 30 km/h. Tính vận tốc trung bình của xe điện trên cả chuyến đi lên rồi quay xuống chân dốc?',
    'Trung bình 24 km/h',
    ['Trung bình 25 km/h', 'Trung bình 26 km/h', 'Trung bình 22,5 km/h'],
    'Tổng quãng đường cả lên và xuống là 6 km. Tổng thời gian = 3/20 + 3/30 = 5/20 = 1/4 giờ. Vận tốc trung bình = 6 : (1/4) = 24 km/h!'
  ],
  [
    'Có 100 học sinh xếp hàng ngang. Thầy giáo muốn phát mũ Đỏ hoặc mũ Xanh sao cho trong bất kì nhóm 3 bạn đứng liền kề nào cũng có ít nhất 2 bạn đội mũ Đỏ, đồng thời trong bất kì nhóm 5 bạn đứng liền kề nào cũng có ít nhất 2 bạn đội mũ Xanh. Hỏi có thể xếp được hàng 100 bạn thỏa mãn cả hai điều kiện đó không?',
    'Không thể xếp được hàng như vậy',
    ['Xếp được với tối đa 67 mũ Đỏ', 'Xếp được với tối đa 60 mũ Đỏ', 'Xếp được với đúng 50 mũ Đỏ'],
    'Do mọi nhóm 3 bạn liền kề có tối đa 1 mũ Xanh, hai bạn đội mũ Xanh gần nhau nhất phải cách nhau ít nhất 2 bạn mũ Đỏ ở giữa (dạng X – Đ – Đ – X). Nhưng ngay tại cụm 5 bạn (Đ – Đ – X – Đ – Đ) chỉ có duy nhất 1 mũ Xanh, vi phạm điều kiện thứ hai! Vậy với từ 7 bạn trở lên đã không thể tồn tại cách xếp!'
  ],
  [
    'Trong các số tự nhiên từ 1 đến 2026, nếu nhân tất cả lại thành tích L = 1 × 2 × 3 × ... × 2026 rồi cộng các chữ số của L lặp đi lặp lại cho đến khi chỉ còn một chữ số duy nhất từ 1 đến 9, kết quả cuối cùng bằng mấy?',
    'Kết quả luôn bằng 9',
    ['Kết quả luôn bằng 1', 'Kết quả luôn bằng 6', 'Kết quả luôn bằng 3'],
    'Tích 2026! là số dương chia hết cho 9 (vì chứa thừa số 9), mà mọi số nguyên dương chia hết cho 9 khi cộng rút gọn tổng các chữ số liên tiếp đến 1 chữ số đều luôn bằng 9!'
  ],
  [
    'Trong phép tính mật mã nổi tiếng viết theo cột dọc: SEND + MORE = MONEY (mỗi chữ cái khác nhau ứng với một chữ số khác nhau từ 0..9, chữ số đầu S và M khác 0), chỉ bằng suy luận hàng cao nhất ta biết ngay cặp chữ số (M, O) bắt buộc bằng bao nhiêu?',
    'M bằng 1 và O bằng 0',
    ['M bằng 1 và O bằng 2', 'M bằng 2 và O bằng 0', 'M bằng 1 và O bằng 9'],
    'Cộng hai số 4 chữ số sinh ra số 5 chữ số MONEY nên số nhớ hàng chục nghìn M = 1. Ở cột hàng nghìn: S + 1 + nhớ (0 hoặc 1) ≥ 10 nên O không thể bằng 1 (trùng M) mà bắt buộc O = 0!'
  ],
  [
    'Có một hồ nước hình vuông với 4 cây cổ thụ mọc sát 4 đỉnh góc hồ. Người dân muốn đào mở rộng diện tích mặt hồ tăng lên GẤP ĐÔI diện tích cũ, sao cho mặt hồ mới vẫn là một HÌNH VUÔNG và cả 4 cây cổ thụ vẫn đứng nguyên vẹn ở sát bờ hồ. Cách làm nào thực hiện được?',
    'Đào hình vuông mới xoay nghiêng 45 độ nhận 4 cây làm trung điểm 4 cạnh mới',
    ['Không thể mở rộng gấp đôi mà vẫn giữ được hình vuông và 4 cây cổ thụ', 'Đào mở rộng đều cả 4 cạnh cũ lùi ra phía sau lưng cả 4 cây cổ thụ đó', 'Chỉ mở rộng kéo dài về một phía Đông của hồ thêm đúng bằng cạnh hồ cũ'],
    'Vẽ hình vuông mới có 4 cạnh đi qua 4 đỉnh hồ cũ và vuông góc với hai đường chéo hồ cũ: 4 cây cổ thụ nằm ngay trung điểm 4 bờ hồ mới, còn diện tích tăng đúng gấp đôi!'
  ],
  [
    'Một lọ thuốc có 100 viên vitamin nguyên, mỗi sáng bác Ba uống đúng nửa viên (nếu lấy ra viên nguyên thì bẻ đôi uống một nửa, thả nửa còn lại vào lọ; nếu lấy ra nửa viên thì uống luôn). Hỏi vào buổi sáng ngày thứ 200, trước khi bác Ba mở nắp lấy thuốc, trong lọ chắc chắn còn lại gì?',
    'Chắc chắn còn đúng 1 nửa viên',
    ['Có thể còn 1 viên nguyên vẹn', 'Có thể còn 2 nửa viên rời nhau', 'Trong lọ đã hết sạch từ hôm qua'],
    'Mỗi sáng lượng thuốc trong lọ giảm chính xác 0,5 viên. Sau 199 buổi sáng đã uống 199 × 0,5 = 99,5 viên, nên sáng ngày thứ 200 trong lọ bắt buộc còn đúng 0,5 viên (tức 1 nửa viên duy nhất)!'
  ],
  [
    'Trên đảo có một dãy 9 hòn đá bước chân qua suối đánh số từ 1 đến 9. Một chú ếch xuất phát từ hòn đá số 1 muốn nhảy qua tất cả 9 hòn đá, mỗi hòn đá chạm ĐÚNG 1 LẦN và kết thúc tại hòn đá số 9, biết mỗi cú nhảy chỉ có độ dài 2 bước hoặc 3 bước (tiến hoặc lùi: i±2 hoặc i±3). Chú ếch có thực hiện được không?',
    'Thực hiện được trọn vẹn cả 9 hòn đá',
    ['Không thể vì hòn đá số 2 bị bỏ sót', 'Không thể vì bước nhảy chẵn lẻ mâu thuẫn', 'Chỉ đi qua tối đa được 8 hòn đá'],
    'Lộ trình đi qua đủ cả 9 hòn đá đúng 1 lần bằng các bước ±2 và ±3 là: 1 → 3 → 6 → 8 → 5 → 2 → 4 → 7 → 9 (các bước nhảy lần lượt: +2, +3, +2, -3, -3, +2, +3, +2)!'
  ],
  [
    'Có 3 sợi dây cháy không đều, mỗi sợi đốt một đầu cháy hết trong đúng 60 phút. Lúc đầu đốt đồng thời 2 đầu sợi 1 và 1 đầu sợi 2 (chưa đốt sợi 3); ngay khi sợi 1 tắt hết thì đốt nốt đầu kia của sợi 2; ngay khi sợi 2 tắt hết thì đốt đồng thời cả 2 đầu sợi 3. Khi sợi 3 cháy hết, ta đo được chính xác bao nhiêu phút?',
    'Đo được đúng 75 phút',
    ['Đo được đúng 70 phút', 'Đo được đúng 80 phút', 'Đo được đúng 90 phút'],
    'Sợi 1 đốt 2 đầu cháy hết ở mốc 30 phút; sợi 2 còn 30 phút đốt hai đầu cháy hết sau 15 phút nữa (mốc 45 phút); sợi 3 đốt cả 2 đầu cháy hết sau 30 phút nữa: 30 + 15 + 30 = 75 phút!'
  ],
  [
    'Trong một chiếc hộp tối có 15 viên bi Đỏ, 15 viên bi Xanh và 15 viên bi Vàng. Không nhìn vào hộp, cần lấy ra ít nhất bao nhiêu viên bi để CHẮC CHẮN trong số bi lấy ra có ít nhất 5 viên bi CÙNG MỘT MÀU?',
    'Lấy ít nhất 13 viên bi',
    ['Lấy ít nhất 15 viên bi', 'Lấy ít nhất 12 viên bi', 'Lấy ít nhất 16 viên bi'],
    'Theo nguyên lí Dirichlet: trường hợp xấu nhất 12 viên đầu gồm 4 Đỏ + 4 Xanh + 4 Vàng; viên thứ 13 chắc chắn làm một màu đạt đủ 5 viên!'
  ],
  [
    'Một chiếc xe tải chở gỗ qua cầu có đồng hồ công-tơ-mét hiển thị số đối xứng 15951 km. Bác tài lái xe chạy đều thêm đúng 2 giờ nữa thì thấy công-tơ-mét chuyển sang số đối xứng tiếp theo gần nhất! Hỏi bác tài đã lái xe với vận tốc trung bình bao nhiêu km/h trong 2 giờ đó?',
    'Vận tốc 55 km/h',
    ['Vận tốc 50 km/h', 'Vận tốc 60 km/h', 'Vận tốc 110 km/h'],
    'Số đối xứng nhỏ nhất lớn hơn 15951 là 16061 km. Quãng đường đi được là 16061 - 15951 = 110 km trong 2 giờ, nên vận tốc trung bình là 110 : 2 = 55 km/h!'
  ]
]

export const questions: readonly Question[] = buildDoMeoPool('hard', hardItems, 64)
