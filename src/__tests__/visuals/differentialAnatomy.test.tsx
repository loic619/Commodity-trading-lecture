import { render, fireEvent, screen } from '@testing-library/react'
import DifferentialAnatomy from '@/visuals/DifferentialAnatomy'

// The visual is now a quote builder, so the tests check the ARITHMETIC of the
// build rather than a fixed decomposition: every option moves the quoted
// differential by exactly its stated amount, and the chart it sits under
// agrees with the base it starts from.

const flat = (el: HTMLElement) => (el.textContent ?? '').replace(/\s+/g, ' ')
const pick = (name: RegExp | string) => fireEvent.click(screen.getByRole('radio', { name }))

describe('the chart leads, and the differential crosses zero', () => {
  test('Vietnam Gd2 runs from a −$300 discount to a +$500 premium', () => {
    const { container } = render(<DifferentialAnatomy />)
    const t = flat(container)
    expect(t).toMatch(/discount of −\$300 in Mar to a premium of \+\$500 in Sep, straight through zero/)
    expect(t).toContain('regime change')
    // and the year's swing is the sum of the two extremes
    expect(t).toContain('differential moved $800')
  })

  test('the chart is twelve months and the line ends on December', () => {
    const { container } = render(<DifferentialAnatomy />)
    const svg = container.querySelector('svg')!
    for (const m of ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov']) expect(svg.textContent).toContain(m)
    // December's +30 is the base the builder starts from
    expect(svg.textContent).toContain('+$30')
    // one dot per month, coloured by sign
    expect(svg.querySelectorAll('circle')).toHaveLength(12)
  })

  test('the chart comes before the builder', () => {
    const { container } = render(<DifferentialAnatomy />)
    const t = flat(container)
    expect(t.indexOf('That gap is the differential')).toBeLessThan(t.indexOf('Build the quote'))
  })
})

describe('the builder adds exactly what it says', () => {
  const quoted = (c: HTMLElement) => {
    // the label and the figure are adjacent spans: no space between them
    const m = flat(c).match(/Differential quoted\s*([+−])\$([\d,]+)/)
    if (!m) throw new Error('no quoted differential')
    return (m[1] === '−' ? -1 : 1) * Number(m[2].replace(/,/g, ''))
  }

  test('the default build is the bare FOB base', () => {
    const { container } = render(<DifferentialAnatomy />)
    expect(quoted(container)).toBe(30) // +$30 base, bulk, at sight, FOB, vs Jan
  })

  test.each([
    ['Big bags', 15], ['Jute bags', 25],
  ])('packaging: %s adds $%s', (label, add) => {
    const { container } = render(<DifferentialAnatomy />)
    pick(new RegExp('^' + label))
    expect(quoted(container)).toBe(30 + add)
  })

  test.each([
    ['CAD 30 days', 30], ['CAD 60 days', 60],
  ])('financing: %s adds $%s', (label, add) => {
    const { container } = render(<DifferentialAnatomy />)
    pick(new RegExp('^' + label))
    expect(quoted(container)).toBe(30 + add)
  })

  test.each([
    ['CIF Antwerp', 150], ['CIF Mediterranean', 250], ['In-store Trieste', 350], ['DDP Vienna', 600],
  ])('incoterm: %s adds $%s', (label, add) => {
    const { container } = render(<DifferentialAnatomy />)
    pick(new RegExp('^' + label))
    expect(quoted(container)).toBe(30 + add)
  })

  test('the pricing month adds the calendar spread off a backwardated curve', () => {
    const { container } = render(<DifferentialAnatomy />)
    // Jan 4500 · Mar 4440 · May 4390 · Jul 4350 · Sep 4320 · Nov 4300
    for (const [m, adj] of [['Mar', 60], ['May', 110], ['Jul', 150], ['Sep', 180], ['Nov', 200]] as const) {
      pick(new RegExp('^' + m))
      expect(quoted(container)).toBe(30 + adj)
    }
  })

  test('the choices stack, and the spread is part of the stack', () => {
    const { container } = render(<DifferentialAnatomy />)
    pick(/^Jute bags/)
    pick(/^CAD 60 days/)
    pick(/^DDP Vienna/)
    pick(/^Nov/)
    // 30 + 25 + 60 + 600 + 200
    expect(quoted(container)).toBe(915)
    // and the physical price follows it
    expect(flat(container)).toContain('$5,415') // 4,500 + 915
  })

  test('the spread note names the month and the money it costs', () => {
    const { container } = render(<DifferentialAnatomy />)
    pick(/^Sep/)
    expect(flat(container)).toContain('Pricing against Sep instead of Jan loses $180/t of futures value')
  })
})

describe('the other markets', () => {
  test('a ¢/lb coffee converts the $/t options into its own unit', () => {
    const { container } = render(<DifferentialAnatomy />)
    fireEvent.click(screen.getByRole('button', { name: 'Colombia Supremo' }))
    const m = flat(container).match(/Differential quoted\s*\+(\d+)¢/)
    expect(m).not.toBeNull()
    expect(Number(m![1])).toBe(27) // its December base, no add-ons yet
    // $150/t of freight is 6.8¢/lb, not 150¢
    pick(/^CIF Antwerp/)
    const after = flat(container).match(/Differential quoted\s*\+(\d+)¢/)
    expect(Number(after![1])).toBe(34) // 27 + 6.8, rounded
  })

  test('Brazil crosses zero the other way, and no figure renders unrounded', () => {
    const { container } = render(<DifferentialAnatomy />)
    for (const name of ['Vietnam Robusta Gd2', 'Colombia Supremo', 'Brazil Santos 17/18', 'Honduras SHG EP']) {
      fireEvent.click(screen.getByRole('button', { name }))
      const t = flat(container)
      expect(t).not.toMatch(/\$\d+\.\d{3,}/)
      expect(t).not.toMatch(/\d+\.\d{3,}¢/)
      expect(t).not.toContain('$-')
    }
    fireEvent.click(screen.getByRole('button', { name: 'Brazil Santos 17/18' }))
    expect(flat(container)).toMatch(/discount of −\d+¢ in [A-Z][a-z]{2} to a premium of \+\d+¢/)
  })
})
