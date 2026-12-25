export type Expedition =
  | {kind:'repair'; gaps:number[]; limit:number}
  | {kind:'rescue'; cells:string[]}
  | {kind:'tide'; gates:number[]; period:number; limit:number}

const routes:number[][]=[]
function extend(path:number[]){
  if(path.length===5){routes.push(path);return}
  for(const lane of [0,1,2])if(Math.abs(lane-(path.at(-1)??1))<=1)extend([...path,lane])
}
extend([])

export function expedition(rank:number,i:number):Expedition{
  const chapter=Math.floor(i/10)
  if(rank===1){
    const code=(i%10)*7+chapter
    const gaps=Array.from({length:3+chapter},(_,j)=>1+chapter+Math.floor(code/4**j)%4)
    return {kind:'repair',gaps,limit:gaps.reduce((s,g)=>s+Math.ceil(g/3),0)}
  }
  if(rank===2){
    const path=routes[(i*37+13)%routes.length]
    const cells=Array.from({length:15},(_,j)=>{
      const col=j%5,row=Math.floor(j/5)
      if(path[col]===row)return col===4?'Bến':col===2||chapter>0&&col===0?'SOS':'·'
      return col===4||row===(path[col]+1+i%2)%3||chapter===2&&col===3?'×':'·'
    })
    return {kind:'rescue',cells}
  }
  const period=3+chapter
  const gates=Array.from({length:5+2*chapter},(_,j)=>
    (Math.floor(i%10/period**(j%3))+j*j+2*j+(j>=3?(i+1)*(j+1):0))%period)
  // Tighten the storm deadline from two spare turns to an optimal crossing.
  const best=fastest(gates,period)
  return {kind:'tide',gates,period,limit:best+2-chapter}
}

// Earliest arrival with the engine boost still available or already spent.
function fastest(gates:number[],period:number){
  const arrivals=[[0,Infinity]]
  for(const [j,phase] of gates.entries()){
    const next=(t:number)=>Number.isFinite(t)?t+1+(phase-t%period+period)%period:Infinity
    arrivals.push([next(arrivals[j][0]),next(Math.min(arrivals[j][1],arrivals[j-1]?.[0]??Infinity))])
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
      if(e.cells[m]==='×')return state('Đá chắn lối! Chọn ô khác.')
      if(e.cells[m]!=='SOS'&&[pos,pos+5,pos+10].some(k=>e.cells[k]==='SOS'))
        return state('Còn người cần cứu ở cột này!')
      pos++
    }else{
      if(m>2||pos+m>size||m===2&&!boost)return state('Không thể tăng tốc ở đây.')
      if(m&&e.gates[pos+m-1]!==turn%e.period)return state('Sóng đang cao. Chờ đúng pha của nhịp đích.')
      if(m===2)boost=false
      pos+=m
      if(turn+1>=e.limit&&pos<size)return state('Bão đã tới! Hoàn tác và thử tăng tốc ở nhịp khác.')
    }
  }
  return state()
}
