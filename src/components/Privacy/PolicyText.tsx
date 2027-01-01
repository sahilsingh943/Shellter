import { useEffect, useMemo } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OnThisPage, Sections } from '../Docs'
import type { Section } from '../Docs/guides'
import { supportHref } from '../Support/supportData'
import './Privacy.css'

interface PolicyTextProps {
  pageTitle: string
  heading: string
  intro: string
  sections: readonly Section[]
  /** Label of the button to support. */
  action: string
}

/** The long text below the picture on the privacy and terms pages. */
export function PolicyText({ pageTitle, heading, intro, sections, action }: PolicyTextProps) {
  const headings = useMemo(() => sections.map((section) => section.heading), [sections])

  useEffect(() => {
    const section = document.getElementById(location.hash.slice(1))
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = `${pageTitle} | Shellter`
    return () => { document.title = previousTitle }
  }, [pageTitle])

  return (
    <div className="docs-reader privacy-policy">
      <OnThisPage headings={headings} />
      <article>
        <header>
          <h2>{heading}</h2>
          <p>{intro}</p>
        </header>
        <Sections sections={sections} />
        <Link className="docs-open" to={supportHref}>{action}<ArrowRight size={16} aria-hidden="true" /></Link>
      </article>
    </div>
  )
}
