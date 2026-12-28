import { useEffect, type CSSProperties } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Navbar } from '../Navbar'
import { SandboxSection } from '../Sandbox'
import { AppTaskbar } from './AppTaskbar'
import { SizeCards } from './SizeCards'
import { VersionPanels } from './VersionPanels'
import { VersionTimeline } from './VersionTimeline'
import { osPageCopy as copy, type OsPageContent } from './osPageData'
import './OsPage.css'

/** The page of one operating system. Windows and macOS differ only in their content. */
export function OsPage({ content }: { content: OsPageContent }) {
  const { pageTitle, versions, questions } = content
  const { screen: NewestScreen, tint } = versions[versions.length - 1]

  useEffect(() => {
    window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = `${pageTitle} | Shellter`
    return () => { document.title = previousTitle }
  }, [pageTitle])

  return (
    <>
      <Navbar />
      <main className="ospage">
        <VersionTimeline content={content} />

        <section className="ospage-section">
          <h2>{copy.compare.title}</h2>
          <VersionPanels content={content} />
        </section>

        <SandboxSection demo={content.demo} />

        <section className="ospage-section">
          <h2>{copy.sizes.title}</h2>
          <p className="ospage-intro">{copy.sizes.description}</p>
          <SizeCards />
        </section>

        <section className="ospage-section">
          <div className="ospage-desktop" style={{ '--tint': tint } as CSSProperties}>
            <div className="ospage-backdrop" aria-hidden="true"><div data-active="true"><NewestScreen /></div></div>
            <h2>{copy.apps.title}</h2>
            <p className="ospage-intro">{content.apps}</p>
            <Link className="ospage-link" to="/shell-store">{copy.apps.action}<ArrowRight size={16} aria-hidden="true" /></Link>
            <AppTaskbar />
          </div>
        </section>

        <section className="ospage-section">
          <h2>{copy.questions}</h2>
          <div className="ospage-questions">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <p className="ospage-legal">{content.legal}</p>
        </section>
      </main>
    </>
  )
}
