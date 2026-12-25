import type { Topic } from '@/types/content'

const topic: Topic = {
  id: '03-commercial-process',
  title: 'The commercial process: contracts, research & brokers',
  type: 'lecture',
  estimatedMinutes: 35,
  sections: [
    {
      id: 'contract-types',
      title: 'Types of contract',
      body: `Four structurally different ways to buy transportation, trading **risk against flexibility**:\n\n- **Voyage charter (spot)**: one cargo, one voyage, freight in WS or \\$/t. The owner carries the voyage costs and the time risk at sea; the charterer carries the port-time risk through **laytime and demurrage**. The instrument of this course's first three modules.\n- **COA, contract of affreightment**, a series of voyages over a period ("12 cargoes of 80,000 t, monthly, WAF→UKC"): cargo-programme certainty without operating ships.\n- **Time charter**: the charterer hires the ship for a period, pays **hire per day** plus ALL voyage costs (bunkers, ports, canals), and directs her commercially. Full flexibility, full exposure: the demurrage module dissects it.\n- **Bareboat (demise)**: the charterer takes the ship, crews and operates it. Financing structure more than a trading tool.\n\nThe chart below arranges them by who carries which cost and risk, the single most-tested distinction in chartering interviews.`,
      visual: 'charter-types',
    },
    {
      id: 'market-research',
      title: 'Market research: reading the freight market',
      body: `Freight is a traded market with its own supply and demand.\n\nOn the **demand side** sit cargo volumes, driven by OPEC quotas, refinery runs and arbitrage flows, multiplied by distance, because the market's true unit is the **tonne-mile**. A closed canal or a shifted arbitrage, West African crude going to Asia instead of Europe, tightens ships without a single extra barrel being produced. On the **supply side** sits the fleet: newbuilding deliveries, scrapping, ships absorbed by floating storage or by sanctioned trades, and above all the **position lists**, which say which ships open where and when. That local supply is what actually prices your cargo.\n\nBetween the two sit the **indices**, meaning the Baltic Exchange assessments (TD3C, TD20, TC2 and the rest), broker reports and fixture lists, because yesterday's fixtures are today's negotiation anchors. And beyond them is the forward market: **FFAs**, freight forward agreements, price future months and let owners and charterers hedge freight like any other commodity leg, which ties this course straight back to the futures machinery of the commodity lectures.\n\nThe practical output of research is simple: before quoting, know **the last done** (comparable fixture), **the list** (how many ships CAN do your dates), and the direction (is the list shortening?).\n\nSwitch the destination of the same West African cargo below and watch ship demand jump without a single extra barrel being produced. Then read the position list on the right: two of those four ships are not in your market at all: one opens on the wrong side of an ocean, one opens after your cancelling date. A ship that cannot make the laycan is not supply, however good she looks.`,
      visual: 'freight-market-research',
    },
    {
      id: 'quoting',
      title: 'Quoting cargoes and vessels',
      body: `The market speaks in compressed, standardised messages:\n\n**A cargo quote (charterer's order):**\n\n> *80,000 t ± 5% MOLCO crude oil · Bonny → UKC-Med, orders · laycan 12–14 March · WS guide, 2.5% total commission · charterer XYZ*\n\nEvery element is negotiable and every element is information: the **tolerance** (MOLCO, more or less charterer's option, vs MOLOO, owner's option), the **laycan** (the 3-day window the ship must tender within), the range of discharge options, the commission.\n\n**A vessel quote (owner's position):**\n\n> *M/T Meridian · 105,000 dwt, 2019, double hull · open Rotterdam 8 March · last 3 cargoes: crude/crude/fuel oil · approvals: Shell, BP, Total · owners ABC*\n\nThe **open position** (where and when she comes free), the **last cargoes** (contamination risk for the next one), and the approvals (which oil majors' vetting she has passed) decide whether she is even a candidate before price is discussed.\n\nClick through both messages below. Each token commits you to something *and* tells you something. And a ship that is not a candidate cannot be made into one by a good WS level.`,
      visual: 'quote-anatomy',
    },
    {
      id: 'shipbroker',
      title: 'The role of the shipbroker: and networking',
      body: `Almost every tanker fixture passes through **competitive shipbrokers**, the market-makers of freight.\n\n**What they do** is circulate orders and positions, filter candidates on approvals, size and dates, carry the negotiation between principals, draft the fixture recap, and follow the voyage's claims afterwards. A good broker earns their commission twice over in the demurrage file. **What they cost** is typically 1.25% of freight per broker, paid by the owner, plus any address commission the charterer takes for itself: that is the 2.5% total in the quote above.\n\n**What they really sell is information.** A broker sees the whole market's flow while a principal sees only their own, so the broker's read on what the last comparable cargo paid, and on who is quietly working what, IS the market data.\n\nHence **networking** is not a soft skill here, it is infrastructure: the tanker market is a few thousand people worldwide, reputations persist for decades, and a principal known to honour their word "on subs" gets shown ships and cargoes a difficult one never sees. Your name is your credit line.`,
      visual: 'broker-network',
    },
  ],
}

export default topic
