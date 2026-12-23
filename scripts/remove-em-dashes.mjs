// Take the em-dash out of everything a student reads.
//
// An earlier pass thinned them from 23 per 1,000 words to 4.6 on the argument
// that prose with none at all reads as uniform as prose with nothing else.
// Overruled: the dash is the tell, and the course has to not look written by
// a machine. So this removes the rest, everywhere — section prose, titles,
// objectives, quiz questions, options and explanations, and the text inside
// every visual component.
//
// What replaces it depends on what it was doing:
//
//   a title or label        a colon, or a comma when there is already a colon
//   a clause that stands up a full stop, and the next word is capitalised
//   a naming phrase         a colon
//   a short aside           commas, or parentheses when the aside holds a list
//   after and/but/or/so     a comma, or a full stop if what follows stands up
//
// Deliberately untouched:
//   - en-dashes (–) in ranges: "Nov–Feb", "2024–25" are correct typography
//   - the em-dash used as a SYMBOL for "none" in a table cell, which is not
//     punctuation at all; those become a middle dot instead
//   - comments in the source, which no student reads
//   - the sanitiser `/[−–—]/g`, which is code and must keep matching the glyph
//
//   node scripts/remove-em-dashes.mjs [--write]

import { readFileSync, writeFileSync } from 'node:fs'
import { globSync } from 'node:fs'

const WRITE = process.argv.includes('--write')

const SUBJECT = new Set(['it', 'this', 'that', 'they', 'you', 'we', 'he', 'she', 'there', 'i'])
const OPENERS = new Set([
  'it', 'this', 'that', 'they', 'you', 'we', 'he', 'she', 'there', 'and', 'so',
  'but', 'which', 'the', 'a', 'an', 'his', 'her', 'their', 'its', 'every',
  'nobody', 'none', 'no', 'each', 'both', 'most', 'all', 'one',
])
const SUBORDINATE = ['why', 'what', 'how', 'when', 'where', 'which', 'who', 'whether', 'because', 'if', 'unless', 'while']
const FINITE = /\b(is|are|was|were|has|have|had|does|do|did|will|would|can|could|should|must|may|might|becomes?|means?|makes?|takes?|gives?|costs?|pays?|moves?|sits?|runs?|needs?|keeps?|leaves?|comes?|goes|stays?|turns?|buys?|sells?|loses?|wins?|holds?|owns?|sends?|puts?|gets?|lands?|ends?|starts?|works?|reads?|shows?)\b/

const word = s => (s.trim().split(/\s+/)[0] ?? '').toLowerCase().replace(/[^a-zà-ÿ]/g, '')

function standsAlone(seg) {
  const t = seg.trim()
  if (!t) return false
  const ws = t.split(/\s+/)
  const w0 = word(t)
  if (SUBORDINATE.includes(w0)) return false
  if (SUBJECT.has(w0) && ws.length >= 3) return true
  if (/^["“']/.test(t) && ws.length >= 4) return true
  return OPENERS.has(w0) && FINITE.test(ws.slice(0, 7).join(' '))
}

const stats = { title: 0, stop: 0, colon: 0, comma: 0, paren: 0, symbol: 0 }

/**
 * @param text  one source line, or one string value
 * @param isTitle  a short label with no sentence punctuation
 */
export function dedash(text, isTitle = false) {
  let out = text

  // an aside that already holds a list cannot take commas
  out = out.replace(/ — ([^—|]{3,70}?) — /g, (m, inner) => {
    if (/[.?!]/.test(inner)) return m
    stats.paren++
    return inner.includes(',') ? ` (${inner}) ` : `, ${inner}, `
  })

  out = out.replace(/ — /g, (m, idx, s) => {
    const tail = s.slice(idx + 3)
    const upto = (tail.split(/(?=[.?!](?:\s|$))/)[0] ?? tail).trim()
    const head = s.slice(0, idx)
    const w = word(tail)
    const n = upto.split(/\s+/).length

    if (isTitle) {
      stats.title++
      if (['and', 'but', 'or', 'so', 'yet'].includes(w)) return ', '
      return head.includes(':') ? ', ' : ': '
    }

    // a bold label at the head of a bullet is doing a colon's job
    if (/^\s*[-*]?\s*\*\*[^*]+\*\*\s*$/.test(head)) { stats.colon++; return ': ' }

    if (['and', 'but', 'or', 'so', 'yet'].includes(w)) {
      const rest = upto.replace(/^\w+[,\s]+/, '')
      if (n >= 5 && standsAlone(rest)) { stats.stop++; return '. ' }
      stats.comma++
      return ', '
    }

    if (standsAlone(upto)) {
      if (n >= 6) { stats.stop++; return '. ' }
      stats.colon++
      return ': '
    }

    if (!FINITE.test(upto)) {
      if (n >= 5) { stats.colon++; return ': ' }
      stats.comma++
      return ', '
    }
    stats.comma++
    return ', '
  })

  // capitalise after a full stop this pass introduced
  out = out.replace(/\.\s+([a-zà-ÿ])/g, (m, c, i, s) =>
    /\d\.\s*$/.test(s.slice(0, i + 1)) ? m : '. ' + c.toUpperCase())

  return out
}

/** A line of source that no student ever reads. */
const isComment = line => /^\s*(\/\/|\*|\/\*)/.test(line)
/** The sanitiser has to keep matching the glyph it strips. */
const isSanitiser = line => /\[[−–—]+\]/.test(line)

/** A title/label field in the content files. */
const TITLE_FIELD = /^(\s*)(title|label|name|eyebrow|k):\s*(['"])(.*)\3(,?)\s*$/

let files = 0, dashesBefore = 0, dashesAfter = 0

for (const file of globSync('src/**/*.ts*')) {
  const src = readFileSync(file, 'utf8')
  dashesBefore += (src.match(/—/g) || []).length
  const out = src.split('\n').map(line => {
    if (isComment(line) || isSanitiser(line)) return line

    // the em-dash as a SYMBOL for "nothing here": a middle dot says the same
    // and is not the punctuation mark this pass is about
    // Some files spell it \u2014. Normalise first, or the pass reports zero
    // while the rendered page is still full of them.
    let l = line.replace(/\\u2014/g, '—')
      .replace(/(['"`>])—(['"`<])/g, (m, a, b) => { stats.symbol++; return a + '·' + b })
      .replace(/🔒 —:—/g, () => { stats.symbol++; return '🔒 --:--' })

    const t = l.match(TITLE_FIELD)
    if (t && t[4].includes('—')) return `${t[1]}${t[2]}: ${t[3]}${dedash(t[4], true)}${t[3]}${t[5]}`

    return dedash(l)
  }).join('\n')
  dashesAfter += (out.match(/—/g) || []).length
  if (out !== src) { files++; if (WRITE) writeFileSync(file, out) }
}

console.log(`tirets — : ${dashesBefore} → ${dashesAfter}`)
console.log(`  titres et libellés : ${stats.title}`)
console.log(`  phrase à part      : ${stats.stop}`)
console.log(`  deux-points        : ${stats.colon}`)
console.log(`  virgule            : ${stats.comma}`)
console.log(`  incise (…) ou ,…,  : ${stats.paren}`)
console.log(`  symbole → ·        : ${stats.symbol}`)
console.log(`${files} fichiers${WRITE ? ' écrits' : ' (essai à blanc)'}`)
