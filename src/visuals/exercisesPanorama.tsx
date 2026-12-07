'use client'

import Exercise, { type ExerciseSpec } from './exerciseEngine'
import { FigSizing, FigMargin, FigCarry, FigBalance, FigBook } from './exerciseFigures'

// Five exercises built from the questions the panorama checkpoint asks as
// multiple choice. Same concepts, but the student has to PRODUCE the figure
// instead of recognising it among four — which is the difference between
// knowing that variation margin exists and knowing it costs you $11,000.
//
// Every number below was computed, not estimated; the workings in each step
// reproduce the arithmetic so a student can audit their own.

// ── 1. Lot sizes don't divide your cargo ──────────────────────────────────
const SIZING: ExerciseSpec = {
  Figure: FigSizing,
  eyebrow: 'Exercise · Size the hedge',
  minutes: 4,
  scenario:
    'You have bought 737 tonnes of Vietnamese Robusta, FOB Ho Chi Minh, to be priced later. The flat-price risk is yours until you hedge it, and you intend to sell London Robusta futures against the lot this morning.',
  given: [
    { k: 'Physical position', v: '737 t, long' },
    { k: 'ICE-EU Robusta lot', v: '10 t' },
    { k: 'London futures', v: '$4,280/t' },
  ],
  steps: [
    {
      id: 'lots', kind: 'number', unit: 'lots', answer: 74, tol: 0,
      prompt: 'Futures come in whole lots. Rounding to the nearest one, how many lots do you sell?',
      hint: '737 ÷ 10 = 73.7. You cannot sell seven tenths of a lot, and the question says nearest.',
      working: '737 ÷ 10 = 73.7 lots, which rounds to 74. There is no fractional lot: the exchange trades integers, and that is the whole source of what follows.',
    },
    {
      id: 'gap', kind: 'number', unit: 'tonnes', answer: 3, tol: 0,
      prompt: 'Those 74 lots cover how many tonnes more than you actually own?',
      hint: 'Convert the lots back into tonnes and compare with the physical.',
      working: '74 lots × 10 t = 740 t of futures against 737 t of coffee. You are short 3 tonnes more than you are long — a small OVER-hedge.',
    },
    {
      id: 'pnl', kind: 'number', unit: '$', answer: 360, tol: 0,
      prompt: 'London rallies $120/t — from $4,280 to $4,400 — before you price the physical. What does that 3-tonne overshoot cost you?',
      hint: 'The 737 t nets out — physical gain against futures loss. Only the extra 3 t has nothing on the other side.',
      working: '3 t × $120/t = $360, a loss. The hedged 737 t nets to nothing by construction: the coffee gains exactly what the futures lose. The overshoot is naked, and in a rally a naked short loses.',
    },
    {
      id: 'name', kind: 'choice',
      prompt: 'What is that 3-tonne overshoot, properly named?',
      options: [
        'Basis risk — the physical and the futures did not move together',
        'An outright short position, taken by accident',
        'Rounding error, immaterial by definition',
        'A margin requirement',
      ],
      correctIndex: 1,
      hint: 'Ask what you would have to do to get rid of it, and what it is exposed to.',
      working: 'It is a speculative short of 3 tonnes. Tiny here — but the same arithmetic on 73,700 t leaves 300 t naked, and nobody decided to take it. Basis risk is a different animal: that is the physical and the futures failing to move together, which happens on the hedged tonnage too.',
    },
  ],
  takeaway:
    'A hedge ratio is not a hedge until it is rounded to whole lots, and the rounding is a position someone owns. Decide deliberately whether to round up (slightly short) or down (slightly long) — do not let the calculator decide for you.',
}

