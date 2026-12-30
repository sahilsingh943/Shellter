import { useId, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { docsCopy as copy, groups } from './docsData'
import { guides } from './guides'

const track = 'M160 20H600A130 130 0 0 1 600 280H160A130 130 0 0 1 160 20Z'

/** The four topics as stops on one loop, each with its card below. Idea after GitBook's page on 21st.dev Sites; own drawing. */
export function TopicLoop() {
  const id = useId()
  return (
    <section className="docs-topics" aria-labelledby={id}>
      <h2 id={id}>{copy.topics}</h2>
      <p>{copy.topicsDetail}</p>
      <div className="docs-loop" aria-hidden="true">
        <svg viewBox="0 0 760 300" fill="none">
          <path className="docs-track" d={track} />
          <path className="docs-pulse" d={track} pathLength={100} />
          <path className="docs-spokes" d="M30 150H310M450 150H730M380 20V70M380 230V280" />
          <path className="docs-cube" d="M380 70L449 110V190L380 230L311 190V110Z" />
          <path className="docs-cube docs-cube-side" d="M311 110L380 150V230L311 190Z" />
          <path className="docs-cube docs-cube-dark" d="M449 110L380 150V230L449 190Z" />
          <image href="/icons/shelter.svg" x="18" y="18" width="44" height="44" transform="matrix(0.8625 0.5 -0.8625 0.5 380 70)" />
        </svg>
        {groups.map(({ id: group, icon: Icon, tone }) => <span key={group} data-group={group} style={{ '--tone': tone } as CSSProperties}><Icon size={22} /></span>)}
      </div>
      <div className="docs-cards">
        {groups.map(({ id: group, label, icon: Icon, tone }) => (
          <div key={group} data-group={group} style={{ '--tone': tone } as CSSProperties}>
            <span className="docs-tile"><Icon size={18} aria-hidden="true" /></span>
            <h3>{label}</h3>
            <ul>{guides.filter((guide) => guide.group === group).map(({ slug, title }) => <li key={slug}><Link to={`/docs/${slug}`}>{title}</Link></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}
