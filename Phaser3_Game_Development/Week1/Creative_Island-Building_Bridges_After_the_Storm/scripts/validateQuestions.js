import { createServer } from 'vite'

const MIN_UNIQUE = 100

const VIET_TONED_VOWELS =
  'àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ'
const GLUED_VIET_RE = new RegExp(
  `[a-zA-ZđĐ${VIET_TONED_VOWELS}]*[${VIET_TONED_VOWELS}][bcdfghklmnpqrstvwxzđ]+([aàáảãạăằắẳẵặâầấẩẫậeèéẻẽẹêềếểễệiìíỉĩịoòóỏõọôồốổỗộơờớởỡợuùúủũụưừứửữựyỳýỷỹỵ])[a-zA-ZđĐ${VIET_TONED_VOWELS}]*`,
  'iu'
)
const ALLOWED_LOANWORD_RE =
  /^(viète|côtang|côsin|rađiô|viđêô|ôxít|axít|ôzôn|êlectron|prôtôn|nơtron|hiđrô|cacbonic)$/i
const META_OPTION_RE =
  /^(cả\s+[abcd123]\s+và\s+[bcd234]|cả\s+hai\s+(đáp\s+án|phương\s+án|ý)|cả\s+ba\s+(đáp\s+án|phương\s+án|ý)|tất\s+cả\s+(các\s+)?(đáp\s+án|phương\s+án|ý|đều)|các\s+(ý|đáp\s+án|phương\s+án)\s+trên|không\s+có\s+(ý|đáp\s+án|phương\s+án)\s+nào|all\s+of\s+the\s+above|none\s+of\s+the\s+above|both\s+a\s+and\s+b|all\s+at\s+once|hai\s+việc\s+cùng\s+lúc|không\s+có\s+thông\s+tin\s+về\s+thứ\s+tự)/i
const DRAFT_LEAK_RE =
  /(chuẩn nguyên tác|không hiệp vần|sai vần với|\?\s*→|TODO|FIXME|chuyển thể\/trích đoạn)/i
const MARKDOWN_ITALIC_RE = /\*[^\s*][^*]{1,80}[^\s*]\*/
const POSITIONAL_EXPL_RE =
  /\b(đáp án [ABCD1234]|phương án [ABCD1234]|ở câu [1234]\b|câu [1234] là\b)/i
const WEIRD_SCRIPT_RE = /[\u0400-\u04FF\u4E00-\u9FFF]/

