import type { Draft, Level, simulate } from './game'
import { toDifficultyId, toSubjectId } from './challenges'

export type Design = { key: string; draft: Draft }
export interface RecordBook {
  draft: Draft
  stage: number
  stars: number
  designs: Design[]
}
export type Profile = {
  avatar: number
  grade: number
  books: Record<string, RecordBook>
  rewards: Record<string, number>
  decor: number[]
  last: Record<number, number>
}
export type Save = {
  version: 2
  active: number
  profiles: Profile[]
  sound: boolean
  reduced: boolean
  melody: boolean
}
export const emptyBook = (): RecordBook => ({ draft: {}, stage: 0, stars: 0, designs: [] })
export const profile = (avatar = 0, grade = 1): Profile => ({
  avatar,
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
    if (data?.version === 2 && data.profiles?.[data.active]?.books) return { ...data, melody: !!data.melody }
  } catch {
    /* Storage may be disabled in a private browser. */
  }
  return {
    version: 2,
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
  `${toSubjectId(l.subject)}_lop${l.grade}_${toDifficultyId(l.difficulty)}_bai${l.id}`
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
  const ids = new Set<number>()
  for (const key of Object.keys(p.rewards)) {
    const m = key.match(/_bai(\d+)$/)
    if (m) ids.add(Number(m[1]))
  }
  return Array.from(ids)
}
export const classScore = (s: Save) => s.profiles.reduce((n, p) => n + Object.keys(p.rewards).length, 0)
