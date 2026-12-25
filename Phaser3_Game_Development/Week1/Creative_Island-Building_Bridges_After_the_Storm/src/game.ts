import {expedition,inspect,type Expedition} from './expeditions'
import {challenges,toDifficultyId,toSubjectId} from './challenges'
import type {SubjectId,DifficultyId,Grade,Question} from './data/questions'
type Session=Readonly<{subjectId:SubjectId;grade:Grade;difficulty:DifficultyId;levelNumber:number}>
export interface GradeVariant { grade:number; args:number[]; task:string; tip:string }
export interface LevelDefinition {
  id:number; title:string; subject:string; zone:string; rule:string; difficulty:number
  goal:string; bonus:string; variants:GradeVariant[]
}
export type Level = LevelDefinition & GradeVariant & {expedition?:Expedition;number:number;levelNumber:number;session:Session|null;offset:number;questionCount:number;queue?:Question[];span:number}
export type Draft = Record<string, number[]>
export type Motion = 'drive'|'fall'|'bump'|'fold'|'zip'|'short'|'sag'|'light'|'boat'|'wave'|'move'|'tilt'|'win'
export interface SceneEvent { focus:string; text:string; motion?:Motion; fail?:boolean; stage:number; item?:number }
const templates = Object.values(import.meta.glob<LevelDefinition>('./levels/*.json', {eager:true, import:'default'})).sort((a,b)=>a.id-b.id)
const landmarks='Bến Tre|Suối Mơ|Đồi Sim|Vịnh Ngọc|Bãi Cát|Rừng Dừa|Đảo Én|Làng Chài|Hồ Sen|Mũi Gió|Bến Cá|Suối Đá|Đồi Thông|Vịnh San Hô|Bãi Sao|Rừng Trúc|Đảo Sóc|Làng Gốm|Hồ Mây|Mũi Sóng|Bến Tàu|Suối Bạc|Đồi Nắng|Vịnh Trăng|Bãi Dài|Rừng Xanh|Đảo Chim|Làng Hoa|Hồ Ngọc|Hải Đăng'.split('|')
export function filterLevels(list:Level[],name:string,grade:number,rank:number){
  const subject=name==='Tổng hợp'?null:toSubjectId(name)
  return list.filter(l=>l.grade===grade&&l.difficulty===rank&&(subject===null?l.id===15:l.session?.subjectId===subject))
}
export function nextLevel(filteredLevels:Level[],l:Level){
  const currentLevelIndex=filteredLevels.indexOf(l)
  return currentLevelIndex<0?undefined:filteredLevels[currentLevelIndex+1]
}
const subjects=['toan','tieng_viet','tieng_anh','mi_thuat','khoa_hoc_vat_li','dia_li','tin_hoc','do_meo']
export function levels(grade:number):Level[]{
  if(!Number.isInteger(grade)||grade<1||grade>9)throw Error('Invalid grade')
  const result:Level[]=[]
  const groups=new Map<string,LevelDefinition[]>()
  for(const t of templates){
    if(!t.variants.some(v=>v.grade===grade))continue
    const name=t.subject==='Vật lí'?'Khoa học':t.subject
    groups.set(name,[...groups.get(name)??[],t])
  }
  for(const [name,group] of groups)for(const difficulty of [1,2,3]){
    const festival=name==='Tổng hợp'
    let offset=0
    for(let i=0;i<(festival?1:30);i++){
      const t=group[i%group.length],v=t.variants.find(v=>v.grade===grade)!
      const levelNumber=i+1,block=Math.floor(i/10)
      const questionCount=festival?0:difficulty===3?(i<20?3:4):difficulty+block
      const session=festival?null:Object.freeze({subjectId:toSubjectId(name),grade:grade as Grade,difficulty:toDifficultyId(difficulty),levelNumber})
      const span=2+difficulty+Math.floor(i/3)
      const args=[...v.args]
      let task=v.task,tip=v.tip
      if(i>=group.length||difficulty>1&&(t.id===1||t.id===2))switch(t.id){
        case 1:{
          const size=v.args[1]+Math.floor(i/6)+(difficulty===3?3:difficulty-1)
          // A pair of long planks works only on easy. Hard needs a fourth piece.
          if(difficulty===1)args.splice(0,4,2*size,size,size-1,1)
          if(difficulty===2)args.splice(0,4,2*size+1,size,size-1,2)
          if(difficulty===3)args.splice(0,4,2*size+4,size,size-2,3)
          task='Ghép đủ '+args[0]+(grade>3?' vạch cho cầu dài 1 m.':' ô để xe sách qua suối.')
          tip='Thử một tấm mỗi loại rồi kiểm tra phần còn thiếu.'
          break
        }
        case 2:args[0]=v.args[0]+2*(block+difficulty-1);task='Mua đúng '+args[0]+' m gỗ với '+args[0]*args[1]+(grade<3?' xu.':' nghìn.');break
        case 3:{
          const tree=(i+grade)%2
          const opposite=(i+difficulty)%3===0
          args.splice(0,args.length,opposite?1-tree:tree,tree)
          task='Đặt trụ ở bờ '+(opposite?'đối diện bờ có cây':'có cây')+', đặt biển trước dốc.'
          tip='Cây ở bờ '+(tree?'phải.':'trái.')
          break
        }
        case 4:args[0]=1+(i+grade)%9;args[1]=i%2;args[2]=Math.floor(i/2)%2
          task='Move '+args[0]+' '+(args[1]?'long':'short')+' plank'+(args[0]>1?'s':'')+' to the '+(args[2]?'east':'west')+' bank.'
          tip=args[2]?'East là bên phải.':'West là bên trái.';break
        case 5:args[0]=Math.min(8,args[0]+block);task='Tạo '+args[0]+' cặp đối xứng qua trục giữa.';tip='So sánh hai ô cách trục bằng nhau.';break
        case 6:{
          const route=[[1,4],[3,4],[4,5],[4,7],[1,5],[3,7]][(i+difficulty)%6]
          args.splice(0,args.length,...route.slice(0,grade>5?2:1))
          task='Nối dây qua công tắc ô '+(args[0]+1)+(args[1]?' và cảm biến ô '+(args[1]+1):'')+' đến đèn.'
          tip='Đếm ô từ trái sang phải, bắt đầu ở ô pin.'
          break
        }
        case 7:args[0]+=block;task='Nối hai kho khi nước lên '+args[0]+' m, tối đa 8 ô.';tip='Chọn ô cao hơn '+args[0]+' m.';break
        case 10:args[0]+=2*block;task='Cân kiện '+args[0]+' kg cách trục '+args[1]+' ô.';tip='Thử bao có khối lượng bằng một nửa ở xa gấp đôi.';break
        case 11:{
          const scale=1+block+difficulty
          args.splice(0,4,3*scale,4*scale,5*scale,3)
          task='Cắt dây nối tháp '+args[0]+' m với cọc cách chân tháp '+args[1]+' m.'
          tip='Hai cạnh vuông dài '+args[0]+' m và '+args[1]+' m.'
          break
        }
        case 9:args[0]=span;task='Bắc cầu '+2*span+' m bằng hai ván '+span+' m. Hai đầu ván cần chỗ tựa.';tip='Kiểm tra mốc '+span+' m.';break
      }
      const place=landmarks[(i+10*(difficulty-1))%30]
      const action=[
        ['Vá cầu','Dựng lối','Nối bờ'],
        ['Tìm người','Cứu đoàn thuyền','Giải cứu'],
        ['Vượt sóng','Thoát lũ','Đua với bão']
      ][difficulty-1][block]
      result.push({expedition:session?expedition(difficulty,i,subjects.indexOf(session.subjectId)*9+grade-1):undefined,...t,...v,args,task,tip,difficulty,levelNumber,session,offset,questionCount,span,
        number:i<group.length?t.id+15*(difficulty-1):10000*difficulty+100*t.id+levelNumber,
        title:festival?t.title:action+' · '+place,zone:festival?t.zone:t.zone+' · '+t.title,
        goal:festival?t.goal:action+' tại '+place+' · '+span+' nhịp · '+t.goal})
      offset+=questionCount
    }
  }
  return result
}
export const sum = (a:number[]=[])=>a.reduce((s,v)=>s+v,0)
export const pick = (d:Draft,k:string,fallback=-1)=>d[k]?.[0]??fallback
export const count = (d:Draft,k:string)=>pick(d,k,0)
export const rules = ['Hạ chắn','Bật còi','Chờ trống','Nâng cầu','Hạ cầu','Mở chắn']
export const flowers = ['Lá','Sóng','Hoa']
export const stages = ['Chọn tuyến','Dựng cầu','Khai hội']
export const stageKeys = [
  ['question0','question1','question2','question3','bank','post','sign','cargo','packs','pairs'],
  ['pier','a','b','wire','lampA','lampB','master'],
  ['seq','sensor','pattern']
]
export const stagesOf = (id:number,key:string)=> id===15?Math.max(0,stageKeys.findIndex(a=>a.includes(key))):0
export const halfSize=(l:Level)=>l.id===15?2+Math.floor((l.grade-1)/3):l.args[0]
export const motif=(l:Level)=>l.id===5?l.args.slice(1):[0,1]
export const breakPoint=(l:Level)=>l.id===15?4:l.args[0]
export const boards=(d:Draft)=>count(d,'packs')+2*count(d,'pairs')
export const spent=(d:Draft,one=6,two=11)=>count(d,'packs')*one+count(d,'pairs')*two
export const available=(l:Level,d:Draft)=> l.grade>5?boards(d):12
export const used=(d:Draft)=>count(d,'a')+count(d,'b')+(pick(d,'pier')===0?2:0)
export const remaining=(l:Level,d:Draft)=>available(l,d)-used(d)
export const ropeLength=(l:Level)=>l.args[2]+l.args[3]
export function fraction(n:number,total:number,grade:number){
  if(grade<=3)return n+' ô'
  if(grade===5)return (n/total).toLocaleString('vi-VN')+' m'
  const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a
  const g=gcd(n,total)
  return n===total?'1 m':n/g+'/'+(total/g)+' m'
}
export function heights(l:Level){
  const h=l.args[0]
  // Two dry detours surround the flooded centre. Extra obstacles shift with the tide.
  return [1,1,1,1,1,1,h%2?0:1,-1,h%2?1:0,1,1,1,1,1,1].map(n=>n+h)
}
export function payout(l:Level,shop:number){
  const [qty,price,percent,b]=l.args
  return qty*(price*100-(shop===0?price*(100-percent):100*b))/100
}
export function packages(l:Level,d:Draft){
  return [0,1,2].map(i=>sum(l.args.slice(0,4).filter((_,n)=>d.trip?.[n]===i)))
}
export function bridgeSteps(l:Level,d:Draft){
  const [total,...sizes]=l.args
  return {total,sizes,laid:sum(d.planks),counts:sizes.map(n=>d.planks?.filter(k=>k===n).length??0)}
}
export const newDraft=():Draft=>({})
export function simulate(l:Level,d:Draft,stage=0){
  const {id,grade,args}=l
  const [n,m,p,q]=args
  const events:SceneEvent[]=[]
  let bonus=false, key='', section=0
  const at=(k:string)=>pick(d,k)
  const amount=(k:string)=>count(d,k)
  function show(focus:string,text:string,motion?:Motion,item?:number){
    if(!events.at(-1)?.fail) events.push({focus,text,motion,stage:section,item})
  }
  function check(condition:boolean,k:string,text:string,bad?:Motion){
    if(!condition&&!events.at(-1)?.fail) events.push({focus:k,text,fail:true,motion:bad,stage:section})
    return condition
  }
  function instructions(side:number){
    const bank = side?'phải':'trái'
    if(!check(at('post')===side,'post','Trụ cần ở bờ '+bank+'. Hãy nhìn lại hai bờ.'))return
    show('post','Đã dựng trụ ở bờ '+bank+'.','move')
    check(at('sign')===0 || (id===3&&at('sign')===1),'sign','Xe gặp dốc trước khi thấy biển. Đặt biển sớm hơn.')
    show('sign','Xe nhìn thấy biển trước dốc.')
  }
  function mirror(){
    const len=halfSize(l), a=d.pattern??[]
    for(let i=0;i<len;i++){
      if(!check(a[i]>=0&&a[len*2-1-i]>=0,'pattern','Còn thiếu họa tiết ở cặp '+(i+1)+' tính từ ngoài vào.'))return
      if(!check(a[i]===a[len*2-1-i],'pattern','Cặp '+(i+1)+' từ ngoài vào chưa giống nhau.'))return
    }
    show('pattern','Hai cánh lan can khớp nhau.','wave')
    const rhythm=motif(l)
    bonus=a.slice(0,len).every((v,i)=>v===rhythm[i%rhythm.length])
    key=a.slice(0,len).join('')
  }
  function route(flood:boolean){
    const k=flood?'path':'wire', path=d[k]??[],end=flood?9:8
    const terrain=heights(l)
    let last=flood?5:0
    for(const cell of path){
      const width=flood?5:3
      if(!check(Math.abs(cell%width-last%width)+Math.abs(Math.floor(cell/width)-Math.floor(last/width))===1,k,'Có một đoạn bị đứt. Hãy nối hai ô kề cạnh.'))return
      if(flood&&!check(terrain[cell]>n,k,'Ô '+(cell+1)+' ngập nước. Đi vòng qua vùng cao.','wave'))return
      last=cell
    }
    if(!check(last===end,k,flood?'Đường chưa đến kho B.':'Dây chưa nối đến đèn.')) return
    if(flood){
      if(!check(path.length<=8,k,'Hết đường trước khi tới kho. Hãy rút ngắn tuyến.'))return
      show(k,'Tuyến khô dài '+path.length*(grade<3?1:10)+(grade<3?' ô.':' m.'),'drive')
      bonus=path.length<=6
    }else{
      if(!check(path.includes(breakPoint(l)),k,'Chưa đi qua công tắc. Đèn vẫn tắt.'))return
      if(id===6&&m!==undefined&&!check(path.includes(m),k,'Cảm biến ở ô '+(m+1)+' chưa được nối.'))return
      show(k,'Công tắc đóng. Dòng điện đi trọn một vòng.','light')
      bonus=path.length-1<=4
    }
    key=path.join('-')
  }
  function lights(){
    for (const name of ['A','B']){
      const wire=at('lamp'+name)
      if(!check(wire>=0,'lamp'+name,'Chưa nối nhánh '+name+' vào nguồn.'))return
    }
    show('lampA','Đóng nguồn. Hai đèn sáng.','light')
    for (const name of ['A','B']){
      const other=name==='A'?'B':'A'
      if(!check(at('lamp'+name)!==2,'lamp'+name,'Tháo '+other+' làm '+name+' tắt theo. Hãy cấp nguồn riêng.'))return
      show('lamp'+name,'Tháo '+other+', đèn '+name+' vẫn sáng.','light',other==='A'?0:1)
    }
    bonus=at('master')===1
    if(bonus)show('master','Ngắt công tắc tổng. Cả hai đèn tắt.')
    key=[at('lampA'),at('lampB')].join('-')
  }
  function traffic(){
    const seq=d.seq??[]
    if(!check(seq.length>=2&&seq.slice(0,2).includes(0)&&seq.slice(0,2).includes(1),'seq','Cần hạ chắn và bật còi trước khi kiểm tra cầu.'))return
    show('seq',rules[seq[0]]+' rồi '+rules[seq[1]].toLowerCase()+'. Xe mới dừng trước chắn.')
    for(const i of [2,3,4,5]){
      const why=['','','Chờ xe cuối cùng rời cầu.','Cầu còn thấp, thuyền chưa qua được.','Cầu còn mở, xe chưa đi được.','Xe đang đợi mở chắn.']
      if(!check(seq[i]===i,'seq','Lệnh '+(i+1)+'. '+why[i])) return
      show('seq',['','','Xe cuối đã qua cầu.','Nâng cầu cho đoàn thuyền đi qua.','Hạ cầu sau khi thuyền qua.','Mở chắn cho xe tiếp tục đi.'][i],i===3?'boat':i===4?'wave':'drive')
    }
    bonus=at('sensor')===1
    if(id===15)check(bonus,'sensor','Chỉ có xe mà cầu vẫn nâng. Chọn cảm biến thuyền.')
    else show('sensor',bonus?'Chỉ có xe. Cầu giữ nguyên.':'Chưa có thuyền nhưng cầu lại nâng.',bonus?'drive':'boat')
    key=seq.join('')
  }

  const cards=challenges(l)
  if(cards.length!==l.questionCount){
    check(false,'question0','Chưa đủ câu hỏi đúng môn. Hãy mở lại màn.')
    return {events,ok:false,key,bonus:false,complete:false}
  }
  for(const [i,card] of cards.entries()){
    const field='question'+i
    if(!check(at(field)===card.answer,field,at(field)<0?'Hãy giải bài '+(i+1)+' trước khi chạy.':card.hint))break
  }
  if(l.expedition){
    const run=inspect(l.expedition,d.expedition??[])
    if(!check(run.done,'expedition',run.error||'Hoàn thành chặng '+l.title+' trước khi chạy thử.'))
      return {events,ok:false,key,bonus:false,complete:false}
    show('expedition',l.title+' thành công!','light')
  }
  switch(id){
    case 1:{
      const {laid,counts}=bridgeSteps(l,d)
      check((d.planks??[]).every(v=>args.slice(1).includes(v)),'planks','Kho ván đã đổi. Hãy bỏ ván cũ và ghép lại.')
      show('planks','Mặt cầu dài '+laid+' / '+n+' vạch.')
      check(laid>=n,'planks','Còn hở '+(n-laid)+' vạch.','fall')
      check(laid<=n,'planks','Ván vượt bờ '+(laid-n)+' vạch.','bump')
      show('planks','Vừa khít! Xe sách tới trường.','drive')
      bonus=counts.every(Boolean); key=counts.join('-'); break
    }
    case 2:{
      const qty=boards(d),money=n*m-spent(d,m,p)
      check(money>=0,'pairs','Thiếu '+(-money)+' tiền. So sánh hai cỡ gói.')
      check(qty===n,'packs',qty<n?'Còn thiếu '+(n-qty)+' m.':'Đã mua thừa '+(qty-n)+' m.')
      show('packs','Giao đủ '+n+' m. Tiết kiệm '+money+(grade<3?' xu.':' nghìn.'),'drive')
      key=amount('pairs').toString();bonus=money>=n/2*(m*2-p);break
    }
    case 3:
      instructions(n)
      if(at('roof')===2)check(false,'roof','Mái che ở sau dốc. Hãy chuyển lại gần biển.')
      show('roof','Đội thợ đã mở đường.','drive')
      bonus=at('roof')===1;key=String(at('sign'));break
    case 4:
      check(at('load')===m,'load',m?'Cẩu nhấc nhầm ván ngắn.':'Cẩu nhấc nhầm ván dài.')
      check(amount('qty')===n,'qty','Kiểm tra số ván. Đang có '+amount('qty')+' tấm.')
      check(at('compass')===1,'compass','La bàn chỉ Đông sang phải. Xem lại nhãn East và West.')
      check(at('cargo')===p,'cargo','Hàng đang ở sai bờ. Hãy đọc lại phiếu.','move')
      show('cargo','Giao tới bờ '+(p?'đông':'tây')+(amount('crane')?' qua bến phà.':' bằng cẩu ở cầu.'),'move')
      bonus=at('rope')===1-p
      key=String(amount('crane'));break
    case 5:mirror();break
    case 6:route(false);break
    case 7:route(true);break
    case 8:traffic();break
    case 9:
      check(at('left')===1,'left','Chưa có ván từ bờ trái.')
      check(at('pier')>=0,'pier','Giữa dòng chưa có chỗ tựa!','fold')
      show('pier','Đã kiểm tra điểm neo ở giữa suối.')
      check(at('right')===1,'right','Thiếu ván nối sang bờ phải.')
      show('right','Hai ván đều có chỗ tựa.','drive')
      bonus=at('pier')===1;key=String(at('pier'));break
    case 10:{
      const torque=sum((d.weights??[]).map((v,i)=>v*(i+1)))
      show('weights',grade<=2?'Thả tay để quan sát cầu.':'Bên trái '+n*m+' • Bên phải '+torque)
      check(torque===n*m,'weights',torque<n*m?'Bên trái thấp hơn. Đẩy bao ra xa trục.':'Bên phải thấp hơn. Kéo bao lại gần trục.','tilt')
      show('weights','Cầu đã nằm ngang!','drive')
      bonus=(d.weights??[]).filter(Boolean).length===1&&sum(d.weights)<n
      key=Array.from({length:4},(_,i)=>d.weights?.[i]??0).join('-');break
    }
    case 11:{
      const cut=amount('cut')
      show('cut','Thả giỏ theo dây dài '+cut+' m.')
      check(cut*cut>=n*n+m*m,'cut','Dây chưa tới cọc. Thử cắt dài hơn.','short')
      check(cut*cut<=n*n+m*m,'cut','Dây bị võng, giỏ dừng giữa đường.','sag')
      show('cut','Giỏ tới chợ! √('+n+'² + '+m+'²) = '+p+' m.','zip')
      bonus=at('rail')===1&&ropeLength(l)-cut>=q
      key=String(amount('peg'));break
    }
    case 12:
      check(at('shop')>=0,'shop','Hãy chọn một nhà cung cấp.')
      check(payout(l,at('shop'))>0,'shop','Tiền thu về chưa vượt chi phí.')
      show('shop','Lãi '+payout(l,at('shop'))+' nghìn.','drive')
      bonus=at('shop')===0;key=String(at('shop'));break
    case 13:lights();break
    case 14:{
      const bins=packages(l,d)
      check(sum(bins)===n+m+p+q,'trip','Vẫn còn kiện trên bờ.')
      for(const [i,kg] of bins.entries()) if(kg){
        if(!check(kg<=args[4],'trip','Chuyến '+(i+1)+' quá tải '+(kg-args[4])+' kg.','tilt')){
          if(events.at(-1)?.motion==='tilt')events.at(-1)!.item=i
          break
        }
        show('trip','Bè chở '+kg+' kg ở chuyến '+(i+1)+'.','boat',i)
      }
      key=[0,1,2].map(i=>args.slice(0,4).filter((_,j)=>d.trip?.[j]===i).sort((a,b)=>a-b).join('-')).filter(Boolean).sort().join('/')
      bonus=bins.filter(Boolean).length===2;break
    }
    case 15:{
      const east=at('bank'),high=grade>5
      check(east===0||east===1,'bank','Bến thấp bị ngập. Chọn một bến cao.','wave')
      instructions(1-east)
      if(high)check(spent(d)<=72&&boards(d)<=12&&boards(d)>0,'packs','Mua 1–12 đơn vị gỗ với tối đa 72 nghìn.')
      check(at('cargo')===east,'cargo','Gỗ chưa ở đúng bến. Điều cẩu tới '+(east?'East.':'West.'),'move')
      show('cargo','Kho gỗ sẵn sàng ở bến '+(east?'đông.':'tây.'),'move')
      if(stage<1)break
      section=1
      check(at('pier')===0||at('pier')===1,'pier','Chọn trụ gỗ hoặc neo bè ngoài luồng thuyền.','fold')
      check(remaining(l,d)>=0,'a','Không đủ gỗ. Đổi kiểu trụ hoặc mua thêm.')
      check(amount('a')===4,'a','Nhịp đầu chưa vừa với điểm tựa 4 ô.')
      check(amount('b')===5-east,'b','Đo lại khoảng cách từ trụ đến bờ bên kia.')
      show('pier','Hai nhịp vừa khít. Còn '+remaining(l,d)+' gỗ.')
      if(high) lights();else route(false)
      if(stage<2)break
      section=2
      mirror()
      traffic()
      show('pattern','Hai cánh chim khép lại. Khai hội!','win')
      bonus=remaining(l,d)>=3
      key=east+'-'+at('pier');break
    }
  }
  const ok=events.length>0&&!events.at(-1)?.fail
  return {events,ok,key,bonus:ok&&bonus,complete:ok&&(id!==15||stage===2)}
}
