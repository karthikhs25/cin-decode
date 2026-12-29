import { useEffect, useRef } from 'react'
import { BookOpen, ShieldCheck, Moon, Sun, ExternalLink, X, Info } from 'lucide-react'
import { FormatGuide } from './Breakdown'

type Panel = 'guide' | 'privacy'
export function Header({
  open,
  dark,
  toggleTheme,
}: {
  open: (view: Panel) => void
  dark: boolean
  toggleTheme: () => void
}) {
  return (
    <header className="topbar">
      <div className="wrap flex items-center justify-between gap-2">
        <div className="brand flex items-center gap-2.5">
          <img src="/favicon.svg" width="37" height="37" alt="" />
          CIN Decode
        </div>
        <nav className="flex items-center" aria-label="Resources">
          <button onClick={() => open('guide')} aria-label="Format guide">
            <BookOpen />
            <span>Format guide</span>
          </button>
          <button onClick={() => open('privacy')} aria-label="Privacy">
            <ShieldCheck />
            <span>Privacy</span>
          </button>
          <span className="v-rule" />
          <button
            className="icon-btn"
            aria-label={dark ? 'Use light theme' : 'Use dark theme'}
            onClick={toggleTheme}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </nav>
      </div>
    </header>
  )
}

export function InfoDialog({ view, close }: { view: Panel; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    const opener = document.activeElement
    el.showModal()
    return () => {
      el.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      aria-labelledby="dialog-title"
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="modal-inner">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 id="dialog-title">{view === 'guide' ? 'Format guide' : 'Privacy'}</h2>
          <button className="icon-btn" onClick={close} aria-label="Close dialog">
            <X />
          </button>
        </div>
        {view === 'guide' ? (
          <>
            <p>
              A Corporate Identity Number (CIN) has 21 characters. A Limited Liability Partnership
              Identification Number (LLPIN) has three letters, a hyphen and four digits.
            </p>
            <div className="my-6">
              <FormatGuide />
            </div>
            <p>
              Paste one identifier per line. Select a segment to see its positions. Unknown codes
              need review. Only MCA records can confirm registration or current status.
            </p>
          </>
        ) : (
          <>
            <p>Your identifiers are processed locally in your browser.</p>
            <p>
              Checks run in memory. This app does not upload identifiers, store them in your
              browser’s local storage or include them in URLs. It uses no analytics.
            </p>
            <p>
              Clear all removes the current input and results. Copies on the clipboard and
              downloaded CSV files remain under your control. Your browser may restore form data
              when restoring a session.
            </p>
          </>
        )}
      </div>
    </dialog>
  )
}

export function Footer({ open }: { open: (view: Panel) => void }) {
  return (
    <footer className="wrap">
      <div className="disclaimer flex items-start gap-2.5">
        <Info size={17} className="shrink-0 mt-0.5" />
        <p>
          This tool validates identifier formats and decodes the information they contain. Company
          registration and current legal status must be verified through official MCA records.
        </p>
      </div>
      <div className="foot-links flex flex-wrap items-center justify-between gap-3">
        <span>
          Reference sources include MCA records and the Annual Survey of Industries manual.
        </span>
        <div className="flex flex-wrap items-center gap-x-5">
          <button onClick={() => open('privacy')}>Privacy</button>
          <button onClick={() => open('guide')}>Format guide</button>
          <a
            href="https://github.com/karthikhs25/cin-decode"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <ExternalLink size={13} />
          </a>
          <a href="https://www.mca.gov.in/" target="_blank" rel="noopener noreferrer">
            MCA website <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
