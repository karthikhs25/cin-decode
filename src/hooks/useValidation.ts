import { useRef, useState, useMemo, useEffect } from 'react'
import { processBatch } from '../core/processBatch'
import { countIdentifiers, splitLines } from '../core/normalizeInput'
import type { ValidationResult } from '../types/validation'

const editorPageSize = 250
export function useValidation() {
  const [input, setInput] = useState('')
  const [results, setResults] = useState<ValidationResult[]>([])
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [progress, setProgress] = useState<number | null>(null)
  const active = useRef<AbortController | null>(null)
  const [requestedPage, setPage] = useState(0)
  const lines = useMemo(() => splitLines(input), [input])
  const count = useMemo(() => countIdentifiers(lines), [lines])
  const pageCount = lines.length > 1000 ? Math.ceil(lines.length / editorPageSize) : 1
  const page = Math.min(requestedPage, pageCount - 1)
  const start = page * editorPageSize
  const end = pageCount === 1 ? lines.length : Math.min(start + editorPageSize, lines.length)
  const visible = lines.slice(start, end).join('\n')
  const field = useRef<HTMLTextAreaElement>(null)
  useEffect(() => () => active.current?.abort(), [])
  function stop() {
    active.current?.abort()
    active.current = null
    setProgress(null)
  }
  function edit(text: string, nextPage = 0) {
    stop()
    if (results.length) setNotice('Input changed. Check identifiers again to see updated results.')
    if (!text) setNotice('')
    setResults([])
    setPage(nextPage)
    setInput(text)
    setError('')
  }
  function editPage(text: string) {
    const updated = [...lines.slice(0, start), text, ...lines.slice(end)].join('\n')
    edit(updated, page)
  }
  function correct(line: number, value: string) {
    const updated = lines.slice()
    updated[line - 1] = value
    const target = pageCount > 1 ? Math.floor((line - 1) / editorPageSize) : 0
    edit(updated.join('\n'), target)
    const before = updated.slice(target * editorPageSize, line - 1)
    const pos = before.reduce((n, s) => n + s.length + 1, 0)
    requestAnimationFrame(() => {
      field.current?.focus()
      field.current?.setSelectionRange(pos, pos + value.length)
    })
  }
  function cancel() {
    stop()
    setNotice('Check cancelled. Your input is unchanged.')
  }
  async function check() {
    if (active.current) return
    setNotice('')
    if (!count) {
      setError('Enter at least one CIN or LLPIN, or load sample data.')
      field.current?.focus()
      return
    }
    setError('')
    const controller = new AbortController()
    active.current = controller
    try {
      const rows = await processBatch(input, { signal: controller.signal, onProgress: setProgress })
      if (!controller.signal.aborted) setResults(rows)
    } catch {
      if (!controller.signal.aborted)
        setError(
          'The check could not finish. Your input is intact. Try again or check a smaller batch.',
        )
    } finally {
      if (active.current === controller) stop()
    }
  }
  return {
    input,
    edit,
    editPage,
    correct,
    results,
    error,
    setError,
    notice,
    progress,
    cancel,
    check,
    count,
    field,
    editor: { page, pageCount, start, end, total: lines.length, visible, setPage },
  }
}
