import { it, expect } from 'vitest'
import { toCSV } from '../src/utils/exportCSV'
import { validate, processBatch } from '../src/core/processBatch'

it('escapes quotes and CSV separators, preserves UTF-8, CRLF and code widths', () => {
  const csv = toCSV([validate('हिन्दी,"abc"\nnew'), validate('U01100KA2020PTC000001')])
  expect(csv.startsWith('\ufeff"Original line number"')).toBe(true)
  expect(csv).toContain('"हिन्दी,""abc""\nnew"')
  expect(csv).toContain('"01100","000001"')
  expect(csv.endsWith('\r\n')).toBe(true)
  expect(toCSV([])).toBe('')
})
it.each(['=1+1', ' +1234', '-cmd', '@sum', '\tplain', '\r12', '\u200b=1', '＝2', '\u0000+1'])(
  'neutralizes %j in original and normalized cells',
  (v) => {
    const csv = toCSV([validate(v)])
    expect(csv).toContain(`"1","'${v}"`)
    if (v.startsWith('=')) expect(csv).toContain(`"'${v}","'${v}"`)
  },
)
it('exports both severities and original duplicate reference lines', async () => {
  const rows = await processBatch('\nX72900XX2099XYZ12345A\nx72900xx2099xyz12345a\nAAA1234', {
    year: 2025,
  })
  const csv = toCSV(rows)
  expect(csv).toContain('"Yes","2","Position 1')
  expect(csv).toContain('unrecognized state code XX')
  expect(csv).toContain('Try AAA-1234.')
})
