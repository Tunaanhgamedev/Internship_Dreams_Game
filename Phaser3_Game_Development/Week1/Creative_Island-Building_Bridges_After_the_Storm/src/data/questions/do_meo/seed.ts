import { buildSubjectBank, type SubjectCurriculumData } from '../types'

const doMeoData: SubjectCurriculumData = {
  1: {
    easy: [
      {
        title: 'Đố vui đồ vật quanh em',
        description: 'Câu đố dân gian và đố mẹo dễ thương lớp 1.',
        questions: [
          ['Cái gì có mặt, có kim, tích tắc chạy mãi ngày đêm chẳng ngừng?', ['Cái đồng hồ', 'Cái chổi', 'Cái bàn', 'Quyển vở'], 0, 'Đồng hồ có mặt số, kim giờ kim phút và kêu tích tắc suốt ngày đêm.'],
          ["Con gì có cổ dài, ăn lá trên cao, thân đầy đốm nâu vàng?",["Con vịt","Con mèo","Hươu cao cổ","Con cá"],2,"Hươu cao cổ nổi tiếng với chiếc cổ rất dài để ăn lá cây cao."]
        ]
      },
      {
        title: 'Đố vui con vật quen thuộc',
        description: 'Quan sát đặc điểm thú vị của các loài vật.',
        questions: [
          ["Cái gì càng rửa càng bẩn?",["Đôi tay","Cái bát","Cái khăn","Nước"],3,"Nước dùng để rửa đồ bẩn nên chính nước sẽ bị bẩn đi!"],
          ['Con gì sáng sớm gọi mọi người thức dậy bằng tiếng "Ò ó o..."?', ['Gà trống', 'Con bò', 'Con chó', 'Con rùa'], 0, 'Gà trống gáy "ò ó o" báo hiệu bình minh mỗi sáng.']
        ]
      }
    ],
    medium: [
      {
        title: 'Mẹo đếm thông minh lớp 1',
        description: 'Cẩn thận kẻo bị lừa khi đếm số lượng!',
        questions: [
          ['Trên cây có 5 con chim, bác thợ săn bắn "đoàng" một phát (không trúng con nào). Hỏi trên cây còn mấy con chim?', ['0 con (vì nghe tiếng súng bay hết)', '5 con', '4 con', '1 con'], 0, 'Nghe tiếng súng nổ, tất cả 5 con chim đều giật mình bay mất!'],
          ['Một đàn vịt có 1 con đi trước, 1 con đi giữa và 1 con đi sau. Đàn vịt có ít nhất mấy con?', ['3 con', '5 con', '4 con', '6 con'], 0, 'Chỉ cần 3 con xếp hàng dọc là có đủ: 1 trước, 1 giữa, 1 sau.']
        ]
      },
      {
        title: 'Đố mẹo thiên nhiên',
        description: 'Suy nghĩ linh hoạt về hiện tượng quen thuộc.',
        questions: [
          ['Cái gì có chân mà không biết đi, có mặt mà không có mắt?', ['Cái bàn', 'Con kiến', 'Con cá', 'Quả bóng'], 0, 'Cái bàn có 4 chân bàn và mặt bàn nhưng đứng yên một chỗ.'],
          ['Cái gì đi nằm, đứng nằm, nhưng nằm thì lại đứng?', ['Bàn chân', 'Đôi tay', 'Cái mũ', 'Cái gối'], 0, 'Khi ta đứng hoặc đi, bàn chân áp ngang (nằm); khi ta nằm ngủ, bàn chân dựng thẳng (đứng).']
        ]
      }
    ],
    hard: [
      {
        title: 'Tư duy điểm tựa & nối ván',
        description: 'Suy luận thực tế vượt suối trên đảo.',
        questions: [
          ['Ba tấm ván nối thẳng hàng nhau bắc qua suối (hai đầu ngoài tựa vào hai bờ). Cần đỡ bao nhiêu mối nối ở giữa dòng?', ['2 mối nối', '3 mối nối', '1 mối nối', '4 mối nối'], 0, 'Giữa 3 tấm ván xếp nối tiếp có đúng 2 chỗ tiếp giáp cần điểm tựa.'],
          ["Trong một cuộc thi chạy, em vượt qua người đứng thứ 2. Lúc này em đang đứng thứ mấy?",["Thứ 4","Thứ 1","Thứ 3","Thứ 2"],3,"Vượt qua người thứ 2 thì em thế chỗ của họ, tức là đứng thứ 2 (chưa vượt người thứ 1)."]
        ]
      },
      {
        title: 'Đố mẹo so sánh bất ngờ',
        description: 'Đọc thật kĩ từng chữ trong câu hỏi.',
        questions: [
          ['1 kg bông và 1 kg sắt, cái nào nặng hơn?', ['Nặng bằng nhau (đều là 1 kg)', '1 kg sắt nặng hơn', '1 kg bông nặng hơn', 'Không cân được'], 0, 'Cả hai đều có khối lượng đúng 1 kg nên nặng bằng nhau!'],
          ["Cái gì luôn đi lên mà không bao giờ đi xuống?",["Quả bóng bay","Tuổi tác của con người","Cầu thang máy","Mực nước sông"],1,"Mỗi năm tuổi của chúng ta chỉ tăng lên chứ không bao giờ giảm xuống."]
        ]
      }
    ]
  },
  2: {
    easy: [
      {
        title: 'Đố mẹo chữ cái & thời gian',
        description: 'Những câu đố vui rèn sự nhanh trí.',
        questions: [
          ["Tháng nào trong năm có 28 ngày?",["Không có tháng nào","Chỉ riêng tháng 2","Chỉ tháng 1","Tất cả 12 tháng (tháng nào cũng có ít nhất 28 ngày)"],3,"Tháng 2 có 28 (hoặc 29) ngày, còn các tháng khác có 30–31 ngày nên tháng nào cũng có ngày 28!"],
          ["Cái gì có răng mà không bao giờ cắn ai?",["Con mèo","Con chó","Con cá sấu","Cái lược (hoặc cái cưa)"],3,"Cái lược có rất nhiều răng lược dùng để chải tóc."]
        ]
      },
      {
        title: 'Đố vui đồ dùng hàng ngày',
        description: 'Nhìn sự vật dưới góc độ hài hước.',
        questions: [
          ['Cái gì càng kéo càng ngắn?', ['Cuộn chỉ đang may (hoặc sợi dây đang bị cắt dần)', 'Sợi dây thun mới', 'Cái thước gỗ', 'Cây cầu đá'], 0, 'Càng kéo dùng dần hoặc cắt ngắn thì cuộn chỉ càng ngắn lại.'],
          ['Cái gì có mắt mà không nhìn thấy gì?', ['Quả dứa (hoặc cây kim khâu)', 'Con cú mèo', 'Cái kính lúp', 'Bóng đèn'], 0, 'Quả dứa có nhiều "mắt dứa", kim khâu có "lỗ/mắt kim" nhưng không nhìn thấy.']
        ]
      }
    ],
    medium: [
      {
        title: 'Bài toán trồng cây & khoảng cách',
        description: 'Cẩn thận bẫy "số cây" và "số khoảng trống"!',
        questions: [
          ["Trồng 5 cây thẳng hàng cách đều nhau 2 m. Khoảng cách từ cây đầu tiên đến cây thứ 5 là bao nhiêu mét?",["12 m","10 m","8 m","6 m"],2,"Giữa 5 cây chỉ có 4 khoảng trống: 4 × 2 = 8 m."],
          ["Bác thợ mộc cưa một khúc gỗ dài thành 4 đoạn bằng nhau. Bác phải cưa ít nhất mấy nhát?",["4 nhát","3 nhát","5 nhát","2 nhát"],1,"Mỗi nhát cưa tăng thêm 1 đoạn, nên để có 4 đoạn chỉ cần 3 nhát cưa."]
        ]
      },
      {
        title: 'Mẹo logic gia đình',
        description: 'Đọc kĩ mối quan hệ trong câu đố.',
        questions: [
          ["Bố của Lan có 3 người con: Xuân, Hạ và ... người con thứ ba tên là gì?",["Đông","Thu","Lan","Mai"],2,"Đề bài nói \"Bố của Lan\" nên người con thứ ba chính là Lan!"],
          ["Nếu có 3 quả táo trên bàn và em lấy đi 2 quả, em đang có bao nhiêu quả táo?",["3 quả","1 quả","2 quả","0 quả"],2,"Em lấy đi 2 quả nên trong tay em đang có đúng 2 quả táo."]
        ]
      }
    ],
    hard: [
      {
        title: 'Bẫy tư duy chữ nghĩa lớp 2',
        description: 'Đố mẹo tinh ý về số lượng và quy luật.',
        questions: [
          ["Có 4 tấm ván nối thẳng hàng nhau, 1 mối nối giữa dòng đã có tảng đá đỡ. Cần thêm mấy chiếc phao đỡ các mối nối còn lại?",["1 chiếc phao","3 chiếc phao","4 chiếc phao","2 chiếc phao"],3,"4 tấm ván nối thẳng có 3 mối nối; đã có 1 đá đỡ nên cần 3 - 1 = 2 phao."],
          ['Một con ốc sên leo tường cao 5 m. Ban ngày leo lên 3 m, ban đêm tụt xuống 2 m. Đến ngày thứ mấy ốc sên chạm đỉnh tường?', ['Ngày thứ 3', 'Ngày thứ 5', 'Ngày thứ 4', 'Ngày thứ 2'], 0, 'Hết ngày 1 ở 1 m; hết ngày 2 ở 2 m; sang ngày 3 leo thêm 3 m đạt đúng 5 m (chạm đỉnh luôn!).']
        ]
      },
      {
        title: 'Suy luận chọn vật đúng',
        description: 'Bài toán tư duy nhanh trí lớp 2.',
        questions: [
          ["Trong phòng tối có 1 cây nến, 1 đèn dầu và 1 bếp củi. Em chỉ có 1 que diêm duy nhất, em sẽ thắp cái gì trước tiên?",["Bếp củi","Cây nến","Đèn dầu","Que diêm"],3,"Phải quẹt cháy que diêm trước thì mới châm được các vật khác!"],
          ['Một chiếc xe buýt không có hành khách. Trạm 1 lên 5 người, trạm 2 xuống 2 người và lên 3 người. Hỏi tài xế tên là gì? (Biết em là tài xế)', ['Tên của chính em', '6 người', '8 người', 'Không biết'], 0, 'Đề bài đánh lạc hướng bằng phép tính nhưng câu hỏi lại hỏi tên tài xế — chính là em!']
        ]
      }
    ]
  },
  3: {
    easy: [
      {
        title: 'Đố mẹo đồng hồ và thời gian',
        description: 'Tính thời gian khéo léo không bị mắc bẫy.',
        questions: [
          ["Luộc 1 quả trứng gà mất 5 phút để chín. Hỏi luộc cùng lúc 5 quả trứng trong một nồi lớn mất bao nhiêu phút?",["10 phút","25 phút","5 phút","15 phút"],2,"Luộc cùng lúc trong một nồi thì cả 5 quả đều chín sau đúng 5 phút."],
          ["Phơi 1 chiếc áo ngoài nắng mất 2 giờ thì khô. Phơi 4 chiếc áo cùng lúc trên dây phơi mất bao lâu?",["6 giờ","8 giờ","4 giờ","2 giờ"],3,"Cả 4 chiếc áo cùng đón nắng gió đồng thời nên vẫn khô sau 2 giờ."]
        ]
      },
      {
        title: 'Đố vui ngôn ngữ tiếng Việt',
        description: 'Chơi chữ và đố mẹo từ vựng thú vị.',
        questions: [
          ['Từ tiếng Việt nào giữ nguyên thì là tên một loài chim trắng hay đứng ở ruộng, bỏ dấu huyền đi thành động từ co lại?', ['Cò – Co', 'Gà – Ga', 'Bò – Bo', 'Vịt – Vit'], 0, '"Cò" là loài chim lội ruộng, bỏ dấu huyền thành "Co".'],
          ["Cái gì càng chia cho nhiều người lại càng còn nhiều hơn?",["Tờ tiền giấy","Chiếc bánh kem","Ly nước cam","Kiến thức và niềm vui"],3,"Chia sẻ kiến thức và niềm vui giúp cả người cho lẫn người nhận đều giàu có hơn."]
        ]
      }
    ],
    medium: [
      {
        title: 'Bài toán qua sông kinh điển',
        description: 'Sắp xếp lượt chở để tối ưu số chuyến bè.',
        questions: [
          ["Có 3 kiện hàng, mỗi kiện nặng 4 kg. Chiếc bè chỉ chở tối đa 7 kg mỗi chuyến. Ít nhất cần bao nhiêu chuyến để chở hết?",["4 chuyến","2 chuyến","1 chuyến","3 chuyến"],3,"Vì 4 + 4 = 8 kg > 7 kg nên không thể chở 2 kiện cùng lúc; bắt buộc chở từng kiện (3 chuyến)."],
          ["Ba bạn An, Bình, Chi đứng xếp hàng. An không đứng đầu, Chi đứng ngay sau Bình. Ai đứng đầu hàng?",["Không xác định được","An","Chi","Bình"],3,"Nếu Bình đứng thứ 2 thì Chi đứng thứ 3, suy ra An đứng đầu (trái đề). Vậy Bình đứng 1, Chi đứng 2, An đứng 3."]
        ]
      },
      {
        title: 'Mẹo hình học & que diêm',
        description: 'Tư duy không gian với hình vuông và tam giác.',
        questions: [
          ['Cần ít nhất bao nhiêu que diêm bằng nhau để xếp thành 2 hình tam giác đều chung 1 cạnh?', ['5 que diêm', '6 que diêm', '4 que diêm', '7 que diêm'], 0, 'Hai tam giác tách rời cần 6 que, nhưng ghép chung 1 cạnh ở giữa chỉ cần 5 que.'],
          ["Cắt bỏ 1 góc của một tờ giấy hình vuông bằng một nhát kéo thẳng. Tờ giấy còn lại có mấy góc?",["2 góc","3 góc","4 góc","5 góc"],3,"Cắt 1 góc tạo ra 2 góc mới thay cho 1 góc cũ: 4 - 1 + 2 = 5 góc!"]
        ]
      }
    ],
    hard: [
      {
        title: 'Suy luận bác sĩ & viên thuốc',
        description: 'Bẫy khoảng cách thời gian quen thuộc.',
        questions: [
          ["Bác sĩ kê cho bệnh nhân 3 viên thuốc, dặn cứ cách 30 phút uống 1 viên. Từ lúc uống viên đầu đến lúc uống xong viên cuối mất bao lâu?",["120 phút","90 phút","30 phút","60 phút (1 giờ)"],3,"Phút 0 uống viên 1, phút 30 uống viên 2, phút 60 uống viên 3 => chỉ mất 60 phút!"],
          ["Một ngôi nhà có 4 bức tường đều hướng về phía Nam. Một con gấu đi ngang qua ngôi nhà đó. Con gấu có màu gì?",["Màu đen","Màu nâu","Màu trắng (gấu Bắc Cực)","Màu vàng"],2,"Chỉ có ngôi nhà đặt ngay tại điểm Cực Bắc thì cả 4 hướng tường đều quay về phía Nam → gấu Bắc Cực màu trắng."]
        ]
      },
      {
        title: 'Tư duy bắc cầu & sức chứa',
        description: 'Bài toán tối ưu hóa vận chuyển lớp 3.',
        questions: [
          ["Một chiếc thuyền chở tối đa 4 người (tính cả người chèo). Có 10 người muốn qua sông. Hỏi cần ít nhất mấy lượt thuyền đi từ bờ bên này sang bờ bên kia?",["4 lượt đi","2 lượt đi","3 lượt đi","5 lượt đi"],2,"Mỗi chuyến đưa được 3 khách sang rồi 1 người chèo quay lại (2 chuyến đầu đưa 6 người, chuyến cuối 4 người cùng sang = 10 người)."],
          ["Đồng hồ quả lắc đánh 3 tiếng mất 6 giây (tính từ tiếng thứ 1 đến tiếng thứ 3). Hỏi đánh 6 tiếng mất bao nhiêu giây?",["18 giây","12 giây","15 giây","10 giây"],2,"3 tiếng có 2 khoảng nghỉ => mỗi khoảng 3 giây. 6 tiếng có 5 khoảng nghỉ => 5 × 3 = 15 giây."]
        ]
      }
    ]
  },
  4: {
    easy: [
      {
        title: 'Đố mẹo số học bất ngờ',
        description: 'Quan sát nhanh các phép tính mẹo.',
        questions: [
          ["Tích của tất cả các chữ số từ 0 đến 9 (0 × 1 × 2 × ... × 9) bằng bao nhiêu?",["362 880","45","0","90"],2,"Bất kì tích nào có thừa số 0 đều bằng 0!"],
          ['Số nào khi chia cho 1/2 rồi cộng thêm 10 thì được 30?', ['10', '40', '20', '5'], 0, '30 - 10 = 20. Số chia cho 1/2 bằng 20 là 20 × 1/2 = 10.']
        ]
      },
      {
        title: 'Đố mẹo vật lí đời sống',
        description: 'Dùng hiểu biết tự nhiên giải đố nhanh.',
        questions: [
          ["Cái gì càng đánh lại càng sáng?",["Cái cốc thủy tinh","Cái đèn pin hoặc đôi giày da (đánh bóng)","Cục than đen","Tờ giấy trắng"],1,"Đánh bóng giày da càng đánh càng sáng bóng."],
          ["Một đoàn tàu điện chạy về hướng Bắc với tốc độ 60 km/h, gió thổi ngược về hướng Nam. Khói tàu bay về hướng nào?",["Hướng Bắc","Hướng Nam","Tàu điện không có khói","Hướng Đông"],2,"Tàu chạy bằng điện nên hoàn toàn không xả khói!"]
        ]
      }
    ],
    medium: [
      {
        title: 'Bài toán cân bi (Tìm bi nhẹ/nặng hơn)',
        description: 'Vận dụng cân đĩa hai bên suy luận tối ưu.',
        questions: [
          ["Có 3 viên bi giống hệt nhau, trong đó 1 viên nặng hơn một chút. Dùng cân đĩa hai bên không có quả cân, cần ít nhất mấy lần cân để chắc chắn tìm ra viên nặng?",["3 lần cân","2 lần cân","1 lần cân","Không tìm được"],2,"Đặt 2 viên lên 2 đĩa: nếu cân nghiêng thì bên nặng hơn là viên cần tìm; nếu cân bằng thì viên còn lại ở ngoài là viên nặng."],
          ["Có 9 đồng xu giống nhau, trong đó 1 đồng xu giả nhẹ hơn. Cần ít nhất mấy lần cân đĩa để chắc chắn tìm ra đồng xu giả?",["3 lần cân","2 lần cân","4 lần cân","1 lần cân"],1,"Chia 3 nhóm 3 xu: cân 2 nhóm để tìm ra nhóm 3 xu nhẹ hơn (lần 1), rồi cân 2 xu trong nhóm đó (lần 2)."]
        ]
      },
      {
        title: 'Đo thời gian bằng đồng hồ cát / dây cháy',
        description: 'Bài toán đo lường bằng suy luận sáng tạo.',
        questions: [
          ["Em có 2 chiếc bình không vạch chia: bình 5 lít và bình 3 lít. Làm sao đong được đúng 2 lít nước?",["Đổ đầy cả hai bình","Ước lượng bằng mắt","Đổ đầy bình 5 lít rồi rót sang đầy bình 3 lít, phần còn lại trong bình 5 lít đúng 2 lít","Không thể đong được"],2,"5 - 3 = 2 lít — thao tác cực kì chính xác chỉ với 1 lần rót."],
          ["Một bông hoa súng nở trên hồ, cứ mỗi ngày diện tích phủ mặt hồ lại tăng gấp đôi. Sau 30 ngày hoa phủ kín mặt hồ. Hỏi ngày thứ mấy hoa phủ đúng một nửa mặt hồ?",["Ngày thứ 15","Ngày thứ 29","Ngày thứ 20","Ngày thứ 28"],1,"Vì mỗi ngày gấp đôi nên ngày trước khi phủ kín (ngày 29) chính là lúc phủ đúng 1/2 mặt hồ."]
        ]
      }
    ],
    hard: [
      {
        title: 'Logic nói thật – nói dối cơ bản',
        description: 'Suy luận tìm ra người nói đúng.',
        questions: [
          ['Có 3 chiếc hộp đóng kín dán nhãn sai hoàn toàn: "Cam", "Táo", "Cam & Táo". Em chỉ được lấy ra 1 quả từ 1 hộp để xác định đúng nhãn cả 3 hộp. Nên lấy từ hộp nào?', ['Hộp dán nhãn "Cam & Táo"', 'Hộp dán nhãn "Cam"', 'Hộp dán nhãn "Táo"', 'Hộp nào cũng được'], 0, 'Vì mọi nhãn đều sai, hộp "Cam & Táo" chắc chắn chỉ chứa 1 loại quả. Rút ra quả gì thì suy ra ngay hai hộp còn lại!'],
          ["Trong một căn phòng kín có 4 góc, mỗi góc có 1 con mèo ngồi, trước mặt mỗi con mèo có 3 con mèo khác. Tổng cộng trong phòng có bao nhiêu con mèo?",["12 con mèo","4 con mèo","16 con mèo","7 con mèo"],1,"4 con mèo ngồi ở 4 góc nhìn vào nhau nên mỗi con đều thấy 3 con kia — tổng vẫn chỉ là 4 con."]
        ]
      },
      {
        title: 'Bài toán cái bắt tay',
        description: 'Đếm số cặp kết nối không bị lặp.',
        questions: [
          ["4 bạn gặp nhau và mỗi người đều bắt tay với tất cả các bạn còn lại đúng 1 lần. Có tất cả bao nhiêu cái bắt tay?",["8 cái bắt tay","12 cái bắt tay","6 cái bắt tay","4 cái bắt tay"],2,"Số cặp = 4 × 3 : 2 = 6 cái bắt tay."],
          ["Trong ngăn kéo tối có 5 chiếc tất trắng và 5 chiếc tất đen rời nhau. Cần lấy ra ít nhất mấy chiếc (không nhìn) để chắc chắn có 1 đôi cùng màu?",["5 chiếc","2 chiếc","6 chiếc","3 chiếc"],3,"Theo nguyên lí Dirichlet: có 2 màu nên lấy 3 chiếc chắc chắn có ít nhất 2 chiếc trùng màu."]
        ]
      }
    ]
  },
  5: {
    easy: [
      {
        title: 'Đố mẹo tư duy phản xạ',
        description: 'Rèn luyện phản xạ logic trước câu hỏi mẹo.',
        questions: [
          ["Nếu 5 cái máy mất 5 phút để tạo ra 5 sản phẩm, hỏi 100 cái máy mất bao nhiêu phút để tạo ra 100 sản phẩm?",["100 phút","5 phút","20 phút","1 phút"],1,"Mỗi máy làm 1 sản phẩm mất 5 phút, nên 100 máy chạy song song tạo 100 sản phẩm vẫn chỉ mất 5 phút."],
          ["Cái gì thuộc về em nhưng người khác lại dùng nó nhiều hơn chính em?",["Quyển vở của em","Đôi giày của em","Tên của em","Chiếc cặp sách"],2,"Mọi người gọi tên em mỗi ngày nhiều hơn em tự gọi tên mình."]
        ]
      },
      {
        title: 'Đố vui lịch và ngày tháng',
        description: 'Tính thứ trong tuần bằng suy luận nhanh.',
        questions: [
          ["Nếu ngày mai là thứ Năm, thì ngày hôm qua là thứ mấy?",["Thứ Hai","Thứ Tư","Thứ Ba","Thứ Sáu"],2,"Ngày mai là thứ Năm => hôm nay là thứ Tư => hôm qua là thứ Ba."],
          ['Một người sinh ngày 29 tháng 2 năm nhuận. Hỏi cứ mấy năm người đó mới có đúng ngày sinh nhật 29/2 một lần (trong thế kỉ XXI)?', ['4 năm', '2 năm', '1 năm', '5 năm'], 0, 'Năm nhuận xuất hiện định kì 4 năm một lần (trừ các năm tròn thế kỉ không chia hết cho 400).']
        ]
      }
    ],
    medium: [
      {
        title: 'Bài toán qua cầu trong đêm (Tối ưu thời gian)',
        description: 'Sắp xếp cặp người đi qua cầu sao cho nhanh nhất.',
        questions: [
          ["Hai anh em có tổng số tuổi là 22. Anh hơn em 4 tuổi. 5 năm nữa anh hơn em mấy tuổi?",["14 tuổi","9 tuổi","4 tuổi","5 tuổi"],2,"Hiệu số tuổi của hai người không bao giờ thay đổi theo thời gian!"],
          ["Một sợi dây cháy từ đầu này sang đầu kia mất đúng 60 phút (cháy không đều). Làm sao đo được đúng 30 phút bằng sợi dây đó?",["Cắt đôi sợi dây theo chiều dài","Châm lửa đốt cùng lúc cả hai đầu sợi dây","Đốt một đầu rồi đếm nhẩm","Nhúng nước một nửa dây"],1,"Vì dây cháy không đều nên cắt đôi không chính xác, nhưng đốt cả hai đầu cùng lúc thì hai ngọn lửa gặp nhau đúng lúc 30 phút!"]
        ]
      },
      {
        title: 'Suy luận thứ tự vị trí',
        description: 'Giải bài toán xếp hạng 4 đối tượng.',
        questions: [
          ["A cao hơn B, C thấp hơn B, D cao hơn A. Ai là người cao nhất?",["B","A","D","C"],2,"Thứ tự từ cao đến thấp: D > A > B > C."],
          ['Một hộp có 10 bi đỏ, 10 bi xanh, 10 bi vàng. Phải lấy ít nhất bao nhiêu viên (nhắm mắt) để chắc chắn có ít nhất 2 viên CÙNG MÀU?', ['4 viên', '3 viên', '11 viên', '21 viên'], 0, 'Có 3 màu nên trường hợp xấu nhất 3 viên đầu khác màu nhau; viên thứ 4 chắc chắn trùng màu với một trong 3 viên trước.']
        ]
      }
    ],
    hard: [
      {
        title: 'Bài toán chia gia tài & phân số mẹo',
        description: 'Vận dụng toán học giải câu đố nổi tiếng.',
        questions: [
          ["Một cây gậy và một quả bóng có tổng giá 110 nghìn đồng. Cây gậy đắt hơn quả bóng đúng 100 nghìn đồng. Quả bóng giá bao nhiêu?",["15 nghìn đồng","10 nghìn đồng","5 nghìn đồng","20 nghìn đồng"],2,"Nếu bóng là 5 nghìn thì gậy là 105 nghìn (hơn nhau 100 nghìn, tổng 110 nghìn). Nếu đoán 10 nghìn thì tổng sẽ là 120 nghìn!"],
          ["Một con tàu thả thang dây xuống mặt biển. Thang có 10 bậc, mỗi bậc cách nhau 30 cm, bậc dưới cùng vừa chạm mặt nước. Khi thủy triều dâng lên 60 cm, có mấy bậc thang bị ngập?",["4 bậc","2 bậc","3 bậc","0 bậc (vẫn chỉ chạm bậc dưới cùng vì tàu nổi lên theo nước)"],3,"Con tàu nổi trên mặt biển nên nước dâng bao nhiêu thì tàu và thang dây cũng nâng lên bấy nhiêu!"]
        ]
      },
      {
        title: 'Mẹo hình học không gian lớp 5',
        description: 'Tưởng tượng hình lập phương sơn màu.',
        questions: [
          ["Một khối lập phương lớn ghép từ 27 khối lập phương nhỏ (3×3×3), sơn đỏ toàn bộ mặt ngoài. Có bao nhiêu khối nhỏ KHÔNG bị dính sơn mặt nào?",["0 khối","1 khối (ở chính giữa tâm)","6 khối","8 khối"],1,"Chỉ duy nhất 1 khối lập phương nằm gọn bên trong lõi là không tiếp xúc mặt ngoài."],
          ["Cũng khối lập phương 3×3×3 sơn đỏ mặt ngoài đó, có bao nhiêu khối nhỏ bị sơn đúng 3 mặt?",["6 khối","8 khối (ở 8 đỉnh)","12 khối","4 khối"],1,"Mỗi đỉnh của hình lập phương có 3 mặt ngoài giao nhau, và hình lập phương có đúng 8 đỉnh."]
        ]
      }
    ]
  },
  6: {
    easy: [
      {
        title: 'Dãy số & quy luật Fibonacci',
        description: 'Tìm số tiếp theo trong các dãy số logic nổi tiếng.',
        questions: [
          ['Tìm số tiếp theo của dãy Fibonacci: 1, 1, 2, 3, 5, 8, 13, ...', ['21', '20', '19', '24'], 0, 'Mỗi số bằng tổng hai số liền trước nó: 8 + 13 = 21.'],
          ["Tìm số tiếp theo của dãy: 1, 4, 9, 16, 25, ...",["32","36","30","35"],1,"Đây là dãy số chính phương: 1², 2², 3², 4², 5², tiếp theo là 6² = 36."]
        ]
      },
      {
        title: 'Nguyên lí Dirichlet cơ bản',
        description: 'Bài toán chuồng thỏ và bồ câu.',
        questions: [
          ["Trong một nhóm 13 bạn bất kì, điều nào sau đây CHẮC CHẮN đúng?",["Tất cả sinh khác tháng","Có ít nhất 2 bạn sinh cùng một tháng trong năm","Có 2 bạn sinh cùng ngày","Cả nhóm cùng tuổi"],1,"Một năm chỉ có 12 tháng; với 13 bạn, theo nguyên lí Dirichlet chắc chắn có ít nhất 2 bạn chung tháng sinh."],
          ["Một người đi từ tầng 1 lên tầng 3 mất 20 giây. Với tốc độ không đổi, đi từ tầng 1 lên tầng 6 mất bao lâu?",["45 giây","40 giây","60 giây","50 giây"],3,"Từ tầng 1 lên tầng 3 đi qua 2 khoảng cầu thang (10 giây/khoảng). Lên tầng 6 đi qua 5 khoảng => 50 giây."]
        ]
      }
    ],
    medium: [
      {
        title: 'Bài toán công tắc đèn trong phòng kín',
        description: 'Tận dụng tính chất vật lí giải câu đố kinh điển.',
        questions: [
          ["Ngoài phòng kín có 3 công tắc nối với 1 bóng đèn sợi đốt bên trong. Em chỉ được mở cửa vào phòng đúng 1 lần. Làm sao biết công tắc nào bật đèn?",["Chỉ bật 1 công tắc rồi đoán","Bật cả 3 công tắc cùng lúc","Bật công tắc 1 vài phút rồi tắt, bật công tắc 2 rồi vào: đèn sáng là số 2, tắt mà bóng nóng là số 1, tắt và nguội là số 3","Không thể biết được"],2,"Dùng thêm thông tin nhiệt độ của bóng đèn sợi đốt giúp phân biệt trọn vẹn cả 3 công tắc chỉ trong 1 lần vào!"],
          ["Có 2 sợi dây cháy không đều, mỗi sợi cháy hết trong 60 phút. Làm sao đo được đúng 45 phút?",["Đốt 1 đầu cả hai sợi","Cắt sợi 1 làm tư","Đốt lần lượt hai sợi","Đốt 2 đầu sợi 1 và 1 đầu sợi 2; khi sợi 1 cháy hết (30 phút) thì đốt nốt đầu kia sợi 2 (thêm 15 phút)"],3,"Sợi 1 cháy hết lúc 30 phút, sợi 2 lúc đó còn 30 phút nên đốt hai đầu sẽ cháy hết trong 15 phút nữa => 30 + 15 = 45 phút."]
        ]
      },
      {
        title: 'Suy luận toán tử & chữ số',
        description: 'Mẹo toán học tư duy nhanh lớp 6.',
        questions: [
          ["Giữa các số 1 đến 100 có bao nhiêu lần chữ số 9 xuất hiện?",["19 lần","10 lần","20 lần","11 lần"],2,"Hàng đơn vị có 10 số (9,19,...,99) và hàng chục có 10 số (90,91,...,99) => tổng 20 chữ số 9."],
          ["Một chiếc đồng hồ chết (không chạy) và một chiếc đồng hồ mỗi ngày chạy chậm 1 phút. Chiếc nào chỉ đúng giờ nhiều lần hơn trong 1 năm?",["Chiếc chạy chậm 1 phút","Chiếc đồng hồ chết (chỉ đúng giờ 2 lần mỗi ngày!)","Hai chiếc bằng nhau","Không chiếc nào đúng giờ"],1,"Đồng hồ chết đúng 2 lần/ngày (730 lần/năm), còn đồng hồ chậm 1 phút/ngày phải mất 720 ngày (2 năm) mới đúng lại 1 lần!"]
        ]
      }
    ],
    hard: [
      {
        title: 'Câu đố hai người gác cổng (Thật – Dối)',
        description: 'Nghệ thuật đặt một câu hỏi duy nhất hóa giải nghịch lí.',
        questions: [
          ["Trước 2 cánh cửa (1 cửa An toàn, 1 cửa Nguy hiểm) có 2 người gác: 1 người luôn nói thật, 1 người luôn nói dối. Em chỉ được hỏi 1 người đúng 1 câu để chọn cửa An toàn. Câu hỏi nào hiệu quả?",["\"Cửa bên trái có an toàn không?\"","\"Anh có phải người nói thật không?\"","\"Nếu tôi hỏi người kia cửa nào là cửa An toàn, anh ta sẽ chỉ cửa nào?\" → rồi đi cửa ngược lại","\"Hôm nay là thứ mấy?\""],2,"Dù hỏi ai, câu trả lời lồng ghép 1 lần thật × 1 lần dối luôn chỉ về cửa Nguy hiểm → ta chỉ việc chọn cửa còn lại!"],
          ["Bốn người A, B, C, D qua cầu tối với 1 chiếc đèn pin, mỗi lần đi tối đa 2 người. Thời gian qua cầu của họ lần lượt là 1, 2, 5, 10 phút. Thời gian ngắn nhất để cả 4 người sang cầu là?",["20 phút","19 phút","18 phút","17 phút"],3,"Chiến thuật tối ưu: (1,2) đi → 2p; (1) về → 1p; (5,10) đi → 10p; (2) về → 2p; (1,2) đi → 2p. Tổng = 17 phút!"]
        ]
      },
      {
        title: 'Đếm hình & tư duy tổ hợp lớp 6',
        description: 'Đếm số lượng mà không bỏ sót hay đếm trùng.',
        questions: [
          ["Trong một giải bóng đá loại trực tiếp gồm 16 đội (thua là bị loại ngay). Cần tổ chức tất cả bao nhiêu trận đấu để tìm ra đội vô địch?",["16 trận","15 trận","8 trận","14 trận"],1,"Mỗi trận đấu loại đúng 1 đội. Để còn lại 1 đội vô địch từ 16 đội, cần loại 15 đội => đúng 15 trận!"],
          ["Có 8 quả bóng giống hệt nhau, 1 quả nặng hơn. Dùng cân đĩa, cần tối thiểu mấy lần cân để chắc chắn tìm ra quả nặng?",["3 lần cân","2 lần cân","4 lần cân","1 lần cân"],1,"Cân 3 quả vs 3 quả (để ngoài 2 quả). Dù lệch hay cân bằng, lần 2 chỉ còn tối đa 3 quả nên cân thêm 1 lần nữa là ra!"]
        ]
      }
    ]
  },
  7: {
    easy: [
      {
        title: 'Suy luận tỷ lệ & phần trăm mẹo',
        description: 'Tránh bẫy phần trăm dễ nhầm lẫn.',
        questions: [
          ['Một món hàng tăng giá 10%, sau đó lại giảm giá 10% trên giá mới. Giá cuối cùng so với giá ban đầu thế nào?', ['Thấp hơn giá ban đầu (bằng 99% giá cũ)', 'Bằng đúng giá ban đầu', 'Cao hơn giá ban đầu', 'Giảm một nửa'], 0, '100% × 1,1 = 110%; giảm 10% của 110% là giảm 11% => còn 99%, thấp hơn ban đầu 1%.'],
          ["Một người mua chiếc xe giá 8 triệu, bán 9 triệu, rồi mua lại 10 triệu và bán 11 triệu. Cuối cùng người đó lời hay lỗ bao nhiêu?",["Hòa vốn","Lời 1 triệu","Lời 2 triệu","Lỗ 1 triệu"],2,"Tổng chi = 8 + 10 = 18 triệu; tổng thu = 9 + 11 = 20 triệu => lời 2 triệu."]
        ]
      },
      {
        title: 'Logic mệnh đề "Chỉ khi"',
        description: 'Phân biệt điều kiện cần và điều kiện đủ.',
        questions: [
          ['"Chỉ khi cầu trống, đội mới được nâng cầu." Mệnh đề nào sau đây LUÔN ĐÚNG?', ['Nếu cầu còn xe thì chưa được nâng cầu', 'Nếu cầu trống thì bắt buộc phải nâng cầu', 'Nếu cầu chưa nâng thì chắc chắn còn xe', 'Xe và thuyền đi cùng lúc'], 0, 'Cầu trống là điều kiện cần; nếu cầu còn xe (điều kiện cần sai) thì tuyệt đối không được nâng.'],
          ["\"Nếu trời mưa thì sân ướt.\" Biết hôm nay sân KHÔNG ướt, ta chắc chắn suy ra điều gì?",["Trời đang mưa nhỏ","Trời không mưa","Sân vừa được tưới","Không suy ra được gì"],1,"Theo quy tắc phản đảo (A → B tương đương ¬B → ¬A): sân không ướt suy ra trời không mưa."]
        ]
      }
    ],
    medium: [
      {
        title: 'Chiến thuật trò chơi bốc sỏi (Nim cơ bản)',
        description: 'Tìm nước đi chắc thắng bằng tính bất biến.',
        questions: [
          ["Có 10 viên sỏi. Hai người lần lượt bốc 1 hoặc 2 viên, ai bốc được viên cuối cùng sẽ thắng. Người đi trước nên bốc mấy viên ở lượt đầu để chắc chắn thắng?",["Không cần chiến thuật","2 viên","Bốc mấy cũng thua","1 viên (để lại 9 viên là bội của 3)"],3,"Mỗi cặp lượt có thể giữ tổng bốc là 3. Để lại bội của 3 (9 → 6 → 3 → 0) đảm bảo người đi trước luôn thắng!"],
          ["Có 6 chiếc cốc xếp thành hàng: 3 cốc đầy nước ở bên trái, 3 cốc rỗng ở bên phải. Chỉ được di chuyển ĐÚNG 1 chiếc cốc để cốc đầy và cốc rỗng xen kẽ nhau. Làm thế nào?",["Không thể làm được","Đổi chỗ 2 cốc cùng lúc","Đổ bỏ nước đi","Cầm cốc đầy thứ 2 rót hết nước sang cốc rỗng thứ 5 rồi đặt cốc số 2 về chỗ cũ"],3,"Rót nước từ cốc 2 sang cốc 5 chỉ chạm đúng 1 cốc mà tạo thành dãy: Đầy – Rỗng – Đầy – Rỗng – Đầy – Rỗng!"]
        ]
      },
      {
        title: 'Bài toán 100 người & tốc độ trung bình',
        description: 'Cẩn thận bẫy vận tốc trung bình!',
        questions: [
          ['Một ô tô đi từ A đến B với vận tốc 60 km/h, rồi quay từ B về A với vận tốc 40 km/h. Vận tốc trung bình cả đi và về là bao nhiêu?', ['48 km/h', '50 km/h', '52 km/h', '45 km/h'], 0, 'Không phải (60+40)/2! v_tb = 2×v1×v2 / (v1+v2) = 2×60×40 / 100 = 48 km/h.'],
          ["Một người đi bộ từ nhà đến trường hết 20 phút. Nếu đi với vận tốc gấp đôi thì hết mấy phút?",["5 phút","40 phút","15 phút","10 phút"],3,"Quãng đường không đổi, vận tốc tăng gấp đôi thì thời gian giảm một nửa: 20 : 2 = 10 phút."]
        ]
      }
    ],
    hard: [
      {
        title: 'Nghịch lí sinh nhật & xác suất trực giác',
        description: 'Tư duy xác suất thông minh lớp 7.',
        questions: [
          ['Tung một đồng xu cân đối 4 lần liên tiếp đều ra mặt Ngửa. Xác suất để lần tung thứ 5 ra mặt Ngửa là bao nhiêu?', ['50% (1/2)', '100%', '10%', '0%'], 0, 'Đồng xu không có trí nhớ; các lần tung hoàn toàn độc lập nên xác suất vẫn luôn là 1/2 (50%).'],
          ["Một thùng có 100 chiếc bánh, 99% trọng lượng là nước (còn lại là bột khô). Để bốc hơi bớt nước sao cho nước còn chiếm 98% tổng trọng lượng. Lúc này thùng bánh nặng bao nhiêu kg (biết ban đầu 100 kg)?",["98 kg","99 kg","50 kg","90 kg"],2,"Phần bột khô không đổi = 1 kg. Khi nước chiếm 98%, 1 kg bột khô chiếm 2% => tổng trọng lượng mới = 1 : 0,02 = 50 kg!"]
        ]
      },
      {
        title: 'Tư duy đồ thị & cầu Königsberg',
        description: 'Bài toán nét vẽ liền (Đồ thị Euler).',
        questions: [
          ["Một hình vẽ nét liền không nhấc bút và không đi qua cạnh nào 2 lần có thể thực hiện được khi số đỉnh bậc lẻ của hình là?",["6 đỉnh bậc lẻ","4 đỉnh bậc lẻ","3 đỉnh bậc lẻ","0 đỉnh hoặc 2 đỉnh bậc lẻ"],3,"Định lí Euler nổi tiếng: đồ thị liên thông vẽ được bằng 1 nét khi và chỉ khi có 0 hoặc đúng 2 đỉnh bậc lẻ."],
          ['Nếu có 5 cái cây cần trồng thành 2 hàng thẳng, mỗi hàng có đúng 3 cây. Có làm được không và bằng cách nào?', ['Có, trồng thành hình chữ X (hoặc chữ T) với 1 cây nằm tại giao điểm chung của hai hàng', 'Không thể vì 2 × 3 = 6 > 5', 'Trồng thành vòng tròn', 'Trồng thành 1 hàng ngang'], 0, 'Cây ở giao điểm được tính chung cho cả hai hàng: 3 + 3 - 1 = 5 cây!']
        ]
      }
    ]
  },
  8: {
    easy: [
      {
        title: 'Mật mã dịch chuyển (Caesar Cipher)',
        description: 'Giải mã thông điệp bằng quy luật dịch bảng chữ cái.',
        questions: [
          ["Trong mật mã Caesar dịch tiến 1 chữ cái (A→B, B→C, ..., Z→A), từ \"CAT\" được mã hóa thành gì?",["DCU","BZS","DBU","EBU"],2,"C→D, A→B, T→U nên CAT mã hóa thành DBU."],
          ["Dùng quy luật dịch tiến 2 chữ cái (A→C, B→D...), chuỗi mã hóa \"ECV\" giải mã ngược lại thành từ nào?",["DOG","CAT","BAT","CAR"],1,"Dịch lùi 2 chữ cái: E→C, C→A, V→T => CAT."]
        ]
      },
      {
        title: 'Tư duy hệ nhị phân trong câu đố',
        description: 'Ứng dụng lũy thừa của 2 để cân mọi vật.',
        questions: [
          ["Chỉ dùng các quả cân đặt ở một đĩa cân, bộ 4 quả cân nào có thể cân được MỌI khối lượng nguyên từ 1 kg đến 15 kg?",["2 kg, 4 kg, 6 kg, 8 kg","1 kg, 2 kg, 3 kg, 4 kg","1 kg, 2 kg, 4 kg, 8 kg","1 kg, 3 kg, 5 kg, 7 kg"],2,"Các lũy thừa của 2 (1, 2, 4, 8) biểu diễn nhị phân mọi số từ 1 đến 15!"],
          ["Một sợi dây vòng quanh đường Xích đạo Trái Đất được nới dài thêm đúng 2π mét (~6,28 m) rồi nâng đều lên khỏi mặt đất. Khe hở giữa dây và mặt đất cao bao nhiêu?",["Không nhấc lên được","0,001 mm","100 mét","Đúng 1 mét (bất kể bán kính Trái Đất lớn cỡ nào!)"],3,"Chu vi mới 2π(R + h) = 2πR + 2π => h = 1 m! Kết quả không hề phụ thuộc vào R."]
        ]
      }
    ],
    medium: [
      {
        title: 'Bài toán 10 túi tiền vàng (Cân 1 lần)',
        description: 'Suy luận đại số giải câu đố phỏng vấn kinh điển.',
        questions: [
          ["Có 5 túi tiền vàng, mỗi đồng thật nặng 10 g, riêng 1 túi chứa toàn đồng giả nặng 9 g. Dùng cân điện tử hiện số chính xác, chỉ cân ĐÚNG 1 LẦN làm sao biết túi nào giả?",["Không thể tìm ra trong 1 lần cân","Cân mỗi túi 1 đồng","Cân 2 túi bất kì","Lấy 1 đồng túi 1, 2 đồng túi 2, 3 đồng túi 3, 4 đồng túi 4, 5 đồng túi 5 đem cân chung; hụt bao nhiêu gam thì chính là số thứ tự túi giả!"],3,"Tổng 15 đồng thật nặng 150 g. Nếu thiếu k gam (vì mỗi đồng giả nhẹ đi 1 g) thì túi giả chính là túi thứ k!"],
          ["Trong một giải đấu cờ vua có 6 kì thủ đấu vòng tròn 1 lượt (mỗi người gặp tất cả người kia đúng 1 ván). Có tổng cộng bao nhiêu ván cờ?",["18 ván","30 ván","12 ván","15 ván"],3,"Số ván = 6 × 5 : 2 = 15 ván."]
        ]
      },
      {
        title: 'Suy luận bất biến (Bàn cờ khuyết góc)',
        description: 'Chứng minh tính bất khả thi bằng tô màu bàn cờ.',
        questions: [
          ["Một bàn cờ vua 8×8 bị cắt bỏ 2 ô vuông ở hai góc đối diện chéo nhau (cùng màu trắng). Có thể lát kín 62 ô còn lại bằng 31 quân domino 1×2 không?",["Có thể lát kín dễ dàng","Không thể (vì mỗi quân domino phủ 1 ô trắng + 1 ô đen, nhưng bàn cờ chỉ còn 30 trắng và 32 đen)","Chỉ cần xoay quân domino là được","Cần 32 quân domino"],1,"Tư duy bất biến màu sắc chứng minh ngay không tồn tại cách lát nào!"],
          ["Có 3 chiếc hộp: Hộp 1 có 2 bi vàng, Hộp 2 có 2 bi xanh, Hộp 3 có 1 vàng 1 xanh. Chọn ngẫu nhiên 1 hộp và rút ra 1 bi thấy màu vàng. Xác suất viên còn lại trong cùng hộp cũng màu vàng là?",["1/2","2/3","1/3","1/4"],1,"Có 3 viên vàng có khả năng được rút ngang nhau; 2 trong số đó nằm ở hộp 2 bi vàng => xác suất là 2/3!"]
        ]
      }
    ],
    hard: [
      {
        title: 'Bài toán Monty Hall (3 cánh cửa)',
        description: 'Cập nhật xác suất khi có thêm thông tin mới.',
        questions: [
          ["Trong trò chơi 3 cánh cửa (1 cửa có giải thưởng, 2 cửa trống). Bạn chọn cửa 1. Người dẫn chương trình (biết rõ vị trí giải) mở cửa 3 thấy trống và hỏi bạn có muốn đổi sang cửa 2 không. Chiến thuật nào có xác suất thắng cao hơn?",["Đổi hay giữ đều 50–50","Giữ nguyên cửa 1 (xác suất thắng 2/3)","Đổi sang cửa 2 (xác suất thắng tăng từ 1/3 lên 2/3)","Không có giải thưởng"],2,"Ban đầu cửa 1 có xác suất 1/3, hai cửa kia cộng lại là 2/3. Khi mở cửa 3 trống, toàn bộ xác suất 2/3 dồn sang cửa 2!"],
          ["Có 100 bóng đèn đang tắt (đánh số 1..100). 100 người lần lượt đi qua: người thứ k sẽ bật/tắt (đảo trạng thái) tất cả các đèn là bội của k. Cuối cùng có bao nhiêu đèn đang SÁNG?",["50 đèn","10 đèn (các số chính phương 1, 4, 9, ..., 100)","0 đèn","100 đèn"],1,"Đèn chỉ sáng khi bị gạt số lẻ lần, tức là số hiệu đèn có lẻ ước số — chỉ có các số chính phương (1² đến 10²) có lẻ ước!"]
        ]
      },
      {
        title: 'Tư duy phản chứng & mật mã logic',
        description: 'Giải câu đố suy luận đa tầng lớp 8.',
        questions: [
          ["Ba người An, Bình, Cúc đội mũ lấy từ hộp gồm 2 mũ trắng và 3 mũ đen. Họ xếp hàng dọc: Cúc nhìn thấy mũ An & Bình, Bình nhìn thấy mũ An, An không thấy ai. Cúc nói \"Tôi không biết màu mũ mình\", rồi Bình cũng nói \"Tôi không biết\". Lúc này An khẳng định biết chắc mũ mình màu gì! Mũ An màu gì?",["Màu trắng","Màu đen","Không thể biết","Màu đỏ"],1,"Cúc không biết => An và Bình không cùng đội mũ trắng. Nếu An đội trắng thì Bình thấy ngay và biết mình đội đen; nhưng Bình cũng không biết => An chắc chắn đội mũ ĐEN!"],
          ["Hai đoàn tàu cách nhau 100 km chạy ngược chiều với vận tốc mỗi tàu 50 km/h. Một con chim bay qua lại liên tục giữa hai đầu tàu với vận tốc 80 km/h cho đến khi hai tàu gặp nhau. Tổng quãng đường chim bay là?",["100 km","80 km","160 km","50 km"],1,"Thời gian đến khi hai tàu gặp nhau = 100 / (50 + 50) = 1 giờ. Vậy chim bay đúng 80 × 1 = 80 km!"]
        ]
      }
    ]
  },
  9: {
    easy: [
      {
        title: 'Lí thuyết trò chơi & tư duy tối ưu',
        description: 'Vận dụng suy luận ngược giải quyết tình huống.',
        questions: [
          ['Hai người chơi lần lượt đặt đồng xu giống nhau lên một chiếc bàn hình tròn (không chồng lên nhau), ai không còn chỗ đặt sẽ thua. Chiến thuật chắc thắng cho người đi trước là gì?', ['Đặt đồng xu đầu tiên ngay chính giữa tâm bàn, rồi các lượt sau đặt đối xứng tâm với đồng xu của đối thủ', 'Đặt sát mép bàn', 'Đặt ngẫu nhiên', 'Nhường lượt đầu'], 0, 'Chiến thuật đối xứng tâm đảm bảo hễ đối thủ đặt được thì ta luôn có vị trí đối xứng trống để đặt!'],
          ["Một nhà thám hiểm nói: \"Tất cả những gì tôi nói đều là nói dối.\" Câu nói này tạo ra hiện tượng logic gì?",["Một định lí toán học đúng","Nghịch lí (Paradox) — tự mâu thuẫn vì nếu đúng thì thành sai, nếu sai lại thành đúng","Một phương trình bậc nhất","Một phép so sánh"],1,"Đây là nghịch lí Kẻ nói dối (Liar Paradox) nổi tiếng trong logic học."]
        ]
      },
      {
        title: 'Bài toán 2 quả trứng & tòa nhà 100 tầng (Cơ bản)',
        description: 'Tư duy tìm kiếm tối ưu với tài nguyên hữu hạn.',
        questions: [
          ['Nếu em chỉ có DUY NHẤT 1 quả trứng để tìm tầng cao nhất thả trứng không vỡ trong tòa nhà 100 tầng, em bắt buộc phải thử thế nào?', ['Thử tuần tự từ tầng 1, 2, 3... lên dần (tối đa 100 lần)', 'Thử ngay ở tầng 50', 'Thử từ tầng 100 xuống', 'Thử các tầng chẵn'], 0, 'Chỉ có 1 quả trứng nên nếu thả tầng cao bị vỡ sẽ không xác định được các tầng thấp hơn — bắt buộc thử từ tầng 1 lên!'],
          ["Có 25 con ngựa, đường đua chỉ cho tối đa 5 con chạy mỗi lượt (không có đồng hồ bấm giờ). Cần ít nhất mấy lượt đua để tìm ra con nhanh NHẤT?",["5 lượt đua","6 lượt đua","7 lượt đua","10 lượt đua"],1,"Chia 5 nhóm đua 5 lượt lấy 5 con đứng đầu mỗi nhóm, rồi cho 5 con đó đua lượt thứ 6 tìm con nhanh nhất!"]
        ]
      }
    ],
    medium: [
      {
        title: 'Suy luận ngược (Backward Induction)',
        description: 'Giải bài toán nhiều bước bằng cách đi ngược từ kết quả.',
        questions: [
          ["Bác nông dân mang rổ trứng đi bán: người 1 mua nửa số trứng cộng thêm nửa quả; người 2 mua nửa số còn lại cộng thêm nửa quả thì vừa hết sạch (không đập vỡ quả nào). Ban đầu có mấy quả trứng?",["5 quả trứng","4 quả trứng","7 quả trứng","3 quả trứng"],3,"Đi ngược: trước người 2 còn (0 + 0,5)×2 = 1 quả; trước người 1 còn (1 + 0,5)×2 = 3 quả!"],
          ["Trong 25 con ngựa (mỗi lượt chạy tối đa 5 con, không bấm giờ), cần ít nhất mấy lượt đua để tìm ra chính xác TOP 3 con nhanh nhất?",["10 lượt đua","6 lượt đua","8 lượt đua","7 lượt đua"],3,"5 lượt vòng loại + 1 lượt chung kết tìm #1 (và loại phần lớn ứng viên) + 1 lượt cuối cho 5 ứng viên tiềm năng cho vị trí #2, #3 => 7 lượt!"]
        ]
      },
      {
        title: 'Bài toán 100 tù nhân / 5 hải tặc chia vàng',
        description: 'Tư duy chiến lược hợp lí trong lí thuyết trò chơi.',
        questions: [
          ["3 tên cướp biển (xếp bậc 1 mạnh nhất → 3) chia 100 đồng vàng. Người bậc cao nhất đề xuất cách chia; nếu ≥ 50% (tính cả mình) đồng ý thì chia, ngược lại bị loại và người kế tiếp đề xuất. Tên cướp biển bậc 1 thông minh sẽ tự chia cho mình tối đa bao nhiêu đồng?",["50 đồng","99 đồng (cho người 2: 0 đồng, người 3: 1 đồng)","34 đồng","100 đồng"],1,"Nếu 1 bị loại, 2 sẽ lấy cả 100 và cho 3 đúng 0 đồng (vì 2 chiếm 50% phiếu). Nên 1 chỉ cần cho 3 đúng 1 đồng để mua phiếu ủng hộ và giữ 99 đồng!"],
          ["Có 2 chiếc hộp giống nhau chứa tổng cộng 100 viên bi (50 trắng, 50 đen). Em được chia toàn bộ 100 viên vào 2 hộp tùy ý, rồi một người chọn ngẫu nhiên 1 hộp và rút 1 viên. Chia thế nào để xác suất rút trúng bi TRẮNG cao nhất?",["Mỗi hộp 25 trắng + 25 đen (50%)","Hộp 1 chỉ để 1 viên trắng; Hộp 2 để 49 trắng + 50 đen (xác suất ≈ 74,7%)","Hộp 1 toàn trắng, Hộp 2 toàn đen (50%)","Để cả 100 viên vào 1 hộp"],1,"P = 0,5 × 1 + 0,5 × (49/99) ≈ 0,7475 — gần 75% thay vì 50%!"]
        ]
      }
    ],
    hard: [
      {
        title: 'Tối ưu 2 quả trứng & 100 tầng',
        description: 'Bài toán quy hoạch động & cấp số cộng kinh điển.',
        questions: [
          ["Với 2 quả trứng và tòa nhà 100 tầng, số lần thả ít nhất trong trường hợp xấu nhất để chắc chắn tìm được tầng giới hạn là bao nhiêu?",["10 lần","20 lần","14 lần","50 lần"],2,"Chọn bước nhảy giảm dần k + (k-1) + ... + 1 ≥ 100 => k(k+1)/2 ≥ 100 => k = 14 (14×15/2 = 105)."],
          ["Cân 12 quả bóng giống nhau (có 1 quả giả chưa biết nặng hay nhẹ hơn) bằng cân đĩa hai bên. Số lần cân TỐI THIỂU để vừa tìm ra quả giả vừa biết nó nặng hay nhẹ hơn là?",["5 lần cân","4 lần cân","2 lần cân","3 lần cân"],3,"Mỗi lần cân có 3 kết quả (trái, phải, bằng) => 3 lần phân biệt tối đa 3³ = 27 trạng thái, đủ cho 24 khả năng (12 quả × 2 nặng/nhẹ)!"]
        ]
      },
      {
        title: 'Mật mã nhị phân & 1 000 chai nước',
        description: 'Ứng dụng trực tiếp logarit cơ số 2 trong tư duy giải quyết vấn đề.',
        questions: [
          ['Có 1 000 chai nước, trong đó đúng 1 chai có giọt mực vô hình đổi màu giấy thử sau 1 giờ. Cần tối thiểu bao nhiêu mảnh giấy thử để xác định chính xác chai đó chỉ sau ĐÚNG 1 GIỜ?', ['10 mảnh giấy thử (vì 2¹⁰ = 1 024 ≥ 1 000)', '100 mảnh giấy thử', '500 mảnh giấy thử', '50 mảnh giấy thử'], 0, 'Đánh số mỗi chai bằng mã nhị phân 10 bit (0..999) và nhỏ giọt vào các mảnh giấy tương ứng bit 1 → tổ hợp mảnh đổi màu đọc ra đúng số chai!'],
          ["Trên một hòn đảo có N người mắt xanh, nhưng không ai biết màu mắt mình và không có gương. Nếu ai suy luận chắc chắn mình mắt xanh thì đêm đó sẽ rời đảo. Một ngày có khách tới nói công khai: \"Trên đảo có ít nhất 1 người mắt xanh.\" Nếu thực tế có 3 người mắt xanh, họ sẽ rời đảo vào đêm thứ mấy?",["Đêm thứ 1","Đêm thứ 3 (cả 3 người cùng rời đi)","Không ai rời đi","Đêm thứ 2"],1,"Quy nạp: N=1 rời đêm 1; N=2 thấy 1 người không rời đêm 1 nên cả 2 rời đêm 2; tương tự N=3 cùng rời đêm 3!"]
        ]
      }
    ]
  }
}

const built = buildSubjectBank('do_meo', doMeoData)

export const doMeoLessons = built.lessons
export const doMeoQuestions = built.questions
