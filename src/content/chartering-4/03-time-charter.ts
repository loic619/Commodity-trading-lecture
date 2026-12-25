import type { Topic } from '@/types/content'

const topic: Topic = {
  id: '03-time-charter',
  title: 'The time charter: key elements & responsibilities',
  type: 'lecture',
  estimatedMinutes: 45,
  sections: [
    {
      id: 'delivery-limits',
      title: 'Delivery, redelivery & trading limits',
      body: `On a time charter the split flips: the owner runs the SHIP (crew, maintenance, insurance, and remains responsible for her performance); the charterer runs the BUSINESS (voyages, cargoes, bunkers, port costs) and pays **hire per day**. The frame of the contract is where it starts and ends.\n\nAt **delivery** the ship enters the charter at an agreed place or range inside a time window, with an independent on-hire survey recording her condition and, critically, the bunkers on board. The meter starts there. At **redelivery** she must come back within the agreed range, in like condition, inside the period plus or minus any tolerance. Redelivering early forfeits nothing but wastes the option; redelivering late, the overlap, is a breach, and the owner recovers at least the market rate for the overrun, more if a lucrative follow-on fixture was missed.\n\nBetween the two sit the **trading limits**, the charterer's playground as the CP defines it: worldwide within INL, always afloat, lawful merchandise, excluding whichever countries or war zones are listed. Orders outside those limits may be refused, or priced through an extra premium and the owner's consent. It is the INL and war-risk machinery of the laden-passage module again, now as a standing boundary rather than a one-voyage question.\n\nEvery clause that follows manages one tension: the ship is the owner's asset but the charterer's tool.`,
    },
    {
      id: 'hire-offhire',
      title: 'Hire, off-hire: and overtime',
      body: `**Hire** is payable in advance (typically per 15 days or per month), punctually. The classic tanker forms give the owner a **withdrawal right** for late payment (softened by anti-technicality notice clauses, but a missed hire payment in a rising market is still how charterers lose ships).\n\n**Off-hire** is the counterweight: when the SHIP fails the charterer, breakdown, drydocking, crew deficiency, PSC detention, failing a vetting inspection the CP warranted she would pass, hire **stops** for the time (and bunkers) lost. The clause is a list, read literally: an event not on it does not put the ship off-hire however inconvenient (congestion, charterer's own delays never do). Off-hire disputes are the time-charter's demurrage: same logbook discipline, same documents.\n\n**Overtime**: a small, telling clause: port labour and crew overtime worked to serve the CHARTERER'S operation (night loading ordered to catch a tide) is charged to the charterer; overtime for the SHIP'S own account (repairs) stays with the owner. A one-line clause that pays for the operator who reads logs carefully.`,
      visual: 'tc-timeline',
    },
    {
      id: 'bunkers-sublet',
      title: 'Bunkers, quantities & qualities, and sublet',
      body: `**Bunkers** are the time-charterer's single biggest cost and a standing dispute generator.\n\nOn **quantities**, the charterer buys the fuel in the ship's tanks at delivery and sells back what remains at redelivery, the CP pricing each way, with minimum and maximum redelivery quantities to stop either side gaming a price move. With fuel worth $500 a tonne and more, a 500 t bunker ROB is a quarter-million-dollar line item.\n\nOn **qualities**, the charterer must supply fuel meeting the CP spec: the ISO 8217 grade, sulphur per zone, and the SECA two-fuel problem from the laden-passage module, which is now the charterer's procurement problem. Off-spec bunkers that damage engines make the charterer liable for the damage and for the time, which is why there is sampling at every stem, with the MARPOL sample retained, and bunker surveys at delivery and redelivery. This is also where the engine-room logs meet commercial paper: consumption per the logs against the CP's warranted figures is next section's fight\n\n**Sublet.** The charterer may normally **sub-charter** the ship out (spot voyages on top of their TC. The classic owner-charterer arbitrage: take her on period at \\$30k/day, relet at WS equivalents of \\$45k in a spike). Subletting changes NOTHING upstream: the head charterer remains fully liable to the owner for hire and performance. A chain of charters is a chain of separate contracts, each standing alone (the back-to-back discipline, one more time, now in the freight market itself).`,
    },
    {
      id: 'performance-final-voyage-drydock',
      title: 'Performance warranties & recompense, the final voyage: and dry docking',
      body: `**Performance warranties.** The owner warrants speed and consumption: *"about 13 kn on about 35 t/day VLSFO, good weather, up to Beaufort 4"*. Each period is tested against the warranty using the ship's logs and (routinely) independent **weather-routing analysis**: with "about" customarily absorbing half a knot either way and 5% on consumption.\n\nWhere the ship **underperforms**, running slower or thirstier, the charterer's recompense is the time lost multiplied by the hire rate, plus the excess bunkers, settled either as an off-hire-style deduction or as a period-end claim. Overconsumption claims are arbitrated by the numbers, on log abstracts, bunker surveys and weather data: the same documents-beat-indignation rule as demurrage\n\n**The final voyage.** The charterer may only order a last voyage **reasonably expected** to redeliver within the period: a "legitimate last voyage". If a legitimate voyage overruns anyway, market rate applies to the overrun; an ILLEGITIMATE order (could never have made redelivery) the owner may refuse outright. In volatile markets the legitimacy of last voyages is one of shipping law's evergreen battlegrounds.\n\n**Dry docking.** Scheduled class dockings (typically twice per 5 years) sit in the CP: either the ship goes off-hire for the docking, or the period is framed to place dockings outside it. Position matters commercially, a docking clause that lets the owner dock "at a convenient time" in a strong market is a free option the charterer paid for without noticing. The time-charter lesson in one line: **every day of the ship's life is on somebody's account. The CP's job is to say whose.**`,
    },
  ],
}

export default topic
