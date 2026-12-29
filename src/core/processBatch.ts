import type { Details, Issue, ValidationResult } from '../types/validation.ts'
import { normalize, splitLines } from './normalizeInput.ts'
import { detectIdentifier } from './detectIdentifier.ts'
import { validateCIN } from './validateCIN.ts'
import { validateLLPIN } from './validateLLPIN.ts'
import { issue, unsupported } from './issues.ts'

const blank: Details = {
  listingStatus: null,
  industryCode: null,
  stateCode: null,
  state: null,
  office: null,
  incorporationYear: null,
  companyType: null,
  companyTypeCode: null,
  registrationNumber: null,
}

export function validate(
  originalInput: string,
  currentYear = new Date().getFullYear(),
  lineNumber = 1,
): ValidationResult {
  const normalizedInput = normalize(originalInput)
  const detection = detectIdentifier(normalizedInput)
  const issues: Issue[] = []
  const entityType = detection.startsWith('CIN')
    ? 'company'
    : detection.startsWith('LLPIN')
      ? 'llp'
      : 'unknown'
  let fields: Partial<Details> = {}
  if (entityType === 'company') fields = validateCIN(normalizedInput, currentYear, issues)
  else if (entityType === 'llp') fields = validateLLPIN(normalizedInput, issues)
  else
    issues.push(
      issue(
        'unknown',
        'identifier',
        'Unrecognized identifier. Enter a 21-character CIN or an LLPIN like AAA-1234.',
      ),
      ...unsupported(normalizedInput, true),
    )
  const status = issues.some((i) => i.severity === 'error')
    ? 'invalid'
    : issues.length
      ? 'review'
      : 'valid'
  return {
    ...blank,
    ...fields,
    lineNumber,
    originalInput,
    normalizedInput,
    detection,
    entityType,
    status,
    issues,
    isDuplicate: false,
  }
}

interface BatchOptions {
  year?: number
  signal?: AbortSignal
  onProgress?: (percentage: number) => void
}
export async function processBatch(
  input: string,
  { year = new Date().getFullYear(), signal, onProgress }: BatchOptions = {},
): Promise<ValidationResult[]> {
  const seen = new Map<string, number>()
  const rows: ValidationResult[] = []
  const lines = splitLines(input)
  // Yield on a time budget. A fixed count also guarantees a cancellable first paint.
  let lastYield = performance.now()
  for (const [i, line] of lines.entries()) {
    if (i % 128 === 0) {
      signal?.throwIfAborted()
      if ((i === 0 && lines.length >= 2000) || performance.now() - lastYield >= 12) {
        onProgress?.(Math.floor((i * 100) / lines.length))
        await new Promise((resolve) => setTimeout(resolve, 0))
        signal?.throwIfAborted()
        lastYield = performance.now()
      }
    }
    if (!line.trim()) continue
    const row = validate(line, year, i + 1)
    const first = seen.get(row.normalizedInput)
    if (first !== undefined) {
      row.isDuplicate = true
      row.duplicateOfLine = first
    } else seen.set(row.normalizedInput, row.lineNumber)
    rows.push(row)
  }
  onProgress?.(100)
  return rows
}
