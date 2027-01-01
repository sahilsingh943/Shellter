import { useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { Navbar } from '../Navbar'
import { supportHref } from '../Support/supportData'
import { docsCopy as copy, groups, statusLabels } from './docsData'
import { guides } from './guides'
import { OnThisPage, Sections } from './Sections'
import { rail } from './rail'
import { toneOf } from './tone'
import './Docs.css'

function GuideList() {
  return groups.map((group) => (
    <div key={group.id}>
      <p>{group.label}</p>
      <ul>
        {guides.filter((guide) => guide.group === group.id).map((guide) => (
          <li key={guide.slug}><NavLink to={`/docs/${guide.slug}`}>{guide.title}</NavLink></li>
        ))}
      </ul>
    </div>
  ))
}

export function GuidePage() {
  const { slug } = useParams()
  const index = guides.findIndex((item) => item.slug === slug)
  const guide = guides[index]
  const title = guide?.title ?? copy.missing.title

  useEffect(() => {
    const section = document.getElementById(location.hash.slice(1))
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = `${title} | Shellter`
    return () => { document.title = previousTitle }
  }, [title, slug])

  if (!guide) {
    return (
      <>
        <Navbar />
        <main className="docs">
          <header className="docs-intro">
            <h1>{title}</h1>
            <p>{copy.missing.description}</p>
            <Link className="docs-open" to="/docs"><ArrowLeft size={16} aria-hidden="true" />{copy.all}</Link>
          </header>
        </main>
      </>
    )
  }

  const headings = guide.sections.map(({ heading }) => heading)
  const previous = guides[index - 1]
  const next = guides[index + 1]
  return (
    <>
      <Navbar />
      <main className="docs docs-reader" style={toneOf(guide)}>
        <nav className="docs-side" aria-label={copy.all} {...rail}>
          <Link className="docs-back" to="/docs"><ArrowLeft size={16} aria-hidden="true" />{copy.home}</Link>
          <GuideList />
        </nav>
        <article key={slug}>
          <details className="docs-menu">
            <summary>{copy.all}</summary>
            <nav aria-label={copy.all}><GuideList /></nav>
          </details>
          <header>
            <span className="docs-tile" aria-hidden="true"><guide.icon size={30} strokeWidth={1.7} /></span>
            <p className="docs-status" data-status={guide.status}>{statusLabels[guide.status]}</p>
            <h1>{title}</h1>
            <p>{guide.summary}</p>
          </header>
          <Sections sections={guide.sections} />
          <Link className="docs-open" to={guide.open.href}>{guide.open.label}<ArrowRight size={16} aria-hidden="true" /></Link>
          <nav className="docs-turn" aria-label={`${copy.previous}, ${copy.next}`}>
            {previous && <Link to={`/docs/${previous.slug}`}><span>{copy.previous}</span>{previous.title}</Link>}
            {next && <Link to={`/docs/${next.slug}`} data-next="true"><span>{copy.next}</span>{next.title}</Link>}
          </nav>
          <p className="docs-stuck">{copy.stuck} <Link to={supportHref}>{copy.stuckAction}<ArrowRight size={16} aria-hidden="true" /></Link></p>
        </article>
        <OnThisPage key={`toc-${slug}`} headings={headings} />
      </main>
    </>
  )
}
