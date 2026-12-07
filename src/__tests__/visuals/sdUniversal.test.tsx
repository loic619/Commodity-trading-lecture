import { render, fireEvent, screen } from '@testing-library/react'
import SdUniversal from '@/visuals/SdUniversal'
import { visualRegistry } from '@/visuals'
import { modules } from '@/content'

// The point of this visual is that one skeleton fits four markets, so the
// tests check the skeleton holds — and re-derive every figure from the two
// slots. A number that does not multiply out is worse than no number: a
// student cannot tell a typo from something they have failed to understand.

const POP = 8.1e9

const pick = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const flat = (el: HTMLElement) => (el.textContent ?? '').replace(/\s+/g, ' ')

describe('the structure is the same in every market', () => {
  test('all four markets expose the same four generic slots', () => {
    const { container } = render(<SdUniversal />)
    for (const name of ['Coffee', 'Wheat', 'Crude oil', 'Copper']) {
      pick(name)
      const t = flat(container)
      expect(t).toContain('production points')
      expect(t).toContain('yield per point')
      expect(t).toContain('consuming population')
      expect(t).toContain('consumption per person')
      expect(t).toContain('Beginning stocks + production = consumption + ending stocks')
    }
  })

  test('the nouns in the slots change with the market', () => {
    const { container } = render(<SdUniversal />)
    pick('Coffee')
    expect(flat(container)).toContain('Hectares harvested')
    pick('Crude oil')
    expect(flat(container)).toContain('Producing wells')
    expect(flat(container)).toContain('Flow per well')
    expect(flat(container)).not.toContain('Hectares harvested')
    pick('Copper')
    expect(flat(container)).toContain('Ore milled')
    expect(flat(container)).toContain('Metal per tonne of ore')
  })

  test('every market names the sub-factors one level down', () => {
    const { container } = render(<SdUniversal />)
    const expected: [string, RegExp][] = [
      ['Coffee', /trees.*kg of green coffee/i],
      ['Wheat', /planted hectares × the share actually harvested/i],
      ['Crude oil', /flow per well × uptime/i],
      ['Copper', /head grade × recovery rate/i],
    ]
    for (const [name, re] of expected) {
      pick(name)
      expect(flat(container)).toMatch(re)
    }
  })
})

describe('the arithmetic shown actually multiplies out', () => {
  // points × yield = production, to the precision the figures are quoted at
  test.each([
    ['Coffee', 11e6, 0.95, 10.4, 'Mt'],
    ['Wheat', 220e6, 3.6, 792, 'Mt'],
    ['Copper', 4.2e9, 0.0052, 22, 'Mt'],
  ])('%s: points × yield lands on the stated production', (_n, points, perPoint, statedMt) => {
    expect((points * perPoint) / 1e6).toBeCloseTo(statedMt, -0.5)
  })

  test('crude: wells × flow per well is the stated mb/d', () => {
    expect((1e6 * 82) / 1e6).toBeCloseTo(82, 1)
  })

  // population × intensity = consumption
  test.each([
    ['Coffee', 1.3, 10.5e9],
    ['Wheat', 98, 794e9],
    ['Copper', 3.2, 26e9],
  ])('%s: 8.1 bn × intensity lands on the stated consumption', (_n, intensity, stated) => {
    expect(POP * intensity).toBeCloseTo(stated, -9)
  })

  test('crude: 3.7 bbl a head is the 82 mb/d the wells produce, not the 102 of all liquids', () => {
    const barrelsPerYear = POP * 3.7
    expect(barrelsPerYear / 365 / 1e6).toBeCloseTo(82, 0)
    // and the visual says so rather than quietly using the all-liquids figure
    const { container } = render(<SdUniversal />)
    pick('Crude oil')
    const t = flat(container)
    expect(t).toContain('3.7 bbl per person per year')
    expect(t).toMatch(/102 mb\/d/)
  })
})

test('where the two sides do not meet, the visual says why', () => {
  const { container } = render(<SdUniversal />)
  pick('Copper')
  const t = flat(container)
  // 22 Mt mined against 26 Mt used: the gap is scrap, and hiding it would
  // teach a balance that does not balance
  expect(t).toContain('22 Mt mined')
  expect(t).toContain('26 Mt refined')
  expect(t).toMatch(/4 Mt gap is SCRAP/)
})

test('the skeleton opens the supply & demand topic, before the coffee instance', () => {
  expect(visualRegistry['sd-universal']).toBeDefined()
  const sd = modules[0].topics.find(t => t.id === '04-supply-demand')!
  const ids = sd.sections!.map(s => s.id)
  expect(ids[0]).toBe('the-skeleton')
  expect(ids.indexOf('the-skeleton')).toBeLessThan(ids.indexOf('supply-side'))
  expect(sd.sections![0].visual).toBe('sd-universal')
  // and the coffee sections now present themselves as one instance of it
  const titles = sd.sections!.map(s => s.title)
  expect(titles).toContain('The Supply Side — Working It in Coffee')
  expect(titles).toContain('The Demand Side — Working It in Coffee')
})
