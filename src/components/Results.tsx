import { useEffect, useRef, useState } from 'react'
import {
  CircleCheck,
  TriangleAlert,
  Copy,
  Layers,
  Search,
  CopyX,
  ChevronLeft,
  ChevronRight,
  CircleX,
  Download,
  RotateCcw,
  SearchX,
  X,
} from 'lucide-react'
import type { ValidationResult, Entity } from '../types/validation'
import { useResultFilters, pageSize, type Filter } from '../hooks/useResultFilters'
import { downloadCSV } from '../utils/exportCSV'
import { ResultsTable } from './ResultsTable'

const filters: [Filter, string, typeof Copy][] = [
  ['all', 'Total identifiers', Layers],
  ['valid', 'Valid format', CircleCheck],
  ['invalid', 'Invalid', CircleX],
  ['review', 'Needs review', TriangleAlert],
  ['duplicate', 'Duplicates', Copy],
]
export function Results({
  rows,
  correct,
}: {
  rows: ValidationResult[]
  correct: (line: number, value: string) => void
}) {
  const f = useResultFilters(rows)
  const { counts, invalid, filtered, page, setPage } = f
  const [message, setMessage] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const pages = Math.ceil(filtered.length / pageSize)
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView({ block: 'start' })
  }, [rows])
  useEffect(() => {
    if (!message) return
    const timeout = setTimeout(() => setMessage(''), 3800)
    return () => clearTimeout(timeout)
  }, [message])
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied to clipboard.')
    } catch {
      setMessage('Clipboard blocked. Select the identifier manually or export a CSV.')
    }
  }
  function go(n: number) {
    setPage(n)
    heading.current?.scrollIntoView({ block: 'start' })
    heading.current?.focus({ preventScroll: true })
  }
  function save(data: ValidationResult[], scope: string) {
    try {
      downloadCSV(data, scope)
      setMessage(`CSV prepared for ${data.length} ${data.length === 1 ? 'row' : 'rows'}.`)
    } catch {
      setMessage('Export failed. Try a smaller selection.')
    }
    dialog.current?.close()
  }
  return (
    <section className="results" aria-label="Results">
      <div className="results-head flex items-center justify-between gap-2 flex-wrap">
        <h2 tabIndex={-1} ref={heading}>
          Validation results
        </h2>
        <div className="flex gap-2">
          <button
            className="outline-btn"
            disabled={!invalid.length}
            title="Copy all invalid identifiers"
            onClick={() => copy(invalid.map((r) => r.normalizedInput).join('\n'))}
          >
            <CopyX />
            Copy invalid
          </button>
          <button className="outline-btn" onClick={() => dialog.current?.showModal()}>
            <Download />
            Export CSV
          </button>
        </div>
      </div>
      <div className="sr-only" role="status">
        {counts.all} checked. {counts.valid} valid formats. {counts.invalid} invalid.{' '}
        {counts.review} need review. {counts.duplicate} duplicates.
      </div>
      <div className="stats" role="group" aria-label="Filter by result">
        {filters.map(([key, label, Icon]) => (
          <button
            className={key}
            key={key}
            aria-label={`${label} ${counts[key].toLocaleString('en-US')}`}
            aria-pressed={f.filter === key}
            onClick={() => f.selectFilter(f.filter === key ? 'all' : key)}
          >
            <span>
              <Icon />
              {label}
            </span>
            <strong>{counts[key].toLocaleString('en-US')}</strong>
          </button>
        ))}
      </div>
      <p className="small mt-2.5 mb-5">Duplicates are also counted in their validation category.</p>
      <div className="panel table-panel">
        <div className="toolbar flex items-center gap-3 flex-wrap">
          <div className="search">
            <Search />
            <input
              type="search"
              value={f.query}
              aria-label="Search results"
              placeholder="Search identifiers, states or types"
              onChange={(e) => f.search(e.target.value)}
              spellCheck={false}
              autoComplete="off"
            />
          </div>
          <select
            aria-label="Entity type"
            value={f.entity}
            onChange={(e) => f.selectEntity(e.target.value as Entity | 'all')}
          >
            <option value="all">All entities</option>
            <option value="company">Company</option>
            <option value="llp">LLP</option>
            <option value="unknown">Unknown</option>
          </select>
          <button className="reset" disabled={!f.active} onClick={f.reset}>
            <RotateCcw />
            Reset filters
          </button>
        </div>
        {filtered.length ? (
          <ResultsTable filters={f} copy={copy} correct={correct} />
        ) : (
          <div className="empty">
            <SearchX />
            <h3>No matching results</h3>
            <button className="accent" onClick={f.reset}>
              Reset filters
            </button>
          </div>
        )}
        <div className="pagination flex items-center justify-between gap-2">
          <span aria-live="polite">
            {filtered.length
              ? `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, filtered.length)}`
              : '0'}{' '}
            of {filtered.length} results
          </span>
          {pages > 1 && (
            <div className="flex items-center gap-2">
              <button
                aria-label="Previous page"
                disabled={page === 1}
                className="icon-btn"
                onClick={() => go(page - 1)}
              >
                <ChevronLeft />
              </button>{' '}
              {page} / {pages}{' '}
              <button
                aria-label="Next page"
                disabled={page === pages}
                className="icon-btn"
                onClick={() => go(page + 1)}
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>
      <dialog
        className="export"
        ref={dialog}
        aria-labelledby="export-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="modal-inner">
          <div className="flex items-center justify-between mb-4">
            <h2 id="export-title">Export CSV</h2>
            <button
              className="icon-btn"
              aria-label="Close export"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          {(
            [
              ['All results', rows, 'results'],
              ['Filtered results', filtered, 'filtered'],
              ['Invalid identifiers', invalid, 'invalid'],
            ] as const
          ).map(([label, data, key]) => (
            <button
              key={key}
              className="outline-btn"
              disabled={!data.length}
              onClick={() => save(data, key)}
            >
              {label} ({data.length})<Download />
            </button>
          ))}
          <p className="small mt-4">
            Import code and registration columns as text in your spreadsheet to keep leading zeros.
            Potential formulas are prefixed with an apostrophe.
          </p>
        </div>
      </dialog>
      <div role="status" className={message ? 'toast' : ''}>
        {message}
      </div>
    </section>
  )
}
