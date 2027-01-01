import { useEffect, useState } from 'react'
import { docsCopy as copy } from './docsData'
import type { Section } from './guides'
import { rail } from './rail'

const idOf = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Turns **button** and `typed` into elements. */
function Marked({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|`.+?`)/).map((part, index) => {
    if (part.startsWith('**')) return <b key={index}>{part.slice(2, -2)}</b>
    if (part.startsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>
    return part
  })
}

export function OnThisPage({ headings }: { headings: readonly string[] }) {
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

/** The text of a guide; the privacy policy uses it too. */
export function Sections({ sections }: { sections: readonly Section[] }) {
  return sections.map(({ heading, text, steps, points, rows, note }) => (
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
  ))
}
