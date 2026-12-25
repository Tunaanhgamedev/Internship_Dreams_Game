import { normalizeQuestionText, GRADES, type Grade, type Question } from '../types'

const gradeChunks = import.meta.glob<{ questions: readonly Question[] }>('./grade*.ts')

function mergeUniqueForGrade(grade: Grade, ...lists: (readonly Question[])[]): Question[] {
  const seenIds = new Set<string>()
  const seenTexts = new Set<string>()
  const out: Question[] = []
  for (const list of lists) {
    for (const q of list) {
      if (q.subjectId !== 'khoa_hoc_vat_li' || q.grade !== grade) continue
      const norm = normalizeQuestionText(q.question)
      if (seenIds.has(q.id) || seenTexts.has(norm)) continue
      seenIds.add(q.id)
      seenTexts.add(norm)
      out.push(q)
    }
  }
  return out
}

export const subjectId = 'khoa_hoc_vat_li' as const

export async function loadGrade(grade: Grade): Promise<readonly Question[]> {
  const seed = await import('./seed')
  const chunkLoader = gradeChunks[`./grade${grade}.ts`]
  const extra = chunkLoader ? (await chunkLoader()).questions : []
  return mergeUniqueForGrade(grade, seed.khoaHocVatLiQuestions, extra)
}

export async function loadAll(): Promise<readonly Question[]> {
  const perGrade = await Promise.all(GRADES.map(g => loadGrade(g)))
  return perGrade.flat()
}
