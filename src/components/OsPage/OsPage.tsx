import { useEffect } from 'react'
import { Navbar } from '../Navbar'
import { SandboxSection } from '../Sandbox'
import { OsDetails } from './OsDetails'
import { VersionPanels } from './VersionPanels'
import { VersionTimeline } from './VersionTimeline'
import { osPageCopy as copy, type OsPageContent } from './osPageData'
import './OsPage.css'

/** The Windows page. Mac has its own layout and shares the parts below the demo. */
export function OsPage({ content }: { content: OsPageContent }) {
  const { pageTitle } = content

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

        <OsDetails content={content} />
      </main>
    </>
  )
}
