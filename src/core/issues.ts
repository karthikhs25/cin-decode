import type { Field, Issue } from '../types/validation.ts'
export function issue(
  code: string,
  field: Field,
  message: string,
  startPosition?: number,
  endPosition = startPosition,
  severity: Issue['severity'] = 'error',
): Issue {
  return { code, field, message, startPosition, endPosition, severity }
}

export function unsupported(value: string, allowHyphen = false): Issue[] {
  const invalid = allowHyphen ? /[^A-Z0-9-]/u : /[^A-Z0-9]/u
  const first = value.search(invalid)
  if (first === -1) return []
  // Bound diagnostic output even for a long line pasted from another document.
  const errors: Issue[] = []
  let i = first
  for (const char of value.slice(first)) {
    if (errors.length >= 8) break
    if (invalid.test(char)) {
      const point = char.codePointAt(0)!
      const name = /\s/u.test(char)
        ? 'whitespace'
        : `character U+${point.toString(16).toUpperCase().padStart(4, '0')}`
      errors.push(
        issue(
          'unsupported',
          'identifier',
          `Unsupported ${name} at position ${i + 1}. Use ASCII letters and digits${allowHyphen ? ' with a standard hyphen' : ''}.`,
          i + 1,
        ),
      )
    }
    i++
  }
  return errors
}
