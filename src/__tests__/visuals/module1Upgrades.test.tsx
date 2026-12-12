import { render, fireEvent, screen } from '@testing-library/react'
import NetworkExplosion from '@/visuals/NetworkExplosion'
import UnhedgeableMarkets from '@/visuals/UnhedgeableMarkets'
import CbotTimeline from '@/visuals/CbotTimeline'
import VolumeOiFlow from '@/visuals/VolumeOiFlow'
import TradeWorkflow from '@/visuals/TradeWorkflow'
import PhysicalFlow from '@/visuals/PhysicalFlow'
import RollingOiWave, { oiAt, priceAt, rolledLongAt } from '@/visuals/RollingOiWave'

test('RollingOiWave: real-year replay — the OI wave rolls and prices pull to the front', () => {
  // The OI model: the front carries ~50% of a ~126k board
  const start = oiAt(0)
  expect(Math.round(start[0])).toBe(63) // F, the front
  expect(Math.round(start[1])).toBe(32) // H
  const midRoll = oiAt(1.9) // deep in F's roll window
  expect(midRoll[1]).toBeGreaterThan(midRoll[0]) // H has taken the crowd
  const after = oiAt(2.5) // F expired: H is the new front
  expect(after[0]).toBe(0)
  expect(Math.round(after[1])).toBe(66)
  // The price model: winter backwardation (deferreds under the nearby)…
  expect(priceAt(0, 0)).toBe(4820)
  expect(priceAt(0, 5)).toBeLessThan(priceAt(0, 0))
  // …and the pull to spot: F converges onto the front path as it expires
  expect(priceAt(1.9, 0)).toBeGreaterThan(priceAt(0, 0))
  // …then the autumn flip: X trades ABOVE the front path — contango
  expect(priceAt(11.5, 5)).toBeGreaterThan(4425)
  // The rolled long: flat at entry; in the backwardated winter the roll
  // yield is POSITIVE — the rolled long beats the front-path move
  expect(rolledLongAt(0).pnl).toBe(0)
  const atTwo = rolledLongAt(2)
  expect(atTwo.rolls).toBe(1) // F was rolled into H mid-window
  expect(atTwo.rollYield).toBeGreaterThan(0)
  expect(atTwo.pnl).toBe(atTwo.marketMove + atTwo.rollYield)
  expect(rolledLongAt(12).rolls).toBe(5) // rolled all the way into X
  // The component: legend, codes, live structure chip, scrub-driven states
  const { container } = render(<RollingOiWave />)
  expect(container.textContent).toContain('F · Jan 25')
  expect(container.textContent).toContain('X · Nov 25')
  expect(container.textContent).toContain('front F')
  expect(container.textContent).toContain('BACKWARDATION')
  expect(container.textContent).toContain('OI 63k') // the front's OI in the structure chip
  expect(container.textContent).toContain('F 63k') // …and its band label in the OI panel
  expect(container.textContent).toContain('OPEN INTEREST')
  expect(container.textContent).toContain('The rolled long')
  expect(container.textContent).toContain('bought F @ 4,820')
  expect(container.textContent).toContain('ROLL YIELD')
  fireEvent.change(screen.getByRole('slider', { name: 'Timeline (months)' }), { target: { value: '1.9' } })
  expect(container.textContent).toContain('ROLL — volume spikes, OI migrates')
  fireEvent.change(screen.getByRole('slider', { name: 'Timeline (months)' }), { target: { value: '2.5' } })
  expect(container.textContent).toContain('✕')
  expect(container.textContent).toContain('front H')
  fireEvent.change(screen.getByRole('slider', { name: 'Timeline (months)' }), { target: { value: '11.5' } })
  expect(container.textContent).toContain('CONTANGO')
})

