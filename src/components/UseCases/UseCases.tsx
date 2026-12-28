import { useId } from 'react'
import { Link } from 'react-router-dom'
import { useCases, useCasesHeading } from './useCasesData'
import './UseCases.css'

export function UseCases() {
  const id = useId()

  return (
    <section className="use-cases" aria-labelledby={id}>
      <h2 id={id}>{useCasesHeading}</h2>
      <ul>
        {useCases.map(({ label, href, color, friend: Friend }) => (
          <li key={href}>
            {/* The landing page scrolls to #links itself. */}
            <Link to={href} onClick={() => { if (!href.includes('#')) window.scrollTo(0, 0) }}>
              <svg viewBox="0 0 64 64" aria-hidden="true" style={{ background: color }}><Friend /></svg>
              <span>{label}&nbsp;<span className="use-case-arrow" aria-hidden="true">→</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
