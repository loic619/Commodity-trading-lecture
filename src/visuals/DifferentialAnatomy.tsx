'use client'

import { useState } from 'react'

// The one equation the rest of the module runs on, taken apart — in the order
// a student can actually absorb it.
//
// FIRST the picture: two lines, the futures and the physical, and the gap
// between them. That gap IS the differential, and the chart makes the point
// no sentence manages — the flat price swings hundreds of dollars while the
// gap barely moves. The physical trader's P&L lives in the thin strip, not in
// the big line.
//
// THEN the decomposition, along the five axes a differential is actually
// negotiated on: quality, packaging, shipment date against the calendar
// spread, financing, and the Incoterm with the logistics it drags behind it.
//
// And throughout, the unit trap: London quotes $/t, New York quotes ¢/lb, and
// a differential is meaningless until you know which.

const CENTS_PER_LB_TO_USD_PER_T = 2204.62 / 100 // 1 ¢/lb = $22.05/t

type Component = { label: string; note: string; v: number }
type Coffee = {
  key: string
  name: string
  origin: string
  contract: string
  unit: '$/t' | '¢/lb'
  futures: number
  /** How far the flat price wanders over the window, in the quoted unit. */
  swing: number
  seed: number
  /**
   * Anchor points for the differential across the window, in the quoted unit,
   * interpolated to the full series. Hand-drawn rather than generated: a
   * differential does not wander, it moves in regimes — premium while the
   * physical is scarce, discount once the crop lands — and the sign flip is
   * the thing worth seeing. The last anchor is the differential the rest of
   * the slide decomposes.
   */
  diffPath: number[]
  components: Component[]
}

// Figures are teaching figures: plausible, internally consistent, and each
// set sums exactly to the differential shown.
const COFFEES: Coffee[] = [
  {
    key: 'vn', name: 'Vietnam Robusta Gd2', origin: 'FOB Ho Chi Minh, 5% defects',
    contract: 'ICE Europe (London) Jan', unit: '$/t', futures: 4500, swing: 520, seed: 7,
    // The shape of the 2024–25 Vietnamese episode: a hard premium while the
    // old crop ran out and London was backwardated, then through zero as the
    // new crop landed, down to the level where delivering to the exchange
    // paid better than selling to a roaster, then a partial recovery.
    diffPath: [260, 215, 120, 20, -60, -95, -30],
    components: [
      { label: 'Quality vs contract grade', note: 'Gd2 sits below the exchange’s Class 1 par', v: -10 },
      { label: 'Packaging', note: 'bulk in liner, not 60 kg bags — the buyer handles it', v: -3 },
      { label: 'Shipment date vs the calendar spread', note: 'Nov–Feb shipment, and the market is backwardated', v: -7 },
      { label: 'Financing', note: '60-day terms the seller funds until payment', v: -4 },
      { label: 'Incoterm & logistics', note: 'FOB: Dak Lak to the port, handling, local trucking', v: -6 },
    ],
  },
  {
    key: 'co', name: 'Colombia Supremo', origin: 'FOB Buenaventura, screen 17+',
    contract: 'ICE US (New York) Mar', unit: '¢/lb', futures: 320, swing: 46, seed: 19,
    diffPath: [8, 20, 36, 44, 33, 24, 27],
    components: [
      { label: 'Quality vs contract grade', note: 'washed arabica, large screen — a premium growth roasters bid for', v: 28 },
      { label: 'Packaging', note: 'GrainPro liners: the cup survives the voyage', v: 3 },
      { label: 'Shipment date vs the calendar spread', note: 'prompt shipment, and prompt is dear in a backwardation', v: 4 },
      { label: 'Financing', note: 'cash against documents — short, but not free', v: -2 },
      { label: 'Incoterm & logistics', note: 'FOB: mountain farms down to the Pacific coast', v: -6 },
    ],
  },
  {
    key: 'br', name: 'Brazil Santos 17/18', origin: 'FOB Santos, natural, strictly soft',
    contract: 'ICE US (New York) Mar', unit: '¢/lb', futures: 320, swing: 46, seed: 31,
    diffPath: [14, 6, -5, -16, -21, -14, -8],
    components: [
      { label: 'Quality vs contract grade', note: 'a NATURAL — not tenderable against the C at all', v: -12 },
      { label: 'Packaging', note: 'bulk at scale, the cheapest handling in the trade', v: 2 },
      { label: 'Shipment date vs the calendar spread', note: 'May–Sep: shipping into the harvest wave', v: -6 },
      { label: 'Financing', note: 'large exporters, cheap money, short terms', v: -1 },
      { label: 'Incoterm & logistics', note: 'FOB Santos: scale and an efficient port, a genuine advantage', v: 9 },
    ],
  },
  {
    key: 'hn', name: 'Honduras SHG EP', origin: 'FOB Puerto Cortés, strictly high grown',
    contract: 'ICE US (New York) Mar', unit: '¢/lb', futures: 320, swing: 46, seed: 43,
    diffPath: [-6, 1, 11, 21, 26, 17, 12],
    components: [
      { label: 'Quality vs contract grade', note: 'high grown, European preparation, certified lots', v: 21 },
      { label: 'Packaging', note: 'vacuum packs for the specialty share of the lot', v: 3 },
      { label: 'Shipment date vs the calendar spread', note: 'Nov–Mar, into the northern winter', v: -2 },
      { label: 'Financing', note: 'smaller exporters borrow dearer, and it shows here', v: -3 },
      { label: 'Incoterm & logistics', note: 'FOB: inland haul to the Caribbean coast', v: -7 },
    ],
  },
]