async function main() {
  const server = await createServer({ logLevel: 'error' })
  try {
    const mod = await server.ssrLoadModule('/src/data/questions/index.ts')
    const {
      ACADEMIC_SUBJECT_IDS,
      DIFFICULTIES,
      GRADES,
      SUBJECTS,
      SUBJECT_MAP,
      loadAllSubjectBanksForAudit,
      matchesSubjectGradeDifficulty,
      normalizeQuestionText
    } = mod

    const banks = await loadAllSubjectBanksForAudit()
    const {levels,filterLevels,nextLevel,simulate}=await server.ssrLoadModule('/src/game.ts')
    const {allocate,challenges}=await server.ssrLoadModule('/src/challenges.ts')
    const {bookId,award,profile,emptyBook}=await server.ssrLoadModule('/src/progress.ts')
    const {inspect}=await server.ssrLoadModule('/src/expeditions.ts')
    // Enumerate every legal win, including detours, waits and alternative plank orders.
    function* wins(e,moves=[]){
      const state=inspect(e,moves)
      if(state.error)return
      if(state.done){yield moves;return}
      const actions=e.kind==='repair'?[3,2,1]:e.kind==='rescue'?[0,5,10].map(r=>r+state.pos):[1,2,0]
      for(const action of actions)yield* wins(e,[...moves,action])
    }
    let winningPaths=0
    const keys=new Set()
    let courses=0, draws=0
    for (const grade of GRADES){
      const list=levels(grade)
      let student=profile(0,grade)
      for(const subject of SUBJECTS){
        const boards=new Set(), titles=new Set(), prompts=new Set()
        for(const [index,diff] of DIFFICULTIES.entries()){
          const paths=new Map()
          const course=filterLevels(list,subject.name,grade,index+1)
          const pool=await mod.loadBucket(subject.id,grade,diff.id)
          for(const q of pool){
            const prompt=normalizeQuestionText(q.question)
            if(prompts.has(prompt))throw Error('Repeated prompt '+q.id+' '+prompt)
            prompts.add(prompt)
          }
          const used=new Set()
          const label=[subject.id,grade,diff.id].join('/')
          if(course.length!==30||pool.length<100)throw Error('Invalid course '+label)
          let level=course[0]
          for(let n=1;n<=30;n++){
            const key=subject.id+'_lop'+grade+'_'+diff.id+'_man'+n
            if(!level||level.levelNumber!==n||bookId(level)!==key||keys.has(key)||!Object.isFrozen(level.session))throw Error(key)
            keys.add(key)
            const queue=allocate(level,pool,label)
            const retry=allocate(level,pool,label)
            const cards=challenges({...level,queue})
            if(!cards.length||cards.length!==level.questionCount)throw Error('Empty queue '+key)
            for(const [i,q] of cards.entries()){
              if(q.subjectId!==subject.id||q.difficulty!==diff.id||
                (q.grade!==grade&&!(subject.id==='do_meo'&&q.grade==='all'))||
                retry[i]?.id!==q.id||used.has(q.id)||q.choices.length!==4||
                q.choices[q.answer]!==q.options[q.correctAnswer])throw Error('Invalid draw '+key+' '+q.id)
              used.add(q.id)
              draws++
            }
            const [x,y,z]=level.args
            const wire=[[1,4,5,8],[1,2,5,8],[3,4,7,8],[3,6,7,8]].find(path=>level.args.every(cell=>path.includes(cell)))
            const draft={
              planks:index===0?[y,y]:index===1?[y,z,2]:[y,z,3,3],pairs:[x/2],post:[x],sign:[0],load:[y],qty:[x],compass:[1],cargo:[z],
              pattern:Array(2*x).fill(0),wire,path:[0,1,2,3,4,9],seq:[0,1,2,3,4,5],sensor:[1],
              left:[1],right:[1],pier:[1],weights:Array.from({length:4},(_,i)=>i+1===y?x:0),
              cut:[z],shop:[0],lampA:[0],lampB:[0],trip:[0,1,1,0]
            }
            cards.forEach((card,i)=>{draft['question'+i]=[card.answer]})
            const layout=JSON.stringify(level.expedition)
            if(boards.has(layout)||titles.has(level.title))throw Error('Duplicate expedition '+key)
            boards.add(layout)
            titles.add(level.title)
            if(simulate({...level,queue},draft).complete)throw Error('Missing expedition accepted '+key)
            for(const moves of wins(level.expedition)){
              const signature=moves.join(',')
              if(paths.has(signature))throw Error('Shared win '+paths.get(signature)+' / '+key+' '+signature)
              paths.set(signature,key)
              winningPaths++
              draft.expedition??=moves
            }
            if(!draft.expedition)throw Error('Unsolvable expedition '+key)
            const result=simulate({...level,queue},draft)
            if(student.books[key]||student.rewards[key])throw Error('Overlapping progress '+key)
            student=award(student,level,{...emptyBook(),draft},result)
            if(!student.books[key]?.stars||student.last[grade]!==level.number)throw Error('Missing progress '+key)
            if(!result.complete)throw Error(key+' '+result.events.at(-1)?.text)
            if(simulate({...level,queue:[]},draft).complete)throw Error('Missing bank accepted '+key)
            level=nextLevel(course,level)
          }
          if(level!==undefined)throw Error('Unexpected navigation after 30 '+label)
          courses++
        }
      }
    }
    if(courses!==216||keys.size!==6480)throw Error('Missing courses')
    console.log({courses,levels:keys.size,draws,winningPaths})

    const leakErrors = []
    const schemaErrors = []
    const quotaErrors = []

    const globalSeenBySubject = new Map()
    const summaryRows = []

    let grandTotalUnique = 0
    let grandTotalTarget = 0

    // 1. Structural, leak & cross-subject isolation checks across all 8 subjects
    for (const subj of SUBJECTS) {
      const pool = banks[subj.id] ?? []
      const subjectUniqueTexts = new Set()
      const subjectIds = new Set()

      for (const q of pool) {
        if (q.subjectId !== subj.id) {
          leakErrors.push(
            `[LEAK] Ngân hàng "${subj.id}" chứa câu hỏi có subjectId="${q.subjectId}" (id=${q.id})`
          )
        }
        if (subj.id !== 'do_meo' && q.grade === 'all') {
          leakErrors.push(
            `[GRADE_LEAK] Môn học thuật "${subj.id}" không được phép dùng grade="all" (id=${q.id})`
          )
        }
        if (subjectIds.has(q.id)) {
          schemaErrors.push(`[DUP_ID] Trùng id="${q.id}" trong môn "${subj.id}"`)
        }
        subjectIds.add(q.id)

        if (
          !q.question?.trim() ||
          !q.explanation?.trim() ||
          !Array.isArray(q.options) ||
          q.options.length < 4 ||
          new Set(q.options.map(o => String(o).trim())).size < q.options.length ||
          typeof q.correctAnswer !== 'number' ||
          q.correctAnswer < 0 ||
          q.correctAnswer >= q.options.length
        ) {
          schemaErrors.push(`[SCHEMA] Câu hỏi không hợp lệ id="${q.id}" trong môn "${subj.id}"`)
        } else {
          const allTexts = [q.question, ...q.options, q.explanation]
          if (allTexts.some(t => DRAFT_LEAK_RE.test(t))) {
            schemaErrors.push(`[DRAFT_LEAK] Lộ ghi chú nháp ở id="${q.id}"`)
          }
          if (allTexts.some(t => MARKDOWN_ITALIC_RE.test(t))) {
            schemaErrors.push(`[MARKDOWN] Chứa ký tự Markdown thô *...* ở id="${q.id}"`)
          }
          if (allTexts.some(t => WEIRD_SCRIPT_RE.test(t))) {
            schemaErrors.push(`[SCRIPT] Chứa ký tự bảng chữ cái lạ ở id="${q.id}"`)
          }
          for (const opt of q.options) {
            if (META_OPTION_RE.test(String(opt).trim())) {
              schemaErrors.push(`[META_OPT] Đáp án phụ thuộc vị trí/meta "${opt}" ở id="${q.id}"`)
            }
          }
          if (POSITIONAL_EXPL_RE.test(q.explanation)) {
            schemaErrors.push(`[POS_EXPL] Giải thích tham chiếu vị trí đáp án cố định ở id="${q.id}"`)
          }
          for (const t of allTexts) {
            for (const tok of t.split(/[\s,.;:!?()"'“”‘’/\\[\]{}<>+=\-*×÷–—]+/)) {
              if (tok.length >= 5 && GLUED_VIET_RE.test(tok) && !ALLOWED_LOANWORD_RE.test(tok)) {
                schemaErrors.push(`[TYPO] Nghi vấn dính chữ chính tả "${tok}" ở id="${q.id}"`)
              }
            }
          }
        }

        const norm = normalizeQuestionText(q.question ?? '')
        if (norm) {
          subjectUniqueTexts.add(norm)
          // Verify do_meo never copies questions from academic subjects and vice versa
          for (const [otherSubj, otherSet] of globalSeenBySubject.entries()) {
            if (otherSet.has(norm)) {
              leakErrors.push(
                `[CROSS_SUBJECT_DUP] Câu hỏi trùng nội dung giữa "${otherSubj}" và "${subj.id}": "${q.question.slice(0, 70)}"`
              )
            }
          }
        }
      }

      globalSeenBySubject.set(subj.id, subjectUniqueTexts)
    }

    // 2. Count exact UNIQUE questions per [subjectId, grade, difficulty] for the 7 academic subjects
    for (const subjectId of ACADEMIC_SUBJECT_IDS) {
      const pool = banks[subjectId] ?? []
      let subjectUniqueTotal = 0
      let minBucket = Infinity
      let maxBucket = 0
      let passingBuckets = 0
      const totalBuckets = GRADES.length * DIFFICULTIES.length // 27

      for (const grade of GRADES) {
        for (const diff of DIFFICULTIES) {
          const uniqueTexts = new Set()
          for (const q of pool) {
            if (matchesSubjectGradeDifficulty(q, subjectId, grade, diff.id)) {
              const norm = normalizeQuestionText(q.question)
              if (norm) uniqueTexts.add(norm)
            }
          }
          const count = uniqueTexts.size
          subjectUniqueTotal += count
          if (count < minBucket) minBucket = count
          if (count > maxBucket) maxBucket = count
          if (count >= MIN_UNIQUE) {
            passingBuckets++
          } else {
            quotaErrors.push(
              `[QUOTA] ${subjectId} | Lớp ${grade} | ${diff.id}: ${count}/${MIN_UNIQUE} câu duy nhất (thiếu ${MIN_UNIQUE - count})`
            )
          }
        }
      }

      const subjectTarget = totalBuckets * MIN_UNIQUE // 2,700
      grandTotalUnique += subjectUniqueTotal
      grandTotalTarget += subjectTarget

      summaryRows.push({
        subjectId,
        name: SUBJECT_MAP[subjectId].name,
        mode: '9 lớp × 3 độ khó',
        uniqueCount: subjectUniqueTotal,
        target: subjectTarget,
        missing: Math.max(0, subjectTarget - subjectUniqueTotal),
        bucketRange: `${minBucket}..${maxBucket} / ${MIN_UNIQUE}`,
        bucketsPass: `${passingBuckets}/${totalBuckets}`
      })
    }

    // 3. Special shared-grade audit for `do_meo` (strictly isolated to `do_meo`, >=100 unique per difficulty)
    {
      const subjectId = 'do_meo'
      const pool = banks[subjectId] ?? []
      let dmUniqueTotal = 0
      let minBucket = Infinity
      let maxBucket = 0
      let passingBuckets = 0
      const totalBuckets = DIFFICULTIES.length // 3

      for (const diff of DIFFICULTIES) {
        const uniqueTexts = new Set()
        for (const q of pool) {
          if (q.subjectId === 'do_meo' && q.difficulty === diff.id) {
            const norm = normalizeQuestionText(q.question)
            if (norm) uniqueTexts.add(norm)
          }
        }
        const count = uniqueTexts.size
        dmUniqueTotal += count
        if (count < minBucket) minBucket = count
        if (count > maxBucket) maxBucket = count
        if (count >= MIN_UNIQUE) {
          passingBuckets++
        } else {
          quotaErrors.push(
            `[QUOTA] do_meo | Lớp 1–9 (all) | ${diff.id}: ${count}/${MIN_UNIQUE} câu duy nhất (thiếu ${MIN_UNIQUE - count})`
          )
        }
      }

      const dmTarget = totalBuckets * MIN_UNIQUE // 300 minimum
      grandTotalUnique += dmUniqueTotal
      grandTotalTarget += dmTarget

      summaryRows.push({
        subjectId,
        name: SUBJECT_MAP[subjectId].name,
        mode: 'Gộp L1–9 × 3 độ khó',
        uniqueCount: dmUniqueTotal,
        target: dmTarget,
        missing: Math.max(0, dmTarget - dmUniqueTotal),
        bucketRange: `${minBucket}..${maxBucket} / ${MIN_UNIQUE}`,
        bucketsPass: `${passingBuckets}/${totalBuckets}`
      })
    }

    console.log('\n================================================================================')
    console.log(' BÁO CÁO KIỂM ĐỊNH NGÂN HÀNG CÂU HỎI (8 MÔN HỌC — CHUẨN >= 100 CÂU/ĐỘ KHÓ)')
    console.log('================================================================================')
    console.table(summaryRows)

    console.log(`Tổng câu hỏi duy nhất hiện có : ${grandTotalUnique.toLocaleString('vi-VN')} / ${grandTotalTarget.toLocaleString('vi-VN')} (còn thiếu ${Math.max(0, grandTotalTarget - grandTotalUnique).toLocaleString('vi-VN')} câu)`)
    console.log(`Lỗi rò rỉ / sai môn (LEAK)     : ${leakErrors.length}`)
    console.log(`Lỗi cấu trúc câu hỏi (SCHEMA)  : ${schemaErrors.length}`)
    console.log(`Tổ hợp chưa đủ >=100 câu       : ${quotaErrors.length} / 192 tổ hợp`)

    if (leakErrors.length > 0) {
      console.error('\n[!] PHÁT HIỆN LỖI RÒ RỈ MÔN / LỚP:')
      leakErrors.slice(0, 20).forEach(e => console.error('  ✗', e))
    }

    if (schemaErrors.length > 0) {
      console.error('\n[!] PHÁT HIỆN LỖI CẤU TRÚC DỮ LIỆU:')
      schemaErrors.slice(0, 20).forEach(e => console.error('  ✗', e))
    }

    if (quotaErrors.length > 0) {
      console.error(`\n[!] CÁC TỔ HỢP CHƯA ĐẠT CHỈ TIÊU >= ${MIN_UNIQUE} CÂU DUY NHẤT (hiển thị 12 dòng đầu):`)
      quotaErrors.slice(0, 12).forEach(e => console.error('  •', e))
      if (quotaErrors.length > 12) {
        console.error(`  ... và ${quotaErrors.length - 12} tổ hợp khác chưa đủ ${MIN_UNIQUE} câu.`)
      }
    }

    const totalFailures = leakErrors.length + schemaErrors.length + quotaErrors.length
    if (totalFailures > 0) {
      console.error(`\n=> KẾT LUẬN: CHƯA ĐẠT (${totalFailures} vấn đề cần hoàn thiện theo lộ trình nạp dữ liệu).`)
      process.exitCode = 1
    } else {
      console.log('\n=> KẾT LUẬN: ĐẠT 100% CHỈ TIÊU TOÀN HỆ THỐNG!')
    }
  } finally {
    await server.close()
  }
}

main().catch(err => {
  console.error('Lỗi thực thi validateQuestions.js:', err)
  process.exit(1)
})
