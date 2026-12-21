import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {dx,dy,type State} from './game.ts'

export function createBoard(host:HTMLElement){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 host.append(renderer.domElement)
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-4,4,4,-4,.1,80)
 camera.position.set(4,10,8);camera.lookAt(0,0,0)
 const sun=new T.DirectionalLight(0xfff5d8,2.1)
 sun.position.set(-3,8,4)
 scene.add(sun,new T.HemisphereLight(0xffffff,0xc5d8fc,1.85))
 const terrain=new T.Group(),bot=new T.Group()
 scene.add(terrain,bot)
 const shapes={box:new T.BoxGeometry(),round:new RoundedBoxGeometry(1,1,1,1,.16),
  rock:new T.DodecahedronGeometry(.53),disk:new T.CylinderGeometry(.5,.5,1,12),
  cone:new T.ConeGeometry(.56,1,7),arrow:new T.ConeGeometry(.55,1,3)}
 const paints=new Map<string,T.MeshStandardMaterial>()
 function part(g:T.Group,color:string,x:number,y:number,z:number,w:number,h:number,d:number,shape:keyof typeof shapes='box'){
  if(!paints.has(color))paints.set(color,new T.MeshStandardMaterial({color,flatShading:true}))
  const m=new T.Mesh(shapes[shape],paints.get(color)!)
  m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m
 }
 const white='#fffdf3',ink='#173552',mint='#0dc9ab',gold='#ffb515'
 part(bot,'#49886a',0,.018,0,.66,.02,.53,'disk')
 part(bot,mint,0,.36,0,.47,.34,.38,'round')
 part(bot,white,0,.71,0,.77,.53,.59,'round')
 part(bot,ink,0,.72,-.257,.68,.39,.16,'round')
 for(const i of [-1,1]){
  part(bot,'#79ffff',i*.145,.74,-.343,.075,.17,.04,'round')
  part(bot,ink,i*.163,.129,0,.233,.2,.32,'round')
  part(bot,white,i*.313,.369,0,.15,.27,.23,'round')
  part(bot,mint,i*.373,.708,0,.08,.25,.26,'round')
  part(bot,'#7cd51c',i*.132,1.1,0,.37,.143,.2,'rock').rotation.z=i*.52
 }
 part(bot,'#379745',0,1,0,.05,.23,.05)
 const arrow=part(bot,'#ff502d',0,.09,-.56,.53,.43,.1,'arrow')
 arrow.rotation.x=-Math.PI/2
 let n=4,last='',crate:T.Group|undefined
 function resize(){
  const w=host.clientWidth||1,h=host.clientHeight||1
  renderer.setSize(w,h,false)
  const height=Math.max(n*1.06+1.2,(n*1.39+.4)*h/w)
  camera.top=height/2;camera.bottom=-height/2
  camera.right=height*w/h/2;camera.left=-camera.right;camera.updateProjectionMatrix()
  renderer.render(scene,camera)
 }
 const observer=new ResizeObserver(resize);observer.observe(host)
 function build(s:State){
  n=s.n;terrain.clear();crate=undefined
  for(let i=0;i<n*n;i++){
   const g=new T.Group(),x=i%n,z=Math.floor(i/n),t=s.map[i]
   g.position.set(x-(n-1)/2,0,z-(n-1)/2);terrain.add(g)
   part(g,'#a56340',0,-.394,0,.994,.54,.994,'round')
   part(g,'#e89c56',0,-.244,0,1,.21,1)
   part(g,t==='~'?'#20bdee':(x+z)%2?'#98dc52':'#b6e967',0,-.094,0,.99,.19,.99,'round')
   if(t==='~')for(const k of [-1,1])part(g,'#9ef7ff',k*.129,.009,k*.21,.34,.019,.047)
   if(t==='+')for(let j=-2;j<=2;j++)part(g,'#df9041',0,.025,j*.19,.96,.05,.167)
   if(t==='#'){
    part(g,'#747c90',0,.28,0,.98,.78,.94,'rock')
    part(g,'#9ea7b6',.153,.47,0,.66,.58,.7,'rock')
    if(i%3===0){part(g,'#148968',0,.72,0,.84,.87,.84,'cone');part(g,'#3eb961',0,1,0,.61,.7,.61,'cone')}
   }
   if(t==='C'){
    crate=new T.Group();g.add(crate)
    part(crate,'#b55c23',0,.4,0,.78,.79,.78,'round')
    for(const k of [-1,1]){
     part(crate,'#ffbd64',0,.802,0,.9,.04,.106).rotation.y=k*.785
     for(const j of [-1,1])part(crate,'#faaa4d',k*.33,.408,j*.39,.098,.71,.046)
    }
   }
   if(t==='S'){
    part(g,ink,0,.057,0,.81,.12,.81,'disk')
    part(g,s.open?mint:'#ff7318',0,.15,0,.63,.147,.63,'disk')
    part(g,white,0,.23,0,.27,.025,.27,'disk')
   }
   if(t==='D'){
    for(const j of [-1,1])part(g,ink,j*.42,.403,0,.12,.81,.156)
    for(const y of [.25,.55])part(g,s.open?mint:'#ff205a',0,s.open?.05:y,0,.9,.08,.08)
   }
   if(t==='B'){
    part(g,gold,0,.39,0,.41,.6,.4,'disk')
    part(g,ink,0,.72,0,.22,.09,.22,'disk')
    part(g,white,0,.4,0,.414,.125,.414,'disk')
    part(g,'#fff48f',0,.718,0,.41,.033,.41,'disk')
   }
   if(t==='G'){
    part(g,white,0,.054,0,.89,.11,.89,'disk')
    part(g,'#ff5377',0,.117,0,.7,.04,.7,'disk')
    part(g,ink,-.22,.692,-.21,.056,1.23,.056)
    part(g,'#ff315e',.048,1.078,-.21,.54,.393,.06)
    part(g,white,.048,1.078,-.21,.143,.14,.074).rotation.z=.78
   }
  }
  resize()
 }
 function draw(s:State,b=s,c='',p=0){
  const key=s.map+s.open
  if(key!==last){last=key;build(s)}
  const u=p*p*(3-2*p),wave=Math.sin(p*Math.PI),off=(n-1)/2
  const bump=c==='!'?.15*wave:0
  bot.position.set(s.x-off+(b.x-s.x)*u+dx[s.d]*bump,wave*(c==='J'?1.29:c==='*'?.79:.082),s.y-off+(b.y-s.y)*u+dy[s.d]*bump)
  bot.rotation.y=-(s.d+(c==='L'?-u:c==='R'?u:0))*Math.PI/2
  bot.rotation.z=c==='!'?.23*Math.sin(4*p*Math.PI):0
  if(crate)crate.position.set(c==='P'?dx[s.d]*u:0,c==='P'&&b.map.includes('+')?-.78*u:0,c==='P'?dy[s.d]*u:0)
  renderer.render(scene,camera)
 }
 return {draw,dispose(){observer.disconnect();Object.values(shapes).forEach(m=>m.dispose());paints.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove()}}
}
