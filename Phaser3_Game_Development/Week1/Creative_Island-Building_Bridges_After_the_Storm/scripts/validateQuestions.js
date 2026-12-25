import { createServer } from 'vite'

const MIN_UNIQUE = 100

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
