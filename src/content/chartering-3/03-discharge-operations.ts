import type { Topic } from '@/types/content'

const topic: Topic = {
  id: '03-discharge-operations',
  title: 'Discharge operations I: arrival to tank',
  type: 'lecture',
  estimatedMinutes: 35,
  sections: [
    {
      id: 'arrival-nor-discharge',
      title: 'Arrival & NOR at the discharge port',
      body: `The mechanics mirror the load port (NOR, the 4 Ws, free pratique, laytime) but the context is harsher.\n\n**Laytime is usually mostly spent** by now. Most tanker CPs give one total laytime figure, 72 hours say, for both ends, so whatever loading consumed, discharge inherits the remainder. A slow load port means the ship may go on demurrage before discharge has even begun, and from that moment the old rule bites: once on demurrage, always on demurrage. The exceptions that suspended laytime no longer help.\n\n**Congestion is the norm.** Refinery berths run on programmes and receivers' tanks may be full, sometimes because their market wants them full: a contango sits ashore in exactly the same way it sat in the coffee warehouse. The waiting anchorage is where detention and demurrage arguments are born. Free pratique and clearance again condition the validity of the NOR, and at discharge customs cares about import: entry, duty status and, for bonded or transit cargo, paperwork matching the B/L exactly.\n\nSame operator's discipline: NOR on arrival, protectively re-tendered, port log to the minute. The demurrage file for THIS voyage is already three-quarters written; discharge writes its last quarter.`,
    },
    {
      id: 'berthing-lightering-discharge',
      title: 'Berthing & lightering: mooring and STS at the discharge end',
      body: `Physically the same toolbox as loading (pilot, tugs, mooring plan, SSSCL) with three discharge-specific patterns on top.\n\n**Lightering to make draft** is the arrival-draft problem of the laden passage resolved in practice: part-discharge by STS at the outer anchorage until the river or berth draft is met, then shift inside. That means two NORs, two sets of hose connections, and a clause that had better say whose time the lightering consumes. Some trades never see a berth at all, and the **STS discharge is the entire operation**: VLCC to shuttle off Southwold, or in the Galveston Offshore Lightering Area, mooring master and fenders included.\n\nThen there are **multi-berth discharges**. Where the CP says one or two safe berths, the second berth's shifting time and costs follow the shifting clause, and while tank-to-tank sequencing between berths belongs to the receiver's terminal, its delays land on the laytime clock all the same.\n\nBy "all fast" and SSSCL signed, the commercial state is: clock running (often at the demurrage rate already), receivers impatient, and the ship about to perform the single most warranty-laden operation of the voyage, pumping.`,
    },
    {
      id: 'cargo-handling-discharge',
      title: 'Cargo handling: back pressure and notes of protest',
      body: `Discharge physics inverts loading: now the SHIP does the work, her cargo pumps pushing against the terminal's **back pressure** (long shore lines, high tanks, restrictive manifolds all raise it, and rate falls as it rises).\n\nThat physical fact drives the classic tanker dispute. The CP carries a **pumping warranty**: discharge the full cargo within 24 hours, or maintain 100 psi at the ship's manifold throughout. Read it as an either/or: if the terminal restricts the rate, the ship demonstrates 100 psi at the manifold and the excess time becomes the CHARTERER'S problem; if the ship cannot hold the pressure, the excess discharge time is the OWNER'S. Every hour of a slow discharge is being silently allocated by a pressure gauge.\n\nHence the paper reflex, **notes of protest**, issued at the time, from either side: the Master protests shore restrictions ("terminal limited discharge to 4 bar: vessel maintained warranted pressure, time to charterer's account"); receivers protest slow pumping. The hourly **pumping log** (rates, manifold pressures, stoppages, signed by ship and preferably countersigned by the terminal) is the evidence that decides whose hours they were. The demurrage module will settle the money, but the WINNING happens here, during the operation, in the log book.`,
      visual: 'pumping-pressure',
    },
    {
      id: 'inspection-measurement-discharge',
      title: 'Inspection & measurement: quantity, quality, shortages',
      body: `The discharge survey closes the custody chain the load port opened.\n\nBefore discharge the inspector gauges the ship's tanks, taking arrival ullages, temperatures and water dips, and draws arrival samples: the comparison set against the load-port figures. After discharge comes the **ROB survey**, remaining on board, where the distinction between liquid and unpumpable sludge or clingage decides whether this is a pumping failure or an inherent-cargo matter, followed by the shore-tank receipt figures and the outturn report.\n\nThen the numbers have to reconcile. Between the B/L figure and the outturn sit pipeline fills, tank calibration, temperature corrections (every volume standardised to 15 \u00b0C by the inspector's tables) and genuine in-transit loss, and all of them explain part of any gap. The sale contract's loss allowance, typically 0.3 to 0.5%, absorbs the rest. Beyond it a **shortage claim** goes against ship or supplier or both, built on exactly the documents this course keeps telling you to collect.\n\nQuality closes the same way. Arrival samples against load-port samples answer the only question that matters: did the cargo change on board, which makes it the ship's problem through tank cleanliness, valve discipline or previous cargoes, or was it always thus, which makes it the supplier's? The sealed load-port samples are the tiebreaker, which is why they were taken.\n\nFor the trader, outturn numbers ARE the P&L: a 0.4% shortage on an 80,000 t cargo at \\$600/t is \\$192,000, the same order of magnitude as the entire freight negotiation of the fixture module.`,
    },
  ],
}

export default topic
