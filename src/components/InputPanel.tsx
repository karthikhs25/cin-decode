import { useState, useLayoutEffect } from 'react'
import {
  ArrowRight,
  Clipboard,
  CornerDownLeft,
  FileText,
  LockKeyhole,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { placeholder, sample } from '../data/samples'
import type { useValidation } from '../hooks/useValidation'

const lineHeight = 28
export function InputPanel({ validation }: { validation: ReturnType<typeof useValidation> }) {
  const {
    input,
    edit,
    editPage,
    editor,
    error,
    setError,
    count,
    notice,
    check,
    cancel,
    progress,
    field,
  } = validation
  const [offset, setOffset] = useState(0)
  const lines = input ? editor.end - editor.start : 3
  useLayoutEffect(() => {
    if (field.current) field.current.scrollTop = 0
    setOffset(0)
  }, [editor.page, editor.pageCount, field])
  const first = Math.floor(offset / lineHeight)
  const shortcut = /Mac|iP(hone|ad)/.test(navigator.platform) ? '⌘' : 'Ctrl'
  function load(text: string) {
    edit(text)
    if (field.current) {
      field.current.scrollTop = 0
      field.current.scrollLeft = 0
      field.current.focus()
    }
    setOffset(0)
  }
  async function paste() {
    try {
      const text = await navigator.clipboard.readText()
      if (field.current?.value) return
      if (!text) setError('The clipboard is empty. Copy a CIN or LLPIN first.')
      else load(text)
    } catch {
      setError('Clipboard access is unavailable. Paste directly into the text box.')
      field.current?.focus()
    }
  }

  return (
    <form
      className="panel checker"
      onSubmit={(e) => {
        e.preventDefault()
        void check()
      }}
    >
      <div className="input-head flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2.5 flex-wrap">
          <label htmlFor="ids">Enter identifiers</label>
          <span id="instruction" className="small">
            One per line
          </span>
        </div>
        <div className="input-tools flex items-center">
          <button type="button" className="accent" onClick={() => load(sample)}>
            <FileText />
            Load sample data
          </button>
          <span className="v-rule" />
          <button type="button" disabled={!input} onClick={() => load('')}>
            <Trash2 />
            Clear all
          </button>
        </div>
      </div>
      <div className={`editor ${error ? 'editor-error' : ''}`}>
        <div
          className="numbers"
          aria-hidden="true"
          style={{ width: `max(45px, ${String(editor.total).length + 2}ch)` }}
        >
          <div style={{ transform: `translateY(-${offset % lineHeight}px)` }}>
            {Array.from({ length: Math.min(10, Math.max(0, lines - first)) }, (_, i) => (
              <div key={i}>{editor.start + first + i + 1}</div>
            ))}
          </div>
        </div>
        <textarea
          id="ids"
          ref={field}
          aria-describedby={error ? 'instruction input-error' : 'instruction'}
          aria-invalid={!!error}
          placeholder={placeholder}
          wrap="off"
          spellCheck={false}
          autoCorrect="off"
          autoComplete="off"
          autoCapitalize="off"
          value={editor.visible}
          onChange={(e) => editPage(e.target.value)}
          onScroll={(e) => setOffset(e.currentTarget.scrollTop)}
          onPaste={(e) => {
            const text = e.clipboardData.getData('text/plain')
            if (text.length < 2000 && !/[\u0085\u2028\u2029]/.test(text)) return
            e.preventDefault()
            const { value, selectionStart, selectionEnd } = e.currentTarget
            editPage(value.slice(0, selectionStart) + text + value.slice(selectionEnd))
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault()
              void check()
            }
          }}
          aria-keyshortcuts="Control+Enter Meta+Enter"
        />
        {!input && (
          <button className="paste" type="button" onClick={paste}>
            <Clipboard />
            Paste
          </button>
        )}
        <span className="counter" aria-live="polite">
          {count.toLocaleString('en-US')} {count === 1 ? 'identifier' : 'identifiers'}
        </span>
      </div>
      {editor.pageCount > 1 && (
        <div className="editor-pages small flex items-center justify-between gap-2">
          <span>
            Editing lines {editor.start + 1}–{editor.end} of {editor.total}. All pages will be
            checked.
          </span>
          <div className="flex gap-1">
            <button
              className="icon-btn"
              type="button"
              disabled={!editor.page}
              aria-label="Previous input page"
              onClick={() => editor.setPage(editor.page - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              className="icon-btn"
              type="button"
              disabled={editor.page === editor.pageCount - 1}
              aria-label="Next input page"
              onClick={() => editor.setPage(editor.page + 1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      )}
      {error && (
        <p className="input-error" id="input-error" role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className="small mt-3" role="status">
          {notice}
        </p>
      )}
      <div className="action-row flex items-center justify-between gap-3">
        <span className="privacy-note flex items-center gap-2">
          <LockKeyhole />
          Your identifiers are processed locally in your browser.
        </span>
        {progress == null ? (
          <button className="primary" type="submit">
            Check identifiers{' '}
            <span className="shortcut" aria-hidden="true">
              {shortcut}
              <CornerDownLeft size={13} />
            </span>
            <ArrowRight size={18} />
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span role="status">Checking {progress}%</span>
            <button className="outline-btn" type="button" onClick={cancel}>
              Cancel
            </button>
          </div>
        )}
      </div>
    </form>
  )
}
