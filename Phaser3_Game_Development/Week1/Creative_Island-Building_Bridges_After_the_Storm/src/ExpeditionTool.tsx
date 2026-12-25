import {inspect,type Expedition} from './expeditions'

export function ExpeditionTool({e,moves,change,focus}:{e:Expedition;moves:number[];change:(v:number[])=>void;focus?:string}){
  const {pos,remaining,boost,error,done}=inspect(e,moves)
  const add=(m:number)=>change([...moves,m])
  const stopped=done||!!error
  return <div className={'tool '+(focus==='expedition'?'focus':'')} data-tool="expedition">
    {e.kind==='repair'?<>
      <b>Vá cầu · còn {e.limit-moves.length} tấm</b>
      <p>Lấp lần lượt từng khe. Ván chỉ được chạm tới trụ, không được vượt qua.</p>
      <div className="slots">{e.gaps.map((g,i)=><b key={i}>{i<pos?'✓':i===pos?'▶ '+remaining:g} </b>)}</div>
      <div className="row">{[1,2,3].map(m=><button key={m} disabled={stopped} onClick={()=>add(m)}>Ván {m}</button>)}</div>
    </>:e.kind==='rescue'?<>
      <b>Xuồng cứu hộ · cột {Math.min(5,pos+1)}/5</b>
      <p>Chọn từ cột trái sang phải, đi ngang hoặc chéo một ô. Đón tất cả SOS, theo mũi tên dòng chảy, tránh đá × rồi cập bến.</p>
      <div className="route flood">{e.cells.map((cell,i)=><button key={i}
        className={moves.at(-1)===i?'current':cell==='×'?'wet':''}
        aria-pressed={moves.includes(i)} disabled={stopped||i%5!==pos}
        aria-label={'Hàng '+(1+Math.floor(i/5))+', cột '+(i%5+1)+' '+cell}
        onClick={()=>add(i)}>{moves.includes(i)&&!['↗','→','↘'].includes(cell)?'✓':cell}</button>)}</div>
    </>:<>
      <b>Chạy trước bão · còn {e.limit-moves.length} lượt</b>
      <p>Mỗi lệnh tốn một lượt. Chỉ đến được nhịp có số trùng pha sóng hiện tại. Tăng tốc vượt hai nhịp một lần, bỏ qua nhịp giữa. Không được bỏ qua trạm ★.</p>
      <div className="slots">{e.gates.map((g,i)=><b key={i}>{i<pos?'✓':(i===pos?'▶ ':'')+(e.stops.includes(i)?'★':'')+(g+1)} </b>)}</div>
      <p>Pha {1+moves.length%e.period} · Pha tiếp theo {1+(moves.length+1)%e.period} · Chu kỳ {e.period} lượt</p>
      <div className="row wrap">{['Chờ','Tiến','Tăng tốc'].map((label,m)=><button key={m}
        disabled={stopped||m===2&&(!boost||e.stops.includes(pos)||pos+2>e.gates.length)} onClick={()=>add(m)}>{label}</button>)}</div>
    </>}
    <p role="status">{error||(done?'✓ Đã hoàn thành chặng này.':'')}</p>
    {!!moves.length&&<button onClick={()=>change(moves.slice(0,-1))}>Lùi một lượt</button>}
  </div>
}
