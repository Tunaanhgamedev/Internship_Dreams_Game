import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { count, heights, pick, sum, type Draft, type Level, type SceneEvent } from './game'

export type WorldProps = {
  level?:Level; draft:Draft; action?:SceneEvent; reduce:boolean
  decor:number[]; restored:number[]; classCount?:number
  onTouch?:(part:string)=>void
}
const pi=Math.PI, wood='#bd6630', dark='#6a3e36',cream='#fff4d3',red='#fa5135',blue='#1673ad'
const leaf=['#58b944','#88cf36','#299961','#46ad3f','#b1dc38']
const stone=['#9dabb3','#b6c4c5','#838e9e']
const up=new T.Vector3(0,1,0)
const group=(parent:T.Object3D,x=0,y=0,z=0)=>{
  const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g
}
// Bake static coloured parts into one mesh per moving object.
function bake(g:T.Group){
  const pieces:T.BufferGeometry[]=[]
  g.updateWorldMatrix(true,true)
  const inverse=g.matrixWorld.clone().invert()
  g.traverse(m=>{
    if(!(m instanceof T.Mesh))return
    const geom:T.BufferGeometry=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
    geom.deleteAttribute('uv')
    geom.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,m.matrixWorld))
    const rgb=new Float32Array(geom.attributes.position.count*3)
    for(let i=0;i<rgb.length;i+=3)m.material.color.toArray(rgb,i)
    geom.setAttribute('color',new T.BufferAttribute(rgb,3))
    pieces.push(geom)
    m.geometry.dispose();m.material.dispose()
  })
  g.clear()
  if(pieces.length){
    const mesh=new T.Mesh(mergeGeometries(pieces),new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}))
    mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh)
    pieces.forEach(p=>p.dispose())
  }
}
function model(root:T.Group,backdrop:T.Group,props:WorldProps){
  const {level:l,draft:d,action,decor,restored,classCount}=props
  const id=l?.id??0, home=!id, motion=action?.motion
  let seed=134
  const rand=()=>((seed=(seed*16807)%2147483647)/2147483647)
  const water=backdrop.children[0]??group(backdrop)
  const needsShore=backdrop.children.length===1
  let solid=needsShore?group(backdrop):group(root)
  const movers:((t:number,u:number)=>void)[]=[]
  const moving:T.Group[]=[]
  function dynamic(x:number,y:number,z:number,animate:(g:T.Group,t:number,u:number)=>void){
    const g=group(root,x,y,z);moving.push(g);movers.push((t,u)=>animate(g,t,u));return g
  }
  function part(g:T.Object3D,geo:T.BufferGeometry,c:string,x:number,y:number,z:number){
    const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:c}))
    m.position.set(x,y,z);g.add(m);return m
  }
  function box(g:T.Object3D,c:string,x:number,y:number,z:number,w:number,h:number,b:number){
    return part(g,new T.BoxGeometry(w,h,b),c,x,y,z)
  }
  function rock(g:T.Object3D,c:string,x:number,y:number,z:number,w:number,h=w,b=w){
    const a=part(g,new T.DodecahedronGeometry(1,0),c,x,y,z)
    a.scale.set(w,h,b);a.rotation.y=rand()*pi;return a
  }
  function cyl(g:T.Object3D,c:string,x:number,y:number,z:number,r:number,h:number,top=r,sides=10){
    return part(g,new T.CylinderGeometry(top,r,h,sides),c,x,y,z)
  }
  function rod(g:T.Object3D,c:string,x:number,y:number,z:number,x2:number,y2:number,z2:number,r:number){
    const dir=new T.Vector3(x2-x,y2-y,z2-z)
    const obj=cyl(g,c,(x+x2)/2,(y+y2)/2,(z+z2)/2,r,dir.length(),r,6)
    obj.quaternion.setFromUnitVectors(up,dir.normalize())
    return obj
  }
  function palm(g:T.Group,x:number,y:number,z:number,s:number){
    const a=group(g,x,y,z);a.scale.setScalar(s);a.rotation.y=rand()*pi*2
    for(let i=0;i<6;i++){
      const dx=i*.027
      cyl(a,i%2?'#b86839':'#d48a48',dx,i*.22+.11,0,.123-i*.006,.25,.106-i*.006,7).rotation.z=-.11
    }
    for(let i=0;i<9;i++){
      const b=group(a,.16,1.34,0);b.rotation.y=i*2*pi/9
      b.rotation.z=i%2?.1:.55
      const verts=[0,0,0,.48,.31,.235,.53,.43,0,.48,.31,-.235,1.1,-.18,0]
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
      geo.setIndex([0,1,2,0,2,3,1,4,2,2,4,3,2,1,0,3,2,0,2,4,1,3,4,2])
      geo.computeVertexNormals();part(b,geo,leaf[i%4],0,0,0)
    }
    for(let i=0;i<3;i++)rock(a,dark,.16+Math.sin(i*2)*.12,1.32,Math.cos(i*2)*.12,.105)
  }
  function tree(g:T.Group,x:number,y:number,z:number,s:number){
    cyl(g,wood,x,y+.39*s,z,.13*s,.82*s,.075*s,7)
    for(let j=0;j<4;j++)rock(g,leaf[j],x+Math.cos(j*2)*.29*s,y+(.84+j*.15)*s,z+Math.sin(j*2)*.25*s,.49*s,.55*s,.47*s)
  }
  function flag(g:T.Group,x:number,y:number,z:number,c:string){
    rod(g,dark,x,y,z,x,y+1.25,z,.033)
    const a=part(g,new T.ConeGeometry(.24,.6,4),c,x+.3,y+1.04,z)
    a.rotation.z=-pi/2;a.scale.z=.17
    rock(g,'#ffd52d',x,y+1.29,z,.07)
  }
  function hut(g:T.Group,x:number,y:number,z:number,scale:number,c=red,market=false){
    const a=group(g,x,y,z);a.scale.setScalar(scale)
    box(a,cream,0,.55,0,1.45,1.1,1.18)
    box(a,'#f5a754',0,.12,0,1.51,.2,1.23)
    box(a,wood,0,.4,.61,.38,.8,.06)
    rock(a,'#ffd542',.12,.38,.65,.04)
    for(const i of [-1,1]){
      box(a,blue,i*.475,.64,.61,.32,.37,.05)
      box(a,'#fffdf5',i*.475,.64,.65,.04,.38,.04)
      box(a,wood,i*.475,.43,.65,.41,.06,.12)
      box(a,blue,i*.73,.63,0,.04,.4,.5)
      box(a,c,i*.43,1.34,0,1.1,.13,1.57).rotation.z=-i*.59
      for(let j=0;j<7;j++)
        rod(a,c,i*.89,1.12,-.76+j*.25,0,1.71,-.76+j*.25,.041)
    }
    const roof=cyl(a,'#ffd276',0,1.28,0,.805,1.17,.805,3)
    roof.rotation.x=-pi/2;roof.scale.z=.53
    box(a,c,0,1.68,0,.15,.12,1.64)
    cyl(a,'#784030',0,1.29,.595,.156,.05).rotation.x=pi/2
    cyl(a,cream,0,1.29,.63,.119,.02).rotation.x=pi/2
    box(a,dark,0,1.33,.65,.02,.1,.02)
    box(a,dark,.032,1.29,.65,.08,.02,.02)
    if(market){
      for(let i=-3;i<=3;i++)box(a,i%2?cream:c,i*.245,.93,.86,.25,.1,.7).rotation.x=.19
      box(a,wood,0,.24,1,1.64,.48,.4)
      for(let i=0;i<8;i++)rock(a,i%2?'#ff9144':'#a8ce35',-.68+.2*i,.53,1,.126)
    }
  }
  function lighthouse(g:T.Group,x:number,y:number,z:number,scale=1){
    const a=group(g,x,y,z);a.scale.setScalar(scale)
    cyl(a,'#8694a1',0,.14,0,.82,.33,.71)
    for(let i=0;i<5;i++)cyl(a,i%2?red:cream,0,.51+.46*i,0,.644-i*.054,.466,.59-i*.054,12)
    box(a,blue,0,.65,.6,.31,.68,.091)
    box(a,blue,0,1.47,.497,.2,.29,.052)
    cyl(a,'#285575',0,2.65,0,.68,.15,.71,12)
    cyl(a,'#ffd740',0,3.08,0,.39,.77,.39)
    for(let j=0;j<10;j++){
      const ang=j*pi/5
      rod(a,'#284a63',Math.sin(ang)*.61,2.68,Math.cos(ang)*.61,Math.sin(ang)*.61,2.99,Math.cos(ang)*.61,.023)
      if(j%2===0)rod(a,'#284a63',Math.sin(ang)*.409,2.68,Math.cos(ang)*.409,Math.sin(ang)*.409,3.46,Math.cos(ang)*.409,.049)
    }
    part(a,new T.TorusGeometry(.61,.026,5,10),dark,0,2.99,0).rotation.x=pi/2
    cyl(a,red,0,3.66,0,.65,.55,.075,10)
    cyl(a,dark,0,4.08,0,.038,.39)
    rock(a,'#ffc32e',0,4.31,0,.106)
  }
  function island(x:number,z:number,rx:number,rz:number,h:number){
    const rings=[[1.18,.004,'#62e6e3'],[1.09,.023,'#a7f7ef'],[1.045,.049,'#f0fff9'],[1,.079,'#ffe39a'],[.93,h*.38,'#f0ac58'],[.88,h*.8,'#c87a42'],[.881,h*.94,'#66ab30'],[.85,h,'#9ada43']] as const
    const pts=Array.from({length:18},(_,i)=>{const angle=2*pi*i/18,r=.94+rand()*.13;return [Math.cos(angle)*rx*r,Math.sin(angle)*rz*r]})
    for(let i=0;i<rings.length;i++){
      const [r,y,c]=rings[i], [next,y2]=rings[i+1]??[0,y]
      const geo=new T.BufferGeometry(),v:number[]=[]
      pts.forEach(([a,b],idx)=>{
        const [e,f]=pts[(idx+1)%pts.length]
        v.push(a*r,y,b*r,a*next,y2,b*next,e*r,y,f*r,e*r,y,f*r,a*next,y2,b*next,e*next,y2,f*next)
      })
      geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals()
      part(solid,geo,c,x,0,z)
    }
    for(let j=0;j<24;j++){
      const a=rand()*pi*2,vx=x+Math.cos(a)*rx*.96,vz=z+Math.sin(a)*rz*.96
      const r=.07+rand()*.24
      if(Math.abs(vx)>2.25||Math.abs(vz)>.92)rock(solid,stone[j%3],vx,.17,vz,r*1.3,r,r)
      if(j%2===0){
        const fx=x+Math.cos(a)*rx*.74,fz=z+Math.sin(a)*rz*.74
        if(Math.abs(fz)>.72){
          rock(solid,leaf[j%4],fx,h+.08,fz,.28,.22,.24)
          for(let i=0;i<3;i++)rock(solid,i===0?'#fd6d55':'#ffea60',fx+.12*i,h+.26,fz+.1,.063)
        }
      }
    }
  }
  function sailboat(x:number,z:number,s:number,dir:number,main=false){
    const a=dynamic(x,.19,z,(g,t,u)=>{
      g.position.y=.21+.045*Math.sin(t*2+x)
      g.position.z=z+(main&&motion==='boat'?-u*(z+3.5):Math.sin(.37*t+x)*.24)
      g.rotation.x=.029*Math.cos(t*1.6)
    })
    a.scale.setScalar(s);a.rotation.y=dir
    cyl(a,red,0,.05,0,.57,.26,.83,8).scale.z=.48
    cyl(a,cream,0,.207,0,.83,.1,.85,8).scale.z=.48
    cyl(a,wood,0,.237,0,.77,.08,.78,8).scale.z=.44
    rod(a,dark,0,.25,0,0,1.99,0,.035)
    for(const i of [-1,1]){
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute([i*.055,.48,0,i*.754,.48,0,i*.055,i===1?1.9:1.55,0],3))
      geo.setIndex([0,1,2,2,1,0]);geo.computeVertexNormals()
      part(a,geo,i===1?'#fffef8':'#ffc32a',0,0,0)
    }
    box(a,red,-.161,1.98,0,.33,.15,.04)
  }
  function cart(x:number,y:number,z:number){
    const g=group(root,x,y,z);moving.push(g)
    const car=group(g)
    car.scale.setScalar(home?.83:.9)
    box(car,'#ffac13',0,.46,0,1.27,.52,.73)
    box(car,'#ffcf23',-.23,.89,0,.82,.44,.72)
    box(car,'#fffdeb',-.23,1.14,0,.94,.1,.83)
    box(car,blue,.32,.81,0,.12,.34,.69).rotation.z=.22
    for(const i of [-1,1]){
      for(const j of [-1,1]){
        cyl(car,'#263846',.42*j,.235,.38*i,.226,.16,.226,14).rotation.x=pi/2
        cyl(car,cream,.42*j,.235,.471*i,.106,.025,.106).rotation.x=pi/2
      }
      box(car,'#204b68',-.02,.879,.366*i,.3,.322,.028)
      box(car,cream,-.42,.784,.38*i,.37,.402,.023)
      for(let j=0;j<3;j++)box(car,[red,blue,'#46b779'][j],-.53+.105*j,.794,.402*i,.074,.24,.021).rotation.z=j===2?.18:0
      box(car,'#fff6ad',.65,.49,.203*i,.05,.12,.168)
    }
    box(car,cream,.67,.249,0,.16,.13,.78)
    const fraction=l&&id===1?sum(d.planks)/l.args[0]:1
    const path=[5,...(d.path??[])].map(i=>new T.Vector3((i%5-2)*.96,1.14,Math.floor(i/5)-1))
    if(id===7)car.scale.setScalar(.57)
    movers.push((t,u)=>{
      let dest=x
      if(motion==='drive'||motion==='win') dest=2.97
      if(motion==='fall') dest=-2.05+fraction*4.1+.07
      if(motion==='bump')dest=-1.46
      const reverse=id===15&&pick(d,'bank')===1
      g.position.x=(reverse?-1:1)*(x+(dest-x)*(motion==='bump'?Math.sin(u*pi):u))
      g.rotation.y=reverse?pi:0
      if(id===7&&motion==='drive'){
        const s=Math.min(path.length-1.001,u*(path.length-1)),idx=Math.floor(s)
        const next=path[idx+1]
        g.position.lerpVectors(path[idx],next,s-idx)
        g.rotation.y=Math.atan2(path[idx].z-next.z,next.x-path[idx].x)
      }
      g.position.y=y+(motion==='fall'?-.72*Math.min(1,Math.max(0,(u-.7)*4)):Math.sin(t*3)*.01)
      g.rotation.z=motion==='fall'?-.3*Math.sin(u*pi/2):motion==='bump'?.21*Math.sin(pi*u):0
    })
    if(motion==='fall'){
      const a=-2.05+fraction*4.1+.07
      part(solid,new T.TorusGeometry(.57,.14,7,16),'#ffcf21',a,.3,0).rotation.x=pi/2
      rock(solid,'#ffdc00',a+.54,.61,0,.24);box(solid,'#ff7a00',a+.774,.59,0,.21,.13,.29)
      rock(solid,dark,a+.61,.67,.19,.044)
    }
  }
  const shore=.92
  if(needsShore){
  island(-4.38,-.5,3.05,3.44,shore)
  island(4.29,-.53,3.04,3.79,shore)
  for(const side of [-1,1]){
    box(solid,'#ffe2a3',side*3.7,shore+.01,0,3.39,.04,1.14)
    for(let j=0;j<9;j++)box(solid,'#edbd7c',side*(2.2+rand()*3),shore+.045,rand()-.5,.09+rand()*.15,.017,.084)
    for(const offset of [-.66,.66]){
      cyl(solid,wood,side*2.07,.64,offset,.109,1.27)
      cyl(solid,'#ffe0a1',side*2.07,1.3,offset,.125,.075)
      cyl(solid,cream,side*2.07,1.2,offset,.115,.062)
    }
  }
  const school=group(solid,-4.02,shore,-1.74);school.rotation.y=.25
  hut(school,0,0,0,1.24)
  flag(school,-.38,1.89,-.25,'#ffb51c')
  tree(solid,-5.26,shore,-.85,1.28)
  tree(solid,-3.04,shore,-2.33,.95)
  palm(solid,-5.97,shore,.36,1.12)
  palm(solid,-3.91,shore,1.36,.81)
  palm(solid,5.92,shore,-.05,1.18)
  tree(solid,5.24,shore,-1.32,1.2)
  tree(solid,3.47,shore,-1.19,.94)
  tree(solid,5.31,shore,1.07,.96)
  if(home||id!==11){
    island(3.82,-2.34,2.18,1.86,1.59)
    lighthouse(solid,3.84,1.59,-2.43,1.04)
  }
  if(home||id===2||id===4||id===12||id===15)hut(solid,4.07,shore,.82,.81,'#11a8bd',true)
  for(let j=0;j<7;j++){
    box(solid,j%2?'#d5884b':'#e59954',3.22,.444,2.3+j*.283,1.02,.12,.256)
    if(j%3===0)for(const side of [-1,1])cyl(solid,dark,3.22+.5*side,.39,2.3+j*.283,.084,.8)
  }
  for(let j=0;j<3;j++){
    rock(solid,stone[j],-3.9+j*.49,.36,2.49,.43,.5,.43)
    rock(solid,stone[j],5.64+j*.39,.26,2.22,.29,.37,.33)
  }
  if(home){
    island(-.87,-5.46,2.14,1.58,.64)
    palm(solid,-1.54,.64,-5.57,.79)
    hut(solid,-.18,.64,-5.5,.65,'#ff9326')
    island(8.56,-5.67,1.29,1.41,.54);palm(solid,8.56,.54,-5.67,.7)

    for(let j=0;j<8;j++){
      const x=j%2?8.12:-8.18,z=Math.floor(j/2)*4.4-6
      rock(solid,stone[j%3],x,.06,z,.23,.245,.28)
    }
  }
  if(home&&classCount===undefined)for(const [i,item] of decor.entries()){
    if(item<0)continue
    const [x,z]=[[-4.94,1.07],[-2.99,.94],[2.89,1.05],[5.24,.43],[-5.3,-1.87],[5.73,-.98]][i]
    if(item===0){
      box(solid,wood,x,1.21,z,.82,.09,.33);box(solid,wood,x,1.4,z-.149,.82,.28,.08)
      for(const k of [-1,1])box(solid,dark,x+.24*k,1.07,z,.08,.28,.27)
    }else if(item===1)hut(solid,x,shore,z,.47,'#fc6b99',true)
    else if(item===2){tree(solid,x,shore,z,1);hut(solid,x,1.67,z,.48,'#f68022')}
    else lighthouse(solid,x,shore,z,.46)
  }
  if(home&&classCount===undefined&&restored.length>0){
    for(let j=0;j<restored.length;j++){
      const a=j*.29+.16
      flag(solid,4.23+Math.cos(a)*2.08,.92,-.56+Math.sin(a)*2.57,[red,'#ffbe16','#2d9dd1'][j%3])
    }
  }
    bake(solid)
    solid=group(root)
  }
  if(home){
    sailboat(-1.42,5.13,1.03,.12)
    sailboat(7.93,.18,.72,.62)
    sailboat(-7.6,-3.3,.69,.14)
  }else if(id===8||id===15){
    const fleet=l!.grade
    for(let i=0;i<fleet;i++){
      const scale=fleet===1?.68:fleet<=4?.49:.34
      const z=2.42+1.03*Math.floor(i/2)
      sailboat((id===15?.75:0)+(fleet===1?0:i%2?.28:-.28),z,scale,1.08,true)
    }
  }else if(id===14){
    const raft=dynamic(-2.35,.19,1.68,(g,t,u)=>{
      g.position.y=.23+.055*Math.sin(3*t)
      if(motion==='boat')g.position.x=-2.35+4.7*u
      if(motion==='tilt')g.rotation.z=-.38*u
    })
    for(let i=-2;i<=2;i++)cyl(raft,wood,0,0,i*.23,.14,1.71).rotation.z=pi/2
    const trip=action?.item??0
    d.trip?.forEach((v,i)=>{
      if(v===trip)box(raft,i%2?'#ed8035':'#fed764',i*.36-.55,.31,0,.32,.34,.53)
    })
  }else sailboat(6.54,2.79,.71,.21)
  function bridge(){
    const deck=dynamic(0,.997,0,(g,_t,u)=>{
      if(motion==='tilt'){
        const torque=sum((d.weights??[]).map((v,i)=>v*(i+1)))
        g.rotation.z=(id===10&&l&&torque<l.args[0]*l.args[1]?1:-1)*u*.22
      }
    })
    const span=4.12
    const planks=id===1?d.planks??[]:id===9?[count(d,'left'),count(d,'right')]:id===15?[count(d,'a'),count(d,'b')]:[]
    const units=id===1?l!.args[0]:id===9?2:id===15?(pick(d,'bank')===0?9:8):0
    const lift=(id===8||id===15)&&motion==='boat'
    const countDeck=id===14||id===7?0:classCount===undefined?14:classCount<10?0:classCount<20?Math.floor((classCount-10)*1.4):14
    if(classCount!==undefined&&classCount>=10)for(const x of [-1.4,1.4])cyl(solid,wood,x,.42,0,.16,.88)
    for(const side of [-1,1]){
      const section= lift||motion==='fold'?dynamic(side*span/2,.997,0,(g,_t,u)=>{
        g.rotation.z=side*(lift?-1.2*Math.min(1,u*4):u*.39)
      }):group(deck,side*span/2,0,0)
      if(!units||lift){
        for(let i=0;i<7;i++){
          if((side<0?i:13-i)>=countDeck)continue
          const x=-side*(i+.5)*span/14
          box(section,i%2?'#e69849':'#ffb55d',x,0,0,.28,.14,1.32)
          for(const a of [-1,1]){
            cyl(section,dark,x,.072,a*.51,.021,.014)
            if(i%2===0){
              cyl(section,wood,x,.17,a*.631,.058,.564)
              cyl(section,cream,x,.415,a*.631,.064,.06)
            }
            box(section,'#95522e',x,.36,a*.631,.3,.056,.06)
          }
        }
        if(id!==14&&id!==7&&(classCount===undefined||classCount>=20))for(const a of [-1,1])box(section,wood,-side*1.03,-.12,.48*a,2.06,.18,.14)
      }else if(id===9||id===15){
        const amount=planks[side===-1?0:1]
        if(amount>0)box(section,'#ed9640',-side*amount*span/(2*units),0,0,amount*span/units-.02,.16,1.29)
      }
    }
    if(id===7&&l){
      heights(l).forEach((height,i)=>{
        const x=(i%5-2)*.96,z=Math.floor(i/5)-1
        const wet=height<=l.args[0],onRoute=d.path?.includes(i)||i===5
        const h=wet?.62:.98
        box(solid,wet?'#1393cb':'#b67736',x,h/2,z,.94,h,.96)
        box(solid,wet?'#36ccf1':'#9dd73b',x,h,z,.94,.1,.96)
        if(wet)for(let j=-1;j<=1;j++)box(solid,cream,x+j*.06,h+.067,z+.22*j,.47,.025,.048)
        if(onRoute)box(solid,wet?red:'#ffde7d',x,h+.096,z,.76,.084,.79)
        if(i===5||i===9)flag(solid,x,h,-.31,i===5?blue:red)
      })
    }
    if(home&&d.planks?.length){
      let x=-2.06
      for(const length of d.planks){
        const w=length*4.12/sum(d.planks)
        box(deck,'#ec9e41',x+w/2,.083,0,w-.025,.053,1.16)
        x+=w
      }
    }
    if(id===1){
      let x=-span/2
      for(const length of planks){
        const w=length*span/units
        const b=box(deck,['#e7913a','#ffbd55','#f37d30'][l!.args.indexOf(length)-1]??wood,x+w/2,0,0,w-.016,.15,1.28)
        if(x+w>span/2+.001)b.rotation.z=.178
        for(const side of [-1,1])cyl(deck,dark,x+.078,.084,side*.51,.024,.014)
        x+=w
      }
      for(let i=0;i<=units;i++){
        const x=(i/units-.5)*span
        box(deck,cream,x,-.028,.77,.039,.041,.22)
        if(i<units)box(deck,'#a45c2a',x+span/units/2,-.071,.77,span/units,.084,.12)
      }
    }
    if((id===9||id===15)&&pick(d,'pier')>=0||id===10){
      const x=id===15&&pick(d,'bank')===0?-.23:0
      if(id===10||id===15&&pick(d,'pier')===0) cyl(solid,wood,x,.43,0,.32,.87)
      else if(count(d,'pier')===0){
        cyl(solid,red,x,.469,0,.56,.76)
        cyl(solid,cream,x,.49,0,.57,.23)
      }else for(let i=-2;i<=2;i++)cyl(solid,'#c7772c',x+i*.198,.28,0,.122,1.92).rotation.x=pi/2
      if(id!==10)cyl(solid,wood,x,.64,0,.217,.542)
    }
    if(id===10){
      const weight=(x:number,v:number)=>{if(v)box(deck,'#bd5d30',x,.07+.18*Math.cbrt(v),0,.38,.36*Math.cbrt(v),.48)}
      weight(-l!.args[1]*.46,l!.args[0]);d.weights?.forEach((v,i)=>weight((i+1)*.46,v))
    }else if(id!==11&&id!==14&&(classCount===undefined||classCount>=20))cart(-2.81,1.054,0)
    if(id===5||id===15&&!lift) d.pattern?.forEach((v,i)=>{
      if(v<0)return
      const x=((i+.5)/d.pattern.length-.5)*4
      if(id===15)cyl(deck,wood,x,.26,.62,.029,.42)
      if(v===0)rock(deck,'#54b323',x,.53,.62,.106,.173,.062).rotation.z=-.51
      if(v===1)for(const s of [-1,1])rod(deck,'#117cd3',x-.119,.49+s*.064,.62,x+.108,.55+s*.064,.62,.045)
      if(v===2){
        for(let j=0;j<5;j++)rock(deck,'#fb6292',x+Math.sin(j*1.26)*.096,.53+Math.cos(j*1.26)*.096,.62,.08)
        rock(deck,'#ffee52',x,.53,.673,.079)
      }
    })
    if(id===6||id===13||id===15||home&&classCount===undefined&&restored.includes(6)||classCount!==undefined&&classCount>=30)
      for(const s of [-1,1]){
        cyl(solid,dark,s*2.26,1.81,-.7,.065,1.72)
        const missing=motion==='light'&&action?.item===(s<0?0:1)
        const active=(motion==='light'||motion==='win'||home||id===15&&action?.stage===2)&&!missing
        if(!missing)rock(solid,active?'#fff32a':'#7c8e93',s*2.26,2.69,-.7,.233)
        if(active)for(let i=-1;i<=1;i++)rod(solid,'#ffda24',s*2.26+.27,2.69+i*.13,-.7,s*2.26+.45,2.69+i*.25,-.7,.028)
        cyl(solid,blue,s*2.26,2.94,-.7,.25,.24,0)
      }
    if(id===3||id===15){
      if(pick(d,'post')>=0)cyl(solid,wood,pick(d,'post')?2.57:-2.57,1.62,-.53,.104,1.28)
      if(pick(d,'sign')>=0){
        const x=[-3.7,-3.04,2.82][count(d,'sign')]*(id===15&&pick(d,'bank')===1?-1:1)
        cyl(solid,wood,x,1.4,.682,.045,.82);box(solid,'#ffd339',x,1.86,.682,.64,.43,.08)
      }
      if(count(d,'roof')===1)box(solid,red,-2.76,2.27,0,1,.12,1.4)
    }
    if(id===2||id===4||id===12||id===15){
      const x=pick(d,'cargo')===1?3.05:-3.87
      if(id===4&&count(d,'crane')===1){
        for(let j=0;j<6;j++)box(solid,wood,x,.4,1.6+j*.25,.83,.09,.23)
        sailboat(x>0?2:-2,3,.69,.19)
      }
      const crate=dynamic(x,1.27,.6,(g,_t,u)=>{if(motion==='move')g.position.y+=Math.sin(u*pi)*1.04})
      box(crate,'#e58c39',0,0,0,.56,.55,.51)
      box(crate,cream,0,0,.27,.12,.55,.04)
      cyl(solid,blue,x,2.03,-.73,.12,2.34)
      box(solid,'#ffbf18',x,3.25,-.14,.185,.223,2.15)
      rod(solid,dark,x,3.17,.6,x,1.61,.6,.018)
    }
  }
  if(id===11&&l){
    const a=count(d,'peg')?1:-1
    const [h,w,target]=l.args
    const height=5*h/w,cut=count(d,'cut'), f=Math.min(cut/target,1)
    for(const i of [-1,1])cyl(solid,wood,a*2.5,1+height/2,i*.36,.11,height+.54)
    box(solid,wood,a*2.5,1.1+height,0,.86,.18,1.32)
    cyl(solid,wood,-a*2.5,1.5,0,.094,1.34)
    const dip=cut>target?.76:0
    const px=(v:number)=>a*(2.5-5*v),py=(v:number)=>1.62+height*(1-v)-dip*Math.sin(pi*v)
    for(let j=0;j<12;j++)rod(solid,dark,px(f*j/12),py(f*j/12),0,px(f*(j+1)/12),py(f*(j+1)/12),0,.033)
    const basket=dynamic(0,0,0,(g,_t,u)=>{
      const v=motion==='zip'?u:motion==='sag'?u/2:0
      g.position.set(px(v),py(v)-.44,0)
    })
    rod(basket,dark,0,0,0,0,.45,0,.029);box(basket,'#ca702c',0,0,0,.62,.36,.55)
    for(let i=0;i<3;i++)rock(basket,'#ffcc25',-.21+.19*i,.21,0,.144)
  }else bridge()
  if(home&&(classCount===undefined||classCount>=30)||motion==='win'){
    for(let j=0;j<2;j++){
      const z=j===0?-.72:.72
      for(const s of [-1,1])rod(solid,wood,2.07*s,1.14,z,2.07*s,2.42,z,.041)
      for(let k=0;k<12;k++){
        const x=-2.07+k*.345,y=2.06+.084*x*x
        rod(solid,dark,x,y,z,x+.345,2.06+.084*(x+.345)**2,z,.016)
        cyl(solid,[red,'#ffcd18','#118abe',cream][k%4],x+.17,y-.126,z,.001,.265,.16,3).scale.z=.18
      }
    }
  }
  if(needsShore)for(let i=0;i<540;i++){
    const x=rand()*55-27,z=rand()*40-20
    box(water,i%4?'#87ebef':'#e0ffff',x,.014,z,rand()*.31+.055,.008,.024+rand()*.043).rotation.y=.21
  }
  for(let i=0;i<6;i++){
    const x=i%2===0?-5+i:5+i*.2,z=i%2===0?-4.92:3.98
    const bird=dynamic(x,4,z,(g,t)=>{g.position.x=x+.32*Math.cos(t*.76+i);g.position.y=3.45+.18*Math.sin(2*t+i)+i*.115})
    for (const s of [-1,1])rod(bird,'#ffffff',0,0,0,.27*s,.14,0,.034)
  }
  bake(solid);if(needsShore)bake(water as T.Group);moving.forEach(bake)
  return (t:number,u:number)=>{
    water.position.x=Math.sin(t*.72)*.24
    movers.forEach(f=>f(t,u))
  }
}
export function createWorld(canvas:HTMLCanvasElement,props:WorldProps){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio))
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-10,10,8,-8,.1,100)
  const sun=new T.DirectionalLight('#fff0cf',2.28)
  sun.position.set(-8,16,7);sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:48})
  sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.00039;sun.shadow.normalBias=.012
  scene.add(new T.HemisphereLight('#fffaff','#ddedfa',1.95),sun)
  const root=group(scene),backdrop=group(scene)
  let animate=model(root,backdrop,props), start=performance.now(),last=0,raf=0,dirty=true
  function resize(){
    const width=canvas.clientWidth,height=canvas.clientHeight,ratio=width/Math.max(1,height)
    if(!width||!height)return
    const play=!!props.level,menu=!play&&props.classCount===undefined
    const narrow=width<760||ratio<.96
    const size=play?Math.max(11.65,7.7*ratio):menu&&!narrow?Math.max(22.8,13.9*ratio):Math.max(16.2,11.65*ratio)
    const h=size/ratio,offset=menu&&!narrow?-.171*size:0,y=menu&&narrow?-.018*h:0
    Object.assign(camera,{left:-size/2+offset,right:size/2+offset,top:h/2+y,bottom:-h/2+y})
    camera.position.set(props.level?.id===11?0:4,play?12:14.8,21)
    camera.lookAt(0,props.level?.id===11?2.33:1.18,0)
    camera.updateProjectionMatrix();renderer.setSize(width,height,false)
    renderer.shadowMap.needsUpdate=true;dirty=true
  }
  function clear(layer:T.Group){
    layer.traverse(m=>{if(m instanceof T.Mesh){m.geometry.dispose();m.material.dispose()}})
    layer.clear()
  }
  function frame(t:number){
    raf=requestAnimationFrame(frame)
    const u=props.reduce?1:Math.min(1,Math.max(0,(t-start)/990))
    if(!dirty&&(props.reduce||t-last<1000/48))return
    last=t;animate(props.reduce?0:t*.001,u)
    if(u<1&&props.action)renderer.shadowMap.needsUpdate=true
    renderer.render(scene,camera);dirty=false
  }
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();frame(start)
  return {
    change(next:WorldProps){
      if(next.action!==props.action)start=performance.now()
      if(next.level!==props.level||next.decor!==props.decor||next.restored!==props.restored||next.classCount!==props.classCount)clear(backdrop)
      props=next
      clear(root);animate=model(root,backdrop,props);resize()
    },
    dispose(){cancelAnimationFrame(raf);observer.disconnect();clear(root);clear(backdrop);sun.shadow.dispose();renderer.dispose()}
  }
}