// ── 2. The hedge is right and the cash still leaves ───────────────────────
const MARGIN: ExerciseSpec = {
  Figure: FigMargin,
  eyebrow: 'Exercise · Walk the margin',
  minutes: 5,
  scenario:
    'You are short 10 lots of London Robusta — 100 tonnes — sold at $4,500/t against coffee you own. The hedge is correct and you intend to keep it. The market then does this over three days.',
  given: [
    { k: 'Position', v: 'short 10 lots = 100 t at $4,500/t' },
    { k: 'Settlement, day 1', v: '$4,590/t' },
    { k: 'Settlement, day 2', v: '$4,520/t' },
    { k: 'Settlement, day 3', v: '$4,610/t' },
  ],
  steps: [
    {
      id: 'd1', kind: 'number', unit: '$', answer: 9000, tol: 0,
      prompt: 'How much cash leaves your account at the day-1 settlement?',
      hint: 'Variation margin settles the day’s move in cash. You are SHORT, and the price went up.',
      working: '$4,590 − $4,500 = $90/t against you, × 100 t = $9,000, debited that evening. Not a paper loss — money wired out.',
    },
    {
      id: 'd2', kind: 'number', unit: '$', answer: 7000, tol: 0,
      prompt: 'Day 2, the market falls back. How much comes back in?',
      hint: 'Each day settles against the PREVIOUS settlement, not against your entry.',
      working: '$4,590 − $4,520 = $70/t in your favour, × 100 t = $7,000 credited. Note the reference point: yesterday’s settlement, not your $4,500 entry.',
    },
    {
      id: 'cum', kind: 'number', unit: '$', answer: 11000, tol: 0,
      prompt: 'After the day-3 settlement, how much are you down in cash in total?',
      hint: 'Add the three days — or just compare the last settlement with your entry. They must agree.',
      working: '−9,000 + 7,000 − 9,000 = −$11,000. The shortcut: ($4,610 − $4,500) × 100 t = $11,000. Daily settlement is just that total, paid in instalments.',
    },
    {
      id: 'when', kind: 'choice',
      prompt: 'Your physical coffee is now worth about $11,000 more. When does that money reach you?',
      options: [
        'Daily, as the physical is marked to market alongside the futures',
        'When the cargo is priced and invoiced — weeks or months later',
        'Immediately, because the hedge nets the two legs for you',
        'Never: a hedge means neither leg pays out',
      ],
      correctIndex: 1,
      hint: 'Which of your two legs settles every evening, and which one settles once?',
      working: 'The futures leg settles in cash every evening; the physical settles once, on invoice. The hedge protects the VALUE and does nothing for the TIMING — so a correct hedge in a rising market is a guaranteed cash drain until the coffee is sold.',
    },
  ],
  takeaway:
    'This is why a hedging programme needs a credit line sized next to it. The position was right all three days and still needed $11,000 of funding; a desk that hedges without that line is speculating on its own liquidity.',
}

// ── 3. The forward is not a forecast ──────────────────────────────────────
const CARRY: ExerciseSpec = {
  Figure: FigCarry,
  eyebrow: 'Exercise · Price the carry',
  minutes: 5,
  scenario:
    'Robusta is bid $4,400/t for immediate delivery. You have a warehouse slot, a bank line, and the 6-month future on the screen at $4,600/t. Your treasurer gives you the all-in cost of holding a tonne for a month.',
  given: [
    { k: 'Spot', v: '$4,400/t' },
    { k: 'Storage + insurance + financing', v: '$22/t per month' },
    { k: 'Horizon', v: '6 months' },
    { k: '6-month future', v: '$4,600/t' },
  ],
  steps: [
    {
      id: 'fair', kind: 'number', unit: '$/t', answer: 4532, tol: 0.5,
      prompt: 'What SHOULD the 6-month future be worth, given the spot and the cost of carry?',
      hint: 'Fair forward = spot + everything it costs to hold the tonne until delivery.',
      working: '$4,400 + (6 × $22) = $4,400 + $132 = $4,532/t. That is not a forecast of the price in six months — it is today’s price plus the bill for waiting.',
    },
    {
      id: 'edge', kind: 'number', unit: '$/t', answer: 68, tol: 0.5,
      prompt: 'The screen says $4,600. How much is the future rich by?',
      hint: 'Compare the quote with the fair value you just computed.',
      working: '$4,600 − $4,532 = $68/t. The market is paying $68 more than the carry justifies.',
    },
    {
      id: 'do', kind: 'choice',
      prompt: 'How do you take that $68?',
      options: [
        'Buy the future and wait for it to converge down',
        'Buy spot, store it, and sell the future against it',
        'Sell spot and buy the future — the cheap leg is the forward',
        'Nothing is available: $68 is inside normal bid/offer',
      ],
      correctIndex: 1,
      hint: 'You want to own the cheap thing and sell the dear thing. Which is which here?',
      working: 'Cash-and-carry: buy the cheap spot at $4,400, pay the $132 of carry you have already costed, and deliver into the future at $4,600. The $68 is locked the moment both legs are on — it does not matter where the price goes afterwards.',
    },
    {
      id: 'rates', kind: 'number', unit: '$/t', answer: 2, tol: 0.5,
      prompt: 'Financing costs jump and your treasurer re-quotes the carry at $33/t per month. What is the edge now?',
      hint: 'Recompute the fair forward with the new carry and compare again with $4,600.',
      working: '$4,400 + (6 × $33) = $4,598. Against $4,600 the edge is $2/t — gone, inside the costs of doing it. The arbitrage never lived in the price; it lived in your carry number.',
    },
  ],
  takeaway:
    'Contango is not a bullish forecast, it is the cost of waiting — and whether a contango is an opportunity depends entirely on whose financing you are using. The same screen is an arbitrage for a trader with a cheap line and a trap for one without.',
}

