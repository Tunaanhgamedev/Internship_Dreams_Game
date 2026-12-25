import { buildSubjectBank, type SubjectCurriculumData } from '../types'

const diaLiData: SubjectCurriculumData = {
  1: {
    easy: [
      {
        title: 'Nơi em sinh sống',
        description: 'Nhận biết quang cảnh làng quê và thành thị quanh em.',
        questions: [
          ["Nơi có nhiều cánh đồng lúa, vườn cây và dòng sông yên bình thường gọi là gì?",["Khu công nghiệp","Sân bay","Nông thôn (làng quê)","Đáy biển"],2,"Vùng nông thôn đặc trưng bởi ruộng đồng, vườn tược và không gian thoáng đãng."],
          ["Nơi có nhiều nhà cao tầng, đường phố đông xe cộ và siêu thị thường là ở đâu?",["Đỉnh núi cao","Thành thị (đô thị)","Giữa rừng sâu","Ngoài đảo hoang"],1,"Thành thị tập trung đông dân cư, tòa nhà cao tầng và giao thông nhộn nhịp."]
        ]
      },
      {
        title: 'Bốn phương cơ bản',
        description: 'Làm quen với hướng Mặt Trời mọc và lặn.',
        questions: [
          ["Mỗi buổi sáng, Mặt Trời mọc ở phương nào?",["Phương Nam","Phương Tây","Phương Đông","Phương Bắc"],2,"Mặt Trời luôn mọc ở phương Đông và lặn ở phương Tây."],
          ["Mỗi buổi chiều, Mặt Trời lặn ở phương nào?",["Phương Tây","Phương Đông","Phương Bắc","Phương Nam"],0,"Chiều tối Mặt Trời khuất dần về phía Tây."]
        ]
      }
    ],
    medium: [
      {
        title: 'Đường đi và phương tiện giao thông',
        description: 'Phân biệt đường bộ, đường thủy, đường sắt và đường hàng không.',
        questions: [
          ["Tàu thuyền di chuyển trên loại đường giao thông nào?",["Đường thủy","Đường bộ","Đường sắt","Đường hàng không"],0,"Sông, hồ, kênh rạch và biển tạo nên mạng lưới giao thông đường thủy."],
          ["Máy bay di chuyển trên loại đường giao thông nào?",["Đường bộ","Đường sắt","Đường hàng không","Đường thủy"],2,"Máy bay hoạt động trên bầu trời thuộc giao thông đường hàng không."]
        ]
      },
      {
        title: 'Đồi núi, sông suối và biển cả',
        description: 'Nhận biết các dạng địa hình tự nhiên quen thuộc.',
        questions: [
          ['Vùng nước mặn rộng lớn bao quanh các hòn đảo gọi là gì?', ['Biển', 'Giếng nước', 'Mương ruộng', 'Hồ bơi'], 0, 'Biển và đại dương là vùng nước mặn rộng lớn trên Trái Đất.'],
          ["Nước ở sông, suối thường chảy theo hướng nào?",["Từ dưới thấp ngược lên đỉnh núi","Từ nơi cao xuống nơi thấp","Đứng yên không chảy","Bay thẳng lên trời"],1,"Do trọng lực, dòng nước sông suối luôn chảy từ vùng núi cao xuống đồng bằng và ra biển."]
        ]
      }
    ],
    hard: [
      {
        title: 'Xác định phương hướng thực tế',
        description: 'Tìm 4 hướng Đông, Tây, Nam, Bắc từ vị trí đứng.',
        questions: [
          ["Nếu em đứng quay mặt về hướng Đông (nơi Mặt Trời mọc), phía sau lưng em là hướng nào?",["Hướng Đông Bắc","Hướng Bắc","Hướng Nam","Hướng Tây"],3,"Hướng Tây đối diện trực tiếp với hướng Đông."],
          ["Khi nước sông dâng cao ngập vùng trũng thấp, người dân nên di chuyển đến đâu để tránh lũ?",["Ra giữa lòng suối","Xuống sát bờ sông thấp","Vùng đất cao, đồi cao kiên cố","Vào vùng trũng nhất"],2,"Nước lũ dồn vào vùng trũng nên cần di chuyển lên vùng đất cao ráo, an toàn."]
        ]
      },
      {
        title: 'Bảo vệ môi trường quê hương',
        description: 'Giữ gìn sông hồ và cảnh quan địa phương.',
        questions: [
          ["Hành động nào giúp bảo vệ dòng sông quê hương luôn xanh sạch?",["Chặt hết cây dọc bờ sông","Đổ rác thải sinh hoạt xuống dòng nước","Không vứt rác xuống sông và trồng cây ven bờ","Xả nước bẩn chưa xử lí ra suối"],2,"Giữ sạch nguồn nước và trồng cây chống sạt lở bảo vệ hệ sinh thái sông."],
          ["Một ngọn đồi cao 6 m, nước lũ dâng lên 2 m. Đỉnh đồi còn cao hơn mặt nước bao nhiêu mét?",["4 m","3 m","8 m","2 m"],0,"6 - 2 = 4 m, đỉnh đồi vẫn an toàn cao hơn mặt nước 4 m."]
        ]
      }
    ]
  },
  2: {
    easy: [
      {
        title: 'Cảnh quan tự nhiên Việt Nam',
        description: 'Nhận biết đồng bằng, trung du, miền núi và vùng biển.',
        questions: [
          ["Vùng đất rộng lớn, tương đối bằng phẳng, thuận lợi trồng lúa nước gọi là gì?",["Sa mạc","Đỉnh núi","Đồng bằng","Hang động"],2,"Đồng bằng có đất phù sa màu mỡ và địa hình bằng phẳng rất thích hợp trồng lúa."],
          ["Đất nước Việt Nam nằm giáp với vùng biển rộng lớn nào?",["Biển Chết","Biển Đỏ","Biển Đông","Bắc Băng Dương"],2,"Phía đông và nam nước ta giáp Biển Đông rộng lớn."]
        ]
      },
      {
        title: 'Cầu đường và bến cảng',
        description: 'Vai trò của công trình giao thông nối liền các vùng đất.',
        questions: [
          ["Cây cầu được xây dựng bắc qua sông nhằm mục đích chính là gì?",["Để chặn dòng nước lại","Giúp người và xe cộ qua lại thuận tiện giữa hai bờ sông","Để làm hồ bơi","Để trồng lúa"],1,"Cầu kết nối giao thông đường bộ vượt qua sông, suối, eo biển."],
          ["Nơi tàu thuyền cập bến để bốc xếp hàng hóa và đón khách gọi là gì?",["Thư viện","Sân vận động","Bến cảng (hải cảng)","Rạp chiếu phim"],2,"Cảng biển và cảng sông là đầu mối giao thông đường thủy quan trọng."]
        ]
      }
    ],
    medium: [
      {
        title: 'Xác định bốn phương chính theo tay',
        description: 'Kĩ năng định hướng ngoài trời không cần la bàn.',
        questions: [
          ['Em đứng dang hai tay, mặt quay về hướng Bắc. Tay phải của em chỉ hướng nào?', ['Hướng Đông', 'Hướng Tây', 'Hướng Nam', 'Hướng Bắc'], 0, 'Mặt hướng Bắc thì lưng hướng Nam, tay phải hướng Đông, tay trái hướng Tây.'],
          ["Em đứng quay mặt về hướng Đông. Tay trái của em lúc này chỉ hướng nào?",["Hướng Đông","Hướng Nam","Hướng Tây","Hướng Bắc"],3,"Quay mặt về Đông thì tay trái chỉ hướng Bắc, tay phải chỉ hướng Nam."]
        ]
      },
      {
        title: 'Bản đồ thu nhỏ & kí hiệu',
        description: 'Làm quen với sơ đồ trường học và kí hiệu bản đồ.',
        questions: [
          ['Trên sơ đồ hoặc bản đồ, màu xanh dương thường được dùng để thể hiện yếu tố nào?', ['Sông, hồ, biển và đại dương', 'Đồi núi cao', 'Đường sắt', 'Sa mạc cát'], 0, 'Quy ước bản đồ dùng màu xanh dương cho các vùng nước (sông, hồ, biển).'],
          ['Phần giải thích ý nghĩa các biểu tượng, màu sắc trên bản đồ gọi là gì?', ['Bảng chú giải', 'Tiêu đề phụ', 'Số trang', 'Tên nhà in'], 0, 'Bảng chú giải giúp người đọc hiểu chính xác từng kí hiệu trên bản đồ.']
        ]
      }
    ],
    hard: [
      {
        title: 'Đọc sơ đồ đường tránh ngập',
        description: 'Vận dụng độ cao địa hình để chọn tuyến đường an toàn.',
        questions: [
          ['Tuyến đường A đi qua đoạn đất cao 1 m, tuyến đường B đi qua đoạn đất cao 4 m. Nếu mực nước triều dâng 2 m, xe cứu trợ nên đi tuyến nào?', ['Tuyến B (cao 4 m, khô ráo)', 'Tuyến A (cao 1 m)', 'Đi cả hai cùng lúc', 'Không tuyến nào đi được'], 0, 'Vì 4 m > 2 m nên tuyến B không bị ngập, còn tuyến A (1 m < 2 m) đã bị ngập nước.'],
          ["Trên bản đồ tiêu chuẩn (khi không có mũi tên chỉ hướng khác), phía trên của bản đồ mặc định là hướng nào?",["Hướng Nam","Hướng Bắc","Hướng Đông","Hướng Tây"],1,"Quy ước quốc tế: trên là Bắc, dưới là Nam, phải là Đông, trái là Tây."]
        ]
      },
      {
        title: 'Đặc sản và nghề truyền thống vùng miền',
        description: 'Gắn kết điều kiện tự nhiên với đời sống con người.',
        questions: [
          ["Người dân sống ở vùng ven biển và hải đảo thường phát triển mạnh nghề nào?",["Chăn nuôi lạc đà sa mạc","Khai thác tuyết băng","Đánh bắt, nuôi trồng thủy sản và làm muối","Trồng thông núi cao"],2,"Vùng biển có nguồn hải sản dồi dào và nước mặn thuận lợi làm muối."],
          ["Ở vùng núi cao có khí hậu mát mẻ quanh năm (như Sa Pa, Đà Lạt), cây trồng nào rất phát triển?",["Cây dừa nước ngập mặn","Rau củ, hoa ôn đới và cây chè","Cây đước ven biển","Cây xương rồng sa mạc"],1,"Khí hậu mát mẻ vùng núi cao phù hợp với rau hoa ôn đới và chè."]
        ]
      }
    ]
  },
  3: {
    easy: [
      {
        title: 'Phương hướng trên bản đồ & La bàn',
        description: 'Sử dụng la bàn và 8 hướng địa lí.',
        questions: [
          ['Hướng nằm chính giữa hướng Bắc và hướng Đông gọi là hướng gì?', ['Đông Bắc', 'Tây Bắc', 'Đông Nam', 'Tây Nam'], 0, 'Hướng trung gian giữa Bắc và Đông là hướng Đông Bắc.'],
          ["Hướng đối diện với hướng Đông Bắc là hướng nào?",["Tây Bắc","Tây Nam","Đông Nam","Chính Nam"],1,"Đông đối diện Tây, Bắc đối diện Nam nên Đông Bắc đối diện Tây Nam."]
        ]
      },
      {
        title: 'Các đới khí hậu cơ bản',
        description: 'Nhận biết đới nóng, đới ôn hòa và đới lạnh.',
        questions: [
          ['Việt Nam nằm chủ yếu trong đới khí hậu nào trên Trái Đất?', ['Đới nóng (nhiệt đới)', 'Đới lạnh (hàn đới)', 'Vùng băng tuyết Nam Cực', 'Sa mạc khô cằn'], 0, 'Nước ta nằm trong vùng nội chí tuyến nên có khí hậu nhiệt đới ẩm gió mùa.'],
          ["Đới khí hậu nào quanh năm lạnh giá, có băng tuyết bao phủ gần hai cực Trái Đất?",["Đới ôn hòa","Đới nóng","Đới lạnh (hàn đới)","Xích đạo"],2,"Hai vùng cực Bắc và cực Nam thuộc đới lạnh."]
        ]
      }
    ],
    medium: [
      {
        title: 'Các châu lục và đại dương',
        description: 'Nhận biết 6 châu lục và 4 đại dương lớn.',
        questions: [
          ["Việt Nam thuộc châu lục nào trên thế giới?",["Châu Á","Châu Âu","Châu Phi","Châu Mĩ"],0,"Việt Nam nằm ở khu vực Đông Nam Á, thuộc châu Á."],
          ['Đại dương nào có diện tích lớn nhất trên Trái Đất?', ['Thái Bình Dương', 'Đại Tây Dương', 'Ấn Độ Dương', 'Bắc Băng Dương'], 0, 'Thái Bình Dương chiếm gần một nửa tổng diện tích đại dương thế giới.']
        ]
      },
      {
        title: 'Đọc tỉ lệ bản đồ đơn giản',
        description: 'Tính khoảng cách thực tế từ sơ đồ ô lưới.',
        questions: [
          ["Trên một sơ đồ cứu trợ, mỗi ô lưới dài tương ứng 10 m thực tế. Con đường đi qua 6 ô có độ dài thực tế là?",["16 m","60 m","600 m","6 m"],1,"6 × 10 m = 60 m."],
          ["Châu lục nào có diện tích lớn nhất thế giới?",["Châu Âu","Châu Phi","Châu Á","Châu Đại Dương"],2,"Châu Á là châu lục rộng lớn nhất và đông dân nhất thế giới."]
        ]
      }
    ],
    hard: [
      {
        title: 'Bề mặt Trái Đất & đường Xích đạo',
        description: 'Hiểu khái niệm bán cầu Bắc và bán cầu Nam.',
        questions: [
          ["Đường tưởng tượng chia Trái Đất thành hai nửa bằng nhau (Bán cầu Bắc và Bán cầu Nam) gọi là gì?",["Đường biên giới","Đường Xích đạo","Đường cao tốc","Đường chân trời"],1,"Đường Xích đạo là vĩ tuyến 0° chia Trái Đất thành nửa cầu Bắc và nửa cầu Nam."],
          ["Châu lục nào gần như hoàn toàn bị bao phủ bởi băng tuyết và không có dân cư sinh sống thường xuyên?",["Châu Âu","Châu Nam Cực","Châu Mĩ","Châu Phi"],1,"Châu Nam Cực là châu lục lạnh nhất, chủ yếu có các trạm nghiên cứu khoa học."]
        ]
      },
      {
        title: 'So sánh sông ngòi & hồ tự nhiên',
        description: 'Đặc điểm thủy văn lớp 3.',
        questions: [
          ['Phần đất liền nhô ra biển và có ba mặt giáp biển gọi là gì?', ['Bán đảo', 'Hòn đảo', 'Thung lũng', 'Cao nguyên'], 0, 'Bán đảo nối với đất liền một phần và có ba phía giáp nước (ví dụ: bán đảo Sơn Trà).'],
          ["Vùng đất hoàn toàn được bao quanh bởi nước biển gọi là gì?",["Đồng bằng","Đảo","Đèo","Vịnh"],1,"Đảo là vùng đất nổi lên giữa biển hoặc sông hồ, bốn phía đều giáp nước."]
        ]
      }
    ]
  },
  4: {
    easy: [
      {
        title: 'Các vùng địa lí Việt Nam',
        description: 'Nhận biết Đồng bằng Bắc Bộ, Tây Nguyên, Nam Bộ, Duyên hải miền Trung.',
        questions: [
          ["Thủ đô Hà Nội nằm ở vùng địa lí nào của nước ta?",["Duyên hải miền Trung","Tây Nguyên","Đồng bằng Nam Bộ","Đồng bằng Bắc Bộ (Đồng bằng sông Hồng)"],3,"Hà Nội nằm ở trung tâm vùng Đồng bằng sông Hồng."],
          ["Vùng nào của nước ta nổi tiếng với các cao nguyên xếp tầng và đất đỏ ba-dan trồng cà phê?",["Đồng bằng sông Hồng","Tây Nguyên","Đồng bằng sông Cửu Long","Trung du Bắc Bộ"],1,"Tây Nguyên có các cao nguyên Kon Tum, Pleiku, Đắk Lắk, Lâm Viên rất giàu đất đỏ ba-dan."]
        ]
      },
      {
        title: 'Dãy núi và đỉnh núi cao nhất Việt Nam',
        description: 'Địa hình miền núi phía Bắc Việt Nam.',
        questions: [
          ["Đỉnh núi nào cao nhất Việt Nam (3 143 m), được mệnh danh là \"Nóc nhà Đông Dương\"?",["Đỉnh Bà Đen","Đỉnh Bạch Mã","Đỉnh Phan-xi-păng (Fansipan)","Đỉnh Langbiang"],2,"Đỉnh Phan-xi-păng thuộc dãy Hoàng Liên Sơn (Lào Cai) là đỉnh núi cao nhất Việt Nam."],
          ["Dãy núi nào cao và đồ sộ nhất nước ta?",["Dãy Tam Đảo","Dãy Hoàng Liên Sơn","Dãy Bạch Mã","Dãy Núi Cấm"],1,"Dãy Hoàng Liên Sơn nằm giữa sông Hồng và sông Đà, dài khoảng 180 km."]
        ]
      }
    ],
    medium: [
      {
        title: 'Hai vựa lúa lớn của Việt Nam',
        description: 'So sánh Đồng bằng sông Hồng và Đồng bằng sông Cửu Long.',
        questions: [
          ['Đồng bằng nào có diện tích lớn nhất và là vựa lúa lớn nhất nước ta?', ['Đồng bằng sông Cửu Long (Đồng bằng Nam Bộ)', 'Đồng bằng sông Hồng', 'Đồng bằng Thanh Hóa', 'Đồng bằng Nghệ An'], 0, 'Đồng bằng sông Cửu Long rộng khoảng 40 000 km², sản xuất hơn nửa lượng lúa xuất khẩu cả nước.'],
          ["Hệ thống đê điều ven sông phát triển lâu đời nhất để chống lũ nằm ở đồng bằng nào?",["Cao nguyên Đắk Lắk","Tây Nguyên","Vùng hải đảo","Đồng bằng sông Hồng (Bắc Bộ)"],3,"Người dân Đồng bằng Bắc Bộ đã đắp hệ thống đê sông Hồng suốt hàng nghìn năm để trị thủy."]
        ]
      },
      {
        title: 'Biển, đảo và quần đảo Việt Nam',
        description: 'Chủ quyền biển đảo thiêng liêng của Tổ quốc.',
        questions: [
          ['Hai quần đảo xa bờ quan trọng thuộc chủ quyền Việt Nam trên Biển Đông là?', ['Quần đảo Hoàng Sa và quần đảo Trường Sa', 'Đảo Phú Quốc và Côn Đảo', 'Đảo Cát Bà và Bạch Long Vĩ', 'Đảo Lý Sơn và Cù Lao Chàm'], 0, 'Quần đảo Hoàng Sa (Đà Nẵng) và quần đảo Trường Sa (Khánh Hòa) thuộc chủ quyền Việt Nam.'],
          ['Hòn đảo nào có diện tích lớn nhất Việt Nam?', ['Đảo Phú Quốc (Kiên Giang)', 'Đảo Cát Bà', 'Đảo Lý Sơn', 'Đảo Phú Quý'], 0, 'Phú Quốc là hòn đảo lớn nhất nước ta, nằm trong vịnh Thái Lan.']
        ]
      }
    ],
    hard: [
      {
        title: 'Khí hậu miền Bắc và miền Nam Việt Nam',
        description: 'So sánh sự phân hóa khí hậu qua dãy Bạch Mã.',
        questions: [
          ["Dãy núi nào là ranh giới tự nhiên rõ rệt giữa khí hậu có mùa đông lạnh ở miền Bắc và khí hậu nóng quanh năm ở miền Nam?",["Dãy Ngân Sơn","Dãy Con Voi","Dãy Đông Triều","Dãy Bạch Mã"],3,"Dãy Bạch Mã (giữa Huế và Đà Nẵng) chắn gió mùa Đông Bắc tạo sự khác biệt khí hậu hai miền."],
          ['Đặc điểm nổi bật của hệ thống sông ngòi ở Đồng bằng sông Cửu Long là gì?', ['Mạng lưới sông ngòi, kênh rạch chằng chịt và có mùa nước nổi hàng năm', 'Hầu như không có sông', 'Sông rất ngắn và dốc đứng', 'Sông đóng băng vào mùa đông'], 0, 'Kênh rạch chằng chịt giúp giao thông đường thủy, tưới tiêu và bồi đắp phù sa màu mỡ.']
        ]
      },
      {
        title: 'Duyên hải miền Trung & thiên tai',
        description: 'Đặc điểm địa hình hẹp ngang và khí hậu miền Trung.',
        questions: [
          ["Vì sao các đồng bằng ở Duyên hải miền Trung thường nhỏ hẹp?",["Vì nằm ở độ cao trên 3 000 m","Vì không có sông nào chảy qua","Vì các dãy núi từ Trường Sơn đâm ngang sát ra tận biển chia cắt đồng bằng","Vì toàn bộ là băng tuyết"],2,"Các nhánh núi đâm ngang ra biển (như đèo Ngang, đèo Hải Vân) chia nhỏ dải đồng bằng miền Trung."],
          ["Thành phố Huế nằm bên bờ con sông thơ mộng nào?",["Sông Tiền","Sông Hồng","Sông Hương","Sông Cầu"],2,"Sông Hương chảy qua trung tâm thành phố Huế."]
        ]
      }
    ]
  },
  5: {
    easy: [
      {
        title: 'Vị trí địa lí và lãnh thổ Việt Nam',
        description: 'Các quốc gia tiếp giáp với Việt Nam trên đất liền.',
        questions: [
          ["Trên đất liền, Việt Nam có chung đường biên giới với 3 quốc gia nào?",["Lào, Cam-pu-chia, Mi-an-ma","Trung Quốc, Thái Lan, Lào","Trung Quốc, Lào, Cam-pu-chia","Thái Lan, Ma-lai-xi-a, Lào"],2,"Phía Bắc giáp Trung Quốc, phía Tây giáp Lào và Cam-pu-chia."],
          ["Phần đất liền của nước ta có hình dáng giống chữ cái nào?",["Chữ O","Chữ S","Chữ T","Chữ V"],1,"Dải đất Việt Nam cong hình chữ S trải dài từ Bắc vào Nam."]
        ]
      },
      {
        title: 'Các nước láng giềng và khu vực ASEAN',
        description: 'Tìm hiểu Đông Nam Á và các quốc gia lân cận.',
        questions: [
          ['Thủ đô của nước Cộng hòa Dân chủ Nhân dân Lào là thành phố nào?', ['Viêng Chăn', 'Phnôm Pênh', 'Băng Cốc', 'Bắc Kinh'], 0, 'Viêng Chăn (Vientiane) là thủ đô của Lào.'],
          ["Kì quan kiến trúc cổ nổi tiếng \"Ăng-co Vát\" (Angkor Wat) thuộc quốc gia nào?",["In-đô-nê-xi-a","Lào","Thái Lan","Cam-pu-chia"],3,"Quần thể đền đài Angkor Wat là biểu tượng lịch sử – văn hóa của Cam-pu-chia."]
        ]
      }
    ],
    medium: [
      {
        title: 'Dân số và các dân tộc Việt Nam',
        description: 'Đặc điểm phân bố dân cư và 54 dân tộc anh em.',
        questions: [
          ["Nước ta có bao nhiêu dân tộc anh em cùng chung sống?",["45 dân tộc","36 dân tộc","63 dân tộc","54 dân tộc"],3,"Việt Nam có 54 dân tộc, trong đó dân tộc Kinh chiếm khoảng 85% dân số."],
          ["Dân cư nước ta phân bố đông đúc nhất ở khu vực nào?",["Vùng núi cao hiểm trở","Các đồng bằng và vùng ven biển","Các đảo xa không có nước ngọt","Rừng nguyên sinh"],1,"Đồng bằng có đất màu mỡ, giao thông thuận lợi nên tập trung mật độ dân số cao."]
        ]
      },
      {
        title: 'Tài nguyên thiên nhiên và rừng',
        description: 'Phân loại rừng ngập mặn, rừng rậm nhiệt đới và khoáng sản.',
        questions: [
          ['Loại khoáng sản năng lượng phân bố tập trung nhiều nhất ở tỉnh Quảng Ninh là gì?', ['Than đá', 'Dầu mỏ ngoài khơi Nam Bộ', 'Vàng sa khoáng', 'Bô-xít'], 0, 'Quảng Ninh nổi tiếng là "vùng mỏ" với trữ lượng than đá lớn nhất cả nước.'],
          ["Rừng ngập mặn ven biển (như ở Cần Giờ, Cà Mau) có vai trò quan trọng nào?",["Chỉ để chắn gió núi","Gây ra ngập lụt","Làm cạn kiệt cá tôm","Chắn sóng, bảo vệ bờ biển, chống sạt lở và làm nơi sinh sống cho thủy sản"],3,"Hệ rễ chằng chịt của cây đước, mắm giúp cố định phù sa và giảm sức tàn phá của sóng bão."]
        ]
      }
    ],
    hard: [
      {
        title: 'Địa lí các châu lục (Lớp 5)',
        description: 'Đặc điểm nổi bật của Châu Âu, Châu Phi, Châu Mĩ.',
        questions: [
          ["Hoang mạc Xa-ha-ra (Sahara) lớn nhất thế giới nằm ở châu lục nào?",["Châu Đại Dương","Châu Á","Châu Âu","Châu Phi"],3,"Hoang mạc Sahara trải rộng khắp vùng Bắc Phi."],
          ["Con sông A-ma-dôn (Amazon) có lưu vực rộng lớn nhất thế giới nằm ở châu lục nào?",["Châu Á","Châu Phi","Châu Mĩ (Nam Mĩ)","Châu Âu"],2,"Sông Amazon và rừng mưa nhiệt đới Amazon nằm ở Nam Mĩ."]
        ]
      },
      {
        title: 'Kinh tế biển và giao thông Việt Nam',
        description: 'Tuyến đường giao thông huyết mạch Bắc – Nam.',
        questions: [
          ["Tuyến đường bộ huyết mạch dài nhất chạy dọc đất nước từ Bắc vào Nam là?",["Đường thủy sông Hương","Đường vành đai 1","Quốc lộ 5","Quốc lộ 1A (và hệ thống Cao tốc Bắc – Nam)"],3,"Quốc lộ 1A nối từ cửa khẩu Hữu Nghị (Lạng Sơn) tới Năm Căn (Cà Mau)."],
          ["Ngành kinh tế nào đóng vai trò quan trọng giúp nước ta trở thành một trong những quốc gia xuất khẩu gạo hàng đầu thế giới?",["Chăn nuôi tuần lộc","Khai thác kim cương","Đóng tàu phá băng","Nông nghiệp (trồng trọt lúa nước)"],3,"Nhờ khí hậu nhiệt đới ẩm và hai đồng bằng châu thổ màu mỡ, lúa gạo là thế mạnh nông nghiệp Việt Nam."]
        ]
      }
    ]
  },
  6: {
    easy: [
      {
        title: 'Hệ thống kinh, vĩ tuyến và tọa độ địa lí',
        description: 'Khái niệm kinh tuyến, vĩ tuyến và kinh tuyến gốc.',
        questions: [
          ['Kinh tuyến gốc (0°) đi qua đài thiên văn nào ở nước Anh?', ['Grin-uých (Greenwich)', 'Pa-ri (Paris)', 'Luân Đôn Bắc', 'Ốc-xphớt'], 0, 'Đường kinh tuyến 0° đi qua đài thiên văn Greenwich ở ngoại ô Luân Đôn (Anh).'],
          ["Các đường vòng tròn nằm ngang song song với đường Xích đạo trên quả địa cầu gọi là gì?",["Kinh tuyến","Vĩ tuyến","Đường đồng mức","Đường biên giới"],1,"Vĩ tuyến là các đường tròn bao quanh quả địa cầu song song với Xích đạo."]
        ]
      },
      {
        title: 'Tỉ lệ bản đồ',
        description: 'Chuyển đổi khoảng cách giữa bản đồ và thực địa.',
        questions: [
          ["Trên bản đồ tỉ lệ 1 : 100 000, khoảng cách 1 cm trên bản đồ ứng với bao nhiêu ngoài thực tế?",["100 m","10 km","1 km (1 000 m)","100 km"],2,"100 000 cm = 1 000 m = 1 km."],
          ["Bản đồ có tỉ lệ 1 : 10 000 so với bản đồ tỉ lệ 1 : 1 000 000 thì bản đồ nào chi tiết hơn?",["Không so sánh được","Bản đồ 1 : 1 000 000","Chi tiết như nhau","Bản đồ 1 : 10 000"],3,"Mẫu số càng nhỏ thì tỉ lệ càng lớn, mức độ thể hiện đối tượng càng chi tiết."]
        ]
      }
    ],
    medium: [
      {
        title: 'Chuyển động của Trái Đất quanh Mặt Trời',
        description: 'Nguyên nhân sinh ra 4 mùa và độ dài ngày đêm.',
        questions: [
          ['Nguyên nhân chính sinh ra hiện tượng các mùa trên Trái Đất là gì?', ['Trục Trái Đất nghiêng và không đổi hướng khi chuyển động quanh Mặt Trời', 'Khoảng cách tới Mặt Trời thay đổi mỗi giờ', 'Mặt Trăng che nắng', 'Trái Đất dừng tự quay'], 0, 'Độ nghiêng 66°33\' của trục Trái Đất làm hai bán cầu lần lượt ngả về phía Mặt Trời tạo nên 4 mùa.'],
          ["Việt Nam nằm ở múi giờ số mấy theo giờ quốc tế (GMT/UTC)?",["GMT+9","GMT+0","GMT+7","GMT-5"],2,"Toàn bộ lãnh thổ Việt Nam sử dụng múi giờ UTC+7 (sớm hơn giờ Greenwich 7 tiếng)."]
        ]
      },
      {
        title: 'Cấu tạo Trái Đất & mảng kiến tạo',
        description: 'Ba lớp cấu tạo và hiện tượng động đất, núi lửa.',
        questions: [
          ["Cấu tạo bên trong của Trái Đất gồm 3 lớp theo thứ tự từ ngoài vào trong là?",["Manti → Vỏ → Nhân","Nhân → Vỏ → Manti","Vỏ Trái Đất → Manti → Nhân Trái Đất","Khí quyển → Nhân → Vỏ"],2,"Từ ngoài vào trong gồm: lớp vỏ mỏng rắn chắc, lớp manti dày và lớp nhân nóng đặc biệt ở tâm."],
          ["Nơi tiếp xúc giữa các mảng kiến tạo lớn trên Trái Đất thường xảy ra hiện tượng tự nhiên nào?",["Hạn hán kéo dài","Băng tan tức thì","Động đất và núi lửa phun trào","Nhật thực toàn phần"],2,"Các mảng xô vào nhau hoặc tách xa nhau gây chấn động (động đất) và đẩy macma lên (núi lửa)."]
        ]
      }
    ],
    hard: [
      {
        title: 'Tính giờ múi giờ quốc tế',
        description: 'Vận dụng chênh lệch múi giờ tính giờ địa phương.',
        questions: [
          ['Khi ở Luân Đôn (múi giờ 0) là 10 giờ sáng thì ở Hà Nội (múi giờ +7) là mấy giờ cùng ngày?', ['17 giờ (5 giờ chiều)', '3 giờ sáng', '15 giờ', '18 giờ'], 0, 'Hà Nội ở phía Đông múi giờ 0 nên cộng thêm 7 tiếng: 10 + 7 = 17 giờ.'],
          ["Vào ngày Hạ chí (22/6), ánh sáng Mặt Trời chiếu vuông góc (lên thiên đỉnh) tại đường nào?",["Chí tuyến Nam (23°27'N)","Chí tuyến Bắc (23°27'B)","Đường Xích đạo (0°)","Cực Bắc (90°B)"],1,"Ngày 22/6 bán cầu Bắc ngả nhiều nhất về phía Mặt Trời, tia nắng vuông góc tại Chí tuyến Bắc."]
        ]
      },
      {
        title: 'Khí quyển, gió Tín phong và độ cao',
        description: 'Quy luật giảm nhiệt độ theo độ cao địa hình.',
        questions: [
          ["Trong tầng đối lưu, trung bình cứ lên cao 100 m thì nhiệt độ không khí giảm khoảng bao nhiêu?",["0,06°C","6°C","10°C","0,6°C"],3,"Cứ lên cao 100 m nhiệt độ giảm khoảng 0,6°C (lên 1 000 m giảm 6°C)."],
          ["Nếu nhiệt độ tại chân núi (0 m) là 28°C, thì ở đỉnh núi cao 2 000 m nhiệt độ khoảng bao nhiêu?",["20°C","22°C","10°C","16°C"],3,"Lên cao 2 000 m giảm 20 × 0,6 = 12°C => 28 - 12 = 16°C."]
        ]
      }
    ]
  },
  7: {
    easy: [
      {
        title: 'Địa lí Châu Âu',
        description: 'Vị trí, địa hình và khí hậu châu Âu.',
        questions: [
          ["Dãy núi nào là ranh giới tự nhiên ngăn cách giữa Châu Âu và Châu Á?",["Dãy An-pơ (Alps)","Dãy U-ran (Ural)","Dãy Hi-ma-lay-a","Dãy An-đét (Andes)"],1,"Dãy núi Ural chạy theo hướng Bắc – Nam ngăn cách Châu Âu với Châu Á."],
          ["Liên minh Châu Âu (EU) sử dụng đồng tiền chung nổi tiếng nào?",["Đồng Yên","Đồng Euro (€)","Đồng Bảng Úc","Đồng Nhân dân tệ"],1,"Đồng Euro là đồng tiền chung của khu vực đồng tiền chung Châu Âu (Eurozone)."]
        ]
      },
      {
        title: 'Địa lí Châu Á',
        description: 'Đặc điểm địa hình, khí hậu và dân cư Châu Á.',
        questions: [
          ['Đỉnh núi cao nhất thế giới (8 848 m) nằm trên dãy Hi-ma-lay-a ở Châu Á có tên là gì?', ['Đỉnh Ê-vơ-rét (Everest)', 'Đỉnh Phú Sĩ', 'Đỉnh Kilimanjaro', 'Đỉnh Mont Blanc'], 0, 'Everest (Chomolungma) là đỉnh núi cao nhất trên mực nước biển.'],
          ["Khí hậu Châu Á có hai kiểu phổ biến nhất là gì?",["Không có sự phân hóa","Chỉ có khí hậu hàn đới","Chỉ có khí hậu xích đạo","Khí hậu gió mùa và khí hậu lục địa"],3,"Do lãnh thổ rộng lớn và địa hình đồ sộ, Châu Á nổi bật với khí hậu gió mùa (ven biển) và lục địa (nội địa)."]
        ]
      }
    ],
    medium: [
      {
        title: 'Địa lí Châu Phi',
        description: 'Đặc điểm thiên nhiên khô nóng và sông Nin.',
        questions: [
          ["Vì sao phần lớn lãnh thổ Châu Phi có khí hậu khô nóng bậc nhất thế giới?",["Vì có nhiều sông băng","Vì nằm gần Bắc Cực","Phần lớn nằm giữa hai chí tuyến, đường bờ biển ít bị cắt xẻ và có khối lục địa lớn","Vì toàn bộ là đảo nhỏ"],2,"Châu Phi nằm cân xứng hai bên Xích đạo, ít vịnh biển sâu vào đất liền nên khô nóng."],
          ["Con sông dài nhất Châu Phi (và thuộc hàng dài nhất thế giới) chảy qua Ai Cập là?",["Sông Đa-nuýp","Sông Công-gô","Sông Mê Kông","Sông Nin (Nile)"],3,"Sông Nin mang phù sa và nước ngọt nuôi dưỡng nền văn minh Ai Cập cổ đại."]
        ]
      },
      {
        title: 'Địa lí Châu Mĩ',
        description: 'Kênh đào Panama và các dãy núi lớn Châu Mĩ.',
        questions: [
          ["Kênh đào Pa-na-ma (Panama) nối liền hai đại dương lớn nào?",["Ấn Độ Dương và Bắc Băng Dương","Thái Bình Dương và Đại Tây Dương","Đại Tây Dương và Ấn Độ Dương","Thái Bình Dương và Bắc Băng Dương"],1,"Kênh đào Panama rút ngắn hàng nghìn km đường biển giữa Đại Tây Dương và Thái Bình Dương."],
          ["Hệ thống núi trẻ chạy dọc ven bờ phía Tây Nam Mĩ dài nhất thế giới là?",["Dãy U-ran","Dãy Coóc-đi-e","Dãy A-pa-lát","Dãy An-đét (Andes)"],3,"Dãy Andes kéo dài hơn 7 000 km dọc bờ Tây Nam Mĩ."]
        ]
      }
    ],
    hard: [
      {
        title: 'Châu Đại Dương & Châu Nam Cực',
        description: 'Thiên nhiên độc đáo của Ô-xtrây-li-a và vấn đề biến đổi khí hậu.',
        questions: [
          ["Lục địa Ô-xtrây-li-a nổi tiếng với hệ sinh vật đặc hữu độc đáo nào?",["Hổ Siberia và gấu trúc","Gấu Bắc Cực và chim cánh cụt hoàng đế","Thú có túi (chuột túi Kangaroo, gấu túi Koala) và rừng bạch đàn","Lạc đà hai bướu"],2,"Do tách rời sớm khỏi các lục địa khác, Australia bảo tồn nhiều loài thú có túi quý hiếm."],
          ["Hiệp ước Nam Cực (1959) quy định sử dụng Châu Nam Cực vào mục đích nào?",["Xây dựng nhà máy công nghiệp nặng","Khai thác dầu mỏ tự do","Chỉ dành cho mục đích hòa bình và nghiên cứu khoa học, cấm hoạt động quân sự","Thử nghiệm vũ khí"],2,"Hiệp ước Nam Cực bảo vệ hệ sinh thái mong manh và gìn giữ hòa bình tại Nam Cực."]
        ]
      },
      {
        title: 'Phát kiến địa lí & kinh tế khu vực',
        description: 'Liên hệ giữa vị trí địa lí và phát triển kinh tế.',
        questions: [
          ["Rừng mưa nhiệt đới A-ma-dôn được ví là \"lá phổi xanh của Trái Đất\" vì lí do nào?",["Có nhiều núi lửa nhất","Chứa nhiều sa mạc cát nhất","Diện tích rộng lớn nhất thế giới, hấp thụ lượng khổng lồ khí CO₂ và điều hòa khí hậu toàn cầu","Không có động vật sinh sống"],2,"Amazon giữ vai trò tối quan trọng trong cân bằng khí ô-xi, đa dạng sinh học và khí hậu toàn cầu."],
          ["Dòng biển nóng Bắc Đại Tây Dương ảnh hưởng thế nào đến khí hậu Tây Âu?",["Làm Tây Âu đóng băng quanh năm","Làm khí hậu Tây Âu ấm áp và ẩm hơn nhiều so với các vùng cùng vĩ độ","Gây ra hoang mạc cát rộng lớn","Không có tác động gì"],1,"Dòng biển nóng kết hợp gió Tây ôn đới mang hơi ấm và mưa đều cho Tây Âu."]
        ]
      }
    ]
  },
  8: {
    easy: [
      {
        title: 'Địa hình Việt Nam (Lớp 8)',
        description: 'Đặc điểm đồi núi chiếm 3/4 diện tích lãnh thổ.',
        questions: [
          ["Đồi núi chiếm khoảng bao nhiêu phần diện tích phần đất liền Việt Nam?",["1/2 diện tích","1/4 diện tích","3/4 diện tích (chủ yếu là đồi núi thấp dưới 1 000 m)","Toàn bộ 100%"],2,"3/4 lãnh thổ nước ta là đồi núi, nhưng 85% là núi thấp dưới 1 000 m."],
          ["Hai hướng chính của địa hình đồi núi Việt Nam là gì?",["Đông – Tây và thẳng đứng","Tây Bắc – Đông Nam và vòng cung","Bắc – Nam và xoắn ốc","Đông Bắc – Tây Nam hoàn toàn"],1,"Vùng Tây Bắc và Trường Sơn Bắc theo hướng Tây Bắc – Đông Nam; vùng Đông Bắc theo hướng vòng cung."]
        ]
      },
      {
        title: 'Khí hậu nhiệt đới ẩm gió mùa Việt Nam',
        description: 'Hai mùa gió chính ảnh hưởng tới thời tiết nước ta.',
        questions: [
          ["Gió mùa Đông Bắc thổi vào miền Bắc nước ta vào mùa đông mang lại kiểu thời tiết nào?",["Nóng khô gay gắt","Lạnh khô vào đầu mùa đông và lạnh ẩm (mưa phùn) vào cuối mùa đông","Nắng hạn quanh năm","Bão tuyết dày đặc khắp nơi"],1,"Gió mùa Đông Bắc thổi từ áp cao Siberia qua lục địa nên đầu mùa lạnh khô, cuối mùa qua biển gây mưa phùn."],
          ["Mùa mưa ở phần lớn lãnh thổ nước ta (Bắc Bộ, Tây Nguyên, Nam Bộ) diễn ra vào thời gian nào?",["Không có mùa mưa","Mùa đông (tháng 12 đến tháng 2)","Chỉ trong tháng 1","Mùa hạ (từ tháng 5 đến tháng 10)"],3,"Gió mùa Tây Nam ẩm từ biển thổi vào gây mưa lớn vào mùa hạ."]
        ]
      }
    ],
    medium: [
      {
        title: 'Thủy văn & sông ngòi Việt Nam',
        description: 'Đặc điểm mạng lưới sông ngòi và chế độ nước.',
        questions: [
          ["Đặc điểm nào KHÔNG đúng với sông ngòi Việt Nam?",["Tất cả các sông đều chảy từ Đông sang Tây","Chế độ nước có hai mùa rõ rệt: mùa lũ và mùa cạn","Hàm lượng phù sa lớn","Mạng lưới sông dày đặc nhưng phần lớn là sông nhỏ"],0,"Phần lớn sông nước ta chảy theo hướng Tây Bắc – Đông Nam hoặc vòng cung đổ ra Biển Đông."],
          ['Hệ thống sông nào lớn nhất ở miền Bắc nước ta?', ['Hệ thống sông Hồng – Thái Bình', 'Hệ thống sông Mê Kông', 'Hệ thống sông Đồng Nai', 'Hệ thống sông Ba'], 0, 'Sông Hồng bồi đắp nên Đồng bằng Bắc Bộ trù phú.']
        ]
      },
      {
        title: 'Đất và sinh vật Việt Nam',
        description: 'Ba nhóm đất chính và tính đa dạng sinh học.',
        questions: [
          ['Nhóm đất nào chiếm diện tích lớn nhất ở nước ta (khoảng 65% diện tích đất tự nhiên)?', ['Đất feralit ở vùng đồi núi thấp', 'Đất phù sa', 'Đất mặn ven biển', 'Đất cát hoang mạc'], 0, 'Quá trình feralit trong điều kiện nhiệt đới ẩm tạo nên nhóm đất feralit rộng khắp vùng đồi núi.'],
          ["Đất phù sa phân bố chủ yếu ở đâu và thích hợp trồng cây gì?",["Trong hang động","Trên đỉnh núi đá cao","Ngoài khơi xa","Các đồng bằng châu thổ, rất thích hợp trồng lúa nước và hoa màu"],3,"Đất phù sa tơi xốp, giàu dinh dưỡng là nền tảng sản xuất lương thực."]
        ]
      }
    ],
    hard: [
      {
        title: 'Thiên nhiên phân hóa đa dạng & đai cao',
        description: 'Ba đai cao địa hình ở Việt Nam.',
        questions: [
          ["Ở Việt Nam, đai nhiệt đới gió mùa chân núi có độ cao trung bình ở miền Bắc lên tới bao nhiêu?",["Trên 3 000 m","Khoảng 600 – 700 m","Chỉ 50 m","Khoảng 2 600 m"],1,"Miền Bắc có mùa đông lạnh nên đai nhiệt đới lên tới 600–700 m (miền Nam tới 900–1 000 m)."],
          ["Tại sao vùng Duyên hải miền Trung lại có mùa mưa lệch hẳn sang thu – đông (tháng 9 – 12)?",["Vì nằm sát sa mạc","Vì miền Trung không có gió mùa","Vì nằm ở bán cầu Nam","Do tác động kết hợp của gió mùa Đông Bắc, gió tín phong từ biển, bão và địa hình chắn gió Trường Sơn"],3,"Các luồng gió ẩm từ Biển Đông gặp dãy Trường Sơn bị chặn lại gây mưa lớn vào thu – đông."]
        ]
      },
      {
        title: 'Biển Đông & vùng biển chủ quyền Việt Nam',
        description: 'Ý nghĩa chiến lược và các bộ phận vùng biển theo UNCLOS 1982.',
        questions: [
          ["Theo Công ước Luật Biển 1982 (UNCLOS), vùng đặc quyền kinh tế của một quốc gia ven biển rộng tối đa bao nhiêu hải lí tính từ đường cơ sở?",["24 hải lí","12 hải lí","200 hải lí","50 hải lí"],2,"Lãnh hải rộng 12 hải lí; vùng đặc quyền kinh tế rộng 200 hải lí tính từ đường cơ sở."],
          ["Nhờ giáp Biển Đông rộng lớn, khí hậu Việt Nam có lợi thế lớn nào so với các nước cùng vĩ độ ở Tây Á, Bắc Phi?",["Lạnh giá quanh năm","Khô cằn hơn nhiều","Không bao giờ có mưa","Có độ ẩm cao, mưa nhiều, thảm thực vật xanh tốt quanh năm thay vì bị hoang mạc hóa"],3,"Biển Đông cung cấp nguồn ẩm dồi dào giúp thiên nhiên Việt Nam trù phú, xanh tươi."]
        ]
      }
    ]
  },
  9: {
    easy: [
      {
        title: 'Dân cư và lao động Việt Nam',
        description: 'Cơ cấu dân số, đô thị hóa và nguồn lao động.',
        questions: [
          ["Lợi thế lớn của nguồn lao động Việt Nam hiện nay là gì?",["100% đã làm việc trong nông nghiệp","Thiếu hoàn toàn lao động trẻ","Lực lượng lao động dồi dào, cần cù, sáng tạo và tiếp thu nhanh khoa học kĩ thuật","Không có sự thay đổi trình độ"],2,"Việt Nam đang ở thời kì cơ cấu dân số vàng với lực lượng lao động trẻ, năng động."],
          ["Quá trình đô thị hóa ở nước ta hiện nay có xu hướng nào?",["Chỉ diễn ra ở miền núi cao","Dân thành thị giảm về 0","Không có thành phố mới nào","Tỉ lệ dân thành thị ngày càng tăng nhưng vẫn còn thấp hơn một số nước phát triển"],3,"Tỉ lệ dân thành thị Việt Nam tăng nhanh cùng quá trình công nghiệp hóa."]
        ]
      },
      {
        title: 'Cơ cấu ngành kinh tế Việt Nam',
        description: 'Chuyển dịch cơ cấu giữa nông nghiệp, công nghiệp và dịch vụ.',
        questions: [
          ["Xu hướng chuyển dịch cơ cấu kinh tế tích cực của Việt Nam trong thời kì Đổi mới là gì?",["Tăng mạnh tỉ trọng nông nghiệp thuần túy lên 90%","Giảm tỉ trọng nông – lâm – ngư nghiệp, tăng tỉ trọng công nghiệp – xây dựng và dịch vụ","Xóa bỏ hoàn toàn ngành dịch vụ","Đóng cửa giao thương quốc tế"],1,"Đây là xu hướng tất yếu của quá trình công nghiệp hóa, hiện đại hóa đất nước."],
          ["Hai trung tâm kinh tế, thương mại và dịch vụ lớn nhất nước ta là?",["Cà Mau và Bạc Liêu","Đà Lạt và Sa Pa","Điện Biên và Cao Bằng","Hà Nội và Thành phố Hồ Chí Minh"],3,"Hà Nội và TP. Hồ Chí Minh là hai đầu tàu kinh tế lớn nhất cả nước."]
        ]
      }
    ],
    medium: [
      {
        title: 'Các vùng kinh tế trọng điểm',
        description: 'Thế mạnh nổi bật của Trung du miền núi Bắc Bộ, Đông Nam Bộ, Tây Nguyên.',
        questions: [
          ['Vùng kinh tế nào dẫn đầu cả nước về giá trị sản xuất công nghiệp và thu hút vốn đầu tư nước ngoài (FDI)?', ['Đông Nam Bộ', 'Tây Nguyên', 'Trung du và miền núi Bắc Bộ', 'Bắc Trung Bộ'], 0, 'Đông Nam Bộ (TP.HCM, Bình Dương, Đồng Nai, Bà Rịa – Vũng Tàu...) là đầu tàu công nghiệp lớn nhất.'],
          ["Thế mạnh hàng đầu về năng lượng của vùng Trung du và miền núi Bắc Bộ là gì?",["Điện mặt trời sa mạc","Thủy điện (Sơn La, Hòa Bình, Lai Châu) và nhiệt điện than","Khai thác dầu khí ngoài khơi","Điện thủy triều"],1,"Địa hình dốc, sông lớn như sông Đà mang lại tiềm năng thủy điện lớn nhất cả nước."]
        ]
      },
      {
        title: 'Nông nghiệp hàng hóa & xuất khẩu chủ lực',
        description: 'Phân bố cây công nghiệp lâu năm và thủy sản.',
        questions: [
          ["Cây công nghiệp lâu năm xuất khẩu chủ lực số một của vùng Tây Nguyên là cây gì?",["Cây lúa mạch","Cây cà phê","Cây ô-liu","Cây củ cải đường"],1,"Tây Nguyên là vùng chuyên canh cà phê lớn nhất Việt Nam (đặc biệt là Đắk Lắk)."],
          ["Vùng nào sản xuất và xuất khẩu thủy sản nuôi trồng (cá tra, tôm) lớn nhất cả nước?",["Hà Nội","Tây Nguyên","Trung du Bắc Bộ","Đồng bằng sông Cửu Long"],3,"Đồng bằng sông Cửu Long có diện tích mặt nước rộng lớn, dẫn đầu cả nước về thủy sản."]
        ]
      }
    ],
    hard: [
      {
        title: 'Thách thức biến đổi khí hậu ở Đồng bằng sông Cửu Long',
        description: 'Giải pháp thích ứng xâm nhập mặn và sụt lún.',
        questions: [
          ["Thách thức môi trường nghiêm trọng nhất đe dọa sản xuất nông nghiệp Đồng bằng sông Cửu Long hiện nay là gì?",["Động đất liên tục","Bão tuyết mùa đông","Núi lửa phun trào","Xâm nhập mặn, nước biển dâng, hạn hán mùa khô và thiếu hụt phù sa thượng nguồn"],3,"Biến đổi khí hậu và thủy điện thượng nguồn Mê Kông làm gia tăng xâm nhập mặn và sạt lở bờ sông."],
          ["Giải pháp bền vững \"thuận thiên\" giúp Đồng bằng sông Cửu Long thích ứng với xâm nhập mặn là gì?",["Đóng cửa toàn bộ sản xuất nông nghiệp","Chuyển đổi cơ cấu cây trồng vật nuôi phù hợp vùng sinh thái (lúa – tôm, giống chịu mặn, trữ nước ngọt)","Phá bỏ rừng ngập mặn ven biển","Khai thác nước ngầm tối đa không kiểm soát"],1,"Mô hình lúa – tôm, giống chịu mặn và bảo vệ rừng ngập mặn giúp phát triển kinh tế hài hòa với tự nhiên."]
        ]
      },
      {
        title: 'Phát triển tổng hợp kinh tế biển',
        description: 'Bốn ngành kinh tế biển mũi nhọn của Việt Nam.',
        questions: [
          ["Bốn ngành kinh tế biển mũi nhọn của Việt Nam bao gồm những ngành nào?",["Chỉ có du lịch núi cao","Trồng cà phê, khai thác than đá, chăn nuôi bò sữa, lâm nghiệp","Chỉ có đánh bắt cá ven bờ","Khai thác – nuôi trồng hải sản; Du lịch biển đảo; Khai thác khoáng sản biển; Giao thông vận tải biển"],3,"Phát triển tổng hợp 4 ngành kinh tế biển gắn với bảo vệ môi trường và chủ quyền biển đảo."],
          ["Vì sao cần phát triển kinh tế biển theo hướng tổng hợp thay vì chỉ khai thác một ngành đơn lẻ?",["Vì biển không có tài nguyên sinh vật","Vì chỉ có một tỉnh giáp biển","Để giảm số lượng cảng biển","Vì các ngành biển có mối liên hệ chặt chẽ, hỗ trợ nhau và cần cân bằng để tránh hủy hoại tài nguyên chung"],3,"Khai thác tổng hợp giúp tối ưu giá trị kinh tế đồng thời hạn chế xung đột môi trường giữa các ngành."]
        ]
      }
    ]
  }
}

const built = buildSubjectBank('dia_li', diaLiData)

export const diaLiLessons = built.lessons
export const diaLiQuestions = built.questions
