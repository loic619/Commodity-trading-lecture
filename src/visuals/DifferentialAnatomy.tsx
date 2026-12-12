'use client'

import { useState } from 'react'

// The one equation the rest of the module runs on, in the order a student can
// absorb it.
//
// FIRST the picture: twelve months of the futures and the physical, and the
// gap between them. That gap IS the differential, and on Vietnamese Gd2 it
// spent the year crossing from a −$300 discount to a +$500 premium and back —
// a differential is a traded market, not a constant.
//
// THEN the quote builder. The five axes a differential is negotiated on are
// not a fixed decomposition, they are CHOICES: the market gives you a base for
// the grade, and packaging, payment terms, the Incoterm and the pricing month
// each move it by an amount the desk knows by heart. Change a dropdown and the
// number you quote changes — which is the actual skill.

const CENTS_PER_LB_TO_USD_PER_T = 2204.62 / 100 // 1 ¢/lb = $22.05/t

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Option sets, quoted in $/t and converted for the ¢/lb markets. */
type Opt = { label: string; usdPerT: number; note?: string }

const PACKAGING: Opt[] = [
  { label: 'Bulk in container liner', usdPerT: 0, note: 'the cheapest way to move coffee, and the base every quote starts from' },
  { label: 'Big bags (1 t)', usdPerT: 15, note: 'easier to handle at the warehouse, and the bag costs money' },
  { label: 'Jute bags (60 kg)', usdPerT: 25, note: 'what specialty and many roasters still demand — bags, labour, stuffing' },
]

const FINANCING: Opt[] = [
  { label: 'CAD at sight', usdPerT: 0, note: 'cash against documents: paid on presentation, no credit given' },
  { label: 'CAD 30 days', usdPerT: 30, note: 'a month of the seller’s working capital' },
  { label: 'CAD 60 days', usdPerT: 60, note: 'two months — and at 6% on $4,500/t that is about what it costs' },
]

const INCOTERM: Opt[] = [
  { label: 'FOB Ho Chi Minh', usdPerT: 0, note: 'risk and cost stop on board — the base' },
  { label: 'CIF Antwerp', usdPerT: 150, note: 'ocean freight and insurance to the North European range' },
  { label: 'CIF Mediterranean', usdPerT: 250, note: 'the longer leg, and a thinner trade lane' },
  { label: 'In-store Trieste', usdPerT: 350, note: 'landed, cleared and in the warehouse — the buyer collects' },
  { label: 'DDP Vienna', usdPerT: 600, note: 'duty paid, trucked inland: the seller does everything' },
]

/** Today's London curve, backwardated. Pricing against a cheaper, further
 *  month means the differential must rise by the spread to hold the outright. */
const CURVE: { m: string; f: number }[] = [
  { m: 'Jan', f: 4500 }, { m: 'Mar', f: 4440 }, { m: 'May', f: 4390 },
  { m: 'Jul', f: 4350 }, { m: 'Sep', f: 4320 }, { m: 'Nov', f: 4300 },
]

type Coffee = {
  key: string
  name: string
  origin: string
  contract: string
  unit: '$/t' | '¢/lb'
  futures: number
  /** Twelve monthly points, Jan to Dec, in the quoted unit. */
  futuresPath: number[]
  diffPath: number[]
  qualityNote: string
}

