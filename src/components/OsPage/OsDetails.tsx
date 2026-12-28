import type { CSSProperties, ReactNode } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppTaskbar } from './AppTaskbar'
import { osPageCopy as copy, type OsDetailsContent } from './osPageData'
import { SizeCards } from './SizeCards'
import './OsPage.css'

/** Sizes, apps and questions, the same on every system's page. `apps` replaces the taskbar section. */
export function OsDetails({ content, apps }: { content: OsDetailsContent; apps?: ReactNode }) {
  const { versions, questions } = content
  const { screen: NewestScreen, tint } = versions[versions.length - 1]

  return (
    <>
      <section className="ospage-section">
        <h2>{copy.sizes.title}</h2>
        <p className="ospage-intro">{copy.sizes.description}</p>
        <SizeCards />
      </section>

      {apps ?? (
        <section className="ospage-section">
          <div className="ospage-desktop" style={{ '--tint': tint } as CSSProperties}>
            <div className="ospage-backdrop" aria-hidden="true"><div data-active="true"><NewestScreen /></div></div>
            <h2>{copy.apps.title}</h2>
            <p className="ospage-intro">{content.apps}</p>
            <Link className="ospage-link" to="/shell-store">{copy.apps.action}<ArrowRight size={16} aria-hidden="true" /></Link>
            <AppTaskbar />
          </div>
        </section>
      )}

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
    </>
  )
}
