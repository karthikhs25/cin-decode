import { useState } from 'react'
import { Footer, Header, InfoDialog } from './components/Shell'
import { InputPanel } from './components/InputPanel'
import { FormatGuide } from './components/Breakdown'
import { Results } from './components/Results'
import { useValidation } from './hooks/useValidation'

export default function App() {
  const [view, setView] = useState<'guide' | 'privacy' | null>(null)
  const [dark, setDark] = useState(false)
  const validation = useValidation()
  return (
    <div className="app" data-theme={dark ? 'dark' : 'light'}>
      <Header dark={dark} toggleTheme={() => setDark(!dark)} open={setView} />
      <main className="wrap">
        <div className="intro">
          <div>
            <h1>CIN &amp; LLPIN Checker</h1>
            <p>
              Validate Indian company and LLP identification numbers and understand what each
              identifier contains.
            </p>
          </div>
          <img src="/skyline.svg" alt="" width="422" height="148" />
        </div>
        <InputPanel validation={validation} />
        {validation.results.length ? (
          <Results rows={validation.results} correct={validation.correct} />
        ) : (
          <div className="panel guide-panel">
            <FormatGuide />
          </div>
        )}
      </main>
      <Footer open={setView} />
      {view && <InfoDialog close={() => setView(null)} view={view} />}
    </div>
  )
}
