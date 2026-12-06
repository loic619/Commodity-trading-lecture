'use client'

import { useState } from 'react'

// A guided exercise: longer than an MCQ, shorter than a case study.
//
// The shape a desk actually trains on — a scenario, the numbers you were
// given, and three or four steps that each need a figure worked out rather
// than recognised. A step unlocks the next one, so a wrong first number does
// not silently poison the rest; and every step carries its working, revealed
// once the student has committed to an answer or asked to see it.
//
// Deliberately NOT a quiz: no score to optimise, no four options to eliminate.
// The student types a number and finds out whether the market agrees.

export type Step =
  | {
      id: string
      kind: 'number'
      prompt: string
      unit?: string
      answer: number
      /** Absolute tolerance. Default 0.005 — enough for honest rounding. */
      tol?: number
      hint: string
      working: string
    }
  | {
      id: string
      kind: 'choice'
      prompt: string
      options: string[]
      correctIndex: number
      hint: string
      working: string
    }

/** What a figure is told: which step ids are settled, and nothing else. */
export type FigureProps = { settled: Record<string, boolean> }

export type ExerciseSpec = {
  eyebrow: string
  scenario: string
  given: { k: string; v: string }[]
  steps: Step[]
  takeaway: string
  minutes: number
  /**
   * Drawn under the givens and redrawn as steps are settled. It must never
   * show a figure the student has not yet produced — see exerciseFigures.tsx.
   */
  Figure?: (p: FigureProps) => JSX.Element
}

type State = { value: string; picked: number | null; done: boolean; wrong: number; shown: boolean }
const BLANK: State = { value: '', picked: null, done: false, wrong: 0, shown: false }

/**
 * Accepts $1,710 · 1 710 · 4,493.16 · 1.234,56 · 6,84 · 2.0% — a French and an
 * English keyboard disagree about which mark is the decimal point, and a
 * student should not lose a correct answer to that.
 *
 * The rule: with both marks present, the LAST one is the decimal separator.
 * With only commas, a 1,710 / 1,234,567 grouping pattern means thousands;
 * anything else (6,84) is a decimal comma.
 */
export function parseNumber(raw: string): number | null {
  const s = raw.trim().replace(/[\s$%€]/g, '')
  if (!s) return null
  const hasDot = s.includes('.')
  const hasComma = s.includes(',')
  let cleaned = s
  if (hasDot && hasComma) {
    cleaned = s.lastIndexOf(',') > s.lastIndexOf('.')
      ? s.replace(/\./g, '').replace(',', '.')   // 1.234,56
      : s.replace(/,/g, '')                       // 1,234.56
  } else if (hasComma) {
    cleaned = /^-?\d{1,3}(,\d{3})+$/.test(s)
      ? s.replace(/,/g, '')                       // 1,710 — grouping
      : s.replace(',', '.')                       // 6,84 — decimal comma
  }
  const n = Number(cleaned)
  return Number.isFinite(n) ? n : null
}

export function isCorrect(step: Step, state: State): boolean {
  if (step.kind === 'choice') return state.picked === step.correctIndex
  const n = parseNumber(state.value)
  if (n === null) return false
  return Math.abs(n - step.answer) <= (step.tol ?? 0.005)
}

