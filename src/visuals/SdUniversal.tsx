'use client'

import { useState } from 'react'

// The S&D skeleton, before any commodity is named.
//
// Students meet supply and demand inside one market and quietly conclude that
// coffee analysis is a coffee skill. It is not. Every physical commodity is
// modelled with the same two multiplications:
//
//     production  = production points × yield per point
//     consumption = consuming people  × consumption per person
//
// What changes between markets is only the NOUN in each slot — hectares and
// tonnes per hectare, wells and barrels per day, tonnes of ore and grams of
// metal per tonne. An analyst who has internalised the skeleton can open an
// unfamiliar market and know what the four questions are before reading
// anything about it.
//
// Figures are deliberately round, mid-2020s orders of magnitude, and they
// reconcile: points × yield lands on the published world number in each case.

type Com = {
  key: string
  name: string
  accent: string
  pointsLabel: string
  pointsValue: string
  yieldLabel: string
  yieldValue: string
  output: string
  outputNote: string
  /** How the two slots split further in this market. */
  split: string
  intensity: string
  demandOutput: string
  /** Why the two sides do or do not land on the same number. */
  reconcile: string
  intensityNote: string
  stocks: string
}

const COMS: Com[] = [
  {
    key: 'coffee', name: 'Coffee', accent: '#22d3ee',
    pointsLabel: 'Hectares harvested', pointsValue: '≈ 11 m ha',
    yieldLabel: 'Yield per hectare', yieldValue: '≈ 0.95 t/ha',
    output: '≈ 10.4 Mt green', outputNote: 'about 175 m 60-kg bags',
    split:
      'A hectare splits again: ~1,100 trees × ~0.9 kg of green coffee each. That third layer is where weather acts, and it is why a flowering report moves the price while a planting survey rarely does.',
    intensity: '≈ 1.3 kg per person per year',
    demandOutput: '≈ 10.5 Mt',
    reconcile: '8.1 bn × 1.3 kg lands within rounding of the 10.4 Mt produced. In a real season the gap between the two sides IS the stock change — which is why the balance sheet closes on ending stocks.',
    intensityNote:
      'Violently uneven — around 5 kg a head in Scandinavia, under half a kilo across most of Asia. All the growth lives in that gap, which is why demand is a slow, structural story.',
    stocks:
      'Carry-in sits in four places — farmer, exporter, roaster, exchange — and only the last is genuinely published. The other three are estimated, which is why carry-in is where analysts disagree most.',
  },
  {
    key: 'wheat', name: 'Wheat', accent: '#f59e0b',
    pointsLabel: 'Hectares harvested', pointsValue: '≈ 220 m ha',
    yieldLabel: 'Yield per hectare', yieldValue: '≈ 3.6 t/ha',
    output: '≈ 792 Mt', outputNote: 'the largest food crop by traded volume',
    split:
      'Area splits into planted hectares × the share actually harvested. Abandonment is a real factor in wheat: a hard winter or a drought kills the crop before it is a crop, so planted and harvested area diverge in exactly the years that matter.',
    intensity: '≈ 98 kg per person per year',
    demandOutput: '≈ 794 Mt',
    reconcile: 'Again the two sides meet, because consumption was reverse-engineered from the same world total. The honest reading: nobody counts world wheat consumption directly — it is inferred from production and a stocks estimate, and inherits the error of both.',
    intensityNote:
      'One number covering food, animal feed and industrial use. The feed share is itself a multiplication one level down — a herd count × a ration per animal — which is why wheat demand moves with the price of corn and soymeal.',
    stocks:
      'Beginning stocks are large and badly distributed: China holds roughly half the world total and exports almost none of it, so the stocks number that matters to price is the one excluding China.',
  },
  {
    key: 'crude', name: 'Crude oil', accent: '#a78bfa',
    pointsLabel: 'Producing wells', pointsValue: '≈ 1 m wells',
    yieldLabel: 'Flow per well', yieldValue: '≈ 82 bbl/day',
    output: '≈ 82 mb/d crude', outputNote: 'roughly 30 bn barrels a year',
    split:
      'Wells × flow per well × uptime. The average is almost a fiction: a Ghawar well produces thousands of barrels a day, a US stripper well under ten. Analysts therefore model basin by basin, and the rig count is a forecast of the POINT count six to nine months out.',
    intensity: '≈ 3.7 bbl per person per year',
    demandOutput: '≈ 82 mb/d crude',
    reconcile: 'Crude only: 8.1 bn × 3.7 bbl = 30 bn barrels a year, which is the 82 mb/d the wells produce. Count all liquids — NGLs, biofuels, refinery processing gain — and intensity rises to about 4.6 bbl a head and demand to 102 mb/d. A barrel of demand and a barrel of crude are not the same barrel.',
    intensityNote:
      'Intensity is where substitution shows up. Every EV sold and every MWh of solar built lowers barrels per person without touching the population — which is the whole peak-demand argument, expressed in this one slot.',
    stocks:
      'Commercial inventories plus strategic reserves. Oil is the one major commodity whose carry-in is partly a policy instrument: an SPR release is a government changing the left-hand side of the balance on purpose.',
  },
  {
    key: 'copper', name: 'Copper', accent: '#34d399',
    pointsLabel: 'Ore milled', pointsValue: '≈ 4.2 bn t',
    yieldLabel: 'Metal per tonne of ore', yieldValue: '≈ 5.2 kg Cu/t',
    output: '≈ 22 Mt mined', outputNote: 'before scrap, which adds about a third again',
    split:
      'Tonnes milled × head grade × recovery rate. Grade is the factor that only moves one way: the easy copper was mined first, so the same tonnage of rock yields less metal every decade, and mines must mill more just to stand still.',
    intensity: '≈ 3.2 kg per person per year',
    demandOutput: '≈ 26 Mt refined',
    reconcile: 'Mines produced 22 Mt and the world used 26 Mt — the 4 Mt gap is SCRAP. Copper has a second supply that no mine model sees: a century of accumulated metal, recovered when the price makes it worth recovering.',
    intensityNote:
      'Intensity tracks the stage of development — building a grid, a city or a car fleet is copper-intensive; running one already built is not. The energy transition is an argument about this number, not about population.',
    stocks:
      'Exchange warehouses (LME, COMEX, SHFE) plus Chinese bonded stocks. Unusually for a commodity, most of the carry-in is visible and published daily — which is why copper reacts to stock draws faster than agricultural markets do.',
  },
]