test('VolumeOiFlow: opening creates OI, changing hands only creates volume', () => {
  const { container } = render(<VolumeOiFlow />)
  // Trade 1: A buys, B sells → volume 1, OI 1, both sides positioned
  fireEvent.click(screen.getByRole('button', { name: /A buys, B sells/ }))
  expect(container.textContent).toContain('+1 — both sides OPENED')
  expect(container.textContent).toContain('LONG 1')
  expect(container.textContent).toContain('SHORT 1')
  // Trade 2: A passes the lot to C → volume 2, OI unchanged
  fireEvent.click(screen.getByRole('button', { name: /A passes its lot to C/ }))
  expect(container.textContent).toContain('unchanged — it changed hands')
  expect(container.textContent).toContain('still short')
  const text = container.textContent ?? ''
  // The counters read volume 2, OI 1
  expect(text).toContain('Volume (today)2')
  expect(text).toContain('Open interest1')
})
import OrderBook from '@/visuals/OrderBook'
import ParcelJourney from '@/visuals/ParcelJourney'
import MarketBenefits from '@/visuals/MarketBenefits'
import MarginSimulator from '@/visuals/MarginSimulator'
import RollYield from '@/visuals/RollYield'
import BackwardationChart from '@/visuals/BackwardationChart'
import DeskOrganisation from '@/visuals/DeskOrganisation'
import StuScatter from '@/visuals/StuScatter'
import CropCalendar from '@/visuals/CropCalendar'
import { modules } from '@/content'
import TraderPillars from '@/visuals/TraderPillars'
import EveryoneIsATrader from '@/visuals/EveryoneIsATrader'
import PtbfInvention from '@/visuals/PtbfInvention'
import WarrantLifecycle from '@/visuals/WarrantLifecycle'

test('NetworkExplosion: quadratic bilateral links collapse to linear with the exchange', () => {
  const { container } = render(<NetworkExplosion />)
  // 14 participants → 7×7 = 49 bilateral links
  expect(container.textContent).toContain('49')
  fireEvent.click(screen.getByRole('button', { name: /One exchange/ }))
  expect(container.textContent).toContain('14')
  expect(container.textContent).toContain('one public price')
})

test('UnhedgeableMarkets: olive oil deep case plus rice, pepper and the onion experiment', () => {
  const { container } = render(<UnhedgeableMarkets />)
  // The olive-oil chart with its swing annotation
  expect(container.textContent).toContain('Extra-virgin olive oil')
  expect(container.textContent).toContain('×4.7 top-to-bottom in five years')
  // Even the best buyer could not do much: the two failed defences
  expect(container.textContent).toContain('tanks hold ~1 month of supply')
  // The three mini-cases
  expect(container.textContent).toContain('Rice · world price')
  expect(container.textContent).toContain('Vietnamese pepper')
  expect(container.textContent).toContain('after the ban')
  // The four no-exchange problems are still on the slide
  expect(container.textContent).toContain('No buyer of last resort')
  expect(container.textContent).toContain('suppliers walk away')
})

test('CbotTimeline: the chronology runs from harvest chaos to the modern clearing house', () => {
  const { container } = render(<CbotTimeline />)
  ;['1840s', '1848', '1850s', '1865', '1925', 'Today'].forEach(y =>
    expect(container.textContent).toContain(y))
  // Each invention is tagged with the problem it solves
  expect(container.textContent).toContain('reference price')
  expect(container.textContent).toContain('protection in advance')
  expect(container.textContent).toContain('no counterparty risk')
  expect(container.textContent).toContain('82 merchants')
  expect(container.textContent).toContain('CME · ICE · LME')
})

test('OrderBook: a large market order walks the book; an unmarketable limit rests', () => {
  const { container } = render(<OrderBook />)
  // Market buy 15 lots: 10 @ 4,805 + 5 @ 4,810 → avg $4,807, walked to $4,810
  fireEvent.change(screen.getByRole('spinbutton', { name: 'Order lots' }), { target: { value: '15' } })
  fireEvent.click(screen.getByRole('button', { name: 'Submit order' }))
  expect(container.textContent).toContain('Filled 15 lots at avg $4,807')
  expect(container.textContent).toContain('WALKED the book to $4,810')
  // Limit buy below the market rests
  fireEvent.click(screen.getByRole('button', { name: 'limit' }))
  fireEvent.change(screen.getByRole('spinbutton', { name: 'Limit price' }), { target: { value: '4790' } })
  fireEvent.click(screen.getByRole('button', { name: 'Submit order' }))
  expect(container.textContent).toContain('REST in the book at $4,790')
})

