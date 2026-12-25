import { buildSubjectBank, type SubjectCurriculumData } from '../types'

const miThuatData: SubjectCurriculumData = {
  1: {
    easy: [
      {
        title: 'Ba màu cơ bản',
        description: 'Nhận biết ba màu gốc trong hội họa.',
        questions: [
          ["Ba màu cơ bản (màu gốc) trong mĩ thuật là những màu nào?",["Đen, trắng, xám","Xanh lá, tím, cam","Đỏ, vàng, xanh lam","Hồng, nâu, đen"],2,"Đỏ, vàng và xanh lam là ba màu cơ bản không thể pha từ màu khác."],
          ["Màu của mặt trời khi vẽ tranh thường là màu nào?",["Màu đen","Màu tím","Màu xanh lam","Màu vàng hoặc cam"],3,"Mặt trời tỏa nắng rực rỡ thường được vẽ bằng màu vàng hoặc cam."]
        ]
      },
      {
        title: 'Chấm và nét cơ bản',
        description: 'Làm quen với nét thẳng, nét cong và chấm màu.',
        questions: [
          ["Để vẽ những gợn sóng biển, em thường dùng loại nét nào?",["Nét chấm vuông","Nét gấp khúc nhọn","Nét cong uốn lượn","Nét thẳng đứng"],2,"Nét cong uốn lượn gợi cảm giác mềm mại của sóng nước."],
          ['Hình tròn có thể dùng để vẽ đồ vật nào sau đây?', ['Quả bóng, mặt trời', 'Cái thước kẻ dài', 'Quyển sách chữ nhật', 'Cái bảng lớp'], 0, 'Quả bóng và mặt trời đều có dạng hình tròn.']
        ]
      }
    ],
    medium: [
      {
        title: 'Hình cơ bản trong đồ vật',
        description: 'Quan sát và nhận diện hình vuông, tam giác, chữ nhật.',
        questions: [
          ['Khi vẽ một ngôi nhà đơn giản, mái nhà thường có dạng hình gì?', ['Hình tam giác hoặc hình thang', 'Hình tròn', 'Hình xoắn ốc', 'Hình ngôi sao'], 0, 'Mái nhà dốc thường được tạo hình từ tam giác hoặc hình thang.'],
          ["Để bức tranh thêm sinh động, em nên sắp xếp hình vẽ chính ở đâu trên tờ giấy?",["Rất nhỏ ở một góc giấy","Tràn ra ngoài mép giấy","Vừa vặn ở phần trung tâm tờ giấy","Chồng kín hết lên nhau"],2,"Đặt hình ảnh chính cân đối ở trung tâm giúp bố cục đẹp mắt."]
        ]
      },
      {
        title: 'Dụng cụ học mĩ thuật',
        description: 'Sử dụng đúng bút chì, sáp màu, đất nặn, giấy thủ công.',
        questions: [
          ["Dụng cụ nào dùng để tạo hình con vật 3D bằng cách xoay tròn, ấn dẹt?",["Đất nặn","Bút mực","Thước đo góc","Bút xóa"],0,"Đất nặn giúp tạo khối 3 chiều sinh động."],
          ['Khi xé dán giấy màu, em nên làm gì để bức tranh sạch đẹp?', ['Bôi hồ vừa đủ vào mặt sau miếng giấy', 'Đổ thật nhiều hồ lên mặt tranh', 'Xé rách giấy nền', 'Không cần dán hồ'], 0, 'Bôi lượng hồ vừa đủ vào mặt sau giúp giấy bám chắc và không bị lem.']
        ]
      }
    ],
    hard: [
      {
        title: 'Quy luật lặp lại hoa văn',
        description: 'Nhận biết nhịp điệu hình ảnh trong trang trí.',
        questions: [
          ['Trong dãy hoa văn: Lá – Hoa – Sóng – Lá – Hoa – ... Hình tiếp theo là gì?', ['Lá', 'Hoa', 'Sóng', 'Chấm tròn'], 2, 'Nhóm 3 hình lặp lại là Lá – Hoa – Sóng nên sau Hoa là Sóng.'],
          ["Để trang trí một chiếc khăn tay hình vuông cho cân đối, họa tiết chính thường đặt ở đâu?",["Vẽ lệch hẳn sang một bên","Chỉ vẽ một nét ở cạnh trái","Ở chính giữa và bốn góc đối xứng","Để trống hoàn toàn"],2,"Trang trí hình vuông thường đặt trọng tâm ở giữa và đối xứng qua các trục."]
        ]
      },
      {
        title: 'Phân biệt màu đậm và màu nhạt',
        description: 'Tạo độ rõ nét giữa hình vẽ và nền tranh.',
        questions: [
          ["Nếu em vẽ bông hoa màu vàng nhạt, nên tô nền màu gì để bông hoa nổi bật?",["Màu xanh lam đậm hoặc xanh lá đậm","Màu vàng nhạt giống hoa","Màu trắng tinh","Không tô màu nào"],0,"Nền màu đậm giúp hình ảnh màu sáng nổi bật rõ ràng hơn."],
          ["Khi vẽ bằng bút sáp màu, muốn nét màu đậm hơn em cần làm gì?",["Ấn nhẹ tay hơn","Vẽ bằng đầu tẩy","Gấp đôi tờ giấy","Ấn đều tay và mạnh hơn một chút"],3,"Ấn đều và chắc tay giúp hạt sáp phủ kín mặt giấy, tạo màu đậm."]
        ]
      }
    ]
  },
  2: {
    easy: [
      {
        title: 'Pha trộn màu thứ cấp',
        description: 'Khám phá màu cam, xanh lá và tím từ ba màu cơ bản.',
        questions: [
          ["Pha màu đỏ với màu vàng ta được màu gì?",["Màu cam","Màu tím","Màu xanh lá","Màu nâu"],0,"Đỏ + Vàng tạo thành màu cam."],
          ["Pha màu vàng với màu xanh lam ta được màu gì?",["Màu tím","Màu xanh lá cây","Màu cam","Màu hồng"],1,"Vàng + Xanh lam tạo thành màu xanh lá cây."]
        ]
      },
      {
        title: 'Màu nóng và màu lạnh',
        description: 'Cảm nhận sắc thái ấm áp và mát mẻ của màu sắc.',
        questions: [
          ["Nhóm màu nào sau đây thuộc gam màu nóng?",["Xanh dương, trắng, xám","Xanh lam, xanh lá, tím than","Đỏ, cam, vàng","Xanh ngọc, xanh biển"],2,"Đỏ, cam, vàng gợi cảm giác ấm áp như lửa và mặt trời (màu nóng)."],
          ["Màu nào tạo cảm giác mát mẻ, yên bình như biển và bầu trời?",["Màu xanh lam","Màu đỏ rực","Màu cam chói","Màu vàng nắng"],0,"Màu xanh lam là màu lạnh tiêu biểu gợi sự mát mẻ."]
        ]
      }
    ],
    medium: [
      {
        title: 'Màu tím & đậm nhạt của màu',
        description: 'Pha màu tím và điều chỉnh sắc độ sáng tối.',
        questions: [
          ['Pha màu đỏ với màu xanh lam ta thu được màu gì?', ['Màu cam', 'Màu xanh lá', 'Màu tím', 'Màu vàng'], 2, 'Đỏ + Xanh lam tạo ra màu tím.'],
          ["Để làm một màu nước trở nên nhạt hơn, em có thể pha thêm gì?",["Màu tím than","Màu đen","Màu nâu đậm","Màu trắng hoặc thêm nước sạch"],3,"Thêm nước (với màu nước) hoặc pha thêm màu trắng giúp sắc độ sáng và nhạt hơn."]
        ]
      },
      {
        title: 'Tạo hình con vật và thiên nhiên',
        description: 'Vận dụng hình khối cơ bản để vẽ cảnh vật.',
        questions: [
          ["Khi vẽ cảnh đại dương, ngoài cá và san hô, yếu tố nào giúp tranh có chiều sâu?",["Chỉ vẽ một con cá duy nhất","Vẽ tất cả mọi vật bằng nhau","Vẽ con vật ở gần to hơn, ở xa nhỏ hơn","Tô cả tranh một màu đen"],2,"Nguyên tắc gần to - xa nhỏ tạo cảm giác không gian có chiều sâu."],
          ['Kĩ thuật in hình bằng lá cây là làm như thế nào?', ['Bôi màu lên mặt gân lá rồi ép nhẹ lên giấy', 'Dán lá khô không bôi màu', 'Xé vụn lá thành bụi', 'Ngâm lá trong nước lã'], 0, 'Mặt gân lá nổi rõ giúp in lại đường nét tự nhiên rất đẹp trên giấy.']
        ]
      }
    ],
    hard: [
      {
        title: 'Đối xứng trục trong trang trí',
        description: 'Hoàn thiện họa tiết đối xứng qua trục giữa.',
        questions: [
          ["Một dải họa tiết đối xứng qua trục giữa: bên trái từ ngoài vào là Lá – Hoa. Bên phải tính từ trục ra ngoài cần xếp thế nào?",["Sóng rồi đến Hoa","Lá rồi đến Hoa","Chỉ có Lá","Hoa rồi đến Lá"],3,"Đối xứng gương yêu cầu hai hình sát trục phải giống nhau (Hoa sát trục, Lá ở ngoài)."],
          ['Hình ảnh nào trong tự nhiên có tính đối xứng hai bên rõ rệt nhất?', ['Đôi cánh con bướm', 'Đám mây bất kì', 'Tảng đá ngoài bờ suối', 'Vũng nước mưa'], 0, 'Hai cánh bướm có hình dáng và hoa văn đối xứng gần như hoàn hảo qua thân.']
        ]
      },
      {
        title: 'Trang trí đường diềm cơ bản',
        description: 'Sắp xếp họa tiết nhắc lại và xen kẽ trên đường diềm.',
        questions: [
          ["Trong trang trí đường diềm, cách sắp xếp \"hình A – hình B – hình A – hình B\" gọi là cách sắp xếp gì?",["Sắp xếp ngẫu nhiên","Sắp xếp tự do","Sắp xếp xen kẽ","Sắp xếp chồng chéo"],2,"Hai họa tiết luân phiên nhau gọi là sắp xếp xen kẽ."],
          ["Khi vẽ tranh chân dung bạn thân, em cần chú ý đặc điểm nào nhất?",["Không cần vẽ mắt mũi","Vẽ giống hệt mọi người khác","Chỉ vẽ cái bàn học","Đặc điểm riêng dễ nhận ra trên khuôn mặt, mái tóc, ánh mắt"],3,"Tranh chân dung cần thể hiện nét đặc trưng riêng của nhân vật."]
        ]
      }
    ]
  },
  3: {
    easy: [
      {
        title: 'Cặp màu bổ túc (tương phản)',
        description: 'Nhận diện các cặp màu đối diện trên vòng thuần sắc.',
        questions: [
          ["Cặp màu nào sau đây là cặp màu bổ túc (tương phản mạnh)?",["Vàng và Cam","Đỏ và Cam","Đỏ và Xanh lá cây","Xanh lam và Tím"],2,"Trên vòng màu, đỏ đối diện xanh lá cây tạo tương phản rất nổi bật."],
          ['Màu bổ túc của màu vàng là màu nào?', ['Màu cam', 'Màu tím', 'Màu xanh lá', 'Màu đỏ'], 1, 'Vàng đối diện với tím (pha từ đỏ + xanh lam) nên Vàng – Tím là cặp bổ túc.']
        ]
      },
      {
        title: 'Tạo hình từ vật liệu tái chế',
        description: 'Ứng dụng bìa cứng, lõi giấy, nắp chai vào sáng tạo.',
        questions: [
          ['Dùng lõi giấy vệ sinh và giấy màu làm ống đựng bút thể hiện ý nghĩa gì?', ['Tái chế sáng tạo, bảo vệ môi trường', 'Lãng phí giấy', 'Chỉ để trưng bày không dùng được', 'Làm hỏng đồ dùng'], 0, 'Tận dụng vật liệu sẵn có giúp rèn óc sáng tạo và bảo vệ môi trường.'],
          ["Cặp màu bổ túc của màu xanh lam là màu nào?",["Màu cam","Màu xanh lá","Màu tím","Màu trắng"],0,"Xanh lam đối diện với màu cam (pha từ đỏ + vàng)."]
        ]
      }
    ],
    medium: [
      {
        title: 'Tranh tĩnh vật & bố cục chính phụ',
        description: 'Sắp xếp vật mẫu trong tranh tĩnh vật lớp 3.',
        questions: [
          ['Tranh tĩnh vật thường vẽ những đối tượng nào?', ['Lọ hoa, quả, đồ vật đặt yên tĩnh', 'Cảnh trận bóng đá đang diễn ra', 'Đoàn tàu đang chạy nhanh', 'Lễ hội nhảy múa'], 0, 'Tĩnh vật là các vật thể không chuyển động như hoa quả, bình gốm, đồ vật.'],
          ["Trong một bức tranh, mảng hình chính nên có kích thước như thế nào so với hình phụ?",["Nhỏ nhất và mờ nhất","To hơn, rõ ràng và nổi bật hơn","Bị hình phụ che khuất hết","Nằm sát mép ngoài"],1,"Hình chính cần nổi bật về kích thước, vị trí và màu sắc để thu hút ánh nhìn."]
        ]
      },
      {
        title: 'Chữ nét đều cơ bản',
        description: 'Đặc điểm của kiểu chữ in hoa nét đều.',
        questions: [
          ["Đặc điểm nổi bật của kiểu chữ nét đều là gì?",["Nét dọc to, nét ngang mảnh","Mọi nét trong chữ có độ dày bằng nhau","Chữ nghiêng và nhiều hoa văn xoắn","Không có quy tắc độ dày"],1,"Chữ nét đều có bề rộng các nét thẳng, cong bằng nhau tạo cảm giác chắc khỏe."],
          ["Khi kẻ chữ trang trí khẩu hiệu, em cần làm bước nào trước tiên?",["Tô màu kín giấy trước","Cắt nhỏ tờ giấy","Vẽ ngay không cần đo","Ước lượng chiều dài, chia khoảng cách chữ và phác khung"],3,"Phác khung và chia khoảng cách giúp dòng chữ cân đối, không bị thừa thiếu."]
        ]
      }
    ],
    hard: [
      {
        title: 'Sắc độ và tương phản sáng tối',
        description: 'Tạo cảm giác nổi khối nhờ đậm nhạt.',
        questions: [
          ["Khi ánh sáng chiếu từ bên trái vào một quả cam tròn, phần tối nhất của quả cam nằm ở phía nào?",["Phía bên phải (ngược hướng ánh sáng)","Phía bên trái","Ngay chính giữa","Trên đỉnh quả"],0,"Mặt khuất sáng ở phía đối diện nguồn sáng sẽ có sắc độ đậm nhất."],
          ["Đặt hai màu bổ túc cạnh nhau trong tranh trang trí tạo hiệu quả thị giác gì?",["Làm cả hai màu bị mờ đi","Làm tranh bị tối sầm","Biến cả hai thành màu xám","Làm hai màu tôn nhau lên, rực rỡ và bắt mắt hơn"],3,"Màu bổ túc đặt cạnh nhau tạo độ tương phản cao, rất nổi bật."]
        ]
      },
      {
        title: 'Nhịp điệu trong tranh phong cảnh',
        description: 'Vận dụng đường nét và không gian xa gần.',
        questions: [
          ["Đường chân trời trong tranh phong cảnh là đường phân chia hai phần nào?",["Khung gỗ và tờ giấy","Bên trái và bên phải bức tranh","Hai chiếc lá cây","Bầu trời và mặt đất (hoặc mặt biển)"],3,"Đường chân trời chia tách không gian trời và mặt đất/mặt nước."],
          ["Để diễn tả không gian xa hơn trong tranh phong cảnh, màu sắc ở phía xa thường được vẽ thế nào?",["Nhạt và dịu hơn, ít chi tiết hơn phía gần","Đậm và chói hơn phía gần","To hơn phía gần","Đen hoàn toàn"],0,"Do lớp không khí, cảnh vật ở xa thường mờ, nhạt màu và ít chi tiết hơn."]
        ]
      }
    ]
  },
  4: {
    easy: [
      {
        title: 'Vẽ theo mẫu & quan sát tỉ lệ',
        description: 'So sánh tỉ lệ chiều cao và chiều ngang của vật mẫu.',
        questions: [
          ["Trước khi vẽ chi tiết một chiếc bình hoa, em nên vẽ gì trước?",["Vẽ hoa văn nhỏ trên bình trước","Vẽ bóng đổ trước","Tô màu nền trước","Phác khung hình chung và trục đối xứng"],3,"Phác khung hình chung và trục giúp bình cân đối, đúng tỉ lệ."],
          ["Đường trục đối xứng của một chiếc lọ hoa đặt thẳng đứng có hướng nào?",["Thẳng đứng ở chính giữa","Nằm ngang","Nghiêng 45 độ","Cong hình chữ S"],0,"Lọ hoa đứng thẳng có trục đối xứng dọc chia đều hai bên trái phải."]
        ]
      },
      {
        title: 'Tranh dân gian Đông Hồ',
        description: 'Tìm hiểu di sản tranh khắc gỗ dân gian Việt Nam.',
        questions: [
          ['Tranh dân gian Đông Hồ nổi tiếng với chất liệu giấy gì?', ['Giấy điệp (làm từ vỏ sò điệp nghiền mịn)', 'Giấy bóng kính', 'Giấy bìa carton', 'Giấy bạc'], 0, 'Giấy dó quét điệp tạo ánh lấp lánh tự nhiên rất đặc trưng của tranh Đông Hồ.'],
          ["Bức tranh dân gian nào nổi tiếng với hình ảnh chú lợn có khoáy âm dương?",["Đám cưới chuột","Vinh quy bái tổ","Lợn đàn (Lợn ăn cây ráy)","Tố nữ"],2,"Tranh \"Lợn đàn\" của dòng tranh Đông Hồ biểu tượng cho sự sung túc, no ấm."]
        ]
      }
    ],
    medium: [
      {
        title: 'Trang trí hình tròn và hình vuông',
        description: 'Vận dụng nhiều trục đối xứng trong trang trí ứng dụng.',
        questions: [
          ['Khi trang trí một chiếc đĩa hình tròn đối xứng tâm, người ta thường chia hình tròn bằng các đường gì?', ['Các đường trục đi qua tâm hình tròn', 'Các đường cong tùy ý', 'Một đường viền ngoài', 'Không cần chia trục'], 0, 'Các đường trục qua tâm giúp phân bổ họa tiết đều đặn xung quanh.'],
          ["Màu sắc truyền thống của tranh Đông Hồ có nguồn gốc chủ yếu từ đâu?",["Màu hóa học tổng hợp","Màu dạ quang","Màu sơn dầu công nghiệp","Các nguyên liệu tự nhiên như lá chàm, hoa hòe, than tre, sỏi son"],3,"Nghệ nhân Đông Hồ chiết xuất màu bền đẹp hoàn toàn từ thiên nhiên."]
        ]
      },
      {
        title: 'Chữ nét thanh nét đậm',
        description: 'Phân biệt quy tắc nét thanh và nét đậm.',
        questions: [
          ["Trong kiểu chữ nét thanh nét đậm cơ bản, nét nào thường được vẽ đậm?",["Nét đưa lên","Nét ngang","Nét đưa xuống (nét dọc, nét xiên trái sang phải đi xuống)","Tất cả nét đều mảnh"],2,"Quy tắc cơ bản: nét đi xuống là nét đậm, nét ngang và nét đi lên là nét thanh."],
          ["Kiểu chữ nét thanh nét đậm tạo cảm giác thị giác như thế nào?",["Thô cứng, nặng nề","Chỉ dùng cho chữ số","Khó đọc hơn mọi kiểu chữ","Thanh thoát, mềm mại và trang trọng"],3,"Sự chuyển đổi đậm - thanh tạo vẻ đẹp duyên dáng, lịch sự."]
        ]
      }
    ],
    hard: [
      {
        title: 'Tạo dáng và trang trí đồ vật',
        description: 'Kết hợp công năng và thẩm mĩ trong thiết kế.',
        questions: [
          ["Khi thiết kế một chiếc đèn lồng trung thu, yếu tố nào cần đảm bảo song song với vẻ đẹp?",["Càng nặng càng tốt","Kết cấu chắc chắn, cân bằng và an toàn khi sử dụng","Bịt kín không cho ánh sáng lọt ra","Không cần tay cầm"],1,"Mĩ thuật ứng dụng luôn kết hợp giữa tính thẩm mĩ và công năng sử dụng."],
          ['Trong tranh dân gian "Đám cưới chuột", chi tiết chú mèo ngồi phía trên mang ý nghĩa châm biếm điều gì?', ['Vẻ đẹp của loài mèo', 'Thói tham lam, hối lộ trong xã hội phong kiến xưa', 'Tình bạn giữa mèo và chuột', 'Cách tổ chức đám cưới'], 1, 'Bức tranh mang tính trào phúng sâu sắc, phê phán tầng lớp thống trị tham nhũng.']
        ]
      },
      {
        title: 'Không gian trong tranh đề tài lễ hội',
        description: 'Xây dựng bố cục nhiều nhân vật sinh động.',
        questions: [
          ["Khi vẽ tranh đề tài lễ hội có nhiều người, làm sao tránh cảm giác các nhân vật đứng rời rạc?",["Sắp xếp thành từng nhóm có người trước người sau, dáng động khác nhau","Vẽ tất cả đứng thẳng hàng cách đều nhau","Chỉ vẽ một người duy nhất","Vẽ mọi người quay lưng lại"],0,"Bố cục theo nhóm, có sự chồng lấp trước sau và tư thế đa dạng tạo nhịp điệu sống động."],
          ["Độ đậm nhạt trong bức tranh chia thành mấy mức cơ bản để dễ diễn tả khối?",["Chỉ 1 mức đồng nhất","100 mức bắt buộc","Không cần sắc độ","3 mức chính: sáng, trung gian và đậm"],3,"Ba sắc độ chính (sáng – trung gian – tối) giúp tạo hình khối rõ ràng."]
        ]
      }
    ]
  },
  5: {
    easy: [
      {
        title: 'Tỉ lệ cơ thể người cơ bản',
        description: 'Quan sát tỉ lệ đầu và thân khi vẽ dáng người.',
        questions: [
          ["Khi vẽ dáng người đang chạy, thân người thường có xu hướng nghiêng thế nào?",["Hơi đổ về phía trước, tay chân đánh nhịp tự nhiên","Đứng thẳng tắp vuông góc mặt đất","Ngả hẳn ra phía sau","Hai chân khép chặt"],0,"Dáng chạy có trọng tâm đổ về trước và tay chân chuyển động đối xứng tạo đà."],
          ["So với người lớn, tỉ lệ đầu so với toàn thân của trẻ em như thế nào?",["Hoàn toàn giống người lớn","Đầu trẻ em nhỏ hơn nhiều","Đầu trẻ em có tỉ lệ lớn hơn so với chiều cao toàn thân","Không có sự khác biệt"],2,"Chiều cao trẻ em khoảng 4–5 đầu, còn người trưởng thành khoảng 7–7,5 đầu."]
        ]
      },
      {
        title: 'Điêu khắc và tượng tròn',
        description: 'Phân biệt tượng tròn và phù điêu.',
        questions: [
          ["Tượng tròn khác với tranh vẽ ở điểm nào cơ bản nhất?",["Tượng tròn chỉ làm bằng giấy","Tượng tròn luôn có hình quả bóng","Tượng tròn có khối 3 chiều, có thể quan sát từ nhiều phía","Tượng tròn chỉ nhìn được một mặt"],2,"Tượng tròn là tác phẩm điêu khắc 3D hoàn chỉnh mọi mặt."],
          ["Phù điêu (chạm nổi) có đặc điểm gì?",["Chỉ vẽ bằng màu nước trên giấy mỏng","Các hình khối được tạo nổi lên trên một mặt phẳng nền","Tách rời hoàn toàn khỏi bề mặt","Không có độ dày"],1,"Phù điêu gắn liền với mặt phẳng nền, tạo chiều sâu bằng độ nông sâu của khối nổi."]
        ]
      }
    ],
    medium: [
      {
        title: 'Tranh in độc bản & cắt dán',
        description: 'Kĩ thuật tạo chất cảm bề mặt trong hội họa.',
        questions: [
          ["Trong mĩ thuật, \"chất cảm\" (texture) của bề mặt tranh thể hiện điều gì?",["Kích thước khung tranh","Giá tiền của bức tranh","Cảm giác thô ráp, mịn màng, sần sùi của vật liệu","Tên của họa sĩ"],2,"Chất cảm giúp người xem cảm nhận độ mịn, nhám, xù xì của đối tượng."],
          ['Khi trang trí bìa sách thiếu nhi, những thông tin nào là bắt buộc phải có?', ['Tên sách, tên tác giả/nhà xuất bản và hình ảnh minh họa phù hợp', 'Chỉ có màu nền', 'Danh sách tất cả các trang sách', 'Số điện thoại cá nhân'], 0, 'Bìa sách cần rõ tên sách, tác giả, nhà xuất bản và hình minh họa đúng nội dung.']
        ]
      },
      {
        title: 'Hòa sắc trong tranh',
        description: 'Tạo sự hài hòa bằng gam màu chủ đạo.',
        questions: [
          ['Một bức tranh có "hòa sắc nóng" nghĩa là gì?', ['Phần lớn diện tích tranh sử dụng các sắc độ đỏ, cam, vàng làm chủ đạo', 'Chỉ dùng đúng một màu đỏ duy nhất', 'Không có màu nào khác ngoài màu đen', 'Bức tranh được phơi nắng'], 0, 'Hòa sắc nóng lấy gam màu nóng làm chủ đạo, có thể điểm xuyết chút màu lạnh tạo cân bằng.'],
          ["Nếu tranh phong cảnh mùa đông dùng hòa sắc lạnh, màu sắc chủ đạo thường là gì?",["Đỏ rực và cam chói","Xanh lam, tím nhạt, trắng xám","Vàng rực và đỏ son","Cam đậm và nâu đỏ"],1,"Gam màu lạnh gợi không khí se lạnh, tĩnh lặng của mùa đông."]
        ]
      }
    ],
    hard: [
      {
        title: 'Thiết kế áp phích (Tranh cổ động)',
        description: 'Nguyên tắc thiết kế thông điệp trực quan ngắn gọn.',
        questions: [
          ["Đặc trưng quan trọng nhất của tranh cổ động (áp phích tuyên truyền) là gì?",["Vẽ thật nhiều chi tiết vụn vặt","Viết thật nhiều chữ nhỏ kín tranh","Hình ảnh cô đọng, màu sắc tương phản mạnh, khẩu hiệu ngắn gọn dễ nhớ","Dùng toàn màu nhạt khó nhìn từ xa"],2,"Tranh cổ động cần truyền đạt thông điệp tức thì ngay từ cái nhìn đầu tiên."],
          ["Trong tranh cổ động bảo vệ rừng, hình ảnh nào mang tính biểu tượng cao nhất?",["Một quyển sách toán","Bàn tay nâng niu mầm cây xanh","Chiếc đồng hồ báo thức","Bát phở nóng"],1,"Hình ảnh bàn tay nâng niu mầm xanh biểu đạt trực diện thông điệp bảo vệ thiên nhiên."]
        ]
      },
      {
        title: 'Mĩ thuật cổ đại & họa tiết Trống đồng',
        description: 'Nhận diện di sản văn hóa Đông Sơn.',
        questions: [
          ['Hình ảnh trung tâm trên mặt Trống đồng Đông Sơn là gì?', ['Ngôi sao nhiều cánh tượng trưng cho mặt trời', 'Hình chiếc ô tô', 'Hình tòa nhà cao tầng', 'Hình bản đồ thế giới'], 0, 'Chính giữa mặt trống đồng luôn có ngôi sao nổi nhiều cánh biểu trưng cho mặt trời.'],
          ["Họa tiết chim Lạc trên Trống đồng Đông Sơn thường bay theo hướng nào?",["Bay thẳng đứng lên trên","Ngược chiều kim đồng hồ","Bay chồng lên nhau ở giữa","Không có quy luật"],1,"Trên trống đồng Ngọc Lũ, các vòng chim Lạc và người nhảy múa đều di chuyển ngược chiều kim đồng hồ."]
        ]
      }
    ]
  },
  6: {
    easy: [
      {
        title: 'Mĩ thuật thời kì tiền sử',
        description: 'Khám phá hình vẽ hang động của người nguyên thủy.',
        questions: [
          ["Người tiền sử thường vẽ hình ảnh gì nhiều nhất trên vách hang động?",["Máy tính và rô-bốt","Xe cộ và nhà cao tầng","Các loài thú săn bắn như bò rừng, hươu, ngựa","Bản đồ hành chính"],2,"Tranh hang động gắn liền với đời sống săn bắt và tín ngưỡng nguyên thủy."],
          ["Ở Việt Nam, hình khắc mặt người và thú cổ đại nổi tiếng được tìm thấy ở hang nào?",["Hang Sơn Đoòng","Động Phong Nha","Hang Đồng Nội (Hòa Bình)","Động Hương Tích"],2,"Hang Đồng Nội (Hòa Bình) lưu giữ hình khắc mặt người và thú thời tiền sử rất giá trị."]
        ]
      },
      {
        title: 'Nguyên lí cân bằng và tương phản',
        description: 'Các nguyên lí tạo hình cơ bản chương trình THCS.',
        questions: [
          ["Cân bằng đối xứng trong bố cục tạo cảm giác như thế nào?",["Không có trọng tâm","Hỗn loạn, chao đảo","Mất phương hướng","Trang trọng, vững chãi và ổn định"],3,"Bố cục đối xứng thường dùng trong kiến trúc cổ điển, nghi lễ để tạo sự trang nghiêm."],
          ["Tạo sự khác biệt rõ rệt giữa to và nhỏ, sáng và tối, nóng và lạnh gọi là nguyên lí gì?",["Nguyên lí sao chép","Nguyên lí lặp lại đồng nhất","Nguyên lí xóa mờ","Nguyên lí tương phản"],3,"Tương phản giúp làm nổi bật trọng tâm và tăng sức hấp dẫn cho tác phẩm."]
        ]
      }
    ],
    medium: [
      {
        title: 'Mĩ thuật Ai Cập cổ đại',
        description: 'Đặc trưng kiến trúc Kim tự tháp và quy ước tạo hình.',
        questions: [
          ["Công trình kiến trúc tiêu biểu nhất của mĩ thuật Ai Cập cổ đại là gì?",["Vạn Lý Trường Thành","Đấu trường La Mã","Kim tự tháp và tượng Nhân sư","Tháp Eiffel"],2,"Kim tự tháp Giza và tượng Nhân sư là biểu tượng vĩ đại của Ai Cập cổ đại."],
          ["Trong tranh bích họa Ai Cập cổ đại, hình người thường được vẽ theo quy ước đặc biệt nào?",["Không vẽ khuôn mặt","Chỉ vẽ từ phía sau lưng","Vẽ theo phối cảnh 3D hiện đại","Đầu và chân nhìn nghiêng, mắt và vai nhìn chính diện"],3,"Quy ước \"nhìn nghiêng kết hợp chính diện\" là dấu ấn độc đáo của hội họa Ai Cập cổ."]
        ]
      },
      {
        title: 'Thiết kế sản phẩm thủ công & thiệp',
        description: 'Quy trình thiết kế từ phác thảo đến hoàn thiện.',
        questions: [
          ["Trình tự hợp lí khi thiết kế một sản phẩm mĩ thuật ứng dụng là gì?",["Cắt vật liệu trước rồi mới nghĩ ý tưởng","Lên ý tưởng → Phác thảo → Chọn vật liệu → Tạo hình & trang trí → Hoàn thiện","Tô màu trước khi tạo hình","Bỏ qua bước phác thảo"],1,"Lên ý tưởng và phác thảo trước giúp sản phẩm đúng mục đích và tránh lãng phí vật liệu."],
          ['Trong nghệ thuật vẽ tĩnh vật màu, màu của bóng đổ có đặc điểm gì?', ['Luôn chỉ là màu đen tuyền', 'Chịu ảnh hưởng bởi màu nền và màu phản quang của vật mẫu', 'Sáng hơn vùng chiếu sáng', 'Không liên quan đến nguồn sáng'], 1, 'Trong hội họa màu, bóng đổ có sắc độ đậm nhưng vẫn chứa màu nền và ánh phản quang.']
        ]
      }
    ],
    hard: [
      {
        title: 'Luật xa gần cơ bản (Phối cảnh 1 điểm tụ)',
        description: 'Hiểu đường tầm mắt và điểm tụ trên tranh.',
        questions: [
          ["Trong luật xa gần, hai đường thẳng song song chạy xa dần về phía chân trời sẽ có hiện tượng gì?",["Càng xa càng mở rộng ra","Đứt đoạn giữa chừng","Hội tụ lại tại một điểm trên đường tầm mắt (điểm tụ)","Cong thành hình tròn"],2,"Các đường song song hướng về chiều sâu đều hội tụ tại điểm tụ trên đường tầm mắt."],
          ["Đường tầm mắt (đường chân trời) thay đổi vị trí khi nào?",["Không bao giờ thay đổi","Khi đổi loại bút chì","Khi thay màu giấy","Khi người vẽ thay đổi độ cao mắt nhìn (đứng lên, ngồi xuống)"],3,"Đường tầm mắt luôn nằm ngang bằng với độ cao mắt của người quan sát."]
        ]
      },
      {
        title: 'Mĩ thuật Ấn Độ cổ đại',
        description: 'Nhận diện kiến trúc tháp Stupa và điêu khắc.',
        questions: [
          ["Nghệ thuật mĩ thuật Ấn Độ cổ đại gắn bó sâu sắc nhất với yếu tố nào?",["Nghệ thuật graffiti đường phố","Tôn giáo (Phật giáo, Ấn Độ giáo)","Kĩ thuật in 3D","Kiến trúc nhà kính"],1,"Kiến trúc chùa hang Ajanta, tháp Sanchi và điêu khắc Ấn Độ chịu ảnh hưởng mạnh mẽ từ tôn giáo."],
          ["Nhịp điệu trong tác phẩm mĩ thuật được tạo nên bằng cách nào?",["Vẽ mọi chi tiết chồng vào một chỗ","Chỉ đặt duy nhất một chấm nhỏ","Xóa trắng toàn bộ nền","Lặp lại có biến đổi về hình, nét, màu sắc dẫn dắt ánh nhìn"],3,"Nhịp điệu tạo cảm giác chuyển động thị giác mềm mại và gắn kết toàn bộ tác phẩm."]
        ]
      }
    ]
  },
  7: {
    easy: [
      {
        title: 'Mĩ thuật thời Lý (Việt Nam)',
        description: 'Khám phá nét đẹp thanh thoát của nghệ thuật thời Lý.',
        questions: [
          ["Công trình kiến trúc nổi tiếng thời Lý có hình dáng như bông sen vươn lên từ mặt hồ là?",["Lăng Khải Định","Chùa Một Cột (Diên Hựu)","Nhà thờ Đức Bà","Cầu Long Biên"],1,"Chùa Một Cột được xây dựng năm 1049 dưới thời vua Lý Thái Tông."],
          ["Hình tượng con Rồng thời Lý có đặc điểm nghệ thuật nổi bật nào?",["Không có bờm","Thân ngắn, góc cạnh cứng nhắc","Có cánh dơi lớn","Thân tròn mềm mại uốn khúc như hình sin, không có vảy, mang dáng vẻ hiền hòa"],3,"Rồng thời Lý còn gọi là \"rồng giun\", dáng uốn lượn mềm mại, thanh thoát."]
        ]
      },
      {
        title: 'Tranh phong cảnh & kí họa',
        description: 'Làm quen với kĩ thuật kí họa nhanh ngoài trời.',
        questions: [
          ["Mục đích chính của việc vẽ kí họa là gì?",["Sao chép từ sách in","Vẽ thật chậm trong nhiều tháng","Chỉ tô màu không cần nét","Ghi chép nhanh hình dáng, dáng động và cảm xúc trực tiếp trước đối tượng"],3,"Kí họa giúp rèn khả năng quan sát nhanh và tích lũy tư liệu sáng tác."],
          ["Chất liệu nào thuận tiện nhất để mang đi kí họa ngoài trời?",["Lò nung gốm","Bức tường xi măng","Đá hoa cương nặng","Bút chì, bút kim, màu nước bỏ túi và sổ tay"],3,"Dụng cụ gọn nhẹ giúp họa sĩ ghi chép nhanh mọi lúc mọi nơi."]
        ]
      }
    ],
    medium: [
      {
        title: 'Mĩ thuật thời Trần',
        description: 'So sánh nghệ thuật thời Trần với thời Lý.',
        questions: [
          ["So với rồng thời Lý, hình tượng rồng thời Trần có sự thay đổi nào?",["Biến mất hoàn toàn","Nhỏ bé và mảnh mai hơn","Thân mập khỏe hơn, uốn khúc mạnh mẽ và có thêm cặp sừng, đôi tay cứng cáp","Chỉ vẽ phần đầu"],2,"Rồng thời Trần mang hào khí Đông A, khỏe khoắn, phóng khoáng và uy nghi hơn."],
          ["Tháp Bình Sơn (Vĩnh Phúc) là công trình kiến trúc gốm nổi tiếng thuộc triều đại nào?",["Thời Trần","Thời Lý","Thời Nguyễn","Thời Tiền Lê"],0,"Tháp Bình Sơn bằng đất nung là kiệt tác kiến trúc gốm thời Trần."]
        ]
      },
      {
        title: 'Nghệ thuật tạo hình chữ & thiết kế logo',
        description: 'Ứng dụng kiểu chữ trong truyền thông thị giác.',
        questions: [
          ["Một biểu trưng (logo) hiệu quả cần đáp ứng tiêu chí nào?",["Giống hệt logo của hãng khác","Càng nhiều màu và chi tiết nhỏ càng tốt","Đơn giản, dễ nhận diện, dễ nhớ và mang ý nghĩa đặc trưng của thương hiệu","Chỉ nhìn rõ khi phóng thật to"],2,"Logo tốt phải rõ ràng ở cả kích thước nhỏ lẫn lớn và thể hiện bản sắc riêng."],
          ["Khi thiết kế mẫu vải hoa văn lặp lại, họa tiết được nhân bản theo lưới giúp gì?",["Làm vải nhanh rách","Tạo bề mặt liên tục, đều đặn trên khổ vải lớn","Giảm tính thẩm mĩ","Không thể in được"],1,"Cấu trúc lưới lặp lại là nền tảng của thiết kế hoa văn dệt may."]
        ]
      }
    ],
    hard: [
      {
        title: 'Mĩ thuật thời kì Phục hưng (Châu Âu)',
        description: 'Tìm hiểu các danh họa Leonardo da Vinci, Michelangelo, Raphael.',
        questions: [
          ["Bức tranh chân dung \"Mona Lisa\" nổi tiếng thế giới là tác phẩm của danh họa nào?",["Leonardo da Vinci","Vincent van Gogh","Pablo Picasso","Claude Monet"],0,"Leonardo da Vinci vẽ Mona Lisa vào đầu thế kỉ XVI thời Phục hưng Ý."],
          ["Đóng góp lớn nhất của hội họa thời Phục hưng về mặt kĩ thuật là gì?",["Loại bỏ hoàn toàn hình người","Hoàn thiện luật xa gần khoa học, giải phẫu cơ thể người và sáng tối tạo khối","Chỉ vẽ tranh trừu tượng phẳng","Không sử dụng màu sắc"],1,"Hội họa Phục hưng đạt đỉnh cao về tính chân thực, tỉ lệ người và chiều sâu không gian."]
        ]
      },
      {
        title: 'Phân tích giá trị tạo hình tác phẩm',
        description: 'Đọc hiểu bố cục, ánh sáng và thông điệp nghệ thuật.',
        questions: [
          ["Kĩ thuật \"Sfumato\" (vờn khói mờ ảo) nổi tiếng trong tranh Leonardo da Vinci tạo hiệu ứng gì?",["Tạo bề mặt nứt nẻ","Tạo đường viền đen sắc nét như truyện tranh","Chỉ dùng các mảng màu phẳng","Làm ranh giới sáng tối chuyển tiếp mềm mại, tự nhiên như thật"],3,"Sfumato làm mềm các đường biên, tạo chiều sâu và biểu cảm bí ẩn (như nụ cười Mona Lisa)."],
          ["Tượng \"David\" bằng đá cẩm thạch nổi tiếng thời Phục hưng do nghệ sĩ nào điêu khắc?",["Monet","Rembrandt","Michelangelo","Matisse"],2,"Michelangelo tạc tượng David biểu trưng cho vẻ đẹp lí tưởng và sức mạnh con người."]
        ]
      }
    ]
  },
  8: {
    easy: [
      {
        title: 'Mĩ thuật thời Lê sơ và Lê trung hưng',
        description: 'Khám phá kiến trúc đình làng và điêu khắc gỗ.',
        questions: [
          ["Nghệ thuật điêu khắc đình làng Việt Nam (thế kỉ XVI–XVII) nổi tiếng với chất liệu nào?",["Nhựa tổng hợp","Thủy tinh màu","Thép không gỉ","Chạm khắc gỗ dân gian mộc mạc, sinh động"],3,"Điêu khắc gỗ đình làng phản ánh sinh động đời sống hội hè, sinh hoạt của người dân."],
          ["Tượng Phật Bà Quan Âm nghìn mắt nghìn tay nổi tiếng đặt tại ngôi chùa nào?",["Chùa Một Cột","Chùa Bút Tháp (Bắc Ninh)","Chùa Thiên Mụ","Chùa Vĩnh Nghiêm"],1,"Tượng Quan Âm chùa Bút Tháp (1656) là bảo vật quốc gia đỉnh cao điêu khắc cổ."]
        ]
      },
      {
        title: 'Tranh sơn mài truyền thống Việt Nam',
        description: 'Tìm hiểu chất liệu hội họa độc đáo của Việt Nam.',
        questions: [
          ["Chất liệu đặc trưng tạo nên vẻ lung linh, sâu thẳm của tranh sơn mài Việt Nam là gì?",["Bút sáp dầu trên giấy tập","Sơn ta, son, vàng bạc quỳ, vỏ trứng và kĩ thuật mài nhiều lớp","Phấn màu trên bảng đen","Bút chì kim"],1,"Nghệ nhân phủ nhiều lớp sơn, gắn vỏ trứng/vàng bạc rồi mài phẳng để lộ các lớp màu sâu thẳm."],
          ["Họa sĩ nào được mệnh danh là bậc thầy mở đường cho hội họa sơn mài hiện đại Việt Nam?",["Salvador Dalí","Pablo Picasso","Claude Monet","Nguyễn Gia Trí"],3,"Danh họa Nguyễn Gia Trí có công lớn đưa sơn mài từ thủ công mỹ nghệ lên đỉnh cao hội họa."]
        ]
      }
    ],
    medium: [
      {
        title: 'Trường phái Ấn tượng (Impressionism)',
        description: 'Hiểu cách nắm bắt ánh sáng và khoảnh khắc thiên nhiên.',
        questions: [
          ['Tên gọi trường phái "Ấn tượng" bắt nguồn từ bức tranh "Ấn tượng mặt trời mọc" của họa sĩ nào?', ['Claude Monet', 'Leonardo da Vinci', 'Nguyễn Phan Chánh', 'Andy Warhol'], 0, 'Bức "Impression, Soleil levant" (1872) của Claude Monet khai sinh tên gọi trường phái Ấn tượng.'],
          ["Đặc điểm nổi bật trong cách vẽ của họa sĩ trường phái Ấn tượng là gì?",["Không bao giờ vẽ phong cảnh","Chỉ vẽ trong xưởng tối bằng màu đen trắng","Kẻ viền đen thật dày quanh mọi vật","Vẽ trực tiếp ngoài trời, dùng nét bút ngắn chấm màu để bắt khoảnh khắc ánh sáng"],3,"Các họa sĩ Ấn tượng say mê sự biến đổi của ánh sáng tự nhiên theo thời gian trong ngày."]
        ]
      },
      {
        title: 'Thiết kế thời trang & họa tiết dân tộc',
        description: 'Ứng dụng hoa văn thổ cẩm vào trang phục hiện đại.',
        questions: [
          ['Hoa văn thổ cẩm của các dân tộc thiểu số Việt Nam thường có đặc điểm tạo hình nào?', ['Hình kỉ hà (hình học cách điệu), màu sắc rực rỡ và đối xứng chặt chẽ', 'Hoàn toàn không có họa tiết', 'Chỉ dùng duy nhất màu xám', 'Vẽ bằng bút bi'], 0, 'Kĩ thuật dệt khung cửi tạo nên các họa tiết hình học cách điệu rất đặc sắc.'],
          ["Khi thiết kế trang phục học đường, yếu tố nào cần đặt lên hàng đầu?",["Càng cầu kì rườm rà càng tốt","Thoải mái vận động, lịch sự, thoáng mát và phù hợp lứa tuổi","Chất liệu bí bách không thấm mồ hôi","Màu sắc quá chói gây mỏi mắt"],1,"Thiết kế thời trang ứng dụng luôn đề cao tính phù hợp đối tượng và công năng."]
        ]
      }
    ],
    hard: [
      {
        title: 'Hội họa Hậu Ấn tượng & Biểu hiện',
        description: 'Khám phá phong cách của Van Gogh và nét vẽ giàu cảm xúc.',
        questions: [
          ["Bức tranh \"Đêm đầy sao\" (The Starry Night) với những vòng xoáy rực rỡ là kiệt tác của ai?",["Claude Monet","Vincent van Gogh","Raphael","Tô Ngọc Vân"],1,"Vincent van Gogh dùng nét bút dày, xoáy cuộn để truyền tải cảm xúc mãnh liệt."],
          ["Tranh lụa Việt Nam (như tác phẩm \"Chơi ô ăn quan\" của Nguyễn Phan Chánh) nổi bật ở đặc điểm nào?",["Lớp sơn đắp dày cộm nổi khối","Màu sắc êm dịu, trong trẻo, thấm nhẹ vào thớ lụa tạo vẻ mềm mại thanh tao","Đường nét sắc cạnh như kim loại","Chỉ dùng màu huỳnh quang"],1,"Kĩ thuật rửa lụa và nhuộm nhiều lớp màu mỏng tạo vẻ đẹp đằm thắm đặc trưng."]
        ]
      },
      {
        title: 'Phối cảnh 2 điểm tụ trong kiến trúc',
        description: 'Vận dụng phối cảnh vẽ góc phố và công trình.',
        questions: [
          ['Khi nhìn trực diện vào một góc cạnh của ngôi nhà (thấy đồng thời hai mặt tường), ta dùng loại phối cảnh nào?', ['Phối cảnh 2 điểm tụ', 'Không cần điểm tụ', 'Phối cảnh phẳng 2D', 'Chỉ vẽ hình chiếu đứng'], 0, 'Hai mặt tường hướng về hai phía khác nhau sẽ hội tụ về 2 điểm tụ trên đường tầm mắt.'],
          ["Nghệ thuật tạo hình \"Lập thể\" (Cubism) do Picasso và Braque khởi xướng có đặc trưng gì?",["Chép lại thiên nhiên giống hệt ảnh chụp","Phân tách vật thể thành các mảng khối hình học nhìn từ nhiều góc độ cùng lúc","Chỉ vẽ bằng mực nho đen","Chỉ vẽ hoa lá đối xứng"],1,"Chủ nghĩa Lập thể phá vỡ phối cảnh truyền thống bằng cách kết hợp nhiều góc nhìn hình học."]
        ]
      }
    ]
  },
  9: {
    easy: [
      {
        title: 'Mĩ thuật thời Nguyễn',
        description: 'Tìm hiểu Kinh thành Huế và nghệ thuật cung đình.',
        questions: [
          ["Quần thể di tích Cố đô Huế là đỉnh cao kiến trúc của triều đại nào?",["Thời Lý","Thời Trần","Thời Đinh","Thời Nguyễn"],3,"Triều Nguyễn (1802–1945) xây dựng Kinh thành Huế, Hoàng thành và hệ thống lăng tẩm đặc sắc."],
          ["Nghệ thuật khảm sành sứ tinh xảo nổi tiếng nhất thời Nguyễn thể hiện rõ ở công trình nào?",["Chùa Keo","Lăng Khải Định (Ứng Lăng)","Tháp Chăm Po Nagar","Đình Bảng"],1,"Lăng Khải Định nổi tiếng với kĩ thuật ghép sành sứ và thủy tinh màu vô cùng công phu."]
        ]
      },
      {
        title: 'Mĩ thuật hiện đại Việt Nam (1945–1975)',
        description: 'Các họa sĩ tiêu biểu gắn với lịch sử dân tộc.',
        questions: [
          ["Tác phẩm sơn dầu \"Thiếu nữ bên hoa huệ\" (1943) là kiệt tác của họa sĩ nào?",["Trần Văn Cẩn","Bùi Xuân Phái","Tô Ngọc Vân","Nguyễn Sáng"],2,"Họa sĩ Tô Ngọc Vân nổi tiếng với vẻ đẹp lãng mạn, ánh sáng tinh tế trong \"Thiếu nữ bên hoa huệ\"."],
          ["Họa sĩ nào gắn liền tên tuổi với dòng tranh \"Phố cổ Hà Nội\"?",["Nguyễn Gia Trí","Bùi Xuân Phái","Diệp Minh Châu","Lê Phổ"],1,"Tranh \"Phố Phái\" của họa sĩ Bùi Xuân Phái trở thành biểu tượng nghệ thuật về Hà Nội xưa."]
        ]
      }
    ],
    medium: [
      {
        title: 'Thiết kế đồ họa & bố cục truyền thông',
        description: 'Nguyên tắc thị giác trong thiết kế hiện đại.',
        questions: [
          ["Trong thiết kế đồ họa, \"khoảng trắng\" (white space / negative space) có vai trò gì?",["Là phần thừa cần lấp đầy chữ","Làm tốn diện tích giấy","Giúp bố cục thoáng đãng, dẫn dắt mắt đọc và làm nổi bật nội dung chính","Chỉ dùng khi thiếu hình ảnh"],2,"Khoảng thở thị giác giúp thiết kế chuyên nghiệp, dễ đọc và sang trọng hơn."],
          ["Hệ màu nào thường dùng cho thiết kế hiển thị trên màn hình kĩ thuật số (máy tính, điện thoại)?",["Màu đất nung","CMYK (in ấn)","Màu sơn dầu","RGB (Đỏ - Xanh lá - Xanh lam)"],3,"Màn hình phát sáng dùng hệ màu cộng RGB, còn in ấn dùng hệ màu trừ CMYK."]
        ]
      },
      {
        title: 'Nghệ thuật sắp đặt & nghệ thuật công cộng',
        description: 'Mở rộng biên giới của mĩ thuật đương đại.',
        questions: [
          ["Nghệ thuật sắp đặt (Installation Art) có đặc điểm gì nổi bật?",["Chỉ dùng bút chì trên giấy A4","Chỉ là tranh vẽ khổ nhỏ treo tường","Kết hợp nhiều vật thể trong một không gian 3 chiều để người xem trực tiếp bước vào trải nghiệm","Không liên quan đến không gian"],2,"Nghệ thuật sắp đặt biến đổi cả không gian thành một phần của tác phẩm tương tác."],
          ["Định hướng nghề nghiệp nào thuộc nhóm ngành Mĩ thuật ứng dụng?",["Kế toán kiểm toán","Thiết kế đồ họa, thiết kế nội thất, thiết kế thời trang, thiết kế sản phẩm","Kĩ sư cầu đường thuần túy","Bác sĩ phẫu thuật"],1,"Mĩ thuật ứng dụng gắn chặt với thiết kế sản phẩm, không gian, truyền thông và thời trang."]
        ]
      }
    ],
    hard: [
      {
        title: 'Tỉ lệ vàng & phân tích bố cục kinh điển',
        description: 'Vận dụng quy tắc phần ba và tỉ lệ vàng trong sáng tác.',
        questions: [
          ["Trong nhiếp ảnh và hội họa, \"Quy tắc một phần ba\" (Rule of Thirds) khuyên đặt điểm nhấn ở đâu?",["Chính xác ở sát mép dưới cùng","Tại các giao điểm của lưới chia khung hình thành 3×3 phần bằng nhau","Bên ngoài khung hình","Ở cả bốn góc sát viền"],1,"Đặt chủ thể tại 4 điểm mạnh (giao điểm lưới 3×3) tạo bố cục tự nhiên và cân bằng động."],
          ["Tại sao khi in ấn tờ rơi màu sắc đôi khi hơi khác so với nhìn trên màn hình máy tính?",["Không bao giờ có sự khác biệt","Vì máy tính bị hỏng","Vì giấy luôn có màu đen","Vì màn hình dùng hệ màu ánh sáng RGB, còn máy in dùng hệ màu mực CMYK có dải màu khác nhau"],3,"Chuyển đổi từ RGB (ánh sáng phát xạ) sang CMYK (mực hấp thụ ánh sáng) luôn có độ lệch sắc nhất định."]
        ]
      },
      {
        title: 'Di sản kiến trúc Chăm Pa & giao lưu văn hóa',
        description: 'Giá trị nghệ thuật độc đáo của Tháp Chăm.',
        questions: [
          ["Kĩ thuật xây dựng kì diệu của các ngôi tháp Chăm Pa (như Thánh địa Mỹ Sơn) là gì?",["Xây bằng kính cường lực","Xây bằng bê tông cốt thép","Xây bằng gạch nung xếp khít nhau gần như không thấy mạch vữa và chạm khắc trực tiếp lên gạch","Lắp ghép bằng khung nhôm"],2,"Gạch Chăm nung xốp, liên kết cực kì bền vững suốt hàng nghìn năm là bí ẩn kiến trúc độc đáo."],
          ["Trong nghệ thuật hiện đại thế kỉ XX, trường phái \"Siêu thực\" (Surrealism) khai thác điều gì?",["Chỉ vẽ tĩnh vật truyền thống","Thế giới giấc mơ, tiềm thức và những kết hợp phi logic đầy bất ngờ","Chỉ vẽ bản đồ địa lí","Chỉ sao chép tượng cổ Hy Lạp"],1,"Chủ nghĩa Siêu thực (như Salvador Dalí) mở ra không gian tưởng tượng vượt ngoài thực tại thông thường."]
        ]
      }
    ]
  }
}

const built = buildSubjectBank('mi_thuat', miThuatData)

export const miThuatLessons = built.lessons
export const miThuatQuestions = built.questions