export default function SdUniversal() {
  const [sel, setSel] = useState('coffee')
  const c = COMS.find(x => x.key === sel)!

  const Slot = ({ generic, label, value, accent }: { generic: string; label: string; value: string; accent?: string }) => (
    <div className="min-w-[150px] flex-1 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
      <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500">{generic}</div>
      <div className="mt-0.5 text-[13px] leading-snug" style={{ color: accent ?? '#cbd5e1' }}>{label}</div>
      <div className="font-mono text-base font-bold tabular-nums text-white">{value}</div>
    </div>
  )
  const Op = ({ s }: { s: string }) => <div className="flex items-center font-mono text-lg text-slate-500">{s}</div>

  return (
    <div className="glass mt-5 p-5 text-white">
      <div className="eyebrow mb-1 text-brand-cyan">Two multiplications, whatever the commodity</div>
      <p className="mb-4 text-sm leading-relaxed text-slate-400">
        Supply and demand analysis is not a coffee skill. Every physical commodity is modelled with the same two products — and only the
        nouns change. Switch markets below and watch the <strong className="text-slate-200">structure stay still</strong> while the
        vocabulary moves.
      </p>

      <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Commodity">
        {COMS.map(x => (
          <button
            key={x.key} type="button" onClick={() => setSel(x.key)} aria-pressed={sel === x.key}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-bold transition-all ${
              sel === x.key ? 'bg-white/[0.08] text-white' : 'border-white/10 text-slate-400 hover:text-slate-200'
            }`}
            style={sel === x.key ? { borderColor: x.accent + '99', color: x.accent } : undefined}
          >
            {x.name}
          </button>
        ))}
      </div>

      {/* supply */}
      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
        <div className="mb-2 font-mono text-[11px] tracking-[0.12em] text-slate-400">SUPPLY</div>
        <div className="flex flex-wrap items-stretch gap-2">
          <Slot generic="production points" label={c.pointsLabel} value={c.pointsValue} accent={c.accent} />
          <Op s="×" />
          <Slot generic="yield per point" label={c.yieldLabel} value={c.yieldValue} accent={c.accent} />
          <Op s="=" />
          <div className="min-w-[150px] flex-1 rounded-lg border px-3 py-2" style={{ borderColor: c.accent + '66', backgroundColor: c.accent + '14' }}>
            <div className="font-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: c.accent }}>production</div>
            <div className="mt-0.5 font-mono text-base font-bold tabular-nums text-white">{c.output}</div>
            <div className="font-mono text-[10px] text-slate-400">{c.outputNote}</div>
          </div>
        </div>
        <p className="mt-2.5 border-t border-white/[0.06] pt-2 text-xs leading-relaxed text-slate-400">
          <strong className="text-slate-200">One level down:</strong> {c.split}
        </p>
      </div>

      {/* demand */}
      <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
        <div className="mb-2 font-mono text-[11px] tracking-[0.12em] text-slate-400">DEMAND</div>
        <div className="flex flex-wrap items-stretch gap-2">
          <Slot generic="consuming population" label="World population" value="≈ 8.1 bn" accent={c.accent} />
          <Op s="×" />
          <Slot generic="consumption per person" label="Intensity of use" value={c.intensity} accent={c.accent} />
          <Op s="=" />
          <div className="min-w-[150px] flex-1 rounded-lg border px-3 py-2" style={{ borderColor: c.accent + '66', backgroundColor: c.accent + '14' }}>
            <div className="font-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: c.accent }}>consumption</div>
            <div className="mt-0.5 font-mono text-base font-bold tabular-nums text-white">{c.demandOutput}</div>
            <div className="font-mono text-[10px] text-slate-400">computed from the two slots, not copied</div>
          </div>
        </div>
        <p className="mt-2.5 border-t border-white/[0.06] pt-2 text-xs leading-relaxed text-slate-400">
          <strong className="text-slate-200">Where it moves:</strong> {c.intensityNote}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
          <strong className="text-slate-200">Against the supply side:</strong> {c.reconcile}
        </p>
      </div>

      {/* and the line that joins them */}
      <div className="mt-3 rounded-xl border border-violet-500/40 bg-violet-500/[0.08] p-3.5">
        <div className="font-mono text-sm font-bold text-violet-300">Beginning stocks + production = consumption + ending stocks</div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{c.stocks}</p>
      </div>

      <p className="mt-3 border-t border-white/5 pt-3 text-xs leading-relaxed text-slate-400">
        Four markets, one skeleton. Open an unfamiliar commodity tomorrow — cocoa, lithium, LNG — and you already know the four questions:
        how many production points, what does each yield, how many consumers, and how much does each use. Everything else is where to
        find the numbers and whom to disbelieve. Figures are round mid-2020s orders of magnitude, each multiplication
        landing on the published world total for its own side — which is why copper&rsquo;s two sides do not meet, and why that gap is
        worth a paragraph of its own.
      </p>
    </div>
  )
}
