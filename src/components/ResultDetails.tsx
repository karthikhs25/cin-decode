import { CircleAlert, TriangleAlert, Copy, CornerUpLeft } from 'lucide-react'
import type { ValidationResult } from '../types/validation'
import { Breakdown } from './Breakdown'
import { lengthOf } from '../core/normalizeInput'

export interface RowActions {
  copy: (value: string) => void
  correct: (line: number, value: string) => void
}
export function Identifier({ row }: { row: ValidationResult }) {
  const text = row.normalizedInput
  const chars = Array.from(text.slice(0, 160))
  return (
    <bdi className="identifier" dir="ltr">
      {chars.map((char, i) => {
        const issue = row.issues.find(
          (p) =>
            p.startPosition &&
            p.startPosition <= i + 1 &&
            (p.endPosition ?? p.startPosition) >= i + 1,
        )
        return issue ? (
          <mark key={i} className={issue.severity}>
            {/\s/.test(char) ? '␣' : char}
          </mark>
        ) : (
          char
        )
      })}
      {text.length > 160 ? '…' : ''}
    </bdi>
  )
}

export function ResultDetails({ row, copy, correct }: { row: ValidationResult } & RowActions) {
  const isCompany = row.entityType === 'company'
  const llp = row.entityType === 'llp'
  const long = row.normalizedInput.length > 160
  return (
    <div className="detail-body">
      <div className="flex items-center gap-3 flex-wrap detail-title">
        <strong>{row.detection}</strong>
        <Identifier row={row} />
        <button
          className="icon-btn"
          aria-label={`Copy identifier on line ${row.lineNumber}`}
          onClick={() => copy(row.normalizedInput)}
        >
          <Copy />
        </button>
      </div>
      {long && (
        <p className="small">
          Showing a preview of {lengthOf(row.normalizedInput).toLocaleString('en-US')} characters.
          Copy or export for the complete value.
        </p>
      )}
      {row.originalInput !== row.normalizedInput && (
        <p className="small">
          Original input{' '}
          <bdi className="identifier">
            {row.originalInput.slice(0, 160)}
            {row.originalInput.length > 160 ? '…' : ''}
          </bdi>
        </p>
      )}
      {row.isDuplicate && (
        <p className="small">Duplicate of line {row.duplicateOfLine} after normalization.</p>
      )}
      {row.issues.length > 0 && (
        <ul className="issues">
          {row.issues.map((i, index) => (
            <li key={index} className={i.severity}>
              {i.severity === 'error' ? <CircleAlert /> : <TriangleAlert />}
              <div>
                <strong>{i.severity === 'error' ? 'Error' : 'Review'}</strong> · {i.message}
                {i.suggestion && (
                  <button className="fix" onClick={() => correct(row.lineNumber, i.suggestion!)}>
                    <CornerUpLeft size={15} />
                    Use {i.suggestion}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {isCompany && !long && lengthOf(row.normalizedInput) === 21 && (
        <>
          <Breakdown row={row} />
          <p className="small mt-4">
            Listing status reflects the CIN. Confirm current exchange listing separately.
          </p>
        </>
      )}
      {llp && row.status === 'valid' && (
        <>
          <dl className="llp-details">
            {[
              ['Entity type', 'LLP'],
              ['Company classification', row.companyType],
              ['Listing status', 'Not applicable'],
              ['State', 'Not encoded'],
              ['Incorporation year', 'Not encoded'],
            ].map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="small">
            An LLPIN does not encode a state or incorporation year. Look up the LLP in MCA master
            data for these details.
          </p>
        </>
      )}
    </div>
  )
}