test('ParcelJourney: risk tiles flip as the parcel moves down the chain', () => {
  const { container } = render(<ParcelJourney />)
  // Farmer: both risks, no hedge access
  expect(container.textContent).toContain('FLAT AT RISK')
  expect(container.textContent).toContain('DIFF AT RISK')
  // Two hops → Exporter: flat covered, diff at risk, origination margin
  fireEvent.click(screen.getByRole('button', { name: /Pass the parcel/ }))
  fireEvent.click(screen.getByRole('button', { name: /Pass the parcel/ }))
  expect(container.textContent).toContain('Exporter · Ho Chi Minh City')
  expect(container.textContent).toContain('FLAT covered')
  expect(container.textContent).toContain('origination margin')
})

test('ParcelJourney: the exporter carries FX risk — a weaker dollar flips the margin', () => {
  const { container } = render(<ParcelJourney />)
  fireEvent.click(screen.getByRole('button', { name: /Pass the parcel/ }))
  fireEvent.click(screen.getByRole('button', { name: /Pass the parcel/ }))
  // Exporter shows the FX tile and the mini-simulator at the entry rate
  expect(container.textContent).toContain('FX AT RISK')
  expect(container.textContent).toContain('+$26/t')
  // USD weakens to 25,000: cost 120.2m/25,000 = $4,808/t → margin −$68/t, parcel −$6,800
  fireEvent.change(screen.getByRole('slider', { name: 'USD/VND exchange rate' }), { target: { value: '25000' } })
  expect(container.textContent).toContain('−$68/t')
  expect(container.textContent).toContain('−$6,800')
})

test('MarketBenefits: fixing the two lows beats the cheapest outright day by $210/t', () => {
  const { container } = render(<MarketBenefits />)
  // Nothing computed until both legs are fixed
  expect(container.textContent).toContain('Pick one month for each leg')
  // Futures low: May 4,250 · diff low: Nov −80 → 4,170, vs best outright 4,380 (May)
  fireEvent.click(screen.getByRole('button', { name: 'Fix the FUTURES leg in…: May' }))
  fireEvent.click(screen.getByRole('button', { name: 'Fix the DIFFERENTIAL leg in…: Nov' }))
  expect(container.textContent).toContain('= $4,170/t')
  expect(container.textContent).toContain('$210/t BELOW')
  // Same-day fixing = an outright purchase
  fireEvent.click(screen.getByRole('button', { name: 'Fix the DIFFERENTIAL leg in…: May' }))
  expect(container.textContent).toContain('outright purchase')
})

test('MarginSimulator: a funded call is not a liquidation — the first UNMET one is', () => {
  const { container } = render(<MarginSimulator />)
  // Day 1: 4,500 → 4,900 = −$40,000 — the call is FUNDED, position lives
  fireEvent.change(screen.getByRole('spinbutton', { name: 'Day 1 settlement' }), { target: { value: '4900' } })
  fireEvent.click(screen.getByRole('button', { name: 'Fix Day 1 settle' }))
  expect(container.textContent).toContain('call funded')
  expect(container.textContent).not.toContain('FORCED OUT')
  // Day 2: another −$30,000 blows through the $60,000 line — call UNMET → closed
  fireEvent.change(screen.getByRole('spinbutton', { name: 'Day 2 settlement' }), { target: { value: '5200' } })
  fireEvent.click(screen.getByRole('button', { name: 'Fix Day 2 settle' }))
  const text = container.textContent ?? ''
  expect(text).toContain('call UNMET')
  expect(text).toContain('FORCED OUT')
  expect(text).toContain('the call goes UNMET')
  expect(text).toContain('the funding did')
})

test('RollYield: contango taxes the long and pays the short', () => {
  const { container } = render(<RollYield />)
  const text = container.textContent ?? ''
  // Default: LONG in 0.6%/month contango → (1/1.006)^12 − 1 = −6.9%
  expect(text).toContain('-6.9')
  expect(text).toContain('CONTANGO × LONG')
  expect(text).toContain('Spot never moved')
  // Flip to SHORT: same curve, +7.4% — the rule of thumb made visible
  fireEvent.click(screen.getByRole('button', { name: 'SHORT futures' }))
  expect(container.textContent).toContain('+7.4')
  expect(container.textContent).toContain('CONTANGO × SHORT')
  expect(container.textContent).toContain('backwardation favours the LONG')
})

