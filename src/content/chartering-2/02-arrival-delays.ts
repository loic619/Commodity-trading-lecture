import type { Topic } from '@/types/content'

const topic: Topic = {
  id: '02-arrival-delays',
  title: 'Early & late arrival, delays and cancelling',
  type: 'lecture',
  estimatedMinutes: 35,
  sections: [
    {
      id: 'early-late-arrival',
      title: 'Early / late arrival: what each one costs',
      body: `The **laycan** (layday/cancelling window) is the fixture's timing spine, and missing it in either direction has asymmetric consequences:\n\n**Early arrival.** The ship tenders NOR before the layday. Under most tanker CPs, laytime does **not** start before the layday (or starts only if the terminal chooses to berth her early). The owner has donated waiting time, but note the trap for the charterer: some CPs and terminals treat "berthed early at charterer's convenience" as **time counting**. Know which regime you fixed.\n\n**Late arrival.** The ship misses the cancelling date. The charterer gains the **option to cancel**: not damages, just the option: chartering's equivalent of a free put on the freight market. If the market has FALLEN since fixing, cancelling and re-fixing cheaper is pure gain; if it has risen, you keep the ship and say nothing. Most CPs oblige the owner, once late arrival is certain, to ask the charterer to **declare** the option in advance (the ShellVoy/BPVoy interpellation mechanism), precisely so an owner does not steam a laden ballast leg toward a cancellation.\n\nEither way, the operator's job from the loading module's monitoring rhythm: see the laycan risk COMING, and renegotiate (extend the can, adjust the freight) while both sides still have options.`,
      visual: 'laycan-timeline',
    },
    {
      id: 'delays',
      title: 'Delays: weather, cancelling, canals and passages',
      body: `Between fixture and NOR, the classic delay families each have an owner.\n\n**Weather** divides along the clock. Ocean storms and routing detours are the owner's time, because the ship is not yet on laytime, while weather at the port, a closed berth or swell over the bar, usually burns laytime or demurrage once the clock runs, subject to the CP's weather exceptions. Same storm, different clause, different payer.\n\n**Canals and passages** add variance rather than simply days. Suez and Panama impose convoy schedules, booking slots and toll regimes, the Turkish Straits queue in winter, and a missed Suez convoy costs 24 hours where a missed Panama booking can cost far more. Security reroutings from the Red Sea to the Cape rewrite the estimate entirely: distance, bunkers and the flat-rate assumptions with them.\n\nThe most common cause of a missed laycan is duller than any of these. It is simply the **previous discharge running long**, which is why owners pad their open dates and why charterers discount an itinerary showing zero slack. And every delay is ultimately priced against the laycan: a two-day weather delay that still makes the can costs nothing contractually, while a six-hour delay that misses it hands the charterer the cancellation option.\n\nThe estimating reflex: pad passages with a **weather margin** (5% is the classic figure), book canal slots early, and treat every chokepoint on the itinerary as a risk line in the voyage estimate, not a footnote.\n\nCompare the first two rows below: the same storm, the owner's time at sea and the charterer's once the clock runs. What changed is not the weather but **whether the clock had started**, which is the whole reason the NOR moment is fought over so hard.`,
      visual: 'delay-families',
    },
  ],
}

export default topic
