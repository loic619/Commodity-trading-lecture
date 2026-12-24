// Thin the bold in the lecture prose.
//
// The content carried 1,643 bold runs across 40,700 words: one every
// twenty-five words. A lecturer bolds a term when introducing it. Bolding
// four phrases a paragraph is not emphasis, it is wallpaper, and a page of it
// reads as generated however good the sentences are.
//
// Three rules, in order of how safe they are:
//
//   1. A term already bolded earlier in the same section loses its bold.
//      Emphasis works once; the second time it is noise.
//   2. A bold run longer than five words loses it. Bolding a whole clause is
//      shouting, and it is the habit that fills a page fastest.
//   3. What is left is capped at two per paragraph, the first two, which is
//      the rule a sub-editor would apply out loud. The label that opens a
//      bullet is exempt: it is the term being defined, not decoration.
//
//   node scripts/thin-bold.mjs [--write]

import { readFileSync, writeFileSync } from 'node:fs'
import { globSync } from 'node:fs'

const WRITE = process.argv.includes('--write')
const FILES = globSync('src/content/**/*.ts')

const stats = { repeat: 0, longRun: 0, stride: 0, kept: 0, bulletLabel: 0 }
let before = 0, after = 0

/** Is this bold run inside a bullet, a table row or a quote?
 *  Those are lists: their formatting is parallel by construction, and
 *  thinning two items out of four is what sloppy looks like. They are left
 *  exactly as they are, and only running prose is thinned. */
function inList(body, index) {
  const head = body.slice(Math.max(0, index - 400), index)
  const line = head.slice(head.lastIndexOf('\\n') + 2)
  return /^\s*([-*]|\||>)/.test(line)
}

/** Index of the paragraph a position falls in: paragraphs are \n\n apart. */
function paraOf(body, idx) {
  return (body.slice(0, idx).match(/\\n\\n/g) || []).length
}

function thin(body) {
  const seen = new Set()
  const perPara = new Map()
  return body.replace(/\*\*([^*]+)\*\*/g, (m, inner, idx) => {
    before++
    const key = inner.trim().toLowerCase().replace(/[^a-z0-9à-ÿ ]/g, '')
    const label = inList(body, idx)

    // 1. the same term, bolded again in the same section
    if (key.length > 2 && seen.has(key) && !label) { stats.repeat++; return inner }
    seen.add(key)

    // 2. a whole clause in bold
    if (inner.trim().split(/\s+/).length > 5 && !label) { stats.longRun++; return inner }

    // 3. anything in a list keeps what it has
    if (label) { stats.bulletLabel++; after++; return m }

    // 4. at most two in a paragraph, and they are the first two
    const para = paraOf(body, idx)
    const used = perPara.get(para) ?? 0
    if (used >= 2) { stats.stride++; return inner }
    perPara.set(para, used + 1)

    stats.kept++; after++
    return m
  })
}

let changed = 0
for (const file of FILES) {
  const src = readFileSync(file, 'utf8')
  let out = '', last = 0
  const RE = /body: `/g
  let m
  while ((m = RE.exec(src))) {
    const start = m.index + m[0].length
    let j = start
    while (j < src.length) {
      if (src[j] === '\\') { j += 2; continue }
      if (src[j] === '`') break
      j++
    }
    out += src.slice(last, start) + thin(src.slice(start, j))
    last = j
  }
  out += src.slice(last)
  if (out !== src) { changed++; if (WRITE) writeFileSync(file, out) }
}

console.log(`gras : ${before} → ${after}`)
console.log(`  répétition dans la section : ${stats.repeat}`)
console.log(`  clause entière en gras     : ${stats.longRun}`)
console.log(`  au-delà de 2 par paragraphe: ${stats.stride}`)
console.log(`  listes laissées telles     : ${stats.bulletLabel}`)
console.log(`  autres gardés              : ${stats.kept}`)
console.log(`${changed} fichiers${WRITE ? ' écrits' : ' (essai à blanc)'}`)
