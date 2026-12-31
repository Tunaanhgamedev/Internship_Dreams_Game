import { doMeoQuestions } from './seed'
import { normalizeQuestionText, type DifficultyId, type Question } from '../types'

export type DoMeoTuple = readonly [
  question: string,
  correct: string,
  wrongs: readonly [string, string, string],
  explanation: string
]

export function buildDoMeoPool(
  difficulty: DifficultyId,
  items: readonly DoMeoTuple[],
  targetNew = 64
): readonly Question[] {
  const seen = new Set<string>(doMeoQuestions.map(q => normalizeQuestionText(q.question)))
  const out: Question[] = []

  for (const [question, correct, wrongs, explanation] of items) {
    if (out.length >= targetNew) break
    const qText = question.trim()
    const norm = normalizeQuestionText(qText)
    if (!norm || seen.has(norm)) continue

    const ans = correct.trim()
    const distractors = wrongs.map(w => w.trim()).filter(w => w.length > 0 && w !== ans)
    const uniqueDistractors = Array.from(new Set(distractors))
    if (!ans || uniqueDistractors.length < 3 || !explanation.trim()) continue

    const idx = out.length + 1
    const correctAnswer = (idx - 1) % 4
    const options = uniqueDistractors.slice(0, 3)
    options.splice(correctAnswer, 0, ans)

    seen.add(norm)
    out.push({
      id: `do_meo_all_${difficulty}_pool_${idx}`,
      subjectId: 'do_meo',
      grade: 'all',
      difficulty,
      lessonId: `do_meo_lop1_${difficulty}_bai1`,
      question: qText,
      options,
      correctAnswer,
      explanation: explanation.trim()
    })
  }

  if (out.length < targetNew) {
    throw new Error(`[do_meo/${difficulty}] Chỉ tạo được ${out.length}/${targetNew} câu duy nhất`)
  }

  return out
}
