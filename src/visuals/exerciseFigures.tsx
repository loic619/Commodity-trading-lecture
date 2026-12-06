'use client'

import type { FigureProps } from './exerciseEngine'

// One figure per exercise, drawn in step with the student.
//
// The rule every figure here obeys: it shows what has ALREADY been worked
// out and nothing beyond it. A picture that displays the answer turns the
// exercise back into a reading comprehension test, so each element waits for
// the step that produces it and appears the moment that step is settled.
// Getting it right is what makes the drawing a reward rather than a spoiler.

const CYAN = '#22d3ee'
const AMBER = '#f59e0b'
const VIOLET = '#a78bfa'
const EMERALD = '#34d399'
const ROSE = '#f43f5e'
const GRID = 'rgba(255,255,255,0.12)'
const MUTED = '#64748b'

const Pending = ({ x, y, label }: { x: number; y: number; label: string }) => (
  <text x={x} y={y} fill="#475569" fontSize={11} className="font-mono">{label}</text>
)

function Frame({ h, children, caption }: { h: number; children: React.ReactNode; caption: string }) {
  return (
    <div className="mt-3 rounded-xl border border-white/10 bg-black/20 p-3">
      <svg viewBox={`0 0 720 ${h}`} className="w-full" role="img" aria-label={caption}>
        {children}
      </svg>
    </div>
  )
}

// ── 1. The cargo, and the lots that do not divide it ─────────────────────
export function FigSizing({ settled }: FigureProps) {
  // The chart stops at 560 so the labels have a gutter: hung off the end of a
  // 660-wide axis they ran past the viewBox and were clipped mid-word.
  const X0 = 40, X1 = 560, T_MAX = 760, LBL = 570
  const x = (t: number) => X0 + (t / T_MAX) * (X1 - X0)
  const lots = settled.lots, gap = settled.gap, pnl = settled.pnl

  return (
    <Frame h={150} caption="The physical cargo against the whole lots sold, with the overshoot">
      <text x={X0} y={22} fill={MUTED} fontSize={11} className="font-mono">tonnes</text>
      {[0, 200, 400, 600, 737].map(t => (
        <g key={t}>
          <line x1={x(t)} y1={30} x2={x(t)} y2={118} stroke={GRID} strokeDasharray={t === 737 ? '3 3' : undefined} />
          <text x={x(t)} y={136} textAnchor="middle" fill={MUTED} fontSize={10} className="font-mono">{t}</text>
        </g>
      ))}

      {/* the physical: one continuous cargo */}
      <text x={X0 - 6} y={50} textAnchor="end" fill={CYAN} fontSize={10} className="font-mono">OWN</text>
      <rect x={x(0)} y={40} width={x(737) - x(0)} height={20} rx={3} fill={CYAN} fillOpacity={0.5} />
      <text x={LBL} y={54} fill={CYAN} fontSize={11} className="font-mono">737 t owned</text>

      {/* the hedge: 74 discrete blocks */}
      <text x={X0 - 6} y={90} textAnchor="end" fill={VIOLET} fontSize={10} className="font-mono">SELL</text>
      {lots ? (
        <>
          {Array.from({ length: 74 }, (_, i) => (
            <rect key={i} x={x(i * 10) + 0.6} y={80} width={(x(10) - x(0)) - 1.2} height={20} rx={1}
              fill={i === 73 ? AMBER : VIOLET} fillOpacity={i === 73 ? 0.75 : 0.45} />
          ))}
          <text x={LBL} y={94} fill={VIOLET} fontSize={11} className="font-mono">74 lots = 740 t</text>
        </>
      ) : (
        <Pending x={x(0)} y={94} label="how many whole lots?" />
      )}

      {/* the 3 t nobody decided to own */}
      {gap && (
        <>
          <rect x={x(737)} y={34} width={Math.max(x(740) - x(737), 2)} height={72} fill={AMBER} fillOpacity={0.3} />
          <line x1={x(737)} y1={34} x2={x(737)} y2={106} stroke={AMBER} strokeWidth={1.5} />
          <line x1={x(740)} y1={34} x2={x(740)} y2={106} stroke={AMBER} strokeWidth={1.5} />
          <text x={LBL} fill={AMBER} fontSize={11} fontWeight="bold" className="font-mono">
            <tspan x={LBL} y={112}>3 t over</tspan>
            {pnl && <tspan x={LBL} y={126}>$360 in the rally</tspan>}
          </text>
        </>
      )}
    </Frame>
  )
}

