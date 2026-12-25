import type {DifficultyId,Grade,Question,SubjectId} from './types'

const names='An Bình Chi Dũng Giang Hà Khoa Lan Minh Ngọc Phúc Quyên Sơn Trang Uyên Việt Yến Nam Linh Mai'.split(' ')
const places='vườn cây|bờ suối|bến tàu|sân trường|chợ đảo|nhà sách|đỉnh đồi|trạm đèn|hồ sen|cổng làng'.split('|')
const verbs='đọc sách|tưới cây|vẽ tranh|gấp giấy|đá bóng|nhảy dây|thả diều|trồng hoa|quét sân|chụp ảnh'.split('|')
const directions=['Bắc','Đông','Nam','Tây']

const shapes=['tròn','vuông','tam giác','thoi','sao','lá','sóng','tim','hoa','xoắn ốc']
const goods='rope plank book flower kite shell pencil apple basket lamp'.split(' ')
const adjectives='red green blue yellow black white orange purple pink brown'.split(' ')

// Construct each exercise from its operands. No subject or grade is inferred from a question ID.
export function practice(subjectId:SubjectId,grade:Grade|'all',difficulty:DifficultyId):Question[]{
  const g=grade==='all'?1:grade
  const r=['easy','medium','hard'].indexOf(difficulty)
  return Array.from({length:100},(_,i)=>{
    const a=i%10,b=Math.floor(i/10),x=a+g+1,y=b+1
    const person=names[(a+g)%20],place=places[b]
    const correctAnswer=(i*3+g+r)%4
    function make(question:string,answer:string,options:string[],explanation:string):Question{
      const choices=[...new Set(options)].filter(s=>s!==answer).slice(0,3)
      choices.splice(correctAnswer,0,answer)
      return {subjectId,grade,difficulty,lessonId:'practice-'+b,id:[subjectId,grade,difficulty,'practice',i].join('_'),question,options:choices,correctAnswer,explanation}
    }
    function num(question:string,value:number,why:string){
      const offsets=[[1,2,3],[-1,1,2],[-2,-1,1],[-3,-2,-1]][(a+b+g)%4]
      return make(question,String(value),[...offsets,1,2,3].map(n=>n+value).filter(n=>n>=0).map(String),why)
    }
    const k=1+r*2+Math.floor(b/2)
    const value=x+r*10
    const context=person+' ở '+place
    switch(subjectId){
      case 'toan':{
        const n=g<3?x:x*g
        if(b===1)return num('Có '+(n+k)+' ván, dùng '+k+' ván. Còn lại bao nhiêu?',n,'Lấy số ban đầu trừ số đã dùng.')
        if(b===3)return num('Hãy tìm số còn thiếu: '+n+' + ? = '+(n+k)+'.',k,'Lấy tổng trừ số đã biết.')
        if(b===5)return num('Dãy '+n+', '+(n+k)+', '+(n+2*k)+', … tăng đều. Số tiếp theo là gì?',n+3*k,'Mỗi bước tăng '+k+'.')
        if(b===7)return num('Từ '+n+' đến '+(n+k)+', kể cả hai đầu, có bao nhiêu số tự nhiên?',k+1,'Lấy số cuối trừ số đầu rồi cộng một.')
        if(b===9)return num('An có '+(n+k)+' viên bi. Hà ít hơn An '+k+' viên. Hà có bao nhiêu viên?',n,'Ít hơn nên lấy số bi của An trừ phần chênh lệch.')
        if(!r)return num(person+' có '+n+' viên sỏi, nhặt thêm '+y+' viên. Có tất cả bao nhiêu viên?',n+y,n+' + '+y+' = '+(n+y))
        if(r===1)return num('Kho có '+(n+y)+' tấm. '+person+' lấy '+y+' tấm rồi trả lại '+g+' tấm. Kho còn mấy tấm?',n+g,'Trừ phần lấy đi rồi cộng phần trả lại.')
        if(g<=2)return num(person+' cho bạn '+y+' nhãn vở và còn '+x+' chiếc. Trước đó có bao nhiêu chiếc?',x+y,'Cộng số còn lại và số đã cho.')
        return num('Sau khi chia đều cho '+g+' đội, mỗi đội có '+x+' ván và còn '+y+' ván chưa chia. Tổng cộng có bao nhiêu ván?',g*x+y,'Tính số ván đã phát rồi cộng số để riêng.')
      }
      case 'tieng_viet':{
        const action=verbs[(a+b+g)%10]
        if(b%2){
          const when=['sáng nay','trưa nay','chiều qua','tối qua','sáng mai'][Math.floor(b/2)]
          const phrase=when[0].toUpperCase()+when.slice(1)+', '+person+' '+action+' ở '+place+'.'
          const parts=[action,when,person,place]
          return make('“'+phrase+'” '+['Cụm nào chỉ hoạt động?','Cụm nào chỉ thời gian?','Từ nào làm chủ ngữ?'][r],parts[r],parts,'Người thực hiện là '+person+', hoạt động là '+action+', thời gian là '+when+'.')
        }
        const sentence=person+' đang '+action+' ở '+place+'.'
        if(!r)return make('“'+sentence+'” Từ nào là tên người?',person,[action,place,'đang'],'Tên riêng '+person+' chỉ người thực hiện hoạt động.')
        if(r===1)return make('“'+sentence+'” Cụm từ nào trả lời câu hỏi “Ở đâu”?','ở '+place,[person,action,'đang '+action],'Địa điểm được nêu sau từ “ở”.')
        const second=verbs[(a+b+g+3)%10]
        const before=b%2===0
        return make('Ở '+place+', '+person+' '+action+(before?' trước khi ':' sau khi ')+second+'. Việc nào diễn ra trước?',before?action:second,[before?second:action,'Hai việc cùng lúc','Không có thông tin về thứ tự'],'Chú ý quan hệ thời gian mà “'+(before?'trước':'sau')+' khi” biểu thị.')
      }
      case 'tieng_anh':{
        const colour=adjectives[(a+g)%10],item=goods[b],next=goods[(b+g)%10]
        if(b%2){
          if(!r)return make('I see '+(colour==='orange'?'an ':'a ')+colour+' '+item+'. Which word names the object?',item,goods,'Tên đồ vật đứng sau từ chỉ màu.')
          if(r===1)return make('The '+colour+' '+item+' is behind the '+next+'. What is in front?',next,goods,'Behind là phía sau, nên '+next+' ở phía trước.')
          return make('First pack the '+next+', then the '+colour+' '+item+', then close the bag. What is packed second?',item,goods,'Then giới thiệu bước tiếp theo sau bước đầu.')
        }
        if(!r)return make(person+' has '+(colour==='orange'?'an ':'a ')+colour+' '+item+'. What colour is it?',colour,adjectives.slice(a%5).concat(adjectives),'Tính từ '+colour+' miêu tả màu của '+item+'.')
        if(r===1)return make(person+' puts the '+item+' under the '+colour+' '+next+'. What is on top?',next,[item,...goods.filter(v=>v!==item)],'Under nghĩa là ở dưới. Vật phía trên là '+next+'.')
        const third=goods[(b+g+1)%10===b?(b+2)%10:(b+g+1)%10]
        return make(person+' packs the '+colour+' '+item+' after the '+next+' but before the '+third+'. What goes '+(a%2?'first':'last')+'?',a%2?next:third,[item,next,third,'All at once'],'Thứ tự là '+next+' → '+item+' → '+third+'.')
      }
      case 'mi_thuat':{
        const unit=[shapes[a],shapes[(a+g)%10],shapes[(a+g+1)%10]]
        if(unit[2]===unit[0])unit[2]=shapes[(a+2)%10]
        if(b%2){
          const motif=unit.slice(0,2+r%2)
          const repeats=2+Math.floor(b/2)+r
          return num('Họa tiết '+motif.join(' – ')+' lặp '+repeats+' lần'+(r===2?', sau đó thêm một nhóm ba hình':'')+'. Có tất cả mấy hình?',motif.length*repeats+(r===2?3:0),'Nhân số hình mỗi nhóm với số lần lặp rồi cộng phần thêm.')
        }
        const pos=b+4+r*10
        if(!r)return make('Viền tranh ở '+places[g-1]+' của '+person+' lặp '+unit.slice(0,2).join(' – ')+'. Hình thứ '+pos+' là gì?',unit[(pos-1)%2],shapes,'Vị trí lẻ lấy hình đầu, vị trí chẵn lấy hình sau.')
        if(r===1)return make('Dải '+unit.join(' – ')+' lặp từ trái sang phải. Hình thứ '+pos+' là gì?',unit[(pos-1)%3],shapes,'Chia vị trí thành nhóm ba hình rồi đếm phần còn lại.')
        const length=2*pos
        return num('Viền '+length+' ô đối xứng qua trục giữa. Hình '+shapes[a]+' của '+person+' ở ô '+x+' từ trái. Ô đối xứng là ô số mấy từ trái?',length+1-x,'Hai vị trí đối xứng có tổng bằng số ô cộng một.')
      }
      case 'khoa_hoc_vat_li':{
        if(b===1)return num('Vật và hộp nặng '+(value+k)+' g. Hộp rỗng nặng '+k+' g. Vật nặng bao nhiêu gam?',value,'Trừ khối lượng vỏ hộp.')
        if(b===3)return num('Ống đong có '+value+' ml nước. Nhúng chìm một viên đá, mực nước tới '+(value+k)+' ml. Đá chiếm bao nhiêu ml?',k,'Thể tích đá bằng phần nước dâng lên.')
        if(b===5)return num('Nước từ '+value+' °C nóng lên thêm '+k+' °C. Nhiệt độ mới là bao nhiêu °C?',value+k,'Nhiệt độ tăng nên cộng hai số.')
        if(b===7)return num('Một đèn sáng từ phút thứ '+value+' đến phút thứ '+(value+k)+'. Đèn sáng bao nhiêu phút?',k,'Lấy thời điểm tắt trừ thời điểm bật.')
        if(b===9)return num('Có '+(value+k)+' ml nước, bay hơi '+k+' ml. Còn lại bao nhiêu ml nước lỏng?',value,'Trừ lượng nước chuyển thành hơi.')
        const mass=g<3?1:g
        if(!r)return num(context+' đặt '+x+' g lên cân, thêm '+y+' g. Tổng khối lượng là mấy gam?',x+y,'Khối lượng các vật được cộng lại.')
        if(r===1)return num(context+' đo nhiệt độ '+(x+y)+' °C. Sau đó giảm '+y+' °C. Nhiệt kế chỉ bao nhiêu °C?',x,'Lấy nhiệt độ ban đầu trừ mức giảm.')
        if(g<4)return num(context+' có '+(x+y)+' ml nước, rót ra '+x+' ml rồi thêm '+g+' ml. Còn mấy ml?',y+g,'Trừ lượng đã rót rồi cộng lượng thêm.')
        return num('Xe của '+person+' đi đều '+(x*mass)+' m trong '+mass+' giây. Sau '+y+' giây kể từ lúc xuất phát xe đi mấy mét?',x*y,'Chia quãng đường cho thời gian để tìm số mét mỗi giây rồi nhân thời gian mới.')
      }
      case 'dia_li':{
        const km=g<4?1:g
        const unit=g<4?'ô':'km'
        const dist=x*km
        const step=y+r
        const map=g<4?'Trên lưới ô vuông':'Trên bản đồ, 1 cm ứng với '+km+' km'
        const length=x+(g<4?' ô':' cm')
        if(b===0||b===5){
          const dir=(a+g)%4, turn=b===0?[2,1,3][r]:[1,3,2][r]
          const instruction=b===0?['Phía sau','Bên phải','Bên trái'][r]:['Rẽ phải','Rẽ trái','Quay ngược lại'][r]
          return make('Em nhìn về '+directions[dir]+', đi thẳng '+x+' bước. '+instruction+(b?' thì em nhìn về hướng nào?':' là hướng nào?'),directions[(dir+turn)%4],directions,'Theo chiều kim đồng hồ là Bắc → Đông → Nam → Tây.')
        }
        const extra=r===0?'':r===1?' Đi tiếp '+step+' '+unit+' cùng hướng.':' Đi thêm '+(step+2)+' '+unit+' rồi quay lại 2 '+unit+'.'
        const add=r?step:0
        if(b===1||b===6)return num(map+'. Từ bến đi '+length+' về '+(b===1?'Đông':'Nam')+'.'+extra+' Cách bến bao nhiêu '+unit+'?',dist+add,'Đổi theo tỉ lệ nếu có rồi tính đoạn đi thêm trừ đoạn quay lại.')
        if(b===2||b===7){
          const start=x+step+2
          return num('Bản đồ có hướng Bắc ở trên. Từ hàng '+start+' đi '+step+' hàng về '+(b===2?'Bắc':'Nam')+'. Hàng đánh số từ trên xuống. Đến hàng mấy?',start+(b===2?-step:step),'Đi lên giảm số hàng, đi xuống tăng số hàng.')
        }
        if(b===3||b===8)return num('Tuyến '+(b===3?'ven biển':'qua đồi')+' dài '+(x+step)+' km, gồm '+step+' km đường đất, còn lại trải nhựa. Đường nhựa dài mấy km?',x,'Lấy tổng chiều dài trừ đoạn đường đất.')
        return num('Trạm '+(b===4?'trên núi':'ven hồ')+' ghi nhận '+(x+step)+' °C vào trưa, cao hơn sáng '+step+' °C. Buổi sáng bao nhiêu °C?',x,'Trừ mức chênh lệch nhiệt độ.')
      }
      case 'tin_hoc':{
        if(b===1)return num('Có '+value+' tệp. Sao chép thêm '+k+' tệp mới. Có tất cả mấy tệp?',value+k,'Sao chép vẫn giữ bản gốc.')
        if(b===3)return num('Gõ '+(value+k)+' chữ rồi nhấn Backspace '+k+' lần ở cuối dòng. Còn mấy chữ?',value,'Mỗi lần xóa một chữ.')
        if(b===5)return num('Danh sách đánh số từ 1 có '+value+' mục. Chèn '+k+' mục vào đầu. Mục cuối cũ mang số mấy?',value+k,'Các mục cũ dịch xuống bằng số mục mới.')
        if(b===7)return num('Màn hình đang ở trang '+(value+k)+'. Bấm quay lại '+k+' trang. Đến trang mấy?',value,'Quay lại làm giảm số trang.')
        if(b===9)return num('Máy in nhận '+(value+k)+' lệnh. Đã xử lý '+value+' lệnh. Còn mấy lệnh chờ?',k,'Trừ các lệnh đã xử lý.')
        if(!r)return num('Robot '+person+' ở ô '+x+', tiến '+y+' ô theo chiều tăng số. Robot dừng ở ô nào?',x+y,'Mỗi bước tiến tăng số ô lên một.')
        if(g<3)return num('Robot ở '+place+' tiến '+(x+y)+' bước rồi lùi '+y+' bước.'+(r===2?' Sau đó tiến thêm '+g+' bước.':'')+' Cách chỗ cũ mấy bước?',x+(r===2?g:0),'Cộng các bước tiến rồi trừ các bước lùi.')
        return num('Robot của '+person+' lặp '+y+' lần lệnh “tiến '+x+' bước'+(r===2?', lùi '+g+' bước':'')+'”. Tổng cộng robot tiến được bao nhiêu bước so với ban đầu?',y*(x-(r===2?g:0)),'Tính độ dịch chuyển của một lượt rồi nhân số lần lặp.')
      }
      case 'do_meo':{
        const n=x+2*r
        const puzzles:[string,number,string][]=[
          ['Có '+(n+1)+' cọc xếp thành '+(r===0?'một hàng thẳng':r===1?'một vòng tròn':'hai hàng thẳng tách rời, mỗi hàng ít nhất hai cọc')+'. Có tất cả mấy khoảng giữa các cọc liền nhau?',n+[0,1,-1][r],'Mỗi hàng thẳng ít hơn số cọc một khoảng. Vòng kín có thêm khoảng nối hai đầu.'],
          ['Em vượt người hạng '+n+' rồi '+(r?('bị '+r+' bạn vượt lại'):'giữ nguyên vị trí')+'. Em đứng thứ mấy?',n+r,'Vượt ai thì chiếm vị trí của người đó, mỗi lần bị vượt lùi một hạng.'],
          ['Chuông gõ '+(n+1)+' tiếng cách đều '+(r+1)+' giây. Từ tiếng đầu đến tiếng cuối mất mấy giây?',n*(r+1),'Có ít hơn số tiếng một khoảng nghỉ.'],
          ['Trong rổ có '+(n+5)+' quả. Em lấy '+n+' quả rồi cho bạn '+r+' quả từ phần vừa lấy. Em giữ mấy quả?',n-r,'Chỉ đếm số em cầm, không đếm phần trong rổ.'],
          ['Có '+n+' đôi tất khác màu nhau. Lấy ngẫu nhiên không nhìn, cần lấy ít nhất mấy chiếc để chắc chắn có '+(r+1)+' đôi cùng màu (mỗi đôi hai chiếc)?',n+r+1,'Có thể lấy mỗi màu một chiếc trước. Mỗi chiếc thêm tạo một đôi.'],
          ['Một khúc gỗ được cưa '+n+' lần, mỗi lần cắt rời đúng một khúc. Bỏ đi '+r+' khúc thì còn mấy khúc?',n+1-r,'Mỗi lần cưa tăng một khúc, ban đầu đã có một.'],
          ['Có '+n+' bạn đứng trước em và '+(r+2)+' bạn đứng sau. Cả hàng có mấy bạn?',n+r+3,'Đừng quên tính cả em.'],
          ['Một nhà có '+n+' anh em trai cùng có chung '+(r+1)+' em gái, không còn ai khác ngoài bố mẹ. Nhà có mấy người con?',n+r+1,'Các anh có chung em gái, chỉ tính nhóm em một lần.'],
          ['Hôm nay là ngày '+n+' tháng 5. Tính cả hôm nay, ngày thứ '+(r+3)+' là ngày mấy?',n+r+2,'Hôm nay là ngày đầu nên chỉ cộng số ngày tiếp theo.'],
          ['Đồng hồ chạy nhanh '+n+' phút. Khi đồng hồ chỉ 8 giờ '+(20+r*5)+' phút, giờ đúng là 8 giờ mấy phút?',20+r*5-n,'Đồng hồ nhanh nên phải trừ số phút chạy nhanh.']
        ]
        return num(...puzzles[b])
      }
    }
  })
}
