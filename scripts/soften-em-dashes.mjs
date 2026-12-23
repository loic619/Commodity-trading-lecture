// Thin out the em-dashes in the lecture prose.
//
// Why: the content ran at 23 spaced em-dashes per 1,000 words — roughly one
// every two sentences. Edited human prose runs at one or two. Nothing else in
// the writing gives it away so loudly, and a reader does not need to know why
// a page feels machine-made to feel that it does.
//
// The dash is not the enemy; the monotony is. So each one is replaced by
// whatever its own context wants — a full stop, a comma, a colon, a pair of
// commas round an aside — and roughly one in eight is left alone, because
// prose with no dashes at all reads just as uniform as prose with nothing
// else.
//
// Only the body template literals are touched. Table rows are skipped: a dash
// inside a markdown cell is doing a different job.
//
//   node scripts/soften-em-dashes.mjs [--write]

import { readFileSync, writeFileSync } from 'node:fs'
import { globSync } from 'node:fs'

const WRITE = process.argv.includes('--write')
const FILES = globSync('src/content/**/*.ts')

/** Words that, right after a dash, usually open a full independent clause. */
const CLAUSE_OPENERS = new Set([
  'it', 'this', 'that', 'they', 'you', 'we', 'he', 'she', 'there', 'and', 'so',
  'but', 'which', 'the', 'a', 'an', 'his', 'her', 'their', 'its', 'every',
  'nobody', 'none', 'no', 'each', 'both', 'most', 'all', 'one',
])

const FINITE = /\b(is|are|was|were|has|have|had|does|do|did|will|would|can|could|should|must|may|might|becomes?|means?|makes?|takes?|gives?|costs?|pays?|moves?|sits?|runs?|needs?|keeps?|leaves?|comes?|goes|stays?|turns?|buys?|sells?)\b/

const first = s => (s.trim().split(/\s+/)[0] ?? '').toLowerCase().replace(/[^a-zà-ÿ]/g, '')

/** Personal and demonstrative subjects: after one of these, almost anything
 *  that follows is a clause of its own, whatever verb it uses. The finite-verb
 *  list can never be complete — it missed "you lose" and produced a splice. */
const SUBJECT = new Set(['it', 'this', 'that', 'they', 'you', 'we', 'he', 'she', 'there', 'i'])

