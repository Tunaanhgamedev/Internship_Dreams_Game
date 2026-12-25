import type { Draft, Level, simulate } from './game'
import { levels } from './game'

export type Design = { key: string; draft: Draft }
export interface RecordBook {
  draft: Draft
  stage: number
  stars: number
  designs: Design[]
}
export type Profile = {
  seed?: string
  avatar: number
  grade: number
  books: Record<string, RecordBook>
  rewards: Record<string, number>
  decor: number[]
  last: Record<number, number>
}
export type Save = {
  courseRevision?: number
  version: 2
  active: number
  profiles: Profile[]
  sound: boolean
  reduced: boolean
  melody: boolean
}
export const emptyBook = (): RecordBook => ({ draft: {}, stage: 0, stars: 0, designs: [] })
export const profile = (avatar = 0, grade = 1): Profile => ({
  avatar,seed:Math.random().toString(36).slice(2),
  grade,
  books: {},
  decor: Array(6).fill(-1),
  last: {},
  rewards: {}
})
const storageKey = 'dao-sang-che:v2'
export function read(): Save {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) ?? 'null') as Save | null
    if (data?.version === 2 && data.profiles?.[data.active]?.books) {
      for(const p of data.profiles){
        p.seed??=Math.random().toString(36).slice(2)
        for(const key of Object.keys(p.books)){
          const old=key.match(/^(.+)_lop([1-9])_(easy|medium|hard)_bai(\d+)$/)
          if(!old)continue
          const l=levels(+old[2]).find(l=>l.id===+old[4]&&l.difficulty===['','easy','medium','hard'].indexOf(old[3])&&(l.session?.subjectId===old[1]||l.id===15))
          if(!l)continue
          const dest=bookId(l),b=p.books[key]
          for(const draft of [b.draft,...b.designs.map(x=>x.draft)])for(const k in draft)if(k.startsWith('question'))delete draft[k]
          if(l.id===15)b.stage=0
          p.books[dest]??=b
          if(p.rewards[key])p.rewards[dest]=Math.max(p.rewards[key],p.rewards[dest]??0)
          delete p.books[key];delete p.rewards[key]
        }
      }
      // Older saves refer to different answer positions and route layouts.
      // Retain stars, unlocked levels and workshop designs.
      if(data.courseRevision!==1){
        for(const p of data.profiles)for(const book of Object.values(p.books)){
          for(const draft of [book.draft,...book.designs.map(s=>s.draft)]){
            delete draft.expedition
            for(const key of Object.keys(draft))if(/^question\d+$/.test(key))delete draft[key]
          }
        }
      }
      return { ...data, courseRevision:1, melody: !!data.melody }
    }
  } catch {
    /* Storage may be disabled in a private browser. */
  }
  return {
    courseRevision:1, version: 2,
    active: 0,
    profiles: [profile()],
    sound: true,
    melody: false,
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches
  }
}
export function write(save: Save) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(save))
    return true
  } catch {
    return false
  }
}
export const bookId = (l: Level) =>
  `${l.session?.subjectId??"tong_hop"}_lop${l.grade}_${l.session?.difficulty??["","easy","medium","hard"][l.difficulty]}_man${l.levelNumber}`
export function update(p: Profile, l: Level, book: RecordBook) {
  return { ...p, books: { ...p.books, [bookId(l)]: book }, last: { ...p.last, [l.grade]: l.number } }
}
export function award(p: Profile, l: Level, book: RecordBook, result: ReturnType<typeof simulate>) {
  if (!result.complete) return p
  const key = bookId(l)
  const best = p.rewards[key] ?? 0
  const different = !book.designs.some(s => s.key === result.key)
  const designs = different ? [...book.designs, { key: result.key, draft: book.draft }].slice(-2) : book.designs
  const bonus = result.bonus || book.stars >= 2
  const starsCount = bonus ? (designs.length >= 2 ? 3 : 2) : 1
  const updated = update(p, l, { ...book, stars: starsCount, designs })
  return { ...updated, rewards: { ...p.rewards, [key]: Math.max(best, starsCount) } }
}
export const furniture = [
  { label: 'Ghế gỗ', wood: 3, token: 0 },
  { label: 'Quầy kem', wood: 3, token: 1 },
  { label: 'Nhà cây', wood: 6, token: 2 },
  { label: 'Hải đăng', wood: 9, token: 3 }
]
export function wallet(p: Profile) {
  let wood = Object.keys(p.rewards).length * 3
  let token = Object.values(p.rewards).reduce((s, v) => s + v - 1, 0)
  for (const i of p.decor)
    if (i >= 0) {
      wood -= furniture[i].wood
      token -= furniture[i].token
    }
  return { wood, token }
}
export function stars(p: Profile) {
  const token = `_lop${p.grade}_`
  return Object.entries(p.books).reduce((total, [id, b]) => total + (id.includes(token) ? b.stars : 0), 0)
}
export function restoredIds(p: Profile): number[] {
  return [...new Set(levels(p.grade).filter(l=>p.rewards[bookId(l)]).map(l=>l.id))]
}
export const classScore = (s: Save) => s.profiles.reduce((n, p) => n + Object.keys(p.rewards).length, 0)
