import type { Topic } from '@/types/content'

const topic: Topic = {
  id: '00-introduction',
  title: 'Introduction: what a commodity trader actually does',
  type: 'lecture',
  estimatedMinutes: 15,
  sections: [
    {
      id: 'three-aspects',
      title: 'Key aspects of a commodity trader',
      body: `Before any market theory, understand the job. Every commodity trade, a bag of coffee or a VLCC of crude, has to clear three aspects at once.\n\nThe **commercial** one asks whether you can buy it and sell it at a margin. That means finding the counterparties, negotiating the price *form* rather than only the number, reading supply and demand, and choosing which risk you intend to keep. The **logistical** one asks whether you can actually move it, on spec and on time, through freight, quality, documents and timing, because the goods have to travel physically from where they are grown to where they are consumed. The **financial** one asks whether you can fund it and whether you will be paid: the cargo is paid for months before the customer pays you, the hedge eats margin cash daily, and the counterparty must still be solvent on the day of delivery.\n\nThe three are not a sequence, they are a **simultaneous test**: a brilliant price on a cargo that cannot ship, or that ships and is never paid for, is not a good trade. Click each aspect below to see what sits inside it and which desk owns it.\n\n*(You will meet the same hub-and-spoke shape again in a few sections, for the three functions of an exchange. The market is built to serve exactly this job.)*`,
      visual: 'trader-pillars',
    },
    {
      id: 'what-we-trade',
      title: 'What do we trade? Risks and paper',
      body: `A common misconception: that a trader's product is *coffee*, or *crude*. It is not. The goods pass through; what the trader actually takes on, prices, and manages is a **basket of risks**, and the paper that transfers them.\n\nThe risks you carry the moment you own a cargo:\n\n- **Price (flat) risk**: the value of what you own moves while you hold it\n- **Counterparty risk**: your buyer or seller fails to perform, especially once the price has moved against them\n- **Logistic risk**: delays, vessels, congestion, strikes, a closed canal\n- **Quality risk**: what arrives does not match the contract spec\n- **Financing / liquidity risk**: you pay months before you are paid, and the hedge drinks cash daily\n- **Currency risk**: you buy in one currency and sell in another\n- **Political & regulatory risk**: export bans, tariffs, sanctions, new compliance regimes\n\nNow the point that reframes the whole industry: fundamentally, anyone sitting between the original producer and the final consumer is a trader. A supermarket is a giant trader. It buys enormous volumes forward, warehouses them and resells at a posted price. A factory is a trader too: it buys raw material, holds it, transforms it and sells the output. Neither calls itself one, but both buy, hold and sell, and both carry most of the basket above.\n\nWalk the chain below and compare the risk baskets. The similarity is the surprise. And it sets up the one real difference, in the next section.`,
      visual: 'everyone-is-a-trader',
    },
    {
      id: 'inventing-ptbf',
      title: 'The one real difference: how we manage price risk',
      body: `If the supermarket and the factory carry nearly the same risks, what makes a *commodity* trader different? One line of the basket: how the price risk is managed. Follow the logic from the shelf backwards. It ends somewhere specific.\n\n**Start with the final consumer.** They buy **spot**: the goods must physically be on the shelf, with a known purchase cost, before any selling price can be displayed. And a retailer cannot reprice its shelves every day. So it negotiates **huge volumes over a long horizon at a fixed price** (six months, a year).\n\n**Their counterparty, the manufacturer,** has therefore *sold* at a flat price. Symmetry says: if you sold flat, buy flat, cover the sale with a fixed-price purchase and lock the margin.\n\n**But here come two problems.** Buy the whole year forward at a fixed price, and if the market runs up, your supplier is committed to deliver far below the market: the incentive to default becomes enormous. You did not remove risk, you **converted price risk into counterparty risk**.\n\nSo the best strategy is to split the two decisions: buy now, *secure the volume*, but fix the price later, preferably at the last minute, when the exposure is short and performance stays rational for both sides.\n\nHow do you fix a price later? You dismantle it into two components: a **floating reference price** that anyone can observe and that moves every day, plus a **fixed premium or discount** against that reference for this specific coffee (origin, quality, port, timing). Sign the differential today; fix the reference leg later.\n\nAnd bingo. You have just invented the PTBF contract: Price To Be Fixed. Nobody designed it in a committee; it falls out of the constraints. Step through the derivation below.`,
      visual: 'ptbf-invention',
    },
  ],
}

export default topic