// ── 4. The residual line ──────────────────────────────────────────────────
const BALANCE: ExerciseSpec = {
  Figure: FigBalance,
  eyebrow: 'Exercise · Make the balance sheet move',
  minutes: 5,
  scenario:
    'You are building the world coffee balance for the coming season, in millions of 60 kg bags. Beginning stocks and consumption are nearly settled numbers; production is the estimate everyone argues about.',
  given: [
    { k: 'Beginning stocks', v: '14.1 m bags' },
    { k: 'Production', v: '174.9 m bags' },
    { k: 'Consumption', v: '177.4 m bags' },
  ],
  steps: [
    {
      id: 'ending', kind: 'number', unit: 'm bags', answer: 11.6, tol: 0.05,
      prompt: 'Close the sheet: what are the ending stocks?',
      hint: 'Beginning stocks + production = consumption + ending stocks. Rearrange for the only unknown.',
      working: '14.1 + 174.9 − 177.4 = 11.6 m bags. The identity always balances; the only question is which line absorbed the difference — and here it is the one you just solved for.',
    },
    {
      id: 'stu', kind: 'number', unit: '%', answer: 6.5, tol: 0.1,
      prompt: 'Express that carry-out as stocks-to-use — ending stocks as a percentage of consumption.',
      hint: 'Ending stocks ÷ consumption × 100.',
      working: '11.6 ÷ 177.4 = 6.5%. Roughly 24 days of world consumption in store. Stocks-to-use is how the market compares a carry-out across seasons of different size.',
    },
    {
      id: 'shock', kind: 'number', unit: 'm bags', answer: 3.6, tol: 0.05,
      prompt: 'A drought cuts your production estimate by 8.0 m bags. Consumption does not move. What are ending stocks now?',
      hint: 'Rerun the same identity with production at 174.9 − 8.0.',
      working: '14.1 + 166.9 − 177.4 = 3.6 m bags. Consumption is a habit and did not flinch; the entire shortfall landed in the carry-out.',
    },
    {
      id: 'stu2', kind: 'number', unit: '%', answer: 2.0, tol: 0.1,
      prompt: 'And the new stocks-to-use?',
      hint: 'Same division, new numerator.',
      working: '3.6 ÷ 177.4 = 2.0% — about a week of world consumption. At that level there is no cushion left to absorb anything else.',
    },
    {
      id: 'size', kind: 'choice',
      prompt: 'Production fell 4.6%. By how much did the carry-out fall — and why does that matter for price?',
      options: [
        'Also about 5%: the sheet moves proportionally',
        'About 69%: the residual line takes the whole shock, which is why a small crop loss is a large price move',
        'Not at all: stocks are fixed at the start of the season',
        'It rose, because high prices ration demand',
      ],
      correctIndex: 1,
      hint: 'Compare 3.6 with 11.6, not with 174.9.',
      working: '11.6 → 3.6 is a 69% fall in the carry-out from a 4.6% fall in production. That leverage is the whole reason weather headlines move coffee so violently: the price is set at the margin, and the margin is the residual line.',
    },
  ],
  takeaway:
    'The balance sheet always balances — the analysis is in knowing which line does the adjusting. Consumption is slow and production is the weather, so the carry-out absorbs everything, and a thin carry-out is what turns the next headline into a spike.',
}

