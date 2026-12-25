import {
  buildSubjectBank,
  makeLessonId,
  makeQuestionId,
  type DifficultyId,
  type Grade,
  type Question,
  type SubjectCurriculumData
} from '../types'

const toanData: SubjectCurriculumData = {
  1: {
    easy: [
      {
        title: 'Phép cộng trong phạm vi 10',
        description: 'Làm quen cộng các số tự nhiên từ 1 đến 10.',
        questions: [
          ['3 + 4 bằng bao nhiêu?', ['6', '7', '8', '5'], 1, 'Đếm thêm 4 đơn vị từ 3 ta được 7.'],
          ['5 + 2 bằng bao nhiêu?', ['7', '6', '8', '9'], 0, '5 thêm 2 bằng 7.']
        ]
      },
      {
        title: 'Phép trừ & so sánh số đến 10',
        description: 'Trừ trong phạm vi 10 và so sánh lớn hơn, bé hơn.',
        questions: [
          ['9 - 4 bằng bao nhiêu?', ['4', '6', '5', '3'], 2, '9 bớt đi 4 còn 5.'],
          ['Số nào lớn nhất trong các số: 4, 9, 6, 2?', ['4', '6', '9', '2'], 2, 'Trong dãy 0 đến 10, số 9 lớn hơn 2, 4 và 6.']
        ]
      }
    ],
    medium: [
      {
        title: 'Cộng trừ trong phạm vi 20',
        description: 'Tính nhẩm phép cộng và phép trừ không nhớ đến 20.',
        questions: [
          ['12 + 5 bằng bao nhiêu?', ['16', '17', '18', '15'], 1, '12 + 5 = 10 + (2 + 5) = 17.'],
          ['18 - 6 bằng bao nhiêu?', ['11', '13', '12', '14'], 2, '8 - 6 = 2 nên 18 - 6 = 12.']
        ]
      },
      {
        title: 'Toán có lời văn lớp 1',
        description: 'Giải bài toán thêm, bớt một bước.',
        questions: [
          ['Lan có 7 bông hoa, mẹ cho thêm 6 bông. Lan có tất cả bao nhiêu bông hoa?', ['12', '13', '14', '11'], 1, 'Tổng số hoa là 7 + 6 = 13 bông.'],
          ['Trên cành có 15 con chim, bay đi 5 con. Trên cành còn mấy con chim?', ['9', '11', '10', '8'], 2, 'Số chim còn lại là 15 - 5 = 10 con.']
        ]
      }
    ],
    hard: [
      {
        title: 'Tìm số còn thiếu',
        description: 'Suy luận tìm số hạng hoặc số trừ chưa biết.',
        questions: [
          ['Điền số thích hợp vào chỗ trống: ? + 6 = 14', ['7', '8', '9', '6'], 1, 'Vì 8 + 6 = 14 nên số cần điền là 8.'],
          ['Điền số thích hợp vào chỗ trống: 17 - ? = 9', ['7', '9', '8', '6'], 2, 'Vì 17 - 8 = 9 nên số cần điền là 8.']
        ]
      },
      {
        title: 'Độ dài & hình học cơ bản',
        description: 'Đo độ dài xăng-ti-mét và nhận biết hình phẳng.',
        questions: [
          ['Băng giấy dài 14 cm, cắt bỏ đi 5 cm rồi nối thêm 3 cm. Băng giấy lúc này dài mấy cm?', ['11 cm', '12 cm', '13 cm', '10 cm'], 1, '14 - 5 = 9 cm, sau đó 9 + 3 = 12 cm.'],
          ['Hình tam giác có bao nhiêu cạnh và bao nhiêu đỉnh?', ['3 cạnh, 3 đỉnh', '4 cạnh, 4 đỉnh', '3 cạnh, 4 đỉnh', '2 cạnh, 3 đỉnh'], 0, 'Mỗi hình tam giác luôn có 3 cạnh và 3 đỉnh.']
        ]
      }
    ]
  },
  2: {
    easy: [
      {
        title: 'Phép cộng có nhớ phạm vi 100',
        description: 'Cộng hai số có hai chữ số.',
        questions: [
          ['28 + 15 bằng bao nhiêu?', ['42', '43', '33', '44'], 1, '8 + 5 = 13 viết 3 nhớ 1; 2 + 1 + 1 = 4, kết quả 43.'],
          ['46 + 27 bằng bao nhiêu?', ['73', '63', '72', '74'], 0, '6 + 7 = 13 viết 3 nhớ 1; 4 + 2 + 1 = 7, kết quả 73.']
        ]
      },
      {
        title: 'Bảng nhân 2 và bảng nhân 5',
        description: 'Ghi nhớ và áp dụng phép nhân cơ bản.',
        questions: [
          ['5 × 6 bằng bao nhiêu?', ['25', '35', '30', '20'], 2, 'Theo bảng nhân 5: 5 × 6 = 30.'],
          ['2 × 9 bằng bao nhiêu?', ['16', '18', '20', '14'], 1, 'Theo bảng nhân 2: 2 × 9 = 18.']
        ]
      }
    ],
    medium: [
      {
        title: 'Phép trừ có nhớ & phép chia',
        description: 'Trừ có nhớ trong phạm vi 100 và chia cho 2, 5.',
        questions: [
          ['62 - 28 bằng bao nhiêu?', ['34', '36', '44', '32'], 0, '12 - 8 = 4 nhớ 1; 6 - 3 = 3, kết quả 34.'],
          ['Có 35 cái bánh chia đều vào 5 hộp. Mỗi hộp có mấy cái bánh?', ['6', '8', '7', '5'], 2, '35 : 5 = 7 cái bánh mỗi hộp.']
        ]
      },
      {
        title: 'Xem đồng hồ & đơn vị đo',
        description: 'Đổi đơn vị độ dài dm, cm và xem giờ.',
        questions: [
          ['3 dm 5 cm bằng bao nhiêu cm?', ['30 cm', '35 cm', '53 cm', '8 cm'], 1, '1 dm = 10 cm nên 3 dm 5 cm = 30 + 5 = 35 cm.'],
          ['Đồng hồ chỉ kim ngắn ở số 4, kim dài ở số 6 là mấy giờ?', ['4 giờ 30 phút', '6 giờ 20 phút', '4 giờ 6 phút', '3 giờ 30 phút'], 0, 'Kim dài chỉ số 6 tương ứng 30 phút, vậy là 4 giờ 30 phút.']
        ]
      }
    ],
    hard: [
      {
        title: 'Bài toán nhiều hơn, ít hơn',
        description: 'Giải toán có lời văn hai bước lớp 2.',
        questions: [
          ['Bao gạo thứ nhất nặng 24 kg, bao thứ hai nhẹ hơn bao thứ nhất 7 kg. Cả hai bao nặng mấy kg?', ['31 kg', '41 kg', '39 kg', '42 kg'], 1, 'Bao thứ hai nặng 24 - 7 = 17 kg. Cả hai bao nặng 24 + 17 = 41 kg.'],
          ['Một đường gấp khúc gồm 3 đoạn dài 12 cm, 18 cm và 1 dm. Độ dài đường gấp khúc là bao nhiêu cm?', ['31 cm', '40 cm', '39 cm', '42 cm'], 1, 'Đổi 1 dm = 10 cm. Tổng độ dài là 12 + 18 + 10 = 40 cm.']
        ]
      },
      {
        title: 'Tư duy dãy số lớp 2',
        description: 'Tìm quy luật dãy số tăng đều.',
        questions: [
          ['Số tiếp theo của dãy 5, 10, 15, 20, ... là số nào?', ['22', '24', '25', '30'], 2, 'Mỗi số tăng thêm 5 đơn vị nên 20 + 5 = 25.'],
          ['Tìm số lớn nhất có hai chữ số mà tổng hai chữ số bằng 10?', ['91', '82', '90', '73'], 0, 'Để số lớn nhất, chữ số hàng chục là 9, suy ra hàng đơn vị là 10 - 9 = 1, được 91.']
        ]
      }
    ]
  },
  3: {
    easy: [
      {
        title: 'Bảng nhân và chia 6, 7, 8, 9',
        description: 'Củng cố bảng cửu chương nâng cao.',
        questions: [
          ['7 × 8 bằng bao nhiêu?', ['54', '56', '64', '48'], 1, 'Theo bảng nhân 7: 7 × 8 = 56.'],
          ['72 : 9 bằng bao nhiêu?', ['7', '9', '8', '6'], 2, 'Vì 9 × 8 = 72 nên 72 : 9 = 8.']
        ]
      },
      {
        title: 'Cộng trừ số có ba chữ số',
        description: 'Tính toán trong phạm vi 1 000.',
        questions: [
          ['345 + 214 bằng bao nhiêu?', ['559', '549', '569', '558'], 0, '300+200=500, 40+10=50, 5+4=9, tổng là 559.'],
          ['860 - 420 bằng bao nhiêu?', ['430', '440', '450', '340'], 1, '860 - 420 = 440.']
        ]
      }
    ],
    medium: [
      {
        title: 'Thứ tự thực hiện phép tính',
        description: 'Tính giá trị biểu thức có nhân chia và ngoặc.',
        questions: [
          ['Giá trị của biểu thức 24 + 6 × 5 là bao nhiêu?', ['150', '54', '60', '48'], 1, 'Thực hiện nhân trước: 6 × 5 = 30, sau đó 24 + 30 = 54.'],
          ['Giá trị của biểu thức (45 - 15) : 5 là bao nhiêu?', ['42', '6', '8', '5'], 1, 'Tính trong ngoặc trước: 45 - 15 = 30, rồi 30 : 5 = 6.']
        ]
      },
      {
        title: 'Chu vi hình chữ nhật & hình vuông',
        description: 'Vận dụng công thức tính chu vi cơ bản.',
        questions: [
          ['Hình chữ nhật có chiều dài 12 cm, chiều rộng 8 cm. Chu vi hình chữ nhật là bao nhiêu?', ['20 cm', '40 cm', '96 cm', '32 cm'], 1, 'Chu vi = (12 + 8) × 2 = 40 cm.'],
          ['Hình vuông có cạnh 9 cm. Chu vi hình vuông là bao nhiêu?', ['18 cm', '81 cm', '36 cm', '27 cm'], 2, 'Chu vi hình vuông = 9 × 4 = 36 cm.']
        ]
      }
    ],
    hard: [
      {
        title: 'Phép chia có dư & gấp nhiều lần',
        description: 'Giải bài toán thực tế có dư và so sánh gấp lần.',
        questions: [
          ['Có 50 lít dầu rót vào các can loại 6 lít. Cần ít nhất bao nhiêu can để chứa hết số dầu?', ['8 can', '9 can', '7 can', '10 can'], 1, '50 : 6 = 8 dư 2 lít, nên cần thêm 1 can nữa là 9 can.'],
          ['Tuổi con là 8 tuổi, tuổi mẹ gấp 4 lần tuổi con. Mẹ hơn con bao nhiêu tuổi?', ['32 tuổi', '24 tuổi', '28 tuổi', '20 tuổi'], 1, 'Tuổi mẹ là 8 × 4 = 32 tuổi. Mẹ hơn con 32 - 8 = 24 tuổi.']
        ]
      },
      {
        title: 'Diện tích hình chữ nhật lớp 3',
        description: 'Tính diện tích từ chu vi và cạnh cho trước.',
        questions: [
          ['Một hình vuông có chu vi 28 cm. Diện tích hình vuông đó là bao nhiêu cm²?', ['49 cm²', '56 cm²', '36 cm²', '64 cm²'], 0, 'Cạnh hình vuông là 28 : 4 = 7 cm. Diện tích là 7 × 7 = 49 cm².'],
          ['Hình chữ nhật có nửa chu vi 15 cm, chiều dài 9 cm. Diện tích hình đó là bao nhiêu cm²?', ['54 cm²', '60 cm²', '45 cm²', '64 cm²'], 0, 'Chiều rộng là 15 - 9 = 6 cm. Diện tích là 9 × 6 = 54 cm².']
        ]
      }
    ]
  },
  4: {
    easy: [
      {
        title: 'Phân số cơ bản',
        description: 'Nhận biết, rút gọn và so sánh phân số.',
        questions: [
          ['Rút gọn phân số 12/18 đến tối giản ta được phân số nào?', ['3/4', '2/3', '4/6', '6/9'], 1, 'Chia cả tử và mẫu cho 6: 12/18 = 2/3.'],
          ['Trong các phân số sau, phân số nào lớn hơn 1?', ['5/7', '4/4', '9/8', '3/5'], 2, 'Phân số có tử số lớn hơn mẫu số thì lớn hơn 1: 9/8 > 1.']
        ]
      },
      {
        title: 'Trung bình cộng & dấu hiệu chia hết',
        description: 'Tìm trung bình cộng và nhận biết chia hết cho 2, 3, 5, 9.',
        questions: [
          ['Trung bình cộng của ba số 12, 18 và 24 là bao nhiêu?', ['16', '18', '20', '17'], 1, '(12 + 18 + 24) : 3 = 54 : 3 = 18.'],
          ['Số nào sau đây chia hết cho cả 2 và 5?', ['245', '312', '480', '505'], 2, 'Số chia hết cho cả 2 và 5 có chữ số tận cùng là 0: 480.']
        ]
      }
    ],
    medium: [
      {
        title: 'Phép tính với phân số',
        description: 'Cộng, trừ, nhân, chia hai phân số.',
        questions: [
          ['Tính tổng 2/3 + 1/6 bằng bao nhiêu?', ['3/9', '5/6', '3/6', '4/6'], 1, 'Quy đồng: 2/3 = 4/6, suy ra 4/6 + 1/6 = 5/6.'],
          ['Tính 3/4 × 8/9 rồi rút gọn được kết quả nào?', ['2/3', '1/2', '3/4', '5/6'], 0, '(3 × 8)/(4 × 9) = 24/36 = 2/3.']
        ]
      },
      {
        title: 'Tìm hai số khi biết tổng và hiệu',
        description: 'Giải dạng toán điển hình lớp 4.',
        questions: [
          ['Tổng của hai số là 50, hiệu của chúng là 10. Số lớn là bao nhiêu?', ['20', '25', '30', '35'], 2, 'Số lớn = (Tổng + Hiệu) : 2 = (50 + 10) : 2 = 30.'],
          ['Hai lớp trồng được 64 cây, lớp 4A trồng ít hơn lớp 4B là 8 cây. Lớp 4A trồng bao nhiêu cây?', ['28 cây', '36 cây', '30 cây', '26 cây'], 0, 'Số cây lớp 4A = (64 - 8) : 2 = 28 cây.']
        ]
      }
    ],
    hard: [
      {
        title: 'Diện tích hình thoi & hình bình hành',
        description: 'Tính diện tích các hình tứ giác đặc biệt.',
        questions: [
          ['Hình thoi có độ dài hai đường chéo là 14 cm và 10 cm. Diện tích hình thoi là bao nhiêu?', ['140 cm²', '70 cm²', '48 cm²', '80 cm²'], 1, 'Diện tích hình thoi = (14 × 10) : 2 = 70 cm².'],
          ['Hình bình hành có đáy 15 cm, chiều cao bằng 2/3 độ dài đáy. Diện tích hình bình hành là?', ['150 cm²', '100 cm²', '75 cm²', '180 cm²'], 0, 'Chiều cao = 15 × 2/3 = 10 cm. Diện tích = 15 × 10 = 150 cm².']
        ]
      },
      {
        title: 'Toán tổng – tỉ lớp 4',
        description: 'Giải bài toán biết tổng và tỉ số của hai số.',
        questions: [
          ['Tổng hai số là 45, số bé bằng 2/3 số lớn. Tìm số lớn?', ['18', '27', '30', '24'], 1, 'Tổng số phần bằng nhau: 2 + 3 = 5 phần. Số lớn = 45 : 5 × 3 = 27.'],
          ['Một mảnh vườn hình chữ nhật có chu vi 60 m, chiều rộng bằng 1/2 chiều dài. Diện tích vườn là?', ['200 m²', '180 m²', '225 m²', '150 m²'], 0, 'Nửa chu vi = 30 m. Chiều rộng = 10 m, chiều dài = 20 m. Diện tích = 200 m².']
        ]
      }
    ]
  },
  5: {
    easy: [
      {
        title: 'Số thập phân cơ bản',
        description: 'Đọc, viết, cộng trừ số thập phân.',
        questions: [
          ['Phân số 3/4 viết dưới dạng số thập phân là bao nhiêu?', ['0,34', '0,75', '0,25', '0,5'], 1, '3 : 4 = 0,75.'],
          ['Tính 4,5 + 2,75 bằng bao nhiêu?', ['7,25', '6,25', '7,15', '6,8'], 0, '4,50 + 2,75 = 7,25.']
        ]
      },
      {
        title: 'Tỉ số phần trăm',
        description: 'Tính tỉ số phần trăm của hai số.',
        questions: [
          ['Tỉ số phần trăm của 15 và 60 là bao nhiêu?', ['20%', '25%', '30%', '15%'], 1, '15 : 60 = 0,25 = 25%.'],
          ['20% của 150 là bao nhiêu?', ['25', '30', '35', '20'], 1, '150 × 20 : 100 = 30.']
        ]
      }
    ],
    medium: [
      {
        title: 'Hình tam giác & hình tròn',
        description: 'Tính diện tích tam giác và chu vi, diện tích hình tròn.',
        questions: [
          ['Tam giác có đáy 12 cm, chiều cao 7 cm. Diện tích tam giác là bao nhiêu?', ['84 cm²', '42 cm²', '38 cm²', '48 cm²'], 1, 'Diện tích tam giác = (12 × 7) : 2 = 42 cm².'],
          ['Hình tròn có bán kính r = 5 cm (lấy π ≈ 3,14). Chu vi hình tròn là bao nhiêu?', ['15,7 cm', '31,4 cm', '78,5 cm', '25 cm'], 1, 'Chu vi C = 2 × 3,14 × 5 = 31,4 cm.']
        ]
      },
      {
        title: 'Toán chuyển động đều',
        description: 'Vận dụng công thức s = v × t.',
        questions: [
          ['Một ô tô đi với vận tốc 48 km/giờ trong 2 giờ 30 phút. Quãng đường ô tô đi được là?', ['96 km', '110 km', '120 km', '144 km'], 2, '2 giờ 30 phút = 2,5 giờ. Quãng đường = 48 × 2,5 = 120 km.'],
          ['Một người đi xe đạp đi 36 km hết 3 giờ. Vận tốc của người đó là bao nhiêu?', ['10 km/giờ', '12 km/giờ', '15 km/giờ', '9 km/giờ'], 1, 'v = s : t = 36 : 3 = 12 km/giờ.']
        ]
      }
    ],
    hard: [
      {
        title: 'Thể tích hình hộp chữ nhật & lập phương',
        description: 'Tính diện tích toàn phần và thể tích hình khối.',
        questions: [
          ['Hình lập phương có cạnh 4 cm. Thể tích của hình lập phương đó là bao nhiêu?', ['16 cm³', '48 cm³', '64 cm³', '96 cm³'], 2, 'Thể tích V = 4 × 4 × 4 = 64 cm³.'],
          ['Bể nước hình hộp chữ nhật dài 2 m, rộng 1,5 m, cao 1 m. Bể chứa đầy được bao nhiêu lít nước?', ['300 lít', '3 000 lít', '30 lít', '1 500 lít'], 1, 'V = 2 × 1,5 × 1 = 3 m³ = 3 000 dm³ = 3 000 lít.']
        ]
      },
      {
        title: 'Chuyển động ngược chiều & phần trăm nâng cao',
        description: 'Bài toán gặp nhau và giảm giá lớp 5.',
        questions: [
          ['Hai xe đi ngược chiều từ hai đầu quãng đường 180 km với vận tốc 40 km/h và 50 km/h. Sau mấy giờ hai xe gặp nhau?', ['1,5 giờ', '2 giờ', '2,5 giờ', '3 giờ'], 1, 'Tổng vận tốc là 40 + 50 = 90 km/h. Thời gian gặp nhau = 180 : 90 = 2 giờ.'],
          ['Một chiếc áo giá 200 000 đồng được giảm 15%. Giá bán sau khi giảm là bao nhiêu?', ['170 000 đồng', '185 000 đồng', '175 000 đồng', '165 000 đồng'], 0, 'Số tiền giảm = 200 000 × 15% = 30 000 đồng. Giá mới = 170 000 đồng.']
        ]
      }
    ]
  },
  6: {
    easy: [
      {
        title: 'Số nguyên & lũy thừa',
        description: 'Tính lũy thừa số tự nhiên và phép cộng số nguyên.',
        questions: [
          ['Giá trị của 2⁵ bằng bao nhiêu?', ['10', '16', '32', '64'], 2, '2⁵ = 2 × 2 × 2 × 2 × 2 = 32.'],
          ['Kết quả của phép tính (-12) + 7 là bao nhiêu?', ['-19', '-5', '5', '19'], 1, 'Cộng hai số nguyên khác dấu: -(12 - 7) = -5.']
        ]
      },
      {
        title: 'Số nguyên tố & ƯCLN',
        description: 'Nhận biết số nguyên tố và ước chung lớn nhất.',
        questions: [
          ['Số nào sau đây là số nguyên tố?', ['21', '27', '29', '33'], 2, '29 chỉ có đúng hai ước là 1 và 29.'],
          ['Ước chung lớn nhất của 18 và 24 là bao nhiêu?', ['3', '6', '12', '8'], 1, '18 = 2 × 3², 24 = 2³ × 3 nên ƯCLN(18, 24) = 2 × 3 = 6.']
        ]
      }
    ],
    medium: [
      {
        title: 'Bội chung nhỏ nhất & tìm x',
        description: 'Tìm BCNN và giải bài toán tìm x nguyên.',
        questions: [
          ['Bội chung nhỏ nhất của 12 và 18 là bao nhiêu?', ['24', '36', '48', '72'], 1, '12 = 2² × 3, 18 = 2 × 3² nên BCNN(12, 18) = 2² × 3² = 36.'],
          ['Tìm số nguyên x biết: 2x - 5 = -11', ['x = -3', 'x = 3', 'x = -8', 'x = 8'], 0, '2x = -11 + 5 = -6, suy ra x = -3.']
        ]
      },
      {
        title: 'Hình học phẳng lớp 6',
        description: 'Điểm, đoạn thẳng, trung điểm và góc.',
        questions: [
          ['M là trung điểm của đoạn thẳng AB dài 14 cm. Độ dài đoạn AM bằng bao nhiêu?', ['6 cm', '7 cm', '8 cm', '14 cm'], 1, 'Trung điểm chia đoạn thẳng thành hai phần bằng nhau: AM = 14 : 2 = 7 cm.'],
          ['Góc tù là góc có số đo như thế nào?', ['Nhỏ hơn 90°', 'Bằng 90°', 'Lớn hơn 90° và nhỏ hơn 180°', 'Bằng 180°'], 2, 'Góc tù có số đo nằm trong khoảng từ lớn hơn 90° đến nhỏ hơn 180°.']
        ]
      }
    ],
    hard: [
      {
        title: 'Tính chất chia hết & bài toán BCNN',
        description: 'Ứng dụng BCNN và số nguyên nâng cao.',
        questions: [
          ['Một đội học sinh khi xếp hàng 4, hàng 5, hàng 6 đều vừa đủ. Biết số học sinh từ 100 đến 150 em. Đội có bao nhiêu em?', ['110 em', '120 em', '130 em', '140 em'], 1, 'BCNN(4, 5, 6) = 60. Bội của 60 trong khoảng 100 đến 150 là 120.'],
          ['Tính tổng S = 1 - 2 + 3 - 4 + ... + 99 - 100?', ['-50', '50', '-100', '0'], 0, 'Có 50 cặp, mỗi cặp có giá trị -1 nên S = 50 × (-1) = -50.']
        ]
      },
      {
        title: 'Phân số nâng cao lớp 6',
        description: 'Tính nhanh tổng phân số theo quy luật.',
        questions: [
          ['Giá trị của tổng 1/(1×2) + 1/(2×3) + 1/(3×4) + 1/(4×5) là?', ['3/5', '4/5', '5/6', '1/5'], 1, 'Tách 1/(n(n+1)) = 1/n - 1/(n+1), triệt tiêu còn 1 - 1/5 = 4/5.'],
          ['Tìm số nguyên n để phân số 5/(n - 2) có giá trị là số nguyên dương lớn nhất?', ['n = 3', 'n = 7', 'n = 1', 'n = -3'], 0, 'Để 5/(n-2) lớn nhất, mẫu số nguyên dương nhỏ nhất là n - 2 = 1 => n = 3.']
        ]
      }
    ]
  },
  7: {
    easy: [
      {
        title: 'Số hữu tỉ & giá trị tuyệt đối',
        description: 'Tính toán với số hữu tỉ và lũy thừa.',
        questions: [
          ['Giá trị của |-3,5| + 1,5 bằng bao nhiêu?', ['-2', '2', '5', '4'], 2, '|-3,5| = 3,5 nên 3,5 + 1,5 = 5.'],
          ['Kết quả của (-2/3)² là bao nhiêu?', ['-4/9', '4/9', '-4/6', '4/6'], 1, 'Bình phương của số âm là số dương: (-2)²/3² = 4/9.']
        ]
      },
      {
        title: 'Góc đối đỉnh & tổng ba góc tam giác',
        description: 'Vận dụng tính chất góc cơ bản lớp 7.',
        questions: [
          ['Tổng số đo ba góc trong một tam giác luôn bằng bao nhiêu độ?', ['90°', '180°', '270°', '360°'], 1, 'Định lí tổng ba góc của một tam giác luôn bằng 180°.'],
          ['Hai góc đối đỉnh có tính chất nào?', ['Bù nhau', 'Phụ nhau', 'Bằng nhau', 'Kề nhau'], 2, 'Hai góc đối đỉnh thì luôn bằng nhau.']
        ]
      }
    ],
    medium: [
      {
        title: 'Tỉ lệ thức & đại lượng tỉ lệ',
        description: 'Giải tỉ lệ thức và bài toán tỉ lệ thuận, tỉ lệ nghịch.',
        questions: [
          ['Tìm x trong tỉ lệ thức x/6 = 10/15?', ['x = 3', 'x = 4', 'x = 5', 'x = 2'], 1, 'x = (6 × 10) / 15 = 60 / 15 = 4.'],
          ['5 công nhân làm xong công việc trong 12 ngày. Hỏi 10 công nhân (cùng năng suất) làm xong trong mấy ngày?', ['24 ngày', '6 ngày', '8 ngày', '10 ngày'], 1, 'Số công nhân và số ngày là hai đại lượng tỉ lệ nghịch: (5 × 12) : 10 = 6 ngày.']
        ]
      },
      {
        title: 'Đa thức một biến',
        description: 'Xác định bậc, hệ số và nghiệm của đa thức.',
        questions: [
          ['Nghiệm của đa thức P(x) = 3x - 9 là giá trị nào?', ['x = -3', 'x = 3', 'x = 9', 'x = 0'], 1, '3x - 9 = 0 => 3x = 9 => x = 3.'],
          ['Bậc của đa thức Q(x) = 4x³ - 2x⁵ + 7x - 1 là bao nhiêu?', ['3', '4', '5', '7'], 2, 'Số mũ cao nhất của biến x trong Q(x) là 5.']
        ]
      }
    ],
    hard: [
      {
        title: 'Dãy tỉ số bằng nhau',
        description: 'Ứng dụng tính chất dãy tỉ số bằng nhau giải toán.',
        questions: [
          ['Biết x/3 = y/5 và x + y = 32. Giá trị của y là bao nhiêu?', ['12', '18', '20', '24'], 2, 'x/3 = y/5 = (x+y)/(3+5) = 32/8 = 4, suy ra y = 5 × 4 = 20.'],
          ['Ba góc của một tam giác tỉ lệ với 2 : 3 : 4. Góc lớn nhất của tam giác có số đo là?', ['60°', '80°', '90°', '100°'], 1, 'Mỗi phần = 180° : (2+3+4) = 20°. Góc lớn nhất = 4 × 20° = 80°.']
        ]
      },
      {
        title: 'Tam giác cân & bất đẳng thức tam giác',
        description: 'Suy luận hình học lớp 7.',
        questions: [
          ['Bộ ba độ dài nào sau đây có thể là ba cạnh của một tam giác?', ['2 cm, 3 cm, 5 cm', '4 cm, 5 cm, 8 cm', '1 cm, 2 cm, 4 cm', '3 cm, 3 cm, 7 cm'], 1, 'Tổng hai cạnh bất kì phải lớn hơn cạnh còn lại: 4 + 5 = 9 > 8.'],
          ['Tam giác ABC cân tại A có góc A = 50°. Số đo góc B bằng bao nhiêu?', ['50°', '65°', '70°', '80°'], 1, 'Hai góc ở đáy bằng nhau: góc B = (180° - 50°) : 2 = 65°.']
        ]
      }
    ]
  },
  8: {
    easy: [
      {
        title: 'Hằng đẳng thức đáng nhớ',
        description: 'Khai triển bình phương của tổng, hiệu và hiệu hai bình phương.',
        questions: [
          ['Khai triển (x + 3)² được kết quả nào?', ['x² + 9', 'x² + 3x + 9', 'x² + 6x + 9', 'x² + 6x + 6'], 2, 'Áp dụng (a + b)² = a² + 2ab + b²: x² + 6x + 9.'],
          ['Biểu thức x² - 16 phân tích thành nhân tử là?', ['(x - 4)²', '(x - 4)(x + 4)', '(x - 8)(x + 2)', '(x + 4)²'], 1, 'Áp dụng a² - b² = (a - b)(a + b): (x - 4)(x + 4).']
        ]
      },
      {
        title: 'Định lí Pythagore cơ bản',
        description: 'Tính cạnh huyền trong tam giác vuông.',
        questions: [
          ['Tam giác vuông có hai cạnh góc vuông là 6 cm và 8 cm. Cạnh huyền dài bao nhiêu?', ['10 cm', '12 cm', '14 cm', '9 cm'], 0, 'c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.'],
          ['Tam giác vuông có cạnh huyền 13 cm và một cạnh góc vuông 5 cm. Cạnh góc vuông còn lại dài?', ['8 cm', '10 cm', '12 cm', '11 cm'], 2, 'b = √(13² - 5²) = √(169 - 25) = √144 = 12 cm.']
        ]
      }
    ],
    medium: [
      {
        title: 'Phương trình bậc nhất một ẩn',
        description: 'Giải phương trình quy về bậc nhất.',
        questions: [
          ['Nghiệm của phương trình 3(x - 2) = 2x + 1 là?', ['x = 5', 'x = 7', 'x = -5', 'x = 3'], 1, '3x - 6 = 2x + 1 => x = 7.'],
          ['Hàm số bậc nhất y = 2x - 4 cắt trục tung tại điểm có tung độ bằng bao nhiêu?', ['2', '-4', '4', '-2'], 1, 'Cho x = 0 ta được y = -4.']
        ]
      },
      {
        title: 'Định lí Thalès & tam giác đồng dạng',
        description: 'Tính tỉ số đoạn thẳng và cạnh tam giác đồng dạng.',
        questions: [
          ['Cho ΔABC có DE // BC (D ∈ AB, E ∈ AC). Biết AD = 4, DB = 6, AE = 6. Độ dài EC bằng?', ['8', '9', '10', '12'], 1, 'Theo Thalès: AD/DB = AE/EC => 4/6 = 6/EC => EC = 9.'],
          ['Nếu ΔABC ∽ ΔMNP theo tỉ số đồng dạng k = 2/3 và chu vi ΔABC là 24 cm thì chu vi ΔMNP là?', ['16 cm', '36 cm', '30 cm', '48 cm'], 1, 'Tỉ số chu vi bằng tỉ số đồng dạng: 24 / P_MNP = 2/3 => P_MNP = 36 cm.']
        ]
      }
    ],
    hard: [
      {
        title: 'Phân thức đại số & rút gọn',
        description: 'Điều kiện xác định và rút gọn phân thức.',
        questions: [
          ['Rút gọn phân thức (x² - 9) / (x² - 6x + 9) với x ≠ 3 ta được?', ['(x + 3)/(x - 3)', '(x - 3)/(x + 3)', 'x + 3', '1/(x - 3)'], 0, 'Tử = (x-3)(x+3), Mẫu = (x-3)², rút gọn còn (x+3)/(x-3).'],
          ['Giá trị nhỏ nhất của biểu thức A = x² - 4x + 7 là bao nhiêu?', ['3', '4', '7', '2'], 0, 'A = (x - 2)² + 3 ≥ 3 với mọi x, đạt dấu bằng khi x = 2.']
        ]
      },
      {
        title: 'Hình học & giải bài toán bằng phương trình',
        description: 'Bài toán năng suất và tứ giác nâng cao.',
        questions: [
          ['Hai đường chéo của một hình chữ nhật có tính chất nào?', ['Vuông góc nhau', 'Bằng nhau và cắt nhau tại trung điểm mỗi đường', 'Là phân giác các góc', 'Không cắt nhau'], 1, 'Hình chữ nhật có hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường.'],
          ['Một tổ dự định may 120 chiếc áo. Nhờ cải tiến, mỗi ngày may thêm 4 áo nên hoàn thành sớm hơn 1 ngày. Dự định mỗi ngày may bao nhiêu áo?', ['16 áo', '20 áo', '24 áo', '15 áo'], 1, '120/x - 120/(x+4) = 1 => x(x+4) = 480 => x = 20 áo/ngày.']
        ]
      }
    ]
  },
  9: {
    easy: [
      {
        title: 'Căn bậc hai số học',
        description: 'Tính căn bậc hai và điều kiện xác định.',
        questions: [
          ['Giá trị của √49 + √16 bằng bao nhiêu?', ['11', '13', '65', '9'], 0, '√49 = 7 và √16 = 4, suy ra 7 + 4 = 11.'],
          ['Biểu thức √(x - 3) xác định khi nào?', ['x > 3', 'x ≥ 3', 'x ≤ 3', 'x ≠ 3'], 1, 'Căn bậc hai xác định khi biểu thức dưới dấu căn không âm: x - 3 ≥ 0 => x ≥ 3.']
        ]
      },
      {
        title: 'Hệ phương trình bậc nhất hai ẩn',
        description: 'Giải hệ phương trình đơn giản bằng cộng đại số.',
        questions: [
          ['Nghiệm (x; y) của hệ phương trình x + y = 7 và x - y = 3 là?', ['(5; 2)', '(4; 3)', '(6; 1)', '(2; 5)'], 0, 'Cộng hai phương trình: 2x = 10 => x = 5, suy ra y = 2.'],
          ['Tỉ số lượng giác sin 30° có giá trị bằng bao nhiêu?', ['1/2', '√2/2', '√3/2', '1'], 0, 'Theo bảng giá trị lượng giác góc đặc biệt, sin 30° = 1/2.']
        ]
      }
    ],
    medium: [
      {
        title: 'Phương trình bậc hai & định lí Viète',
        description: 'Giải phương trình bậc hai và tính tổng, tích nghiệm.',
        questions: [
          ['Phương trình x² - 5x + 6 = 0 có tập nghiệm là?', ['{2; 3}', '{-2; -3}', '{1; 6}', '{-1; 6}'], 0, '(x - 2)(x - 3) = 0 nên nghiệm là x = 2 và x = 3.'],
          ['Gọi x₁, x₂ là hai nghiệm của x² - 7x + 10 = 0. Giá trị của x₁ + x₂ bằng?', ['-7', '7', '10', '-10'], 1, 'Theo định lí Viète: x₁ + x₂ = -b/a = 7.']
        ]
      },
      {
        title: 'Đường tròn & góc nội tiếp',
        description: 'Tính chất góc nội tiếp và góc ở tâm.',
        questions: [
          ['Trong một đường tròn, góc nội tiếp chắn cung 80° có số đo bằng bao nhiêu?', ['80°', '40°', '160°', '20°'], 1, 'Số đo góc nội tiếp bằng nửa số đo cung bị chắn: 80° : 2 = 40°.'],
          ['Góc nội tiếp chắn nửa đường tròn có số đo bằng bao nhiêu độ?', ['45°', '60°', '90°', '180°'], 2, 'Nửa đường tròn có số đo 180°, nên góc nội tiếp chắn nửa đường tròn bằng 90°.']
        ]
      }
    ],
    hard: [
      {
        title: 'Ứng dụng Viète & Parabol',
        description: 'Tìm điều kiện tham số và biểu thức đối xứng nghiệm.',
        questions: [
          ['Cho phương trình x² - 4x + 1 = 0 có hai nghiệm x₁, x₂. Giá trị của x₁² + x₂² là?', ['14', '16', '18', '12'], 0, 'x₁ + x₂ = 4, x₁x₂ = 1 => x₁² + x₂² = (x₁+x₂)² - 2x₁x₂ = 16 - 2 = 14.'],
          ['Phương trình x² - 2mx + m² - 1 = 0 luôn có bao nhiêu nghiệm với mọi m?', ['Vô nghiệm', '1 nghiệm kép', '2 nghiệm phân biệt', 'Phụ thuộc vào m'], 2, "Δ' = m² - (m² - 1) = 1 > 0 với mọi m nên luôn có 2 nghiệm phân biệt."]
        ]
      },
      {
        title: 'Hình trụ, hình nón & lượng giác nâng cao',
        description: 'Tính thể tích khối tròn xoay và hệ thức lượng.',
        questions: [
          ['Hình trụ có bán kính đáy R = 3 cm và chiều cao h = 5 cm. Thể tích hình trụ là?', ['15π cm³', '30π cm³', '45π cm³', '75π cm³'], 2, 'V = πR²h = π × 3² × 5 = 45π cm³.'],
          ['Cho tam giác ABC vuông tại A, đường cao AH. Biết BH = 4 cm, CH = 9 cm. Độ dài AH bằng?', ['5 cm', '6 cm', '6,5 cm', '7 cm'], 1, 'Hệ thức lượng trong tam giác vuông: AH² = BH × CH = 4 × 9 = 36 => AH = 6 cm.']
        ]
      }
    ]
  }
}

