import { normalizeQuestionText, type Grade, type Question } from '../types'

const poolChunks = import.meta.glob<{ questions: readonly Question[] }>('./*.pool.ts')

let cachedAll: readonly Question[] | null = null

/**
 * Môn Đố mẹo (`do_meo`):
 * - Gộp chung kho câu hỏi cho tất cả Lớp 1–9 (`grade: 'all'`), chia theo 3 mức độ khó (`easy`, `medium`, `hard`).
 * - KHÓA CỨNG `q.subjectId === 'do_meo'` — tuyệt đối không bao giờ lấy hay trộn câu hỏi của 7 môn học thuật kia.
 */
export const subjectId = 'do_meo' as const

export async function loadAll(): Promise<readonly Question[]> {
  if (cachedAll) return cachedAll
  const seed = await import('./seed')
  const extraModules = await Promise.all(Object.values(poolChunks).map(fn => fn()))

  const seenIds = new Set<string>()
  const seenTexts = new Set<string>()
  const out: Question[] = []

  for (const list of [seed.doMeoQuestions, ...extraModules.map(m => m.questions)]) {
    for (const q of list) {
      if (q.subjectId !== 'do_meo') continue
      const norm = normalizeQuestionText(q.question)
      if (seenIds.has(q.id) || seenTexts.has(norm)) continue
      seenIds.add(q.id)
      seenTexts.add(norm)
      out.push({ ...q, grade: 'all' })
    }
  }

  cachedAll = out
  return out
}

export async function loadGrade(_grade: Grade): Promise<readonly Question[]> {
  return loadAll()
}
