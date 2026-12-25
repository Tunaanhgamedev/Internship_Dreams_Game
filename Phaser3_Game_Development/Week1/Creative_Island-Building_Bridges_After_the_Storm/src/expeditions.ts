export type Expedition =
  | {kind:'repair'; gaps:number[]; limit:number}
  | {kind:'rescue'; cells:string[]}
  | {kind:'tide'; stops:number[]; gates:number[]; period:number; limit:number}

const routes:number[][]=[]
function extend(path:number[]){
  if(path.length===4){routes.push(path);return}
  for(const lane of [0,1,2])if(Math.abs(lane-(path.at(-1)??1))<=1)extend([...path,lane])
}
extend([])

// A course has its own permutation. The same saved level always reopens the same puzzle.
export function expedition(rank:number,i:number,course:number):Expedition{
  const chapter=Math.floor(i/10)
  if(rank===1){
    // Three short gaps encode distinct moves. Long gaps need two boards each.
    const code=(course*11+i*7)%27
    const gaps=Array.from({length:3},(_,j)=>1+Math.floor(code/3**j)%3)
    for(let j=0;j<chapter;j++)gaps.push(4+(course+i+j)%3)
    if(course%2)gaps.reverse()
    return {kind:'repair',gaps,limit:3+chapter*2}
  }
  if(rank===2){
    // The first column is a free approach. Currents, SOS and rocks determine
    // the last four columns, which are distinct across all thirty routes.
    const path=routes[(i*17+course*7)%routes.length]
    const cells=Array.from({length:15},(_,j)=>{
      const col=j%5,row=Math.floor(j/5)
      if(!col)return row===(path[0]+1+i%2)%3?'×':'·'
      const lane=path[col-1]
      if(col===4)return lane===row?'Bến':'×'
      if(col===1||chapter===2&&col===3)return lane===row?'SOS':'·'
      if(col===2&&chapter>0)return lane===row?['↗','→','↘'][path[2]-lane+1]:'×'
      if(col===3&&chapter>0)return '·'
      return lane===row?'·':'×'
    })
    return {kind:'rescue',cells}
  }
  const period=3+chapter
  const code=(course*13+i*7)%period**3
  const gates=Array.from({length:5+2*chapter},(_,j)=>
    j<3?Math.floor(code/period**j)%period:(j*j+2*j+(course+i+1)*(j+1))%period)
  const stops=[0,1,2]
  if(chapter===2)stops.push(4+(course+i)%3)
  const best=fastest(gates,period,stops)
  return {kind:'tide',gates,period,stops,limit:best+2-chapter}
}

// Earliest arrival with the engine boost still available or already spent.
function fastest(gates:number[],period:number,stops:number[]){
  const arrivals=[[0,Infinity]]
  for(const [j,phase] of gates.entries()){
    const next=(t:number)=>Number.isFinite(t)?t+1+(phase-t%period+period)%period:Infinity
    arrivals.push([next(arrivals[j][0]),next(Math.min(arrivals[j][1],stops.includes(j-1)?Infinity:arrivals[j-1]?.[0]??Infinity))])
  }
  return Math.min(...arrivals.at(-1)!)
}

export function inspect(e:Expedition,moves:number[]){
  let pos=0,remaining=e.kind==='repair'?e.gaps[0]:0,boost=true
  const size=e.kind==='repair'?e.gaps.length:e.kind==='rescue'?5:e.gates.length
  const state=(error='')=>({pos,remaining,boost,error,done:!error&&pos===size})
  for(const [turn,m] of moves.entries()){
    if(pos>=size||!Number.isInteger(m)||m<0)return state('Lệnh thừa hoặc không hợp lệ.')
    if(e.kind==='repair'){
      if(m<1||m>3||m>remaining)return state('Ván vượt trụ. Hãy chọn tấm ngắn hơn.')
      remaining-=m
      if(!remaining)remaining=e.gaps[++pos]??0
      if(turn+1+Math.ceil(remaining/3)+e.gaps.slice(pos+1).reduce((s,g)=>s+Math.ceil(g/3),0)>e.limit)
        return state('Thiếu ván cho khe sau. Thử tấm dài hơn.')
    }else if(e.kind==='rescue'){
      const row=Math.floor(m/5)
      if(m>=15||m%5!==pos||Math.abs(row-(turn?Math.floor(moves[turn-1]/5):1))>1)
        return state('Đi sang cột kế bên, chỉ lệch tối đa một hàng.')
      const current=['↗','→','↘'].indexOf(e.cells[moves[turn-1]])
      if(current>=0&&row!==Math.floor(moves[turn-1]/5)+current-1)
        return state('Nước xiết! Đi theo mũi tên của ô vừa qua.')
      if(e.cells[m]==='×')return state('Đá chắn lối! Chọn ô khác.')
      if(e.cells[m]!=='SOS'&&[pos,pos+5,pos+10].some(k=>e.cells[k]==='SOS'))
        return state('Còn người cần cứu ở cột này!')
      pos++
    }else{
      if(m>2||pos+m>size||m===2&&!boost)return state('Không thể tăng tốc ở đây.')
      if(m===2&&e.stops.includes(pos))return state('Phải ghé trạm ★ trước khi tăng tốc.')
      if(m&&e.gates[pos+m-1]!==turn%e.period)return state('Sóng đang cao. Chờ đúng pha của nhịp đích.')
      if(m===2)boost=false
      pos+=m
      if(turn+1>=e.limit&&pos<size)return state('Bão đã tới! Hoàn tác và thử tăng tốc ở nhịp khác.')
    }
  }
  return state()
}