/** A stable pseudo-random walk, so the chart never moves between renders. */
function walk(seed: number, n: number): number[] {
  let s = seed * 7919 + 13
  const rand = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff - 0.5 }
  const out: number[] = []
  let v = 0
  for (let i = 0; i < n; i++) { v = v * 0.78 + rand(); out.push(v) }
  const max = Math.max(...out.map(Math.abs)) || 1
  return out.map(x => x / max)
}

const N = 26
const VB_W = 720
const X0 = 54, X1 = 560, LBL = 572
const TOP_Y0 = 26, TOP_Y1 = 150
const BOT_Y0 = 190, BOT_Y1 = 246

export default function DifferentialAnatomy() {
  const [sel, setSel] = useState('vn')
  const c = COFFEES.find(x => x.key === sel)!

  const diff = c.components.reduce((s, x) => s + x.v, 0)
  const physical = c.futures + diff
  const maxAbs = Math.max(...c.components.map(x => Math.abs(x.v)))

  const money = (n: number) =>
    c.unit === '$/t' ? '$' + Math.round(n).toLocaleString('en-US') : n.toFixed(0) + '¢'
  // Rounds: the series carries fractions, and an unrounded one renders as
  // "+$256.8483346772221" the moment it is handed a computed value.
  const signed = (n: number) => {
    const v = Math.round(n)
    return (v >= 0 ? '+' : '−') + (c.unit === '$/t'
      ? '$' + Math.abs(v).toLocaleString('en-US')
      : Math.abs(v) + '¢')
  }

  // In the equation row the operator is always "+", so a discount is shown
  // parenthesised rather than turning the row into a double negative.
  const eqDiff = diff >= 0 ? money(diff) : `(${signed(diff)})`

  // The same differential expressed in the other market's unit. Sign handled
  // explicitly: a negative converted value must not render as "$-176/t".
  const converted = c.unit === '$/t'
    ? diff / CENTS_PER_LB_TO_USD_PER_T
    : diff * CENTS_PER_LB_TO_USD_PER_T
  const other = (converted >= 0 ? '+' : '−') + (c.unit === '$/t'
    ? `${Math.abs(converted).toFixed(1)}¢/lb`
    : `$${Math.abs(Math.round(converted))}/t`)

  // ── the two lines ──
  const fWalk = walk(c.seed, N)
  const dWalk = walk(c.seed + 101, N)
  const futures = fWalk.map(v => c.futures + v * c.swing)
  // The differential follows its anchored regime path, with a little weekly
  // noise on top so it reads as quotes rather than as a drawn curve.
  const jitter = c.unit === '$/t' ? 17 : 1.9
  const diffSeries = Array.from({ length: N }, (_, i) => {
    const t = (i / (N - 1)) * (c.diffPath.length - 1)
    const a = Math.floor(t), b = Math.min(a + 1, c.diffPath.length - 1)
    const base = c.diffPath[a] + (c.diffPath[b] - c.diffPath[a]) * (t - a)
    return i === N - 1 ? diff : base + dWalk[i] * jitter
  })
  const phys = futures.map((f, i) => f + diffSeries[i])

  const all = [...futures, ...phys]
  const pLo = Math.min(...all), pHi = Math.max(...all)
  const pad = (pHi - pLo) * 0.18 || 1
  const px = (i: number) => X0 + (i / (N - 1)) * (X1 - X0)
  const py = (v: number) => TOP_Y1 - ((v - (pLo - pad)) / ((pHi + pad) - (pLo - pad))) * (TOP_Y1 - TOP_Y0)

  const dLo = Math.min(...diffSeries, 0), dHi = Math.max(...diffSeries, 0)
  const dPad = (dHi - dLo) * 0.3 || 1
  const dy = (v: number) => BOT_Y1 - ((v - (dLo - dPad)) / ((dHi + dPad) - (dLo - dPad))) * (BOT_Y1 - BOT_Y0)

  const path = (vals: number[], f: (v: number) => number) =>
    vals.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)},${f(v).toFixed(1)}`).join(' ')
  const band = `${path(futures, py)} L${px(N - 1).toFixed(1)},${py(phys[N - 1]).toFixed(1)} ` +
    phys.slice().reverse().map((v, i) => `L${px(N - 1 - i).toFixed(1)},${py(v).toFixed(1)}`).join(' ') + ' Z'

  // Label positions for the two line ends, prised apart when the gap between
  // them is thinner than the type.
  const yF = py(futures[N - 1]), yP = py(phys[N - 1])
  const mid = (yF + yP) / 2
  const tight = Math.abs(yF - yP) < 15
  const labF = tight ? mid + (yF <= yP ? -8 : 8) : yF
  const labP = tight ? mid + (yF <= yP ? 8 : -8) : yP

  const swingPct = ((Math.max(...futures) - Math.min(...futures)) / c.futures) * 100
  const dMax = Math.max(...diffSeries), dMin = Math.min(...diffSeries)
  const crossed = dMax > 0 && dMin < 0
  const diffRange = Math.max(...diffSeries) - Math.min(...diffSeries)

  return (
    <div className="glass mt-5 p-5 text-white">
      <div className="eyebrow mb-1 text-brand-cyan">Physical price = futures ± differential</div>
      <p className="mb-3 text-sm leading-relaxed text-slate-400">
        Start with the picture. Two lines — what the exchange prints, and what this coffee actually sells for — and the gap between
        them. <strong className="text-slate-200">That gap is the differential.</strong> Watch which of the two moves.
      </p>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {COFFEES.map(x => (
          <button
            key={x.key} type="button" onClick={() => setSel(x.key)}
            aria-pressed={sel === x.key}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
              sel === x.key ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-100' : 'border-white/10 text-slate-400 hover:text-slate-200'
            }`}
          >
            {x.name}
          </button>
        ))}
      </div>

      {/* ── the two lines, and the differential alone underneath ── */}
      <div className="rounded-xl border border-white/10 bg-black/20 p-3">
        <svg viewBox={`0 0 ${VB_W} 272`} className="w-full" role="img"
          aria-label={`The futures price and the physical price over six months, and the differential between them, currently ${signed(diff)}`}>
          {/* top panel */}
          <path d={band} fill="#22d3ee" fillOpacity={0.1} />
          <path d={path(futures, py)} fill="none" stroke="#94a3b8" strokeWidth={2} />
          <path d={path(phys, py)} fill="none" stroke="#22d3ee" strokeWidth={2} />
          {/* A $30 differential on $4,500 is two pixels of gap, so the two
              labels land on top of each other unless they are pushed apart.
              The leader lines keep each one attached to its own line. */}
          <line x1={px(N - 1)} y1={py(futures[N - 1])} x2={LBL - 6} y2={labF} stroke="#94a3b8" strokeWidth={0.8} strokeOpacity={0.6} />
          <line x1={px(N - 1)} y1={py(phys[N - 1])} x2={LBL - 6} y2={labP} stroke="#22d3ee" strokeWidth={0.8} strokeOpacity={0.6} />
          <text x={LBL} y={labF + 4} fill="#94a3b8" fontSize={11} className="font-mono">futures</text>
          <text x={LBL} y={labP + 4} fill="#22d3ee" fontSize={11} className="font-mono">physical</text>
          <text x={X0 - 8} y={TOP_Y0 + 4} textAnchor="end" fill="#64748b" fontSize={10} className="font-mono">
            {money(pHi + pad)}
          </text>
          <text x={X0 - 8} y={TOP_Y1} textAnchor="end" fill="#64748b" fontSize={10} className="font-mono">
            {money(pLo - pad)}
          </text>

          {/* the gap, called out at the last point */}
          <line x1={px(N - 1)} y1={py(futures[N - 1])} x2={px(N - 1)} y2={py(phys[N - 1])} stroke="#22d3ee" strokeWidth={1.5} />

          {/* bottom panel: the differential on its own */}
          <line x1={X0} y1={dy(0)} x2={X1} y2={dy(0)} stroke="rgba(255,255,255,0.2)" strokeDasharray="4 3" />
          <text x={X0 - 8} y={dy(0) + 4} textAnchor="end" fill="#64748b" fontSize={10} className="font-mono">0</text>
          <path d={path(diffSeries, dy)} fill="none" stroke="#f59e0b" strokeWidth={2} />
          <text x={LBL} y={dy(diffSeries[N - 1]) + 4} fill="#f59e0b" fontSize={11} fontWeight="bold" className="font-mono">
            {signed(diff)}
          </text>
          <text x={X0} y={BOT_Y0 - 12} fill="#f59e0b" fontSize={11} className="font-mono">the differential, alone</text>
          <text x={X0} y={266} fill="#64748b" fontSize={10} className="font-mono">six months of weekly quotes</text>

        </svg>

        <p className="mt-1 border-t border-white/[0.06] pt-2 text-xs leading-relaxed text-slate-400">
          Over the window the flat price moved <strong className="text-slate-200">{money(Math.max(...futures) - Math.min(...futures))}</strong>{' '}
          ({swingPct.toFixed(0)}%) — and the differential moved <strong className="text-amber-300">{money(diffRange)}</strong>, from a{' '}
          {crossed ? <>premium of <strong className="text-emerald-300">{signed(dMax)}</strong> to a discount of{' '}
            <strong className="text-rose-300">{signed(dMin)}</strong>, straight through zero</>
            : <>high of {signed(dMax)} to a low of {signed(dMin)} — a premium throughout, but never the same premium twice</>}.
          {crossed && <> That sign flip is a <strong className="text-slate-200">regime change</strong>, not noise: a premium while the
            physical is scarce and the market backwardated, a discount once the new crop lands and everyone ships at once.</>}
          {' '}Hedge the futures leg and the grey line leaves your book entirely. What stays is the amber one — and getting
          <strong className="text-slate-200"> that</strong> right is the job.
        </p>
        <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-slate-500">
          Illustrative paths, shaped on the 2024–25 Vietnamese episode — a premium while the old crop ran out, a discount once the
          new one landed. Not a quote series: FOB differentials are assessed privately and no published tape exists.
        </p>
      </div>

      {/* the equation */}
      <div className="mt-3 flex flex-wrap items-stretch gap-2">
        <div className="min-w-[150px] flex-1 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5">
          <div className="font-mono text-[11px] uppercase tracking-wide text-slate-400">Futures — the reference</div>
          <div className="font-mono text-xl font-bold tabular-nums text-white">{money(c.futures)}</div>
          <div className="font-mono text-[10px] text-slate-500">{c.contract} · {c.unit}</div>
        </div>
        <div className="flex items-center font-mono text-xl text-slate-500">+</div>
        <div className="min-w-[150px] flex-1 rounded-lg border border-cyan-400/40 bg-cyan-400/[0.08] px-3 py-2.5">
          <div className="font-mono text-[11px] uppercase tracking-wide text-cyan-300">Differential — this coffee</div>
          <div className="font-mono text-xl font-bold tabular-nums text-cyan-300">{eqDiff}</div>
          <div className="font-mono text-[10px] text-slate-500">agreed today, fixed for the contract</div>
        </div>
        <div className="flex items-center font-mono text-xl text-slate-500">=</div>
        <div className="min-w-[150px] flex-1 rounded-lg border px-3 py-2.5" style={{ borderColor: 'rgba(255,255,255,0.35)', borderTopWidth: 3, borderTopStyle: 'double' }}>
          <div className="font-mono text-[11px] uppercase tracking-wide text-slate-300">Physical price</div>
          <div className="font-mono text-xl font-bold tabular-nums text-white">{money(physical)}</div>
          <div className="font-mono text-[10px] text-slate-500">{c.origin}</div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
        {/* what is inside the differential */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
          <div className="mb-1 font-mono text-xs font-bold uppercase tracking-wide text-slate-200">
            The five axes it is negotiated on
          </div>
          <p className="mb-3 text-[11px] leading-relaxed text-slate-500">
            Every differential in every commodity is argued along these, whatever the crop.
          </p>
          <div className="space-y-3">
            {c.components.map(x => {
              const pct = (Math.abs(x.v) / maxAbs) * 48
              return (
                <div key={x.label}>
                  <div className="mb-1 flex items-baseline justify-between gap-2">
                    <span className="text-xs text-slate-300">
                      {x.label}
                      <span className="block font-mono text-[10px] text-slate-500">{x.note}</span>
                    </span>
                    <span className={`shrink-0 font-mono text-xs font-bold tabular-nums ${x.v >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
                      {signed(x.v)}
                    </span>
                  </div>
                  {/* zero-centred: discounts left, premiums right */}
                  <div className="relative h-2.5 rounded bg-white/[0.04]">
                    <div className="absolute inset-y-0 left-1/2 w-px bg-white/20" />
                    <div
                      className={`absolute inset-y-0 rounded ${x.v >= 0 ? 'bg-emerald-400/70' : 'bg-rose-400/70'}`}
                      style={x.v >= 0 ? { left: '50%', width: `${pct}%` } : { right: '50%', width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-3 flex items-baseline justify-between border-t border-white/15 pt-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wide text-slate-300">Differential</span>
            <span className="font-mono text-sm font-bold tabular-nums text-cyan-300">{signed(diff)}</span>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="rounded-xl border border-violet-500/40 bg-violet-500/[0.08] p-3.5">
            <div className="font-mono text-xs font-bold uppercase tracking-wide text-violet-300">Two axes people forget</div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              <strong className="text-white">The shipment date is priced against the calendar spread.</strong> Agreeing “+30 against
              March” and “+30 against May” are different trades: in a <strong className="text-white">backwardation</strong> the
              nearby is dearer, so pushing shipment out and rolling the pricing month to a cheaper future hands the buyer a windfall
              unless the differential moves to compensate.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              <strong className="text-white">And money has a price.</strong> A distant shipment, or 60-day terms, is weeks of working
              capital someone funds. At 6% a year, 60 days on $4,500/t is about $45/t — larger than the quality discount in this
              example, and routinely left out of the first quote.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/40 bg-amber-500/[0.08] p-3.5">
            <div className="font-mono text-xs font-bold uppercase tracking-wide text-amber-300">The unit trap</div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              London quotes <strong className="text-white">$/tonne</strong>, New York quotes <strong className="text-white">US cents/pound</strong>.
              A differential is meaningless until you know which. This one is{' '}
              <strong className="text-amber-200">{signed(diff)}{c.unit === '$/t' ? '/t' : '/lb'}</strong>, which is{' '}
              <strong className="text-amber-200">{other}</strong>.
            </p>
            <p className="mt-2 rounded-lg border border-white/10 bg-black/20 p-2 font-mono text-[11px] text-slate-400">
              1 ¢/lb = $22.05/t · 1 t = 2,204.62 lb
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
            <div className="mb-1.5 font-mono text-xs font-bold uppercase tracking-wide text-slate-200">Why this is the whole job</div>
            <p className="text-xs leading-relaxed text-slate-300">
              Hedge the futures leg and the first box cancels out of your book. What is left — what you bought, sold and
              actually trade for a living — is the <strong className="text-cyan-300">second box</strong>. Every line inside it is a
              commercial judgement someone at the desk made, and none of them appear on the screen.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              You will still hear old-timers say <em>“LIFFE”</em> for the London contract — it has been ICE Futures Europe since 2013.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
