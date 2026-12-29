import { useMemo, useState } from 'react'
import type { Entity, Status, ValidationResult } from '../types/validation'
import { entityLabels, statusLabels } from '../utils/exportCSV'

export type Filter = 'all' | Status | 'duplicate'
export type SortKey =
  | 'lineNumber'
  | 'normalizedInput'
  | 'status'
  | 'entityType'
  | 'listingStatus'
  | 'state'
  | 'incorporationYear'
  | 'companyTypeCode'
export const pageSize = 25
export function useResultFilters(rows: ValidationResult[]) {
  const [filter, setFilter] = useState<Filter>('all')
  const [entity, setEntity] = useState<Entity | 'all'>('all')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState<{ key: SortKey; ascending: boolean }>({
    key: 'lineNumber',
    ascending: true,
  })
  const summary = useMemo(() => {
    const counts = { all: rows.length, valid: 0, invalid: 0, review: 0, duplicate: 0 }
    const invalid = []
    for (const row of rows) {
      counts[row.status]++
      if (row.isDuplicate) counts.duplicate++
      if (row.status === 'invalid') invalid.push(row)
    }
    return { counts, invalid }
  }, [rows])
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const values = rows.filter((r) => {
      if (filter === 'duplicate' ? !r.isDuplicate : filter !== 'all' && filter !== r.status)
        return false
      if (entity !== 'all' && r.entityType !== entity) return false
      return (
        !term ||
        [
          r.normalizedInput,
          r.state,
          r.office,
          r.companyType,
          r.listingStatus,
          r.incorporationYear,
          statusLabels[r.status],
          entityLabels[r.entityType],
          r.detection,
        ]
          .join(' ')
          .toLowerCase()
          .includes(term)
      )
    })
    if (sort.key === 'lineNumber' && sort.ascending) return values
    return values.sort((a, b) => {
      const x = a[sort.key] ?? ''
      const y = b[sort.key] ?? ''
      const comparison =
        typeof x === 'number' && typeof y === 'number'
          ? x - y
          : String(x).localeCompare(String(y), 'en')
      return sort.ascending ? comparison : -comparison
    })
  }, [rows, entity, filter, query, sort])
  function reset() {
    setPage(1)
    setFilter('all')
    setQuery('')
    setEntity('all')
    setSort({ key: 'lineNumber', ascending: true })
  }
  return {
    ...summary,
    filtered,
    page,
    setPage,
    sort,
    filter,
    entity,
    query,
    reset,
    active:
      !!query ||
      entity !== 'all' ||
      filter !== 'all' ||
      sort.key !== 'lineNumber' ||
      !sort.ascending,
    search: (q: string) => {
      setPage(1)
      setQuery(q)
    },
    selectEntity: (value: Entity | 'all') => {
      setPage(1)
      setEntity(value)
    },
    selectFilter: (value: Filter) => {
      setPage(1)
      setFilter(value)
    },
    order: (key: SortKey) => {
      setPage(1)
      setSort({ key, ascending: key !== sort.key || !sort.ascending })
    },
  }
}
