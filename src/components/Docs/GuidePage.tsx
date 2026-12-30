import { useEffect, useState, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { Navbar } from '../Navbar'
import { supportHref } from '../Support/supportData'
import { docsCopy as copy, groups, statusLabels } from './docsData'
import { guides } from './guides'
import { toneOf } from './tone'
import './Docs.css'

const idOf = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Turns **button** and `typed` into elements. */
function Marked({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|`.+?`)/).map((part, index) => {
    if (part.startsWith('**')) return <b key={index}>{part.slice(2, -2)}</b>
    if (part.startsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>
    return part
  })
}

/** Ticks grow as the pointer comes near, after @amitgajare2's Proximity Sidebar on 21st.dev; own code. */
function growTicks({ currentTarget, clientY, type }: PointerEvent<HTMLElement>) {
  for (const link of currentTarget.querySelectorAll<HTMLElement>('li a')) {
    const { top, height } = link.getBoundingClientRect()
    const near = type === 'pointerleave' ? 0 : Math.max(0, 1 - Math.abs(clientY - top - height / 2) / 90)
    link.style.setProperty('--near', near.toFixed(2))
  }
}

const rail = { onPointerMove: growTicks, onPointerLeave: growTicks }

function OnThisPage({ headings }: { headings: readonly string[] }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    function follow() {
      const passed = headings.filter((heading) => (document.getElementById(idOf(heading))?.getBoundingClientRect().top ?? Infinity) < 160)
      setCurrent(Math.max(0, passed.length - 1))
    }
    follow()
    window.addEventListener('scroll', follow, { passive: true })
    return () => window.removeEventListener('scroll', follow)
  }, [headings])

  return (
    <nav className="docs-toc" aria-label={copy.onPage} {...rail}>
      <p>{copy.onPage}</p>
      <ul>{headings.map((heading, index) => <li key={heading}><a href={`#${idOf(heading)}`} aria-current={index === current ? 'location' : undefined}>{heading}</a></li>)}</ul>
    </nav>
  )
}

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
          {guide.sections.map(({ heading, text, steps, points, rows, note }) => (
            <section key={heading} id={idOf(heading)}>
              <h2>{heading}</h2>
              {steps && <ol>{steps.map((step) => <li key={step}><Marked text={step} /></li>)}</ol>}
              {text?.map((paragraph) => <p key={paragraph}><Marked text={paragraph} /></p>)}
              {points && <ul>{points.map((point) => <li key={point}><Marked text={point} /></li>)}</ul>}
              {rows && (
                <div className="docs-table" tabIndex={0} role="region" aria-label={heading}>
                  <table>
                    <thead><tr>{rows[0].map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                    <tbody>{rows.slice(1).map((row) => <tr key={row[0]}>{row.map((cell, column) => <td key={column}><Marked text={cell} /></td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
              {note && <p className="docs-note">{note}</p>}
            </section>
          ))}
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
