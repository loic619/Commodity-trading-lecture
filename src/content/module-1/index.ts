import introduction from './00-introduction'
import panorama from './01-panorama'
import universe from './01a-universe'
import checkpoint from './01b-panorama-quiz'
import exercises from './01c-panorama-exercises'
import keyconcept from './02-keyconcept'
import marketStructure from './03-market-structure'
import supplyDemand from './04-supply-demand'
import dayOneDesk from './05-day-one-desk'
import futuresFirst from './06-futures-first'
import careersDesk from './07-careers-desk'
import type { Topic } from '@/types/content'

// Pedagogical order — practice is SPREAD through the session rather than piled
// at the end: what the JOB is (three aspects, risks, and PTBF derived from the
// shelf backwards) → what a market is → the universe & players → what a futures
// contract is (order book, margin, swaps) → market structure → what moves
// prices (supply & demand) → a CHECKPOINT quiz over everything so far → trade
// futures against the news right after (the live screen) → the desk day (inbox)
// → careers. Hedging & PTBF live in the hedging module.
//
// The checkpoint sits AFTER supply & demand, not before it: a quiz placed
// mid-theory could only ask about instruments and structure, and S&D is the
// half of the session the live screen actually tests. It still lands before
// the screen, so the consolidation happens while it can still change how a
// student trades. The exercises follow it: the quiz checks that a concept is
// recognised, the exercises make the student produce the number.
export const topics: Topic[] = [
  introduction, // the job itself: three aspects, risks & paper, and PTBF derived from first principles
  panorama, // why markets exist: no-market world → crazy markets → CBOT → the answer
  universe, // hard vs soft, the players, the Robusta contract & the warrant
  keyconcept, // the instruments: futures, order book, margin & swaps
  marketStructure,
  supplyDemand, // what moves these markets — read the news before pricing it
  checkpoint, // 20-question checkpoint: instruments, structure AND supply & demand
  exercises, // five guided exercises — produce the figure instead of recognising it
  futuresFirst, // futures-only live screen: buy & sell against the news — straight after the checkpoint
  dayOneDesk, // the junior's inbox: every concept of this module in work clothes
  careersDesk, // the building, not the market: desk organisation as a career map
]