// ── 2. Three days of cash ────────────────────────────────────────────────
export function FigMargin({ settled }: FigureProps) {
  const X0 = 90, W = 110, GAPX = 40, Y0 = 70, SCALE = 0.0042 // px per $
  const days = [
    { k: 'd1', v: -9000, label: 'day 1' },
    { k: 'd2', v: +7000, label: 'day 2' },
    { k: 'cum', v: -9000, label: 'day 3' },
  ]
  const cum = settled.cum
  const CUM_Y = Y0 + 11000 * SCALE + 12

  return (
    <Frame h={200} caption="Variation margin paid and received over three days, and the cumulative cash">
      <line x1={40} y1={Y0} x2={680} y2={Y0} stroke={GRID} />
      <text x={40} y={Y0 - 6} fill={MUTED} fontSize={10} className="font-mono">cash in ↑</text>
      <text x={40} y={Y0 + 16} fill={MUTED} fontSize={10} className="font-mono">cash out ↓</text>

      {days.map((d, i) => {
        const open = settled[d.k] || (d.k === 'cum' && cum)
        const bx = X0 + i * (W + GAPX)
        const h = Math.abs(d.v) * SCALE
        return (
          <g key={d.k}>
            <text x={bx + W / 2} y={192} textAnchor="middle" fill={MUTED} fontSize={11} className="font-mono">{d.label}</text>
            {open ? (
              <>
                <rect x={bx} y={d.v < 0 ? Y0 : Y0 - h} width={W} height={h} rx={3}
                  fill={d.v < 0 ? ROSE : EMERALD} fillOpacity={0.5} />
                {/* inside the bar: just below it would sit on the cumulative rule */}
                <text x={bx + W / 2} y={d.v < 0 ? Y0 + h / 2 + 5 : Y0 - h / 2 + 5} textAnchor="middle"
                  fill="#f1f5f9" fontSize={12} fontWeight="bold" className="font-mono">
                  {d.v < 0 ? '−' : '+'}${Math.abs(d.v).toLocaleString('en-US')}
                </text>
              </>
            ) : (
              <rect x={bx} y={Y0 - 2} width={W} height={4} rx={2} fill="#334155" />
            )}
          </g>
        )
      })}

      {cum && (
        <>
          {/* the rule sits clear of the deepest bar, and its label stays inside
              the viewBox — hung outside it, "cumulative" was clipped away */}
          <line x1={X0} y1={CUM_Y} x2={660} y2={CUM_Y}
            stroke={AMBER} strokeWidth={2} strokeDasharray="6 4" />
          <text x={660} y={CUM_Y + 18} textAnchor="end" fill={AMBER} fontSize={12} fontWeight="bold" className="font-mono">
            cumulative −$11,000
          </text>
        </>
      )}
    </Frame>
  )
}

