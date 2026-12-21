import {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {initial,step,tile,type State,type Level} from './game.ts'
import {createBoard} from './board.ts'
import './style.css'

const cards:Record<string,string[]>={F:['↑','Đi'],L:['↶','Trái'],R:['↷','Phải'],J:['↟','Nhảy'],P:['⇥','Đẩy'],A:['⏻','Mở']}
const stars=(n:number)=>'★'.repeat(n)+'☆'.repeat(3-n)
let audio:AudioContext|undefined
function tone(hz:number,delay=0){
 try{
  audio??=new AudioContext()
  void audio.resume()
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay
  o.type='sine';o.frequency.value=hz
  g.gain.setValueAtTime(.105,t);g.gain.exponentialRampToValueAtTime(.001,t+.22)
  o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.24)
 }catch{}
}
function read(){
 try{
  const a=JSON.parse(localStorage.getItem('robo-v1')||'{}')
  if(Array.isArray(a.best)&&a.best.length===levels.length&&a.best.every((x:number)=>Number.isInteger(x)&&x>=0&&x<=3))
   return {best:a.best as number[],sound:a.sound!==false}
 }catch{}
 return {best:levels.map(()=>0),sound:true}
}
function save(best:number[],sound:boolean){
 try{localStorage.setItem('robo-v1',JSON.stringify({best,sound}))}catch{}
}
function Game(){
 const [{best,sound},settings]=useState(read)
 const [index,select]=useState(0),l=levels[index]
 const [code,program]=useState(''),[busy,lock]=useState(false),[active,mark]=useState(-1)
 const [error,fail]=useState(''),[won,win]=useState(0),[menu,show]=useState(false)
 const host=useRef<HTMLDivElement>(null),bar=useRef<HTMLDivElement>(null)
 const view=useRef<ReturnType<typeof createBoard>|null>(null)
 const state=useRef(initial(l)),pc=useRef(0),epoch=useRef(0)
 const [left,count]=useState(0)
 const pins=(s:State)=>s.map.split('B').length-1
 useEffect(()=>{
  const b=view.current=createBoard(host.current!)
  b.draw(state.current)
  return ()=>{epoch.current++;b.dispose()}
 },[])
 useEffect(()=>{
  const el=bar.current
  if(el){if(active<0)el.scrollLeft=el.scrollWidth
   else el.children[active]?.scrollIntoView({block:'nearest',inline:'nearest'})}
 },[active,code])
 function reset(next=index,clear=false){
  epoch.current++;pc.current=0;state.current=initial(levels[next])
  view.current?.draw(state.current);count(0);mark(-1);fail('');win(0);lock(false)
  if(clear)program('')
  select(next);show(false)
 }
 function edit(value:string){
  if(busy)return
  if(active>=0||error)reset()
  program(value);if(sound)tone(490)
 }
 async function run(single:boolean){
  if(busy||!code)return
  if(error)reset()
  lock(true)
  const id=++epoch.current
  if(sound)tone(360)
  function animate(a:State,b:State,c:string){
   const start=performance.now()
   return new Promise<boolean>(resolve=>{
    function frame(t:number){
     if(id!==epoch.current)return resolve(false)
     const p=Math.min(1,Math.max(0,(t-start)/(c==='J'?590:425)))
     view.current?.draw(a,b,c,p)
     if(p<1)requestAnimationFrame(frame);else resolve(true)
    }
    requestAnimationFrame(frame)
   })
  }
  do{
   const i=pc.current,c=code[i],a=state.current,b=step(a,c)
   mark(i)
   if(typeof b==='string'){
    fail(b);if(sound)tone(152)
    if(!await animate(a,a,'!'))return
    break
   }
   if(!await animate(a,b,c))return
   state.current=b;pc.current++;view.current?.draw(b);count(pins(initial(l))-pins(b))
   if(sound)tone(pins(b)<pins(a)?990:570)
   if(tile(b,b.x,b.y)==='G'){
    const score=pins(b)?1:pc.current<=l.par?3:2
    const scores=best.slice();scores[index]=Math.max(best[index],score)
    settings({best:scores,sound});save(scores,sound)
    if(sound){tone(660,.11);tone(830,.24);tone(1100,.36)}
    if(!await animate(b,b,'*'))return
    win(score);break
   }
   if(pc.current===code.length){
    fail('Hết thẻ rồi! Thêm lệnh để đến cờ nhé.')
    if(sound)tone(174)
    if(!await animate(b,b,'!'))return
    break
   }
  }while(!single)
  lock(false)
 }
 const total=pins(initial(l))
 return <main>
  <header>
   <button aria-label="Chọn màn" disabled={busy} onClick={()=>show(true)}>☷</button>
   <div><small>MÀN {String(index+1).padStart(2,'0')}　<span>{stars(best[index])}</span></small><strong>{l.name}</strong></div>
   <button aria-label="Âm thanh" onClick={()=>{save(best,!sound);settings({best,sound:!sound});if(!sound)tone(720)}}>{sound?'♫':'×'}</button>
  </header>
  <div className={'hint '+(error?'bad':'')} role="status">{error||l.hint}</div>
  <div className="world" ref={host}/>
  <section>
   <div className="line">Chương trình <em>{code.length} / {l.par} ★</em>
    <button disabled={busy||!code} onClick={()=>reset(index,true)}>Xóa hết</button></div>
   <div className="bar" ref={bar}>{code?Array.from(code,(c,i)=>
    <button key={i} aria-label={'Xóa '+cards[c][1]} disabled={busy} className={c+(active===i?(error?' wrong':' current'):'')} onClick={()=>edit(code.slice(0,i)+code.slice(i+1))}>{cards[c][0]}</button>):<small>＋ Chọn thẻ bên dưới</small>}</div>
   <div className="line">Kho thẻ {total>0&&<em>⚡ {left}/{total} pin</em>}</div>
   <div className="deck">{Object.keys(cards).map(c=><button key={c} disabled={busy||!l.cards.includes(c)} className={l.cards.includes(c)?c:'locked'} title={l.cards.includes(c)?cards[c][1]:'Mở ở màn sau'} onClick={()=>edit(code+c)}><b>{cards[c][0]}</b>{cards[c][1]}</button>)}</div>
   <div className="controls">
    <button onClick={()=>reset()}>↺ Đặt lại</button>
    <button disabled={busy||!code} onClick={()=>run(true)}>Từng bước</button>
    <button disabled={busy||!code} onClick={()=>run(false)}>▶ Chạy</button>
   </div>
  </section>
  {(menu||won>0)&&<aside><article>{menu?<><h2>Chọn màn</h2><div className="levels">{levels.map((v,i)=><button key={i} title={v.name} disabled={i>0&&!best[i-1]} onClick={()=>reset(i,true)}>{i+1}<br/><span>{stars(best[i])}</span></button>)}</div><button onClick={()=>show(false)}>Quay lại</button></>:<>
   <h2>{index===levels.length-1?'Hoàn thành hành trình!':'Giỏi lắm!'}</h2>
   <h1>{stars(won)}</h1><p>{left}/{total} pin · {pc.current}/{l.par} thẻ</p>
   <button onClick={()=>reset()}>Chơi lại</button>
   <button className="next" onClick={()=>index+1===levels.length?show(true):reset(index+1,true)}>{index+1===levels.length?'Chọn màn':'Màn tiếp →'}</button>
  </>}</article></aside>}
 </main>
}
const root=createRoot(document.getElementById('root')!)
let levels:Level[]
Promise.all(Array.from({length:12},(_,i)=>fetch('./levels/'+(i+1)+'.json').then(r=>r.json()))).then(data=>{
 levels=data;root.render(<Game/>)
}).catch(()=>root.render(<button onClick={()=>location.reload()}>Không tải được màn. Thử lại</button>))
