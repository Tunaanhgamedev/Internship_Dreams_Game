import {
  normalizeQuestionText,
  type DifficultyId,
  type Grade,
  type Question
} from '../types'

export class TiengVietQuestionCollector {
  private readonly items: Question[] = []
  private readonly seenTexts = new Set<string>()
  private readonly counterByDiff: Record<DifficultyId, number> = {
    easy: 0,
    medium: 0,
    hard: 0
  }

  constructor(
    private readonly grade: Grade,
    reservedPrompts: readonly string[] = []
  ) {
    for (const p of reservedPrompts) {
      this.seenTexts.add(normalizeQuestionText(p))
    }
  }

  count(difficulty: DifficultyId): number {
    return this.counterByDiff[difficulty]
  }

  add(
    difficulty: DifficultyId,
    question: string,
    correctText: string,
    wrongs: readonly [string, string, string],
    explanation: string
  ): boolean {
    const qClean = question.trim()
    const norm = normalizeQuestionText(qClean)
    if (!norm || this.seenTexts.has(norm)) return false

    const idx = this.counterByDiff[difficulty]
    const targetSlot = ((idx + this.grade) % 4) as 0 | 1 | 2 | 3

    const options: string[] = [...wrongs.map(w => w.trim())]
    options.splice(targetSlot, 0, correctText.trim())

    if (new Set(options).size < 4) return false
    if (options.some(o => /\b(cả|tất cả)\s+[A-D]\b/i.test(o))) return false

    this.seenTexts.add(norm)
    this.counterByDiff[difficulty] = idx + 1
    this.items.push({
      id: `tieng_viet_lop${this.grade}_${difficulty}_g_${idx + 1}`,
      subjectId: 'tieng_viet',
      grade: this.grade,
      difficulty,
      question: qClean,
      options,
      correctAnswer: targetSlot,
      explanation: explanation.trim()
    })
    return true
  }

  build(): readonly Question[] {
    return this.items
  }
}
