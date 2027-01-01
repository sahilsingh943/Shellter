import { useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OnThisPage, Sections } from '../Docs'
import { Navbar } from '../Navbar'
import { supportHref } from '../Support/supportData'
import { policy, privacyCopy as copy } from './privacyData'
import { RecordStage } from './RecordStage'
import './Privacy.css'

const headings = policy.map(({ heading }) => heading)

export function PrivacyPage() {
  useEffect(() => {
    const section = document.getElementById(location.hash.slice(1))
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = 'Privacy | Shellter'
    return () => { document.title = previousTitle }
  }, [])

  return (
    <>
      <Navbar />
      <main className="privacy">
        <header className="privacy-intro">
          <h1>{copy.title} <span>{copy.titleEnd}</span></h1>
          <p>{copy.description}</p>
        </header>
        <RecordStage />
        <div className="docs-reader privacy-policy">
          <OnThisPage headings={headings} />
          <article>
            <header>
              <h2>{copy.policy}</h2>
              <p>{copy.policyIntro} {copy.updated}.</p>
            </header>
            <Sections sections={policy} />
            <Link className="docs-open" to={supportHref}>{copy.ask}<ArrowRight size={16} aria-hidden="true" /></Link>
          </article>
        </div>
      </main>
    </>
  )
}
