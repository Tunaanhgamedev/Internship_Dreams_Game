import { tiengAnhQuestions } from './seed'
import { makeLessonId, normalizeQuestionText, type DifficultyId, type Grade, type Question } from '../types'

export type TiengAnhTuple = readonly [
  question: string,
  correct: string,
  wrongs: readonly [string, string, string],
  explanation: string
]

export function buildTiengAnhGrade(
  grade: Grade,
  pools: Record<DifficultyId, readonly TiengAnhTuple[]>,
  targetNew = 96
): readonly Question[] {
  const seen = new Set<string>(tiengAnhQuestions.map(q => normalizeQuestionText(q.question)))
  const result: Question[] = []

  for (const difficulty of ['easy', 'medium', 'hard'] as const) {
    const out: Question[] = []
    for (const [question, correct, wrongs, explanation] of pools[difficulty]) {
      if (out.length >= targetNew) break
      const qText = question.trim()
      const norm = normalizeQuestionText(qText)
      if (!norm || seen.has(norm)) continue

      const ans = correct.trim()
      const uniqueWrongs = Array.from(new Set(wrongs.map(w => w.trim()).filter(w => w.length > 0 && w !== ans)))
      if (!ans || uniqueWrongs.length < 3 || !explanation.trim()) continue

      const idx = out.length + 1
      const correctAnswer = (idx - 1) % 4
      const options = uniqueWrongs.slice(0, 3)
      options.splice(correctAnswer, 0, ans)

      seen.add(norm)
      out.push({
        id: `tieng_anh_lop${grade}_${difficulty}_g_${idx}`,
        subjectId: 'tieng_anh',
        grade,
        difficulty,
        lessonId: makeLessonId('tieng_anh', grade, difficulty, 1),
        question: qText,
        options,
        correctAnswer,
        explanation: explanation.trim()
      })
    }

    if (out.length < targetNew) {
      throw new Error(`[tieng_anh/grade${grade}/${difficulty}] Chỉ tạo được ${out.length}/${targetNew} câu duy nhất`)
    }
    result.push(...out)
  }

  return result
}
