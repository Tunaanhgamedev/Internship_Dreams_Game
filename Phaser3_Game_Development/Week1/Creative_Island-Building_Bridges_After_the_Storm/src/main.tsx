import {useEffect,useMemo,useRef,useState,type ReactNode} from 'react'
import {createRoot} from 'react-dom/client'
import {
  ChevronUp, ArrowLeft, ArrowRight, BookMarked, BookOpen, Boxes, Check, ChevronDown, ChevronRight,
  CircleHelp, Compass, Cpu, Eraser, Flag, Home, Languages, Lightbulb, LockKeyhole,
  Music2, Palette, Play, Plus, Puzzle, Redo2, RefreshCcw, Settings, SkipForward,
  Square, Star, TreePalm, Undo2, Users, Volume2, VolumeX, Waves, X, Zap, Calculator
} from 'lucide-react'
import '@fontsource-variable/nunito'
import '@fontsource-variable/baloo-2'
import './style.css'
import {Avatar,animalNames,Logo,Rating,Storybook} from './Art'
import {music,speak,tone} from './audio'
import {createWorld,type WorldProps} from './world'
import {bookId,award,classScore,emptyBook,furniture,profile,read,restoredIds,stars,update,wallet,write,type Profile,type RecordBook} from './progress'
import {fraction,levels,simulate,stageKeys,stages,type Draft,type Level,type SceneEvent} from './game'
import {Workshop,hints,extra} from './Workshop'