/** Could this stand as its own sentence? */
function standsAlone(seg) {
  const t = seg.trim()
  if (!t) return false
  const ws = t.split(/\s+/)
  const w0 = (ws[0] ?? '').toLowerCase().replace(/[^a-zà-ÿ]/g, '')
  // a subordinator keeps it dependent however many verbs it has
  if (['why', 'what', 'how', 'when', 'where', 'which', 'who', 'whether', 'because', 'if', 'unless', 'while'].includes(w0)) return false
  if (SUBJECT.has(w0) && ws.length >= 3) return true
  if (/^["“']/.test(t) && ws.length >= 4) return true
  return CLAUSE_OPENERS.has(w0) && FINITE.test(ws.slice(0, 7).join(' '))
}
const capitalise = s => s.replace(/^(\s*)([*_`"'“(]*)([a-zà-ÿ])/, (_, w, p, c) => w + p + c.toUpperCase())

let kept = 0, changed = 0
const tally = { stop: 0, comma: 0, colon: 0, pair: 0, keep: 0 }

/** One body string: returns it with most of its dashes replaced. */
function soften(body, counter) {
  // Sentence-ish segments, with the literal \n escapes as hard boundaries.
  const parts = body.split(/(\\n)/)
  return parts.map(part => {
    if (part === '\\n') return part
    // markdown table row: leave it alone
    if (/^\s*\|/.test(part)) return part

    let out = part
    // A pair of dashes close together is an aside: commas round it reads as
    // naturally as dashes and costs the page two of them.
    out = out.replace(/ — ([^—|]{3,70}?) — /g, (m, inner) => {
      if (/[.?!]/.test(inner)) return m
      counter.pair++
      // An aside that already holds a list cannot take commas: the reader
      // loses where the aside ends and the list begins.
      if (inner.includes(',')) return ` (${inner}) `
      return `, ${inner}, `
    })

    out = out.replace(/ — /g, (m, idx, s) => {
      const tail = s.slice(idx + 3)
      const upto = (tail.split(/(?=[.?!](?:\s|$))/)[0] ?? tail).trim()
      const head = s.slice(0, idx)
      const w = first(tail)
      const tailWords = upto.split(/\s+/).length

      counter.n++

      // After a bold label at the head of a bullet the dash is doing a
      // colon's job and nothing else reads right there.
      if (/^\s*[-*]?\s*\*\*[^*]+\*\*\s*$/.test(head)) { counter.colon++; return ': ' }

      // Keep roughly one in seven, drawn from every context rather than from
      // the leftovers, so the surviving dashes are not all of one shape.
      if (counter.n % 7 === 3) { counter.keep++; return m }

      // Never a colon in front of a conjunction. And only split there when
      // what follows can stand on its own: "— and, just as important, when to
      // unwind it" is a fragment the moment it gets a full stop.
      if (['and', 'but', 'or', 'so', 'yet'].includes(w)) {
        const rest = upto.replace(/^\w+[,\s]+/, '')
        if (tailWords >= 5 && standsAlone(rest)) { counter.stop++; return '. ' }
        counter.comma++; return ', '
      }

      // An independent clause after a comma is a splice, so it gets a stop
      // when it is long enough to stand alone and a colon when it is not.
      const independent = standsAlone(upto)
      if (independent) {
        if (tailWords >= 6) { counter.stop++; return '. ' }
        if (counter.n % 2) { counter.stop++; return '. ' }
        counter.colon++; return ': '
      }

      // keep roughly one in seven of what is left: a dash is only a tell in
      // bulk, and prose with none at all is its own kind of uniform
      // A naming phrase with no verb of its own: colon when it is weighty,
      // comma when it is a short aside.
      if (!FINITE.test(upto)) {
        // alternate: a colon every time would simply trade one tic for another
        if (tailWords >= 5 && counter.n % 3 !== 0) { counter.colon++; return ': ' }
        counter.comma++; return ', '
      }
      counter.comma++
      return ', '
    })

    // capitalise after any full stop this pass introduced
    out = out.replace(/\.\s+([a-zà-ÿ])/g, (m, c, i, s) => {
      // leave decimals and abbreviations alone
      if (/\d\.\s*$/.test(s.slice(0, i + 1))) return m
      return '. ' + c.toUpperCase()
    })
    return out
  }).join('')
}

const counter = { n: 0, stop: 0, comma: 0, colon: 0, pair: 0, keep: 0 }
let before = 0, after = 0

for (const file of FILES) {
  const src = readFileSync(file, 'utf8')
  let out = ''
  let i = 0
  const RE = /body: `/g
  let m
  let last = 0
  while ((m = RE.exec(src))) {
    const start = m.index + m[0].length
    // find the unescaped closing backtick
    let j = start
    while (j < src.length) {
      if (src[j] === '\\') { j += 2; continue }
      if (src[j] === '`') break
      j++
    }
    const body = src.slice(start, j)
    before += (body.match(/ — /g) || []).length
    const soft = soften(body, counter)
    after += (soft.match(/ — /g) || []).length
    out += src.slice(last, start) + soft
    last = j
  }
  out += src.slice(last)
  if (out !== src) { changed++; if (WRITE) writeFileSync(file, out) }
}

Object.assign(tally, counter)
console.log(`tirets " — " : ${before} → ${after}`)
console.log(`  phrase à part : ${tally.stop}`)
console.log(`  virgule       : ${tally.comma}`)
console.log(`  deux-points   : ${tally.colon}`)
console.log(`  incise ,…,    : ${tally.pair}`)
console.log(`  conservés     : ${tally.keep}`)
console.log(`${changed} fichiers${WRITE ? ' écrits' : ' (essai à blanc — relancer avec --write)'}`)
