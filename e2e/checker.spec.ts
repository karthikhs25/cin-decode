import { expect, test, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import AxeBuilder from '@axe-core/playwright'

const messages = new Map<Page, string[]>()
const input = (page: Page) => page.getByRole('textbox', { name: 'Enter identifiers' })
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
async function check(page: Page, value?: string) {
  if (value !== undefined) await input(page).fill(value)
  await button(page, 'Check identifiers').click()
  await expect(page.getByRole('heading', { name: 'Validation results' })).toBeVisible()
}
async function noOverflow(page: Page) {
  const widths = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    window.innerWidth,
  ])
  expect(widths[0]).toBeLessThanOrEqual(widths[1]!)
  expect(
    await page
      .locator('.table-panel')
      .evaluateAll((els) => els.every((el) => el.scrollWidth <= el.clientWidth + 1)),
  ).toBe(true)
}
async function accessibility(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(
    violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary]).slice(0, 4)]),
  ).toEqual([])
}
test.beforeEach(async ({ page }) => {
  const errors: string[] = []
  messages.set(page, errors)
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('request', (r) => {
    if (r.url().startsWith('http') && !r.url().startsWith('http://127.0.0.1:4183/'))
      errors.push('Unexpected external request')
  })
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(String(r.status()))
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'CIN & LLPIN Checker' })).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
})
test.afterEach(async ({ page }) => {
  expect(messages.get(page)).toEqual([])
  messages.delete(page)
})
test('empty input, keyboard navigation, guide, theme, privacy and reload', async ({ page }) => {
  await button(page, 'Check identifiers').click()
  await expect(input(page)).toBeFocused()
  await expect(page.getByRole('alert')).toContainText('Enter at least')
  await input(page).fill(' \n\t ')
  await input(page).press('Control+Enter')
  await expect(page.getByRole('alert')).toBeVisible()
  await button(page, 'Clear all').click()
  await button(page, 'LLPIN').click()
  await expect(page.getByText('How to read an LLPIN')).toBeVisible()
  await button(page, 'CIN').click()
  await page.locator('.segment').first().focus()
  await expect(page.getByText('Position 1', { exact: true })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByText('Positions 2–6')).toBeVisible()
  const nav = page.getByRole('navigation')
  await nav.getByText('Privacy').click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(nav.getByRole('button', { name: 'Privacy' })).toBeFocused()
  await nav.getByText('Format guide').click()
  await page.getByRole('dialog').getByText('LLPIN', { exact: true }).click()
  await button(page, 'Close dialog').click()
  await button(page, 'Use dark theme').click()
  await accessibility(page)
  await button(page, 'Use light theme').click()
  await input(page).fill('AAA-1234')
  await page.reload()
  await expect(input(page)).toHaveValue('')
  const footer = page.getByRole('contentinfo')
  await expect(page.locator('a[href*="github.com"]')).toHaveCount(0)
  await expect(footer.getByRole('link', { name: 'MCA website' })).toHaveAttribute(
    'href',
    'https://www.mca.gov.in/',
  )
  await footer.getByRole('button', { name: 'Privacy' }).click()
  await expect(page.getByRole('dialog', { name: 'Privacy' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(footer.getByRole('button', { name: 'Privacy' })).toBeFocused()
})
test('theme changes apply text and background colors together', async ({ page }) => {
  for (const theme of ['dark', 'light']) {
    const transitions = await button(page, `Use ${theme} theme`).evaluate(
      async (toggle: HTMLButtonElement) => {
        toggle.click()
        // Inspect the first frame, before a short color fade can finish during an axe scan.
        await new Promise(requestAnimationFrame)
        return document
          .getAnimations()
          .filter((animation) => animation instanceof CSSTransition)
          .map((animation) => animation.transitionProperty)
          .filter((property) => property === 'color' || property === 'background-color')
      },
    )
    await expect(page.locator('.app')).toHaveAttribute('data-theme', theme)
    expect(transitions).toEqual([])
  }
})
test('the inline guide stays still when the cursor crosses the gap from L to PLC', async ({
  page,
}) => {
  await page.setViewportSize({ width: 780, height: 728 })
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  const guide = page.getByRole('region', { name: 'Format examples' })
  const listing = guide.getByRole('button', { name: /^L Listing status/ })
  const company = guide.getByRole('button', { name: /^PLC Company type/ })
  const layout = () =>
    guide.evaluate((el) => ({
      top: el.getBoundingClientRect().top,
      height: el.getBoundingClientRect().height,
      scroll: window.scrollY,
      pageHeight: document.documentElement.scrollHeight,
    }))
  const baseline = await layout()
  const first = await listing.boundingBox()
  const last = await company.boundingBox()
  const start = guide.getByText('Position 1', { exact: true })
  await page.mouse.move(first!.x + first!.width / 2, first!.y + 20)
  await expect(start).toBeVisible()
  expect(await layout()).toEqual(baseline)
  // Pause in the horizontal gap between rows, as in a diagonal pointer sweep.
  await page.mouse.move(first!.x + first!.width, (first!.y + first!.height + last!.y) / 2)
  await expect(start).toBeVisible()
  expect(await layout()).toEqual(baseline)
  await page.mouse.move(last!.x + last!.width / 2, last!.y + 20)
  await expect(guide.getByText('Positions 13–15')).toBeVisible()
  expect(await layout()).toEqual(baseline)
  await page.mouse.move(1, 1)
  await expect(guide.getByText('Positions 13–15')).not.toBeVisible()
  expect(await layout()).toEqual(baseline)
})
test('the format dialog keeps its position when explanations wrap', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.getByRole('navigation').getByRole('button', { name: 'Format guide' }).click()
  const dialog = page.getByRole('dialog')
  const baseline = await dialog.boundingBox()
  for (const [label, position] of [
    ['L Listing status', 'Position 1'],
    ['PLC Company type', 'Positions 13–15'],
    ['MH State', 'Positions 7–8'],
  ] as const) {
    await dialog.getByRole('button', { name: new RegExp('^' + label) }).hover()
    await expect(dialog.getByText(position, { exact: true })).toBeVisible()
    expect(await dialog.boundingBox()).toEqual(baseline)
  }
})
test('single valid, single invalid, pasted HTML, stale results and explicit correction', async ({
  page,
}) => {
  await input(page).fill('l17110mh1973plc019786')
  await input(page).press('Control+Enter')
  await expect(page.locator('.detail')).toContainText('Public Limited Company')
  await expect(page.locator('.detail')).toContainText('019786')
  await input(page).fill('aaa–1234')
  await expect(page.getByText('Export CSV')).toHaveCount(0)
  await expect(page.getByText(/Input changed/)).toBeVisible()
  await check(page)
  await expect(page.locator('.detail')).toContainText('non-standard dash')
  await button(page, 'Use AAA-1234').click()
  await expect(input(page)).toHaveValue('AAA-1234')
  await check(page)
  await expect(page.locator('.detail')).toContainText('Not encoded')
  await check(page, '<img src=x onerror=alert(1)>\n12345678')
  await expect(page.locator('.results img')).toHaveCount(0)
  await expect(page.locator('.result .badge.invalid')).toHaveCount(2)
  await button(page, 'Clear all').click()
  await expect(page.locator('.results')).toHaveCount(0)
})
test('explains malformed LLPINs and only fixes the selected extra hyphen', async ({ page }) => {
  await check(page, 'AAA--1234\nAAA-\nABC-1234567')
  await expect(page.locator('.result .badge.invalid')).toHaveCount(3)
  const details = page.locator('.detail')
  await button(page, 'Show details for line 2').click()
  await expect(details).toContainText('Missing all four digits')
  await button(page, 'Show details for line 3').click()
  await expect(details).toContainText('Expected exactly four digits after the hyphen. Found 7.')
  await button(page, 'Show details for line 1').click()
  await expect(details).toContainText('Remove the extra hyphen at position 5')
  await button(page, 'Use AAA-1234').click()
  await expect(input(page)).toHaveValue('AAA-1234\nAAA-\nABC-1234567')
  await check(page)
  await expect(page.locator('.result .badge.valid')).toHaveCount(1)
  await expect(page.locator('.result .badge.invalid')).toHaveCount(2)
})
test('paste, filters, sorting, warnings, copy and no matches', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.evaluate(() => navigator.clipboard.writeText('AAA-1234'))
  await button(page, 'Paste').click()
  await expect(input(page)).toHaveValue('AAA-1234')
  await button(page, 'Load sample data').click()
  await check(page)
  await button(page, 'Copy invalid').click()
  expect((await page.evaluate(() => navigator.clipboard.readText())).replaceAll('\r', '')).toBe(
    'AAA1234\nX72900XX2099XYZ12345A',
  )
  await button(page, 'Copy line 1').click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('L17110MH1973PLC019786')
  await page.locator('.stats .review').click()
  await expect(page.locator('.result')).toHaveCount(2)
  await button(page, 'Show details for line 7').click()
  await expect(page.locator('.detail')).toContainText('PLN appears in Gazette')
  await page.locator('.stats .duplicate').click()
  await expect(page.locator('.result')).toHaveCount(1)
  await page.getByRole('combobox').selectOption('company')
  await expect(page.getByText('No matching results')).toBeVisible()
  await page.locator('.empty button').click()
  await button(page, 'Line').click()
  await expect(page.locator('.result').first().locator('.line')).toContainText('10')
  await page.locator('.stats .invalid').click()
  await button(page, 'Show details for line 9').click()
  await expect(page.locator('.issues li')).toHaveCount(5)
  await page.locator('.stats .all').click()
  await page.getByRole('searchbox').fill('maharashtra')
  await expect(page.locator('.result')).toHaveCount(2)
  await page.locator('.toolbar .reset').click()
  await page.locator('.stats .valid').click()
  await expect(page.locator('.result')).toHaveCount(6)
})
test('downloads actual UTF-8 CSV files in all three scopes and handles empty selections', async ({
  page,
}) => {
  await check(page, 'U01100KA2020PTC000001\nAAA-0001\n=2+3\nu72900xx2020ptc123456')
  await page.getByRole('combobox').selectOption('llp')
  for (const [label, matched] of [
    ['All results (4)', 4],
    ['Filtered results (1)', 1],
    ['Invalid identifiers (1)', 1],
  ] as const) {
    await button(page, 'Export CSV').click()
    const event = page.waitForEvent('download')
    await button(page, label).click()
    const download = await event
    expect(download.suggestedFilename()).toMatch(
      /^cin-validation-(results|filtered|invalid)-\d{4}-\d\d-\d\d\.csv$/,
    )
    const csv = await readFile(await download.path(), 'utf8')
    expect(csv.startsWith('\uFEFF')).toBe(true)
    expect(csv.trim().split('\r\n')).toHaveLength(matched + 1)
    if (label.startsWith('All')) expect(csv).toContain('"01100","000001"')
    if (label.startsWith('Filtered')) expect(csv).toContain('AAA-0001')
    if (label.startsWith('Invalid')) expect(csv).toContain('"\'=2+3"')
  }
  await page.getByRole('searchbox').fill('nothing')
  await button(page, 'Export CSV').click()
  await expect(button(page, 'Filtered results (0)')).toBeDisabled()
  await button(page, 'Close export').click()
  await check(page, 'AAA-0001\nXYZ-1234')
  await expect(button(page, 'Copy invalid')).toBeDisabled()
  await button(page, 'Export CSV').click()
  await expect(button(page, 'Invalid identifiers (0)')).toBeDisabled()
})
for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`responsive at ${width}px, including long lines and expanded details`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 })
    await noOverflow(page)
    await check(
      page,
      [
        'L17110MH1973PLC019786',
        'U12345AN2020FLC001234',
        'AAA-0001',
        'AAA-0001',
        'X72900XX2099XYZ12345A',
        'x'.repeat(100000),
      ].join('\n'),
    )
    const stats = page.locator('.stats .duplicate')
    const count = await stats.locator('strong').boundingBox()
    const box = await stats.boundingBox()
    if (width <= 720)
      expect(Math.abs(count!.x + count!.width / 2 - box!.x - box!.width / 2)).toBeLessThan(2)
    expect(await page.locator('thead').isVisible()).toBe(width > 980)
    for (const n of [1, 2, 3, 5, 6]) {
      await button(page, `Show details for line ${n}`).click()
      await noOverflow(page)
    }
    await expect(page.locator('.detail-body')).toContainText('preview')
    await page.locator('footer').getByText('Format guide').click()
    const dialog = page.getByRole('dialog')
    expect(await dialog.evaluate((el) => el.clientWidth >= el.scrollWidth)).toBe(true)
    await page.keyboard.press('Escape')
  })
}
test('axe automated accessibility scan of entry and mixed results', async ({ page }) => {
  await accessibility(page)
  await button(page, 'Load sample data').click()
  await check(page)
  await button(page, 'Show details for line 9').click()
  await accessibility(page)
  await page.setViewportSize({ width: 375, height: 820 })
  await accessibility(page)
})
test('50,000 rows with bounded DOM, pagination, cancellation and a fresh retry', async ({
  page,
}) => {
  test.setTimeout(90000)
  const text = Array.from(
    { length: 50000 },
    (_, i) => `U01100KA2020PTC${String(i).padStart(6, '0')}`,
  ).join('\n')
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.evaluate((text) => navigator.clipboard.writeText(text), text)
  await input(page).press('Control+v')
  await expect(page.getByText('50,000 identifiers')).toBeVisible()
  await expect(page.getByText(/Editing lines 1–250 of 50000/)).toBeVisible()
  await button(page, 'Next input page').click()
  await expect(input(page)).toHaveValue(/^U01100KA2020PTC000250/)
  await button(page, 'Previous input page').click()
  await button(page, 'Check identifiers').click()
  await button(page, 'Cancel').click({ timeout: 8000 })
  await expect(page.getByText(/Check cancelled/)).toBeVisible()
  await expect(page.locator('.result')).toHaveCount(0)
  const elapsed = await page.evaluate(async () => {
    const start = performance.now()
    document.querySelector<HTMLButtonElement>('.primary')!.click()
    while (!document.querySelector('.result')) await new Promise(requestAnimationFrame)
    await new Promise(requestAnimationFrame)
    return performance.now() - start
  })
  console.log(`50,000 unique CINs, submit through rendered page: ${elapsed.toFixed(1)} ms`)
  await expect(page.locator('.result')).toHaveCount(25)
  await expect(page.getByText('1–25 of 50000 results')).toBeVisible()
  await button(page, 'Next page').click()
  await expect(page.locator('.result').first().locator('.line')).toContainText('26')
  await page.getByRole('searchbox').fill('PTC049999')
  await expect(page.locator('.result')).toHaveCount(1)
  await expect(page.locator('.result .line')).toContainText('50000')
})
