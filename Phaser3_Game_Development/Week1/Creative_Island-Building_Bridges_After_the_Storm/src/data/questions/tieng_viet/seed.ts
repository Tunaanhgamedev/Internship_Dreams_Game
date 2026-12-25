import { buildSubjectBank, type SubjectCurriculumData } from '../types'

const tiengVietData: SubjectCurriculumData = {
  1: {
    easy: [
      {
        title: 'Âm vần và dấu thanh',
        description: 'Nhận biết chữ cái, vần và dấu thanh tiếng Việt.',
        questions: [
          ['Tiếng "bông" có âm đầu là âm nào?', ['b', 'ô', 'ng', 'ông'], 0, 'Tiếng "bông" gồm âm đầu "b" và vần "ông".'],
          ['Từ nào dưới đây có dấu hỏi?', ['cá vàng', 'quyển vở', 'bàn học', 'con mèo'], 1, 'Tiếng "quyển" và "vở" đều mang dấu hỏi.']
        ]
      },
      {
        title: 'Từ chỉ sự vật quen thuộc',
        description: 'Nhận diện đúng chính tả các từ gần gũi.',
        questions: [
          ["Từ nào viết đúng chính tả với âm đầu c/k?",["kon cá","con ká","con cá","con qá"],2,"Trước âm \"a\" ta viết chữ \"c\", không viết \"k\"."],
          ["Từ nào viết đúng chính tả khi đứng trước âm \"e\"?",["kái kẹo","cái cẹo","cái qẹo","cái kẹo"],3,"Trước âm \"e, ê, i\" ta viết chữ \"k\": cái kẹo."]
        ]
      }
    ],
    medium: [
      {
        title: 'Chính tả c/k và g/gh',
        description: 'Phân biệt quy tắc chính tả cơ bản lớp 1.',
        questions: [
          ["Điền vào chỗ trống: \"cái ...ế gỗ\".",["gh","g","ng","ngh"],0,"Trước âm \"ê\" ta viết \"gh\": cái ghế gỗ."],
          ['Từ nào viết đúng quy tắc chính tả ng/ngh?', ['con nghé', 'con ngé', 'củ ngệ', 'ngĩ ngợi'], 0, 'Trước "e, ê, i" ta viết "ngh": con nghé (còn củ nghệ, nghĩ ngợi cũng phải viết "ngh").']
        ]
      },
      {
        title: 'Đọc hiểu câu ngắn',
        description: 'Hiểu ý nghĩa và thứ tự sự việc trong câu.',
        questions: [
          ["\"Bé rửa tay rồi mới ăn cơm.\" Việc nào bé làm trước?",["Ăn cơm","Đi ngủ","Rửa tay","Học bài"],2,"Từ \"rồi mới\" cho biết bé rửa tay trước khi ăn cơm."],
          ["\"Mặt trời mọc ở đằng đông, tỏa nắng ấm.\" Câu văn miêu tả buổi nào?",["Buổi sáng","Buổi tối","Buổi đêm","Giữa khuya"],0,"Mặt trời mọc ở đằng đông là dấu hiệu của buổi sáng."]
        ]
      }
    ],
    hard: [
      {
        title: 'Sắp xếp câu đúng nghĩa',
        description: 'Ghép các từ cho sẵn thành câu hoàn chỉnh.',
        questions: [
          ["Sắp xếp các từ: \"đang / ngoài sân / các bạn / nhảy dây\" thành câu đúng:",["Đang nhảy dây ngoài sân các bạn.","Ngoài sân nhảy dây đang các bạn.","Các bạn đang nhảy dây ngoài sân.","Các bạn ngoài sân nhảy dây đang."],2,"Câu chuẩn có chủ ngữ \"Các bạn\" đứng trước vị ngữ \"đang nhảy dây ngoài sân\"."],
          ["Trong câu \"Đàn gà con lon ton chạy theo mẹ\", từ nào chỉ hoạt động?",["đàn gà","mẹ","con","chạy"],3,"\"Chạy\" là từ chỉ hoạt động di chuyển của đàn gà."]
        ]
      },
      {
        title: 'Phân biệt âm đầu tr/ch và s/x',
        description: 'Luyện chính tả phân biệt phụ âm đầu dễ nhầm.',
        questions: [
          ["Chọn từ viết đúng chính tả chỉ loài cây tre:",["bụi chè","bụi che","bụi tre","bụi trè"],2,"Cây tre viết bằng âm đầu \"tr\": bụi tre."],
          ['Điền từ đúng: "Mùa xuân, hoa đào nở ... khắp vườn."', ['xinh xắn', 'sinh sắn', 'xinh sắn', 'sinh xắn'], 0, '"Xinh xắn" là từ láy viết đúng chính tả bằng âm "x".']
        ]
      }
    ]
  },
  2: {
    easy: [
      {
        title: 'Từ chỉ sự vật và hoạt động',
        description: 'Phân loại từ ngữ quen thuộc trong câu.',
        questions: [
          ["Từ nào dưới đây chỉ sự vật?",["quyển sách","chạy nhảy","xanh biếc","đọc bài"],0,"\"Quyển sách\" là từ chỉ đồ vật (sự vật)."],
          ["Từ nào chỉ hoạt động của học sinh?",["viết bài","chăm chỉ","bảng đen","thước kẻ"],0,"\"Viết bài\" là từ chỉ hoạt động."]
        ]
      },
      {
        title: 'Dấu câu cơ bản',
        description: 'Sử dụng dấu chấm và dấu chấm hỏi.',
        questions: [
          ["Cuối câu \"Hôm nay cậu có đi học không\" cần đặt dấu gì?",["Dấu chấm hỏi (?)","Dấu phẩy (,)","Dấu chấm (.)","Dấu hai chấm (:)"],0,"Đây là câu hỏi nên kết thúc bằng dấu chấm hỏi (?)."],
          ["Câu \"Em rất yêu mái trường của em.\" kết thúc bằng dấu nào?",["Dấu phẩy (,)","Dấu chấm hỏi (?)","Dấu chấm (.)","Dấu gạch ngang (-)"],2,"Câu kể kết thúc bằng dấu chấm (.)."]
        ]
      }
    ],
    medium: [
      {
        title: 'Từ chỉ đặc điểm & mẫu câu Ai là gì?',
        description: 'Nhận biết từ chỉ đặc điểm và kiểu câu giới thiệu.',
        questions: [
          ["Từ nào sau đây chỉ đặc điểm?",["bác sĩ","quét nhà","dịu dàng","con đường"],2,"\"Dịu dàng\" chỉ tính chất, đặc điểm."],
          ["Câu nào thuộc mẫu câu \"Ai là gì?\"?",["Bạn Nam là lớp trưởng lớp 2A.","Bạn Nam rất thông minh.","Bạn Nam đang đá bóng.","Bạn Nam đi học sớm."],0,"Mẫu câu \"Ai là gì?\" có từ \"là\" nối hai bộ phận."]
        ]
      },
      {
        title: 'Từ ngữ cùng nghĩa & trái nghĩa',
        description: 'Mở rộng vốn từ lớp 2.',
        questions: [
          ["Từ trái nghĩa với \"chăm chỉ\" là từ nào?",["lười biếng","siêng năng","cần cù","nhanh nhẹn"],0,"\"Lười biếng\" mang nghĩa đối lập với \"chăm chỉ\"."],
          ["Từ cùng nghĩa với \"siêng năng\" là từ nào?",["vui vẻ","chăm chỉ","hiền lành","dũng cảm"],1,"\"Chăm chỉ\" và \"siêng năng\" đều chỉ sự chịu khó làm việc."]
        ]
      }
    ],
    hard: [
      {
        title: 'Dấu phẩy & bộ phận câu',
        description: 'Đặt dấu phẩy ngăn cách các bộ phận cùng chức vụ.',
        questions: [
          ["Câu nào đặt dấu phẩy đúng?",["Em, có bút chì thước kẻ tẩy.","Em có bút chì, thước kẻ, tẩy.","Em có bút, chì thước, kẻ tẩy.","Em có, bút chì, thước kẻ tẩy."],1,"Dấu phẩy ngăn cách các sự vật liệt kê: bút chì, thước kẻ, tẩy."],
          ["Trong câu \"Chú mèo mướp nằm phơi nắng trên sân\", bộ phận trả lời câu hỏi \"Ở đâu?\" là:",["Chú mèo mướp","trên sân","nằm phơi nắng","phơi nắng"],1,"\"Trên sân\" chỉ địa điểm nên trả lời câu hỏi \"Ở đâu?\"."]
        ]
      },
      {
        title: 'Cảm thụ đoạn văn ngắn',
        description: 'Hiểu ý nghĩa hàm ẩn trong đoạn văn lớp 2.',
        questions: [
          ["\"Cây bàng như chiếc ô xanh khổng lồ che mát sân trường.\" Tác giả so sánh cây bàng với gì?",["Chiếc ô xanh khổng lồ","Sân trường","Bóng mát","Ánh nắng"],0,"Từ \"như\" so sánh cây bàng với chiếc ô xanh khổng lồ."],
          ['Trong lời cảm ơn lịch sự khi bạn cho mượn bút, câu nào phù hợp nhất?', ['Đưa bút đây!', 'Tớ cảm ơn cậu nhiều nhé!', 'Bút này đẹp đấy.', 'Cho mượn tí.'], 1, 'Lời cảm ơn chân thành, lịch sự thể hiện phép lịch sự giao tiếp.']
        ]
      }
    ]
  },
  3: {
    easy: [
      {
        title: 'Biện pháp so sánh cơ bản',
        description: 'Nhận biết hai sự vật được so sánh và từ so sánh.',
        questions: [
          ["Trong câu \"Mặt hồ phẳng lặng như tấm gương lớn\", từ so sánh là từ nào?",["phẳng lặng","mặt hồ","như","tấm gương"],2,"Từ \"như\" nối hai vế so sánh trong câu."],
          ["Câu nào dưới đây có sử dụng biện pháp so sánh?",["Trăng tròn như chiếc đĩa bạc.","Trăng tròn vành vạnh.","Trăng sáng trên bầu trời.","Đêm nay có trăng rằm."],0,"So sánh \"trăng\" với \"chiếc đĩa bạc\" qua từ \"như\"."]
        ]
      },
      {
        title: 'Nhân hóa trong thơ văn',
        description: 'Nhận biết sự vật được gọi hoặc tả như người.',
        questions: [
          ["Câu \"Ông mặt trời thức dậy từ sáng sớm\" sử dụng biện pháp nghệ thuật nào?",["Nhân hóa","So sánh","Điệp ngữ","Liệt kê"],0,"Gọi mặt trời bằng \"ông\" và dùng từ \"thức dậy\" như con người là nhân hóa."],
          ['Trong câu "Chị gió khẽ hát ru hàng tre", sự vật nào được nhân hóa?', ['hàng tre', 'chị gió', 'bài hát', 'buổi chiều'], 1, 'Gió được gọi bằng "chị" và có hành động "hát ru".']
        ]
      }
    ],
    medium: [
      {
        title: 'Câu kể, câu hỏi, câu cảm, câu khiến',
        description: 'Phân biệt các kiểu câu theo mục đích nói.',
        questions: [
          ["Câu \"Ôi, bông hoa hồng này đẹp quá!\" thuộc kiểu câu nào?",["Câu kể","Câu cảm","Câu hỏi","Câu khiến"],1,"Câu bộc lộ cảm xúc với từ \"Ôi\", \"quá\" và dấu chấm than là câu cảm."],
          ["Câu \"Em hãy mở cửa sổ ra nhé!\" dùng để làm gì?",["Để hỏi thông tin","Để kể sự việc","Để nêu yêu cầu, đề nghị","Để miêu tả"],2,"Câu có từ \"hãy\", \"nhé\" dùng để yêu cầu, đề nghị (câu khiến)."]
        ]
      },
      {
        title: 'Mở rộng vốn từ Cộng đồng & Quê hương',
        description: 'Hiểu nghĩa thành ngữ và từ ghép lớp 3.',
        questions: [
          ['Thành ngữ "Lá lành đùm lá rách" khuyên chúng ta điều gì?', ['Tiết kiệm tiền bạc', 'Đoàn kết, giúp đỡ người khó khăn', 'Chăm chỉ học tập', 'Bảo vệ cây xanh'], 1, 'Thành ngữ khuyên người có điều kiện giúp đỡ người gặp hoạn nạn.'],
          ['Từ nào KHÔNG thuộc nhóm từ chỉ quê hương?', ['quê cha đất tổ', 'nơi chôn rau cắt rốn', 'quê nội', 'bút máy'], 3, '"Bút máy" là đồ dùng học tập, không chỉ quê hương.']
        ]
      }
    ],
    hard: [
      {
        title: 'Bộ phận trả lời Khi nào, Vì sao, Bằng gì',
        description: 'Phân tích thành phần phụ trong câu lớp 3.',
        questions: [
          ['Trong câu "Nhờ chăm chỉ ôn bài, Lan đạt điểm cao", bộ phận "Nhờ chăm chỉ ôn bài" trả lời câu hỏi nào?', ['Ở đâu?', 'Khi nào?', 'Vì sao?', 'Để làm gì?'], 2, 'Bộ phận chỉ nguyên nhân trả lời cho câu hỏi "Vì sao?".'],
          ['Trong câu "Bằng đôi tay khéo léo, nghệ nhân đã tạc nên bức tượng đẹp", cụm "Bằng đôi tay khéo léo" trả lời câu hỏi nào?', ['Bằng gì?', 'Khi nào?', 'Ở đâu?', 'Vì sao?'], 0, 'Từ "Bằng..." chỉ phương tiện, trả lời cho câu hỏi "Bằng gì?".']
        ]
      },
      {
        title: 'Phân biệt từ chỉ sự vật và hiện tượng tự nhiên',
        description: 'Đọc hiểu tinh tế các hình ảnh nghệ thuật.',
        questions: [
          ["Trong câu \"Những hạt sương long lanh như viên ngọc trên lá\", tác dụng của phép so sánh là gì?",["Giúp hình ảnh hạt sương trở nên sinh động, đẹp đẽ hơn","Làm câu ngắn hơn","Cho biết số lượng hạt sương","Giải thích cách tạo sương"],0,"Phép so sánh gợi hình ảnh cụ thể, sinh động và giàu cảm xúc."],
          ["Dấu hai chấm trong câu \"Bà bảo em: Cháu nhớ mặc áo ấm nhé!\" có tác dụng gì?",["Kết thúc câu","Ngăn cách các từ liệt kê","Báo hiệu lời nói trực tiếp của nhân vật","Bộc lộ cảm xúc"],2,"Dấu hai chấm dùng để dẫn lời nói trực tiếp của bà."]
        ]
      }
    ]
  },
  4: {
    easy: [
      {
        title: 'Danh từ, động từ, tính từ',
        description: 'Nhận diện ba từ loại trọng tâm lớp 4.',
        questions: [
          ['Từ nào dưới đây là danh từ?', ['chạy', 'xinh đẹp', 'dòng sông', 'suy nghĩ'], 2, '"Dòng sông" là danh từ chỉ sự vật tự nhiên.'],
          ["Từ nào dưới đây là tính từ?",["trong vắt","mùa thu","học tập","quyển vở"],0,"\"Trong vắt\" miêu tả đặc điểm, tính chất nên là tính từ."]
        ]
      },
      {
        title: 'Từ đơn và từ phức',
        description: 'Phân biệt từ đơn, từ ghép và từ láy.',
        questions: [
          ["Từ nào là từ láy?",["long lanh","nhà cửa","xe đạp","bàn ghế"],0,"\"Long lanh\" lặp lại phụ âm đầu \"l\" và chỉ một tiếng có nghĩa gợi tả."],
          ["Từ nào là từ ghép?",["lung linh","róc rách","xinh xắn","sách vở"],3,"\"Sách\" và \"vở\" đều có nghĩa, ghép lại thành từ ghép \"sách vở\"."]
        ]
      }
    ],
    medium: [
      {
        title: 'Chủ ngữ và vị ngữ trong câu kể',
        description: 'Xác định đúng hai thành phần chính của câu.',
        questions: [
          ["Chủ ngữ trong câu \"Những cánh đồng lúa chín vàng trải dài tít tắp.\" là?",["trải dài tít tắp","Những cánh đồng lúa chín vàng","lúa chín vàng","Những cánh đồng"],1,"Cụm danh từ \"Những cánh đồng lúa chín vàng\" là đối tượng được nói đến (chủ ngữ)."],
          ["Vị ngữ trong câu \"Bác nông dân đang cày ruộng trên cánh đồng.\" là?",["Bác nông dân","trên cánh đồng","đang cày ruộng trên cánh đồng","cày ruộng"],2,"Phần nêu hoạt động của chủ ngữ là \"đang cày ruộng trên cánh đồng\"."]
        ]
      },
      {
        title: 'Trạng ngữ trong câu',
        description: 'Nhận biết trạng ngữ chỉ thời gian, nơi chốn, nguyên nhân.',
        questions: [
          ["Trong câu \"Vào mùa xuân, trăm hoa đua nở.\", cụm \"Vào mùa xuân\" là trạng ngữ chỉ gì?",["Thời gian","Nơi chốn","Mục đích","Phương tiện"],0,"\"Vào mùa xuân\" xác định thời điểm diễn ra sự việc."],
          ['Trong câu "Để bảo vệ môi trường, chúng em trồng thêm cây xanh.", trạng ngữ "Để bảo vệ môi trường" chỉ gì?', ['Nguyên nhân', 'Mục đích', 'Thời gian', 'Nơi chốn'], 1, 'Mở đầu bằng "Để..." là trạng ngữ chỉ mục đích.']
        ]
      }
    ],
    hard: [
      {
        title: 'Phân biệt từ ghép tổng hợp & phân loại',
        description: 'Hiểu sâu cấu tạo từ phức tiếng Việt.',
        questions: [
          ['Từ ghép nào sau đây là từ ghép phân loại?', ['quần áo', 'bàn ghế', 'xe đạp', 'sách vở'], 2, '"Xe đạp" chỉ một loại xe cụ thể (phân loại), còn lại là ghép tổng hợp.'],
          ["Dấu gạch ngang trong đoạn đối thoại có tác dụng gì?",["Thay cho dấu phẩy","Đánh dấu chỗ bắt đầu lời nói của nhân vật","Kết thúc đoạn văn","Đánh dấu câu hỏi"],1,"Trong đối thoại, dấu gạch ngang đặt đầu dòng đánh dấu lời nói trực tiếp."]
        ]
      },
      {
        title: 'Dấu ngoặc kép & mở rộng vốn từ',
        description: 'Sử dụng dấu ngoặc kép và hiểu nghĩa tục ngữ.',
        questions: [
          ['Câu tục ngữ "Có công mài sắt, có ngày nên kim" đề cao phẩm chất nào?', ['Lòng dũng cảm', 'Sự kiên trì, nhẫn nại', 'Tính trung thực', 'Lòng nhân ái'], 1, 'Tục ngữ khuyên con người kiên trì nỗ lực sẽ đạt thành công.'],
          ["Trong câu \"Ông tôi gọi cây ổi trước sân là 'người bạn già'\", dấu ngoặc kép dùng để làm gì?",["Đặt câu hỏi","Liệt kê đồ vật","Ngắt câu dài","Đánh dấu từ ngữ được dùng với ý nghĩa đặc biệt"],3,"Cây ổi được gọi là \"người bạn già\" mang nghĩa chuyển đặc biệt."]
        ]
      }
    ]
  },
  5: {
    easy: [
      {
        title: 'Từ đồng nghĩa và từ trái nghĩa',
        description: 'Nhận diện quan hệ nghĩa của từ.',
        questions: [
          ["Cặp từ nào là từ đồng nghĩa?",["cao - thấp","nóng - lạnh","nhanh - chậm","giang sơn - non sông"],3,"\"Giang sơn\" và \"non sông\" đều chỉ đất nước, Tổ quốc."],
          ['Từ nào trái nghĩa với "hòa bình"?', ['yên bình', 'chiến tranh', 'thanh bình', 'bình an'], 1, '"Chiến tranh" trái nghĩa hoàn toàn với "hòa bình".']
        ]
      },
      {
        title: 'Từ đồng âm và từ đa nghĩa',
        description: 'Phân biệt hiện tượng đồng âm và nhiều nghĩa.',
        questions: [
          ["Hai từ \"đá\" trong \"hòn đá\" và \"đá bóng\" có quan hệ gì?",["Từ đồng âm","Từ trái nghĩa","Từ đồng nghĩa","Từ láy"],0,"Hai từ phát âm giống nhau nhưng nghĩa hoàn toàn khác nhau, không liên quan: từ đồng âm."],
          ['Trong "mũi người" và "mũi thuyền", từ "mũi" là loại từ nào?', ['Từ đồng âm', 'Từ đa nghĩa', 'Từ trái nghĩa', 'Từ mượn'], 1, 'Nghĩa chuyển "mũi thuyền" dựa trên nét tương đồng về vị trí nhô ra phía trước của "mũi người".']
        ]
      }
    ],
    medium: [
      {
        title: 'Đại từ và kết từ (quan hệ từ)',
        description: 'Nhận biết đại từ xưng hô và kết từ nối vế câu.',
        questions: [
          ["Trong câu \"Lan rất chăm học nên bạn ấy đạt giải nhất\", từ \"bạn ấy\" là gì?",["Danh từ riêng","Tính từ","Đại từ thay thế","Động từ"],2,"\"Bạn ấy\" thay thế cho \"Lan\" để tránh lặp từ."],
          ["Cặp kết từ \"Tuy ... nhưng ...\" biểu thị quan hệ gì giữa hai vế câu?",["Nguyên nhân - kết quả","Tương phản","Giả thiết - kết quả","Tăng tiến"],1,"Cặp \"Tuy... nhưng...\" biểu thị quan hệ tương phản."]
        ]
      },
      {
        title: 'Câu đơn và câu ghép',
        description: 'Phân biệt câu có một cụm C-V và nhiều cụm C-V.',
        questions: [
          ["Câu nào dưới đây là câu ghép?",["Em đi học bằng xe đạp.","Trên cành cây, chim hót líu lo.","Mùa xuân đến, hoa đào nở rộ.","Cơn mưa chiều thật mát mẻ."],2,"Có hai cụm C-V không bao chứa nhau: \"Mùa xuân / đến\" và \"hoa đào / nở rộ\"."],
          ["Trong câu ghép \"Vì trời mưa to nên đường rất trơn\", hai vế câu nối với nhau bằng cách nào?",["Dấu phẩy","Dấu hai chấm","Cặp kết từ biểu thị nguyên nhân - kết quả","Không có từ nối"],2,"Cặp kết từ \"Vì ... nên ...\" nối hai vế câu ghép."]
        ]
      }
    ],
    hard: [
      {
        title: 'Liên kết câu trong đoạn văn',
        description: 'Nhận biết phép lặp, phép thế và phép nối.',
        questions: [
          ['Hai câu "Hùng rất thích đọc sách. Cậu ấy thường đến thư viện mỗi chiều." liên kết bằng cách nào?', ['Lặp từ ngữ', 'Thay thế từ ngữ', 'Dùng từ nối', 'Đảo ngữ'], 1, 'Dùng đại từ "Cậu ấy" thay cho "Hùng" là phép thế.'],
          ["Hai câu \"Trời đổ mưa lớn. Tuy nhiên, đội bóng vẫn tiếp tục thi đấu.\" liên kết bằng phép nào?",["Phép lặp","Phép nối","Phép thế","Phép so sánh"],1,"Cụm từ \"Tuy nhiên\" là từ ngữ nối hai câu."]
        ]
      },
      {
        title: 'Cảm thụ nghĩa chuyển & tu từ lớp 5',
        description: 'Phân tích giá trị biểu đạt của từ ngữ.',
        questions: [
          ["Trong câu \"Ngọn lửa nhiệt huyết cháy mãi trong tim\", từ \"cháy\" được dùng theo nghĩa nào?",["Nghĩa gốc","Từ đồng âm","Nghĩa chuyển","Nghĩa đen"],2,"\"Cháy\" ở đây chỉ sự mãnh liệt, sôi nổi của tinh thần (nghĩa chuyển)."],
          ["Câu \"Mặt trời xuống biển như hòn lửa / Sóng đã cài then, đêm sập cửa\" dùng những biện pháp tu từ nào?",["Chỉ có so sánh","Chỉ có nhân hóa","Điệp ngữ và nói quá","Cả so sánh và nhân hóa"],3,"Câu 1 có so sánh (\"như hòn lửa\"), câu 2 có nhân hóa (\"sóng cài then, đêm sập cửa\")."]
        ]
      }
    ]
  },
  6: {
    easy: [
      {
        title: 'Truyền thuyết và cổ tích',
        description: 'Nhận diện đặc trưng thể loại truyện dân gian lớp 6.',
        questions: [
          ["Tác phẩm \"Thánh Gióng\" thuộc thể loại văn học dân gian nào?",["Truyện cổ tích","Truyện ngụ ngôn","Truyền thuyết","Truyện cười"],2,"\"Thánh Gióng\" là truyền thuyết gắn với lịch sử chống giặc ngoại xâm thời Hùng Vương."],
          ["Tác phẩm \"Thạch Sanh\" thuộc thể loại nào?",["Truyền thuyết","Kí sự","Thần thoại","Truyện cổ tích"],3,"\"Thạch Sanh\" là truyện cổ tích thần kì kể về người dũng sĩ."]
        ]
      },
      {
        title: 'Ẩn dụ và hoán dụ cơ bản',
        description: 'Phân biệt hai biện pháp tu từ mới ở lớp 6.',
        questions: [
          ['Gọi tên sự vật này bằng tên sự vật khác có nét tương đồng gọi là biện pháp gì?', ['Hoán dụ', 'Ẩn dụ', 'Nhân hóa', 'Nói giảm'], 1, 'Ẩn dụ dựa trên quan hệ tương đồng giữa hai sự vật, hiện tượng.'],
          ["Trong câu \"Áo nâu liền với áo xanh / Nông thôn cùng với thị thành đứng lên\", \"áo nâu, áo xanh\" là biện pháp gì?",["So sánh","Điệp ngữ","Nói quá","Hoán dụ"],3,"Lấy dấu hiệu trang phục để gọi người nông dân, công nhân là hoán dụ."]
        ]
      }
    ],
    medium: [
      {
        title: 'Cụm danh từ, cụm động từ, cụm tính từ',
        description: 'Nhận biết cấu tạo cụm từ và tác dụng mở rộng thành phần câu.',
        questions: [
          ["Cụm từ \"những bông hoa cúc vàng rực ấy\" thuộc loại cụm từ nào?",["Cụm danh từ","Cụm tính từ","Cụm động từ","Câu đơn"],0,"Từ trung tâm là danh từ \"bông hoa cúc\" nên đây là cụm danh từ."],
          ["Từ trung tâm trong cụm từ \"đang chăm chú lắng nghe thầy giảng\" là từ nào?",["đang","chăm chú","thầy","lắng nghe"],3,"\"Lắng nghe\" là động từ trung tâm của cụm động từ."]
        ]
      },
      {
        title: 'Từ mượn & nghĩa của thành ngữ',
        description: 'Phân biệt từ thuần Việt và từ mượn Hán Việt.',
        questions: [
          ["Từ nào dưới đây là từ mượn gốc Hán (Hán Việt)?",["núi sông","nhà cửa","giang sơn","ruộng vườn"],2,"\"Giang sơn\" là từ Hán Việt (giang = sông, sơn = núi)."],
          ["Dấu chấm phẩy (;) dùng để làm gì trong câu?",["Thay thế dấu hỏi","Kết thúc văn bản","Đánh dấu lời nói trực tiếp","Ngăn cách các vế của câu ghép có cấu tạo phức tạp"],3,"Dấu chấm phẩy tách các vế câu ghép hoặc các bộ phận liệt kê phức tạp."]
        ]
      }
    ],
    hard: [
      {
        title: 'Phân tích ẩn dụ chuyển đổi cảm giác',
        description: 'Hiểu sâu các kiểu ẩn dụ trong văn bản văn học.',
        questions: [
          ["Trong cụm \"nắng giòn tan\", tác giả sử dụng kiểu ẩn dụ nào?",["Ẩn dụ chuyển đổi cảm giác","Ẩn dụ cách thức","Ẩn dụ phẩm chất","Ẩn dụ hình thức"],0,"\"Nắng\" cảm nhận bằng thị giác/xúc giác được miêu tả bằng \"giòn tan\" (thính giác/vị giác)."],
          ["Ngôi kể thứ nhất trong văn bản tự sự có đặc điểm gì?",["Không có nhân vật chính","Người kể giấu mình hoàn toàn","Chỉ dùng trong thơ lục bát","Người kể xưng \"tôi\", trực tiếp tham gia câu chuyện"],3,"Ngôi thứ nhất giúp nhân vật xưng \"tôi\" bộc lộ trực tiếp cảm xúc, suy nghĩ."]
        ]
      },
      {
        title: 'Thơ lục bát & nhịp điệu',
        description: 'Nắm vững luật gieo vần của thể thơ dân tộc.',
        questions: [
          ["Trong thơ lục bát, tiếng thứ 6 của dòng lục (6 chữ) gieo vần với tiếng nào của dòng bát (8 chữ)?",["Tiếng thứ 4","Tiếng thứ 2","Tiếng thứ 8","Tiếng thứ 6"],3,"Luật lục bát: tiếng thứ 6 dòng lục vần với tiếng thứ 6 dòng bát."],
          ["Thể thơ nào sau đây là thể thơ truyền thống của dân tộc Việt Nam?",["Thơ lục bát","Thơ thất ngôn bát cú","Thơ Haiku","Thơ tự do"],0,"Lục bát là thể thơ thuần Việt lâu đời của ca dao và văn học Việt Nam."]
        ]
      }
    ]
  },
  7: {
    easy: [
      {
        title: 'Phó từ và số từ',
        description: 'Nhận diện phó từ đi kèm động từ, tính từ.',
        questions: [
          ['Trong câu "Các bạn đang ôn tập rất chăm chỉ", từ "đang" là loại từ nào?', ['Danh từ', 'Phó từ', 'Số từ', 'Đại từ'], 1, '"Đang" là phó từ chỉ quan hệ thời gian đứng trước động từ "ôn tập".'],
          ["Từ \"nhất\" trong \"bạn học giỏi nhất lớp\" là phó từ bổ sung ý nghĩa gì?",["Thời gian","Mức độ","Phủ định","Khả năng"],1,"\"Nhất\" bổ sung ý nghĩa mức độ cho tính từ \"giỏi\"."]
        ]
      },
      {
        title: 'Nói quá và nói giảm nói tránh',
        description: 'Nhận biết hai biện pháp tu từ lớp 7.',
        questions: [
          ["Câu ca dao \"Đêm tháng năm chưa nằm đã sáng\" dùng biện pháp tu từ nào?",["Nói giảm nói tránh","Hoán dụ","Nói quá (phóng đại)","Chơi chữ"],2,"Phóng đại độ ngắn của đêm mùa hè để nhấn mạnh ấn tượng."],
          ["Câu \"Bác đã đi về với tổ tiên\" sử dụng biện pháp nào để giảm nhẹ nỗi đau buồn?",["Nói quá","Điệp ngữ","So sánh","Nói giảm nói tránh"],3,"Dùng cách nói tế nhị thay cho từ \"chết\" là nói giảm nói tránh."]
        ]
      }
    ],
    medium: [
      {
        title: 'Mạch lạc và liên kết trong văn bản',
        description: 'Hiểu điều kiện giúp đoạn văn mạch lạc, thống nhất.',
        questions: [
          ["Tính mạch lạc của văn bản thể hiện ở điều nào?",["Chỉ dùng câu đơn","Mọi câu phải có độ dài bằng nhau","Các câu xoay quanh một chủ đề chung và sắp xếp theo trình tự hợp lí","Không dùng dấu phẩy"],2,"Mạch lạc là sự thống nhất chủ đề và logic trình bày giữa các câu, đoạn."],
          ["Trong nghị luận văn học, lí lẽ và bằng chứng có vai trò gì?",["Làm văn bản dài hơn","Tạo vần điệu cho bài viết","Thay thế phần kết bài","Làm sáng tỏ và thuyết phục cho ý kiến, luận điểm"],3,"Lí lẽ và bằng chứng chứng minh tính đúng đắn của luận điểm."]
        ]
      },
      {
        title: 'Truyện ngụ ngôn & tục ngữ',
        description: 'Hiểu bài học triết lí từ văn học dân gian.',
        questions: [
          ["Truyện ngụ ngôn \"Ếch ngồi đáy giếng\" phê phán thói xấu nào?",["Lười biếng lao động","Tham lam của cải","Hiểu biết hạn hẹp nhưng lại kiêu ngạo, chủ quan","Nói dối bạn bè"],2,"Chú ếch coi bầu trời bằng chiếc vung tượng trưng cho kẻ thiển cận mà kiêu căng."],
          ["Nghĩa bóng của tục ngữ \"Ăn quả nhớ kẻ trồng cây\" là gì?",["Biết ơn người đã tạo ra thành quả cho mình hưởng thụ","Phải tưới nước cho cây","Trồng nhiều cây ăn quả","Không được hái quả xanh"],0,"Tục ngữ đề cao đạo lí uống nước nhớ nguồn, lòng biết ơn."]
        ]
      }
    ],
    hard: [
      {
        title: 'Ngữ cảnh và nghĩa của từ',
        description: 'Xác định sắc thái biểu cảm của từ trong văn cảnh.',
        questions: [
          ["Biện pháp điệp ngữ trong đoạn văn có tác dụng chính là gì?",["Gây lỗi lặp từ","Rút ngắn độ dài câu","Nhấn mạnh ý, tạo nhịp điệu và tăng sức biểu cảm","Giải thích nghĩa từ khó"],2,"Điệp ngữ lặp lại có chủ ý để nhấn mạnh cảm xúc và tạo âm hưởng."],
          ["Câu nào có lỗi dùng từ sai ngữ cảnh?",["Cảnh bình minh trên biển thật huy hoàng.","Bạn ấy có thành tích học tập rất xuất sắc.","Dòng sông hiền hòa uốn lượn quanh làng.","Hôm nay trời mưa rất ngon lành."],3,"Từ \"ngon lành\" thường dùng cho thức ăn hoặc kết quả việc làm, không dùng tả trời mưa."]
        ]
      },
      {
        title: 'Văn bản thông tin & thuật ngữ',
        description: 'Đặc điểm của thuật ngữ khoa học trong văn bản.',
        questions: [
          ["Thuật ngữ khoa học có đặc điểm nổi bật nào?",["Thường có tính biểu cảm cao","Luôn là từ láy","Chỉ dùng trong thơ ca","Mỗi thuật ngữ thường chỉ biểu thị một khái niệm chính xác trong một lĩnh vực"],3,"Thuật ngữ có tính chính xác, đơn nghĩa và không mang tính biểu cảm."],
          ["Mục đích chính của văn bản thông tin giới thiệu quy tắc hoạt động là gì?",["Cung cấp hướng dẫn rõ ràng, khách quan để người đọc thực hiện đúng","Bộc lộ tình cảm cá nhân","Kể chuyện cổ tích","Tranh luận triết học"],0,"Văn bản thông tin hướng đến sự chính xác, khách quan và dễ làm theo."]
        ]
      }
    ]
  },
  8: {
    easy: [
      {
        title: 'Trợ từ, thán từ và từ tượng hình, tượng thanh',
        description: 'Nhận biết các từ loại biểu cảm đặc sắc lớp 8.',
        questions: [
          ["Từ nào là từ tượng thanh?",["khúc khuỷu","lênh khênh","mênh mông","ríu rít"],3,"\"Ríu rít\" mô phỏng âm thanh tiếng chim hót nên là từ tượng thanh."],
          ["Từ nào là từ tượng hình?",["ào ào","lòng khòng","lộp độp","tích tắc"],1,"\"Lòng khòng\" gợi tả hình dáng gầy cao nên là từ tượng hình."]
        ]
      },
      {
        title: 'Câu hỏi tu từ & đảo ngữ',
        description: 'Nhận diện các biện pháp tu từ cú pháp.',
        questions: [
          ["Câu hỏi tu từ khác câu hỏi thông thường ở điểm nào?",["Không dùng để hỏi thông tin mà để khẳng định, nhấn mạnh cảm xúc","Không có dấu chấm hỏi","Chỉ có hai từ","Không có chủ ngữ"],0,"Câu hỏi tu từ mượn hình thức nghi vấn để biểu đạt cảm xúc hoặc khẳng định ý."],
          ["Câu \"Lom khom dưới núi, tiều vài chú\" sử dụng biện pháp tu từ nào?",["Hoán dụ","Nói giảm","Chơi chữ","Đảo ngữ"],3,"Đưa vị ngữ \"Lom khom dưới núi\" lên trước chủ ngữ \"tiều vài chú\" để nhấn mạnh dáng vẻ nhỏ bé."]
        ]
      }
    ],
    medium: [
      {
        title: 'Thành phần biệt lập trong câu',
        description: 'Nhận biết thành phần tình thái, cảm thán, gọi - đáp, chêm xen.',
        questions: [
          ["Trong câu \"Chắc chắn hôm nay đội ta sẽ thắng!\", từ \"Chắc chắn\" là thành phần biệt lập nào?",["Cảm thán","Chêm xen","Gọi - đáp","Tình thái"],3,"Từ \"Chắc chắn\" thể hiện mức độ tin cậy của người nói (thành phần tình thái)."],
          ["Phần đặt trong ngoặc đơn của câu \"Nguyễn Du (1765 - 1820) là đại thi hào dân tộc.\" là thành phần gì?",["Trạng ngữ","Thành phần chêm xen (phụ chú)","Chủ ngữ","Thành phần cảm thán"],1,"Thông tin bổ sung năm sinh năm mất là thành phần chêm xen."]
        ]
      },
      {
        title: 'Thơ Đường luật (thất ngôn bát cú)',
        description: 'Nhận biết niêm, luật, đối trong thơ trung đại.',
        questions: [
          ["Bài thơ thất ngôn bát cú Đường luật có bao nhiêu câu và mỗi câu mấy chữ?",["4 câu, mỗi câu 7 chữ","8 câu, mỗi câu 5 chữ","8 câu, mỗi câu 7 chữ","6 câu, mỗi câu 8 chữ"],2,"Thất ngôn = 7 chữ, bát cú = 8 câu."],
          ["Trong bài thơ thất ngôn bát cú Đường luật, phép đối bắt buộc xuất hiện ở hai cặp câu nào?",["Đề và Kết","Luận (5-6) và Kết (7-8)","Đề (1-2) và Thực (3-4)","Thực (3-4) và Luận (5-6)"],3,"Cặp câu Thực (3-4) và cặp câu Luận (5-6) phải đối nhau chặt chẽ."]
        ]
      }
    ],
    hard: [
      {
        title: 'Đoạn văn diễn dịch, quy nạp, song song',
        description: 'Phân biệt cấu trúc lập luận của đoạn văn.',
        questions: [
          ["Đoạn văn có câu chủ đề nằm ở đầu đoạn, các câu sau triển khai làm rõ ý là kiểu đoạn nào?",["Quy nạp","Song song","Diễn dịch","Phối hợp"],2,"Diễn dịch đi từ khái quát (câu mở đầu) đến cụ thể."],
          ['Đoạn văn có câu chủ đề nằm ở cuối đoạn, tổng kết ý từ các câu trước là kiểu đoạn nào?', ['Diễn dịch', 'Quy nạp', 'Song song', 'Móc xích'], 1, 'Quy nạp trình bày chi tiết trước rồi rút ra kết luận ở câu cuối.']
        ]
      },
      {
        title: 'Nghĩa tường minh và hàm ý',
        description: 'Phân tích thông điệp ẩn sau lời nói.',
        questions: [
          ['Khi thấy bạn mở nhạc quá to lúc khuya, Lan nói: "Đã 11 giờ đêm rồi đấy!". Hàm ý của Lan là gì?', ['Thông báo giờ hiện tại', 'Nhắc bạn nên tắt hoặc vặn nhỏ nhạc để mọi người ngủ', 'Khen bản nhạc hay', 'Hỏi đồng hồ có chạy đúng không'], 1, 'Hàm ý là điều người nói muốn truyền đạt gián tiếp qua ngữ cảnh.'],
          ["Biện pháp chơi chữ thường khai thác yếu tố nào của tiếng Việt?",["Độ dài của đoạn văn","Chỉ dùng dấu chấm than","Chỉ dùng câu ghép","Đồng âm, gần âm, đa nghĩa, nói lái"],3,"Chơi chữ vận dụng đặc sắc ngữ âm và ngữ nghĩa để tạo sự hóm hỉnh, thú vị."]
        ]
      }
    ]
  },
  9: {
    easy: [
      {
        title: 'Cách dẫn trực tiếp và gián tiếp',
        description: 'Phân biệt hai hình thức thuật lại lời nói, ý nghĩ.',
        questions: [
          ["Cách dẫn trực tiếp có đặc điểm hình thức nào dễ nhận biết?",["Chỉ tóm tắt ý chính","Thay đổi hoàn toàn đại từ nhân xưng","Không cần dấu hai chấm hay ngoặc kép","Đặt nguyên văn lời nói trong dấu ngoặc kép"],3,"Dẫn trực tiếp giữ nguyên lời nói và đặt trong dấu ngoặc kép."],
          ['Khi chuyển từ lời dẫn trực tiếp sang gián tiếp, ta cần làm gì?', ['Giữ nguyên dấu ngoặc kép', 'Bỏ dấu ngoặc kép và điều chỉnh từ ngữ xưng hô cho phù hợp', 'Xóa bỏ chủ ngữ', 'Đổi thành câu hỏi'], 1, 'Dẫn gián tiếp bỏ dấu ngoặc kép và điều chỉnh đại từ, từ chỉ thời gian/nơi chốn.']
        ]
      },
      {
        title: 'Điển tích, điển cố & Truyện Kiều',
        description: 'Hiểu khái niệm cơ bản về văn học trung đại lớp 9.',
        questions: [
          ["Tác giả của kiệt tác \"Truyện Kiều\" là ai?",["Nguyễn Du","Nguyễn Trãi","Hồ Xuân Hương","Nguyễn Đình Chiểu"],0,"Đại thi hào Nguyễn Du sáng tác Truyện Kiều bằng thể thơ lục bát chữ Nôm."],
          ["Điển tích, điển cố trong văn học trung đại có tác dụng gì?",["Làm câu văn khó hiểu hơn","Chỉ dùng để đếm số chữ","Thay thế cho dấu câu","Hàm súc hóa ý nghĩa, gợi liên tưởng sâu sắc về văn hóa - lịch sử"],3,"Điển tích, điển cố gói gọn câu chuyện xưa giúp lời văn cô đọng, giàu sức gợi."]
        ]
      }
    ],
    medium: [
      {
        title: 'Biện pháp tu từ đối & điệp thanh, điệp vần',
        description: 'Cảm thụ nghệ thuật ngôn từ nâng cao lớp 9.',
        questions: [
          ["Trong hai câu \"Cỏ non xanh tận chân trời / Cành lê trắng điểm một vài bông hoa\", cách dùng từ \"điểm\" gợi điều gì?",["Nét chấm phá tinh tế, sống động của cảnh sắc mùa xuân","Bức tranh xuân tĩnh lặng, không có sức sống","Mùa đông lạnh giá","Cơn bão sắp đến"],0,"Động từ \"điểm\" kết hợp đảo ngữ tạo nét chấm phá thanh tao, giàu sức sống."],
          ["Câu rút gọn khác câu đặc biệt ở điểm nào?",["Câu rút gọn không có nghĩa","Câu rút gọn có thể khôi phục thành phần bị lược dựa vào ngữ cảnh","Câu đặc biệt luôn dài hơn","Hai loại hoàn toàn giống nhau"],1,"Câu rút gọn lược bỏ thành phần đã biết; câu đặc biệt không cấu tạo theo mô hình C-V."]
        ]
      },
      {
        title: 'Sự phát triển của từ vựng tiếng Việt',
        description: 'Các con đường phát triển nghĩa và số lượng từ.',
        questions: [
          ["Hai phương thức chủ yếu làm phát triển nghĩa của từ là gì?",["Liệt kê và đảo ngữ","So sánh và nhân hóa","Điệp ngữ và nói quá","Ẩn dụ và hoán dụ"],3,"Chuyển nghĩa theo phương thức ẩn dụ và hoán dụ làm phong phú nghĩa của từ."],
          ["Từ \"kinh tế số\", \"trí tuệ nhân tạo\" cho thấy sự phát triển từ vựng theo cách nào?",["Mất đi từ cũ","Dùng từ địa phương","Rút gọn câu","Tạo từ ngữ mới để gọi tên khái niệm hiện đại"],3,"Ngôn ngữ liên tục tạo từ mới đáp ứng nhu cầu phát triển khoa học và đời sống."]
        ]
      }
    ],
    hard: [
      {
        title: 'Nghị luận xã hội & phản biện logic',
        description: 'Kĩ năng lập luận chặt chẽ trong bài văn nghị luận.',
        questions: [
          ["Trong bài văn nghị luận xã hội, việc nêu ý kiến trái chiều rồi phản bác hợp lí giúp gì?",["Làm bài viết mâu thuẫn","Lạc đề khỏi vấn đề chính","Tăng tính khách quan, chiều sâu và sức thuyết phục của lập luận","Giảm giá trị của luận điểm"],2,"Đối thoại với ý kiến trái chiều thể hiện tư duy đa chiều và lập luận vững vàng."],
          ['Đặc trưng nổi bật của thể loại truyện trinh thám là gì?', ['Chỉ miêu tả thiên nhiên', 'Xoay quanh quá trình điều tra, suy luận logic từ manh mối để tìm ra sự thật', 'Viết hoàn toàn bằng thơ', 'Không có nhân vật phản diện'], 1, 'Truyện trinh thám xây dựng cốt truyện kịch tính dựa trên manh mối và suy luận.']
        ]
      },
      {
        title: 'Phân tích xung đột trong kịch & truyện ngắn',
        description: 'Đọc hiểu sâu tác phẩm văn học hiện đại.',
        questions: [
          ["Yếu tố nào được xem là linh hồn thúc đẩy hành động trong một văn bản kịch?",["Lời miêu tả phong cảnh","Chú thích cuối trang","Xung đột kịch","Số lượng nhân vật"],2,"Xung đột kịch tạo nên kịch tính và thúc đẩy sự phát triển của cốt truyện kịch."],
          ["Nghệ thuật \"tả cảnh ngụ tình\" trong Truyện Kiều được hiểu là gì?",["Tả cảnh thuần túy như ảnh chụp","Bỏ qua yếu tố thiên nhiên","Chỉ kể hành động nhân vật","Mượn cảnh vật thiên nhiên để bộc lộ tâm trạng, nỗi niềm nhân vật"],3,"\"Người buồn cảnh có vui đâu bao giờ\" — cảnh vật phản chiếu sâu sắc nội tâm nhân vật."]
        ]
      }
    ]
  }
}

const built = buildSubjectBank('tieng_viet', tiengVietData)

export const tiengVietLessons = built.lessons
export const tiengVietQuestions = built.questions
