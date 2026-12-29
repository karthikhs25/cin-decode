import { companyTypes, jurisdictions, offices } from '../data/reference.ts'
import type { Details, Issue, Field } from '../types/validation.ts'
import { issue, unsupported } from './issues.ts'
import { lengthOf } from './normalizeInput.ts'

function listing(value: string, issues: Issue[]) {
  if (value === 'L') return 'Listed'
  if (value === 'U') return 'Unlisted'
  issues.push(issue('listing', 'listing', `Position 1 must contain L or U. Found ${value}.`, 1))
  return null
}

function checkCharacters(
  value: string,
  field: Field,
  start: number,
  pattern: RegExp,
  message: string,
  issues: Issue[],
) {
  const wrong = Array.from(value).flatMap((char, i) => (pattern.test(char) ? [] : [start + i]))
  if (!wrong.length) return true
  issues.push(issue(field, field, message, wrong[0], wrong.at(-1)))
  return false
}
function year(value: string, currentYear: number, issues: Issue[]) {
  if (
    !checkCharacters(
      value,
      'year',
      9,
      /[0-9]/,
      'Positions 9–12 must contain four digits for the incorporation year.',
      issues,
    )
  )
    return null
  const y = Number(value)
  if (!y) issues.push(issue('zeroYear', 'year', 'Incorporation year cannot be 0000.', 9, 12))
  else if (y > currentYear)
    issues.push(
      issue('futureYear', 'year', `Incorporation year ${y} cannot be in the future.`, 9, 12),
    )
  else if (y < 1800)
    issues.push(
      issue(
        'earlyYear',
        'year',
        `Year ${value} is unusually early. Confirm it against MCA records.`,
        9,
        12,
        'warning',
      ),
    )
  return y && y <= currentYear ? y : null
}
function jurisdiction(value: string, issues: Issue[]) {
  if (
    !checkCharacters(
      value,
      'state',
      7,
      /[A-Z]/,
      'Positions 7–8 must contain two letters for the state code.',
      issues,
    )
  )
    return {}
  const state = jurisdictions[value] ?? null
  if (!state)
    issues.push(
      issue(
        'unknownState',
        'state',
        `Positions 7–8 contain the unrecognized state code ${value}. Check the jurisdiction in MCA records.`,
        7,
        8,
        'warning',
      ),
    )
  return { stateCode: value, state, office: offices[value] ?? null }
}
function classification(value: string, issues: Issue[]) {
  if (
    !checkCharacters(
      value,
      'companyType',
      13,
      /[A-Z]/,
      'Positions 13–15 must contain three letters for the company type.',
      issues,
    )
  )
    return {}
  const companyType = companyTypes[value] ?? null
  if (!companyType) {
    const hint =
      value === 'PLN'
        ? 'PLN appears in Gazette records, but its meaning is unconfirmed.'
        : 'Check the classification in MCA records.'
    issues.push(
      issue(
        'unknownType',
        'companyType',
        `Positions 13–15 contain an unrecognized company type ${value}. ${hint}`,
        13,
        15,
        'warning',
      ),
    )
  }
  return { companyTypeCode: value, companyType }
}

export function validateCIN(value: string, currentYear: number, issues: Issue[]): Partial<Details> {
  const length = lengthOf(value)
  if (length !== 21) {
    issues.push(
      issue(
        'cinLength',
        'identifier',
        `Expected 21 characters, but received ${length}. Check for missing or extra characters.`,
      ),
      ...unsupported(value),
    )
    return {}
  }
  const chars = Array.from(value)
  const take = (from: number, to: number) => chars.slice(from - 1, to).join('')
  const listingStatus = listing(chars[0]!, issues)
  const industryCode = checkCharacters(
    take(2, 6),
    'industry',
    2,
    /[0-9]/,
    'Positions 2–6 must contain five digits.',
    issues,
  )
    ? take(2, 6)
    : null
  const state = jurisdiction(take(7, 8), issues)
  const incorporationYear = year(take(9, 12), currentYear, issues)
  const type = classification(take(13, 15), issues)
  const registrationNumber = checkCharacters(
    take(16, 21),
    'registration',
    16,
    /[0-9]/,
    'Registration number must contain exactly six digits at positions 16–21.',
    issues,
  )
    ? take(16, 21)
    : null
  issues.push(...unsupported(value))
  return { listingStatus, industryCode, ...state, incorporationYear, ...type, registrationNumber }
}
