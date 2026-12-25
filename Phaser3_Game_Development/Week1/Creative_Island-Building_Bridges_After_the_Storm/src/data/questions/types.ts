export type SubjectId =
  | 'toan'
  | 'tieng_viet'
  | 'tieng_anh'
  | 'mi_thuat'
  | 'khoa_hoc_vat_li'
  | 'dia_li'
  | 'tin_hoc'
  | 'do_meo'

export type DifficultyId = 'easy' | 'medium' | 'hard'
export type Grade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
export type QuestionGrade = Grade | 'all'

export interface Question {
  id: string
  subjectId: SubjectId
  grade: QuestionGrade
  difficulty: DifficultyId
  lessonId?: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface LessonMeta {
  lessonId: string
  subjectId: SubjectId
  grade: Grade
  difficulty: DifficultyId
  lessonIndex: number
  title: string
  description: string
  questionCount: number
}

export interface SubjectInfo {
  id: SubjectId
  name: string
  zone: string
  colorIndex: number
  sceneId: number
  speechLang: 'vi-VN' | 'en-US'
  sharedGrades?: boolean
}

export const GRADES: readonly Grade[] = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const

export const DIFFICULTIES: readonly {
  id: DifficultyId
  label: string
  shortDesc: string
  detailDesc: string
}[] = [
  {
    id: 'easy',
    label: 'Dễ',
    shortDesc: 'Nhận biết & làm quen kiến thức cơ bản',
    detailDesc: 'Các câu hỏi nền tảng, bám sát kiến thức trọng tâm trong sách giáo khoa.'
  },
  {
    id: 'medium',
    label: 'Trung bình',
    shortDesc: 'Thông hiểu & vận dụng thực hành',
    detailDesc: 'Các câu hỏi yêu cầu suy luận, kết hợp kiến thức và giải quyết tình huống.'
  },
  {
    id: 'hard',
    label: 'Khó',
    shortDesc: 'Vận dụng cao & thử thách tư duy',
    detailDesc: 'Các câu hỏi nâng cao đòi hỏi phân tích sâu, tổng hợp và tư duy sắc bén.'
  }
] as const

export const SUBJECTS: readonly SubjectInfo[] = [
  { id: 'toan', name: 'Toán', zone: 'Cầu đường', colorIndex: 0, sceneId: 1, speechLang: 'vi-VN' },
  { id: 'tieng_viet', name: 'Tiếng Việt', zone: 'Thư viện đảo', colorIndex: 1, sceneId: 3, speechLang: 'vi-VN' },
  { id: 'tieng_anh', name: 'Tiếng Anh', zone: 'Cảng quốc tế', colorIndex: 2, sceneId: 4, speechLang: 'en-US' },
  { id: 'mi_thuat', name: 'Mĩ thuật', zone: 'Xưởng sáng tác', colorIndex: 3, sceneId: 5, speechLang: 'vi-VN' },
  { id: 'khoa_hoc_vat_li', name: 'Khoa học & Vật lí', zone: 'Trạm điện', colorIndex: 4, sceneId: 6, speechLang: 'vi-VN' },
  { id: 'dia_li', name: 'Địa lí', zone: 'Đài quan sát', colorIndex: 5, sceneId: 7, speechLang: 'vi-VN' },
  { id: 'tin_hoc', name: 'Tin học', zone: 'Trung tâm điều khiển', colorIndex: 6, sceneId: 8, speechLang: 'vi-VN' },
  { id: 'do_meo', name: 'Đố mẹo', zone: 'Bến khám phá', colorIndex: 7, sceneId: 9, speechLang: 'vi-VN', sharedGrades: true }
] as const

export const ACADEMIC_SUBJECT_IDS: readonly SubjectId[] = [
  'toan',
  'tieng_viet',
  'tieng_anh',
  'mi_thuat',
  'khoa_hoc_vat_li',
  'dia_li',
  'tin_hoc'
] as const

export const MIN_UNIQUE_PER_DIFFICULTY = 100

export const SUBJECT_MAP: Record<SubjectId, SubjectInfo> = Object.fromEntries(
  SUBJECTS.map(s => [s.id, s])
) as Record<SubjectId, SubjectInfo>

export const DIFFICULTY_MAP: Record<DifficultyId, (typeof DIFFICULTIES)[number]> = Object.fromEntries(
  DIFFICULTIES.map(d => [d.id, d])
) as Record<DifficultyId, (typeof DIFFICULTIES)[number]>

export function makeLessonId(
  subjectId: SubjectId,
  grade: QuestionGrade,
  difficulty: DifficultyId,
  lessonIndex: number
): string {
  const gradePart = grade === 'all' ? 'all' : `lop${grade}`
  return `${subjectId}_${gradePart}_${difficulty}_bai${lessonIndex}`
}

export function makeQuestionId(
  subjectId: SubjectId,
  grade: QuestionGrade,
  difficulty: DifficultyId,
  lessonIndex: number,
  qIndex: number
): string {
  const gradePart = grade === 'all' ? 'all' : `lop${grade}`
  return `${subjectId}_${gradePart}_${difficulty}_bai${lessonIndex}_q${qIndex}`
}

export function normalizeQuestionText(text: string): string {
  return text.trim().replace(/\s+/g, ' ').toLowerCase()
}

export type RawQuestionTuple = readonly [
  question: string,
  options: readonly [string, string, string, string],
  correctAnswer: 0 | 1 | 2 | 3,
  explanation: string
]

export interface RawLessonSpec {
  title: string
  description: string
  questions: readonly RawQuestionTuple[]
}

export type GradeDifficultyLessons = Record<DifficultyId, readonly RawLessonSpec[]>
export type SubjectCurriculumData = Record<Grade, GradeDifficultyLessons>

export interface BuiltSubjectBank {
  subjectId: SubjectId
  lessons: LessonMeta[]
  questions: Question[]
}

export function buildSubjectBank(
  subjectId: SubjectId,
  data: SubjectCurriculumData
): BuiltSubjectBank {
  const lessons: LessonMeta[] = []
  const questions: Question[] = []
  const isSharedGrade = subjectId === 'do_meo'

  for (const grade of GRADES) {
    const byDifficulty = data[grade]
    for (const diff of DIFFICULTIES) {
      const lessonSpecs = byDifficulty[diff.id]
      lessonSpecs.forEach((spec, idx) => {
        const lessonIndex = idx + 1
        const lessonId = makeLessonId(subjectId, grade, diff.id, lessonIndex)
        lessons.push({
          lessonId,
          subjectId,
          grade,
          difficulty: diff.id,
          lessonIndex,
          title: spec.title,
          description: spec.description,
          questionCount: spec.questions.length
        })
        spec.questions.forEach(([qText, opts, correctIdx, explanation], qIdx) => {
          questions.push({
            id: makeQuestionId(subjectId, grade, diff.id, lessonIndex, qIdx + 1),
            subjectId,
            grade: isSharedGrade ? 'all' : grade,
            difficulty: diff.id,
            lessonId,
            question: qText,
            options: [...opts],
            correctAnswer: correctIdx,
            explanation
          })
        })
      })
    }
  }

  return { subjectId, lessons, questions }
}

/**
 * Helper to build a single grade module (or 'all' pool for do_meo) from compact tuples.
 */
export function buildBucketQuestions(
  subjectId: SubjectId,
  grade: QuestionGrade,
  difficulty: DifficultyId,
  tuples: readonly RawQuestionTuple[],
  idPrefix?: string
): Question[] {
  if (grade === 'all' && subjectId !== 'do_meo') {
    throw new Error(`Academic subject "${subjectId}" cannot use shared grade "all".`)
  }
  const gradeTag = grade === 'all' ? 'all' : `lop${grade}`
  const prefix = idPrefix ?? `${subjectId}_${gradeTag}_${difficulty}`
  return tuples.map(([qText, opts, correctIdx, explanation], idx) => ({
    id: `${prefix}_q${idx + 1}`,
    subjectId,
    grade,
    difficulty,
    question: qText,
    options: [...opts],
    correctAnswer: correctIdx,
    explanation
  }))
}

export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const arr = items.slice()
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Strict matching rule:
 * - Always locks `q.subjectId === currentSubject` and `q.difficulty === currentDifficulty`.
 * - For `do_meo` ONLY: matches `q.grade === 'all'` OR any valid grade `1..9` inside `do_meo`
 *   (shared brainteaser pool across Grades 1–9, strictly isolated to `do_meo`).
 * - For the 7 academic subjects: strictly requires `q.grade === currentGrade` (rejects `'all'` and other grades).
 */
export function matchesSubjectGradeDifficulty(
  q: Question,
  currentSubject: SubjectId,
  currentGrade: Grade,
  currentDifficulty: DifficultyId
): boolean {
  if (q.subjectId !== currentSubject) return false
  if (q.difficulty !== currentDifficulty) return false

  if (currentSubject === 'do_meo') {
    return q.grade === 'all' || (typeof q.grade === 'number' && q.grade >= 1 && q.grade <= 9)
  }

  return q.grade === currentGrade
}

/**
 * Validates & filters questions strictly for [currentSubject, currentGrade, currentDifficulty].
 * Deduplicates by both `id` and normalized `question` text.
 * NEVER falls back to another subject, another difficulty, or (for academic subjects) another grade.
 */
export function filterAndValidateQuestions(
  pool: readonly Question[],
  currentSubject: SubjectId,
  currentGrade: Grade,
  currentDifficulty: DifficultyId,
  lessonId?: string
): Question[] {
  const seenIds = new Set<string>()
  const seenTexts = new Set<string>()
  const filtered: Question[] = []

  for (const q of pool) {
    if (!matchesSubjectGradeDifficulty(q, currentSubject, currentGrade, currentDifficulty)) {
      continue
    }
    if (lessonId && q.lessonId !== lessonId) {
      continue
    }
    if (
      !q.id ||
      !q.question?.trim() ||
      !q.explanation?.trim() ||
      !Array.isArray(q.options) ||
      q.options.length < 4 ||
      new Set(q.options.map(o => o.trim())).size < q.options.length ||
      q.correctAnswer < 0 ||
      q.correctAnswer >= q.options.length
    ) {
      continue
    }
    const normText = normalizeQuestionText(q.question)
    if (seenIds.has(q.id) || seenTexts.has(normText)) {
      continue
    }
    seenIds.add(q.id)
    seenTexts.add(normText)
    filtered.push({ ...q, options: [...q.options] })
  }

  return filtered
}
