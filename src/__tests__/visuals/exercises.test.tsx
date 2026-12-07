import { render, fireEvent, screen } from '@testing-library/react'
import { parseNumber, isCorrect, type ExerciseSpec, type Step } from '@/visuals/exerciseEngine'
import { ExSizingHedge, PANORAMA_EXERCISES } from '@/visuals/exercisesPanorama'
import { modules } from '@/content'
import { visualRegistry } from '@/visuals'

const st = (value: string) => ({ value, picked: null, done: false, wrong: 0, shown: false })

describe('the answer parser forgives how people actually type numbers', () => {
  test.each([
    ['1710', 1710], ['1,710', 1710], ['$1,710', 1710], [' 1710 ', 1710],
    ['1 710', 1710], ['4493.16', 4493.16], ['4,493.16', 4493.16],
    ['1.234,56', 1234.56], ['6,84', 6.84], ['2.0%', 2], ['-360', -360],
  ])('%s → %s', (raw, want) => {
    expect(parseNumber(raw as string)).toBe(want)
  })

  test('nonsense is rejected rather than coerced to zero', () => {
    for (const bad of ['', '   ', 'abc', '--', '$']) expect(parseNumber(bad)).toBeNull()
  })
})

describe('grading', () => {
  const step: Step = {
    id: 's', kind: 'number', prompt: 'p', answer: 4493.16, tol: 0.5, hint: 'h', working: 'w',
  }
  test('accepts an answer inside the tolerance and rejects one outside', () => {
    expect(isCorrect(step, st('4493.16'))).toBe(true)
    expect(isCorrect(step, st('4493'))).toBe(true)      // honest rounding
    expect(isCorrect(step, st('4492'))).toBe(false)     // a different level
  })
  test('an empty or unparseable answer is never correct', () => {
    expect(isCorrect(step, st(''))).toBe(false)
    expect(isCorrect(step, st('about 4493'))).toBe(false)
  })
  test('a zero-tolerance step demands the exact integer', () => {
    const exact: Step = { ...step, answer: 74, tol: 0 }
    expect(isCorrect(exact, st('74'))).toBe(true)
    expect(isCorrect(exact, st('73.7'))).toBe(false)
  })
})

// The exercises are arithmetic a student will trust. These recompute every
// answer from the scenario instead of restating it, so a typo in a spec fails
// here rather than teaching the wrong number.
describe('the figures are the figures', () => {
  const { SIZING, MARGIN, CARRY, BALANCE, BOOK } = PANORAMA_EXERCISES
  const num = (spec: ExerciseSpec, id: string) => {
    const s = spec.steps.find(x => x.id === id)!
    if (s.kind !== 'number') throw new Error(`${id} is not a number step`)
    return s.answer
  }

  test('sizing: 737 t in 10 t lots', () => {
    expect(num(SIZING, 'lots')).toBe(Math.round(737 / 10))
    expect(num(SIZING, 'gap')).toBe(74 * 10 - 737)
    expect(num(SIZING, 'pnl')).toBe(3 * 120)
  })

  test('margin: each day settles against the previous settlement', () => {
    expect(num(MARGIN, 'd1')).toBe((4590 - 4500) * 100)
    expect(num(MARGIN, 'd2')).toBe((4590 - 4520) * 100)
    // and the three days must reconcile with the entry-to-last-settlement move
    expect(num(MARGIN, 'cum')).toBe((4610 - 4500) * 100)
    expect(num(MARGIN, 'cum')).toBe(9000 - 7000 + 9000)
  })

  test('carry: fair forward is spot plus carry, and the edge dies with the rate', () => {
    expect(num(CARRY, 'fair')).toBe(4400 + 6 * 22)
    expect(num(CARRY, 'edge')).toBe(4600 - (4400 + 6 * 22))
    expect(num(CARRY, 'rates')).toBe(4600 - (4400 + 6 * 33))
  })

  test('balance: the identity closes and the residual takes the shock', () => {
    const ending = 14.1 + 174.9 - 177.4
    const shocked = 14.1 + (174.9 - 8.0) - 177.4
    expect(num(BALANCE, 'ending')).toBeCloseTo(ending, 5)
    expect(num(BALANCE, 'stu')).toBeCloseTo((100 * ending) / 177.4, 1)
    expect(num(BALANCE, 'shock')).toBeCloseTo(shocked, 5)
    expect(num(BALANCE, 'stu2')).toBeCloseTo((100 * shocked) / 177.4, 1)
    // the claim made in the final step's working
    expect(Math.round((100 * (ending - shocked)) / ending)).toBe(69)
  })

  test('order book: the order walks down the levels it needs', () => {
    const avg = (8 * 4500 + 12 * 4492 + 5 * 4485) / 25
    expect(num(BOOK, 'avg')).toBeCloseTo(avg, 2)
    expect(num(BOOK, 'slip')).toBeCloseTo(4500 - avg, 2)
    expect(num(BOOK, 'cost')).toBeCloseTo((4500 - avg) * 250, 0)
  })

  test('every spec is internally well formed', () => {
    for (const spec of Object.values(PANORAMA_EXERCISES)) {
      expect(spec.steps.length).toBeGreaterThanOrEqual(3)
      expect(new Set(spec.steps.map(s => s.id)).size).toBe(spec.steps.length)
      for (const s of spec.steps) {
        expect(s.hint.length).toBeGreaterThan(10)
        expect(s.working.length).toBeGreaterThan(20)
        if (s.kind === 'choice') {
          expect(s.options.length).toBeGreaterThanOrEqual(3)
          expect(s.options[s.correctIndex]).toBeTruthy()
        }
      }
      expect(spec.takeaway.length).toBeGreaterThan(40)
      expect(spec.given.length).toBeGreaterThanOrEqual(2)
    }
  })
})

