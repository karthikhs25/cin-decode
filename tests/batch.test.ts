import { it, expect } from 'vitest'
import { validate, processBatch } from '../src/core/processBatch'
import { countIdentifiers, splitLines } from '../src/core/normalizeInput'
it.each(['AAA-0001', 'AAA-1234', 'ABC-5678', 'XYZ-9999'])(
  'does not infer state or year from %s',
  (value) => {
    expect(validate(value)).toMatchObject({
      status: 'valid',
      detection: 'LLPIN',
      entityType: 'llp',
      companyType: 'Limited Liability Partnership',
      state: null,
      incorporationYear: null,
      listingStatus: null,
      registrationNumber: null,
    })
  },
)
it.each([
  'AAA1234',
  'AA-1234',
  'AAAA-1234',
  'AAA-123',
  'AAA-12345',
  'AAA@1234',
  '123-ABCD',
  'AAA-1A34',
  'A1A-1234',
  'AAA-१२३४',
])('diagnoses %s', (value) => {
  expect(validate(value)).toMatchObject({ status: 'invalid', detection: 'LLPIN candidate' })
})
it.each([
  ['AAA--1234', 'AAA-1234', 5],
  [' abc---0007 ', 'ABC-0007', 6],
] as const)('pinpoints extra hyphens in %s and preserves every digit', (value, suggestion, end) => {
  const row = validate(value)
  expect(row).toMatchObject({ status: 'invalid', detection: 'LLPIN candidate', entityType: 'llp' })
  expect(row.issues).toContainEqual(
    expect.objectContaining({
      code: 'separator',
      message: expect.stringMatching(/extra hyphen/i),
      startPosition: 5,
      endPosition: end,
      suggestion,
    }),
  )
  expect(validate(suggestion).status).toBe('valid')
})
it.each([
  ['AAA-', /missing.*four digits/i],
  ['ABC-1234567', /exactly four digits.*found 7/i],
  ['ABC-123', /exactly four digits.*found 3/i],
] as const)(
  'explains the wrong digit count in %s without guessing a replacement',
  (value, message) => {
    const row = validate(value)
    expect(row).toMatchObject({
      status: 'invalid',
      detection: 'LLPIN candidate',
      entityType: 'llp',
    })
    expect(row.issues).toContainEqual(
      expect.objectContaining({ code: 'digits', message: expect.stringMatching(message) }),
    )
    expect(row.issues.some((i) => i.suggestion)).toBe(false)
  },
)
it('reports both extra hyphens and an incomplete suffix without offering a partial fix', () => {
  const row = validate('AAA--12')
  expect(row.issues.map((i) => i.code)).toEqual(expect.arrayContaining(['separator', 'digits']))
  expect(row.issues.some((i) => i.suggestion)).toBe(false)
})
it.each(['', '12345678', 'QWERTYUI', 'dash-here', '<script>alert(1)</script>', 'A'.repeat(21)])(
  'treats %s as unknown',
  (value) => {
    expect(validate(value)).toMatchObject({
      status: 'invalid',
      entityType: 'unknown',
      detection: 'Unknown',
    })
  },
)
it('does not silently choose which alphanumeric character to discard', () => {
  for (const text of ['AAA12345', 'AAAA1234', 'AAA１1234']) {
    const row = validate(text)
    expect(row.status).toBe('invalid')
    expect(row.issues.some((i) => i.suggestion)).toBe(false)
  }
})
it.each(['AAA1234', 'AAA–1234', 'AAA−1234', 'AAA@1234', 'AAA 1234'])(
  'offers explicit correction for %s',
  (value) => {
    const row = validate(value)
    expect(row.normalizedInput).toBe(value)
    expect(row.issues[0]).toMatchObject({
      code: 'separator',
      suggestion: 'AAA-1234',
      startPosition: 4,
    })
  },
)
it('preserves raw lines, normalizes only ASCII case, and tracks the first occurrence', async () => {
  const input =
    '\t aaa-1234 \r\n  \r aaa-1234\nAAA-1234\u2028L17110MH1973PLC019786\u2029ABC-5678\u0085ßſı'
  expect(countIdentifiers(splitLines(input))).toBe(6)
  const rows = await processBatch(input)
  expect(rows.map((r) => r.lineNumber)).toEqual([1, 3, 4, 5, 6, 7])
  expect(rows[0]).toMatchObject({
    originalInput: '\t aaa-1234 ',
    normalizedInput: 'AAA-1234',
    isDuplicate: false,
  })
  expect(
    rows.slice(1, 3).every((r) => r.status === 'valid' && r.isDuplicate && r.duplicateOfLine === 1),
  ).toBe(true)
  expect(rows.at(-1)?.normalizedInput).toBe('ßſı')
  expect(await processBatch(' \r\n\t\n \u00a0')).toEqual([])
})
it('preserves internal whitespace, emoji positions and full-width digits', () => {
  for (const char of [' ', '０', '\t', '🙂', '\u200b']) {
    const r = validate(`L17${char}10MH1973PLC019786`)
    expect(r.issues.map((i) => i.code)).toEqual(['industry', 'unsupported'])
    expect(r.issues[1]?.startPosition).toBe(4)
    expect(r.registrationNumber).toBe('019786')
  }
})
it('bounds diagnostics without dropping long inputs', async () => {
  const line = 'L17110MH' + '!'.repeat(250000)
  const rows = await processBatch(line + '\nAAA-0001')
  expect(rows[0]?.normalizedInput).toBe(line)
  expect(rows[0]?.issues.length).toBeLessThanOrEqual(9)
  expect(rows[1]?.status).toBe('valid')
})
it('processes complete batches and supports cancellation before committing', async () => {
  const input = 'aaa-0001\n'.repeat(10000)
  const progress: number[] = []
  const rows = await processBatch(input, { onProgress: (p) => progress.push(p) })
  expect(rows).toHaveLength(10000)
  expect(rows.at(-1)?.duplicateOfLine).toBe(1)
  expect(progress[0]).toBe(0)
  expect(progress.at(-1)).toBe(100)
  const controller = new AbortController()
  await expect(
    processBatch(input, { signal: controller.signal, onProgress: () => controller.abort() }),
  ).rejects.toMatchObject({ name: 'AbortError' })
})
