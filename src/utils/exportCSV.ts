import type { ValidationResult } from '../types/validation.ts'

const headers = [
  'Original line number',
  'Original input',
  'Normalized identifier',
  'Validation status',
  'Entity type',
  'Listing status',
  'State code',
  'State',
  'Incorporation year',
  'Company type code',
  'Company type',
  'Industry code',
  'Registration number',
  'Duplicate status',
  'Duplicate reference line',
  'Errors',
  'Warnings',
  'Registration office alias',
]
export const statusLabels = { valid: 'Valid format', invalid: 'Invalid', review: 'Needs review' }
export const entityLabels = { llp: 'LLP', company: 'Company', unknown: 'Unknown' }

function cell(value: string | number | undefined | null) {
  const text = String(value ?? '')
  // Quote every cell and neutralize formula prefixes even after invisible whitespace.
  const unsafe = /^[\s\p{Cc}\p{Cf}]*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(text)
  return `"${unsafe ? "'" : ''}${text.replaceAll('"', '""')}"`
}
export function toCSV(rows: ValidationResult[]) {
  if (!rows.length) return ''
  const lines = [headers.map(cell).join(',')]
  for (const r of rows) {
    const messages = (severity: 'warning' | 'error') =>
      r.issues
        .filter((i) => i.severity === severity)
        .map((i) => i.message + (i.suggestion ? ` Try ${i.suggestion}.` : ''))
        .join(' | ')
    lines.push(
      [
        r.lineNumber,
        r.originalInput,
        r.normalizedInput,
        statusLabels[r.status],
        entityLabels[r.entityType],
        r.listingStatus,
        r.stateCode,
        r.state,
        r.incorporationYear,
        r.companyTypeCode,
        r.companyType,
        r.industryCode,
        r.registrationNumber,
        r.isDuplicate ? 'Yes' : 'No',
        r.duplicateOfLine,
        messages('error'),
        messages('warning'),
        r.office,
      ]
        .map(cell)
        .join(','),
    )
  }
  return '\uFEFF' + lines.join('\r\n') + '\r\n'
}

export function downloadCSV(rows: ValidationResult[], scope: string) {
  if (!rows.length) return
  const url = URL.createObjectURL(new Blob([toCSV(rows)], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `cin-validation-${scope}-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
