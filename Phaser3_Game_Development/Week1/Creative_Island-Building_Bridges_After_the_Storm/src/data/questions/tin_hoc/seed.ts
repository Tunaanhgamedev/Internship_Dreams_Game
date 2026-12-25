import { buildSubjectBank, type SubjectCurriculumData } from '../types'

const tinHocData: SubjectCurriculumData = {
  1: {
    easy: [
      {
        title: 'Làm quen với máy tính',
        description: 'Nhận biết các bộ phận cơ bản của máy tính để bàn.',
        questions: [
          ["Bộ phận nào của máy tính giúp em nhìn thấy hình ảnh và chữ viết?",["Chuột máy tính","Màn hình","Loa","Bàn phím"],1,"Màn hình hiển thị kết quả hình ảnh, văn bản cho người dùng quan sát."],
          ["Bộ phận nào có nhiều phím chữ và phím số để em gõ văn bản?",["Chuột","Màn hình","Bàn phím","Tai nghe"],2,"Bàn phím dùng để nhập chữ cái, chữ số và các lệnh vào máy tính."]
        ]
      },
      {
        title: 'Chuột máy tính & tư thế ngồi',
        description: 'Sử dụng chuột đúng cách và bảo vệ sức khỏe.',
        questions: [
          ["Khi ngồi học với máy tính, khoảng cách an toàn từ mắt đến màn hình là khoảng bao nhiêu?",["50 – 80 cm","10 cm (sát màn hình)","3 mét","5 cm"],0,"Giữ khoảng cách khoảng 50–80 cm giúp bảo vệ mắt không bị mỏi và cận thị."],
          ['Con trỏ hình mũi tên di chuyển trên màn hình được điều khiển bởi thiết bị nào?', ['Chuột máy tính', 'Loa', 'Máy in', 'Ổ cắm điện'], 0, 'Di chuyển chuột máy tính sẽ điều khiển con trỏ trên màn hình.']
        ]
      }
    ],
    medium: [
      {
        title: 'Thao tác nhấp chuột & phím chức năng',
        description: 'Nhấp chuột trái, nhấp đúp và phím Enter, Space.',
        questions: [
          ["Phím dài nhất nằm ở hàng dưới cùng trên bàn phím (dùng để tạo dấu cách) là phím nào?",["Phím Enter","Phím Space (Cách)","Phím Esc","Phím Shift"],1,"Phím Space bar tạo khoảng trống giữa các từ khi gõ."],
          ["Để xuống dòng mới khi đang gõ chữ, em nhấn phím nào?",["Phím Caps Lock","Phím Space","Phím Tab","Phím Enter"],3,"Phím Enter xác nhận lệnh hoặc xuống dòng mới."]
        ]
      },
      {
        title: 'Trình tự các bước thực hiện',
        description: 'Tư duy tuần tự đầu đời trong Tin học.',
        questions: [
          ['Để đánh răng đúng cách, em cần thực hiện bước nào trước tiên?', ['Súc miệng xong rồi cất bàn chải', 'Lấy kem đánh răng lên bàn chải', 'Đi ngủ luôn', 'Rửa mặt sau khi ngủ'], 1, 'Thực hiện công việc theo đúng thứ tự các bước là nền tảng của thuật toán.'],
          ["Thiết bị nào dưới đây giúp máy tính phát ra âm thanh bài hát?",["Bàn phím","Loa hoặc tai nghe","Chuột","Máy quét"],1,"Loa và tai nghe là thiết bị xuất âm thanh."]
        ]
      }
    ],
    hard: [
      {
        title: 'Tư duy điều kiện đơn giản',
        description: 'Hiểu quy tắc "Nếu ... thì ..." trong đời sống.',
        questions: [
          ["Quy tắc đèn giao thông: \"Nếu đèn đỏ thì dừng lại, nếu đèn xanh thì đi tiếp.\" Khi gặp đèn đỏ, xe phải làm gì?",["Chạy nhanh hơn","Dừng lại trước vạch","Quay đầu giữa đường","Bấm còi liên tục rồi đi"],1,"Thực hiện đúng hành động ứng với điều kiện đèn đỏ là dừng lại."],
          ['Một chú rô-bốt chỉ đi thẳng 2 bước rồi rẽ phải 1 lần. Để tới ô ở phía trước 2 bước và bên phải 1 bước, rô-bốt cần thêm lệnh nào sau cùng?', ['Đi thẳng 1 bước', 'Lùi lại 2 bước', 'Đứng yên', 'Rẽ trái 3 lần'], 0, 'Sau khi rẽ phải, rô-bốt cần đi thẳng 1 bước để vào đúng ô đích.']
        ]
      },
      {
        title: 'An toàn thông tin cơ bản lớp 1',
        description: 'Sử dụng thiết bị số có sự hướng dẫn của người lớn.',
        questions: [
          ["Khi màn hình máy tính hiện ra một cửa sổ lạ mà em không hiểu, em nên làm gì?",["Bấm bừa vào tất cả các nút","Gọi bố mẹ hoặc thầy cô kiểm tra giúp","Nhập mật khẩu của bố mẹ vào","Tắt cầu dao điện cả nhà"],1,"Luôn hỏi người lớn khi gặp thông báo lạ giúp tránh phần mềm độc hại."],
          ['Phím nào dùng để xóa kí tự đứng ngay bên trái con trỏ soạn thảo?', ['Phím Backspace (←)', 'Phím Space', 'Phím Enter', 'Phím Caps Lock'], 0, 'Backspace xóa từng kí tự ngược về bên trái con trỏ.']
        ]
      }
    ]
  },
  2: {
    easy: [
      {
        title: 'Thông tin và vật mang tin',
        description: 'Nhận biết 3 dạng thông tin: văn bản, âm thanh, hình ảnh.',
        questions: [
          ["Tiếng trống trường báo giờ vào lớp thuộc dạng thông tin nào?",["Mùi vị","Hình ảnh","Văn bản","Âm thanh"],3,"Tiếng trống được tiếp nhận qua tai là thông tin dạng âm thanh."],
          ["Biển báo giao thông hình tam giác màu vàng có hình trẻ em là thông tin dạng nào?",["Âm thanh","Hình ảnh","Hương vị","Nhiệt độ"],1,"Biển báo truyền đạt cảnh báo qua biểu tượng hình ảnh trực quan."]
        ]
      },
      {
        title: 'Bốn bộ phận chính của máy tính',
        description: 'Màn hình, thân máy, bàn phím và chuột.',
        questions: [
          ["Bộ phận nào được ví như \"bộ não\" chứa bộ xử lí trung tâm của máy tính để bàn?",["Bàn phím","Thân máy (Case / CPU)","Chuột","Loa"],1,"Thân máy chứa bộ xử lí trung tâm (CPU), bộ nhớ và bo mạch chủ."],
          ["Thiết bị nào sau đây có thể cầm tay gọn nhẹ và điều khiển bằng màn hình cảm ứng?",["Máy in văn phòng","Máy tính để bàn cồng kềnh","Máy tính bảng và điện thoại thông minh","Máy chiếu trần"],2,"Máy tính bảng và smartphone tích hợp màn hình cảm ứng thay cho chuột và bàn phím rời."]
        ]
      }
    ],
    medium: [
      {
        title: 'Gõ phím đúng mười ngón (Hàng phím cơ sở)',
        description: 'Làm quen với hai phím có gai F và J.',
        questions: [
          ['Trên hàng phím cơ sở, hai phím nào có gờ nổi (gai) để đặt hai ngón trỏ?', ['Phím F và phím J', 'Phím A và phím S', 'Phím Q và phím P', 'Phím Z và phím M'], 0, 'Hai phím F và J có gờ nổi giúp định vị tay chuẩn mà không cần nhìn bàn phím.'],
          ["Khi muốn gõ chữ IN HOA cả một dòng tiêu đề, em bật phím nào trên bàn phím?",["Phím Backspace","Phím Esc","Phím Caps Lock","Phím Tab"],2,"Bật đèn Caps Lock sẽ chuyển toàn bộ chữ cái gõ ra thành chữ in hoa."]
        ]
      },
      {
        title: 'Sắp xếp đồ vật theo nhóm (Tổ chức thông tin)',
        description: 'Phân loại giúp tìm kiếm nhanh hơn.',
        questions: [
          ["Sắp xếp sách vở trên giá theo từng môn học (Toán, Tiếng Việt, Tiếng Anh...) giúp ích gì?",["Làm giá sách nặng hơn","Tìm kiếm quyển sách cần dùng nhanh hơn rất nhiều","Khó tìm sách hơn","Tốn nhiều sách hơn"],1,"Phân loại theo nhóm là nguyên lí cốt lõi của tổ chức thư mục trên máy tính."],
          ["Để tắt máy tính đúng cách, em nên làm gì?",["Đập mạnh vào bàn phím","Rút ngay dây điện khi máy đang chạy","Dùng lệnh Shut down trong hệ điều hành để máy tự tắt an toàn","Chỉ tắt màn hình"],2,"Dùng lệnh Shut down giúp lưu dữ liệu an toàn và bảo vệ linh kiện máy tính."]
        ]
      }
    ],
    hard: [
      {
        title: 'Chia nhỏ công việc thành các bước',
        description: 'Kĩ năng phân rã bài toán lớp 2.',
        questions: [
          ["Để cầu nâng mở cho thuyền qua an toàn khi có xe đang chạy, cần làm bước nào TRƯỚC khi nâng cầu?",["Nâng cầu ngay lập tức khi xe còn trên cầu","Hạ chắn, bật còi và chờ xe cuối cùng rời khỏi cầu","Mở chắn cho thêm xe vào","Tắt toàn bộ đèn báo"],1,"Kiểm tra cầu trống trước khi nâng là điều kiện an toàn bắt buộc."],
          ["Trong một quy trình gồm 3 bước: (1) Bật máy tính → (2) Mở phần mềm vẽ → (3) Vẽ tranh và lưu lại. Nếu bỏ qua bước (1) thì sao?",["Vẫn vẽ bình thường","Không thể thực hiện bước (2) và (3)","Tranh tự lưu vào giấy","Máy in tự vẽ"],1,"Các bước có tính phụ thuộc tuần tự chặt chẽ."]
        ]
      },
      {
        title: 'Nhận biết tệp và biểu tượng phần mềm',
        description: 'Làm quen với màn hình nền (Desktop).',
        questions: [
          ["Để mở một phần mềm có biểu tượng trên màn hình nền bằng chuột, em thường thực hiện thao tác nào?",["Nhấp 1 lần nút phải chuột rồi tắt máy","Nhấp đúp (nhấp nhanh 2 lần) nút trái chuột vào biểu tượng","Kéo chuột ra khỏi bàn","Nhấn phím Space"],1,"Nhấp đúp chuột trái là thao tác chuẩn để mở ứng dụng hoặc thư mục trên Desktop."],
          ["Thông tin cá nhân nào sau đây em KHÔNG nên tự ý chia sẻ với người lạ trên mạng?",["Tên một bộ phim hoạt hình","Tên môn học em thích","Tên một loài hoa đẹp","Địa chỉ nhà riêng, số điện thoại gia đình và mật khẩu"],3,"Bảo vệ thông tin cá nhân là nguyên tắc an toàn số hàng đầu."]
        ]
      }
    ]
  },
  3: {
    easy: [
      {
        title: 'Xử lí thông tin & Internet cơ bản',
        description: 'Hiểu quá trình tiếp nhận, xử lí và đưa ra quyết định.',
        questions: [
          ['Khi thấy trời kéo mây đen, em lấy áo mưa bỏ vào cặp. Trong tình huống này, "thấy mây đen" là gì?', ['Thông tin đầu vào', 'Kết quả đầu ra', 'Phần mềm máy tính', 'Thiết bị lưu trữ'], 0, 'Mắt nhìn thấy mây đen là tiếp nhận thông tin; não xử lí và ra quyết định mang áo mưa.'],
          ["Phần mềm nào dùng để truy cập và xem các trang web trên Internet?",["Phần mềm Paint","Trình duyệt web (Chrome, Edge, Firefox...)","Máy tính bỏ túi Calculator","Đồng hồ báo thức"],1,"Trình duyệt web (Web Browser) giúp mở và hiển thị các trang web."]
        ]
      },
      {
        title: 'Thư mục và cây thư mục',
        description: 'Quản lí tệp tin gọn gàng trong máy tính.',
        questions: [
          ["Trong máy tính, nơi chứa các tệp tin và các thư mục con khác gọi là gì?",["Màn hình nền","Chuột máy tính","Thư mục (Folder)","Thanh cuộn"],2,"Thư mục giống như ngăn tủ giúp sắp xếp tệp tin ngăn nắp theo chủ đề."],
          ["Một thư mục có thể chứa được bao nhiêu thư mục con bên trong?",["Chỉ chứa hình ảnh","Chỉ duy nhất 1 tệp","Không chứa được thư mục nào khác","Nhiều thư mục con và tệp tin"],3,"Cây thư mục cho phép phân cấp nhiều thư mục con bên trong nhau."]
        ]
      }
    ],
    medium: [
      {
        title: 'Soạn thảo & trình chiếu cơ bản',
        description: 'Tạo trang trình chiếu ngắn bằng PowerPoint.',
        questions: [
          ["Phần mềm Microsoft PowerPoint thường được dùng để làm gì?",["Quét vi-rút máy tính","Chỉnh sửa âm thanh phòng thu","Tạo bài trình chiếu (slide) phục vụ thuyết trình","Lập trình mạch điện"],2,"PowerPoint là phần mềm trình chiếu phổ biến giúp tạo các trang chiếu sinh động."],
          ["Khi gõ tiếng Việt theo kiểu Telex, muốn gõ chữ \"ă\" em gõ tổ hợp phím nào?",["af","aa","as","aw"],3,"Quy tắc Telex: aw → ă, aa → â, ee → ê, oo → ô, ow → ơ, uw → ư."]
        ]
      },
      {
        title: 'Cấu trúc tuần tự & rẽ nhánh đơn giản',
        description: 'Thực hiện công việc theo điều kiện.',
        questions: [
          ['Cầu nâng chỉ nâng khi CÓ THUYỀN và CẦU TRỐNG. Nếu không có xe và cũng không có thuyền thì cầu làm gì?', ['Giữ nguyên trạng thái cầu thấp (không nâng)', 'Tự động nâng lên ngay', 'Nâng rồi hạ liên tục', 'Đóng chắn mãi mãi'], 0, 'Điều kiện AND yêu cầu cả hai vế cùng đúng; thiếu thuyền nên cầu giữ thấp.'],
          ['Để chèn hình ảnh minh họa vào trang trình chiếu PowerPoint, em chọn thẻ nào trên thanh công cụ?', ['Insert (Chèn)', 'Close', 'Delete', 'Shut down'], 0, 'Thẻ Insert chứa các lệnh chèn ảnh (Pictures), hình khối (Shapes), bảng biểu...']
        ]
      }
    ],
    hard: [
      {
        title: 'Đường dẫn thư mục & tìm kiếm an toàn',
        description: 'Đọc đường dẫn tệp và bảo vệ mật khẩu.',
        questions: [
          ["Cho đường dẫn: D:\\HocTap\\Toan\\BaiTap1.docx. Tệp \"BaiTap1.docx\" nằm trực tiếp trong thư mục nào?",["Ổ đĩa C","Thư mục HocTap","Thư mục Toan","Thư mục BaiTap1"],2,"Tên thư mục đứng ngay trước tên tệp là thư mục chứa trực tiếp tệp đó (Toan)."],
          ['Mật khẩu nào sau đây có độ an toàn cao nhất?', ['123456', '000000', 'DaoSangChe#2026!', 'abcdef'], 2, 'Mật khẩu mạnh kết hợp chữ hoa, chữ thường, chữ số và kí tự đặc biệt, dài từ 8 kí tự trở lên.']
        ]
      },
      {
        title: 'Kiểu gõ Telex & VNI',
        description: 'Thành thạo gõ dấu tiếng Việt trên máy tính.',
        questions: [
          ["Theo kiểu gõ Telex, để gõ từ \"tiếng\" (chữ ê + dấu sắc) em bấm dãy phím nào?",["tiengx","tiengf","tieengr","tieengs"],3,"Trong Telex: ee → ê và s → dấu sắc (f: huyền, r: hỏi, x: ngã)."],
          ["Phím tắt nào giúp sao chép (Copy) một đoạn văn bản đang được chọn?",["Ctrl + V","Ctrl + X","Ctrl + C","Ctrl + Z"],2,"Ctrl + C là Copy, Ctrl + V là Paste, Ctrl + X là Cut, Ctrl + Z là Undo."]
        ]
      }
    ]
  },
  4: {
    easy: [
      {
        title: 'Phần cứng và phần mềm máy tính',
        description: 'Phân biệt thiết bị vật lí và chương trình chạy trên máy.',
        questions: [
          ["Mục nào dưới đây là PHẦN MỀM máy tính?",["Thanh RAM và ổ cứng","Bàn phím và chuột","Màn hình máy tính","Hệ điều hành Windows và trình duyệt Chrome"],3,"Phần mềm là các chương trình, ứng dụng chạy bên trong máy tính (không cầm nắm trực tiếp được)."],
          ['Mục nào dưới đây là PHẦN CỨNG máy tính?', ['CPU, bàn phím, màn hình, máy in', 'Phần mềm Word', 'Trò chơi Scratch', 'Trình duyệt web'], 0, 'Phần cứng là các thiết bị, linh kiện vật lí có thể nhìn thấy và chạm vào.']
        ]
      },
      {
        title: 'Tìm kiếm thông tin trên Internet',
        description: 'Sử dụng máy tìm kiếm và từ khóa hiệu quả.',
        questions: [
          ['Để tìm thông tin nhanh và chính xác trên máy tìm kiếm (như Google), em nên nhập gì vào ô tìm kiếm?', ['Từ khóa ngắn gọn, đúng trọng tâm chủ đề cần tìm', 'Cả một trang sách dài', 'Chỉ một chữ cái duy nhất', 'Các kí hiệu ngẫu nhiên'], 0, 'Từ khóa chính xác giúp máy tìm kiếm trả về kết quả sát nhu cầu nhất.'],
          ["Phím tắt Ctrl + Z trong phần mềm soạn thảo có tác dụng gì?",["Đóng phần mềm","Lưu tệp tin","In tài liệu","Hoàn tác (quay lại thao tác vừa làm)"],3,"Ctrl + Z giúp hủy bỏ thao tác vừa thực hiện nếu em lỡ tay xóa nhầm."]
        ]
      }
    ],
    medium: [
      {
        title: 'Soạn thảo văn bản Microsoft Word',
        description: 'Định dạng phông chữ, cỡ chữ, căn lề và chèn ảnh.',
        questions: [
          ["Tổ hợp phím Ctrl + B trong soạn thảo văn bản có tác dụng gì?",["In nghiêng chữ","In đậm chữ (Bold)","Gạch chân chữ","Căn giữa đoạn văn"],1,"Ctrl + B (Bold) in đậm, Ctrl + I (Italic) in nghiêng, Ctrl + U (Underline) gạch chân."],
          ["Để lưu văn bản đang soạn thảo nhanh bằng bàn phím, em nhấn tổ hợp phím nào?",["Ctrl + A","Ctrl + P","Ctrl + S","Ctrl + F"],2,"Ctrl + S (Save) dùng để lưu tệp tin hiện tại."]
        ]
      },
      {
        title: 'Lập trình kéo thả Scratch cơ bản',
        description: 'Làm quen với nhân vật, sân khấu và khối lệnh sự kiện.',
        questions: [
          ["Trong Scratch, khối lệnh \"khi bấm vào lá cờ xanh\" thuộc nhóm lệnh nào?",["Cảm biến (Sensing)","Chuyển động (Motion)","Âm thanh (Sound)","Sự kiện (Events)"],3,"Khối lá cờ xanh thuộc nhóm Sự kiện dùng để khởi chạy chương trình."],
          ["Trong Scratch, khối lệnh \"di chuyển 10 bước\" thuộc nhóm lệnh nào?",["Hiển thị (Looks)","Chuyển động (Motion)","Điều khiển (Control)","Các phép toán (Operators)"],1,"Nhóm Chuyển động (màu xanh dương) điều khiển vị trí và hướng di chuyển của nhân vật."]
        ]
      }
    ],
    hard: [
      {
        title: 'Vòng lặp trong Scratch',
        description: 'Sử dụng khối lặp lại để vẽ hình và rút gọn mã.',
        questions: [
          ["Để nhân vật Scratch vẽ một hình vuông cạnh 100 bước, ta dùng vòng lặp \"lặp lại 4 lần\" chứa hai lệnh nào bên trong?",["Chỉ xoay 90 độ","Di chuyển 100 bước và Xoay phải 45 độ","Di chuyển 10 bước và Xoay 180 độ","Di chuyển 100 bước và Xoay phải 90 độ"],3,"Hình vuông có 4 cạnh bằng nhau và 4 góc vuông 90° nên lặp 4 lần (đi 100 bước + xoay 90°)."],
          ["Tôn trọng bản quyền phần mềm và tác phẩm số nghĩa là gì?",["Tự ý sao chép bài của người khác rồi ghi tên mình","Chỉ sử dụng phần mềm có bản quyền/miễn phí hợp pháp và ghi nguồn khi trích dẫn","Dùng phần mềm bẻ khóa không rõ nguồn gốc","Xóa tên tác giả gốc"],1,"Tôn trọng quyền tác giả là đạo đức cơ bản của công dân số."]
        ]
      },
      {
        title: 'Tư duy tối ưu hóa thao tác',
        description: 'Phân biệt Copy và Cut, quản lí tệp tin.',
        questions: [
          ["Sự khác nhau giữa lệnh Copy (Ctrl + C) và Cut (Ctrl + X) khi di chuyển tệp tin là gì?",["Hai lệnh giống hệt nhau","Cả hai đều xóa vĩnh viễn tệp","Copy xóa bản gốc, Cut giữ bản gốc","Copy giữ lại bản gốc và tạo bản sao mới; Cut di chuyển bản gốc sang vị trí mới"],3,"Copy dùng để nhân bản, còn Cut dùng để di chuyển đối tượng sang nơi khác."],
          ["Có 14 chiếc thuyền chờ qua cầu nâng, mỗi lần nâng chỉ cho tối đa 3 chiếc đi qua. Ít nhất cần bao nhiêu lần nâng cầu?",["4 lần","3 lần","6 lần","5 lần"],3,"14 : 3 = 4 dư 2 chiếc, nên cần thêm 1 lần nâng nữa là 5 lần."]
        ]
      }
    ]
  },
  5: {
    easy: [
      {
        title: 'Lập trình Scratch: Biến và phép toán',
        description: 'Sử dụng biến lưu điểm số và thực hiện phép tính.',
        questions: [
          ['Trong lập trình Scratch, "biến" (Variable) được dùng để làm gì?', ['Lưu trữ dữ liệu có thể thay đổi trong quá trình chạy chương trình (như điểm số, thời gian)', 'Đổi màu phông nền cố định', 'Tắt âm thanh loa', 'Xóa nhân vật'], 0, 'Biến đóng vai trò như chiếc hộp chứa giá trị (số hoặc chữ) có thể cập nhật liên tục.'],
          ['Trong Scratch, khối lệnh "nếu ... thì ..." thuộc nhóm lệnh nào?', ['Điều khiển (Control)', 'Chuyển động (Motion)', 'Âm thanh (Sound)', 'Hiển thị (Looks)'], 0, 'Cấu trúc rẽ nhánh "nếu ... thì ..." và vòng lặp đều nằm trong nhóm Điều khiển.']
        ]
      },
      {
        title: 'An toàn thông tin & thư điện tử',
        description: 'Nhận diện cấu trúc địa chỉ email và phòng tránh lừa đảo.',
        questions: [
          ["Kí tự nào bắt buộc phải có trong mọi địa chỉ thư điện tử (Email)?",["&","#","$","@"],3,"Địa chỉ email luôn có dạng ten_nguoi_dung@ten_mien (ví dụ: hocsinh@truong.edu.vn)."],
          ["Nếu nhận được email lạ thông báo \"Bạn trúng thưởng 100 triệu, hãy bấm vào đường link và nhập mật khẩu\", em nên làm gì?",["Trả lời kèm số điện thoại","Bấm ngay và nhập thông tin","Gửi tiếp cho tất cả bạn bè","Không bấm vào đường link, xóa hoặc báo cho người lớn vì đó là dấu hiệu lừa đảo"],3,"Email hứa hẹn trúng thưởng kèm link yêu cầu mật khẩu là chiêu thức lừa đảo (phishing) phổ biến."]
        ]
      }
    ],
    medium: [
      {
        title: 'Tọa độ sân khấu trong Scratch',
        description: 'Hiểu hệ trục tọa độ (x, y) trên sân khấu Scratch.',
        questions: [
          ['Tâm chính giữa sân khấu Scratch có tọa độ (x, y) là bao nhiêu?', ['(0, 0)', '(100, 100)', '(-240, 180)', '(1, 1)'], 0, 'Tâm sân khấu là gốc tọa độ (0, 0), với x từ -240 đến 240 và y từ -180 đến 180.'],
          ['Trong Scratch, khi tăng giá trị y của nhân vật (lệnh "thay đổi y một lượng 10"), nhân vật di chuyển về hướng nào?', ['Đi lên trên', 'Đi xuống dưới', 'Sang trái', 'Sang phải'], 0, 'Trục y hướng lên trên (dương) và xuống dưới (âm).']
        ]
      },
      {
        title: 'Cấu trúc rẽ nhánh đầy đủ (Nếu... thì... nếu không thì...)',
        description: 'Xử lí hai trường hợp đúng/sai trong chương trình.',
        questions: [
          ["Trong khối \"nếu điểm >= 5 thì nói Đạt, nếu không thì nói Cần cố gắng\", khi điểm = 4 nhân vật sẽ nói gì?",["Cần cố gắng","Đạt","Không nói gì","Nói cả hai câu"],0,"Vì 4 >= 5 là Sai nên chương trình thực hiện nhánh \"nếu không thì\": nói \"Cần cố gắng\"."],
          ["Để nhân vật Scratch đổi trang phục liên tục tạo cảm giác đang bước đi, ta thường dùng khối lệnh nào?",["Dừng lại tất cả","Chỉ đứng yên 1 trang phục","Ẩn nhân vật đi","Lặp lại kết hợp \"trang phục kế tiếp\" và \"đợi 0.2 giây\""],3,"Chuyển trang phục liên tục có khoảng trễ ngắn tạo hiệu ứng hoạt hình mượt mà."]
        ]
      }
    ],
    hard: [
      {
        title: 'Vòng lặp có điều kiện (Lặp lại cho đến khi)',
        description: 'Kiểm soát vòng lặp dừng đúng thời điểm.',
        questions: [
          ["Khối lệnh \"lặp lại cho đến khi <chạm cạnh>\" sẽ dừng lại khi nào?",["Chạy mãi không bao giờ dừng","Ngay khi nhân vật chạm vào mép sân khấu","Dừng ngay trước khi chạy","Sau đúng 1 bước"],1,"Vòng lặp repeat-until kiểm tra điều kiện và thoát vòng ngay khi điều kiện trở thành Đúng."],
          ["Trong Scratch, muốn vẽ một hình tam giác đều bằng vòng lặp 3 lần, nhân vật cần xoay góc ngoài bằng bao nhiêu độ sau mỗi cạnh?",["60 độ","120 độ","90 độ","45 độ"],1,"Tổng góc xoay khép kín là 360°; tam giác đều có 3 cạnh nên mỗi lần xoay 360° : 3 = 120°."]
        ]
      },
      {
        title: 'Gỡ lỗi chương trình (Debugging)',
        description: 'Tìm và sửa sai sót logic trong kịch bản.',
        questions: [
          ['Một trò chơi tính điểm quên đặt lệnh "đặt điểm thành 0" khi bấm lá cờ xanh. Lỗi gì sẽ xảy ra khi chơi ván thứ hai?', ['Điểm của ván cũ vẫn cộng dồn sang ván mới thay vì bắt đầu từ 0', 'Trò chơi không chạy được', 'Nhân vật biến mất', 'Màn hình tắt tối'], 0, 'Khởi tạo lại biến về giá trị ban đầu (reset state) khi bắt đầu phiên mới là nguyên tắc lập trình cực kì quan trọng.'],
          ["Để kiểm tra đồng thời CẢ HAI điều kiện A và B đều đúng trong Scratch, ta dùng khối phép toán nào?",["A + B","<A> hoặc <B> (or)","không phải <A> (not)","<A> và <B> (and)"],3,"Toán tử logic AND (\"và\") chỉ trả về Đúng khi tất cả các điều kiện thành phần đều Đúng."]
        ]
      }
    ]
  },
  6: {
    easy: [
      {
        title: 'Biểu diễn thông tin & đơn vị đo dữ liệu',
        description: 'Hiểu bit, byte, KB, MB, GB trong máy tính.',
        questions: [
          ["Máy tính biểu diễn mọi thông tin (số, chữ, ảnh, âm thanh) bên trong dưới dạng dãy kí hiệu nào?",["Các chữ cái A đến Z","Dãy bit gồm hai chữ số 0 và 1 (hệ nhị phân)","Hệ thập phân 0 đến 9","Các nốt nhạc"],1,"Bit (0 và 1) là đơn vị nhỏ nhất biểu diễn dữ liệu trong máy tính số."],
          ['1 Byte bằng bao nhiêu bit?', ['8 bit', '2 bit', '10 bit', '16 bit'], 0, 'Theo chuẩn quốc tế, 1 Byte = 8 bit.']
        ]
      },
      {
        title: 'Mạng máy tính và Internet',
        description: 'Khái niệm mạng LAN, thiết bị mạng và World Wide Web.',
        questions: [
          ["Mạng máy tính giúp người dùng thực hiện lợi ích chính nào?",["Làm máy tính nặng hơn","Chia sẻ dữ liệu, tài nguyên (máy in, tệp tin) và giao tiếp nhanh chóng","Ngắt kết nối giữa các máy","Chỉ dùng để tăng độ sáng màn hình"],1,"Kết nối mạng giúp trao đổi thông tin và dùng chung tài nguyên hiệu quả."],
          ["Thiết bị nào kết nối các máy tính trong nhà với mạng Internet không dây?",["Máy quét mã vạch","Chuột không dây","Bàn phím cơ","Bộ định tuyến không dây (Wi-Fi Router)"],3,"Wi-Fi Router phát sóng mạng không dây và định tuyến gói tin ra Internet."]
        ]
      }
    ],
    medium: [
      {
        title: 'Sơ đồ tư duy và tìm kiếm nâng cao',
        description: 'Tổ chức ý tưởng trực quan và tra cứu chính xác.',
        questions: [
          ["Khi tìm kiếm trên Google, đặt cụm từ trong dấu ngoặc kép (ví dụ: \"Đảo Sáng Chế\") có tác dụng gì?",["Chỉ tìm hình ảnh","Loại bỏ cụm từ đó","Tìm chính xác nguyên văn cụm từ đó theo đúng thứ tự","Dịch sang tiếng Anh"],2,"Dấu ngoặc kép ép máy tìm kiếm khớp chính xác cả cụm từ."],
          ["Đơn vị dung lượng nào lớn hơn trong các đơn vị sau: 1 KB, 1 MB, 1 GB, 1 Byte?",["1 KB","1 MB","1 GB","1 Byte"],2,"Thứ tự tăng dần: Byte < KB < MB < GB < TB (mỗi bậc gấp 1 024 lần)."]
        ]
      },
      {
        title: 'Thuật toán và sơ đồ khối (Flowchart)',
        description: 'Nhận biết hình khối biểu diễn thuật toán.',
        questions: [
          ["Trong sơ đồ khối mô tả thuật toán, hình thoi (◇) dùng để biểu diễn bước nào?",["Nhập/xuất dữ liệu","Bắt đầu hoặc kết thúc","Kiểm tra điều kiện (rẽ nhánh Đúng/Sai)","Phép gán xử lí"],2,"Hình thoi biểu diễn thao tác so sánh/kiểm tra điều kiện; hình chữ nhật là xử lí; hình ô-van là bắt đầu/kết thúc."],
          ["Ba cấu trúc điều khiển cơ bản cấu tạo nên mọi thuật toán là gì?",["Mở, lưu và in","Cộng, trừ và nhân","Tuần tự, rẽ nhánh và lặp","Trái, phải và giữa"],2,"Mọi chương trình máy tính đều được xây dựng từ 3 cấu trúc: tuần tự, rẽ nhánh và lặp."]
        ]
      }
    ],
    hard: [
      {
        title: 'Quy đổi đơn vị lưu trữ & nhị phân cơ bản',
        description: 'Tính dung lượng lưu trữ thực tế.',
        questions: [
          ["Một thẻ nhớ dung lượng 4 GB (lấy gần đúng 1 GB = 1 024 MB) có thể chứa tối đa khoảng bao nhiêu bức ảnh dung lượng 4 MB mỗi ảnh?",["Khoảng 256 bức ảnh","Khoảng 100 bức ảnh","Khoảng 4 096 bức ảnh","Khoảng 1 024 bức ảnh"],3,"4 GB = 4 × 1 024 MB; chia cho 4 MB/ảnh được 1 024 bức ảnh."],
          ['Trong hệ nhị phân, số thập phân 5 được biểu diễn là dãy bit nào?', ['101', '110', '100', '111'], 0, '5 = 1×2² + 0×2¹ + 1×2⁰ = 101₂.']
        ]
      },
      {
        title: 'An toàn không gian mạng lớp 6',
        description: 'Phòng chống bắt nạt mạng và phần mềm độc hại.',
        questions: [
          ["Hành vi nào sau đây giúp bảo vệ máy tính khỏi vi-rút và mã độc hiệu quả?",["Tải mọi tệp quảng cáo miễn phí trên mạng","Tắt tường lửa bảo vệ","Cập nhật hệ điều hành, cài phần mềm diệt vi-rút uy tín và không mở tệp đính kèm đáng ngờ","Dùng chung một mật khẩu đơn giản cho mọi tài khoản"],2,"Cập nhật phần mềm và cảnh giác với tệp lạ là tuyến phòng thủ tốt nhất."],
          ["Trong địa chỉ trang web \"https://example.edu.vn\", chữ \"s\" trong \"https\" biểu thị điều gì?",["Trang web chỉ có chữ","Trang web siêu chậm","Kết nối được mã hóa an toàn (Secure)","Trang web chỉ dùng ở trường học"],2,"HTTPS (Hypertext Transfer Protocol Secure) mã hóa dữ liệu trao đổi giữa trình duyệt và máy chủ."]
        ]
      }
    ]
  },
  7: {
    easy: [
      {
        title: 'Thiết bị vào – ra & hệ điều hành',
        description: 'Phân loại thiết bị nhập (Input) và thiết bị xuất (Output).',
        questions: [
          ["Nhóm thiết bị nào sau đây đều là thiết bị VÀO (Input)?",["Màn hình, chuột, máy in","Màn hình, máy in, loa","Loa, máy chiếu, tai nghe","Bàn phím, chuột, micro, máy quét (scanner)"],3,"Thiết bị vào đưa dữ liệu từ bên ngoài vào máy tính xử lí."],
          ['Phần mềm nào quản lí toàn bộ phần cứng và cung cấp môi trường cho các ứng dụng khác chạy?', ['Hệ điều hành (Windows, macOS, Linux, Android, iOS)', 'Phần mềm soạn thảo Word', 'Trò chơi điện tử', 'Trình xem ảnh'], 0, 'Hệ điều hành là phần mềm hệ thống trung tâm điều phối mọi tài nguyên máy tính.']
        ]
      },
      {
        title: 'Bảng tính điện tử (Excel / Sheets)',
        description: 'Làm quen với hàng, cột, địa chỉ ô và công thức.',
        questions: [
          ['Trong phần mềm bảng tính (Excel), mọi công thức tính toán đều phải bắt đầu bằng dấu nào?', ['Dấu bằng (=)', 'Dấu cộng (+)', 'Dấu chấm hỏi (?)', 'Dấu sao (*)'], 0, 'Dấu "=" báo hiệu cho bảng tính biết nội dung phía sau là một công thức cần tính toán.'],
          ["Địa chỉ của ô nằm ở cột C và hàng 5 trên trang tính được viết là gì?",["5C","C5","C-5","R5C"],1,"Địa chỉ ô viết tên cột trước, số hàng sau: C5."]
        ]
      }
    ],
    medium: [
      {
        title: 'Các hàm cơ bản trong bảng tính',
        description: 'Sử dụng SUM, AVERAGE, MAX, MIN.',
        questions: [
          ["Để tính tổng các giá trị từ ô B2 đến ô B10 trong Excel, công thức nào viết đúng?",["SUM(B2:B10)","=ADD(B2:B10)","=SUM(B2-B10)","=SUM(B2:B10)"],3,"Hàm tính tổng là =SUM(vùng_dữ_liệu), dùng dấu hai chấm (:) chỉ phạm vi liên tiếp."],
          ["Hàm =AVERAGE(A1:A5) dùng để tính giá trị nào?",["Đếm số ô trống","Số lớn nhất trong vùng","Số nhỏ nhất trong vùng","Trung bình cộng của các số trong vùng từ A1 đến A5"],3,"AVERAGE tính trung bình cộng các giá trị số trong vùng chỉ định."]
        ]
      },
      {
        title: 'Thuật toán tìm kiếm tuần tự & nhị phân',
        description: 'Hiểu điều kiện áp dụng tìm kiếm nhị phân.',
        questions: [
          ['Điều kiện BẮT BUỘC để có thể áp dụng thuật toán tìm kiếm nhị phân (Binary Search) trên một danh sách là gì?', ['Danh sách phải được sắp xếp theo thứ tự (tăng dần hoặc giảm dần)', 'Danh sách phải có đúng 10 phần tử', 'Các phần tử phải là số chẵn', 'Không cần điều kiện gì'], 0, 'Tìm kiếm nhị phân liên tục chia đôi phạm vi tìm kiếm nhờ tính chất đã được sắp xếp của danh sách.'],
          ["Khi tìm kiếm tuần tự một phần tử trong danh sách chưa sắp xếp gồm 20 phần tử, trường hợp xấu nhất cần tối đa bao nhiêu phép so sánh?",["2 phép so sánh","1 phép so sánh","5 phép so sánh","20 phép so sánh"],3,"Nếu phần tử ở cuối danh sách hoặc không tồn tại, phải duyệt qua hết cả 20 phần tử."]
        ]
      }
    ],
    hard: [
      {
        title: 'Thuật toán sắp xếp chọn & nổi bọt',
        description: 'Hiểu cơ chế hoán đổi phần tử khi sắp xếp.',
        questions: [
          ['Trong thuật toán sắp xếp nổi bọt (Bubble Sort) tăng dần, mỗi lượt so sánh ta so sánh cặp phần tử nào?', ['Hai phần tử đứng liền kề nhau và đổi chỗ nếu phần tử trước lớn hơn phần tử sau', 'Chỉ so sánh phần tử đầu và cuối', 'Chọn ngẫu nhiên hai phần tử', 'Xóa phần tử lớn nhất'], 0, 'Sắp xếp nổi bọt so sánh từng cặp liền kề, đẩy dần giá trị lớn nhất về cuối dãy.'],
          ['Với danh sách đã sắp xếp gồm 16 phần tử, tìm kiếm nhị phân cần tối đa khoảng bao nhiêu bước chia đôi để tìm một giá trị?', ['4 – 5 bước (vì 2⁴ = 16)', '16 bước', '32 bước', '8 bước'], 0, 'Mỗi bước giảm một nửa không gian tìm kiếm: 16 → 8 → 4 → 2 → 1 (tối đa log₂(16)+1 bước).']
        ]
      },
      {
        title: 'Sao chép công thức & phần mở rộng tệp',
        description: 'Địa chỉ tương đối trong bảng tính và nhận diện định dạng tệp.',
        questions: [
          ["Ô C1 chứa công thức =A1+B1. Khi sao chép công thức từ ô C1 xuống ô C2, công thức tại C2 tự động đổi thành gì?",["=B2+C2","=A1+B1","=A2+B2","=A1+B2"],2,"Địa chỉ tương đối tự động tịnh tiến theo hàng khi sao chép xuống dưới 1 hàng."],
          ["Phần mở rộng tệp nào thường là tệp trang tính Microsoft Excel?",[".jpg",".mp3",".xlsx",".mp4"],2,".xlsx là Excel, .mp3 là âm thanh, .jpg là ảnh, .mp4 là video."]
        ]
      }
    ]
  },
  8: {
    easy: [
      {
        title: 'Lịch sử máy tính & dữ liệu số',
        description: 'Các thế hệ máy tính và đặc điểm thông tin trong môi trường số.',
        questions: [
          ['Linh kiện điện tử nào tạo bước ngoặt giúp máy tính trở nên nhỏ gọn, nhanh và phổ biến như ngày nay?', ['Mạch tích hợp (IC / Vi xử lí)', 'Bóng đèn chân không khổng lồ', 'Bánh răng cơ khí', 'Thẻ đục lỗ bằng giấy'], 0, 'Vi mạch tích hợp chứa hàng triệu đến hàng tỉ bóng bán dẫn trên một con chip nhỏ.'],
          ['Độ tin cậy của thông tin tìm được trên Internet cần được đánh giá dựa trên tiêu chí nào?', ['Nguồn phát hành uy tín, tác giả rõ ràng, có thể kiểm chứng và cập nhật mới', 'Số lượng màu sắc sặc sỡ của trang web', 'Tiêu đề càng giật gân càng đáng tin', 'Số lượt bình luận ngẫu nhiên'], 0, 'Luôn kiểm chứng chéo từ nguồn chính thống, khoa học trước khi tin và chia sẻ.']
        ]
      },
      {
        title: 'Địa chỉ tuyệt đối trong bảng tính',
        description: 'Cố định hàng, cột bằng kí hiệu $ trong Excel.',
        questions: [
          ["Trong Excel, kí hiệu nào đặt trước tên cột và số hàng để tạo địa chỉ TUYỆT ĐỐI (không đổi khi sao chép)?",["Dấu thăng (#)","Dấu phần trăm (%)","Dấu đô la ($), ví dụ $B$1","Dấu hỏi (?)"],2,"Địa chỉ $B$1 cố định cả cột B và hàng 1 khi sao chép công thức đi nơi khác."],
          ["Tính năng Lọc dữ liệu (Filter) trong bảng tính dùng để làm gì?",["Vẽ biểu đồ tròn","Xóa vĩnh viễn toàn bộ bảng","Đổi cỡ chữ tiêu đề","Chỉ hiển thị các hàng thỏa mãn một hoặc nhiều tiêu chuẩn đặt ra"],3,"Lọc giúp trích xuất nhanh các bản ghi đúng điều kiện mà không làm mất dữ liệu gốc."]
        ]
      }
    ],
    medium: [
      {
        title: 'Lập trình trực quan: Biểu thức logic & hàm',
        description: 'Tư duy lập trình cấu trúc lớp 8.',
        questions: [
          ["Trong lập trình, giá trị của biểu thức logic \"(5 > 3) AND (2 > 7)\" là gì?",["Đúng (True)","Sai (False)","5","10"],1,"5 > 3 là Đúng, nhưng 2 > 7 là Sai. Đúng AND Sai cho kết quả Sai (False)."],
          ['Giá trị của biểu thức logic "(5 > 3) OR (2 > 7)" là gì?', ['Đúng (True)', 'Sai (False)', '0', '3'], 0, 'Toán tử OR chỉ cần ít nhất một vế Đúng là kết quả Đúng (True).']
        ]
      },
      {
        title: 'Sắp xếp & trực quan hóa dữ liệu',
        description: 'Chọn đúng loại biểu đồ trong bảng tính.',
        questions: [
          ["Loại biểu đồ nào phù hợp nhất để thể hiện tỉ lệ phần trăm cơ cấu các thành phần trong một tổng thể 100%?",["Biểu đồ phân tán","Biểu đồ hình tròn (Pie chart)","Bảng văn bản thuần","Sơ đồ mạng"],1,"Biểu đồ tròn biểu diễn trực quan tỉ trọng từng phần trên tổng 100%."],
          ["Loại biểu đồ nào thích hợp nhất để theo dõi xu hướng tăng giảm của nhiệt độ theo từng tháng trong năm?",["Danh sách gạch đầu dòng","Biểu đồ tròn","Biểu đồ đường (Line chart)","Hình vuông"],2,"Biểu đồ đường thể hiện rõ nét sự biến thiên liên tục theo thời gian."]
        ]
      }
    ],
    hard: [
      {
        title: 'Kiểm thử và sửa lỗi thuật toán',
        description: 'Phân biệt lỗi cú pháp và lỗi logic.',
        questions: [
          ["Chương trình chạy hoàn chỉnh không báo lỗi nhưng tính ra diện tích hình chữ nhật bằng 2×(dài+rộng) thay vì dài×rộng. Đó là loại lỗi nào?",["Lỗi phần cứng","Lỗi logic (lỗi thuật toán)","Lỗi mất mạng","Lỗi phông chữ"],1,"Chương trình viết đúng cú pháp nhưng công thức sai yêu cầu bài toán là lỗi logic."],
          ["Trong bảng tính, ô D2 có công thức =B2*$C$1. Khi sao chép xuống ô D5, công thức tại D5 là gì?",["=B5*$C$5","=B2*$C$4","=B5*$C$1","=B2*$C$1"],2,"B2 là địa chỉ tương đối đổi thành B5, còn $C$1 là địa chỉ tuyệt đối giữ nguyên."]
        ]
      },
      {
        title: 'Đạo đức số & bảo mật tài khoản',
        description: 'Ứng xử văn minh và bảo vệ dữ liệu cá nhân.',
        questions: [
          ["Xác thực hai yếu tố (2FA) giúp tăng bảo mật tài khoản bằng cách nào?",["Tự động công khai mật khẩu","Bỏ qua hoàn toàn mật khẩu","Cho phép ai cũng đăng nhập được","Yêu cầu thêm một lớp xác minh thứ hai (như mã OTP) ngoài mật khẩu"],3,"Ngay cả khi lộ mật khẩu, kẻ xấu vẫn không thể đăng nhập nếu thiếu mã xác thực thứ hai."],
          ["Khi viết chương trình có vòng lặp `while (x > 0)` mà bên trong thân vòng lặp quên giảm giá trị x (với x ban đầu = 5), điều gì sẽ xảy ra?",["Vòng lặp không chạy lần nào","Vòng lặp chạy đúng 5 lần","Vòng lặp vô hạn (chương trình bị treo không dừng)","x tự động biến thành 0"],2,"Điều kiện x > 0 luôn đúng mãi mãi dẫn đến vòng lặp vô hạn (infinite loop)."]
        ]
      }
    ]
  },
  9: {
    easy: [
      {
        title: 'Thế giới kĩ thuật số & thiết bị có gắn bộ xử lí',
        description: 'Nhận biết ứng dụng bộ xử lí trong đời sống hiện đại.',
        questions: [
          ["Thiết bị gia dụng thông minh nào sau đây có gắn bộ xử lí thông tin bên trong?",["Cây thước gỗ","Cái chổi tre truyền thống","Chiếc nồi đất nung","Máy giặt tự động, lò vi sóng điện tử, rô-bốt hút bụi"],3,"Bộ vi xử lí nhúng giúp các thiết bị gia dụng tự động cảm biến và điều khiển chu trình làm việc."],
          ["Khả năng nào là điểm mạnh vượt trội của máy tính so với con người?",["Tự có tình cảm yêu thương","Cảm thụ sâu sắc nghệ thuật và đạo đức","Tính toán tốc độ cực nhanh, chính xác và lưu trữ lượng dữ liệu khổng lồ bền bỉ","Hoạt động không cần điện năng"],2,"Máy tính vượt trội về tốc độ xử lí, độ chính xác lặp lại và dung lượng lưu trữ."]
        ]
      },
      {
        title: 'Hàm điều kiện IF, COUNTIF, SUMIF trong bảng tính',
        description: 'Xử lí dữ liệu bảng tính nâng cao lớp 9.',
        questions: [
          ["Hàm =COUNTIF(B2:B20, \">=8\") trong bảng tính dùng để làm gì?",["Tính tổng các số nhỏ hơn 8","Đếm số ô trong vùng B2:B20 có giá trị lớn hơn hoặc bằng 8","Tìm giá trị trung bình","Xóa các ô nhỏ hơn 8"],1,"COUNTIF(vùng, điều_kiện) đếm số ô thỏa mãn điều kiện cho trước."],
          ["Hàm =IF(C2>=5, \"Đạt\", \"Chưa đạt\") sẽ trả về kết quả gì nếu ô C2 có giá trị là 7?",["7","Chưa đạt","Đạt","5"],2,"Vì 7 >= 5 là Đúng nên hàm IF trả về nhánh thứ nhất: \"Đạt\"."]
        ]
      }
    ],
    medium: [
      {
        title: 'Hàm SUMIF & quản lí tài chính cá nhân',
        description: 'Tổng hợp dữ liệu theo điều kiện trong Excel.',
        questions: [
          ["Cú pháp đúng của hàm SUMIF để tính tổng cột tiền C2:C10 chỉ cho các mục có loại là \"Sách\" ở cột A2:A10 là?",["=SUMIF(C2:C10, \"Sách\")","=SUMIF(A2:A10, \"Sách\", C2:C10)","=COUNTIF(A2:A10, \"Sách\", C2:C10)","=SUM(A2:A10, \"Sách\")"],1,"SUMIF(vùng_điều_kiện, điều_kiện, vùng_tính_tổng) cộng đúng các dòng khớp điều kiện."],
          ["Phần mềm mô phỏng (như PhET mô phỏng mạch điện, thí nghiệm hóa học) mang lại lợi ích nào?",["Chỉ để chơi giải trí","Thay thế hoàn toàn việc học kiến thức","Cho phép thử nghiệm an toàn, trực quan, tiết kiệm chi phí và dễ quan sát hiện tượng khó thấy","Làm tăng nguy cơ cháy nổ"],2,"Mô phỏng trực quan hóa các quá trình vật lí, hóa học, sinh học một cách an toàn và sinh động."]
        ]
      },
      {
        title: 'Trí tuệ nhân tạo (AI) & Internet vạn vật (IoT)',
        description: 'Hiểu các xu hướng công nghệ cốt lõi thời đại 4.0.',
        questions: [
          ["Thuật ngữ IoT (Internet of Things – Internet vạn vật) dùng để chỉ điều gì?",["Tên một trình duyệt web","Một phần mềm gõ văn bản","Một loại dây cáp mạng cũ","Hệ thống các thiết bị vật lí gắn cảm biến kết nối mạng để thu thập và trao đổi dữ liệu tự động"],3,"IoT kết nối đèn thông minh, cảm biến nông nghiệp, đồng hồ sức khỏe... vào hệ sinh thái mạng."],
          ["Ứng dụng nào sau đây là ví dụ điển hình của Trí tuệ nhân tạo (AI)?",["Bóng đèn sợi đốt cơ bản","Cái kéo cắt giấy","Nhận diện khuôn mặt, dịch thuật tự động, trợ lí ảo thông minh","Bảng đen phấn trắng"],2,"AI có khả năng học từ dữ liệu để nhận dạng giọng nói, hình ảnh và xử lí ngôn ngữ tự nhiên."]
        ]
      }
    ],
    hard: [
      {
        title: 'Pháp luật, bản quyền & an toàn mạng nâng cao',
        description: 'Trách nhiệm pháp lí khi tham gia không gian mạng.',
        questions: [
          ["Hành vi đăng tải thông tin sai sự thật, bôi nhọ danh dự người khác trên mạng xã hội có hậu quả gì?",["Hoàn toàn không chịu trách nhiệm vì trên mạng là ảo","Vi phạm pháp luật (Luật An ninh mạng), có thể bị xử phạt hành chính hoặc truy cứu trách nhiệm","Chỉ là trò đùa vô hại","Được pháp luật khuyến khích"],1,"Không gian mạng không phải nơi vô pháp; mọi cá nhân đều phải chịu trách nhiệm trước pháp luật về phát ngôn của mình."],
          ['Trong một bài toán lập trình, tại sao cần tách dữ liệu của từng môn học vào các mô-đun độc lập và kiểm tra chặt khóa lọc (subjectId, grade, difficulty)?', ['Để tránh rò rỉ dữ liệu chéo, dễ bảo trì, mở rộng và đảm bảo đúng ngữ cảnh hiển thị', 'Để làm mã nguồn dài hơn', 'Để trộn lẫn câu hỏi các môn vào nhau', 'Để bỏ qua bước kiểm thử'], 0, 'Tách biệt mô-đun và lọc chặt theo khóa là nguyên tắc thiết kế phần mềm sạch (separation of concerns).']
        ]
      },
      {
        title: 'Thuật toán xáo trộn Fisher–Yates & định hướng nghề Tin học',
        description: 'Tư duy khoa học máy tính lớp 9.',
        questions: [
          ["Mục đích chính của thuật toán xáo trộn Fisher–Yates trong lập trình trò chơi trắc nghiệm là gì?",["Luôn giữ nguyên vị trí đầu tiên","Sắp xếp danh sách theo thứ tự bảng chữ cái","Xóa một nửa số câu hỏi","Sắp xếp ngẫu nhiên đều mọi phần tử trong danh sách mà không lặp lại phần tử trong cùng một lượt chơi"],3,"Fisher–Yates chạy trong thời gian O(n) và đảm bảo mọi hoán vị có xác suất xuất hiện công bằng như nhau."],
          ["Nhóm ngành nghề nào thuộc lĩnh vực Công nghệ thông tin và Khoa học máy tính?",["Phi công thương mại thuần túy","Bác sĩ nha khoa","Kĩ sư phần mềm, chuyên gia an ninh mạng, nhà khoa học dữ liệu, quản trị hệ thống","Đầu bếp bánh ngọt"],2,"Ngành Tin học mở ra nhiều hướng nghề nghiệp từ phát triển phần mềm, AI, dữ liệu đến bảo mật hệ thống."]
        ]
      }
    ]
  }
}

const built = buildSubjectBank('tin_hoc', tinHocData)

export const tinHocLessons = built.lessons
export const tinHocQuestions = built.questions