test('BackwardationChart: $60 spot, priced points and the three illustrated causes', () => {
  const { container } = render(<BackwardationChart />)
  const text = container.textContent ?? ''
  expect(text).toContain('SPOT $60.00')
  expect(text).toContain('shortage premium')
  expect(text).toContain('Supply shortage')
  expect(text).toContain('Seasonal demand peak')
  expect(text).toContain('Inventory drawdown')
})

test('DeskOrganisation: three offices, the trade lifecycle and the Barings lesson', () => {
  const { container } = render(<DeskOrganisation />)
  const text = container.textContent ?? ''
  expect(text).toContain('FRONT OFFICE')
  expect(text).toContain('MIDDLE OFFICE')
  expect(text).toContain('BACK OFFICE')
  expect(text).toContain('Owns the P&L')
  expect(text).toContain('Owns the limits & the marks')
  expect(text).toContain('through the back office')
  expect(text).toContain('Barings, 1995')
  expect(text).toContain('account 88888')
})

test('StuScatter: the real 12.4% STU lands in the convexity zone', () => {
  const { container } = render(<StuScatter />)
  const text = container.textContent ?? ''
  expect(text).toContain('12.4')
  expect(text).toContain('274')
  expect(text).toContain('multiplicative')
})

test('CropCalendar and WarrantLifecycle render their content', () => {
  const cal = render(<CropCalendar />)
  // Coffee is the default wheel
  expect(cal.container.textContent).toContain('Vietnam')
  expect(cal.container.textContent).toContain('harvest')
  // The toggle switches to other crops' calendars
  fireEvent.click(screen.getByRole('button', { name: 'Corn' }))
  expect(cal.container.textContent).toContain('safrinha')
  expect(cal.container.textContent).not.toContain('Vietnam')
  fireEvent.click(screen.getByRole('button', { name: 'Orange juice' }))
  expect(cal.container.textContent).toContain('Florida')
  fireEvent.click(screen.getByRole('button', { name: 'Coffee' }))
  expect(cal.container.textContent).toContain('Vietnam')
  const wl = render(<WarrantLifecycle />)
  expect(wl.container.textContent).toContain('Warrant')
  expect(wl.container.textContent).toContain('fungible')
})

test('TradeWorkflow: one trade travels through all four departments in order', () => {
  const { container } = render(<TradeWorkflow />)
  // The swimlanes — including the execution/logistics desk
  ;['FRONT OFFICE', 'OPERATIONS / LOGISTICS', 'MIDDLE OFFICE', 'BACK OFFICE', 'TREASURY', 'BROKER / EXCHANGE'].forEach(l =>
    expect(container.textContent).toContain(l))
  // Step 1: the deal is done at the word, on the front-office lane
  expect(container.textContent).toContain('Deal done')
  expect(container.textContent).toContain('step 1/8')
  // Walk to deal capture (step 3): middle office + limits
  fireEvent.click(screen.getByRole('button', { name: 'Next →' }))
  fireEvent.click(screen.getByRole('button', { name: 'Next →' }))
  expect(container.textContent).toContain('Deal capture & limits')
  expect(container.textContent).toContain('unbooked trade is invisible risk')
  // Jump to treasury (step 5): margin & financing
  fireEvent.click(screen.getByRole('button', { name: 'Next →' }))
  fireEvent.click(screen.getByRole('button', { name: 'Next →' }))
  expect(container.textContent).toContain('Margin & financing')
  // Step 6: operations turns the contract into a moving cargo
  fireEvent.click(screen.getByRole('button', { name: 'Next →' }))
  expect(container.textContent).toContain('Physical execution')
  expect(container.textContent).toContain('vessel space HCM → Antwerp')
  // …and to the end: the P&L report, with the controls takeaway
  fireEvent.click(screen.getByRole('button', { name: 'Next →' }))
  fireEvent.click(screen.getByRole('button', { name: 'Next →' }))
  expect(container.textContent).toContain('P&L & position report')
  expect(screen.getByRole('button', { name: 'Next →' })).toBeDisabled()
})

