import { render, fireEvent, screen } from '@testing-library/react'
import { EditRoot, EditableText } from '@/lib/textOverrides'
import TopicCard from '@/components/TopicCard'
import { modules } from '@/content'

// Edit mode is stored in localStorage; EditRoot reads it on mount.
beforeEach(() => { window.localStorage.clear(); window.localStorage.setItem('slide-edit-mode', '1') })

test('an editable field accepts more than one character', () => {
  render(<EditRoot><EditableText id="t" value="Hello" /></EditRoot>)
  const input = screen.getByLabelText('t') as HTMLInputElement
  for (const ch of 'ABC') fireEvent.change(input, { target: { value: input.value + ch } })
  expect((screen.getByLabelText('t') as HTMLInputElement).value).toBe('HelloABC')
})

test('a click inside the field does not follow the link that wraps it', () => {
  // A topic card is a <Link>: without the guard, clicking the title navigates
  // instead of placing a caret, and the title cannot be edited at all.
  const topic = modules[0].topics[0]
  render(<EditRoot><TopicCard topic={topic} moduleSlug="cherry" /></EditRoot>)
  const input = screen.getByLabelText(/\.topic\..*\.title$/)
  const click = new MouseEvent('click', { bubbles: true, cancelable: true })
  input.dispatchEvent(click)
  expect(click.defaultPrevented).toBe(true)
})

test('a topic title is editable and keyed to its own topic', () => {
  const topic = modules[0].topics[1]
  render(<EditRoot><TopicCard topic={topic} moduleSlug="cherry" /></EditRoot>)
  const input = screen.getByLabelText(`module.1.topic.${topic.id}.title`) as HTMLInputElement
  expect(input.value).toBe(topic.title)
  fireEvent.change(input, { target: { value: 'Renamed' } })
  expect((screen.getByLabelText(`module.1.topic.${topic.id}.title`) as HTMLInputElement).value).toBe('Renamed')
})
