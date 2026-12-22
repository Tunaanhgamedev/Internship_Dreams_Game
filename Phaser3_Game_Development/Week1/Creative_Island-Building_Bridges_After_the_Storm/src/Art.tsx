import {Star} from 'lucide-react'

export function Rating({value}:{value:number}){
  return <span className="rating" aria-label={value+' sao'}>{[1,2,3].map(i=><Star key={i} fill={value>=i?'#ffd02d':'#d5e2e6'} color={value>=i?'#e79519':'#b6cbd1'}/>)}</span>
}
export const animalNames=['Cáo','Mèo','Gấu','Cún','Thỏ','Sóc','Hổ','Gấu trúc']
export function Avatar({id}:{id:number}){
  const i=id%8,c=['#ff8e23','#697fd6','#a7673f','#fac157','#fffaf2','#ef6344','#ffbf29','#f8f6eb'][i]
  const round=[2,3,7].includes(i)
  return <svg viewBox="0 0 72 72" className="animal" aria-label={animalNames[i]}>
    <circle cx="36" cy="36" r="35" fill={['#75ded2','#ffdc76','#76dfff','#ff927a'][i%4]}/>
    {[0,1].map(s=><g key={s} transform={s?'translate(72) scale(-1 1)':''}>
      {round?<circle cx="18" cy="23" r="12" fill={i===7?'#323854':c} stroke="#633a29" strokeWidth="2"/>:
        <path d="M10 37 Q6 6 12 8 L34 24" fill={c} stroke="#633a29" strokeLinejoin="round" strokeWidth="2.8"/>}
      <path d="M15 30 L14 16 L26 26Z" fill="#ffac93"/>
    </g>)}
    <path d="M8 43 Q8 19 36 19 Q64 19 64 43 Q60 63 36 64 Q12 63 8 43" fill={c} stroke="#633a29" strokeWidth="2.6"/>
    <path d="M10 42 Q27 40 36 49 Q43 40 62 42 Q58 61 36 62 Q14 61 10 42" fill="#fff7df"/>
    {[24,48].map(x=><g key={x}>
      {i===7&&<circle cx={x} cy="38" r="9" fill="#323854"/>}
      <ellipse cx={x} cy="38" rx="3.8" ry="5" fill="#34324b"/>
      <circle cx={x+1} cy="36" r="1.4" fill="white"/>
      <ellipse cx={x===24?18:54} cy="46" rx="4" ry="2.3" fill="#ffa28a"/>
    </g>)}
    <path d="M32 45 Q36 42 40 45 Q36 52 32 45Z" fill="#482e3a"/>
    <path d="M30 51 Q36 57 42 51" stroke="#482e3a" fill="none" strokeWidth="2.4" strokeLinecap="round"/>
  </svg>
}
export function Logo(){
  return <div className="logo" aria-label="Đảo Sáng Chế • Xây cầu sau bão">
    <div className="word one" data-text="Đảo">Đảo</div>
    <div className="word two" data-text="Sáng Chế">Sáng Chế</div>
    <div className="ribbon"><span>Xây cầu sau bão</span></div>
    <svg className="sprout" viewBox="0 0 100 100">
      <path fill="#218250" d="M12 97 Q3 33 83 8 L47 35 L50 41 L95 45 L54 57 L85 98 L40 65Z"/>
      <path stroke="#7f472f" strokeWidth="13" fill="none" d="M48 97 Q53 68 39 43"/>
      <path stroke="#d68a3b" strokeWidth="7" fill="none" d="M48 97 Q53 68 39 43"/>
      <path fill="#68ce31" stroke="#14684c" strokeWidth="4" d="M36 44 Q2 22 0 59 Q19 44 33 51 Q5 53 15 87 Q23 65 40 51 Q75 63 76 88 Q90 60 52 43 Q76 36 96 51 Q89 24 52 32 Q59 11 80 5 Q45 0 42 31 Q27 2 6 20 Q27 22 36 44Z"/>
      <path fill="#c3ef37" d="M43 40 Q66 21 86 41 Q63 31 43 40 M36 41 Q16 29 8 45 Q24 36 36 41 M43 48 Q70 53 77 73 Q61 54 43 48"/>
    </svg>
    <i className="glint g1">✦</i><i className="glint g2">✦</i><i className="glint g3">✦</i>
  </div>
}
export function Storybook(){
  return <svg viewBox="0 0 80 64" className="bookicon" aria-hidden="true">
    <path d="M3 13 Q18 4 40 19 Q57 5 77 13 L77 55 Q58 49 40 61 Q23 49 3 55Z" stroke="#18456c" strokeWidth="5" strokeLinejoin="round" fill="#13a5d9"/>
    <path d="M8 6 Q22 0 40 14 Q56 1 72 6 V47 Q53 42 40 54 Q23 42 8 47Z" fill="#fff9da" stroke="#265070" strokeWidth="3" strokeLinejoin="round"/>
    <path d="M40 14 V52" stroke="#b0c5bf" strokeWidth="3"/>
    <path d="M14 20 Q20 17 32 24 M14 28 Q20 25 32 32 M48 29 L63 23 M48 37 L60 32" stroke="#69a9c0" strokeWidth="4" strokeLinecap="round" fill="none"/>
    <path d="M52 8 L52 24 L58 18 L64 20 L64 5Z" fill="#fc673d"/>
  </svg>
}
