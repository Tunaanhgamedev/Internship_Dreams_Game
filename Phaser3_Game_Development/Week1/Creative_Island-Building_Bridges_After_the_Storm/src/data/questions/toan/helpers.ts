import {
  normalizeQuestionText,
  type DifficultyId,
  type Grade,
  type Question
} from '../types'

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a))
  let y = Math.abs(Math.trunc(b))
  while (y !== 0) {
    const t = x % y
    x = y
    y = t
  }
  return x || 1
}

export function lcm(a: number, b: number): number {
  return Math.abs((a / gcd(a, b)) * b)
}

export function formatViDecimal(val: number, maxDecimals = 2): string {
  const rounded = Number(val.toFixed(maxDecimals))
  return String(rounded).replace('.', ',')
}

export function formatSimpleFraction(num: number, den: number): string {
  const sign = (num < 0) !== (den < 0) && num !== 0 ? '-' : ''
  const a = Math.abs(num)
  const b = Math.abs(den)
  const g = gcd(a, b)
  const p = a / g
  const q = b / g
  if (q === 1) return `${sign}${p}`
  return `${sign}${p}/${q}`
}

/**
 * Deterministic numeric multiple-choice option builder.
 * Guarantees 4 distinct plausible options and evenly distributed correctAnswer indices (0, 1, 2, 3).
 */
export function makeNumericOptions(
  correct: number,
  targetSlot: 0 | 1 | 2 | 3,
  unit = '',
  step = 1,
  minAllowed = 0
): { options: [string, string, string, string]; correctAnswer: 0 | 1 | 2 | 3 } {
  const fmt = (v: number) => {
    const absV = Math.abs(v)
    const sign = v < 0 ? '-' : ''
    const numStr = absV >= 10000 ? sign + absV.toLocaleString('vi-VN').replace(/\./g, ' ') : String(v)
    return unit ? `${numStr} ${unit}` : numStr
  }

  const distractors: number[] = []
  const candidateOffsets = [-1, 1, 2, -2, 3, -3, 4, -4, 5, -5, 10, -10]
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

export function makeDecimalOptions(
  correct: number,
  targetSlot: 0 | 1 | 2 | 3,
  maxDecimals = 2,
  unit = '',
  step = 0.5,
  minAllowed = 0
): { options: [string, string, string, string]; correctAnswer: 0 | 1 | 2 | 3 } {
  const fmt = (v: number) => {
    const s = formatViDecimal(v, maxDecimals)
    return unit ? `${s} ${unit}` : s
  }
  const correctFmt = fmt(correct)
  const distractors: string[] = []
  const candidateOffsets = [-1, 1, 2, -2, 3, -3, 4, -4, 5, 10, -10]

  for (let i = 0; i < candidateOffsets.length && distractors.length < 3; i++) {
    const off = candidateOffsets[(i + targetSlot * 2) % candidateOffsets.length] * step
    const val = Number((correct + off).toFixed(maxDecimals))
    if (val >= minAllowed) {
      const s = fmt(val)
      if (s !== correctFmt && !distractors.includes(s)) {
        distractors.push(s)
      }
    }
  }
  let extra = 1
  while (distractors.length < 3) {
    const val = Number((correct + extra * step).toFixed(maxDecimals))
    const s = fmt(val)
    if (val >= minAllowed && s !== correctFmt && !distractors.includes(s)) {
      distractors.push(s)
    }
    extra++
  }

  const opts = [...distractors]
  opts.splice(targetSlot, 0, correctFmt)
  return {
    options: opts as [string, string, string, string],
    correctAnswer: targetSlot
  }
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

  addDecimal(
    difficulty: DifficultyId,
    question: string,
    correctValue: number,
    maxDecimals: number,
    explanation: string,
    unit = '',
    step = 0.5,
    minAllowed = 0
  ): boolean {
    const norm = normalizeQuestionText(question)
    if (this.seenTexts.has(norm)) return false
    const idx = this.counterByDiff[difficulty]
    const slot = ((idx + this.grade) % 4) as 0 | 1 | 2 | 3
    const { options, correctAnswer } = makeDecimalOptions(
      correctValue,
      slot,
      maxDecimals,
      unit,
      step,
      minAllowed
    )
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

  addFraction(
    difficulty: DifficultyId,
    question: string,
    num: number,
    den: number,
    explanation: string,
    allowNegative = false
  ): boolean {
    const correctStr = formatSimpleFraction(num, den)
    const g = gcd(num, den)
    const p = Math.trunc(num / g)
    const q = Math.trunc(den / g)
    const candidates: [number, number][] = [
      [p + 1, q],
      [p - 1, q],
      [p, q + 1],
      [p + 2, q],
      [p + 1, q + 1],
      [q, Math.max(1, Math.abs(p))],
      [p + 3, q + 1],
      [2 * p + 1, q + 2]
    ]
    const wrongs: string[] = []
    for (const [cn, cd] of candidates) {
      if (cd === 0) continue
      if (!allowNegative && cn < 0) continue
      const s = formatSimpleFraction(cn, cd)
      if (s !== correctStr && !wrongs.includes(s)) {
        wrongs.push(s)
      }
      if (wrongs.length === 3) break
    }
    let k = 2
    while (wrongs.length < 3) {
      const s = formatSimpleFraction(Math.abs(p) + k, Math.abs(q) + 1)
      if (s !== correctStr && !wrongs.includes(s)) wrongs.push(s)
      k++
    }
    return this.addText(
      difficulty,
      question,
      correctStr,
      wrongs as [string, string, string],
      explanation
    )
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
