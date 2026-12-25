import type {Level} from './game'
import {matchesSubjectGradeDifficulty, type Grade, type Question, type SubjectId, type DifficultyId} from './data/questions'
export const ranks=['','Dễ','Trung bình','Khó']
export function toSubjectId(subjectName: string): SubjectId {
  switch (subjectName) {
    case 'Toán':
      return 'toan'
    case 'Tiếng Việt':
      return 'tieng_viet'
    case 'Tiếng Anh':
      return 'tieng_anh'
    case 'Mĩ thuật':
      return 'mi_thuat'
    case 'Khoa học':
    case 'Vật lí':
    case 'Khoa học & Vật lí':
      return 'khoa_hoc_vat_li'
    case 'Địa lí':
      return 'dia_li'
    case 'Tin học':
      return 'tin_hoc'
    case 'Đố mẹo':
      return 'do_meo'
    default:
      throw new Error('Unknown subject: '+subjectName)
  }
}

export function toDifficultyId(difficulty: number): DifficultyId {
  return difficulty === 3 ? 'hard' : difficulty === 2 ? 'medium' : 'easy'
}


function seededShuffle<T>(items: readonly T[], seedKey: string): T[] {
  const arr = items.slice()
  let h = 2166136261
  for (let i = 0; i < seedKey.length; i++) {
    h ^= seedKey.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const nextRand = () => {
    h ^= h << 13
    h ^= h >>> 17
    h ^= h << 5
    return ((h >>> 0) % 100000) / 100000
  }
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}


export function accepts(l:Level,q:Question){
  const s=l.session
  if(!s||!matchesSubjectGradeDifficulty(q,s.subjectId,s.grade,s.difficulty)){
    console.error('[questions] Rejected out-of-session question',q.id,q.subjectId,s)
    return false
  }
  return true
}
export function allocate(l:Level,pool:readonly Question[],seed:string){
  if(!l.session)return []
  const valid=pool.filter(q=>accepts(l,q))
  const deck=seededShuffle(valid,seed)
  if(deck.length<l.offset+l.questionCount)return []
  return deck.slice(l.offset,l.offset+l.questionCount)
}
export function challenges(l:Level){
  return (l.queue??[]).filter(q=>accepts(l,q)).map(q=>{
    const opts=seededShuffle(q.options,q.id)
    return {...q,choices:opts,answer:opts.indexOf(q.options[q.correctAnswer]),hint:q.explanation}
  })
}