const COFFEES: Coffee[] = [
  {
    key: 'vn', name: 'Vietnam Robusta Gd2', origin: 'FOB Ho Chi Minh, 5% defects',
    contract: 'ICE Europe (London) Jan', unit: '$/t', futures: 4500,
    futuresPath: [3900, 4050, 4200, 4350, 4600, 4850, 5100, 5400, 5600, 5200, 4800, 4500],
    // The year Gd2 went from a deep discount to a hard premium: the old crop
    // ran out, Europe could not source, and the differential did the work the
    // futures would not. Then the new crop landed.
    diffPath: [-150, -230, -300, -210, -120, -20, 140, 320, 500, 360, 180, 30],
    qualityNote: 'Gd2, 5% defects — below the exchange’s Class 1 par, and that is what makes this the Gd2 base rather than another',
  },
  {
    key: 'co', name: 'Colombia Supremo', origin: 'FOB Buenaventura, screen 17+',
    contract: 'ICE US (New York) Mar', unit: '¢/lb', futures: 320,
    futuresPath: [268, 280, 296, 312, 330, 352, 368, 356, 340, 332, 326, 320],
    diffPath: [8, 14, 22, 30, 38, 44, 40, 34, 30, 26, 24, 27],
    qualityNote: 'washed arabica, screen 17+ — a premium growth, and the premium is the base',
  },
  {
    key: 'br', name: 'Brazil Santos 17/18', origin: 'FOB Santos, natural, strictly soft',
    contract: 'ICE US (New York) Mar', unit: '¢/lb', futures: 320,
    futuresPath: [268, 280, 296, 312, 330, 352, 368, 356, 340, 332, 326, 320],
    diffPath: [14, 10, 4, -5, -14, -21, -18, -14, -11, -9, -10, -8],
    qualityNote: 'a NATURAL — not tenderable against the C at all, which sets the base below par',
  },
  {
    key: 'hn', name: 'Honduras SHG EP', origin: 'FOB Puerto Cortés, strictly high grown',
    contract: 'ICE US (New York) Mar', unit: '¢/lb', futures: 320,
    futuresPath: [268, 280, 296, 312, 330, 352, 368, 356, 340, 332, 326, 320],
    diffPath: [-6, -2, 4, 11, 18, 24, 26, 22, 18, 15, 13, 12],
    qualityNote: 'high grown, European preparation, certified lots — the base carries all three',
  },
]

const VB_W = 720
const X0 = 54, X1 = 560, LBL = 572
const TOP_Y0 = 26, TOP_Y1 = 150
const BOT_Y0 = 190, BOT_Y1 = 246