test('PhysicalFlow: goods forward, documents forward, money back — with owners', () => {
  const { container } = render(<PhysicalFlow />)
  // The four parties, supplier to customer
  ;['SUPPLIER', 'TRADING HOUSE', 'WAREHOUSE', 'CUSTOMER'].forEach(n =>
    expect(container.textContent).toContain(n))
  expect(container.textContent).toContain('Dak Lak')
  expect(container.textContent).toContain('Roaster · Hamburg')
  // The three flows with their cargo
  expect(container.textContent).toContain('container · vessel HCM → Antwerp')
  expect(container.textContent).toContain('B/L · quality & phyto certificates')
  expect(container.textContent).toContain('against documents (LC or CAD)')
  // Focusing a flow names the office that owns it
  fireEvent.click(screen.getByRole('button', { name: 'Show cash flow' }))
  expect(container.textContent).toContain('moved by TREASURY')
  fireEvent.click(screen.getByRole('button', { name: 'Show docs flow' }))
  expect(container.textContent).toContain('the paper IS the trade')
})

test('TraderPillars: three aspects, each opening its own detail', () => {
  const { container } = render(<TraderPillars />)
  expect(container.textContent).toContain('Commercial')
  expect(container.textContent).toContain('Logistics')
  expect(container.textContent).toContain('Financial')
  // Commercial detail is open by default; clicking a satellite swaps it
  expect(container.textContent).toContain('buy it and sell it at a margin')
  fireEvent.click(screen.getByText('Financial'))
  expect(container.textContent).toContain('will I be paid')
  expect(container.textContent).toContain('Treasury, trade finance, credit & risk')
})

test('EveryoneIsATrader: every link in the chain renders — no missing risk entry', () => {
  // Regression: the Producer listed a "weather" risk that had no dictionary
  // entry, so selecting it crashed the page. Walk EVERY link and every one of
  // its risk chips; any unknown key would throw here.
  const { container } = render(<EveryoneIsATrader />)
  for (const name of ['Producer', 'Commodity trader', 'Factory', 'Supermarket', 'Consumer']) {
    fireEvent.click(screen.getByText(name))
    expect(container.textContent).toContain(name)
    const chips = screen.queryAllByRole('button').filter(b => /risk$/.test(b.textContent ?? ''))
    for (const chip of chips) {
      fireEvent.click(chip)
      expect(container.textContent).toContain('Managed by:')
    }
  }
  // The producer's weather risk now has real content
  fireEvent.click(screen.getByText('Producer'))
  fireEvent.click(screen.getByRole('button', { name: 'Weather / production risk' }))
  expect(container.textContent).toContain('risk on the VOLUME')
  // The consumer carries none — and the panel simply disappears
  fireEvent.click(screen.getByText('Consumer'))
  expect(container.textContent).toContain('carrying none of these')
  expect(container.textContent).not.toContain('Managed by:')
})

test('EveryoneIsATrader: the supermarket and the factory carry the trader’s risks', () => {
  const { container } = render(<EveryoneIsATrader />)
  // Trade house selected by default, with the full risk basket
  expect(container.textContent).toContain('Counterparty risk')
  fireEvent.click(screen.getByText('Supermarket'))
  expect(container.textContent).toContain('GIANT trader')
  fireEvent.click(screen.getByText('Factory'))
  expect(container.textContent).toContain('A trader too')
  // Risk chips explain how each is managed
  fireEvent.click(screen.getByRole('button', { name: 'Quality risk' }))
  expect(container.textContent).toContain('Pre-shipment inspection')
})

test('PtbfInvention: six steps ending on the flat→differential conversion', () => {
  const { container } = render(<PtbfInvention />)
  expect(container.textContent).toContain('step 1/6')
  expect(container.textContent).toContain('The final consumer buys SPOT')
  const next = screen.getByRole('button', { name: 'Next →' })
  fireEvent.click(next); fireEvent.click(next)
  expect(container.textContent).toContain('counterparty trap')
  fireEvent.click(next); fireEvent.click(next)
  expect(container.textContent).toContain('Price To Be Fixed')
  fireEvent.click(next)
  expect(container.textContent).toContain('step 6/6')
  expect(container.textContent).toContain('flat-price risk in')
})

