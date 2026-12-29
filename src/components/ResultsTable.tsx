import { Fragment, useState } from 'react'
import {
  ChevronDown,
  ChevronsUpDown,
  ArrowDown,
  ArrowUp,
  Copy,
  TriangleAlert,
  CircleCheck,
  CircleX,
} from 'lucide-react'
import type { SortKey, useResultFilters } from '../hooks/useResultFilters'
import { pageSize } from '../hooks/useResultFilters'
import { entityLabels, statusLabels } from '../utils/exportCSV'
import { Identifier, ResultDetails, type RowActions } from './ResultDetails'

const columns: [SortKey, string][] = [
  ['lineNumber', 'Line'],
  ['normalizedInput', 'Identifier'],
  ['status', 'Status'],
  ['entityType', 'Entity'],
  ['listingStatus', 'Listing'],
  ['state', 'State'],
  ['incorporationYear', 'Year'],
  ['companyTypeCode', 'Type'],
]
const icons = { valid: CircleCheck, invalid: CircleX, review: TriangleAlert }
export function ResultsTable({
  filters,
  copy,
  correct,
}: { filters: ReturnType<typeof useResultFilters> } & RowActions) {
  const { filtered, order, sort, page } = filters
  const [expanded, setExpanded] = useState<number | null>(
    filtered.length === 1 ? filtered[0]!.lineNumber : null,
  )
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)
  return (
    <table className="results-table" aria-label="Checked identifiers">
      <thead>
        <tr>
          {columns.map(([key, label]) => (
            <th
              key={key}
              scope="col"
              aria-sort={sort.key === key ? (sort.ascending ? 'ascending' : 'descending') : 'none'}
            >
              <button onClick={() => order(key)}>
                {label}
                {key === sort.key ? (
                  sort.ascending ? (
                    <ArrowUp />
                  ) : (
                    <ArrowDown />
                  )
                ) : (
                  <ChevronsUpDown />
                )}
              </button>
            </th>
          ))}
          <th scope="col">
            <span className="sr-only">Details</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {visible.map((row) => {
          const line = row.lineNumber
          const open = expanded === line
          const StatusIcon = icons[row.status]
          const llp = row.entityType === 'llp' && row.status === 'valid'
          return (
            <Fragment key={line}>
              <tr className={open ? 'result open' : 'result'}>
                <td className="line">
                  <span className="mobile-only">Line </span>
                  {line}
                </td>
                <td className="id-cell">
                  <div className="id-flex">
                    <button
                      className="id-open"
                      aria-label={`Inspect line ${line}`}
                      aria-expanded={open}
                      onClick={() => setExpanded(open ? null : line)}
                    >
                      <Identifier row={row} />
                    </button>
                    <button
                      className="icon-btn"
                      onClick={() => copy(row.normalizedInput)}
                      aria-label={`Copy line ${line}`}
                    >
                      <Copy />
                    </button>
                  </div>
                  {row.isDuplicate && (
                    <span className="duplicate">Duplicate of line {row.duplicateOfLine}</span>
                  )}
                </td>
                <td className="status-cell">
                  <span className={`badge ${row.status}`}>
                    <StatusIcon />
                    {statusLabels[row.status]}
                  </span>
                </td>
                <td className="entity">{entityLabels[row.entityType]}</td>
                <td data-label="Listing">{row.listingStatus ?? (llp ? 'N/A' : '—')}</td>
                <td data-label="State">{row.state ?? row.stateCode ?? '—'}</td>
                <td data-label="Year">{row.incorporationYear ?? '—'}</td>
                <td data-label="Type" title={row.companyType ?? undefined}>
                  {row.companyTypeCode ?? (llp ? 'LLP' : '—')}
                </td>
                <td className="details-cell">
                  <button
                    className="icon-btn"
                    aria-expanded={open}
                    aria-label={`${open ? 'Hide' : 'Show'} details for line ${line}`}
                    onClick={() => setExpanded(open ? null : line)}
                  >
                    <ChevronDown />
                  </button>
                </td>
              </tr>
              {open && (
                <tr className="detail">
                  <td colSpan={9}>
                    <ResultDetails row={row} copy={copy} correct={correct} />
                  </td>
                </tr>
              )}
            </Fragment>
          )
        })}
      </tbody>
    </table>
  )
}
