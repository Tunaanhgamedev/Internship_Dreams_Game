import { levels, type Level } from './game'
import {
  getFilteredCachedQuestions,
  type DifficultyId,
  type Grade,
  type Question,
  type SubjectId
} from './data/questions'

export const ranks = ['', 'Dễ', 'Trung bình', 'Khó']
export const episodes = [
  ['Xe sách tăng ca', 'Thư viện lưu động'],
  ['Kho dự phòng', 'Đấu thầu gỗ'],
  ['Đội cắm biển', 'Mật thư công trường'],
  ['Express delivery', 'The last shipment'],
  ['Viền sóng', 'Mật mã hoa văn'],
  ['Đèn bến tàu', 'Nguồn dự phòng'],
  ['Đường ven đồi', 'Bản đồ cứu trợ'],
  ['Trạm kiểm soát', 'Điều phối giờ cao điểm'],
  ['Neo cứu hộ', 'Bí ẩn phao nổi'],
  ['Cân hàng', 'Đòn bẩy kép'],
  ['Tháp đôi', 'Dây vượt thung lũng'],
  ['Ngày giảm giá', 'Lợi nhuận ròng'],
  ['Đèn hai bến', 'Trạm điện đêm'],
  ['Chuyển hàng cứu trợ', 'Tối ưu số chuyến'],
  ['Đêm hoa đăng', 'Đại hội kỹ sư']
]

export type Puzzle = { question: string; choices: string[]; answer: number; hint: string }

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
      return 'toan'
  }
}

export function toDifficultyId(difficulty: number): DifficultyId {
  return difficulty === 3 ? 'hard' : difficulty === 2 ? 'medium' : 'easy'
}

// Per-level attempt counter so replaying/resetting draws the next unseen slice from the 100+ pool,
// while staying deterministic between Workshop rendering and simulate() during an active attempt.
const levelRoundMap = new Map<string, number>()

export function advanceChallengeRound(l: Level): void {
  const key = `${toSubjectId(l.subject)}_L${l.grade}_D${l.difficulty}_N${l.number}`
  levelRoundMap.set(key, (levelRoundMap.get(key) ?? 0) + 1)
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

function getBucketSlotInfo(l: Level): { slotIndex: number; totalSlots: number } {
  const targetSubject = toSubjectId(l.subject)
  const sameBucket = levels(l.grade).filter(
    v => v.difficulty === l.difficulty && toSubjectId(v.subject) === targetSubject
  )
  const idx = sameBucket.findIndex(v => v.number === l.number)
  return {
    slotIndex: idx >= 0 ? idx : 0,
    totalSlots: Math.max(1, sameBucket.length)
  }
}

/**
 * Pulls verified, non-duplicate questions strictly matching [subjectId, grade, difficulty]
 * (with shared-grade support ONLY for `do_meo`) from the lazy-loaded per-subject bank.
 */
export function challenges(l: Level): Puzzle[] {
  const subjectId = toSubjectId(l.subject)
  const grade = Math.min(9, Math.max(1, l.grade)) as Grade
  const diffId = toDifficultyId(l.difficulty)

  const { ready, questions: bucketPool } = getFilteredCachedQuestions(subjectId, grade, diffId)
  if (!ready) {
    // Bank chunk is currently lazy-loading in the background; UI will re-render once cached.
    return []
  }

  if (bucketPool.length === 0) {
    console.error(
      `[challenges] Thiếu dữ liệu câu hỏi cho tổ hợp [${subjectId}, lớp ${grade}, ${diffId}] (level ${l.number}).`
    )
    return []
  }

  const { slotIndex, totalSlots } = getBucketSlotInfo(l)
  const roundKey = `${subjectId}_L${grade}_D${diffId}_N${l.number}`
  const round = levelRoundMap.get(roundKey) ?? 0

  // Deterministic Fisher-Yates deck over the entire bucketPool (e.g. 100+ questions)
  const ordered = seededShuffle(bucketPool, `${subjectId}_lop${grade}_${diffId}_deck`)

  // Each level attempt takes a clean window of 2–4 questions without overlapping sibling levels
  const perLevelCount = Math.min(
    bucketPool.length,
    totalSlots === 1 ? Math.min(4, bucketPool.length) : Math.max(1, Math.min(2, Math.floor(bucketPool.length / totalSlots)))
  )

  const offset = (slotIndex * perLevelCount + round * totalSlots * perLevelCount) % ordered.length
  const selected: Question[] = []
  for (let i = 0; i < perLevelCount; i++) {
    selected.push(ordered[(offset + i) % ordered.length])
  }

  return selected.map((q, idx) => {
    const indexedOpts = q.options.map((text, optIdx) => ({
      text,
      isCorrect: optIdx === q.correctAnswer
    }))
    const shuffledOpts = seededShuffle(indexedOpts, `${q.id}_r${round}_${idx}`)
    return {
      question: q.question,
      choices: shuffledOpts.map(o => o.text),
      answer: shuffledOpts.findIndex(o => o.isCorrect),
      hint: q.explanation
    }
  })
}
