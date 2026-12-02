'use client'

import { useState } from 'react'

// The eleven Incoterms 2020 side by side, as the obligation table the ICC
// publishes and every trading floor pins to a wall.
//
// The ladder before this one answers "where does it transfer?" for ONE term.
// This answers the other question a desk actually asks: given a term, who
// does each job — and which jobs is nobody obliged to do?
//
// The lesson is in the C column block. Read down CIF: the seller's badges
// continue well below the amber risk line. Cost keeps running after risk has
// already changed hands. That is not a quirk of CIF, it is what a C-term IS.

type Who = 'S' | 'B' | '-'

// Chain order. Insurance is not a step in the chain but an obligation, and it
// is parked where it bites: after the carriage it is supposed to cover.
const ROWS = [
  'Packaging & marking',
  'Loading at seller’s premises',
  'Export clearance & formalities',
  'Pre-carriage to port or terminal',
  'Delivery point — handover, alongside, or on board',
  'Main carriage (freight)',
  'Insurance',
  'Import clearance & duty',
  'On-carriage to the final place',
  'Unloading at the final place',
]

type Term = {
  key: string
  name: string
  full: string
  group: 'E' | 'F' | 'C' | 'D'
  mode: 'sea' | 'any'
  coffee: boolean
  cells: Who[]
  riskRow: number        // index in ROWS where risk changes hands
  delivery: string       // the exact delivery wording — where risk actually passes
  insurance: string
  note: string
}

const TERMS: Term[] = [
  {
    key: 'exw', name: 'EXW', full: 'Ex Works', group: 'E', mode: 'any', coffee: false,
    cells: ['S', 'B', 'B', 'B', 'B', 'B', '-', 'B', 'B', 'B'],
    riskRow: 0,
    delivery: 'At the seller’s premises, placed at the buyer’s disposal — explicitly NOT loaded onto the collecting vehicle.',
    insurance: 'Neither party is obliged to insure.',
    note: 'The buyer even handles export clearance in their own seller’s country, which is why ICC suggests FCA instead for anything crossing a border.',
  },
  {
    key: 'fca', name: 'FCA', full: 'Free Carrier', group: 'F', mode: 'any', coffee: true,
    cells: ['S', 'S', 'S', 'S', 'S', 'B', '-', 'B', 'B', 'B'],
    riskRow: 4,
    delivery: 'On handover to the carrier the buyer nominated — loaded on the collecting vehicle at the seller’s premises, or ready for unloading at the named terminal.',
    insurance: 'Neither party is obliged to insure.',
    note: 'The term ICC recommends for containers, and the one coffee stubbornly refuses to use. Under FOB the seller keeps the risk until the box is on board — days after losing physical control of it at the yard.',
  },
  {
    key: 'fas', name: 'FAS', full: 'Free Alongside Ship', group: 'F', mode: 'sea', coffee: false,
    cells: ['S', 'S', 'S', 'S', 'S', 'B', '-', 'B', 'B', 'B'],
    riskRow: 4,
    delivery: 'Alongside the vessel at the named port of shipment — on the quay or on a lighter, NOT on board.',
    insurance: 'Neither party is obliged to insure.',
    note: 'A bulk term: grain, ore, heavy project cargo. The gap between quay and hold is the buyer’s, and lifting damage lands on their side of the line.',
  },
  {
    key: 'fob', name: 'FOB', full: 'Free On Board', group: 'F', mode: 'sea', coffee: true,
    cells: ['S', 'S', 'S', 'S', 'S', 'B', '-', 'B', 'B', 'B'],
    riskRow: 4,
    delivery: 'On board the vessel at the named port of shipment.',
    insurance: 'Neither party is obliged to insure.',
    note: 'The “ship’s rail” test was retired in Incoterms 2010 — the criterion has been ON BOARD ever since. Formally a maritime bulk term; for containers ICC says FCA.',
  },
  {
    key: 'cpt', name: 'CPT', full: 'Carriage Paid To', group: 'C', mode: 'any', coffee: false,
    cells: ['S', 'S', 'S', 'S', 'S', 'S', '-', 'B', 'S', 'B'],
    riskRow: 4,
    delivery: 'On handover to the FIRST carrier — even though the seller has paid the carriage all the way to the named destination.',
    insurance: 'Neither party is obliged to insure — and the seller is paying for a voyage the buyer is carrying.',
    note: 'The any-mode twin of CFR. The split between cost and risk is the same, and just as easy to miss.',
  },
  {
    key: 'cip', name: 'CIP', full: 'Carriage and Insurance Paid To', group: 'C', mode: 'any', coffee: false,
    cells: ['S', 'S', 'S', 'S', 'S', 'S', 'S', 'B', 'S', 'B'],
    riskRow: 4,
    delivery: 'On handover to the first carrier; carriage and insurance paid to the named destination.',
    insurance: 'Seller, at ALL-RISKS level (Institute Cargo Clauses A) since Incoterms 2020.',
    note: 'Examinable, and a real commercial difference: CIP requires all-risks cover, CIF only minimum cover. Same family, different policy.',
  },
  {
    key: 'cfr', name: 'CFR', full: 'Cost and Freight', group: 'C', mode: 'sea', coffee: true,
    cells: ['S', 'S', 'S', 'S', 'S', 'S', '-', 'B', 'B', 'B'],
    riskRow: 4,
    delivery: 'On board at the port of shipment — while the seller pays the freight to the destination port.',
    insurance: 'Neither party is obliged to insure. This is the gap.',
    note: 'A cargo lost mid-ocean is the BUYER’s loss, on a voyage the SELLER booked, and possibly with no policy behind it at all.',
  },
  {
    key: 'cif', name: 'CIF', full: 'Cost, Insurance and Freight', group: 'C', mode: 'sea', coffee: true,
    cells: ['S', 'S', 'S', 'S', 'S', 'S', 'S', 'B', 'B', 'B'],
    riskRow: 4,
    delivery: 'On board at the port of shipment — while the seller pays freight AND insurance to the destination port.',
    insurance: 'Seller, but MINIMUM cover only (Institute Cargo Clauses C). For all-risks you must say so in the contract.',
    note: 'Read the column: the seller’s badges run three rows past the risk line. That is the whole point of CIF, and the thing students collapse into one transfer.',
  },
  {
    key: 'dap', name: 'DAP', full: 'Delivered at Place', group: 'D', mode: 'any', coffee: true,
    cells: ['S', 'S', 'S', 'S', 'S', 'S', '-', 'B', 'S', 'B'],
    riskRow: 8,
    delivery: 'At the named place in the buyer’s country, ready for unloading — risk runs with the goods the whole way.',
    insurance: 'No obligation, but the seller carries the risk to destination and would be reckless not to insure.',
    note: '“Delivered” does not mean “cleared”. Import clearance and duty stay with the buyer — get that wrong and the cargo sits at customs.',
  },
  {
    key: 'dpu', name: 'DPU', full: 'Delivered at Place Unloaded', group: 'D', mode: 'any', coffee: false,
    cells: ['S', 'S', 'S', 'S', 'S', 'S', '-', 'B', 'S', 'S'],
    riskRow: 9,
    delivery: 'At the named place, UNLOADED — the only Incoterm that obliges the seller to unload.',
    insurance: 'No obligation; the seller carries the risk through unloading.',
    note: 'Renamed from DAT in Incoterms 2020 and widened: the place no longer has to be a terminal.',
  },
  {
    key: 'ddp', name: 'DDP', full: 'Delivered Duty Paid', group: 'D', mode: 'any', coffee: false,
    cells: ['S', 'S', 'S', 'S', 'S', 'S', '-', 'S', 'S', 'B'],
    riskRow: 8,
    delivery: 'At the named place, import cleared and duty paid, ready for unloading.',
    insurance: 'No obligation; the seller carries everything to destination.',
    note: 'Maximum seller obligation — and a tax trap: it forces the seller to clear customs and often to register for VAT in a country where they have no presence.',
  },
]