test('Module 1 opens on the introduction, and the taught part still runs exactly 3 hours', () => {
  const m1 = modules[0]
  expect(m1.topics[0].id).toBe('00-introduction')
  const intro = m1.topics[0]
  const ids = intro.sections?.map(s => s.id) ?? []
  // 'the-other-end' was cut; the topic keeps its 15 minutes, which is what
  // holds the taught total at exactly three hours below.
  expect(ids).toEqual(['three-aspects', 'what-we-trade', 'inventing-ptbf'])
  expect(intro.sections?.[0].visual).toBe('trader-pillars')

  // The three-hour figure is the CLASS slot, so the guard sits on the taught
  // topics. The exercises are self-paced practice added on top of it: counted
  // in "hours of material" on the module page, not in the lecture.
  const practice = m1.topics.filter(t => t.id === '01c-panorama-exercises')
  expect(practice).toHaveLength(1)
  const taught = m1.topics.filter(t => t.id !== '01c-panorama-exercises')
    .reduce((s, t) => s + t.estimatedMinutes, 0)
  expect(taught).toBe(180)
  expect(practice[0].estimatedMinutes).toBe(25)
})

test('RollingOiWave: the rolled long reconciles — entry, roll log and P&L identity', () => {
  // At +2.3 months the position has rolled ONCE: F was sold and H bought.
  const rl = rolledLongAt(2.3)
  expect(rl.entry).toBe(4820)
  expect(rl.rolls).toBe(1)

  const roll = rl.legs[0]
  expect(roll.from).toBe('F')
  expect(roll.to).toBe('H')
  // The roll is executed mid-window, half a roll-window before F's expiry
  expect(roll.at).toBeCloseTo(1.55, 2)
  // Backwardation: the new leg is re-entered CHEAPER than the one sold
  expect(roll.gap).toBeGreaterThan(0)
  expect(roll.sold - roll.bought).toBe(roll.gap)

  // The naive read — (price of the contract now held − original entry) — is
  // NOT the P&L: it ignores the roll gap. This is the discrepancy the
  // instructor spotted, and the roll log is what explains it.
  const holdingNow = priceAt(2.3, rl.holding)
  const naive = (holdingNow - rl.entry) * 10
  expect(rl.pnl).toBe(naive + roll.gap * 10)

  // …and the panel's own decomposition always ties out.
  expect(rl.pnl).toBe(rl.marketMove + rl.rollYield)
})

test('RollingOiWave: the roll log is shown, with dates and both prices', () => {
  const { container } = render(<RollingOiWave />)
  fireEvent.change(screen.getByRole('slider', { name: 'Timeline (months)' }), { target: { value: '2.3' } })
  const text = container.textContent ?? ''
  expect(text).toContain('Roll log · 1 roll')
  expect(text).toContain('+1.6mo')          // when the roll happened
  expect(text).toContain('sold F 5,314')    // …and at what two prices
  expect(text).toContain('bought H 5,190')
  expect(text).toContain('CHEAPER')
  // The benchmark line names itself, so it is not read as entry-vs-holding
  expect(text).toContain('FRONT-MONTH move')
})

test('RollingOiWave: roll yield splits into a STATIC done figure and a floating next roll', () => {
  // Between two rolls the captured figure must not move at all…
  const a = rolledLongAt(2.3)
  const b = rolledLongAt(3.1)
  expect(a.rolls).toBe(1)
  expect(b.rolls).toBe(1)
  expect(b.captured).toBe(a.captured)
  // …while the pending next-roll spread does move with the curve.
  expect(b.nextSpread).not.toBe(a.nextSpread)

  // It steps up only when a roll is actually executed
  const c = rolledLongAt(3.6) // past H's roll into K
  expect(c.rolls).toBe(2)
  expect(c.captured).toBeGreaterThan(a.captured)
  expect(c.captured).toBe(c.legs.reduce((s, lg) => s + lg.gap * 10, 0))

  // done + still-converging always reconciles to the total roll advantage
  for (const t of [1, 2.3, 5, 7.5, 11]) {
    const rl = rolledLongAt(t)
    expect(rl.captured + rl.working).toBe(rl.rollYield)
  }

  // Once the curve flips to contango the NEXT roll costs the long money
  const autumn = rolledLongAt(9.5) // holding U, next X — and struct is positive
  expect(autumn.nextTo).toBe('X')
  expect(autumn.nextSpread).toBeLessThan(0)
  // …and once the position is in the last contract there is no roll left
  expect(rolledLongAt(10.5).nextSpread).toBeNull()
  expect(rolledLongAt(12).nextSpread).toBeNull()
})