const icons:Record<string,typeof Star>={'Toán':Calculator,'Tiếng Việt':BookOpen,'Tiếng Anh':Languages,'Mĩ thuật':Palette,'Khoa học':Zap,'Địa lí':Compass,'Tin học':Cpu,'Đố mẹo':Puzzle,'Tổng hợp':Boxes}
const pad=(n:number)=>String(n).padStart(2,'0')
const groupOf=(l:Level)=>l.subject==='Vật lí'?'Khoa học':l.subject
import {ranks as difficulty,challenges,toSubjectId,toDifficultyId,advanceChallengeRound} from './challenges'
import {getCachedSubjectTotalCount,getFilteredCachedQuestions,preloadSubjectGrade,preloadWholeSubject,subscribeQuestionBank,type Grade} from './data/questions'
type Page='home'|'topics'|'map'|'game'|'island'|'class'|'journal'
type Popup='settings'|'profile'|'reset'|'won'|'preview'|'help'|null
function Modal({children,title,onClose}:{children:ReactNode;title:string;onClose:()=>void}){
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const el=ref.current!;el.showModal();return ()=>el.close()},[])
  return <dialog ref={ref} onCancel={onClose} aria-label={title} onClick={e=>{if(e.target===ref.current)onClose()}}>
    <div className="inside"><div className="bar"><h2>{title}</h2><button className="round" aria-label="Đóng" onClick={onClose}><X/></button></div>{children}</div>
  </dialog>
}
function IslandView(props:WorldProps){
  const canvas=useRef<HTMLCanvasElement>(null), world=useRef<ReturnType<typeof createWorld>|null>(null)
  const [failed,setFailed]=useState(false)
  useEffect(()=>{
    try{world.current=createWorld(canvas.current!,props)}catch(e){console.error(e);setFailed(true)}
    return ()=>world.current?.dispose()
  },[])
  const first=useRef(true)
  useEffect(()=>{
    if(first.current){first.current=false;return}
    world.current?.change(props)
  },[props.level,props.draft,props.action,props.decor,props.reduce,props.classCount,props.restored])
  return <div className="sea">
    <div className="oceanlines"/>
    <canvas ref={canvas} aria-label="Đảo Sáng Chế 3D" onClick={e=>{
      const bounds=e.currentTarget.getBoundingClientRect()
      const x=(e.clientX-bounds.left)/bounds.width
      props.onTouch?.(x<.36?'left':x>.64?'right':'middle')
    }}/>
    {failed&&<div className="fallback"><TreePalm/><span>🌴 🏝️</span><p>Cần bật WebGL để xem đảo 3D.</p></div>}
    {!props.level&&<><div className="cloud c1"/><div className="cloud c2"/><div className="cloud c3"/></>}
  </div>
}
const empty:Draft={}
function App(){
  const [save,setSave]=useState(read)
  const [local,setLocal]=useState(true)
  const [page,setPage]=useState<Page>('home')
  const [popup,setPopup]=useState<Popup>(null)
  const [filter,setFilter]=useState('Toán')
  const [rank,setRank]=useState(1)
  const [selected,select]=useState(1)
  const [hint,setHint]=useState(0)
  const [feedback,report]=useState<SceneEvent>()
  const [running,run]=useState<{events:SceneEvent[];index:number;auto:boolean}>()
  const [past,history]=useState<RecordBook[]>([])
  const [lot,setLot]=useState(0)
  const [pending,setPending]=useState<Page>('home')
  const [chosen,choose]=useState(0)
  const [grade,setGrade]=useState(1)
  const [prize,setPrize]=useState('')
  const [expanded,expand]=useState(false)
  const [gradePicker,pickGrade]=useState(false)
  const melody=save.melody
  const [toast,say]=useState('')
  const p=save.profiles[save.active]
  const list=useMemo(()=>levels(p.grade),[p.grade])
  const filteredLevels=useMemo(()=>list.filter(v=>v.difficulty===rank&&groupOf(v)===filter),[list,rank,filter])
  const mission=list.find(v=>v.number===selected)??filteredLevels[0]??list[0]
  const book=p.books[bookId(mission)]??emptyBook()
  const {draft:d,stage}=book
  const isGame=page==='game',home=page==='home'
  const funds=wallet(p)
  const restored=useMemo(()=>restoredIds(p),[p.rewards])
  const change=(next:Profile)=>setSave(s=>({...s,profiles:s.profiles.map((v,i)=>i===s.active?next:v)}))
  const event=running?.events[running.index]??feedback
  const action=event?.fail?'bad':event?'good':''
  const ongoing=p.last[p.grade]
  const total=classScore(save)
  const sound=save.sound
  const subject=(name:string)=>name==='Khoa học'?'Khoa học & Vật lí':name
  const items=filteredLevels
  const getStars=(l:Level)=>p.books[bookId(l)]?.stars??0
  const locked=(l:Level)=>{
    const sameGroup=list.filter(v=>v.difficulty===l.difficulty&&groupOf(v)===groupOf(l))
    const idx=sameGroup.findIndex(v=>v.number===l.number)
    return idx>0&&!getStars(sameGroup[idx-1])
  }
  const currentLevelIndex=filteredLevels.findIndex(v=>v.number===mission.number)
  const nextInDifficulty=currentLevelIndex>=0?filteredLevels[currentLevelIndex+1]:undefined
  const nextDifficultyLevel=useMemo(()=>{
    if(nextInDifficulty)return undefined
    for(let nextRank=rank+1;nextRank<=3;nextRank++){
      const nextBucket=list.filter(v=>v.difficulty===nextRank&&groupOf(v)===filter)
      if(nextBucket.length>0)return nextBucket[0]
    }
    return undefined
  },[nextInDifficulty,rank,list,filter])
  const [bankVersion,setBankVersion]=useState(0)
  useEffect(()=>subscribeQuestionBank(()=>setBankVersion(v=>v+1)),[])
  const activeSubjectId=toSubjectId(filter)
  const missionSubjectId=toSubjectId(mission.subject)
  const clampedGrade=Math.min(9,Math.max(1,p.grade)) as Grade
  useEffect(()=>{
    void preloadSubjectGrade(activeSubjectId,clampedGrade)
    void preloadWholeSubject(activeSubjectId)
    if(missionSubjectId!==activeSubjectId){
      void preloadSubjectGrade(missionSubjectId,clampedGrade)
    }
  },[activeSubjectId,missionSubjectId,clampedGrade])
  const next=nextInDifficulty??nextDifficultyLevel
  const missionChallenges=useMemo(()=>challenges(mission),[mission,bankVersion])
  const subjectTotalQuestions=useMemo(()=>getCachedSubjectTotalCount(activeSubjectId),[activeSubjectId,bankVersion])
  const bucketQuestionCount=useMemo(()=>getFilteredCachedQuestions(activeSubjectId,clampedGrade,toDifficultyId(rank)).questions.length,[activeSubjectId,clampedGrade,rank,bankVersion])
  const focus=event?.focus
  const playSound=(...notes:number[])=>{if(sound)tone(notes)}
  useEffect(()=>{setLocal(write(save))},[save])
  useEffect(()=>{
    if(!toast)return
    const handle=setTimeout(()=>say(''),3100)
    return ()=>clearTimeout(handle)
  },[toast])
  useEffect(()=>{
    if(!running?.auto)return
    const handle=setTimeout(()=>advance(true),save.reduced?460:event?.motion?1140:840)
    return ()=>clearTimeout(handle)
  },[running])
  useEffect(()=>{
    if(focus&&isGame)document.querySelector('[data-tool="'+focus+'"]')?.scrollIntoView({block:'nearest',behavior:'instant'})
  },[focus,stage])
  function silence(){
    window.speechSynthesis?.cancel()
    music(false)
  }
  function toggle(){
    if(sound)silence()
    else {tone([523,659]);music(melody)}
    setSave({...save,sound:!sound})
  }
  function readTask(text:string,en=false){
    if(!sound){say('Bật âm thanh để nghe lại đề.');return}
    if(!speak(text,en))say('Máy chưa có giọng phù hợp. Em có thể xem lời trên màn hình.')
  }
  function stop(){
    run(undefined);report(undefined);window.speechSynthesis?.cancel()
  }
  function go(to:Page){
    stop();setPage(to);setPopup(null);history([]);setHint(0);say('');expand(false);setMoving(undefined)
    music(sound&&melody)
    playSound(523,659)
  }
  function start(l:Level,design?:Draft){
    if(!l){
      console.error('[start] Không tìm thấy dữ liệu màn chơi để chuyển tiếp.',{filter,grade:p.grade,rank})
      say('Không tìm thấy dữ liệu màn tiếp theo. Vui lòng chọn màn trong danh sách.')
      return
    }
    const targetSubject=toSubjectId(l.subject)
    const targetGrade=Math.min(9,Math.max(1,l.grade)) as Grade
    setRank(l.difficulty);select(l.number);setFilter(groupOf(l))
    void preloadSubjectGrade(targetSubject,targetGrade).then(()=>{
      const qs=challenges(l)
      if(!qs.length){
        console.error('[start] Màn chơi không có câu hỏi hợp lệ trong ngân hàng dữ liệu.',{subject:l.subject,grade:l.grade,difficulty:l.difficulty,levelNumber:l.number})
      }
    })
    const b=p.books[bookId(l)]??emptyBook()
    const nextBook=design?{...b,draft:design,stage:l.id===15?2:0}:b
    change(update(p,l,nextBook))
    go('game')
    if(p.grade<=2&&sound&&!Object.keys(nextBook.draft).length) speak(l.task,l.id===4)
  }
  function showProfile(to:Page=page){
    pickGrade(to==='map'||to==='journal');setPending(to);choose(save.active);setGrade(p.grade);setPopup('profile')
  }
  function chooseProfile(selectedGrade=grade){
    const all=save.profiles.slice()
    all[chosen]={...all[chosen]??profile(chosen),grade:selectedGrade}
    setSave({...save,profiles:all,active:chosen})
    go(pending)
  }
  function enter(to:Page,subjectName?:string){
    if(subjectName)setFilter(subjectName)
    if(to==='map')showProfile(to)
    else go(to)
  }
  function editBook(next:RecordBook){
    if(running)return
    history(a=>[...a.slice(-49),book]);report(undefined)
    change(update(p,mission,next));playSound(540)
  }
  function edit(k:string,v:number[]){
    if(!!running)return
    if(mission.id===15&&k==='bank'&&d.bank&&v[0]!==d.bank[0]){
      say('Bến đã đổi. Kiểm tra lại trụ, biển, nơi giao gỗ và nhịp cầu.')
    }
    editBook({...book,draft:{...d,[k]:v}})
  }
  function reset(){
    stop();setPopup(null);setHint(0);history([])
    advanceChallengeRound(mission)
    setBankVersion(v=>v+1)
    change(update(p,mission,{...book,draft:{},stage:0}))
  }
  function clear(){
    const newDraft=mission.id===15?Object.fromEntries(Object.entries(d).filter(([key])=>!stageKeys[stage].includes(key))):{}
    editBook({...book,draft:newDraft})
  }
  function undo(){
    const b=past.at(-1)
    if(!b||running)return
    stop();history(a=>a.slice(0,-1));change(update(p,mission,b))
  }
  function advance(auto:boolean){
    if(!running){
      expand(false);setHint(0);report(undefined);window.speechSynthesis?.cancel()
      const result=simulate(mission,d,stage)
      run({events:result.events,index:0,auto})
      playSound(523)
      return
    }
    if(running.index+1<running.events.length){
      const index=running.index+1
      run({...running,index,auto})
      playSound(running.events[index].fail?247:659)
      return
    }
    const result=simulate(mission,d,stage)
    const last=result.events.at(-1)!
    run(undefined)
    if(!result.ok){
      report(last)
      if(last.stage!==stage)change(update(p,mission,{...book,stage:last.stage}))
      playSound(330,262)
      return
    }
    if(!result.complete){
      change(update(p,mission,{...book,stage:stage+1}));setHint(0);playSound(659,784)
      say('Xong chặng '+(stage+1)+'! Dụng cụ đã sẵn sàng.')
      return
    }
    const improved=award(p,mission,book,result)
    const gain=wallet(improved)
    setPrize([gain.wood>funds.wood?'+3 gỗ':'',gain.token>funds.token?'+'+(gain.token-funds.token)+' vật liệu':''].filter(Boolean).join(' • '))
    change(improved);report(last);setPopup('won')
    playSound(523,659,784,1047)
  }
  function touch(part:string){
    if(!isGame||running)return
    if(mission.id===9){
      if(part==='middle')say('Chọn phao hoặc bè làm điểm tựa giữa dòng.')
      else edit(part,[1])
    }else if(mission.id===1){
      say('Mỗi vạch dài '+fraction(1,mission.args[0],p.grade)+'. Chạm ván trong khay để ghép hoặc gỡ.')
    }else if(mission.id===11){
      say('Tháp cao '+mission.args[0]+' m • Khoảng ngang '+mission.args[1]+' m')
    }else say(mission.tip)
  }
  function back(){
    if(popup){setPopup(null);return}
    if(running){stop();return}
    go(isGame?'map':page==='map'?'topics':'home')
  }
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(popup)return
      if(e.key==='Escape')back()
      if(isGame&&e.ctrlKey&&e.key.toLowerCase()==='z'){e.preventDefault();undo()}
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  })
  const soundButton=<button className="round" aria-label={sound?'Tắt âm':'Bật âm'} onClick={toggle}>{sound?<Volume2/>:<VolumeX/>}</button>
  const heading:Record<Page,string>={home:'',game:mission.title,topics:'Chơi theo môn',map:subject(filter),journal:'Nhật ký sáng chế',island:'Đảo của em',class:'Công trình lớp'}
  const grades=[1,2,3,4,5,6,7,8,9]
  const subjectNames=Object.keys(icons).filter(k=>k!=='Tổng hợp')
  const [moving,setMoving]=useState<number>()
  function place(item:number){
    const decor=p.decor.slice();decor[lot]=item
    const np={...p,decor},cost=wallet(np)
    if(cost.wood<0||cost.token<0){say('Chơi thêm màn để nhận gỗ và vật liệu.');return}
    change(np);playSound(523,784)
  }
  function chooseLot(i:number){
    if(moving!==undefined){
      const decor=p.decor.slice()
      ;[decor[i],decor[moving]]=[decor[moving],decor[i]]
      change({...p,decor});setMoving(undefined)
    }
    setLot(i)
  }
  function bookContent(b:RecordBook,l:Level){
    return <div className="designs">{b.designs.map((s,i)=><button key={s.key} onClick={()=>start(l,s.draft)}>
      <BookMarked/> Bản {i+1}
      {l.id===1&&<span className="mini">{s.draft.planks.map((v,j)=><i key={j} style={{flex:v}}/>)}</span>}
      <ChevronRight/></button>)}</div>
  }
  const helpText=mission.id===15&&stage!==0?stage===1?
    ['Kiểm tra kích thước hai nhịp và đường điện.','Trụ bè giúp dành gỗ cho sân khấu.','Đo 4 ô ở nhịp đầu, rồi nối điện cho đèn.']:
    ['Nhìn từ trục giữa ra hai đầu.','Cảm biến phải chờ thuyền.','Bật còi, hạ chắn rồi chờ xe cuối qua.']:
    [hints[mission.id][0],mission.tip,mission.id===5?'Chọn cùng một hình ở hai ô sát trục.':hints[mission.id][1]]
  const prompt=mission.id!==15?mission.task:['Chọn bến cao, đặt trụ đối diện và giao gỗ.', 'Ghép hai nhịp cầu và cấp điện cho đèn.',mission.task][stage]
  const overView=page==='class'?empty:[31,16,1].map(n=>list.find(v=>v.number===n)).filter((v):v is Level=>!!v).map(l=>p.books[bookId(l)]?.designs.at(-1)?.draft).find(Boolean)??empty
  const nextLabel=mission.id===15&&stage<2?'Thử chặng':'Chạy thử'
  return <main className={'app '+page+(save.reduced?' reduced':'')+(expanded?' expanded':'')+(isGame&&mission.id===15?' festival':'')}>
    <div className="view" onDragOver={e=>{if(isGame&&!running)e.preventDefault()}} onDrop={e=>{
      const index=Number(e.dataTransfer.getData('application/x-van')||-1)
      if(isGame&&mission.id===1&&!running&&index>=0&&index<3)
        document.querySelector<HTMLButtonElement>('.wood button:nth-child('+(index+1)+')')?.click()
    }}>
      <IslandView level={isGame?mission:undefined} draft={isGame?d:overView} action={isGame?event:undefined}
        reduce={save.reduced} decor={p.decor} restored={restored} classCount={page==='class'?total:undefined} onTouch={touch}/>
    </div>
    <header>
      {home?<button className="profile" onClick={()=>showProfile()}><Avatar id={p.avatar}/><span>{animalNames[p.avatar%8]} {save.active+1}</span><ChevronDown size={19}/></button>:
      <><button className="round" aria-label="Trở về" onClick={back}><ArrowLeft/></button>
      <h1>{isGame&&<span>{pad(currentLevelIndex>=0?currentLevelIndex+1:1)} · </span>}{heading[page]}</h1></>}
      <div className="push"/>
      {isGame?<Rating value={book.stars}/>:<div className="wallet">
        <span><Star className="gold"/>{stars(p)}</span><i/><span><span className="log">🪵</span>{funds.wood}</span>
      </div>}
      {soundButton}
      {home?<button className="round" aria-label="Cài đặt" onClick={()=>setPopup('settings')}><Settings/></button>:
        <button className="round" aria-label="Trang chủ" onClick={()=>go('home')}><Home/></button>}
    </header>
    {home&&<>
      <section className="menu">
        <Logo/>
        <div className="ways">
          <button className="primary big" onClick={()=>enter('topics')}><Storybook/>Chơi theo môn<ChevronRight strokeWidth={4}/></button>
          <div className="twins">
            <button className="teal" onClick={()=>enter('map','Tổng hợp')}><Boxes/>Tổng hợp</button>
            <button className="purple" onClick={()=>enter('map','Đố mẹo')}><Puzzle/>Đố mẹo</button>
          </div>
          {ongoing&&<button className="resume" onClick={()=>start(list.find(l=>l.number===ongoing)??list[0])}><Play fill="currentColor"/>Tiếp tục · {list.find(l=>l.number===ongoing)?.title}</button>}
        </div>
      </section>
      <nav className="shortcuts">
        <button onClick={()=>go('island')}><span><TreePalm/></span>Đảo của em</button>
        <button onClick={()=>go('journal')}><span><BookMarked/></span>Nhật ký</button>
        <button onClick={()=>go('class')}><span><Users/></span>Công trình lớp</button>
      </nav>
    </>}
    {(page==='topics'||page==='map'||page==='journal')&&<div className="overlay">
      <div className="panel">
        <div className="bar"><h2>{page==='topics'?'Em thích môn nào?':page==='journal'?'Thiết kế của em':(filter==='Tổng hợp'?'Tổng hợp trên đảo':`${subject(filter)}${subjectTotalQuestions!==null?` · ${subjectTotalQuestions} câu hỏi`:''}`)}</h2>
          {page!=='topics'&&<button className="grade" onClick={()=>showProfile(page)}>Lớp {p.grade}<ChevronDown/></button>}</div>
        {page==='topics'&&<div className="topics">
          {subjectNames.map((s,i)=>{
            const Icon=icons[s]
            return <button key={s} className={'topic color'+i} onClick={()=>enter('map',s)}><Icon/>
              <b>{subject(s)}</b><small>Chọn lớp →</small></button>
          })}
        </div>}
        {page==='map'&&<div className="missions" key={filter+p.grade+rank}>
          <div className="row ranks">{[1,2,3].map(r=><button key={r} aria-pressed={rank===r} onClick={()=>setRank(r)}>{difficulty[r]}</button>)}</div>
          <h3>{subject(filter)} · Lớp {p.grade} · {difficulty[rank]}</h3>
          <p>{filter==='Tổng hợp'?'Hoàn thành công trình tổng hợp.':filter==='Đố mẹo'?`Mức ${difficulty[rank]} dùng chung Lớp 1–9 hiện có ${bucketQuestionCount} câu hỏi${subjectTotalQuestions!==null?` (tổng ${subjectTotalQuestions} câu Đố mẹo)`:''}.`:`Lớp ${p.grade} mức ${difficulty[rank]} có ${bucketQuestionCount} câu hỏi${subjectTotalQuestions!==null?` (tổng ${subjectTotalQuestions} câu cho cả Lớp 1–9)`:''}.`}</p>
          {items.map((l,idx)=>{
            const closed=locked(l)
            const qCount=challenges(l).length
            return <button className="mission" key={l.number} disabled={closed} onClick={()=>{select(l.number);setPopup('preview')}}>
              <span className="number">{closed?<LockKeyhole/>:pad(idx+1)}</span><span><b>{l.title}</b><small>{l.zone} · {difficulty[l.difficulty]} · {qCount} câu hỏi</small></span>
              <Rating value={getStars(l)}/><ChevronRight/></button>
          })}
          {items.length>1&&<p>Đạt 1 sao để mở nhiệm vụ kế tiếp trong môn.</p>}
        </div>}
        {page==='journal'&&<div className="missions">
          {list.filter(l=>getStars(l)).map(l=><article key={l.number}><div className="bar"><b>{l.title} · {difficulty[l.difficulty]}</b><Rating value={getStars(l)}/></div>
            {bookContent(p.books[bookId(l)],l)}</article>)}
          {!stars(p)&&<div className="blank"><BookMarked/><h3>Trang đầu còn trống</h3><p>Hoàn thành nhiệm vụ để lưu thiết kế của em vào đây.</p>
            <button className="primary" onClick={()=>enter('topics')}>Chọn nhiệm vụ<ArrowRight/></button></div>}
        </div>}
      </div>
    </div>}
    {isGame&&<>
      <aside className="tray">
        <div className="task"><div className="row">
          <h3>{prompt}</h3><button className="round" aria-label="Đọc lại nhiệm vụ" onClick={()=>readTask(prompt,mission.id===4)}><Volume2/></button>
        </div><div className="bonus"><Star className="gold"/>{extra(mission)}</div>
        {mission.id===15&&<div className="row steps">{stages.map((s,i)=><button key={s} disabled={!!running||i>stage} aria-pressed={stage===i} onClick={()=>editBook({...book,stage:i})}>{i+1}. {s}</button>)}</div>}
        </div>
        <fieldset disabled={!!running} className="tools" key={mission.number+'-'+stage}>
          {stage===0&&missionChallenges.map((card,i)=>{
            const field='question'+i
            return <div key={field} data-tool={field} className={'tool challenge '+(focus===field?'focus':'')}>
              <div className="label"><b>Câu hỏi · {i+1}/{missionChallenges.length}</b>
                <button className="round" aria-label="Đọc câu hỏi" onClick={()=>readTask(card.question,mission.id===4)}><Volume2/></button>
              </div>
              <p>{card.question}</p>
              <div className="row wrap">{card.choices.map((choice,j)=><button key={j} aria-pressed={d[field]?.[0]===j} onClick={()=>edit(field,[j])}>{choice}</button>)}</div>
              {hint>0&&<p>{card.hint}</p>}
            </div>
          })}
          <Workshop l={mission} d={d} edit={edit} stage={stage} focus={focus} hint={hint} read={readTask} won={book.stars>0}/>
        </fieldset>
        <div className="controls">
          <div className="row secondary">
            <button className="resize" disabled={!!running} aria-label={expanded?'Thu gọn khay':'Mở rộng khay'} onClick={()=>expand(!expanded)}>{expanded?<ChevronDown/>:<ChevronUp/>}</button>
            <button disabled={!!running||!past.length} aria-label="Hoàn tác" onClick={undo}><Undo2/><span>Hoàn tác</span></button>
            <button disabled={!!running} onClick={clear} aria-label="Xóa hết"><Eraser/><span>Xóa hết</span></button>
            <button disabled={!!running} onClick={()=>setPopup('reset')} aria-label="Đặt lại"><RefreshCcw/><span>Đặt lại</span></button>
            <button disabled={!!running} onClick={()=>{report(undefined);setHint(hint%3+1)}}><Lightbulb/>Gợi ý</button>
          </div>
          <div className="row actions">
            {running?<button className="stop" onClick={stop}><Square fill="currentColor"/>Dừng</button>:
              <button className="primary" onClick={()=>advance(true)}><Play fill="currentColor"/>{nextLabel}</button>}
            <button disabled={running?.auto} onClick={()=>advance(false)}><SkipForward/>{running?(running.index===running.events.length-1?'Kết quả':'Bước tiếp'):'Từng bước'}</button>
          </div>
        </div>
      </aside>
      {(event||!!hint)&&<div role="status" className={'bubble '+action}>
        {event?event.text:<><Lightbulb/>{hint}/3 · {helpText[hint-1]}</>}
        {!running&&<button aria-label="Đóng hướng dẫn" onClick={()=>{report(undefined);setHint(0)}}><X/></button>}
      </div>}
    </>}
    {page==='island'&&<aside className="tray other">
      <div className="bar"><h2>Trang trí đảo</h2><b>🪵 {funds.wood} · 💎 {funds.token}</b></div>
      <p>{moving!==undefined?'Chọn ô đất muốn chuyển tới.':'Chọn ô đất rồi đặt đồ. Thu hồi sẽ trả đủ vật liệu.'}</p>
      <div className="row lots">{p.decor.map((item,i)=><button key={i} aria-pressed={lot===i} onClick={()=>chooseLot(i)}>{item<0?i+1:['🪑','🍦','🌳','🗼'][item]}</button>)}</div>
      <div className="topics">{furniture.map((thing,i)=><button className="topic" key={i} onClick={()=>place(i)}>{['🪑','🍦','🌳','🗼'][i]} {thing.label}<small>{thing.wood} gỗ • {thing.token} 💎</small></button>)}</div>
      <div className="row"><button disabled={p.decor[lot]<0} onClick={()=>setMoving(moving===undefined?lot:undefined)}>{moving!==undefined?'Hủy':'Di chuyển'}</button>
        <button disabled={p.decor[lot]<0} onClick={()=>place(-1)}>Thu hồi</button></div>
      <button className="primary" onClick={()=>enter('topics')}>Kiếm thêm vật liệu<ChevronRight/></button>
    </aside>}
    {page==='class'&&<aside className="tray other">
      <h2>Cầu Ánh Sao</h2><p>Lớp trên máy này • {save.profiles.length} thành viên</p>
      <h3>{total} đoạn cầu</h3>
      <progress max={30} value={total}/>
      {['Dựng trụ','Ghép mặt cầu','Thắp sáng cầu'].map((s,i)=><div key={s} className="note">{total>=10*(i+1)?<Check/>:<Flag/>}{(i+1)*10} đoạn · {s}</div>)}
      {total>=30?<h3>🎉 Cầu Ánh Sao đã khánh thành!</h3>:<p>Mỗi bạn hoàn thành một màn mới sẽ góp thêm một đoạn cầu. Vật liệu cá nhân vẫn thuộc về em.</p>}
      <button onClick={()=>showProfile('home')}><Users/>Đổi hoặc thêm bạn</button>
      <button className="primary" onClick={()=>enter('topics')}>Cùng xây cầu</button>
    </aside>}
    {popup==='profile'&&<Modal title={gradePicker?(pending==='journal'?'Nhật ký':subject(filter)):'Kỹ sư nhí'} onClose={()=>setPopup(null)}>
      {!gradePicker&&<div className="people">
        {save.profiles.map((person,i)=><button key={i} aria-pressed={chosen===i} onClick={()=>{choose(i);setGrade(person.grade)}}><Avatar id={person.avatar}/>{animalNames[person.avatar%8]} {i+1}</button>)}
        <button aria-pressed={chosen===save.profiles.length} onClick={()=>{choose(save.profiles.length);setGrade(1)}}><Plus/>Thêm bạn</button>
      </div>}
      {gradePicker?<><h3>Em đang học lớp mấy?</h3>
      <div className="gradegrid">{grades.map(g=><button key={g} aria-pressed={grade===g} onClick={()=>chooseProfile(g)}>Lớp {g}</button>)}</div>
      <p>Mỗi môn có 108 câu hỏi chia đều cho 9 lớp (12 câu/lớp: 4 Dễ, 4 Trung bình, 4 Khó).</p></>:
      <button className="primary full" onClick={()=>chooseProfile()}>Chọn bạn <ArrowRight/></button>}
    </Modal>}
    {popup==='settings'&&<Modal title="Cài đặt" onClose={()=>setPopup(null)}>
      <div className="settings">
        <button aria-pressed={sound} onClick={toggle}><Volume2/>Âm thanh<span>{sound?'Bật':'Tắt'}</span></button>
        <button aria-pressed={melody} onClick={()=>{music(sound&&!melody);setSave({...save,melody:!melody})}}><Music2/>Nhạc nền<span>{melody?'Bật':'Tắt'}</span></button>
        <button aria-pressed={save.reduced} onClick={()=>setSave({...save,reduced:!save.reduced})}><Waves/>Giảm chuyển động<span>{save.reduced?'Bật':'Tắt'}</span></button>
        <button onClick={()=>setPopup('help')}><CircleHelp/>Hướng dẫn chơi<ChevronRight/></button>
      </div>
      <p>Tiến trình được lưu trên trình duyệt này.</p>
    </Modal>}
    {popup==='help'&&<Modal title="Cách chơi" onClose={()=>setPopup(null)}>
      <p>Sau cơn bão, các con đường trên đảo bị hỏng. Em hãy giúp xe sách và thuyền hàng trở lại nhé!</p>
      <p>Chọn lớp rồi chọn môn. Chạm vào dụng cụ để lắp thử. Dùng Từng bước để tìm chỗ cần sửa hoặc Chạy thử để xem cả hành trình.</p>
      <p>⭐ Hoàn thành nhiệm vụ<br/>⭐⭐ Đạt thêm mục tiêu phụ<br/>⭐⭐⭐ Thắng bằng hai thiết kế khác nhau và đạt mục tiêu phụ ít nhất một lần.</p>
      <button className="primary full" onClick={()=>setPopup(null)}>Đã hiểu</button>
    </Modal>}
    {popup==='preview'&&<Modal title={pad(currentLevelIndex>=0?currentLevelIndex+1:1)+' · '+mission.title} onClose={()=>setPopup(null)}>
      <div className="preview"><span>{['','📚','🪵','🌳','🏗️','🍃','💡','🗺️','🚢','⚓','⚖️','🥭','🏪','🔌','⛵','🎉'][mission.id]}</span>
        <div><strong>{mission.zone}</strong><p>{difficulty[mission.difficulty]} · {mission.goal}</p>{missionChallenges.length>0&&<small>Giải {missionChallenges.length} câu hỏi rồi chạy thử công trình.</small>}</div></div>
      <p className="bonus"><Star className="gold"/>{extra(mission)}</p>
      <p>Để đạt 3 sao, em hãy hoàn thành mục tiêu phụ và tìm thêm một cách làm khác.</p>
      <button className="primary full" onClick={()=>start(mission)}><Play fill="currentColor"/>{Object.keys(d).length?'Tiếp tục':'Bắt đầu'}</button>
    </Modal>}
    {popup==='reset'&&<Modal title="Đặt lại màn chơi?" onClose={()=>setPopup(null)}>
      <p>Gỡ toàn bộ thiết kế đang làm. Sao và các bản đã thắng vẫn được giữ.</p>
      <div className="row"><button onClick={()=>setPopup(null)}>Giữ lại</button><button className="primary" onClick={reset}>Đặt lại</button></div>
    </Modal>}
    {popup==='won'&&<Modal title={book.stars===3?'Kỹ sư tài ba!':'Hoàn thành!'} onClose={()=>{stop();setPopup(null)}}>
      <div className="victory"><Rating value={book.stars}/><h3>{event?.text}</h3>
        {prize&&<b>{prize}</b>}
        {book.stars<3&&<p>{book.stars===1?'Sao thứ hai • '+extra(mission):'Thử một thiết kế khác để nhận sao thứ ba.'}</p>}
      </div>
      {bookContent(book,mission)}
      <div className="row"><button onClick={()=>{stop();setPopup(null)}}><Redo2/>Cải tiến</button>
        <button className="primary" onClick={()=>next?start(next):go('map')}>{nextInDifficulty?'Màn tiếp':nextDifficultyLevel?('Lên mức '+difficulty[nextDifficultyLevel.difficulty]):'Danh sách màn'}<ChevronRight/></button></div>
    </Modal>}
    {(!local||toast)&&<div className="toast" role="status">{toast||'Bộ nhớ bị khóa. Tiến trình chỉ giữ trong lần chơi này.'}</div>}
  </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
