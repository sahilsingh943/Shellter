import { useEffect } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { WindowsScreen } from '../BrowserHub/OsScreens'
import { Navbar } from '../Navbar'
import { WindowsSandbox } from '../WindowsSandbox'
import { AppTaskbar } from './AppTaskbar'
import { SizeCards } from './SizeCards'
import { VersionPanels } from './VersionPanels'
import { VersionTimeline } from './VersionTimeline'
import { questions, windowsCopy as copy } from './windowsData'
import './Windows.css'

export function WindowsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = 'Windows | Shellter'
    return () => { document.title = previousTitle }
  }, [])

  return (
    <>
      <Navbar />
      <main className="windows">
        <VersionTimeline />

        <section className="windows-section">
          <h2>{copy.compare.title}</h2>
          <VersionPanels />
        </section>

        <WindowsSandbox />

        <section className="windows-section">
          <h2>{copy.sizes.title}</h2>
          <p className="windows-intro">{copy.sizes.description}</p>
          <SizeCards />
        </section>

        <section className="windows-section">
          <div className="windows-desktop">
            <div className="windows-backdrop" aria-hidden="true"><div data-active="true"><WindowsScreen /></div></div>
            <h2>{copy.apps.title}</h2>
            <p className="windows-intro">{copy.apps.description}</p>
            <Link className="windows-link" to="/shell-store">{copy.apps.action}<ArrowRight size={16} aria-hidden="true" /></Link>
            <AppTaskbar />
          </div>
        </section>

        <section className="windows-section">
          <h2>{copy.questions}</h2>
          <div className="windows-questions">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <p className="windows-legal">{copy.legal}</p>
        </section>
      </main>
    </>
  )
}