export default function DifferentialAnatomy() {
  const [sel, setSel] = useState('vn')
  const [pack, setPack] = useState(0)
  const [fin, setFin] = useState(0)
  const [inco, setInco] = useState(0)
  const [month, setMonth] = useState(0)

  const c = COFFEES.find(x => x.key === sel)!
  const N = c.diffPath.length

  /** $/t option values, expressed in whatever unit this coffee quotes in. */
  const inUnit = (usdPerT: number) =>
    c.unit === '$/t' ? usdPerT : usdPerT / CENTS_PER_LB_TO_USD_PER_T

  const base = c.diffPath[N - 1]
  const spreadAdj = inUnit(CURVE[0].f - CURVE[month].f)
  const addOns = inUnit(PACKAGING[pack].usdPerT + FINANCING[fin].usdPerT + INCOTERM[inco].usdPerT)
  const diff = base + addOns + spreadAdj
  const physical = c.futures + diff

  const money = (n: number) =>
    c.unit === '$/t' ? '$' + Math.round(n).toLocaleString('en-US') : Math.round(n) + '¢'
  // Rounds: an unrounded computed value renders as "+$256.8483346772221".
  const signed = (n: number) => {
    const v = Math.round(n)
    return (v >= 0 ? '+' : '−') + (c.unit === '$/t' ? '$' + Math.abs(v).toLocaleString('en-US') : Math.abs(v) + '¢')
  }
  const eqDiff = diff >= 0 ? money(diff) : `(${signed(diff)})`

  const converted = c.unit === '$/t'
    ? diff / CENTS_PER_LB_TO_USD_PER_T
    : diff * CENTS_PER_LB_TO_USD_PER_T
  const other = (converted >= 0 ? '+' : '−') + (c.unit === '$/t'
    ? `${Math.abs(converted).toFixed(1)}¢/lb`
    : `$${Math.abs(Math.round(converted))}/t`)

  // ── the two lines ──
  const futures = c.futuresPath
  const diffSeries = c.diffPath
  const phys = futures.map((f, i) => f + diffSeries[i])

  const all = [...futures, ...phys]
  const pLo = Math.min(...all), pHi = Math.max(...all)
  const pad = (pHi - pLo) * 0.14 || 1
  const px = (i: number) => X0 + (i / (N - 1)) * (X1 - X0)
  const py = (v: number) => TOP_Y1 - ((v - (pLo - pad)) / ((pHi + pad) - (pLo - pad))) * (TOP_Y1 - TOP_Y0)

  const dLo = Math.min(...diffSeries, 0), dHi = Math.max(...diffSeries, 0)
  const dPad = (dHi - dLo) * 0.22 || 1
  const dy = (v: number) => BOT_Y1 - ((v - (dLo - dPad)) / ((dHi + dPad) - (dLo - dPad))) * (BOT_Y1 - BOT_Y0)

  const path = (vals: number[], f: (v: number) => number) =>
    vals.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)},${f(v).toFixed(1)}`).join(' ')
  const band = `${path(futures, py)} L${px(N - 1).toFixed(1)},${py(phys[N - 1]).toFixed(1)} ` +
    phys.slice().reverse().map((v, i) => `L${px(N - 1 - i).toFixed(1)},${py(v).toFixed(1)}`).join(' ') + ' Z'

  // Labels prised apart when the two lines end closer together than the type.
  const yF = py(futures[N - 1]), yP = py(phys[N - 1])
  const mid = (yF + yP) / 2
  const tight = Math.abs(yF - yP) < 15
  const labF = tight ? mid + (yF <= yP ? -8 : 8) : yF
  const labP = tight ? mid + (yF <= yP ? 8 : -8) : yP

  const dMax = Math.max(...diffSeries), dMin = Math.min(...diffSeries)
  const crossed = dMax > 0 && dMin < 0
  const peakMonth = MONTHS[diffSeries.indexOf(dMax)]
  const troughMonth = MONTHS[diffSeries.indexOf(dMin)]

  const Row = ({ title, opts, value, onPick, axis }: {
    title: string; opts: Opt[]; value: number; onPick: (i: number) => void; axis: string
  }) => (
    <div className="border-t border-white/[0.06] pt-2.5">
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium text-slate-200">{title}</span>
        <span className={`shrink-0 font-mono text-xs font-bold tabular-nums ${
          opts[value].usdPerT > 0 ? 'text-emerald-300' : 'text-slate-500'}`}>
          {opts[value].usdPerT === 0 ? 'base' : signed(inUnit(opts[value].usdPerT))}
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={axis}>
        {opts.map((o, i) => (
          <button
            key={o.label} type="button" role="radio" aria-checked={value === i}
            onClick={() => onPick(i)}
            className={`rounded-lg border px-2.5 py-1 text-left font-mono text-[11px] transition-all ${
              value === i ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-100' : 'border-white/10 text-slate-400 hover:text-slate-200'
            }`}
          >
            {o.label}
            <span className="ml-1.5 opacity-60">
              {o.usdPerT === 0 ? '0' : `+$${o.usdPerT}`}
            </span>
          </button>
        ))}
      </div>
      {opts[value].note && (
        <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-slate-500">{opts[value].note}</p>
      )}
    </div>
  )

  return (
    <div className="glass mt-5 p-5 text-white">
      <div className="eyebrow mb-1 text-brand-cyan">Physical price = futures ± differential</div>
      <p className="mb-3 text-sm leading-relaxed text-slate-400">
        Start with the picture. Two lines — what the exchange prints, and what this coffee actually sells for — and the gap between
        them. <strong className="text-slate-200">That gap is the differential.</strong> Watch it change sign.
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

      <div className="rounded-xl border border-white/10 bg-black/20 p-3">
        <svg viewBox={`0 0 ${VB_W} 272`} className="w-full" role="img"
          aria-label={`Twelve months of the futures and the physical price, and the differential between them, from ${signed(dMin)} to ${signed(dMax)}`}>
          <path d={band} fill="#22d3ee" fillOpacity={0.1} />
          <path d={path(futures, py)} fill="none" stroke="#94a3b8" strokeWidth={2} />
          <path d={path(phys, py)} fill="none" stroke="#22d3ee" strokeWidth={2} />
          <line x1={px(N - 1)} y1={yF} x2={LBL - 6} y2={labF} stroke="#94a3b8" strokeWidth={0.8} strokeOpacity={0.6} />
          <line x1={px(N - 1)} y1={yP} x2={LBL - 6} y2={labP} stroke="#22d3ee" strokeWidth={0.8} strokeOpacity={0.6} />
          <text x={LBL} y={labF + 4} fill="#94a3b8" fontSize={11} className="font-mono">futures</text>
          <text x={LBL} y={labP + 4} fill="#22d3ee" fontSize={11} className="font-mono">physical</text>
          <text x={X0 - 8} y={TOP_Y0 + 4} textAnchor="end" fill="#64748b" fontSize={10} className="font-mono">{money(pHi + pad)}</text>
          <text x={X0 - 8} y={TOP_Y1} textAnchor="end" fill="#64748b" fontSize={10} className="font-mono">{money(pLo - pad)}</text>

          {/* the differential alone, with the zero line it crosses */}
          <line x1={X0} y1={dy(0)} x2={X1} y2={dy(0)} stroke="rgba(255,255,255,0.25)" strokeDasharray="4 3" />
          <text x={X0 - 8} y={dy(0) + 4} textAnchor="end" fill="#64748b" fontSize={10} className="font-mono">0</text>
          <path d={path(diffSeries, dy)} fill="none" stroke="#f59e0b" strokeWidth={2} />
          {diffSeries.map((v, i) => (
            <circle key={i} cx={px(i)} cy={dy(v)} r={2} fill={v >= 0 ? '#34d399' : '#f43f5e'} />
          ))}
          <text x={LBL} y={dy(diffSeries[N - 1]) + 4} fill="#f59e0b" fontSize={11} fontWeight="bold" className="font-mono">
            {signed(base)}
          </text>
          <text x={X0} y={BOT_Y0 - 12} fill="#f59e0b" fontSize={11} className="font-mono">the differential, alone</text>

          {/* month axis */}
          {MONTHS.map((m, i) => (
            i % 2 === 0 && (
              <text key={m} x={px(i)} y={266} textAnchor="middle" fill="#64748b" fontSize={10} className="font-mono">{m}</text>
            )
          ))}
        </svg>

        <p className="mt-1 border-t border-white/[0.06] pt-2 text-xs leading-relaxed text-slate-400">
          Over the year the flat price moved <strong className="text-slate-200">{money(Math.max(...futures) - Math.min(...futures))}</strong>
          {' '}— and the differential moved <strong className="text-amber-300">{money(dMax - dMin)}</strong>, from{' '}
          {crossed ? <>a discount of <strong className="text-rose-300">{signed(dMin)}</strong> in {troughMonth} to a premium of{' '}
            <strong className="text-emerald-300">{signed(dMax)}</strong> in {peakMonth}, straight through zero. That sign flip is a{' '}
            <strong className="text-slate-200">regime change</strong>, not noise: a discount while the new crop floods out, a premium
            once the old crop is gone and Europe cannot source.</>
            : <>a high of <strong className="text-emerald-300">{signed(dMax)}</strong> in {peakMonth} to a low of{' '}
              <strong className="text-slate-200">{signed(dMin)}</strong> in {troughMonth} — a premium throughout, but never the same
              premium twice.</>}
          {' '}Hedge the futures leg and the grey line leaves your book. What stays is the amber one.
        </p>
        <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-slate-500">
          Illustrative paths, shaped on a real year — not a quote series: FOB differentials are assessed privately and no published
          tape exists.
        </p>
      </div>

      {/* the equation, now fed by the builder below */}
      <div className="mt-3 flex flex-wrap items-stretch gap-2">
        <div className="min-w-[150px] flex-1 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5">
          <div className="font-mono text-[11px] uppercase tracking-wide text-slate-400">Futures — the reference</div>
          <div className="font-mono text-xl font-bold tabular-nums text-white">{money(c.futures)}</div>
          <div className="font-mono text-[10px] text-slate-500">{c.contract} · {c.unit}</div>
        </div>
        <div className="flex items-center font-mono text-xl text-slate-500">+</div>
        <div className="min-w-[150px] flex-1 rounded-lg border border-cyan-400/40 bg-cyan-400/[0.08] px-3 py-2.5">
          <div className="font-mono text-[11px] uppercase tracking-wide text-cyan-300">Differential — as you built it</div>
          <div className="font-mono text-xl font-bold tabular-nums text-cyan-300">{eqDiff}</div>
          <div className="font-mono text-[10px] text-slate-500">{INCOTERM[inco].label} · {PACKAGING[pack].label.split(' ')[0]} · {FINANCING[fin].label}</div>
        </div>
        <div className="flex items-center font-mono text-xl text-slate-500">=</div>
        <div className="min-w-[150px] flex-1 rounded-lg border px-3 py-2.5" style={{ borderColor: 'rgba(255,255,255,0.35)', borderTopWidth: 3, borderTopStyle: 'double' }}>
          <div className="font-mono text-[11px] uppercase tracking-wide text-slate-300">Physical price</div>
          <div className="font-mono text-xl font-bold tabular-nums text-white">{money(physical)}</div>
          <div className="font-mono text-[10px] text-slate-500">{c.origin}</div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
        {/* the builder */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
          <div className="mb-1 font-mono text-xs font-bold uppercase tracking-wide text-slate-200">Build the quote</div>
          <p className="mb-2.5 text-[11px] leading-relaxed text-slate-500">
            The five axes are not a fixed decomposition — four of them are choices, and each has a price the desk knows by heart.
          </p>

          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-medium text-slate-200">Quality — the base for this grade</span>
              <span className="shrink-0 font-mono text-xs font-bold tabular-nums text-cyan-300">{signed(base)}</span>
            </div>
            <p className="mt-1 font-mono text-[10px] leading-relaxed text-slate-500">{c.qualityNote}. Today’s market, {MONTHS[N - 1]}.</p>
          </div>

          <div className="mt-2.5 space-y-2.5">
            <Row title="Packaging" opts={PACKAGING} value={pack} onPick={setPack} axis="Packaging" />
            <Row title="Financing — payment terms" opts={FINANCING} value={fin} onPick={setFin} axis="Financing" />
            <Row title="Incoterm & logistics" opts={INCOTERM} value={inco} onPick={setInco} axis="Incoterm" />

            <div className="border-t border-white/[0.06] pt-2.5">
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-slate-200">Shipment date — which month you price against</span>
                <span className={`shrink-0 font-mono text-xs font-bold tabular-nums ${spreadAdj > 0 ? 'text-emerald-300' : 'text-slate-500'}`}>
                  {spreadAdj === 0 ? 'base' : signed(spreadAdj)}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Pricing month">
                {CURVE.map((x, i) => (
                  <button
                    key={x.m} type="button" role="radio" aria-checked={month === i}
                    onClick={() => setMonth(i)}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-all ${
                      month === i ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-100' : 'border-white/10 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {x.m}<span className="ml-1.5 opacity-60">{x.f}</span>
                  </button>
                ))}
              </div>
              <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-slate-500">
                The curve is backwardated, so a later month is a CHEAPER future. Pricing against {CURVE[month].m} instead of{' '}
                {CURVE[0].m} loses ${CURVE[0].f - CURVE[month].f}/t of futures value, and the differential has to find it back.
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-baseline justify-between border-t border-white/15 pt-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wide text-slate-300">Differential quoted</span>
            <span className="font-mono text-base font-bold tabular-nums text-cyan-300">{signed(diff)}</span>
          </div>
          <p className="mt-1 text-right font-mono text-[10px] text-slate-500">
            {signed(base)} base {addOns > 0 ? `+ ${money(addOns)} services ` : ''}{spreadAdj > 0 ? `+ ${money(spreadAdj)} spread` : ''}
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="rounded-xl border border-violet-500/40 bg-violet-500/[0.08] p-3.5">
            <div className="font-mono text-xs font-bold uppercase tracking-wide text-violet-300">Why the buttons are the lesson</div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Two quotes on the same coffee, the same day, can differ by{' '}
              <strong className="text-white">{money(inUnit(600 + 25 + 60 + 200))}</strong> without either being wrong — DDP Vienna in
              jute at 60 days against Nov, versus FOB bulk at sight against Jan. A differential is only comparable against the
              <strong className="text-white"> full spec</strong>, and “the market is +30” is a sentence with four missing words.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              This is also where margin hides. Each line is a service the seller performs and prices: if you quote CIF Antwerp at
              +$120 when the freight is $150, you have just sold freight at a loss and called it a differential.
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
