import {
  ACADEMIC_SUBJECT_IDS,
  DIFFICULTIES,
  DIFFICULTY_MAP,
  GRADES,
  MIN_UNIQUE_PER_DIFFICULTY,
  SUBJECTS,
  SUBJECT_MAP,
  buildBucketQuestions,
  filterAndValidateQuestions,
  fisherYatesShuffle,
  makeLessonId,
  matchesSubjectGradeDifficulty,
  normalizeQuestionText,
  type DifficultyId,
  type Grade,
  type LessonMeta,
  type Question,
  type QuestionGrade,
  type SubjectId
} from './types'

export {
  ACADEMIC_SUBJECT_IDS,
  DIFFICULTIES,
  DIFFICULTY_MAP,
  GRADES,
  MIN_UNIQUE_PER_DIFFICULTY,
  SUBJECTS,
  SUBJECT_MAP,
  buildBucketQuestions,
  filterAndValidateQuestions,
  fisherYatesShuffle,
  makeLessonId,
  matchesSubjectGradeDifficulty,
  normalizeQuestionText,
  type DifficultyId,
  type Grade,
  type LessonMeta,
  type Question,
  type QuestionGrade,
  type SubjectId
}

export interface SubjectBankModule {
  subjectId: SubjectId
  loadGrade(grade: Grade): Promise<readonly Question[]>
  loadAll(): Promise<readonly Question[]>
}

/**
 * True dynamic import() registry per subject so the browser NEVER bundles or parses
 * all 19,200–21,600 questions upfront. Only the active [subjectId, grade] chunk is loaded.
 */
const SUBJECT_LOADERS: Record<SubjectId, () => Promise<SubjectBankModule>> = {
  toan: () => import('./toan/index'),
  tieng_viet: () => import('./tieng_viet/index'),
  tieng_anh: () => import('./tieng_anh/index'),
  mi_thuat: () => import('./mi_thuat/index'),
  khoa_hoc_vat_li: () => import('./khoa_hoc_vat_li/index'),
  dia_li: () => import('./dia_li/index'),
  tin_hoc: () => import('./tin_hoc/index'),
  do_meo: () => import('./do_meo/index')
}

const chunks = import.meta.glob<Question[]>('./buckets/*/*.ts',{import:'default'})
export async function loadBucket(subject:SubjectId,grade:Grade,diff:DifficultyId){
  const file='./buckets/'+subject+'/'+(subject==='do_meo'?'all':grade)+'-'+diff+'.ts'
  const [base,extra]=await Promise.all([preloadSubjectGrade(subject,grade),chunks[file]()])
  return filterAndValidateQuestions([...base,...extra],subject,grade,diff)
}

const gradeCache = new Map<string, readonly Question[]>()
const subjectTotalCache = new Map<SubjectId, number>()
const inflight = new Map<string, Promise<readonly Question[]>>()
const listeners = new Set<() => void>()

function cacheKey(subjectId: SubjectId, grade: Grade): string {
  return subjectId === 'do_meo' ? 'do_meo:all' : `${subjectId}:lop${grade}`
}

function notifyListeners() {
  for (const fn of listeners) fn()
}

export function subscribeQuestionBank(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * Asynchronously lazy-loads ONLY the requested [subjectId, grade] bank (or shared pool for do_meo)
 * and caches it in memory.
 */
export function preloadSubjectGrade(
  subjectId: SubjectId,
  grade: Grade
): Promise<readonly Question[]> {
  const key = cacheKey(subjectId, grade)
  const hit = gradeCache.get(key)
  if (hit) return Promise.resolve(hit)

  const pending = inflight.get(key)
  if (pending) return pending

  const promise = SUBJECT_LOADERS[subjectId]()
    .then(mod => mod.loadGrade(grade))
    .then(questions => {
      gradeCache.set(key, questions)
      inflight.delete(key)
      notifyListeners()
      return questions
    })
    .catch(err => {
      inflight.delete(key)
      console.error(`[questionBank] Lỗi nạp ngân hàng câu hỏi [${subjectId}, lớp ${grade}]:`, err)
      return [] as readonly Question[]
    })

  inflight.set(key, promise)
  return promise
}

/**
 * Asynchronously loads the entire subject across all grades (for subject total counter or validation).
 */
export async function preloadWholeSubject(subjectId: SubjectId): Promise<readonly Question[]> {
  const mod = await SUBJECT_LOADERS[subjectId]()
  const all = await mod.loadAll()
  if (subjectId === 'do_meo') {
    gradeCache.set('do_meo:all', all)
  } else {
    for (const g of GRADES) {
      gradeCache.set(
        cacheKey(subjectId, g),
        all.filter(q => q.subjectId === subjectId && q.grade === g)
      )
    }
  }
  subjectTotalCache.set(subjectId, all.length)
  notifyListeners()
  return all
}

/**
 * Synchronously reads the cached [subjectId, grade] pool if loaded; triggers background lazy-load if cold.
 * Never falls back to any other subject or grade.
 */
export function getCachedSubjectGradePool(
  subjectId: SubjectId,
  grade: Grade
): { ready: boolean; questions: readonly Question[] } {
  const key = cacheKey(subjectId, grade)
  const cached = gradeCache.get(key)
  if (cached) {
    return { ready: true, questions: cached }
  }
  void preloadSubjectGrade(subjectId, grade)
  return { ready: false, questions: [] }
}

/**
 * Strictly filtered & validated synchronous lookup on the cached [subjectId, grade] chunk.
 */
export function getFilteredCachedQuestions(
  currentSubject: SubjectId,
  currentGrade: Grade,
  currentDifficulty: DifficultyId
): { ready: boolean; questions: Question[] } {
  const { ready, questions } = getCachedSubjectGradePool(currentSubject, currentGrade)
  if (!ready) return { ready: false, questions: [] }
  return {
    ready: true,
    questions: filterAndValidateQuestions(
      questions,
      currentSubject,
      currentGrade,
      currentDifficulty
    )
  }
}

export function getCachedSubjectTotalCount(subjectId: SubjectId): number | null {
  if (subjectTotalCache.has(subjectId)) return subjectTotalCache.get(subjectId)!
  if (subjectId === 'do_meo') {
    const dm = gradeCache.get('do_meo:all')
    return dm ? dm.length : null
  }
  let sum = 0
  let allLoaded = true
  for (const g of GRADES) {
    const chunk = gradeCache.get(cacheKey(subjectId, g))
    if (!chunk) {
      allLoaded = false
    } else {
      sum += chunk.length
    }
  }
  return allLoaded ? sum : null
}

/**
 * Loads all 8 subject banks completely (used by `scripts/validateQuestions.js` in Node.js).
 */
export async function loadAllSubjectBanksForAudit(): Promise<Record<SubjectId, readonly Question[]>> {
  const entries = await Promise.all(
    SUBJECTS.map(async s => {
      const grades = s.id==='do_meo' ? [1 as Grade] : GRADES
      const qs = (await Promise.all(grades.flatMap(g=>DIFFICULTIES.map(d=>loadBucket(s.id,g,d.id))))).flat()
      return [s.id, qs as readonly Question[]] as const
    })
  )
  return Object.fromEntries(entries) as Record<SubjectId, readonly Question[]>
}
