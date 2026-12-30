import type { Detection } from '../types/validation.ts'
import { llpinParts } from './validateLLPIN.ts'

export function detectIdentifier(value: string): Detection {
  if (/^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/.test(value)) return 'CIN'
  if (/^[A-Z]{3}-[0-9]{4}$/.test(value)) return 'LLPIN'
  if (/^[LU][0-9]{3}/.test(value) || /^.[0-9]{5}[A-Z]{2}[0-9]{2}/u.test(value))
    return 'CIN candidate'
  if (value.length >= 15 && value.length <= 48) {
    const chars = Array.from(value)
    const part = (a: number, b: number) => chars.slice(a, b).join('')
    if (chars.length === 21) {
      // Recognize a multi-error CIN by alignment, even when no field is perfect.
      const numberSlots = part(1, 6) + part(8, 12) + part(15, 21)
      const letterSlots = part(6, 8) + part(12, 15)
      if (
        (numberSlots.match(/[0-9]/g)?.length ?? 0) >= 11 &&
        (letterSlots.match(/[A-Z]/g)?.length ?? 0) >= 3
      )
        return 'CIN candidate'
    }
    const signals = [
      /^[LU]$/.test(part(0, 1)),
      /^\d{5}$/.test(part(1, 6)),
      /^[A-Z]{2}$/.test(part(6, 8)),
      /^\d{4}$/.test(part(8, 12)),
      /^[A-Z]{3}$/.test(part(12, 15)),
      /^\d{6}$/.test(part(15, 21)),
    ]
    if (signals.filter(Boolean).length >= 4 || (signals[0] && /\d{4}[A-Z]{3}\d{4,}$/.test(value)))
      return 'CIN candidate'
  }
  if (
    value.length <= 18 &&
    (llpinParts.test(value) ||
      /^[A-Z]{3}.\d{3,5}$/u.test(value) ||
      /^[A-Z]{3}\d{4}$/.test(value) ||
      /^[A-Z]{2,4}[-\p{Dash_Punctuation}\u2212]\d{1,6}$/u.test(value) ||
      /^.{3}-\d{4}$/u.test(value) ||
      /^[A-Z]{3}-.{4}$/u.test(value) ||
      /^\d{3}-[A-Z]{4}$/.test(value))
  )
    return 'LLPIN candidate'
  return 'Unknown'
}
