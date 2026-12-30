import type { Issue } from '../types/validation.ts'
import { issue, unsupported } from './issues.ts'
import { lengthOf } from './normalizeInput.ts'

// Keep the separator and suffix separate even if the user repeats the hyphen or omits digits.
export const llpinParts = /^[A-Z]{3}(-+)(\d*)$/

export function validateLLPIN(value: string, issues: Issue[]) {
  const match = llpinParts.exec(value)
  if (match) {
    const hyphens = match[1]!
    const digits = match[2]!
    if (hyphens.length === 1 && digits.length === 4)
      return { companyType: 'Limited Liability Partnership' }

    const separatorEnd = 3 + hyphens.length
    if (hyphens.length > 1) {
      const message =
        hyphens.length === 2
          ? 'Remove the extra hyphen at position 5.'
          : 'Remove the extra hyphens after position 4.'
      const error = issue('separator', 'separator', message, 5, separatorEnd)
      if (digits.length === 4) error.suggestion = value.slice(0, 4) + digits
      issues.push(error)
    }
    if (!digits) {
      issues.push(issue('digits', 'digits', 'Missing all four digits after the hyphen.'))
    } else if (digits.length !== 4) {
      issues.push(
        issue(
          'digits',
          'digits',
          `Expected exactly four digits after the hyphen. Found ${digits.length}.`,
          separatorEnd + 1,
          value.length,
        ),
      )
    }
    return {}
  }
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
