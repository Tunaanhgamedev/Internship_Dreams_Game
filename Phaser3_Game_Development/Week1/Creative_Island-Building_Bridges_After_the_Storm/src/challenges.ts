import type {Level} from './game'

export const ranks=['','Dễ','Trung bình','Khó']
export const episodes=[
  ['Xe sách tăng ca','Thư viện lưu động'],['Kho dự phòng','Đấu thầu gỗ'],['Đội cắm biển','Mật thư công trường'],
  ['Express delivery','The last shipment'],['Viền sóng','Mật mã hoa văn'],['Đèn bến tàu','Nguồn dự phòng'],
  ['Đường ven đồi','Bản đồ cứu trợ'],['Trạm kiểm soát','Điều phối giờ cao điểm'],['Neo cứu hộ','Bí ẩn phao nổi'],
  ['Cân hàng','Đòn bẩy kép'],['Tháp đôi','Dây vượt thung lũng'],['Ngày giảm giá','Lợi nhuận ròng'],
  ['Đèn hai bến','Trạm điện đêm'],['Chuyển hàng cứu trợ','Tối ưu số chuyến'],['Đêm hoa đăng','Đại hội kỹ sư']
]
type Puzzle={question:string;choices:string[];answer:number;hint:string}
export function challenges(l:Level):Puzzle[]{
  if(l.difficulty===1)return []
  const {id,grade:g}=l
  const young=g<=2,primary=g<=5
  const cards:Puzzle[]=[]
  function ask(question:string,correct:string,wrong:string,other:string,hint:string){
    const answer=(g+id*2+cards.length*2)%3
    const choices=[wrong,other]
    choices.splice(answer,0,correct)
    cards.push({question,choices,answer,hint})
  }
  function number(question:string,x:number,hint:string,delta=1){
    const mode=(g*id+cards.length+id)%3
    const offsets=mode===0?[1,2]:mode===1&&x>2*delta?[-2,-1]:[-1,1]
    ask(question,String(x),String(x+offsets[0]*delta),String(x+offsets[1]*delta),hint)
  }
  const k=g+2
  switch(id){
    case 1:
      number('Cầu có '+(2*k)+' ô. Đã ghép '+k+' ô. Còn thiếu bao nhiêu?',k,'Lấy tổng số ô trừ số ô đã ghép.')
      if(primary)number('Có '+(2*k+1)+' ô và các ván 2 ô, 1 ô. Ít nhất cần mấy ván?',k+1,'Dùng nhiều ván dài nhất có thể.')
      else number('Đã làm 3/5 cầu, còn '+(2*k)+' m. Cầu dài bao nhiêu mét?',5*k,'Phần còn lại là 2/5 chiều dài.',k)
      break
    case 2:
      number('Có '+(k+5)+' xu. Mua gỗ hết '+k+' xu. Còn mấy xu?',5,'Trừ số xu đã dùng.')
      if(young)number('Hai gói 3 xu và một gói 2 xu. Trả 10 xu, nhận lại mấy xu?',2,'Cộng tiền ba gói trước.')
      else number('Gói 3 m giá 7 xu, gói 1 m giá 3 xu. Mua đúng '+(3*k+1)+' m rẻ nhất hết bao nhiêu xu?',7*k+3,'So sánh một gói dài với ba gói ngắn.',2)
      break
    case 3:
      ask('Xe gặp cây rồi mới tới biển. Biển ở đâu theo chiều xe?','Sau cây','Trước cây','Cùng chỗ với cây','Vẽ mũi tên từ cây đến biển.')
      if(primary)ask('Biển đứng sau cây và trước mái. Xe gặp gì thứ hai?','Biển','Cây','Mái','Xếp ba vật theo chiều xe.')
      else ask('“Chỉ khi cầu trống, đội mới được nâng cầu.” Câu nào luôn đúng?','Cầu còn xe thì chưa được nâng','Cầu trống thì bắt buộc nâng','Cầu chưa nâng tức là còn xe','Phân biệt điều kiện cần và điều kiện đủ.')
      break
    case 4:
      ask('Deliver the rope before the planks. What goes first?','Rope','Planks','Both together','Before nghĩa là trước.')
      if(primary)ask('Two ropes and three planks. Give one rope away. How many things are left?','Four','Five','Three','Đếm cả hai loại hàng rồi bớt một.')
      else ask('Unless the west pier is flooded, unload there. Both piers are dry. Where do you unload?','West pier','East pier','Neither pier','Unless có nghĩa là trừ khi.')
      break
    case 5:
      ask('Lá – hoa – sóng – lá – hoa – …','Sóng','Lá','Hoa','Tìm nhóm ba hình lặp lại.')
      if(young)ask('Bên trái là lá rồi hoa. Từ trục sang phải cần hình nào trước?','Hoa','Lá','Sóng','Hai hình sát trục phải giống nhau.')
      else number('Dải có '+(6*k+1)+' ô, lặp lá – hoa – sóng từ đầu. Có bao nhiêu lá?',2*k+1,'Mỗi nhóm ba có một lá. Kiểm tra ô dư.')
      break
    case 6:
      ask('Dây nối bị đứt, công tắc đóng. Đèn thế nào?','Tắt','Sáng','Sáng hơn','Dòng điện cần đường đi kín.')
      if(primary)ask('Hai công tắc nằm nối tiếp. Đèn sáng khi nào?','Cả hai cùng đóng','Chỉ một đóng','Cả hai mở','Lần theo đường dây qua từng công tắc.')
      else number('Hai nhánh song song có dòng '+g+' A và '+k+' A. Mở riêng nhánh '+g+' A, nguồn giữ nguyên hiệu điện thế. Dòng mạch chính còn bao nhiêu A?',k,'Chỉ cộng dòng qua các nhánh còn kín.')
      break
    case 7:
      number('Đồi cao '+(g+4)+' m. Nước lên '+g+' m. Đồi còn cao hơn mặt nước bao nhiêu mét?',4,'Tìm hiệu hai độ cao.')
      if(young)number('Đi vòng mất 3 bước lên, 2 bước ngang và 3 bước xuống. Tổng mấy bước?',8,'Tính cả lượt lên và xuống.')
      else number('Mỗi ô dài 10 m. Tuyến '+k+' ô bị ngập 2 ô, thay 2 ô đó bằng 5 ô. Tuyến mới dài mấy mét?',(k+3)*10,'Bỏ đoạn cũ rồi cộng đoạn mới trước khi nhân tỉ lệ.',10)
      break
    case 8:
      ask('Xe còn trên cầu. Cảm biến phải làm gì?','Chờ trống','Nâng cầu','Mở chắn','Để xe cũ ra hết trước.')
      if(primary)ask('Cầu chỉ nâng khi có thuyền VÀ cầu trống. Không có xe cũng không có thuyền thì sao?','Giữ cầu thấp','Nâng cầu','Nâng rồi hạ','Cần đủ cả hai điều kiện.')
      else number('Có '+(3*k+2)+' thuyền. Mỗi lần nâng cho qua tối đa 3 chiếc. Ít nhất cần mấy lần nâng?',k+1,'Nhóm cuối dù chưa đủ vẫn cần một lượt.')
      break
    case 9:
      number('Ba ván nối thẳng giữa hai bờ. Cần đỡ mấy mối nối giữa dòng?',2,'Hai đầu ngoài đã có bờ đỡ.')
      number('Có '+k+' ván nối thẳng. Một mối nối đã có đá đỡ. Cần thêm mấy phao?',k-2,'Đếm mối nối giữa các ván rồi trừ chỗ có đá.')
      break
    case 10:
      number('Một bên có '+k+' kg. Bên kia có '+g+' kg ở cùng khoảng cách. Thêm mấy kg để cân?',2,'So sánh hai khối lượng.')
      if(young)ask('Đổi bao sang bao nhẹ bằng nửa. Để cân, đặt cách trục thế nào?','Xa gấp đôi','Gần một nửa','Giữ nguyên','Bao nhẹ cần đặt xa hơn.')
      else number('Trái có '+k+' kg ở ô 3 và '+k+' kg ở ô 1. Phải chỉ có một bao ở ô 2. Bao nặng mấy kg?',2*k,'Cộng hai tích khối lượng × khoảng cách rồi chia cho 2.',k)
      break
    case 11:
      number('Hai đoạn dây dài '+g+' m và '+k+' m chồng nhau 1 m. Dài tổng cộng mấy mét?',g+k-1,'Không tính đoạn chồng hai lần.')
      number('Hai đỉnh tháp cao '+(g+6)+' m và '+g+' m, chân tháp cách 8 m. Cần mấy mét dây thẳng nối hai đỉnh?',10,'Hai cạnh vuông là độ chênh cao và khoảng cách ngang.')
      break
    case 12:
      number('Mua '+g+' ván giá 10 nghìn mỗi tấm, phí giao 5 nghìn. Tổng bao nhiêu nghìn?',10*g+5,'Phí giao chỉ tính một lần.',5)
      number('Giá vốn 200 nghìn được giảm 20%, rồi giảm tiếp 10% trên giá mới. Bán 180 nghìn, lãi mấy nghìn?',36,'Áp dụng lần lượt hai mức giảm, rồi lấy giá bán trừ vốn.',4)
      break
    case 13:
      ask('Đèn A và B song song. Tháo A thì sao?','Chỉ B sáng','Cả hai tắt','Chỉ A sáng','Kiểm tra nhánh B còn kín không.')
      number('Ba nhánh độc lập tiêu thụ '+g+', '+k+' và 4 W. Ngắt nhánh giữa. Tổng công suất còn mấy W?',g+4,'Loại nhánh giữa trước khi cộng.')
      break
    case 14:
      number('Bè chở '+(k+2)+' kg, đã có '+k+' kg. Còn chở được mấy kg?',2,'Tính phần tải còn lại.')
      number('Có 3 kiện, mỗi kiện '+k+' kg. Bè chở tối đa '+(2*k-1)+' kg. Ít nhất cần mấy chuyến?',3,'Kiện không thể chia nhỏ. Hai kiện có vừa không?')
      break
    case 15:
      number('Cần 3 gỗ cho sân khấu và '+k+' gỗ làm cầu. Tổng mấy gỗ?',k+3,'Tính cả hai công trình.')
      if(young)number('Có 10 gỗ. Dùng 4 cho cầu, 3 cho sân khấu. Còn mấy gỗ?',3,'Trừ lần lượt hai phần.')
      else number('Sân khấu cần 3 gỗ, cầu cần '+(2*k)+' gỗ. Mỗi gói có 2 gỗ giá 11 xu. Mua đủ tốn ít nhất mấy xu?',11*(k+2),'Cộng nhu cầu rồi làm tròn số gói lên trước khi tính tiền.',11)
  }
  return cards.slice(0,l.difficulty-1)
}