// ── 3. Spot, carry, and what the screen is paying ────────────────────────
export function FigCarry({ settled }: FigureProps) {
  const X0 = 60, X1 = 640, LO = 4350, HI = 4650
  const x = (p: number) => X0 + ((p - LO) / (HI - LO)) * (X1 - X0)
  const Y = 72

  return (
    <Frame h={200} caption="Spot plus the cost of carry against the quoted forward">
      <line x1={X0} y1={Y} x2={X1} y2={Y} stroke={GRID} strokeWidth={1.5} />
      {[4400, 4500, 4600].map(p => (
        <g key={p}>
          <line x1={x(p)} y1={Y - 5} x2={x(p)} y2={Y + 5} stroke={GRID} />
          <text x={x(p)} y={Y + 22} textAnchor="middle" fill={MUTED} fontSize={10} className="font-mono">{p}</text>
        </g>
      ))}

      {/* spot and the screen — both given */}
      <circle cx={x(4400)} cy={Y} r={5} fill={CYAN} />
      <text x={x(4400)} y={Y - 14} textAnchor="middle" fill={CYAN} fontSize={11} className="font-mono">spot 4,400</text>
      <circle cx={x(4600)} cy={Y} r={5} fill={VIOLET} />
      <text x={x(4600)} y={Y - 14} textAnchor="middle" fill={VIOLET} fontSize={11} className="font-mono">screen 4,600</text>

      {/* the carry the student computes */}
      {settled.fair ? (
        <>
          <rect x={x(4400)} y={Y + 32} width={x(4532) - x(4400)} height={14} rx={3} fill={CYAN} fillOpacity={0.3} />
          <text x={(x(4400) + x(4532)) / 2} y={Y + 60} textAnchor="middle" fill={CYAN} fontSize={10} className="font-mono">
            6 × $22 carry
          </text>
          <line x1={x(4532)} y1={Y - 26} x2={x(4532)} y2={Y + 50} stroke={CYAN} strokeDasharray="4 3" />
          <text x={x(4532)} y={Y - 32} textAnchor="middle" fill={CYAN} fontSize={11} fontWeight="bold" className="font-mono">
            fair 4,532
          </text>
        </>
      ) : (
        <Pending x={x(4400)} y={Y + 48} label="what should the forward be worth?" />
      )}

      {settled.edge && (
        <>
          <rect x={x(4532)} y={Y + 32} width={x(4600) - x(4532)} height={14} rx={3} fill={EMERALD} fillOpacity={0.55} />
          <text x={(x(4532) + x(4600)) / 2} y={Y + 60} textAnchor="middle" fill={EMERALD} fontSize={11} fontWeight="bold" className="font-mono">
            $68 edge
          </text>
        </>
      )}

      {settled.rates && (
        <>
          <rect x={x(4400)} y={Y + 86} width={x(4598) - x(4400)} height={14} rx={3} fill={ROSE} fillOpacity={0.25} />
          <text x={(x(4400) + x(4598)) / 2} y={Y + 114} textAnchor="middle" fill={ROSE} fontSize={10} className="font-mono">
            6 × $33 carry — fair 4,598
          </text>
          <rect x={x(4598)} y={Y + 86} width={Math.max(x(4600) - x(4598), 2)} height={14} fill={AMBER} />
          <text x={x(4600) + 10} y={Y + 97} fill={AMBER} fontSize={11} fontWeight="bold" className="font-mono">$2 left</text>
        </>
      )}
    </Frame>
  )
}

// ── 4. Sources and uses, before and after the drought ────────────────────
export function FigBalance({ settled }: FigureProps) {
  const BASE = 150, SCALE = 0.62 // px per m bag
  const bar = (x: number, parts: { v: number; c: string; label: string }[]) => {
    let y = BASE
    return parts.map((p, i) => {
      const h = p.v * SCALE
      y -= h
      return (
        <g key={i}>
          <rect x={x} y={y} width={78} height={h} fill={p.c} fillOpacity={0.5} />
          <rect x={x} y={y} width={78} height={h} fill="none" stroke={p.c} strokeOpacity={0.6} />
          {h > 13 ? (
            <text x={x + 39} y={y + h / 2 + 4} textAnchor="middle" fill="#e2e8f0" fontSize={10} className="font-mono">
              {p.v.toFixed(1)}
            </text>
          ) : (
            // too thin to hold its own figure — say it to the left instead
            <text x={x - 6} y={y + h / 2 + 4} textAnchor="end" fill={p.c} fontSize={9} className="font-mono">
              {p.v.toFixed(1)}
            </text>
          )}
        </g>
      )
    })
  }
  const col = (x: number, label: string) => (
    <text x={x + 39} y={BASE + 15} textAnchor="middle" fill={MUTED} fontSize={10} className="font-mono">{label}</text>
  )

  return (
    <Frame h={200} caption="Sources and uses of coffee in million bags, before and after the drought">
      <line x1={40} y1={BASE} x2={680} y2={BASE} stroke={GRID} />
      <text x={149} y={14} textAnchor="middle" fill={MUTED} fontSize={11} className="font-mono">as estimated</text>

      {bar(60, [{ v: 14.1, c: VIOLET, label: 'carry-in' }, { v: 174.9, c: CYAN, label: 'production' }])}
      {col(60, 'sources')}
      {settled.ending ? (
        <>
          {bar(160, [{ v: 177.4, c: EMERALD, label: 'consumption' }, { v: 11.6, c: AMBER, label: 'carry-out' }])}
          {col(160, 'uses')}
          {/* beside the band, not above the column: above it the label
              collided with the header sitting on the same line */}
          {/* two short lines: one long one ran into the second pair of bars */}
          <line x1={238} y1={BASE - 183.2 * SCALE} x2={250} y2={BASE - 183.2 * SCALE} stroke={AMBER} />
          <text x={254} fill={AMBER} fontSize={11} fontWeight="bold" className="font-mono">
            <tspan x={254} y={BASE - 183.2 * SCALE}>carry-out</tspan>
            <tspan x={254} y={BASE - 183.2 * SCALE + 13}>{settled.stu ? '11.6 · 6.5%' : '11.6'}</tspan>
          </text>
        </>
      ) : (
        <Pending x={150} y={BASE - 40} label="close the sheet →" />
      )}

      {settled.shock && (
        <>
          <line x1={320} y1={30} x2={320} y2={BASE} stroke={GRID} strokeDasharray="4 4" />
          <text x={479} y={14} textAnchor="middle" fill={ROSE} fontSize={11} className="font-mono">after the drought</text>
          {bar(390, [{ v: 14.1, c: VIOLET, label: 'carry-in' }, { v: 166.9, c: CYAN, label: 'production' }])}
          {col(390, 'sources')}
          {bar(490, [{ v: 177.4, c: EMERALD, label: 'consumption' }, { v: 3.6, c: ROSE, label: 'carry-out' }])}
          {col(490, 'uses')}
          <line x1={568} y1={BASE - 179.2 * SCALE} x2={580} y2={BASE - 179.2 * SCALE} stroke={ROSE} />
          <text x={584} fill={ROSE} fontSize={11} fontWeight="bold" className="font-mono">
            <tspan x={584} y={BASE - 179.2 * SCALE}>carry-out</tspan>
            <tspan x={584} y={BASE - 179.2 * SCALE + 13}>{settled.stu2 ? '3.6 · 2.0%' : '3.6'}</tspan>
          </text>
          {settled.size && (
            <text x={584} y={BASE - 56} fill={ROSE} fontSize={11} fontWeight="bold" className="font-mono">
              <tspan x={584} dy={0}>−4.6% crop</tspan>
              <tspan x={584} dy={15}>−69% carry-out</tspan>
            </text>
          )}
        </>
      )}
    </Frame>
  )
}

