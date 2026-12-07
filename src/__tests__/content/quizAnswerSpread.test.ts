import { modules } from '@/content'

// Writing a quiz question has a gravitational pull towards B and C: the true
// statement gets buried in the middle and the obvious wrong ones go first and
// last. Left alone it reached A=2 B=30 C=13 D=1 across the app, so a student
// answering B every time scored 65% on the main checkpoint.
//
// scripts/balance-quiz-answers.mjs fixes it; this stops it coming back.

type Quiz = { id: string; counts: number[]; n: number }

const quizzes: Quiz[] = modules.flatMap(m =>
  m.topics
    .filter(t => t.quiz)
    .map(t => {
      const counts = [0, 0, 0, 0]
      t.quiz!.questions.forEach(q => counts[q.correctIndex]++)
      return { id: `M${m.id} ${t.id}`, counts, n: t.quiz!.questions.length }
    }),
)

test('there are quizzes to check', () => {
  expect(quizzes.length).toBeGreaterThanOrEqual(5)
})

describe.each(quizzes)('$id', ({ counts, n }) => {
  test('no letter carries more than 40% of the answers', () => {
    const worst = Math.max(...counts)
    expect(worst / n).toBeLessThanOrEqual(0.4001)
  })

  test('every one of A–D is a correct answer at least once', () => {
    // only meaningful once there are at least four questions
    if (n < 4) return
    expect(counts.every(c => c > 0)).toBe(true)
  })
})

test('the same letter is never correct three times in a row', () => {
  for (const m of modules) {
    for (const t of m.topics) {
      if (!t.quiz) continue
      let run = 1
      for (let i = 1; i < t.quiz.questions.length; i++) {
        run = t.quiz.questions[i].correctIndex === t.quiz.questions[i - 1].correctIndex ? run + 1 : 1
        expect(`${t.id} run of ${run} at question ${i + 1}`).toBe(`${t.id} run of ${Math.min(run, 2)} at question ${i + 1}`)
      }
    }
  }
})

test('no explanation points at an option by its letter', () => {
  // A letter reference is a landmine: the next rebalance moves the options and
  // silently turns the explanation into a lie. Name the content instead.
  const offences: string[] = []
  for (const m of modules) {
    for (const t of m.topics) {
      for (const q of t.quiz?.questions ?? []) {
        if (/\boption [A-D]\b/i.test(q.explanation ?? '')) offences.push(`${t.id} ${q.id}`)
      }
    }
  }
  expect(offences).toEqual([])
})

test('every correct index points at a real, non-empty option', () => {
  for (const m of modules) {
    for (const t of m.topics) {
      for (const q of t.quiz?.questions ?? []) {
        expect(q.options).toHaveLength(4)
        expect(typeof q.options[q.correctIndex]).toBe('string')
        expect((q.options[q.correctIndex] ?? '').trim().length).toBeGreaterThan(0)
        expect(new Set(q.options).size).toBe(4) // no duplicate option survived a swap
      }
    }
  }
})
