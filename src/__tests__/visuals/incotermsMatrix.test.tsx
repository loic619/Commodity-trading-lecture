import { render, fireEvent, screen, within } from '@testing-library/react'
import IncotermsMatrix from '@/visuals/IncotermsMatrix'
import { modules } from '@/content'
import { visualRegistry } from '@/visuals'

// The matrix is a reference table a student will trust, so the tests guard the
// FACTS, not the markup: the allocations that are examinable and the ones a
// desk gets wrong. If the ICC rules change, these fail — which is the point.

const cellsFor = (container: HTMLElement, term: string) => {
  const table = container.querySelector('table')!
  const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent ?? '')
  const col = headers.findIndex(h => h.startsWith(term))
  expect(col).toBeGreaterThan(0)
  return Array.from(table.querySelectorAll('tbody tr')).map(tr => {
    const cells = Array.from(tr.children)
    return (cells[col]?.textContent ?? '').trim()
  })
}

const ROW = {
  packaging: 0, loadingAtSeller: 1, exportClearance: 2, preCarriage: 3,
  delivery: 4, mainCarriage: 5, insurance: 6, importDuty: 7,
  onCarriage: 8, unloading: 9,
}

describe('IncotermsMatrix — the obligations are right', () => {
  test('EXW puts even export clearance on the buyer', () => {
    const { container } = render(<IncotermsMatrix />)
    const c = cellsFor(container, 'EXW')
    expect(c[ROW.packaging]).toBe('S')
    expect(c[ROW.loadingAtSeller]).toBe('B')   // the seller does NOT load
    expect(c[ROW.exportClearance]).toBe('B')
  })

  test('the F-terms stop at delivery: the buyer pays the main carriage', () => {
    const { container } = render(<IncotermsMatrix />)
    for (const t of ['FCA', 'FAS', 'FOB']) {
      const c = cellsFor(container, t)
      expect(c[ROW.exportClearance]).toBe('S')
      expect(c[ROW.delivery]).toBe('S')
      expect(c[ROW.mainCarriage]).toBe('B')
    }
  })

  test('the C-terms pay the freight while the buyer carries the risk', () => {
    const { container } = render(<IncotermsMatrix />)
    for (const t of ['CPT', 'CIP', 'CFR', 'CIF']) {
      expect(cellsFor(container, t)[ROW.mainCarriage]).toBe('S')
    }
  })

  test('only CIF and CIP oblige anyone to insure', () => {
    const { container } = render(<IncotermsMatrix />)
    const insured = ['CIF', 'CIP']
    const notInsured = ['EXW', 'FCA', 'FAS', 'FOB', 'CPT', 'CFR', 'DAP', 'DPU', 'DDP']
    for (const t of insured) expect(cellsFor(container, t)[ROW.insurance]).toBe('S')
    for (const t of notInsured) expect(cellsFor(container, t)[ROW.insurance]).toBe('—')
  })

  test('DDP is the only term where the seller clears import and pays duty', () => {
    const { container } = render(<IncotermsMatrix />)
    expect(cellsFor(container, 'DDP')[ROW.importDuty]).toBe('S')
    for (const t of ['EXW', 'FCA', 'FAS', 'FOB', 'CPT', 'CIP', 'CFR', 'CIF', 'DAP', 'DPU']) {
      expect(cellsFor(container, t)[ROW.importDuty]).toBe('B')
    }
  })

  test('DPU is the only term that obliges the seller to unload', () => {
    const { container } = render(<IncotermsMatrix />)
    expect(cellsFor(container, 'DPU')[ROW.unloading]).toBe('S')
    expect(cellsFor(container, 'DAP')[ROW.unloading]).toBe('B')
    expect(cellsFor(container, 'DDP')[ROW.unloading]).toBe('B')
  })
})

describe('IncotermsMatrix — the lesson it is built to carry', () => {
  test('CIF: the seller keeps paying after the risk has gone', () => {
    const { container } = render(<IncotermsMatrix />)
    // CIF is the default selection
    const text = container.textContent ?? ''
    expect(text).toContain('7 of the 10')
    expect(text).toMatch(/2.{0,40}fall after risk has already passed/)
    expect(text).toContain('MINIMUM cover only')
  })

  test('CIP requires all-risks where CIF requires minimum — the examinable pair', () => {
    const { container } = render(<IncotermsMatrix />)
    fireEvent.click(screen.getByRole('button', { name: /^CIP/ }))
    expect(container.textContent).toContain('ALL-RISKS')
    fireEvent.click(screen.getByRole('button', { name: /^CIF/ }))
    expect(container.textContent).toContain('MINIMUM cover only')
  })

  test('a D-term has nothing left on the far side of its risk line', () => {
    const { container } = render(<IncotermsMatrix />)
    fireEvent.click(screen.getByRole('button', { name: /^DAP/ }))
    expect(container.textContent).toContain('all of them on their own side of the risk line')
  })

  test('the F and C families are told apart in the column headers', () => {
    const { container } = render(<IncotermsMatrix />)
    const head = container.querySelector('thead')!
    // Both families are "main carriage …", so abbreviating to the first word
    // would print "Main" over both blocks and hide the only real distinction.
    expect(within(head).getByRole('button', { name: /^FOB/ }).textContent).toContain('freight: buyer')
    expect(within(head).getByRole('button', { name: /^CIF/ }).textContent).toContain('freight: seller')
  })

  test('the coffee filter narrows to five terms and names the action', () => {
    const { container } = render(<IncotermsMatrix />)
    expect(container.querySelectorAll('thead th').length).toBe(12) // label + 11
    const toggle = screen.getByRole('button', { name: /Show only the five/ })
    fireEvent.click(toggle)
    expect(container.querySelectorAll('thead th').length).toBe(6)  // label + 5
    // The button names what clicking does, not the state it is already in
    expect(screen.getByRole('button', { name: /Show all eleven/ })).toBeInTheDocument()
    for (const t of ['FCA', 'FOB', 'CFR', 'CIF', 'DAP']) {
      expect(screen.getByRole('button', { name: new RegExp('^' + t) })).toBeInTheDocument()
    }
    expect(screen.queryByRole('button', { name: /^DDP/ })).not.toBeInTheDocument()
  })

  test('hiding the selected term does not blank the detail card', () => {
    const { container } = render(<IncotermsMatrix />)
    fireEvent.click(screen.getByRole('button', { name: /^DDP/ }))
    expect(container.textContent).toContain('Delivered Duty Paid')
    fireEvent.click(screen.getByRole('button', { name: /Show only the five/ }))
    // DDP is gone from the table; the card falls back rather than crashing
    expect(container.textContent).not.toContain('Delivered Duty Paid')
    expect(container.textContent).toMatch(/Free Carrier|Free On Board|Cost and Freight|Cost, Insurance and Freight|Delivered at Place/)
  })
})

test('the matrix is registered and wired into the hedging topic', () => {
  expect(visualRegistry['incoterms-matrix']).toBeDefined()
  const hedging = modules[1].topics.find(t => t.id === '03-hedgingstrategies')!
  const ids = hedging.sections!.map(s => s.id)
  // It follows the ladder: where cost and risk stop, THEN who does what
  expect(ids.indexOf('incoterms-responsibilities')).toBe(ids.indexOf('incoterms') + 1)
  const section = hedging.sections!.find(s => s.id === 'incoterms-responsibilities')!
  expect(section.visual).toBe('incoterms-matrix')
  expect(section.body).toContain('eleven Incoterms 2020')
})