// ── 5. The book, and how far down it you went ────────────────────────────
export function FigBook({ settled }: FigureProps) {
  const X0 = 110, PX_PER_LOT = 15, Y0 = 44, ROW = 34
  const levels = [
    { price: 4500, size: 8, taken: 8 },
    { price: 4492, size: 12, taken: 12 },
    { price: 4485, size: 30, taken: 5 },
  ]
  const hit = settled.avg

  return (
    <Frame h={190} caption="The bids resting in the book and the part of them a 25-lot market order consumes">
      <text x={X0} y={26} fill={MUTED} fontSize={10} className="font-mono">resting bids, in lots →</text>
      {levels.map((l, i) => {
        const y = Y0 + i * ROW
        return (
          <g key={l.price}>
            <text x={X0 - 10} y={y + 13} textAnchor="end" fill={i === 0 ? CYAN : MUTED} fontSize={11} className="font-mono">
              ${l.price}
            </text>
            <rect x={X0} y={y} width={l.size * PX_PER_LOT} height={18} rx={2} fill="#1e293b" stroke={GRID} />
            {hit && (
              <rect x={X0} y={y} width={l.taken * PX_PER_LOT} height={18} rx={2} fill={ROSE} fillOpacity={0.55} />
            )}
            <text x={X0 + l.size * PX_PER_LOT + 8} y={y + 13} fill={MUTED} fontSize={10} className="font-mono">
              {l.size} lots{hit && l.taken < l.size ? ` — you took ${l.taken}` : ''}
            </text>
          </g>
        )
      })}

      {hit ? (
        <>
          <line x1={X0} y1={150} x2={660} y2={150} stroke={GRID} />
          <text x={X0} y={168} fill={CYAN} fontSize={11} className="font-mono">screen $4,500</text>
          <text x={X0 + 150} y={168} fill={ROSE} fontSize={11} fontWeight="bold" className="font-mono">
            your fill $4,493.16
          </text>
          {settled.slip && (
            <text x={X0 + 330} y={168} fill={AMBER} fontSize={11} className="font-mono">
              −$6.84/t{settled.cost ? '  ·  −$1,710 on 250 t' : ''}
            </text>
          )}
        </>
      ) : (
        <Pending x={X0} y={162} label="25 lots to sell — how deep do you have to go?" />
      )}
    </Frame>
  )
}