const GROUP_LABEL: Record<Term['group'], string> = {
  E: 'Departure', F: 'Main carriage unpaid', C: 'Main carriage paid', D: 'Arrival',
}

// Under each column header. "Main carriage unpaid/paid" both start with the
// same word, so abbreviating the family name would make the F and C blocks
// read identically — which is the one distinction this table exists to show.
const GROUP_TAG: Record<Term['group'], string> = {
  E: 'departure', F: 'freight: buyer', C: 'freight: seller', D: 'arrival',
}

export default function IncotermsMatrix() {
  const [sel, setSel] = useState('cif')
  const [coffeeOnly, setCoffeeOnly] = useState(false)
  const shown = coffeeOnly ? TERMS.filter(t => t.coffee) : TERMS
  const term = TERMS.find(t => t.key === sel)!
  // If the filter hides the selection, fall back to the first visible term
  const active = shown.some(t => t.key === sel) ? term : shown[0]

  const sellerRows = active.cells.filter(c => c === 'S').length
  const costPastRisk = active.cells
    .slice(active.riskRow + 1)
    .filter(c => c === 'S').length

  return (
    <div className="glass mt-5 p-5 text-white">
      <div className="eyebrow mb-1 text-brand-cyan">
        Who does what — {coffeeOnly ? 'the five terms coffee uses' : 'the eleven terms side by side'}
      </div>
      <p className="mb-4 text-sm leading-relaxed text-slate-400">
        The ladder above takes one term apart. This is the whole table: every obligation as a row, every Incoterm as a column.
        The amber line in each column is where <strong className="text-amber-300">risk</strong> changes hands. Read down any C-term and
        you will see the seller’s badges <strong className="text-slate-200">continue below that line</strong> — cost running on after risk
        has already gone.
      </p>

      <div className="mb-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setCoffeeOnly(v => !v)}
          aria-pressed={coffeeOnly}
          className={`rounded-full border px-3 py-1.5 font-mono text-xs font-bold transition-all ${
            coffeeOnly ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-100' : 'border-white/10 text-slate-400 hover:text-slate-200'
          }`}
        >
          {coffeeOnly ? 'Show all eleven' : 'Show only the five coffee uses'}
        </button>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-500">
          <span><span className="mr-1 inline-block rounded bg-cyan-400/15 px-1.5 py-0.5 font-bold text-cyan-300">S</span> seller</span>
          <span><span className="mr-1 inline-block rounded bg-violet-400/15 px-1.5 py-0.5 font-bold text-violet-300">B</span> buyer</span>
          <span><span className="mr-1 inline-block rounded bg-white/[0.06] px-1.5 py-0.5 font-bold text-slate-500">—</span> neither is obliged</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">
            Incoterms 2020 obligations: rows are obligations in chain order, columns are terms, each cell names the party who bears it.
          </caption>
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-10 bg-[#0b1220] pb-2 pr-3 text-left font-mono text-[11px] font-normal text-slate-500">
                obligation
              </th>
              {shown.map(t => (
                <th key={t.key} scope="col" className="px-1 pb-2 text-center">
                  <button
                    type="button"
                    onClick={() => setSel(t.key)}
                    aria-pressed={active.key === t.key}
                    className={`w-full rounded-lg border px-1.5 py-1.5 font-mono text-xs font-bold transition-all ${
                      active.key === t.key
                        ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-100'
                        : 'border-white/10 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {t.name}
                    <span className="block text-[9px] font-normal opacity-60">{GROUP_TAG[t.group]}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, r) => (
              <tr key={row} className="border-t border-white/[0.05]">
                <th scope="row" className="sticky left-0 z-10 bg-[#0b1220] py-1.5 pr-3 text-left text-[12px] font-normal leading-snug text-slate-300">
                  {row}
                </th>
                {shown.map(t => {
                  const v = t.cells[r]
                  const risk = t.riskRow === r
                  return (
                    <td
                      key={t.key}
                      className={`px-1 py-1.5 text-center ${risk ? 'border-b-2 border-amber-400/70' : ''} ${
                        active.key === t.key ? 'bg-cyan-400/[0.05]' : ''
                      }`}
                    >
                      <span
                        className={`inline-block w-6 rounded py-0.5 font-mono text-[11px] font-bold ${
                          v === 'S' ? 'bg-cyan-400/15 text-cyan-300'
                            : v === 'B' ? 'bg-violet-400/15 text-violet-300'
                            : 'bg-white/[0.06] text-slate-600'
                        }`}
                        title={v === 'S' ? 'seller' : v === 'B' ? 'buyer' : 'neither party is obliged'}
                      >
                        {v === '-' ? '—' : v}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-2 font-mono text-[11px] text-slate-500">
        The amber rule under a cell marks where risk transfers in that column.
      </p>

      <div className="mt-4 grid grid-cols-1 items-start gap-3 md:grid-cols-[1.1fr_1fr]">
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
          <div className="font-mono text-sm font-bold text-slate-100">
            {active.name} — {active.full}
            <span className="ml-2 rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-normal text-slate-400">
              {active.group} — {GROUP_LABEL[active.group].toLowerCase()}
            </span>
            <span className="ml-1.5 rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-normal text-slate-400">
              {active.mode === 'sea' ? 'sea & inland waterway only' : 'any mode'}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            <strong className="text-amber-300">Risk passes:</strong> {active.delivery}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            <strong className="text-cyan-300">Insurance:</strong> {active.insurance}
          </p>
          <p className="mt-3 border-t border-white/[0.06] pt-2.5 font-mono text-[11px] leading-relaxed text-slate-400">
            The seller carries <strong className="text-white">{sellerRows} of the {ROWS.length}</strong> obligations
            {costPastRisk > 0 ? (
              <> — and <strong className="text-amber-300">{costPastRisk}</strong> of them fall after risk has already passed to the buyer.</>
            ) : (
              <>, all of them on their own side of the risk line.</>
            )}
          </p>
        </div>

        <div className="rounded-xl border border-amber-500/40 bg-amber-500/[0.08] p-3.5">
          <div className="font-mono text-sm font-bold text-amber-300">What this column costs you to misread</div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{active.note}</p>
        </div>
      </div>

      <p className="mt-3 border-t border-white/5 pt-3 text-xs leading-relaxed text-slate-400">
        Two habits worth leaving with. First, an Incoterm is <strong className="text-slate-200">meaningless without its named place</strong> —
        “CIF” is not a term, “CIF Antwerp” is. Second, the term settles cost, risk and paperwork, but it does{' '}
        <strong className="text-slate-200">not</strong> decide when title passes or when you get paid; that is the sale contract and the
        payment terms, and traders who assume otherwise discover it during a claim.
      </p>
    </div>
  )
}
