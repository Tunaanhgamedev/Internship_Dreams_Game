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
      return {subjectId,grade,difficulty,id:[subjectId,grade,difficulty,'practice',i].join('_'),question,options:choices,correctAnswer,explanation}
    }
    function num(question:string,value:number,why:string){
      const offsets=[[1,2,3],[-1,1,2],[-2,-1,1],[-3,-2,-1]][(a+b+g)%4]
      return make(question,String(value),[...offsets,1,2,3].map(n=>n+value).filter(n=>n>=0).map(String),why)
    }
    const context=person+' ở '+place
    switch(subjectId){
      case 'toan':{
        const n=g<3?x:x*g
        if(!r)return num(person+' có '+n+' viên sỏi, nhặt thêm '+y+' viên. Có tất cả bao nhiêu viên?',n+y,n+' + '+y+' = '+(n+y))
        if(r===1)return num('Kho có '+(n+y)+' tấm. '+person+' lấy '+y+' tấm rồi trả lại '+g+' tấm. Kho còn mấy tấm?',n+g,'Trừ phần lấy đi rồi cộng phần trả lại.')
        if(g<=2)return num(person+' cho bạn '+y+' nhãn vở và còn '+x+' chiếc. Trước đó có bao nhiêu chiếc?',x+y,'Cộng số còn lại và số đã cho.')
        return num('Sau khi chia đều cho '+g+' đội, mỗi đội có '+x+' ván và còn '+y+' ván chưa chia. Tổng cộng có bao nhiêu ván?',g*x+y,'Tính số ván đã phát rồi cộng số để riêng.')
      }
      case 'tieng_viet':{
        const action=verbs[(a+b+g)%10]
        const sentence=person+' đang '+action+' ở '+place+'.'
        if(!r)return make('“'+sentence+'” Từ nào là tên người?',person,[action,place,'đang'],'Tên riêng '+person+' chỉ người thực hiện hoạt động.')
        if(r===1)return make('“'+sentence+'” Cụm từ nào trả lời câu hỏi “Ở đâu”?','ở '+place,[person,action,'đang '+action],'Địa điểm được nêu sau từ “ở”.')
        const second=verbs[(a+b+g+3)%10]
        const before=b%2===0
        return make('Ở '+place+', '+person+' '+action+(before?' trước khi ':' sau khi ')+second+'. Việc nào diễn ra trước?',before?action:second,[before?second:action,'Hai việc cùng lúc','Không có thông tin về thứ tự'],'Chú ý quan hệ thời gian mà “'+(before?'trước':'sau')+' khi” biểu thị.')
      }
      case 'tieng_anh':{
        const colour=adjectives[(a+g)%10],item=goods[b],next=goods[(b+g)%10]
        if(!r)return make(person+' has '+(colour==='orange'?'an ':'a ')+colour+' '+item+'. What colour is it?',colour,adjectives.slice(a%5).concat(adjectives),'Tính từ '+colour+' miêu tả màu của '+item+'.')
        if(r===1)return make(person+' puts the '+item+' under the '+colour+' '+next+'. What is on top?',next,[item,...goods.filter(v=>v!==item)],'Under nghĩa là ở dưới. Vật phía trên là '+next+'.')
        const third=goods[(b+g+1)%10===b?(b+2)%10:(b+g+1)%10]
        return make(person+' packs the '+colour+' '+item+' after the '+next+' but before the '+third+'. What goes '+(a%2?'first':'last')+'?',a%2?next:third,[item,next,third,'All at once'],'Thứ tự là '+next+' → '+item+' → '+third+'.')
      }
      case 'mi_thuat':{
        const unit=[shapes[a],shapes[(a+g)%10],shapes[(a+g+1)%10]]
        if(unit[2]===unit[0])unit[2]=shapes[(a+2)%10]
        const pos=b+4+r*10
        if(!r)return make('Viền tranh ở '+places[g-1]+' của '+person+' lặp '+unit.slice(0,2).join(' – ')+'. Hình thứ '+pos+' là gì?',unit[(pos-1)%2],shapes,'Vị trí lẻ lấy hình đầu, vị trí chẵn lấy hình sau.')
        if(r===1)return make('Dải '+unit.join(' – ')+' lặp từ trái sang phải. Hình thứ '+pos+' là gì?',unit[(pos-1)%3],shapes,'Chia vị trí thành nhóm ba hình rồi đếm phần còn lại.')
        const length=2*pos
        return num('Viền '+length+' ô đối xứng qua trục giữa. Hình '+shapes[a]+' của '+person+' ở ô '+x+' từ trái. Ô đối xứng là ô số mấy từ trái?',length+1-x,'Hai vị trí đối xứng có tổng bằng số ô cộng một.')
      }
      case 'khoa_hoc_vat_li':{
        const mass=g<3?1:g
        if(!r)return num(context+' đặt '+x+' g lên cân, thêm '+y+' g. Tổng khối lượng là mấy gam?',x+y,'Khối lượng các vật được cộng lại.')
        if(r===1)return num(context+' đo nhiệt độ '+(x+y)+' °C. Sau đó giảm '+y+' °C. Nhiệt kế chỉ bao nhiêu °C?',x,'Lấy nhiệt độ ban đầu trừ mức giảm.')
        if(g<4)return num(context+' có '+(x+y)+' ml nước, rót ra '+x+' ml rồi thêm '+g+' ml. Còn mấy ml?',y+g,'Trừ lượng đã rót rồi cộng lượng thêm.')
        return num('Xe của '+person+' đi đều '+(x*mass)+' m trong '+mass+' giây. Sau '+y+' giây kể từ lúc xuất phát xe đi mấy mét?',x*y,'Chia quãng đường cho thời gian để tìm số mét mỗi giây rồi nhân thời gian mới.')
      }
      case 'dia_li':{
        const dir=(a+b+g)%4
        if(g>=4&&r===2)return num('Bản đồ vùng '+place+' có 1 cm ứng với '+g+' km. Tuyến dài '+x+' cm, đi vòng thêm '+y+' km. Tổng quãng đường thực tế là bao nhiêu km?',x*g+y,'Đổi chiều dài bản đồ sang km rồi cộng đường vòng.')
        const turn=r===0?2:r===1?1:3
        return make(context+' quay về hướng '+directions[dir]+'. '+(r===0?'Phía sau là hướng nào?':r===1?'Rẽ phải một góc vuông thì nhìn về đâu?':'Rẽ phải rồi quay ngược lại thì nhìn về hướng nào?'),directions[(dir+turn)%4],directions,'Theo chiều kim đồng hồ là Bắc → Đông → Nam → Tây. Mỗi góc vuông là một bước.')
      }
      case 'tin_hoc':{
        if(!r)return num('Robot '+person+' ở ô '+x+', tiến '+y+' ô theo chiều tăng số. Robot dừng ở ô nào?',x+y,'Mỗi bước tiến tăng số ô lên một.')
        if(g<3)return num('Robot ở '+place+' tiến '+(x+y)+' bước rồi lùi '+y+' bước.'+(r===2?' Sau đó tiến thêm '+g+' bước.':'')+' Cách chỗ cũ mấy bước?',x+(r===2?g:0),'Cộng các bước tiến rồi trừ các bước lùi.')
        return num('Robot của '+person+' lặp '+y+' lần lệnh “tiến '+x+' bước'+(r===2?', lùi '+g+' bước':'')+'”. Tổng cộng robot tiến được bao nhiêu bước so với ban đầu?',y*(x-(r===2?g:0)),'Tính độ dịch chuyển của một lượt rồi nhân số lần lặp.')
      }
      case 'do_meo':{
        if(!r)return num(person+' xếp '+(x+1)+' cọc thẳng hàng tại '+place+'. Có mấy khoảng giữa hai cọc liên tiếp?',x,'Cọc đầu tiên chưa tạo khoảng nào.')
        if(r===1)return num('Trong cuộc đua ở '+place+', '+person+' vượt người hạng '+x+'. Ngay lúc đó bạn đứng thứ mấy?',x,'Bạn chiếm đúng vị trí của người vừa vượt.')
        return num('Ở '+place+', chuông gõ '+(x+1)+' tiếng trong '+(x*y)+' giây với các khoảng nghỉ đều nhau. Từ tiếng đầu đến tiếng thứ '+(x+3)+' mất mấy giây?',(x+2)*y,'Có ít hơn số tiếng chuông một khoảng nghỉ. Tìm độ dài một khoảng trước.')
      }
    }
  })
}