export default function Exercise({ spec }: { spec: ExerciseSpec }) {
  const [st, setSt] = useState<Record<string, State>>(
    Object.fromEntries(spec.steps.map(s => [s.id, { ...BLANK }])),
  )
  const set = (id: string, patch: Partial<State>) =>
    setSt(prev => ({ ...prev, [id]: { ...prev[id], ...patch } }))

  const check = (step: Step) => {
    const cur = st[step.id]
    if (isCorrect(step, cur)) set(step.id, { done: true })
    else set(step.id, { wrong: cur.wrong + 1 })
  }

  const solved = spec.steps.filter(s => st[s.id].done && !st[s.id].shown).length
  const finished = spec.steps.every(s => st[s.id].done || st[s.id].shown)
  // A step opens only once the one before it is settled, so a wrong figure
  // early does not quietly corrupt every number after it.
  const openUpTo = spec.steps.findIndex(s => !(st[s.id].done || st[s.id].shown))
  const settledMap = Object.fromEntries(spec.steps.map(s => [s.id, st[s.id].done || st[s.id].shown]))

  return (
    <div className="glass mt-5 p-5 text-white">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="eyebrow text-brand-cyan">{spec.eyebrow}</div>
        <div className="font-mono text-[11px] text-slate-500">
          {spec.steps.length} steps · about {spec.minutes} min
        </div>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-slate-300">{spec.scenario}</p>

      <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-3">
        <div className="mb-2 font-mono text-[11px] tracking-[0.12em] text-slate-500">WHAT YOU ARE GIVEN</div>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
          {spec.given.map(g => (
            <div key={g.k} className="flex items-baseline justify-between gap-3 border-b border-white/[0.05] pb-1">
              <dt className="text-[13px] text-slate-400">{g.k}</dt>
              <dd className="shrink-0 font-mono text-[13px] font-bold tabular-nums text-slate-100">{g.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {spec.Figure && <spec.Figure settled={settledMap} />}

      <ol className="mt-4 space-y-3">
        {spec.steps.map((step, i) => {
          const s = st[step.id]
          const open = openUpTo === -1 || i <= openUpTo
          const settled = s.done || s.shown
          return (
            <li
              key={step.id}
              className={`rounded-xl border p-3.5 transition-all ${
                s.done ? 'border-emerald-500/40 bg-emerald-500/[0.06]'
                  : s.shown ? 'border-slate-500/40 bg-white/[0.02]'
                  : open ? 'border-white/10 bg-white/[0.02]'
                  : 'border-white/[0.04] bg-white/[0.01] opacity-40'
              }`}
            >
              <div className="flex items-baseline gap-2.5">
                <span className={`shrink-0 font-mono text-xs font-bold ${s.done ? 'text-emerald-300' : 'text-slate-500'}`}>
                  {i + 1}
                </span>
                {/* A later step's wording quotes the figure the step before it
                    asks for — "those 74 lots …". Printing a locked prompt
                    hands the student every answer in advance, so a step keeps
                    its wording until its turn. */}
                {open ? (
                  <p className="text-sm leading-relaxed text-slate-200">{step.prompt}</p>
                ) : (
                  <p className="font-mono text-[12px] italic text-slate-600">
                    opens once step {i} is settled
                  </p>
                )}
              </div>

              {open && !settled && (
                <div className="mt-3 pl-7">
                  {step.kind === 'number' ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={s.value}
                        onChange={e => set(step.id, { value: e.target.value })}
                        onKeyDown={e => { if (e.key === 'Enter') check(step) }}
                        aria-label={step.prompt}
                        placeholder="your figure"
                        className="w-40 rounded-lg border border-white/15 bg-black/30 px-3 py-1.5 font-mono text-sm tabular-nums text-white outline-none focus:border-brand-cyan"
                      />
                      {step.unit && <span className="font-mono text-xs text-slate-500">{step.unit}</span>}
                      <button type="button" onClick={() => check(step)} className="btn-primary !px-4 !py-1.5 text-xs">
                        Check
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {step.options.map((o, oi) => (
                        <button
                          key={oi}
                          type="button"
                          onClick={() => { set(step.id, { picked: oi }); }}
                          aria-pressed={s.picked === oi}
                          className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-sm transition-all ${
                            s.picked === oi ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-100' : 'border-white/10 text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <span className="font-mono text-[10px] font-bold text-slate-500">{['A', 'B', 'C', 'D'][oi]}</span>
                          {o}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => check(step)}
                        disabled={s.picked === null}
                        className="btn-primary mt-1 !px-4 !py-1.5 text-xs disabled:opacity-40"
                      >
                        Check
                      </button>
                    </div>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px]">
                    {s.wrong > 0 && (
                      <span className="text-rose-300">
                        Not that — {s.wrong === 1 ? 'look at the hint and try once more.' : 'the working is one click away.'}
                      </span>
                    )}
                    <button type="button" onClick={() => set(step.id, { wrong: Math.max(s.wrong, 1) })}
                      className="text-slate-500 underline underline-offset-2 hover:text-slate-300">
                      hint
                    </button>
                    <button type="button" onClick={() => set(step.id, { shown: true })}
                      className="text-slate-500 underline underline-offset-2 hover:text-slate-300">
                      show me
                    </button>
                  </div>
                  {s.wrong > 0 && (
                    <p className="mt-2 rounded-lg border border-white/10 bg-black/20 p-2.5 text-[13px] leading-relaxed text-slate-400">
                      {step.hint}
                    </p>
                  )}
                </div>
              )}

              {settled && (
                <div className="mt-2.5 pl-7">
                  <p className={`font-mono text-[11px] ${s.done ? 'text-emerald-300' : 'text-slate-400'}`}>
                    {s.done ? (step.kind === 'choice' ? '✓ that is the one' : '✓ that is the number') : 'worked for you'}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{step.working}</p>
                </div>
              )}
            </li>
          )
        })}
      </ol>

      {finished && (
        <div className="mt-4 rounded-xl border border-cyan-400/40 bg-cyan-400/[0.08] p-3.5">
          <div className="font-mono text-xs font-bold uppercase tracking-wide text-cyan-300">
            What this exercise was really about
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{spec.takeaway}</p>
          <p className="mt-2 font-mono text-[11px] text-slate-500">
            {solved} of {spec.steps.length} worked out without help.
          </p>
        </div>
      )}
    </div>
  )
}
