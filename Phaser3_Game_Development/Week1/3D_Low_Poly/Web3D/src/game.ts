export type Level={name:string,hint:string,cards:string,grid:string[],start:number[],par:number}
export function initial(l:Level){
 const [x,y,d]=l.start
 return {x,y,d,n:l.grid.length,map:l.grid.join(''),open:false}
}
export type State=ReturnType<typeof initial>
export const tile=(s:State,x:number,y:number)=>x<0||y<0||x>=s.n||y>=s.n?'#':s.map[y*s.n+x]
export const dx=[0,1,0,-1],dy=[-1,0,1,0]
export function step(s:State,c:string):State|string{
 const a={...s}, vx=dx[s.d],vy=dy[s.d]
 const front=tile(s,s.x+vx,s.y+vy), beyond=tile(s,s.x+2*vx,s.y+2*vy)
 function put(x:number,y:number,t:string){
  const i=y*s.n+x
  a.map=a.map.slice(0,i)+t+a.map.slice(i+1)
 }
 if(c==='R'||c==='L')a.d=(s.d+(c==='R'?1:3))%4
 else if(c==='A'){
  if(tile(s,s.x,s.y)!=='S'||s.open)return 'Hãy đứng trên công tắc chưa bật!'
  a.open=true
 }else{
  if(c==='J'&&front!=='~')return 'Chỉ nhảy qua một ô nước!'
  if(c==='P'){
   if(front!=='C'||!'.~'.includes(beyond))return 'Cần thùng và chỗ trống phía sau!'
   put(s.x+vx,s.y+vy,'.')
   put(s.x+2*vx,s.y+2*vy,beyond==='~'?'+':'C')
  }
  a.x+=vx*(c==='J'?2:1)
  a.y+=vy*(c==='J'?2:1)
  const t=tile(a,a.x,a.y)
  if(t==='D'&&!s.open)return 'Bật công tắc để mở cổng!'
  if(t==='~')return 'Cẩn thận nước! Hãy nhảy qua.'
  if(t==='#'||t==='C')return 'Bị chặn rồi! Thử hướng khác nhé.'
  if(t==='B')put(a.x,a.y,'.')
 }
 return a
}
