let audio:AudioContext|undefined
let beat:number|undefined
export function tone(notes:number[]){
  try{
    audio??=new AudioContext()
    if(audio.state==='suspended')void audio.resume()
    notes.forEach((hz,i)=>{
      const ctx=audio!,osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+i*.115
      osc.type='sine';osc.frequency.value=hz
      gain.gain.setValueAtTime(.00001,t);gain.gain.linearRampToValueAtTime(.074,t+.016)
      gain.gain.exponentialRampToValueAtTime(.00001,t+.42)
      osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+.45)
    })
  }catch{/* Silent mode */}
}
export function music(on:boolean){
  if(!on){clearInterval(beat);beat=undefined;return}
  if(beat!==undefined)return
  let i=0
  const melody=[392,494,587,0,659,587,494,0,440,523,659,0,587,494,392,0]
  beat=window.setInterval(()=>{
    const note=melody[i++%melody.length]
    if(note&&!document.hidden&&!window.speechSynthesis?.speaking)tone([note/2])
  },960)
}
export function speak(text:string,english=false){
  try{
    const voice=new SpeechSynthesisUtterance(text)
    voice.lang=english?'en-US':'vi-VN';voice.rate=.86
    const list=speechSynthesis.getVoices()
    const match=list.find(v=>v.lang.startsWith(english?'en':'vi'))
    if(!match&&list.length)return false
    if(match)voice.voice=match
    speechSynthesis.cancel();speechSynthesis.speak(voice)
    return true
  }catch{return false}
}