describe('the exercise runner behaves like a guided exercise', () => {
  test('only the first step is open, and solving it opens the next', () => {
    const { container } = render(<ExSizingHedge />)
    const items = container.querySelectorAll('ol > li')
    expect(items).toHaveLength(4)
    // later steps are dimmed and carry no input until their turn
    expect(container.querySelectorAll('input')).toHaveLength(1)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '74' } })
    fireEvent.click(screen.getAllByRole('button', { name: 'Check' })[0])
    expect(container.textContent).toContain('that is the number')
    expect(container.textContent).toContain('737 ÷ 10 = 73.7')
    // step 2 is now live
    expect(container.querySelectorAll('input')).toHaveLength(1)
    expect(container.textContent).toContain('more than you actually own')
  })

  test('a locked step does not print its wording, which would give the game away', () => {
    const { container } = render(<ExSizingHedge />)
    const text = container.textContent ?? ''
    // Step 2 asks about "those 74 lots" — step 1's answer. Step 3 names the
    // 3-tonne overshoot, which is step 2's answer.
    expect(text).not.toContain('Those 74 lots')
    expect(text).not.toContain('3-tonne overshoot')
    expect(text).toContain('opens once step 1 is settled')
    // once step 1 is settled, step 2 and only step 2 speaks up
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '74' } })
    fireEvent.click(screen.getAllByRole('button', { name: 'Check' })[0])
    const after = container.textContent ?? ''
    expect(after).toContain('Those 74 lots')
    expect(after).not.toContain('3-tonne overshoot cost you')
    expect(after).toContain('opens once step 2 is settled')
  })

  test('a wrong answer explains rather than advances', () => {
    const { container } = render(<ExSizingHedge />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '73' } })
    fireEvent.click(screen.getAllByRole('button', { name: 'Check' })[0])
    expect(container.textContent).toContain('Not that')
    expect(container.textContent).toContain('You cannot sell seven tenths of a lot')
    // and it has NOT revealed the answer or moved on
    expect(container.textContent).not.toContain('that is the number')
  })

  test('“show me” settles a step without claiming the student solved it', () => {
    const { container } = render(<ExSizingHedge />)
    fireEvent.click(screen.getByRole('button', { name: 'show me' }))
    expect(container.textContent).toContain('worked for you')
    expect(container.textContent).not.toContain('that is the number')
  })

  test('the takeaway appears only once every step is settled, and counts honestly', () => {
    const { container } = render(<ExSizingHedge />)
    expect(container.textContent).not.toContain('What this exercise was really about')
    for (const v of ['74', '3', '360']) {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: v } })
      fireEvent.click(screen.getAllByRole('button', { name: 'Check' })[0])
    }
    // the last step is a choice
    fireEvent.click(screen.getByRole('button', { name: /outright short position/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Check' }))
    // a choice step is confirmed as a choice, not as "the number"
    expect(container.textContent).toContain('that is the one')
    expect(container.textContent).toContain('What this exercise was really about')
    expect(container.textContent).toContain('4 of 4 worked out without help')
  })
})

test('the exercises sit in the panorama module, between the quiz and the screen', () => {
  for (const k of ['ex-sizing-hedge', 'ex-margin-walk', 'ex-carry-arb', 'ex-balance-sheet', 'ex-order-book']) {
    expect(visualRegistry[k]).toBeDefined()
  }
  // the draft module they were built in is gone, folded into module 1
  expect(modules.find(m => m.id === 10)).toBeUndefined()

  const ids = modules[0].topics.map(t => t.id)
  const ex = ids.indexOf('01c-panorama-exercises')
  expect(ex).toBe(ids.indexOf('01b-panorama-quiz') + 1)   // straight after the checkpoint
  expect(ex).toBeLessThan(ids.indexOf('06-futures-first')) // and before the live screen

  const used = modules[0].topics
    .find(t => t.id === '01c-panorama-exercises')!
    .sections!.map(s => s.visual).filter(Boolean)
  expect(used).toEqual(['ex-sizing-hedge', 'ex-margin-walk', 'ex-carry-arb', 'ex-balance-sheet', 'ex-order-book'])
})
