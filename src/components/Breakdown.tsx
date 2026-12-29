import { useState, useId } from 'react'
import { Braces, CircleAlert, Info, TriangleAlert } from 'lucide-react'
import type { Field, ValidationResult } from '../types/validation'
import { examples } from '../data/samples'
import { validate } from '../core/processBatch'

interface Part {
  field: Field
  label: string
  from: number
  to: number
  hint: string
  value?: string | null
}
function getParts(row: ValidationResult): Part[] {
  if (row.entityType === 'llp')
    return [
      {
        field: 'letters',
        label: 'Letter prefix',
        from: 1,
        to: 3,
        hint: 'Three letters from A to Z',
        value: 'Three letters',
      },
      {
        field: 'separator',
        label: 'Separator',
        from: 4,
        to: 4,
        hint: 'A standard ASCII hyphen (-)',
        value: 'Hyphen',
      },
      {
        field: 'digits',
        label: 'Number',
        from: 5,
        to: 8,
        hint: 'Four digits, including any leading zeros',
        value: 'Four digits',
      },
    ]
  return [
    {
      field: 'listing',
      label: 'Listing status',
      from: 1,
      to: 1,
      hint: 'L means listed and U means unlisted. This reflects the code only.',
      value: row.listingStatus,
    },
    {
      field: 'industry',
      label: 'Industry code',
      from: 2,
      to: 6,
      hint: 'Five digits. Older codes such as 99999 are allowed.',
      value: row.industryCode,
    },
    {
      field: 'state',
      label: 'State',
      from: 7,
      to: 8,
      hint: 'The registration jurisdiction. PN denotes Pune and TZ denotes Coimbatore.',
      value: row.office ? `${row.state} (${row.office})` : row.state,
    },
    {
      field: 'year',
      label: 'Incorporation year',
      from: 9,
      to: 12,
      hint: 'Four digits, up to the current year. Historical years are supported.',
      value: row.incorporationYear == null ? null : String(row.incorporationYear).padStart(4, '0'),
    },
    {
      field: 'companyType',
      label: 'Company type',
      from: 13,
      to: 15,
      hint: 'A three-letter classification independent of listing status.',
      value: row.companyType,
    },
    {
      field: 'registration',
      label: 'Registration no.',
      from: 16,
      to: 21,
      hint: 'Six digits assigned by the Registrar of Companies, including leading zeros.',
      value: row.registrationNumber,
    },
  ]
}

export function Breakdown({ row }: { row: ValidationResult }) {
  const hintId = useId()
  const [selected, setSelected] = useState<Field>()
  const [preview, setPreview] = useState<Field>()
  const chars = Array.from(row.normalizedInput)
  const parts = getParts(row)
  const active = preview ?? selected
  return (
    <div>
      <div
        className={`segments ${row.entityType === 'llp' ? 'llp' : ''}`}
        role="group"
        aria-label="Identifier segments"
        onPointerLeave={() => setPreview(undefined)}
      >
        {parts.map((part) => {
          const { field, label, from, to, value } = part
          const issue = row.issues.find((i) => i.field === field)
          return (
            <button
              type="button"
              key={field}
              className={`segment ${issue?.severity ?? ''}`}
              aria-label={`${chars.slice(from - 1, to).join('')} ${label} ${value ?? (issue?.severity === 'warning' ? 'Unrecognized' : 'Invalid')}`}
              aria-pressed={selected === field}
              aria-describedby={active === field ? hintId : undefined}
              data-active={active === field}
              onClick={() => {
                setSelected(selected === field ? undefined : field)
                setPreview(undefined)
              }}
              onFocus={() => setPreview(field)}
              onBlur={() => setPreview(undefined)}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setPreview(field)
              }}
            >
              <span className="chunk">
                {issue &&
                  (issue.severity === 'error' ? (
                    <CircleAlert size={15} />
                  ) : (
                    <TriangleAlert size={15} />
                  ))}
                {chars.slice(from - 1, to).join('')}
              </span>
              <span className="field-name">{label}</span>
              <span className="field-value">
                {value ?? (issue?.severity === 'warning' ? 'Unrecognized' : 'Invalid')}
              </span>
            </button>
          )
        })}
      </div>
      <div id={hintId} className="part-hint" aria-live="polite" aria-atomic="true">
        <Info size={16} aria-hidden="true" />
        <span aria-hidden={active !== undefined}>
          Select a segment to see its position and meaning.
        </span>
        {parts.map(({ field, from, to, hint }) => (
          <span key={field} aria-hidden={active !== field}>
            <strong>{from === to ? `Position ${from}` : `Positions ${from}–${to}`}</strong>
            {' · '}
            {row.issues.find((issue) => issue.field === field)?.message ?? hint}
          </span>
        ))}
      </div>
    </div>
  )
}

export function FormatGuide() {
  const [type, setType] = useState<'CIN' | 'LLPIN'>('CIN')
  return (
    <section className="guide" aria-label="Format examples">
      <div className="flex items-center justify-between gap-2 guide-head">
        <h2 className="flex items-center gap-2.5">
          <Braces className="accent" size={22} />
          How to read {type === 'CIN' ? 'a CIN' : 'an LLPIN'}
        </h2>
        <div className="switch" role="group" aria-label="Example format">
          {(['CIN', 'LLPIN'] as const).map((k) => (
            <button type="button" key={k} aria-pressed={k === type} onClick={() => setType(k)}>
              {k}
            </button>
          ))}
        </div>
      </div>
      <Breakdown key={type} row={validate(examples[type])} />
      {type === 'LLPIN' && (
        <p className="small mt-4">
          An LLPIN identifies a Limited Liability Partnership. Its state and incorporation year
          require an MCA master data lookup.
        </p>
      )}
    </section>
  )
}