test('RollingOiWave: the panel shows the done vs pending roll-yield split', () => {
  const { container } = render(<RollingOiWave />)
  fireEvent.change(screen.getByRole('slider', { name: 'Timeline (months)' }), { target: { value: '2.3' } })
  const text = container.textContent ?? ''
  expect(text).toContain('Roll yield · locked vs pending')
  expect(text).toContain('DONE · captured at 1 roll')
  expect(text).toContain('NEXT roll H→K')
  expect(text).toContain('not executed yet')
})

test('RollingOiWave: the live board lists every contract’s price as the year plays', () => {
  const { container } = render(<RollingOiWave />)
  fireEvent.change(screen.getByRole('slider', { name: 'Timeline (months)' }), { target: { value: '2.3' } })
  const text = container.textContent ?? ''
  expect(text).toContain('Live board')
  // H is the front at 2.3 and prints its level; the dead F reads as expired
  expect(text).toContain('5,456')
  expect(text).toContain('expired')
  // Deferreds are quoted against the front, which is what makes the
  // curve readable as numbers rather than only as lines
  expect(text).toContain('vs front')
  // Late in the year the board follows the collapse
  fireEvent.change(screen.getByRole('slider', { name: 'Timeline (months)' }), { target: { value: '9' } })
  expect(container.textContent).toContain('Live board')
  expect(container.textContent).not.toContain('5,456')
})

test('RollingOiWave: the arithmetic reconciles exactly — legs sum, and naive + roll gaps = total', () => {
  for (const t of [0.8, 2.3, 4.2, 6.6, 9.1, 11.4, 12]) {
    const rl = rolledLongAt(t)
    // Every leg is accounted for, and they sum to the headline P&L
    expect(rl.ledger.length).toBe(rl.rolls + 1)
    const sum = rl.ledger.reduce((s, lg) => s + lg.pnl, 0)
    expect(sum).toBe(rl.pnl)
    // Exactly one open leg while the year is running
    const open = rl.ledger.filter(lg => lg.open).length
    expect(open).toBe(t >= 12 ? 0 : 1)
    // The bridge students need: naive subtraction + the captured roll gaps
    expect(rl.naive + rl.captured).toBe(rl.pnl)
  }
})

test('RollingOiWave: the arithmetic panel can be opened and shows the reconciliation', () => {
  const { container } = render(<RollingOiWave />)
  fireEvent.change(screen.getByRole('slider', { name: 'Timeline (months)' }), { target: { value: '2.3' } })
  // Collapsed by default so the panel stays readable in class
  expect(container.textContent).toContain('Show the arithmetic')
  expect(container.textContent).not.toContain('Why the obvious subtraction is short')
  fireEvent.click(screen.getByRole('button', { name: /Show the arithmetic/ }))
  const text = container.textContent ?? ''
  expect(text).toContain('Every leg, bought → valued')
  expect(text).toContain('1. F 4,820 → 5,314')
  expect(text).toContain('2. H 5,190 → 5,456')
  expect(text).toContain('(open)')
  expect(text).toContain('sum of legs')
  expect(text).toContain('Why the obvious subtraction is short')
  expect(text).toContain('+ roll gaps captured (1)')
})

test('RollingOiWave: the panels are laid out in columns, not one thin stack', () => {
  const { container } = render(<RollingOiWave />)
  // Market board sits beside the chart, in the chart's own two-column row
  const chartRow = container.querySelector('.lg\\:grid-cols-\\[minmax\\(0\\,1fr\\)_230px\\]')
  expect(chartRow).not.toBeNull()
  expect(chartRow?.querySelector('svg')).not.toBeNull()
  expect(chartRow?.textContent).toContain('Live board')
  // …and the market column carries ONLY the board, not the P&L stack
  expect(chartRow?.textContent).not.toContain('The rolled long')

  // Below it, a two-column band: position/P&L on the left, explanations right
  const band = container.querySelector('.md\\:grid-cols-2')
  expect(band).not.toBeNull()
  const cols = band ? Array.from(band.children) : []
  expect(cols).toHaveLength(2)
  expect(cols[0].textContent).toContain('The rolled long')
  expect(cols[0].textContent).toContain('Roll yield · locked vs pending')
  expect(cols[1].textContent).toContain('Show the arithmetic')
})
