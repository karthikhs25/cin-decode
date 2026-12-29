import type { Issue } from '../types/validation.ts'
import { issue, unsupported } from './issues.ts'
import { lengthOf } from './normalizeInput.ts'

export function validateLLPIN(value: string, issues: Issue[]) {
  if (/^[A-Z]{3}-[0-9]{4}$/.test(value)) return { companyType: 'Limited Liability Partnership' }
  const length = lengthOf(value)
  // Never offer a replacement that would discard a letter or a number.
  const separator = /^[A-Z]{3}([^\p{L}\p{N}])?(\d{4})$/u.exec(value)
  if (separator) {
    const message =
      separator[1] && /[\p{Dash_Punctuation}\u2212]/u.test(separator[1])
        ? 'Replace the non-standard dash at position 4 with an ASCII hyphen (-).'
        : 'LLPIN must contain a hyphen after the first three letters.'
    const suggestion = `${value.slice(0, 3)}-${separator[2]}`
    issues.push({ ...issue('separator', 'separator', message, 4), suggestion })
    return {}
  }
  const parts = value.split('-')
  if (parts.length === 1 && /^[A-Z]{3}/.test(value)) {
    issues.push(
      issue(
        'separator',
        'separator',
        'Check the characters after the first three letters. Use one ASCII hyphen followed by exactly four digits.',
        4,
        length,
      ),
      ...unsupported(value, true),
    )
    return {}
  }
  if (length !== 8)
    issues.push(
      issue(
        'llpinLength',
        'identifier',
        `Expected 8 characters, but received ${length}. Use the format AAA-1234.`,
      ),
    )
  if (!/^[A-Z]{3}$/.test(parts[0]!))
    issues.push(
      issue(
        'letters',
        'letters',
        'Begin the LLPIN with exactly three ASCII letters.',
        1,
        Math.max(1, lengthOf(parts[0]!)),
      ),
    )
  if (parts.length !== 2)
    issues.push(issue('separator', 'separator', 'Use one ASCII hyphen at position 4.', 4))
  else if (!/^[0-9]{4}$/.test(parts[1]!))
    issues.push(
      issue(
        'digits',
        'digits',
        'End the LLPIN with exactly four ASCII digits.',
        lengthOf(parts[0]!) + 2,
        length,
      ),
    )
  issues.push(...unsupported(value, true))
  return {}
}