const built = buildSubjectBank('toan', toanData)

export const toanLessons = built.lessons
export const toanQuestions = built.questions

/**
 * Dynamic arithmetic practice generator for Toán (produces non-duplicate fresh questions
 * strictly matching grade & difficulty when extra practice is requested).
 */
export function generateDynamicToanQuestions(
  grade: Grade,
  difficulty: DifficultyId,
  count = 2
): Question[] {
  const lessonId = makeLessonId('toan', grade, difficulty, 1)
  const generated: Question[] = []
  const usedPrompts = new Set<string>()

  const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min

  const makeOptions = (correct: number, step = 1): { options: string[]; correctAnswer: number } => {
    const set = new Set<number>([correct])
    const offsets = [-3, -2, -1, 1, 2, 3, 4]
    while (set.size < 4) {
      const off = offsets[randInt(0, offsets.length - 1)] * step
      const candidate = correct + off
      if (candidate !== correct && (grade <= 5 ? candidate >= 0 : true)) {
        set.add(candidate)
      }
    }
    const arr = Array.from(set)
    for (let i = arr.length - 1; i > 0; i--) {
      const j = randInt(0, i)
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return {
      options: arr.map(String),
      correctAnswer: arr.indexOf(correct)
    }
  }

  let attempts = 0
  while (generated.length < count && attempts < 30) {
    attempts++
    let qText = ''
    let ans = 0
    let explanation = ''
    let step = 1

    if (grade === 1) {
      const maxVal = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 10 : 12
      const a = randInt(2, maxVal)
      const b = randInt(1, maxVal - 1)
      qText = `Tính nhẩm: ${a} + ${b} = ?`
      ans = a + b
      explanation = `${a} cộng thêm ${b} bằng ${ans}.`
    } else if (grade === 2) {
      const a = randInt(12, difficulty === 'easy' ? 40 : 65)
      const b = randInt(11, 30)
      qText = `Tính kết quả: ${a} + ${b} = ?`
      ans = a + b
      explanation = `Cộng hàng đơn vị và hàng chục: ${a} + ${b} = ${ans}.`
    } else if (grade === 3) {
      const a = randInt(difficulty === 'easy' ? 3 : 6, 9)
      const b = randInt(4, 9)
      qText = `Tính tích: ${a} × ${b} = ?`
      ans = a * b
      explanation = `Theo bảng nhân ${a}: ${a} × ${b} = ${ans}.`
      step = a
    } else if (grade === 4) {
      const a = randInt(12, 35)
      const b = randInt(12, 35)
      const c = randInt(12, 35)
      const sum = a + b + c
      const rem = sum % 3
      const cAdj = c + (rem === 0 ? 0 : 3 - rem)
      ans = (a + b + cAdj) / 3
      qText = `Tìm trung bình cộng của ba số: ${a}, ${b} và ${cAdj}?`
      explanation = `(${a} + ${b} + ${cAdj}) : 3 = ${ans}.`
    } else if (grade === 5) {
      const v = randInt(3, 7) * 10
      const t = randInt(2, 5)
      ans = v * t
      qText = `Một xe chạy đều với vận tốc ${v} km/giờ trong ${t} giờ. Quãng đường đi được là bao nhiêu km?`
      explanation = `Quãng đường s = v × t = ${v} × ${t} = ${ans} km.`
      step = 10
    } else if (grade === 6) {
      const a = randInt(-25, -5)
      const b = randInt(6, 30)
      ans = a + b
      qText = `Tính tổng hai số nguyên: (${a}) + ${b} = ?`
      explanation = `Cộng hai số nguyên khác dấu: (${a}) + ${b} = ${ans}.`
    } else if (grade === 7) {
      const a = randInt(2, 6)
      const x = randInt(-5, 7)
      const b = randInt(3, 15)
      const c = a * x + b
      ans = x
      qText = `Tìm x biết: ${a}x + ${b} = ${c}`
      explanation = `${a}x = ${c} - ${b} = ${c - b}, suy ra x = ${x}.`
    } else if (grade === 8) {
      const a = randInt(2, 9)
      ans = a * a
      qText = `Trong khai triển (x + ${a})² = x² + ${2 * a}x + m, giá trị của m bằng bao nhiêu?`
      explanation = `Áp dụng hằng đẳng thức (x + a)² = x² + 2ax + a² nên m = ${a}² = ${ans}.`
      step = 2
    } else {
      const r1 = randInt(1, 6)
      const r2 = randInt(r1 + 1, 9)
      ans = r1 + r2
      qText = `Phương trình x² - ${r1 + r2}x + ${r1 * r2} = 0 có tổng hai nghiệm x₁ + x₂ bằng bao nhiêu?`
      explanation = `Theo định lí Viète: x₁ + x₂ = -b/a = ${ans}.`
    }

    if (usedPrompts.has(qText)) continue
    usedPrompts.add(qText)
    const { options, correctAnswer } = makeOptions(ans, step)
    generated.push({
      id: makeQuestionId('toan', grade, difficulty, 1, 100 + generated.length + 1),
      subjectId: 'toan',
      grade,
      difficulty,
      lessonId,
      question: qText,
      options,
      correctAnswer,
      explanation
    })
  }

  return generated
}
