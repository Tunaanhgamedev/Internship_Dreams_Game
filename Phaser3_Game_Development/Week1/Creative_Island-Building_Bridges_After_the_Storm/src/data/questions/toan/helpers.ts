import {
  normalizeQuestionText,
  type DifficultyId,
  type Grade,
  type Question
} from '../types'

/**
 * Deterministic numeric multiple-choice option builder.
 * Guarantees 4 distinct plausible options, non-negative values for primary grades,
 * and evenly distributed correctAnswer indices (0, 1, 2, 3).
 */
export function makeNumericOptions(
  correct: number,
  targetSlot: 0 | 1 | 2 | 3,
  unit = '',
  step = 1,
  minAllowed = 0
): { options: [string, string, string, string]; correctAnswer: 0 | 1 | 2 | 3 } {
  const fmt = (v: number) => {
    const numStr = v >= 10000 ? v.toLocaleString('vi-VN').replace(/\./g, ' ') : String(v)
    return unit ? `${numStr} ${unit}` : numStr
  }

  const distractors: number[] = []
  const candidateOffsets = [
    -1, 1, 2, -2, 3, -3, 4, -4, 5, -5, 10, -10
  ]
  // Rotate starting offset by targetSlot so distractor patterns vary naturally
  for (let i = 0; i < candidateOffsets.length && distractors.length < 3; i++) {
    const off = candidateOffsets[(i + targetSlot * 2) % candidateOffsets.length] * step
    const val = correct + off
    if (val >= minAllowed && val !== correct && !distractors.includes(val)) {
      distractors.push(val)
    }
  }
  let extra = 1
  while (distractors.length < 3) {
    const val = correct + extra * step
    if (val >= minAllowed && val !== correct && !distractors.includes(val)) {
      distractors.push(val)
    }
    extra++
  }

  const nums = [...distractors]
  nums.splice(targetSlot, 0, correct)
  const options = nums.map(fmt) as [string, string, string, string]
  return { options, correctAnswer: targetSlot }
}

export function makeTextOptions(
  correct: string,
  wrongs: readonly [string, string, string],
  targetSlot: 0 | 1 | 2 | 3
): { options: [string, string, string, string]; correctAnswer: 0 | 1 | 2 | 3 } {
  const arr: string[] = [...wrongs]
  arr.splice(targetSlot, 0, correct)
  return {
    options: arr as [string, string, string, string],
    correctAnswer: targetSlot
  }
}

export class GradeQuestionCollector {
  private readonly items: Question[] = []
  private readonly seenTexts = new Set<string>()
  private counterByDiff: Record<DifficultyId, number> = { easy: 0, medium: 0, hard: 0 }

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

  addNumeric(
    difficulty: DifficultyId,
    question: string,
    correctValue: number,
    explanation: string,
    unit = '',
    step = 1,
    minAllowed = 0
  ): boolean {
    const norm = normalizeQuestionText(question)
    if (this.seenTexts.has(norm)) return false
    const idx = this.counterByDiff[difficulty]
    const slot = ((idx + this.grade) % 4) as 0 | 1 | 2 | 3
    const { options, correctAnswer } = makeNumericOptions(correctValue, slot, unit, step, minAllowed)
    if (new Set(options).size < 4) return false

    this.seenTexts.add(norm)
    this.counterByDiff[difficulty] = idx + 1
    this.items.push({
      id: `toan_lop${this.grade}_${difficulty}_g_${idx + 1}`,
      subjectId: 'toan',
      grade: this.grade,
      difficulty,
      question,
      options,
      correctAnswer,
      explanation
    })
    return true
  }

  addText(
    difficulty: DifficultyId,
    question: string,
    correctText: string,
    wrongs: readonly [string, string, string],
    explanation: string
  ): boolean {
    const norm = normalizeQuestionText(question)
    if (this.seenTexts.has(norm)) return false
    const idx = this.counterByDiff[difficulty]
    const slot = ((idx + this.grade) % 4) as 0 | 1 | 2 | 3
    const { options, correctAnswer } = makeTextOptions(correctText, wrongs, slot)
    if (new Set(options.map(o => o.trim())).size < 4) return false

    this.seenTexts.add(norm)
    this.counterByDiff[difficulty] = idx + 1
    this.items.push({
      id: `toan_lop${this.grade}_${difficulty}_g_${idx + 1}`,
      subjectId: 'toan',
      grade: this.grade,
      difficulty,
      question,
      options,
      correctAnswer,
      explanation
    })
    return true
  }

  build(): readonly Question[] {
    return this.items
  }
}
