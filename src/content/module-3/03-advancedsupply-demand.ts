import type { Topic } from '@/types/content'

const topic: Topic = {
  id: '03-advancedsupply-demand',
  title: 'Advanced S&D modeling',
  type: 'lecture',
  estimatedMinutes: 45,
  sections: [
    {
      id: 'building-a-model',
      title: 'Building an S&D model',
      body: `A commodity S&D model is a structured forecast of supply and demand variables to estimate the ending stocks balance and derive a price view.\n\nStandard structure (annual, crop year basis):\n\n| Supply | Use |\n|--------|--------|\n| Opening stocks | Consumption |\n| Production | Exports |\n| Imports | · |\n| **Total supply** | **Total use** |\n\nThe forecast output is the residual:\n\n> **Ending stocks = Total supply − (Consumption + Exports)**\n\n(Beware the classic accounting trap: if you put ending stocks *inside* "total demand", then supply − demand ≡ 0 by construction and the identity tells you nothing. Ending stocks are the balancing item, not a demand.)\n\nThe model's value lies not in the number, it's in the **scenario analysis**: what if Brazil production is down 5%? What if Chinese demand grows faster than expected? Each scenario propagates straight through the identity into ending stocks, then into the stocks-to-use ratio, and from there into your price view.`,
    },
    {
      id: 'stocks-to-use',
      title: 'Stocks-to-use: from a balance to a price view',
      body: `That last step deserves a screen of its own, because it is where a modelling exercise turns into a trading argument.\n\n**Stocks-to-use** is the ending stocks divided by total use: the share of a year's consumption still sitting in store. It is the one output of the balance that compares across years, across origins and across commodities. On its own, 20.9 million bags means nothing; 12.4% of a year's consumption means the world is holding about six and a half weeks of coffee, and that is a sentence a trader can act on.\n\nThe relationship with price is **not a straight line**, and that is the whole point of the chart. Each point of stocks-to-use you lose costs more than the one before it, because the last tonnes in store are the ones everybody wants at the same time. Above roughly 25% the market is ample and price barely answers the balance at all. Below 15% the curve bends hard, and a small change in the residual you calculated on the previous screen produces a large change in price.\n\nDrag the slider and watch two things, not one. The implied price moves, which is what everybody looks at. But the **uncertainty band widens with it**, from around 12% when stocks are comfortable to 25% when they are tight. Read that honestly: your price view gets less precise exactly where it matters most. A model that hands you a confident number at 11% stocks-to-use is flattering you.\n\nCoffee sits at 12.4% here, which is the balance from the previous screen, and it is where the next section's scenario begins.`,
      visual: 'stu-scatter',
    },
    {
      id: 'scenario-lab',
      title: 'Scenario lab: shock the balance',
      body: `Run the classic scenario on the real 2024/25 balance from the panorama module (beginning stocks 14.1, production 174.9, consumption 168.1, ending stocks 20.9 M bags, STU 12.4%):\n\n**"Brazil −5%"** (a modest frost, by historical standards):\n\n| | Baseline | Scenario |\n|---|---|---|\n| Brazil production | 66.4 | 63.1 (−3.3) |\n| World production | 174.9 | 171.6 |\n| Ending stocks | 20.9 | **17.6** |\n| STU | 12.4% | **10.5%** |\n\nA 5% problem in one origin removes **two points of STU** from a market already at the bottom of the curve, deep in the convexity zone where historical price responses run to double digits. (The 1975 Brazilian frost, a far bigger shock, tripled prices in a year; 2021's frost added ~70% in six months.)\n\nUse the lab below to build your own scenarios, stack a Vietnam drought on top, or relieve the market with a demand slowdown, and watch the residual do the work. The discipline to internalise: **the model doesn't output a price; it outputs a stocks number whose *historical analogue* is your price argument.**`,
      visual: 'sd-scenario',
    },
    {
      id: 'trader-2',
      title: 'Trader 2.0: data & technology',
      body: `The next generation of commodity traders uses data to anticipate S&D shifts before they appear in official reports:\n- **Satellite imagery:** Crop condition monitoring (NDVI index), deforestation detection, inventory levels at ports/silos from space.\n- **AIS (Automatic Identification System):** real-time vessel tracking, count ships loading at origin ports to infer export flow before official customs data.\n- **Weather modeling:** ENSO (El Niño/La Niña) cycle prediction 6–12 months forward to anticipate drought or flood conditions in key origins.\n- **Alternative data:** social media crop reports from local farmers, drone imagery, IoT sensors in warehouses.\n\nData gives an edge in three areas: anticipating supply disruptions, measuring demand inflections, and identifying operational risks.`,
    },
    {
      id: 'operational-risk',
      title: 'Operational risk in the data age',
      body: `Beyond price risk, Trader 2.0 uses data to manage:\n- **Counterparty risk:** Credit default models using public financials + payment behavior + trade exposure.\n- **Non-execution risk:** probability that a supplier fails to deliver. Indicators: past performance, local liquidity stress, currency moves at origin.\n- **Logistics risk:** congestion signals at ports (AIS dwell times), labor disputes, customs processing times.\n\nThe challenge: **data quality and interpretation**. Bad data acted on confidently is worse than no data. The trader's role evolves from pure relationship-based deal making to data-informed commercial judgment.`,
    },
  ],
}

export default topic
