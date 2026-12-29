// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { cleanup, render, screen, within, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App'
import * as batch from '../src/core/processBatch'
import { sample } from '../src/data/samples'

beforeAll(() => {
  HTMLElement.prototype.scrollIntoView = vi.fn()
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function setup() {
  const user = userEvent.setup()
  render(<App />)
  const input = screen.getByRole('textbox', { name: 'Enter identifiers' })
  const click = (name: string | RegExp) => user.click(screen.getByRole('button', { name }))
  async function submit(text: string) {
    fireEvent.change(input, { target: { value: text } })
    await click(/Check identifiers/)
    return screen.findByRole('table')
  }
  return { user, input, click, submit }
}
it('explains empty checks, keeps focus and clears old results immediately', async () => {
  const { input, user, click } = setup()
  await user.type(input, '  ')
  await click(/Check identifiers/)
  expect(screen.getByRole('alert')).toHaveTextContent('Enter at least one')
  expect(input).toHaveFocus()
  await click('Load sample data')
  expect(input).toHaveValue(sample)
  await user.keyboard('{Control>}{Enter}{/Control}')
  expect(await screen.findByText('Validation results')).toBeVisible()
  await user.type(input, 'X')
  expect(screen.queryByText('Export CSV')).toBeNull()
  expect(screen.getByText(/Input changed/)).toBeVisible()
  await click('Clear all')
  expect(input).toHaveValue('')
  expect(screen.getByText('0 identifiers')).toBeVisible()
})
it('presents LLP limitations and permits copying', async () => {
  const { click, submit } = setup()
  const table = await submit('aaa-0001')
  expect(within(table).getAllByText('Not encoded')).toHaveLength(2)
  expect(within(table).getByText('Not applicable')).toBeVisible()
  await click('Copy identifier on line 1')
  expect(await navigator.clipboard.readText()).toBe('AAA-0001')
})
it('includes all errors, positional hints, warnings and a separate duplicate indicator', async () => {
  const { submit, click } = setup()
  const table = await submit('X72900XX2099XYZ12345A\n x72900xx2099xyz12345a')
  await click('Show details for line 2')
  expect(within(table).getAllByRole('listitem')).toHaveLength(5)
  expect(within(table).getByText(/Duplicate of line 1 after/)).toBeVisible()
  await click(/72900 Industry code/)
  expect(screen.getByText('Positions 2–6')).toBeVisible()
  await click('Hide details for line 2')
  expect(screen.queryByRole('list')).toBeNull()
})
it('applies only the requested correction, preserving other lines', async () => {
  const { input, submit, click } = setup()
  await submit('\nAAA–1234\n \nabc-5678')
  await click('Inspect line 2')
  await click('Use AAA-1234')
  expect(input).toHaveValue('\nAAA-1234\n \nabc-5678')
  expect(screen.queryByRole('table')).toBeNull()
})
it('intersects criteria, sorts by year, resets and paginates', async () => {
  const { user, submit, click } = setup()
  const table = await submit(
    'U12345KA2020PLC123456\nL99999MH1863PLC000002\n' + 'AAA-1234\n'.repeat(26),
  )
  expect(within(table).getAllByRole('row')).toHaveLength(26)
  await click('Next page')
  expect(screen.getByText('26–28 of 28 results')).toBeVisible()
  await click('Previous page')
  await user.selectOptions(screen.getByRole('combobox'), 'company')
  await click('Year')
  expect(within(table).getAllByRole('row')[1]).toHaveTextContent('1863')
  await user.type(screen.getByRole('searchbox'), 'pune')
  expect(screen.getByText('No matching results')).toBeVisible()
  await user.click(screen.getAllByText('Reset filters')[0]!)
  await click(/Duplicates 25/)
  expect(screen.getByText('1–25 of 25 results')).toBeVisible()
})
it('handles denied clipboard permissions and unexpected validator failures without losing text', async () => {
  const { click, input, user } = setup()
  vi.spyOn(navigator.clipboard, 'readText').mockRejectedValueOnce(new Error())
  await click('Paste')
  expect(screen.getByRole('alert')).toHaveTextContent('Clipboard access')
  vi.spyOn(batch, 'processBatch').mockRejectedValueOnce(new Error())
  await user.type(input, 'AAA-0001')
  await click(/Check identifiers/)
  expect(await screen.findByRole('alert')).toHaveTextContent('could not finish')
  expect(input).toHaveValue('AAA-0001')
  await click(/Check identifiers/)
  expect(await screen.findByRole('table')).toBeVisible()
})
it('opens the guide and privacy dialog and changes theme', async () => {
  const { click, user } = setup()
  await click('Use dark theme')
  await click('Use light theme')
  const nav = within(screen.getByRole('navigation'))
  await user.click(nav.getByText('Format guide'))
  const dialog = within(screen.getByRole('dialog'))
  await user.click(dialog.getByText('LLPIN'))
  expect(dialog.getByText('How to read an LLPIN')).toBeVisible()
  await click('Close dialog')
  await user.click(nav.getByText('Privacy'))
  expect(screen.getByText(/Checks run in memory/)).toBeVisible()
})
it('keeps edits across large input pages and marks the correct original line', async () => {
  const { user, input, click } = setup()
  await user.click(input)
  await user.paste('AAA-0001\n'.repeat(1000) + 'XYZ-9999')
  await click('Next input page')
  fireEvent.change(input, {
    target: { value: (input as HTMLTextAreaElement).value.replace('AAA-0001', 'AAA1234') },
  })
  await click('Previous input page')
  await click('Check identifiers')
  await screen.findByRole('table')
  await click('Invalid 1')
  await click('Inspect line 251')
  await click('Use AAA-1234')
  expect((input as HTMLTextAreaElement).value.split('\n')[0]).toBe('AAA-1234')
  expect(screen.getByText('1,001 identifiers')).toBeVisible()
})