// ── 5. The screen price is the price of the first lot ─────────────────────
const BOOK: ExerciseSpec = {
  Figure: FigBook,
  eyebrow: 'Exercise · Walk the order book',
  minutes: 4,
  scenario:
    'You need to be short 25 lots of London Robusta before the close — the hedge against a cargo you have just bought. The screen shows $4,500 bid, and this is the depth behind it.',
  given: [
    { k: 'To sell', v: '25 lots (250 t)' },
    { k: 'Best bid', v: '8 lots at $4,500' },
    { k: 'Next level', v: '12 lots at $4,492' },
    { k: 'Behind that', v: '30 lots at $4,485' },
  ],
  steps: [
    {
      id: 'avg', kind: 'number', unit: '$/t', answer: 4493.16, tol: 0.5,
      prompt: 'You hit the market with the whole 25 lots. What is your average fill price?',
      hint: 'The order eats the bids in price order: all 8, then all 12, then as many of the 30 as it still needs.',
      working: '(8 × 4,500) + (12 × 4,492) + (5 × 4,485) = 36,000 + 53,904 + 22,425 = 112,329, over 25 lots = $4,493.16/t. The last five lots came from the third level because the first two held only 20.',
    },
    {
      id: 'slip', kind: 'number', unit: '$/t', answer: 6.84, tol: 0.05,
      prompt: 'How far below the screen price did you actually sell?',
      hint: 'Compare the average fill with the $4,500 you saw quoted.',
      working: '$4,500 − $4,493.16 = $6.84/t. That is slippage: the difference between the price on the screen and the price you got.',
    },
    {
      id: 'cost', kind: 'number', unit: '$', answer: 1710, tol: 5,
      prompt: 'On the full 250 tonnes, what did the walk down the book cost you?',
      hint: '25 lots is 250 tonnes.',
      working: '$6.84/t × 250 t = $1,710 — paid instantly, invisibly, and not on any commission statement.',
    },
    {
      id: 'fix', kind: 'choice',
      prompt: 'Same cargo, same day. What actually reduces that cost?',
      options: [
        'Sending the order faster, before the bids disappear',
        'Working the order in clips, and accepting that the hedge goes on over minutes rather than instantly',
        'Using a larger lot size so fewer levels are consumed',
        'Nothing — slippage is a fixed exchange fee',
      ],
      correctIndex: 1,
      hint: 'The problem is the size of your order against the size of the book. Which option changes that relationship?',
      working: 'Clipping lets fresh bids refill the top of the book between your sales. The trade-off is real and it is the trader’s judgement: every minute you spend working the order is a minute the cargo is unhedged. Speed costs slippage; patience costs exposure.',
    },
  ],
  takeaway:
    'The quoted price is the price of the first lot, not of your order. Any hedge large enough to matter moves the market it is hedging against — which is why liquidity is part of choosing a hedging instrument, not a detail of executing it.',
}

export function ExSizingHedge() { return <Exercise spec={SIZING} /> }
export function ExMarginWalk() { return <Exercise spec={MARGIN} /> }
export function ExCarryArb() { return <Exercise spec={CARRY} /> }
export function ExBalanceSheet() { return <Exercise spec={BALANCE} /> }
export function ExOrderBook() { return <Exercise spec={BOOK} /> }

export const PANORAMA_EXERCISES = { SIZING, MARGIN, CARRY, BALANCE, BOOK }
