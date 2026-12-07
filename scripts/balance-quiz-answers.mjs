// Spread the correct answers of every quiz across A–D.
//
// Why this exists: left to itself, writing a quiz produces a strong B/C bias —
// the true statement gets buried in the middle and the obvious wrong ones go
// first and last. Across this app that came to A=1 B=30 C=14 D=1 out of 46,
// which means "always answer B" scored 65%.
//
// How it works: for each question it SWAPS the correct option with the option
// already sitting at the target index, then rewrites correctIndex. A swap, not
// a shuffle, so the distractors keep the order someone chose for them.
//
// Two kinds of question are left alone:
//   - option sets that are a sorted numeric ladder (5 / 10 / 20 / 37.5 MT),
//     where reordering would make the list harder to read than the bias is
//     worth;
//   - anything whose explanation refers to an option by its letter, which a
//     swap would silently falsify. The script refuses to run if it finds one.
//
// Re-runnable: run it again after adding questions and it rebalances the lot.
//
//   node scripts/balance-quiz-answers.mjs [--write]

import { readFileSync, writeFileSync } from 'node:fs'
import { globSync } from 'node:fs'

const WRITE = process.argv.includes('--write')

const FILES = globSync('src/content/*/*.ts').filter(f => {
  const t = readFileSync(f, 'utf8')
  return t.includes('correctIndex:')
})

/** Split an options array body into its element literals, quotes respected. */
function splitElements(body) {
  const out = []
  let depth = 0, quote = null, cur = '', esc = false
  for (const ch of body) {
    if (esc) { cur += ch; esc = false; continue }
    if (ch === '\\') { cur += ch; esc = true; continue }
    if (quote) { cur += ch; if (ch === quote) quote = null; continue }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; cur += ch; continue }
    if (ch === '[' || ch === '(' || ch === '{') depth++
    if (ch === ']' || ch === ')' || ch === '}') depth--
    if (ch === ',' && depth === 0) { out.push(cur); cur = ''; continue }
    cur += ch
  }
  if (cur.trim()) out.push(cur)
  return out
}

const leadingNumber = lit => {
  const m = lit.match(/[−\-+]?\s*[$¢€]?\s*([\d][\d., ]*)/)
  return m ? parseFloat(m[1].replace(/[, ]/g, '')) : null
}

/** A sorted numeric ladder reads better in order than balanced. */
function isSortedLadder(elements) {
  const n = elements.map(leadingNumber)
  if (n.some(v => v === null)) return false
  return n.every((v, i) => i === 0 || v > n[i - 1])
}

let totalBefore = [0, 0, 0, 0]
let totalAfter = [0, 0, 0, 0]
let swaps = 0

for (const file of FILES) {
  let src = readFileSync(file, 'utf8')
  if (/Option [A-D]\b/.test(src)) {
    console.error(`REFUS ${file}: une explication cite une option par sa lettre; un échange la rendrait fausse.`)
    process.exitCode = 1
    continue
  }

  // locate each question's options array and correctIndex
  const blocks = []
  const re = /options: \[/g
  let m
  while ((m = re.exec(src))) {
    const start = m.index + m[0].length
    let depth = 1, i = start, quote = null, esc = false
    while (depth > 0 && i < src.length) {
      const ch = src[i]
      if (esc) { esc = false }
      else if (ch === '\\') esc = true
      else if (quote) { if (ch === quote) quote = null }
      else if (ch === "'" || ch === '"' || ch === '`') quote = ch
      else if (ch === '[') depth++
      else if (ch === ']') depth--
      i++
    }
    const body = src.slice(start, i - 1)
    const after = src.slice(i)
    const ci = after.match(/^\s*,?\s*\n\s*correctIndex: (\d)/)
    if (!ci) continue
    blocks.push({ start, end: i - 1, body, idx: Number(ci[1]), ciAt: i + after.indexOf(`correctIndex: ${ci[1]}`) })
  }

  // choose targets: even as possible, never the same letter twice running
  const fixed = blocks.map(b => isSortedLadder(splitElements(b.body)))
  const counts = [0, 0, 0, 0]
  blocks.forEach((b, i) => { if (fixed[i]) counts[b.idx]++ })
  const targets = []
  let prev = -1
  for (let i = 0; i < blocks.length; i++) {
    if (fixed[i]) { targets.push(blocks[i].idx); prev = blocks[i].idx; continue }
    let best = -1
    for (let k = 0; k < 4; k++) {
      if (k === prev) continue
      if (best === -1 || counts[k] < counts[best]) best = k
    }
    counts[best]++
    targets.push(best)
    prev = best
  }

  // apply back-to-front so earlier offsets stay valid
  for (let i = blocks.length - 1; i >= 0; i--) {
    const b = blocks[i]
    totalBefore[b.idx]++
    totalAfter[targets[i]]++
    if (targets[i] === b.idx) continue
    const els = splitElements(b.body)
    if (els.length !== 4) { console.error(`${file}: ${els.length} options, ignoré`); continue }
    // swap keeps each literal's own leading whitespace in place
    const lead = els.map(e => e.match(/^\s*/)[0])
    const bare = els.map(e => e.trim())
    const a = b.idx, t = targets[i]
    ;[bare[a], bare[t]] = [bare[t], bare[a]]
    // keep whatever followed the last element (trailing comma, newline and the
    // indentation of the closing bracket) or the ] ends up glued to it
    const tail = b.body.slice(b.body.lastIndexOf(bare[3].slice(-1)) + 1)
    const rebuilt = bare.map((e, k) => lead[k] + e).join(',') + tail
    src = src.slice(0, b.ciAt) + `correctIndex: ${t}` + src.slice(b.ciAt + `correctIndex: ${b.idx}`.length)
    src = src.slice(0, b.start) + rebuilt + src.slice(b.end)
    swaps++
  }

  if (WRITE) writeFileSync(file, src)
}

const show = c => `A=${c[0]} B=${c[1]} C=${c[2]} D=${c[3]}`
console.log(`avant : ${show(totalBefore)}`)
console.log(`après : ${show(totalAfter)}   (${swaps} échanges${WRITE ? '' : ' — essai à blanc, relancer avec --write'})`)
