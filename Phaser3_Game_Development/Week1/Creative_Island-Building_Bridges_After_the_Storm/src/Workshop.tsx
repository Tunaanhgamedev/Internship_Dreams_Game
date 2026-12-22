import { useState, type ReactNode } from 'react'
import { Anchor, BatteryFull, CircleMinus, CirclePlus, Flag, Flower, Hand, Leaf, Lightbulb, MapPin, Package, Power, Radio, Sailboat, Ship, Trees, Volume2, Waves } from 'lucide-react'
import { available, boards, breakPoint, bridgeSteps, count, flowers, fraction, halfSize, heights, motif, packages, pick, remaining, ropeLength, rules, spent, type Draft, type Level } from './game'

export const hints=[
  [],
  ['Nhìn khoảng trống ở đầu cầu.','Đặt một ván dài sát bờ trái.'],
  ['So sánh giá từng gói.','Đổi hai gói nhỏ thành một gói đôi.'],
  ['Tìm bờ có cây và chiều xe chạy.','Đặt biển ở đầu đường rồi mới đến mái che.'],
  ['Tìm từ chỉ độ dài và hướng trên phiếu.','Gắn nhãn West bên trái và East bên phải.'],
  ['Bắt đầu từ hai ô xa trục nhất.','Đặt lá ở cả hai đầu. Tiếp đến là sóng.'],
  ['Đèn chỉ sáng khi công tắc nằm trên đường dây.','Từ nguồn, chọn ô kề cạnh theo hướng công tắc.'],
  ['Tìm các ô cao hơn mực nước.','Từ A, thử đi lên hàng trên cùng.'],
  ['Kiểm tra thứ tự trước khi nâng cầu.','Bật còi và hạ chắn, sau đó chờ cầu trống.'],
  ['Xem hai vật có biểu tượng neo.','Neo một vật nổi vào giữa dòng.'],
  ['Quan sát phía bị nghiêng.','Đặt bao nặng bằng nửa kiện ở khoảng cách gấp đôi.'],
  ['Nối đỉnh tháp và cọc thành tam giác vuông.','Cộng hai diện tích. Tìm số có bình phương bằng tổng.'],
  ['So sánh giá sau khi giảm.','Trừ phần được giảm khỏi đơn giá A trước khi nhân số tấm.'],
  ['Đường dây qua đèn khác sẽ bị ngắt khi tháo đèn đó.','Nối trực tiếp đèn A vào hai cực nguồn.'],
  ['Xem chuyến nào đang nặng nhất.','Ghép kiện nhẹ nhất với kiện nặng nhất.'],
  ['Kiểm tra hướng xe và bến nhận hàng.','Chọn bến cao phía đông, đặt trụ phía tây.']
]
type Props={won:boolean;l:Level;d:Draft;stage:number;edit:(key:string,values:number[])=>void;focus?:string;hint:number;read:(text:string,english?:boolean)=>void}
const fill=(arr:number[]|undefined,i:number,v:number,n:number,empty=-1)=>Array.from({length:n},(_,j)=>i===j?v:arr?.[j]??empty)
export function Workshop({l,d,stage,edit,focus,hint,read,won}:Props){
  const {id,grade:g,args}=l, [n,m,p,q]=args
  const [stamp,setStamp]=useState(0)
  const [bag,setBag]=useState(1)
  const [measure,setMeasure]=useState(false)
  const at=(k:string)=>pick(d,k),qty=(k:string)=>count(d,k)
  const set=(k:string,v:number)=>edit(k,[v])
  const area=(k:string,label:ReactNode,children:ReactNode)=><div data-tool={k} className={'tool '+(focus===k?'focus ':'')+(hint===3&&!focus?'guide':'')}><div className="label">{label}</div>{children}</div>
  function options(k:string,label:ReactNode,choices:ReactNode[],def=-1){
    return area(k,label,<div className="row wrap">{choices.map((s,i)=><button key={i} aria-pressed={pick(d,k,def)===i} onClick={()=>set(k,i)}>{s}</button>)}</div>)
  }
  function stepper(k:string,name:string,max:number,unit=''){
    return area(k,<span>{name}</span>,<div className="row stepper"><button aria-label={'Bớt '+name} disabled={!qty(k)} onClick={()=>set(k,qty(k)-1)}><CircleMinus/></button>
      <b>{qty(k)} {unit}</b><button aria-label={'Thêm '+name} disabled={qty(k)>=max} onClick={()=>set(k,qty(k)+1)}><CirclePlus/></button></div>)
  }
  function shop(target:number,price:number,double:number){
    const unit=g<3&&id!==15?'xu':'nghìn'
    return <><div className="pair">{stepper('packs',(id===15?'1 gỗ':'1 m')+' • '+price+' '+unit,target)}{stepper('pairs',(id===15?'2 gỗ':'2 m')+' • '+double+' '+unit,Math.ceil(target/2))}</div>
      <div className="pile" aria-label="Gỗ đã chọn">{Array.from({length:target},(_,i)=><i className={i<boards(d)?'packed':''} key={i}/>)}</div>
      <div className="note"><Package/>{boards(d)} / {target} {id===15?'gỗ':'m'} • Còn {target*price-spent(d,price,double)} {unit}</div></>
  }
  function directions(){
    const bank=id===3?(m??n):1-at('bank')
    return <>{area('post',id===3?'Bờ nào cần trụ?':'Đặt trụ đối diện bến đã chọn',<div className="row">
      {['Bờ trái','Bờ phải'].map((v,i)=><button key={v} aria-pressed={at('post')===i} onClick={()=>set('post',i)}>{bank===i&&id===3?<Trees/>:<MapPin/>}{v}</button>)}</div>)}
      {options('sign',id===3?'Xe chạy từ trái sang phải → Dốc':at('bank')===0?'Xe đi từ Tây sang Đông →':'← Xe đi từ Đông sang Tây',id===3?['Đầu đường','Gần chân dốc','Sau dốc']:['Trước dốc','Sau dốc'])}</>
  }
  function route(flood=false){
    const k=flood?'path':'wire',path=d[k]??[],start=flood?5:0,end=flood?9:8,last=path.at(-1)??start,w=flood?5:3
    const terrain=heights(l)
    const toggle=(i:number)=>{
      if(i===start)edit(k,[])
      else if(path.includes(i))edit(k,path.slice(0,path.indexOf(i)))
      else edit(k,[...path,i])
    }
    return area(k,flood?'Chọn ô kề cạnh từ A tới B. Màu xanh có sóng là nước.':'Chạm ô kề cạnh từ pin qua công tắc tới đèn.',<>
      <div className={'route '+(flood?'flood':'')}>{Array.from({length:w*3},(_,i)=>{
        const near=Math.abs(i%w-last%w)+Math.abs(Math.floor(i/w)-Math.floor(last/w))===1
        const wet=flood&&terrain[i]<=n,active=path.includes(i)||i===start
        const sign=i===start?(flood?'A':<BatteryFull/>):i===end?(flood?'B':<Lightbulb/>):flood?(wet?<Waves/>:terrain[i]+' m'):i===breakPoint(l)?<Power/>:id===6&&i===m?<Radio/>:i+1
        return <button key={i} aria-label={'Ô '+(i+1)+(wet?' ngập':'')} className={(wet?'wet ':'')+(i===last?'current':'')} aria-pressed={active} disabled={!active&&(!near||last===end)} onClick={()=>toggle(i)}>{sign}{path.includes(i)&&<small>{path.indexOf(i)+1}</small>}</button>
      })}</div>
      <div className="note">{flood?(g<3?path.length+' / 8 ô':path.length*10+' / 80 m • 10 m mỗi ô'):'Công tắc ở ô '+(breakPoint(l)+1)+' • Có dây về nguồn'} • Chạm lại để gỡ</div>
    </>)
  }
  function lamps(){
    const lines=['Trực tiếp','Qua thanh dẫn','Qua đèn kia']
    const live=at('lampA')>=0&&at('lampB')>=0
    const lamp=(name:string,y:number)=>{
      const wire=at('lamp'+name)
      return <g><path d={wire===2?'M30 '+(102-y)+' H93 V'+y+' H270':wire===1?'M30 '+y+' h25 v-10 h190 v10 h25':'M30 '+y+' H270'}
        stroke={wire===2?'#f38238':wire<0?'#91b9bd':'#15857f'} strokeDasharray={wire<0?'5 6':undefined}/>
        <circle cx="150" cy={y} r="15" fill={live?'#ffe458':'white'}/><text x="150" y={y+5} textAnchor="middle" fill="#143f60" stroke="none">{name}</text>
      </g>
    }
    return <><div className="note"><BatteryFull/>Nguồn {g} V • Hai cực + và −</div>
      <svg className="circuit" viewBox="0 0 300 102" stroke="#24566f" strokeWidth="3" fill="none" aria-label="Sơ đồ hai đèn">
        <path d="M30 79 V7 H128 M172 7 H270 V79"/>
        <path d="M128 3 V12 M136 0 V15 M136 7 H172"/>{lamp('A',32)}{lamp('B',76)}
      </svg>
      {['A','B'].map(ch=><div key={ch}>{options('lamp'+ch,<><Lightbulb/> Nối đèn {ch} vào nguồn</>,lines)}</div>)}
      {options('master','Công tắc tổng',['Không lắp','Lắp trước chỗ chia nhánh'],0)}</>
  }
  function mirror(){
    const half=halfSize(l)
    return area('pattern','Chọn hình rồi chạm các ô hai bên trục',<>
      <div className="row">{[Leaf,Waves,Flower].map((Icon,i)=><button key={i} aria-pressed={stamp===i} onClick={()=>setStamp(i)}><Icon/>{flowers[i]}</button>)}</div>
      <div className="mirror">{[0,1].map(side=><div className="squares" key={side}>{Array.from({length:half},(_,j)=>{
        const i=side?half+j:half-1-j,v=d.pattern?.[i]??-1, Icon=[Leaf,Waves,Flower][v]
        return <button aria-label={'Ô '+(i+1)+' '+(flowers[v]??'trống')} className={'pattern p'+v} key={i} onClick={()=>edit('pattern',fill(d.pattern,i,stamp,half*2))}>{Icon?<Icon/>:'+'}</button>
      })}</div>)}</div>
    </>)
  }
  function sequence(){
    const a=d.seq??[]
    return <>{area('seq','Xếp 6 lệnh cho cầu nâng',<>
      <div className="slots">{!a.length&&'Chạm lệnh bên dưới để xếp vào đây'}{a.map((v,i)=><button key={v} onClick={()=>edit('seq',a.filter(k=>k!==v))}>{i+1}. {rules[v]} ×</button>)}</div>
      <div className="row wrap">{[3,0,5,1,4,2].map(i=><button key={i} disabled={a.includes(i)} onClick={()=>edit('seq',[...a,i])}>{g<4?['🚧 ','📢 ','⏳ ','↗ ','↘ ','🚗 '][i]:''}{rules[i]}</button>)}</div>
    </>)}{options('sensor','Khi nào chạy chuỗi lệnh?',['Mọi lúc','Có thuyền'],0)}</>
  }
  switch(id){
    case 1:{
      const {total,sizes,laid,counts}=bridgeSteps(l,d)
      return area('planks',<><span>Kho ván</span><b>{laid} / {total} vạch</b></>,<>
        <div className="row wood">{sizes.map((v,i)=>{
          const stock=Math.floor(total/v)-counts[i]
          return <button key={i} draggable={stock>0&&laid<=total} onDragStart={e=>e.dataTransfer.setData('application/x-van',String(i))} disabled={stock===0||laid>total} onClick={()=>edit('planks',[...d.planks??[],v])}>
            <span className="board" style={{width:(v/sizes[0]*60+22)+'%'}}>{g<=3?'•'.repeat(v):''}</span>
            {(g<=2||hint===3)&&!laid&&!i&&<Hand className="pointer"/>}
            <span>{fraction(v,total,g)} <small>×{stock}</small></span></button>
        })}</div>
        <div className="slots">{!laid?'Chạm một tấm ván để ghép cầu':d.planks.map((v,i)=><button key={i} onClick={()=>edit('planks',d.planks.filter((_,j)=>i!==j))}>{fraction(v,total,g)} ×</button>)}</div>
        {(hint>1||g<3)&&<div className="ruler">{Array.from({length:total},(_,i)=><i className={i<laid?'on':''} key={i}>{i+1}</i>)}</div>}
      </>)
    }
    case 2:return shop(n,m,p)
    case 3:return <>{directions()}{options('roof','Mái che',['Chưa lắp','Giữa biển và dốc','Qua khỏi dốc'],0)}</>
    case 4:{
      const order='Move one rope to the '+(p?'west':'east')+' bank.'
      return <>{options('load','Loại ván',['Short • Ngắn','Long • Dài'])}
        {stepper('qty','Số lượng',9)}
        {options('compass','Gắn nhãn • Tây ← La bàn → Đông',['East | West','West | East'])}
        {options('cargo','Đưa hàng đến',['Bờ trái','Bờ phải'])}
        {options('crane','Đường giao',['Cẩu tại cầu','Qua bến phà'],0)}
        {options('rope',<button className="listen" onClick={()=>read(order,true)}><Volume2/>{order}</button>,['Dây sang trái','Dây sang phải'])}</>
    }
    case 5:return mirror()
    case 6:return route()
    case 7:return route(true)
    case 8:return sequence()
    case 9:return <>{options('pier','Chạm vật nổi để neo giữa suối',[<><Anchor/> Phao</>,<><Sailboat/> Bè trống</>])}
      <div className="note">{at('pier')===1?'Bè làm trụ nổi. Phao vẫn chở hàng.':at('pier')===0?'Phao đang đỡ ván ở giữa suối.':'Cả phao và bè đều có móc neo.'}</div>
      <div className="row">{['left','right'].map((k,i)=><button data-tool={k} className={focus===k?'focus':''} aria-pressed={at(k)===1} key={k} onClick={()=>set(k,1-qty(k))}><span className="board"/>Ván {i?'phải':'trái'} {n} m</button>)}</div></>
    case 10:return area('weights','Chọn bao rồi chạm vị trí cách trục 1–4 ô',<>
      <div className="row wrap">{[...new Set([1,n/2,n,0])].map(v=><button key={v} aria-pressed={v===bag} onClick={()=>setBag(v)}>{v?v+' kg':'Gỡ'}</button>)}</div>
      <div className="row">{[1,2,3,4].map(v=><button key={v} className="bag" onClick={()=>edit('weights',fill(d.weights,v-1,bag,4,0))}><small>Ô {v}</small>{d.weights?.[v-1]?d.weights[v-1]+' kg':'+'}</button>)}</div>
    </>)
    case 11:return <>
      <div className="row"><button onClick={()=>setMeasure(!measure)}><Flag/>{measure?'Cao '+n+' m ⟂ Ngang '+m+' m':'Đo tháp và cọc'}</button></div>
      {(measure||hint>0)&&<svg className="circuit" viewBox="0 0 280 115" aria-label="Đo tam giác vuông">
        <path fill="#ddf6f6" stroke="#176879" strokeWidth="3" d="M60 7 V88 H220 Z"/><path d="M60 78 h10 v10" fill="none" stroke="#176879"/>
        <g fill="#143f60"><text x="8" y="56">{n} m</text><text x="121" y="110">{m} m</text><text x="138" y="36">{qty('cut')} m</text></g>
      </svg>}
      {hint>1&&<div className="note">Hai hình vuông • {n}² + {m}² = {n*n+m*m} m²</div>}
      {stepper('cut','Cắt từ cuộn '+ropeLength(l)+' m',ropeLength(l),'m')}
      <input aria-label="Điểm cắt" type="range" min={0} max={ropeLength(l)} value={qty('cut')} onChange={e=>set('cut',+e.target.value)}/>
      {options('rail','Dư '+(ropeLength(l)-qty('cut'))+' m',['Cất lại','Làm tay vịn '+q+' m'],0)}
      {won?options('peg','Vị trí cọc',['Bến phải','Bến trái'],0):<div className="note">Qua màn để mở cọc ở bến đối diện.</div>}</>
    case 12:return <>{options('shop','Giá mỗi ván • nghìn đồng',['A • '+m+' giảm '+p+'%','B • '+q])}
      {at('shop')>=0&&<div className="note">{n} tấm × {at('shop')===0?m+' × (100% − '+p+'%)':q} = {n*(at('shop')===0?m*(100-p):q*100)/100} nghìn</div>}</>
    case 13:return lamps()
    case 14:return <>{area('trip','Chọn chuyến cho từng kiện hàng',<>
      {args.slice(0,4).map((weight,i)=><div key={i} className="row"><b><Package/> {weight} kg</b>{[0,1,2].map(j=><button key={j} aria-pressed={d.trip?.[i]===j} onClick={()=>edit('trip',fill(d.trip,i,j,4))}>{j+1}</button>)}</div>)}
      <div className="note"><Ship/>{packages(l,d).map((v,i)=><span key={i}>{v}/{args[4]} kg</span>)}</div>
    </>)}</>
    case 15:{
      const east=at('bank')===1
      if(stage===0)return <>
        {options('bank','Nước lên 2 m • Chọn bến cao',['Tây 4 m','Đông 3 m','Nam 1 m'])}
        {directions()}
        {g>5&&shop(12,6,11)}
        {options('cargo','Giao gỗ đến bến đã chọn',['West','East'])}</>
      if(stage===1)return <>
        <div className="note">Kho {available(l,d)} gỗ • Còn {remaining(l,d)} • {g>5?'1 gỗ = 10 m':'1 gỗ = 1 ô'}</div>
        {options('pier','Điểm tựa ngoài luồng tàu',['Trụ gỗ • 2','Neo bè • 0','Bè trong luồng'])}
        <div className="pair">{stepper('a',g>5?'Nhịp 1 • 40 m':'Nhịp 1 • 4 ô',8)}{stepper('b','Nhịp 2 • '+(g>5?(east?40:50)+' m':(east?4:5)+' ô'),8)}</div>
        {g>5?lamps():route()}</>
      return <>{mirror()}{sequence()}</>
    }
  }
}

export function extra(l:Level){
  if(l.id===5)return 'Từ trái, lặp nhịp '+motif(l).map(v=>flowers[v].toLowerCase()).join(' – ')+'.'
  if(l.id===2)return 'Còn ít nhất '+l.args[0]/2*(2*l.args[1]-l.args[2])+(l.grade<3?' xu.':' nghìn.')
  if(l.id===7)return 'Dùng tối đa '+(l.grade<3?'6 ô.':'60 m.')
  if(l.id===12)return 'Lãi ít nhất '+(l.args[0]*l.args[1]*l.args[2]/100)+' nghìn.'
  return l.bonus
}
