export type Status = 'valid' | 'invalid' | 'review'
export type Entity = 'company' | 'llp' | 'unknown'
export type Detection = 'CIN' | 'LLPIN' | 'CIN candidate' | 'LLPIN candidate' | 'Unknown'
export type Field =
  | 'identifier'
  | 'listing'
  | 'industry'
  | 'state'
  | 'year'
  | 'companyType'
  | 'registration'
  | 'letters'
  | 'separator'
  | 'digits'
export interface Issue {
  code: string
  field: Field
  message: string
  severity: 'error' | 'warning'
  startPosition?: number
  endPosition?: number
  suggestion?: string
}
export interface Details {
  listingStatus: 'Listed' | 'Unlisted' | null
  industryCode: string | null
  stateCode: string | null
  state: string | null
  office: string | null
  incorporationYear: number | null
  companyTypeCode: string | null
  companyType: string | null
  registrationNumber: string | null
}
export interface ValidationResult extends Details {
  lineNumber: number
  originalInput: string
  normalizedInput: string
  entityType: Entity
  detection: Detection
  status: Status
  issues: Issue[]
  isDuplicate: boolean
  duplicateOfLine?: number
}
