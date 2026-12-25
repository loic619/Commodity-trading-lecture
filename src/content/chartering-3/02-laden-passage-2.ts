import type { Topic } from '@/types/content'

const topic: Topic = {
  id: '02-laden-passage-2',
  title: 'Laden passage operations II: limits, risks & the paper afloat',
  type: 'lecture',
  estimatedMinutes: 40,
  sections: [
    {
      id: 'charts-limits',
      title: 'Pilot charts, IWL/INL & SECAs',
      body: `Route planning carries a regulatory and statistical layer on top of the map.\n\n**Pilot charts** are the classical monthly atlases of prevailing winds, currents, wave heights, ice and cyclone tracks, ocean by ocean. They are climatology rather than forecast, which is why a winter North Atlantic estimate carries a bigger weather margin than a summer one, and they are the starting point of every routing decision.\n\nThe **International Navigating Limits**, still widely called Institute Warranty Limits, are the geographical and seasonal boundaries inside which the ship's hull insurance holds without question: winter North Atlantic zones, ice areas, war zones. Trading outside them needs the insurers' prior agreement and an additional premium, and the CP decides who pays it. A charterer who orders the ship beyond INL without cover is buying an uninsured casualty.\n\n**SECAs**, the sulphur emission control areas covering the North Sea and Baltic, North America, the US Caribbean and the Mediterranean, force the ship onto 0.10% sulphur fuel against the global 0.50% cap. Operationally that is a fuel-changeover plan and tank segregation; commercially it is a two-fuel cost calculation the voyage estimate has to carry, because an estimate priced on VLSFO for a voyage ending deep inside a SECA is simply wrong.`,
    },
    {
      id: 'rivers-detention',
      title: 'River transits, detention & draft restriction',
      body: `**River transits** (Mississippi, Plate, Orinoco, Bonny…) concentrate every constraint of the course into one waterway: controlling depth that moves with the season, tide windows, air draft under bridges, one-way stretches and convoys, compulsory pilotage, daylight restrictions. The estimate for a river port is written in **windows**, not hours.\n\n**Draft restriction afloat.** When the declared discharge port cannot take the ship's arrival draft, the cargo must be **lightened**: part-discharge at an outer port or STS into a smaller ship, THEN the river passage. Who pays the lightering (and whose time counts) is a rider-clause question to answer at FIXING, not at the river mouth.\n\n**Detention.** Delay caused by the charterer OUTSIDE the laytime regime, waiting for orders past the notice deadline, waiting for documents, held at anchor after loading because the receiver's tanks are full before NOR could be tendered. It is claimed as **damages at the demurrage rate** (the agreed value of the ship's day), but it is a separate head of claim from demurrage: laytime hasn't started (or has been suspended), yet the ship is demonstrably being held. Operators log detention events with the same rigour as laytime: the claim dies without the timeline.`,
    },
    {
      id: 'piracy',
      title: 'Piracy & security',
      body: `High-risk areas (Gulf of Aden/Somali basin, Gulf of Guinea, and since 2023 the Red Sea missile/drone corridor) put a security overlay on the laden passage.\n\nIndustry practice for the transit itself is settled:\n\n- BMP5 hardening and citadel drills\n- reporting to naval coordination, through UKMTO and MSCHOA\n- armed guards embarked, where that is lawful\n\nOn top of it sits the routing choice. On top of that sits the routing choice: corridor transit against the long way round the Cape, a cost and risk trade the estimate has to price in days, in bunkers and in war-risk premium.\n\nThe clauses allocate both the choice and the bill. Additional war-risk premium for the transit, crew war bonuses and K&R cover are typically for charterer's account when it is the trading order that causes the exposure, and the clause also governs whether the owner may refuse the voyage order at all. The insurance interlocks with the previous section's INL logic: breach of the agreed trading area, or an undeclared high-risk-area transit, can void cover precisely when it is most needed\n\nFor the desk, security risk is another freight input: when the Red Sea closed, tonne-miles exploded and product tanker rates repriced within days: geopolitics arriving in the WS column.`,
    },
    {
      id: 'bl-loi-orders',
      title: 'Changing bills of lading, LOIs & discharge orders',
      body: `The cargo trades while it floats, so the paper has to follow it.\n\n**Changing the Bills of Lading** happens when the destination changes with the trade, when a re-sale needs a switch of shipper or consignee, or when a cargo is split into parcels. The original full set must be surrendered and replaced, because two live sets of title documents for one cargo is fraud waiting to happen. Switch B/Ls are legitimate only with all originals recovered, with owners' and P&I approval, and with no alteration of the factual statements: quantity, date, load port.\n\n**Letters of indemnity** are the workhorse of oil trading's paper lag. The B/L travels through banks more slowly than the ship sails, so receivers routinely take delivery without presenting the original bill, against a charterer's LOI that usually carries a bank counter-signature and indemnifies the owner. Standard P&I wordings, IG A, B and C, cover delivery without a B/L, delivery at a changed port, and both at once. Two facts deserve respect. The P&I club does not cover mis-delivery against an LOI, so the indemnity is only as good as its signer's credit, and an LOI is a serious unsecured exposure: desks track outstanding LOIs the way they track open credit lines.\n\n**Discharge orders** are the closing act of the declaration process from the last session: final port and berth, receivers and agents named, disport inspectors appointed, heating raised to discharge temperature and the ship's pre-arrival questionnaire answered. The laden passage ends where the loading module began, with an NOR about to be tendered, this time with the cargo, the documents and three months of accumulated clock all riding on it.`,
    },
  ],
}

export default topic
