import { buildSubjectBank, type SubjectCurriculumData } from '../types'

const khoaHocVatLiData: SubjectCurriculumData = {
  1: {
    easy: [
      {
        title: 'Năm giác quan của cơ thể',
        description: 'Nhận biết vai trò của mắt, tai, mũi, lưỡi và da.',
        questions: [
          ['Bộ phận nào trên cơ thể giúp em nghe được tiếng chim hót?', ['Mắt', 'Tai', 'Mũi', 'Lưỡi'], 1, 'Tai là cơ quan thính giác giúp ta nghe âm thanh.'],
          ["Bộ phận nào giúp em ngửi thấy mùi thơm của bông hoa?",["Tai","Mũi","Da","Mắt"],1,"Mũi là cơ quan khứu giác giúp nhận biết mùi hương."]
        ]
      },
      {
        title: 'Cây xanh và con vật quanh em',
        description: 'Nhận biết các bộ phận cơ bản của cây và vật nuôi.',
        questions: [
          ["Bộ phận nào của cây thường nằm dưới đất để hút nước?",["Lá","Rễ","Hoa","Quả"],1,"Rễ cây bám vào đất và hút nước, chất dinh dưỡng nuôi cây."],
          ["Con vật nào sau đây sống dưới nước và thở bằng mang?",["Con gà","Con mèo","Con cá","Con thỏ"],2,"Cá sống dưới nước và có mang để lấy khí ô-xi trong nước."]
        ]
      }
    ],
    medium: [
      {
        title: 'Thời tiết: nắng, mưa, gió',
        description: 'Nhận diện các hiện tượng thời tiết và cách bảo vệ sức khỏe.',
        questions: [
          ["Khi trời có nhiều mây đen dày đặc và gió thổi mạnh, điều gì sắp xảy ra?",["Đêm trăng tròn","Trời sắp nắng gắt","Trời sắp mưa","Không có gió"],2,"Mây đen dày và gió mạnh là dấu hiệu thường thấy trước cơn mưa."],
          ["Vào ngày trời lạnh, em nên mặc trang phục như thế nào?",["Áo ấm, khăn quàng và mũ len","Áo cộc tay mỏng","Chỉ đi dép lê","Không cần mặc áo khoác"],0,"Mặc đủ ấm giúp giữ nhiệt cho cơ thể và phòng tránh cảm lạnh."]
        ]
      },
      {
        title: 'An toàn với đồ điện trong nhà',
        description: 'Phòng tránh tai nạn điện cơ bản cho học sinh lớp 1.',
        questions: [
          ["Khi tay đang ướt, em có nên chạm vào ổ cắm điện không?",["Có, không sao cả","Chỉ chạm một ngón tay","Tuyệt đối không, rất nguy hiểm vì dễ bị điện giật","Chạm thật nhanh rồi rút ra"],2,"Nước dẫn điện nên tay ướt chạm vào ổ điện rất nguy hiểm."],
          ["Vật nào sau đây tự phát sáng vào ban ngày trên bầu trời?",["Đám mây","Cái bàn","Hòn đá","Mặt Trời"],3,"Mặt Trời là nguồn sáng tự nhiên lớn nhất chiếu sáng Trái Đất."]
        ]
      }
    ],
    hard: [
      {
        title: 'Vật chìm và vật nổi',
        description: 'Quan sát thí nghiệm đơn giản với nước.',
        questions: [
          ["Thả một hòn sỏi nhỏ và một miếng xốp nhẹ vào chậu nước, hiện tượng nào xảy ra?",["Cả hai cùng nổi","Hòn sỏi nổi, miếng xốp chìm","Hòn sỏi chìm, miếng xốp nổi","Cả hai cùng chìm"],2,"Sỏi đặc và nặng hơn nước nên chìm; xốp nhẹ và chứa nhiều khí nên nổi."],
          ["Vì sao em cần tưới nước và đặt chậu cây ở nơi có ánh sáng?",["Để lá cây chuyển sang màu đen","Để cây quang hợp, hút nước và lớn lên khỏe mạnh","Vì cây không cần nước","Để chậu cây nặng hơn"],1,"Cây xanh cần ánh sáng mặt trời và nước để sống và phát triển."]
        ]
      },
      {
        title: 'Vật sống và vật không sống',
        description: 'Phân biệt sinh vật và đồ vật xung quanh.',
        questions: [
          ["Vật nào dưới đây là vật sống?",["Chiếc xe đạp","Cây phượng trên sân trường","Cây bút chì","Hòn gạch"],1,"Cây phượng có khả năng lớn lên, trao đổi chất và sinh sản nên là vật sống."],
          ["Nếu dây điện nối với bóng đèn pin bị đứt rời, bóng đèn sẽ thế nào?",["Tắt không sáng","Sáng rực hơn","Đổi sang màu xanh","Phát ra tiếng nhạc"],0,"Dòng điện cần mạch kín; dây đứt khiến mạch hở nên đèn tắt."]
        ]
      }
    ]
  },
  2: {
    easy: [
      {
        title: 'Môi trường sống của thực vật & động vật',
        description: 'Phân loại sinh vật sống trên cạn và dưới nước.',
        questions: [
          ["Loài cây nào sau đây thường sống ở môi trường nước?",["Cây thông","Cây xương rồng","Cây sen, cây súng","Cây phượng"],2,"Sen và súng mọc trong ao hồ, thân rễ bám bùn dưới nước."],
          ['Con vật nào vừa sống được trên cạn vừa sống được dưới nước?', ['Con ếch', 'Con cá voi', 'Con chim sẻ', 'Con ngựa'], 0, 'Ếch thuộc lớp lưỡng cư, sống được cả trên cạn và dưới nước.']
        ]
      },
      {
        title: 'Các mùa trong năm',
        description: 'Nhận biết đặc điểm 4 mùa Xuân, Hạ, Thu, Đông.',
        questions: [
          ["Mùa nào trong năm thường có thời tiết nóng nhất và nhiều ánh nắng?",["Mùa xuân","Mùa đông","Mùa thu","Mùa hạ (mùa hè)"],3,"Mùa hạ có nhiệt độ cao nhất trong năm."],
          ["Cơ quan nào trong cơ thể giúp vận chuyển máu đi nuôi khắp các bộ phận?",["Cơ quan hô hấp","Cơ quan tiêu hóa","Cơ quan tuần hoàn (tim và mạch máu)","Cơ quan bài tiết"],2,"Tim bơm máu theo hệ mạch đi nuôi toàn bộ cơ thể."]
        ]
      }
    ],
    medium: [
      {
        title: 'Hệ cơ xương và cơ quan hô hấp',
        description: 'Bảo vệ xương khớp và đường thở.',
        questions: [
          ["Cơ quan nào giúp cơ thể lấy khí ô-xi từ không khí và thải khí các-bô-níc?",["Da","Dạ dày","Xương sườn","Phổi (cơ quan hô hấp)"],3,"Phổi là cơ quan chính thực hiện trao đổi khí khi ta hít thở."],
          ["Ngồi học đúng tư thế (lưng thẳng, không cúi sát vở) giúp phòng tránh bệnh gì?",["Sốt xuất huyết","Đau răng","Cảm cúm","Cong vẹo cột sống và cận thị"],3,"Tư thế ngồi chuẩn bảo vệ cột sống và giữ khoảng cách an toàn cho mắt."]
        ]
      },
      {
        title: 'Lực đẩy và lực kéo',
        description: 'Nhận biết tác dụng của lực trong đời sống.',
        questions: [
          ["Khi em mở ngăn kéo bàn về phía mình, em đang tác dụng lực gì?",["Không dùng lực","Lực đẩy","Lực nén","Lực kéo"],3,"Làm vật di chuyển lại gần mình là tác dụng lực kéo."],
          ["Khi em đá quả bóng đang đứng yên trên sân cỏ, quả bóng sẽ thế nào?",["Biến mất","Đứng yên mãi","Bắt đầu chuyển động theo hướng đá","Nặng gấp đôi"],2,"Lực tác dụng có thể làm vật đang đứng yên bắt đầu chuyển động."]
        ]
      }
    ],
    hard: [
      {
        title: 'Thí nghiệm cân bằng đơn giản',
        description: 'Hiểu nguyên lí thăng bằng của bập bênh.',
        questions: [
          ["Trên chiếc cầu bập bênh cân đối, một bạn nặng hơn ngồi một bên. Để cầu thăng bằng, bạn nhẹ hơn nên ngồi thế nào?",["Ngồi cùng một bên","Ngồi sát tâm trục hơn","Đứng dậy rời khỏi cầu","Ngồi xa tâm trục hơn bạn nặng"],3,"Vật nhẹ hơn đặt xa điểm tựa hơn sẽ tạo lực quay cân bằng với vật nặng ở gần trục."],
          ['Điều gì xảy ra nếu chặt phá hết rừng cây trên đồi dốc?', ['Đất dễ bị xói mòn, sạt lở và lũ quét khi mưa lớn', 'Không khí trong lành hơn', 'Nước suối luôn cạn sạch', 'Đất trở nên màu mỡ hơn'], 0, 'Rễ cây rừng giúp giữ đất và cản dòng chảy, hạn chế lũ lụt, sạt lở.']
        ]
      },
      {
        title: 'Phòng tránh thiên tai cơ bản',
        description: 'Kĩ năng ứng phó an toàn khi có bão lũ.',
        questions: [
          ['Khi nghe tin bão sắp đổ bộ, việc nào nên làm để giữ an toàn?', ['Chằng chống nhà cửa, ở trong nhà kiên cố, tránh ra ngoài', 'Ra ngoài bờ biển ngắm sóng', 'Trú dưới gốc cây cổ thụ to ngoài đường', 'Tắm mưa ngoài sân'], 0, 'Ở nơi kiên cố và tránh xa cây lớn, đường dây điện giúp bảo vệ tính mạng khi có bão.'],
          ["Đồ vật nào sau đây dẫn điện tốt (không được dùng chạm vào dây điện hở)?",["Thanh gỗ khô","Thước nhựa khô","Găng tay cao su khô","Chiếc thìa inox bằng kim loại"],3,"Kim loại dẫn điện rất tốt, còn nhựa, cao su và gỗ khô là vật cách điện."]
        ]
      }
    ]
  },
  3: {
    easy: [
      {
        title: 'Các bộ phận và chức năng của thực vật',
        description: 'Hiểu chức năng rễ, thân, lá, hoa, quả.',
        questions: [
          ['Bộ phận nào của cây thực hiện quá trình quang hợp tạo chất dinh dưỡng nhờ ánh sáng mặt trời?', ['Rễ cây', 'Lá cây', 'Vỏ thân', 'Hạt'], 1, 'Lá cây chứa chất diệp lục hấp thụ ánh sáng để quang hợp.'],
          ["Thân cây có vai trò chính là gì?",["Hút khí ni-tơ","Chỉ để trang trí","Nâng đỡ tán lá và vận chuyển nước, chất dinh dưỡng giữa rễ và lá","Tạo ra gió"],2,"Thân có các mạch dẫn nước từ rễ lên lá và đưa chất hữu cơ đi nuôi cây."]
        ]
      },
      {
        title: 'Trái Đất trong Hệ Mặt Trời',
        description: 'Nhận biết Trái Đất, Mặt Trăng và Mặt Trời.',
        questions: [
          ["Trái Đất chuyển động quanh thiên thể nào?",["Mặt Trời","Mặt Trăng","Sao Hỏa","Sao Kim"],0,"Trái Đất là một hành tinh quay quanh Mặt Trời."],
          ["Mặt Trăng là gì của Trái Đất?",["Một ngôi sao tự phát sáng","Một hành tinh lớn hơn Mặt Trời","Một đám mây lớn","Vệ tinh tự nhiên quay quanh Trái Đất"],3,"Mặt Trăng là vệ tinh tự nhiên duy nhất của Trái Đất và phản chiếu ánh sáng Mặt Trời."]
        ]
      }
    ],
    medium: [
      {
        title: 'Nhiệt độ và nhiệt kế',
        description: 'Đo nhiệt độ cơ thể và môi trường.',
        questions: [
          ["Nhiệt độ cơ thể bình thường của người khỏe mạnh khoảng bao nhiêu độ C?",["25°C","45°C","37°C","100°C"],2,"Thân nhiệt bình thường của người dao động quanh 36,5°C – 37°C."],
          ["Nước tinh khiết sôi ở nhiệt độ bao nhiêu (ở áp suất khí quyển chuẩn)?",["0°C","100°C","50°C","120°C"],1,"Nước đóng băng ở 0°C và sôi ở 100°C."]
        ]
      },
      {
        title: 'Hệ tiêu hóa và tuần hoàn',
        description: 'Chăm sóc sức khỏe cơ thể lớp 3.',
        questions: [
          ["Vì sao ta nên nhai kĩ thức ăn trước khi nuốt?",["Để răng đổi màu","Để ăn chậm cho hết giờ","Giúp nghiền nhỏ thức ăn, trộn đều nước bọt để dạ dày tiêu hóa dễ dàng hơn","Không có tác dụng gì"],2,"Nhai kĩ giảm gánh nặng cho dạ dày và giúp hấp thu dinh dưỡng tốt hơn."],
          ["Mạch điện gồm 1 pin, 1 bóng đèn và 2 công tắc mắc nối tiếp. Đèn chỉ sáng khi nào?",["Cả hai công tắc cùng mở","Chỉ cần một công tắc đóng","Cả hai công tắc cùng đóng","Tháo pin ra"],2,"Trong mạch nối tiếp, chỉ cần một chỗ hở là dòng điện bị ngắt, nên cả hai công tắc phải cùng đóng."]
        ]
      }
    ],
    hard: [
      {
        title: 'Ngày và đêm trên Trái Đất',
        description: 'Giải thích nguyên nhân sinh ra ngày và đêm.',
        questions: [
          ["Nguyên nhân chính gây ra hiện tượng ngày và đêm luân phiên trên Trái Đất là gì?",["Do Mặt Trăng đứng yên","Do Mặt Trời tắt đi vào ban đêm","Do mây che kín Mặt Trời","Do Trái Đất tự quay quanh trục của nó"],3,"Trái Đất hình cầu tự quay quanh trục nên mỗi phần bề mặt lần lượt hướng về và khuất khỏi Mặt Trời."],
          ["Thời gian Trái Đất tự quay hết một vòng quanh trục của mình là bao lâu?",["12 giờ","30 ngày","24 giờ (1 ngày đêm)","365 ngày"],2,"Một vòng tự quay của Trái Đất mất khoảng 24 giờ, tạo nên 1 ngày đêm."]
        ]
      },
      {
        title: 'Sự nở vì nhiệt & nước đóng băng',
        description: 'Hiện tượng vật lí quen thuộc quanh em.',
        questions: [
          ["Khi đun nước sôi, em thấy làn khói trắng bay lên từ vòi ấm. Hiện tượng nước chuyển từ thể lỏng sang thể khí gọi là gì?",["Sự nóng chảy","Sự đông đặc","Sự bay hơi","Sự tan rã"],2,"Nước lỏng chuyển thành hơi nước gọi là sự bay hơi (và gặp lạnh ngưng tụ thành hạt sương nhỏ)."],
          ["Khi đặt một quả bóng bàn bị móp nhẹ vào nước nóng, bóng phồng tròn trở lại vì sao?",["Không khí bên trong biến mất","Nước chảy vào trong bóng","Vỏ bóng tự dày lên","Không khí bên trong bóng nóng lên và nở ra đẩy vỏ bóng phồng lên"],3,"Chất khí nở ra mạnh khi gặp nhiệt độ cao."]
        ]
      }
    ]
  },
  4: {
    easy: [
      {
        title: 'Tính chất của nước và không khí',
        description: 'Nhận biết 3 thể của nước và thành phần không khí.',
        questions: [
          ["Nước có thể tồn tại ở những thể nào?",["Chỉ có thể lỏng","Thể khí và thể bột","Chỉ thể lỏng và thể rắn","Thể rắn, thể lỏng và thể khí"],3,"Nước tồn tại ở 3 thể: rắn (nước đá), lỏng (nước uống) và khí (hơi nước)."],
          ['Khí nào trong không khí duy trì sự cháy và sự hô hấp của sinh vật?', ['Khí ô-xi (O₂)', 'Khí các-bô-níc (CO₂)', 'Hơi nước', 'Khí hi-đrô'], 0, 'Khí ô-xi chiếm khoảng 21% không khí và cần thiết cho hô hấp và sự cháy.']
        ]
      },
      {
        title: 'Ánh sáng và bóng tối',
        description: 'Tính chất truyền thẳng của ánh sáng.',
        questions: [
          ['Ánh sáng truyền đi trong không khí trong suốt theo đường nào?', ['Đường cong', 'Đường thẳng', 'Đường xoắn ốc', 'Đường gấp khúc'], 1, 'Trong môi trường trong suốt và đồng tính, ánh sáng truyền theo đường thẳng.'],
          ["Bóng tối xuất hiện ở phía sau vật cản sáng vì sao?",["Không khí biến thành màu tối","Vật cản sáng tự phát ra màu đen","Ánh sáng không thể truyền xuyên qua vật cản sáng","Ánh sáng bị hút hết"],2,"Ánh sáng truyền thẳng bị vật đục chắn lại tạo vùng tối phía sau vật."]
        ]
      }
    ],
    medium: [
      {
        title: 'Âm thanh và sự truyền âm',
        description: 'Hiểu nguồn phát âm và môi trường truyền âm.',
        questions: [
          ["Mọi vật phát ra âm thanh đều có chung đặc điểm nào?",["Đều nóng lên","Đều chuyển sang màu đỏ","Đều phát sáng","Đều rung động"],3,"Âm thanh được tạo ra khi vật rung động (như dây đàn, mặt trống, dây thanh quản)."],
          ["Âm thanh KHÔNG thể truyền qua môi trường nào sau đây?",["Chân không (không có không khí)","Chất lỏng","Chất khí","Chất rắn"],0,"Âm thanh cần môi trường vật chất để truyền đi nên không truyền được trong chân không."]
        ]
      },
      {
        title: 'Sự truyền nhiệt và vật dẫn nhiệt',
        description: 'Phân biệt vật dẫn nhiệt tốt và vật cách nhiệt.',
        questions: [
          ["Tại sao quai xoong, nồi kim loại thường được bọc thêm nhựa hoặc gỗ?",["Để nồi nặng hơn","Vì nhựa và gỗ dẫn nhiệt kém (cách nhiệt), giúp cầm không bị bỏng tay","Vì nhựa dẫn nhiệt tốt hơn kim loại","Để nấu nhanh sôi hơn"],1,"Nhựa và gỗ dẫn nhiệt kém nên ngăn nhiệt từ thân nồi truyền vào tay."],
          ["Khi đặt một cốc nước đá ra bàn, sau một lát bên ngoài thành cốc có các giọt nước nhỏ đọng lại. Các giọt nước đó từ đâu ra?",["Nước thấm xuyên qua thành thủy tinh","Do bàn tiết ra","Nước đá bay qua miệng cốc","Hơi nước trong không khí gặp thành cốc lạnh ngưng tụ lại"],3,"Hơi nước trong không khí gặp bề mặt lạnh sẽ ngưng tụ thành nước lỏng."]
        ]
      }
    ],
    hard: [
      {
        title: 'Chuỗi thức ăn trong tự nhiên',
        description: 'Hiểu mối quan hệ dinh dưỡng giữa các sinh vật.',
        questions: [
          ['Mắt xích đầu tiên của hầu hết các chuỗi thức ăn trên cạn là nhóm sinh vật nào?', ['Thực vật (sinh vật sản xuất)', 'Động vật ăn thịt', 'Động vật ăn cỏ', 'Chim săn mồi'], 0, 'Thực vật tự tổng hợp chất hữu cơ nhờ ánh sáng mặt trời, mở đầu chuỗi thức ăn.'],
          ["Trong chuỗi thức ăn: Lúa → Chuột → Rắn → Đại bàng. Nếu số lượng rắn giảm mạnh đột ngột, loài nào có nguy cơ tăng nhanh?",["Cả lúa và đại bàng","Lúa","Đại bàng","Chuột"],3,"Ít rắn săn bắt sẽ khiến số lượng chuột tăng lên nhanh chóng, gây hại cho lúa."]
        ]
      },
      {
        title: 'Vòng tuần hoàn nước & gió',
        description: 'Giải thích hiện tượng tự nhiên bằng kiến thức khoa học.',
        questions: [
          ["Nguyên nhân chính sinh ra gió trong tự nhiên là gì?",["Do chim bay trên trời","Do cây cối đung đưa tạo ra gió","Do xe cộ chạy trên đường","Sự chênh lệch nhiệt độ làm không khí chuyển động từ nơi lạnh (áp suất cao) đến nơi nóng (áp suất thấp)"],3,"Không khí nóng bốc lên cao, không khí lạnh tràn tới thay thế tạo thành luồng gió."],
          ["Thứ tự đúng của vòng tuần hoàn nước trong tự nhiên là?",["Đông đặc → Nóng chảy → Mưa","Mưa rơi → Đóng băng → Bay hơi → Không có mây","Ngưng tụ → Bay hơi → Chảy về sông","Bay hơi → Ngưng tụ tạo mây → Mưa rơi → Chảy về sông biển"],3,"Nước bay hơi lên cao gặp lạnh ngưng tụ thành mây, hạt nước nặng rơi xuống thành mưa rồi đổ về sông biển."]
        ]
      }
    ]
  },
  5: {
    easy: [
      {
        title: 'Năng lượng và các nguồn năng lượng',
        description: 'Nhận biết năng lượng mặt trời, gió, nước chảy, điện.',
        questions: [
          ["Nhà máy thủy điện sử dụng nguồn năng lượng nào để quay tua-bin phát điện?",["Năng lượng than đá","Năng lượng nước chảy","Năng lượng dầu mỏ","Năng lượng pin"],1,"Thủy điện tận dụng thế năng và động năng của dòng nước chảy từ trên cao xuống."],
          ["Nguồn năng lượng nào sau đây là năng lượng tái tạo (sạch)?",["Dầu mỏ","Than đá","Năng lượng gió và năng lượng mặt trời","Khí đốt tự nhiên"],2,"Gió và ánh sáng mặt trời là nguồn năng lượng tái tạo, ít gây ô nhiễm môi trường."]
        ]
      },
      {
        title: 'Hỗn hợp và dung dịch',
        description: 'Phân biệt chất tan và hỗn hợp đơn giản.',
        questions: [
          ["Khuấy đều muối ăn vào cốc nước sạch đến khi muối tan hoàn toàn, ta thu được gì?",["Một chất rắn mới","Một dung dịch nước muối","Hỗn hợp dầu và nước","Chất khí"],1,"Dung dịch là hỗn hợp đồng nhất của chất lỏng và chất rắn/lỏng/khí hòa tan đều vào nhau."],
          ["Phương pháp nào đơn giản nhất để tách cát ra khỏi nước?",["Khuấy mạnh hơn","Lọc qua giấy lọc hoặc vải mịn","Cho thêm đường","Đậy nắp cốc"],1,"Cát không tan trong nước nên dùng phương pháp lọc sẽ giữ lại cát trên màng lọc."]
        ]
      }
    ],
    medium: [
      {
        title: 'Biến đổi vật lí và biến đổi hóa học',
        description: 'Phân biệt biến đổi trạng thái và biến đổi tạo chất mới.',
        questions: [
          ["Hiện tượng nào sau đây là sự biến đổi hóa học (tạo ra chất mới)?",["Xé tờ giấy thành mảnh nhỏ","Đun nước đá tan thành nước lỏng","Đốt cháy tờ giấy thành tro và khói","Uốn cong sợi dây đồng"],2,"Đốt giấy tạo thành tro và khí mới (biến đổi hóa học), còn lại chỉ đổi hình dạng/trạng thái."],
          ["Đinh sắt để lâu ngoài trời ẩm bị gỉ nâu là hiện tượng gì?",["Biến đổi hình dạng","Biến đổi hóa học","Sự bay hơi","Sự đông đặc"],1,"Sắt tác dụng với ô-xi và hơi nước tạo thành gỉ sắt là chất mới."]
        ]
      },
      {
        title: 'Mạch điện thắp sáng đơn giản',
        description: 'Vật dẫn điện, vật cách điện và sử dụng điện an toàn.',
        questions: [
          ["Nhóm vật liệu nào sau đây đều là vật cách điện?",["Đồng, nhôm, sắt, bạc","Nhựa, cao su, thủy tinh, gỗ khô","Nước muối, đồng, sắt","Vàng, bạc, nhôm, nhựa"],1,"Nhựa, cao su, thủy tinh và gỗ khô không cho dòng điện chạy qua."],
          ["Công tắc trong mạch điện gia đình có tác dụng gì?",["Tăng nhiệt độ bóng đèn","Tạo ra điện năng","Làm dây điện dài hơn","Đóng hoặc ngắt dòng điện trong mạch"],3,"Công tắc giúp chủ động bật (đóng mạch) hoặc tắt (ngắt mạch) thiết bị điện."]
        ]
      }
    ],
    hard: [
      {
        title: 'Sự sinh sản của thực vật có hoa',
        description: 'Thụ phấn, thụ tinh và hình thành hạt, quả.',
        questions: [
          ["Cơ quan sinh sản của thực vật có hoa là bộ phận nào?",["Rễ","Hoa","Thân","Lá"],1,"Hoa chứa nhị (đực) và nhụy (cái) thực hiện chức năng sinh sản."],
          ["Hiện tượng hạt phấn từ nhị rơi vào đầu nhụy gọi là gì?",["Sự quang hợp","Sự nảy mầm","Sự thụ phấn","Sự thoát hơi nước"],2,"Nhờ gió hoặc côn trùng, hạt phấn chuyển tới đầu nhụy gọi là sự thụ phấn."]
        ]
      },
      {
        title: 'Vi khuẩn và vai trò trong đời sống',
        description: 'Nhận biết vi khuẩn có ích và cách phòng bệnh.',
        questions: [
          ["Vi khuẩn có ích được con người ứng dụng trong quá trình chế biến thực phẩm nào?",["Làm tan nước đá","Làm sữa chua, muối dưa cải","Nấu sôi nước lọc","Đúc tượng đồng"],1,"Vi khuẩn lactic lên men sữa thành sữa chua và lên men rau cải thành dưa chua."],
          ["Biện pháp nào hiệu quả nhất để bảo quản thực phẩm tránh bị vi khuẩn làm ôi thiu?",["Để lẫn đồ sống và đồ chín","Để ngoài trời nắng","Rửa bằng nước bẩn","Bảo quản lạnh đúng nhiệt độ, nấu chín kĩ và đậy kín"],3,"Nhiệt độ thấp làm chậm sự sinh sôi của vi khuẩn, còn nấu chín giúp tiêu diệt vi khuẩn gây hại."]
        ]
      }
    ]
  },
  6: {
    easy: [
      {
        title: 'Đo chiều dài, khối lượng và thời gian',
        description: 'Đơn vị đo chuẩn SI trong Khoa học tự nhiên lớp 6.',
        questions: [
          ['Đơn vị đo chiều dài hợp pháp trong hệ đo lường quốc tế (SI) là gì?', ['Mét (m)', 'Ki-lô-gam (kg)', 'Giây (s)', 'Lít (l)'], 0, 'Đơn vị cơ bản đo chiều dài trong hệ SI là mét (m).'],
          ["Dụng cụ nào dùng để đo khối lượng của một vật?",["Thước thẳng","Đồng hồ bấm giây","Cân","Nhiệt kế"],2,"Cân dùng để đo khối lượng (đơn vị chuẩn là kg)."]
        ]
      },
      {
        title: 'Lực và trọng lượng',
        description: 'Phân biệt khối lượng và trọng lượng của vật.',
        questions: [
          ['Đơn vị đo lực là gì?', ['Niutơn (N)', 'Ki-lô-gam (kg)', 'Mét (m)', 'Độ C (°C)'], 0, 'Lực được đo bằng lực kế, đơn vị là Niutơn (kí hiệu N).'],
          ["Một vật có khối lượng 2 kg thì trọng lượng gần đúng của nó trên Trái Đất là bao nhiêu?",["20 N","2 N","200 N","0,2 N"],0,"Áp dụng công thức P = 10 × m = 10 × 2 = 20 N."]
        ]
      }
    ],
    medium: [
      {
        title: 'Lực ma sát trong đời sống',
        description: 'Phân biệt ma sát trượt, ma sát lăn và ma sát nghỉ.',
        questions: [
          ["Vì sao trên bề mặt lốp xe đạp, ô tô người ta lại xẻ nhiều rãnh khía sâu?",["Để giảm khối lượng lốp","Để tăng lực ma sát với mặt đường, giúp xe không bị trơn trượt","Để giảm ma sát tối đa","Chỉ để cho đẹp"],1,"Rãnh khía tăng độ bám (ma sát) với mặt đường, đặc biệt khi trời mưa."],
          ["Tra dầu mỡ vào ổ bi trục xe đạp nhằm mục đích gì?",["Tăng lực ma sát","Làm trục nặng hơn","Giảm lực ma sát trượt/lăn giúp xe quay êm và đỡ mòn","Giữ bụi bám chặt"],2,"Dầu mỡ bôi trơn giúp giảm ma sát có hại giữa các chi tiết kim loại."]
        ]
      },
      {
        title: 'Tế bào – đơn vị cơ bản của sự sống',
        description: 'Cấu tạo tế bào thực vật và động vật.',
        questions: [
          ["Thành phần nào có ở tế bào thực vật giúp cây có màu xanh và quang hợp nhưng KHÔNG có ở tế bào động vật?",["Màng tế bào","Lục lạp","Tế bào chất","Nhân tế bào"],1,"Lục lạp chứa sắc tố diệp lục chỉ có ở tế bào thực vật."],
          ['Năng lượng mà một vật có được do đang chuyển động gọi là gì?', ['Động năng', 'Quang năng', 'Hóa năng', 'Nhiệt năng'], 0, 'Vật có khối lượng và đang chuyển động thì có động năng.']
        ]
      }
    ],
    hard: [
      {
        title: 'Định luật bảo toàn năng lượng',
        description: 'Sự chuyển hóa năng lượng giữa các dạng.',
        questions: [
          ["Khi bật quạt điện đang quay, điện năng chủ yếu chuyển hóa thành dạng năng lượng nào có ích?",["Hóa năng","Quang năng","Cơ năng (động năng của cánh quạt)","Năng lượng hạt nhân"],2,"Quạt điện biến đổi điện năng chủ yếu thành cơ năng làm quay cánh quạt (một phần nhỏ hao phí thành nhiệt)."],
          ['Theo định luật bảo toàn năng lượng, năng lượng có tính chất nào?', ['Không tự sinh ra hoặc tự mất đi mà chỉ chuyển từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác', 'Luôn tăng gấp đôi sau mỗi phút', 'Tự biến mất hoàn toàn khi dừng xe', 'Chỉ tồn tại dưới dạng điện'], 0, 'Đây là định luật cơ bản nhất của Vật lí học về năng lượng.']
        ]
      },
      {
        title: 'Lực đàn hồi & lò xo',
        description: 'Mối liên hệ giữa độ giãn lò xo và lực kéo.',
        questions: [
          ["Treo quả nặng 1 N vào lò xo thì lò xo giãn thêm 2 cm. Nếu treo quả nặng 3 N (trong giới hạn đàn hồi), lò xo giãn thêm bao nhiêu?",["4 cm","8 cm","6 cm","5 cm"],2,"Độ giãn tỉ lệ thuận với lực kéo: 3 × 2 = 6 cm."],
          ["Một lò xo dài tự nhiên 10 cm. Treo vật 200 g thì dài 12 cm. Treo vật 500 g thì tổng chiều dài lò xo là?",["14 cm","17 cm","16 cm","15 cm"],3,"Mỗi 100 g làm giãn 1 cm. 500 g làm giãn 5 cm => chiều dài tổng = 10 + 5 = 15 cm."]
        ]
      }
    ]
  },
  7: {
    easy: [
      {
        title: 'Tốc độ chuyển động',
        description: 'Công thức tính tốc độ v = s / t và đổi đơn vị.',
        questions: [
          ['Công thức tính tốc độ chuyển động là gì?', ['v = s × t', 'v = s / t', 'v = t / s', 'v = s + t'], 1, 'Tốc độ bằng quãng đường đi được chia cho thời gian đi hết quãng đường đó.'],
          ['Một vận động viên chạy 100 m hết 10 giây. Tốc độ chạy của vận động viên là?', ['10 m/s', '100 m/s', '1 m/s', '1 000 m/s'], 0, 'v = 100 : 10 = 10 m/s.']
        ]
      },
      {
        title: 'Sóng âm & độ cao, độ to',
        description: 'Liên hệ giữa tần số với độ cao và biên độ với độ to.',
        questions: [
          ["Độ cao (trầm hay bổng) của âm thanh phụ thuộc vào đại lượng nào?",["Nhiệt độ phòng","Màu sắc của vật","Khối lượng không khí","Tần số dao động (Hz)"],3,"Tần số càng lớn thì âm phát ra càng cao (bổng), tần số càng nhỏ âm càng trầm."],
          ["Độ to của âm thanh phụ thuộc vào yếu tố nào?",["Áp suất khí quyển","Tốc độ ánh sáng","Khối lượng riêng","Biên độ dao động"],3,"Biên độ dao động càng lớn thì âm nghe được càng to."]
        ]
      }
    ],
    medium: [
      {
        title: 'Phản xạ ánh sáng & gương phẳng',
        description: 'Định luật phản xạ ánh sáng và tính chất ảnh qua gương phẳng.',
        questions: [
          ["Theo định luật phản xạ ánh sáng, góc phản xạ bằng góc nào?",["Hai lần góc tới","90° trừ góc tới","Góc tới","Luôn bằng 45°"],2,"Tia phản xạ nằm trong mặt phẳng tới và góc phản xạ luôn bằng góc tới (i' = i)."],
          ['Ảnh của một vật tạo bởi gương phẳng có đặc điểm nào?', ['Ảnh ảo, cùng chiều và có kích thước bằng vật', 'Ảnh thật, ngược chiều với vật', 'Ảnh ảo, nhỏ hơn vật', 'Ảnh thật, lớn hơn vật'], 0, 'Gương phẳng luôn cho ảnh ảo đối xứng với vật qua mặt gương.']
        ]
      },
      {
        title: 'Nam châm và từ trường',
        description: 'Tương tác giữa hai cực từ và la bàn.',
        questions: [
          ['Khi đưa hai cực Bắc (N) của hai thanh nam châm lại gần nhau, chúng sẽ thế nào?', ['Hút nhau', 'Đẩy nhau', 'Không tương tác', 'Dính chặt vào nhau'], 1, 'Các cực cùng tên (N–N hoặc S–S) đẩy nhau; các cực khác tên (N–S) hút nhau.'],
          ['Kim nam châm của la bàn khi để tự do luôn định hướng theo phương nào?', ['Đông – Tây', 'Bắc – Nam', 'Đông Bắc – Tây Nam', 'Thẳng đứng'], 1, 'Do từ trường Trái Đất, kim la bàn luôn chỉ hướng Bắc – Nam địa lí.']
        ]
      }
    ],
    hard: [
      {
        title: 'Đổi đơn vị tốc độ & đồ thị quãng đường – thời gian',
        description: 'Vận dụng đổi m/s ↔ km/h và đọc đồ thị.',
        questions: [
          ["Tốc độ 36 km/h bằng bao nhiêu m/s?",["3,6 m/s","12 m/s","15 m/s","10 m/s"],3,"Chia cho 3,6: 36 : 3,6 = 10 m/s."],
          ["Một tia sáng chiếu tới gương phẳng hợp với mặt gương một góc 30°. Góc phản xạ bằng bao nhiêu?",["30°","90°","45°","60°"],3,"Góc tới là góc hợp với pháp tuyến: i = 90° - 30° = 60°, nên góc phản xạ i' = 60°."]
        ]
      },
      {
        title: 'Phản xạ âm & ứng dụng sóng siêu âm',
        description: 'Tính khoảng cách dựa vào tiếng vang.',
        questions: [
          ['Để nghe được tiếng vang rõ rệt, âm phản xạ phải đến tai chậm hơn âm trực tiếp ít nhất bao lâu?', ['1/15 giây', '10 giây', '1 phút', '1/1000 giây'], 0, 'Tai người phân biệt được tiếng vang khi âm phản xạ đến chậm hơn ít nhất 1/15 giây.'],
          ["Loài động vật nào dùng sóng siêu âm phản xạ để định vị con mồi trong đêm tối?",["Con kiến","Con bướm","Con rùa","Con dơi và cá heo"],3,"Dơi và cá heo phát ra siêu âm rồi nghe sóng phản xạ để xác định vị trí vật cản và con mồi."]
        ]
      }
    ]
  },
  8: {
    easy: [
      {
        title: 'Khối lượng riêng và áp suất',
        description: 'Công thức khối lượng riêng và áp suất chất rắn.',
        questions: [
          ["Công thức tính khối lượng riêng D của một chất là gì?",["D = V / m","D = m × V","D = m / V","D = P × V"],2,"Khối lượng riêng bằng khối lượng chia cho thể tích: D = m / V (đơn vị kg/m³)."],
          ["Áp suất tác dụng lên một bề mặt được tính bằng công thức nào?",["p = F × S","p = F / S","p = S / F","p = F + S"],1,"Áp suất bằng độ lớn áp lực chia cho diện tích bị ép: p = F / S (đơn vị Pa)."]
        ]
      },
      {
        title: 'Lực đẩy Archimedes',
        description: 'Hiện tượng vật nổi, chìm trong chất lỏng.',
        questions: [
          ["Độ lớn lực đẩy Archimedes tác dụng lên vật nhúng trong chất lỏng bằng gì?",["Khối lượng của vật","Trọng lượng phần chất lỏng bị vật chiếm chỗ (F_A = d × V)","Diện tích mặt đáy bể","Nhiệt độ của nước"],1,"F_A = d × V, trong đó d là trọng lượng riêng chất lỏng và V là thể tích phần chìm."],
          ['Một vật thả vào chất lỏng sẽ nổi lên mặt thoáng khi nào?', ['Trọng lượng vật nhỏ hơn lực đẩy Archimedes (P < F_A)', 'P > F_A', 'P = 2 × F_A', 'Vật có màu sáng'], 0, 'Khi F_A > P, hợp lực hướng lên trên đẩy vật nổi lên mặt thoáng.']
        ]
      }
    ],
    medium: [
      {
        title: 'Moment lực & đòn bẩy',
        description: 'Tác dụng làm quay của lực và ứng dụng đòn bẩy.',
        questions: [
          ["Tác dụng làm quay của một lực quanh trục quay (moment lực) phụ thuộc vào những yếu tố nào?",["Chỉ phụ thuộc màu sắc thanh đòn","Độ lớn của lực và khoảng cách từ trục quay đến giá của lực (cánh tay đòn)","Chỉ phụ thuộc khối lượng trục","Nhiệt độ môi trường"],1,"Moment lực M = F × d; lực càng lớn và cánh tay đòn càng dài thì tác dụng làm quay càng mạnh."],
          ["Để mở một chiếc đai ốc bị chặt dễ dàng hơn, người thợ nên làm gì?",["Tác dụng lực song song với tay cầm","Dùng cờ-lê thật ngắn","Bôi cát vào đai ốc","Dùng cờ-lê có tay cầm dài hơn để tăng cánh tay đòn"],3,"Tăng cánh tay đòn giúp tăng moment lực với cùng một lực tác dụng."]
        ]
      },
      {
        title: 'Mạch điện song song & nối tiếp',
        description: 'Cường độ dòng điện và hiệu điện thế lớp 8.',
        questions: [
          ['Hai bóng đèn A và B mắc song song vào nguồn điện. Nếu tháo bóng đèn A ra thì bóng đèn B sẽ thế nào?', ['Vẫn sáng bình thường', 'Tắt ngay lập tức', 'Cháy hỏng', 'Nhấp nháy rồi tắt'], 0, 'Trong mạch song song, hai nhánh hoạt động độc lập nên tháo A không làm ngắt mạch qua B.'],
          ["Dụng cụ dùng để đo cường độ dòng điện chạy qua mạch là gì?",["Lực kế","Vôn kế","Nhiệt kế","Ampe kế (mắc nối tiếp)"],3,"Ampe kế đo cường độ dòng điện (đơn vị Ampe - A) và luôn mắc nối tiếp với đoạn mạch cần đo."]
        ]
      }
    ],
    hard: [
      {
        title: 'Tính toán áp suất & dòng điện mạch rẽ',
        description: 'Bài tập tính toán vật lí lớp 8.',
        questions: [
          ['Một người nặng 500 N đứng bằng hai chân trên nền đất, tổng diện tích tiếp xúc hai bàn chân là 0,02 m². Áp suất lên mặt đất là?', ['10 000 Pa', '25 000 Pa', '50 000 Pa', '2 500 Pa'], 1, 'p = F / S = 500 / 0,02 = 25 000 Pa.'],
          ["Hai nhánh mắc song song có dòng điện lần lượt là 2 A và 3 A. Cường độ dòng điện ở mạch chính là?",["5 A","2,5 A","1 A","6 A"],0,"Trong mạch song song: I_chính = I₁ + I₂ = 2 + 3 = 5 A."]
        ]
      },
      {
        title: 'Truyền nhiệt: dẫn nhiệt, đối lưu, bức xạ',
        description: 'Phân biệt ba hình thức truyền nhiệt.',
        questions: [
          ["Năng lượng nhiệt từ Mặt Trời truyền qua khoảng chân không vũ trụ tới Trái Đất bằng hình thức nào?",["Đối lưu","Dẫn nhiệt","Bức xạ nhiệt","Ma sát"],2,"Bức xạ nhiệt là truyền nhiệt bằng các tia nhiệt đi thẳng, truyền được cả trong chân không."],
          ['Hình thức truyền nhiệt chủ yếu trong chất lỏng và chất khí là gì?', ['Đối lưu', 'Dẫn nhiệt', 'Cộng hưởng', 'Phản xạ'], 0, 'Các dòng chất lỏng hoặc chất khí nóng nhẹ đi lên, lạnh nặng đi xuống tạo thành đối lưu.']
        ]
      }
    ]
  },
  9: {
    easy: [
      {
        title: 'Định luật Ohm & điện trở',
        description: 'Mối liên hệ giữa I, U và R trong đoạn mạch.',
        questions: [
          ["Hệ thức của định luật Ohm là gì?",["R = I / U","I = U × R","I = U / R","U = I / R"],2,"Cường độ dòng điện tỉ lệ thuận với hiệu điện thế và tỉ lệ nghịch với điện trở: I = U / R."],
          ['Đặt hiệu điện thế U = 12 V vào hai đầu điện trở R = 4 Ω. Cường độ dòng điện qua điện trở là?', ['3 A', '48 A', '8 A', '16 A'], 0, 'I = U / R = 12 / 4 = 3 A.']
        ]
      },
      {
        title: 'Công cơ học và công suất',
        description: 'Tính công A = F × s và công suất P = A / t.',
        questions: [
          ["Đơn vị đo công suất trong hệ SI là gì?",["Niutơn (N)","Jun (J)","Oát (W)","Vôn (V)"],2,"Công suất được đo bằng Oát (1 W = 1 J/s)."],
          ["Kéo một vật bằng lực 50 N theo phương chuyển động đi được quãng đường 4 m. Công thực hiện là?",["200 J","12,5 J","54 J","46 J"],0,"A = F × s = 50 × 4 = 200 J."]
        ]
      }
    ],
    medium: [
      {
        title: 'Điện trở tương đương & công suất điện',
        description: 'Tính R_tđ mạch nối tiếp, song song và công suất P = U × I.',
        questions: [
          ["Hai điện trở R₁ = 6 Ω và R₂ = 6 Ω mắc song song. Điện trở tương đương của đoạn mạch là?",["12 Ω","36 Ω","6 Ω","3 Ω"],3,"1/R_tđ = 1/6 + 1/6 = 2/6 => R_tđ = 3 Ω."],
          ['Một bóng đèn hoạt động ở hiệu điện thế 220 V với dòng điện 0,5 A. Công suất tiêu thụ của đèn là?', ['110 W', '440 W', '220 W', '55 W'], 0, 'P = U × I = 220 × 0,5 = 110 W.']
        ]
      },
      {
        title: 'Khúc xạ ánh sáng & thấu kính',
        description: 'Phân biệt thấu kính hội tụ và thấu kính phân kì.',
        questions: [
          ['Hiện tượng tia sáng truyền từ không khí vào nước bị gãy khúc tại mặt phân cách gọi là gì?', ['Khúc xạ ánh sáng', 'Phản xạ toàn phần', 'Nhiễu xạ', 'Giao thoa'], 0, 'Sự đổi phương của tia sáng khi truyền xiên góc qua hai môi trường trong suốt khác nhau là khúc xạ.'],
          ['Để sửa tật cận thị, người bị cận phải đeo kính là loại thấu kính nào?', ['Thấu kính phân kì', 'Thấu kính hội tụ', 'Gương phẳng', 'Lăng kính'], 0, 'Thấu kính phân kì giúp dời ảnh vật ở xa về đúng điểm cực viễn của mắt cận.']
        ]
      }
    ],
    hard: [
      {
        title: 'Định luật Joule–Lenz & điện năng',
        description: 'Tính nhiệt lượng tỏa ra trên dây dẫn.',
        questions: [
          ['Một bếp điện có điện trở 20 Ω chạy dòng điện 2 A trong 10 giây. Nhiệt lượng tỏa ra trên bếp là?', ['400 J', '800 J', '200 J', '1 600 J'], 1, 'Theo định luật Joule–Lenz: Q = I² × R × t = 2² × 20 × 10 = 800 J.'],
          ["Cơ năng của một vật rơi tự do (bỏ qua sức cản không khí) thay đổi như thế nào?",["Cả hai đều tăng","Cả động năng và thế năng đều giảm","Thế năng giảm, động năng tăng và tổng cơ năng được bảo toàn","Cơ năng giảm về 0"],2,"Khi không có ma sát, thế năng hấp dẫn chuyển hóa hoàn toàn thành động năng, tổng cơ năng không đổi."]
        ]
      },
      {
        title: 'Cảm ứng điện từ & dòng điện xoay chiều',
        description: 'Nguyên lí hoạt động của máy phát điện và máy biến áp.',
        questions: [
          ["Điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín là gì?",["Nam châm đứng yên mãi bên trong cuộn dây","Số đường sức từ xuyên qua tiết diện cuộn dây biến thiên (thay đổi)","Cuộn dây làm bằng nhựa","Đặt cuộn dây xa nam châm"],1,"Dòng điện cảm ứng chỉ sinh ra khi từ thông (số đường sức từ) qua cuộn dây thay đổi."],
          ['Một máy biến áp có cuộn sơ cấp 1 000 vòng, cuộn thứ cấp 200 vòng. Đặt điện áp xoay chiều 220 V vào cuộn sơ cấp thì điện áp ra ở cuộn thứ cấp là?', ['44 V', '1 100 V', '110 V', '22 V'], 0, 'U₁/U₂ = N₁/N₂ => U₂ = 220 × (200 / 1 000) = 44 V.']
        ]
      }
    ]
  }
}

const built = buildSubjectBank('khoa_hoc_vat_li', khoaHocVatLiData)

export const khoaHocVatLiLessons = built.lessons
export const khoaHocVatLiQuestions = built.questions
