import { useEffect, useId, useRef } from 'react'
import { Link } from 'react-router-dom'
import { GlowingEffect } from '../GlowingEffect'
import { Navbar } from '../Navbar'
import { aboutCopy, changes, changesCopy, closingCopy, principles, principlesHeading, progress, progressCopy } from './aboutData'
import { GettingStarted } from './GettingStarted'
import { GrowingShell } from './GrowingShell'
import { Manifesto } from './Manifesto'
import { SystemFlow } from './SystemFlow'
import './About.css'

export function AboutPage() {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'About | Shellter'
    window.scrollTo(0, 0)
    // Route changes drop focus; move it to the new page for keyboard and screen reader users.
    heading.current?.focus({ preventScroll: true })
    return () => { document.title = previousTitle }
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <section className="about" aria-labelledby={id}>
          <h1 ref={heading} id={id} tabIndex={-1}>{aboutCopy.title}</h1>
          <p className="about-description">{aboutCopy.description}</p>
          <SystemFlow />
        </section>

        <GettingStarted />

        <Manifesto />

        <section className="about-section" aria-labelledby={`${id}-changes`}>
          <h2 id={`${id}-changes`}>{changesCopy.heading}</h2>
          <ul className="about-changes">
            {changes.map(({ need, before, after }) => (
              <li key={need}>
                <h3>{need}</h3>
                <p><span>{changesCopy.before}</span>{before}</p>
                <p className="about-change-after"><span>{changesCopy.after}</span>{after}</p>
              </li>
            ))}
          </ul>
        </section>

        <GrowingShell />

        <section className="about-section" aria-labelledby={`${id}-principles`}>
          <h2 id={`${id}-principles`}>{principlesHeading}</h2>
          <ul className="about-principles">
            {principles.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <GlowingEffect />
                <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="about-section about-progress" aria-labelledby={`${id}-progress`}>
          <div>
            <h2 id={`${id}-progress`}>{progressCopy.heading}</h2>
            <p>{progressCopy.description}</p>
          </div>
          <ol>
            {progress.map(({ stage, active, title, description }) => (
              <li key={title} data-active={active}>
                <span className="about-stage">{stage}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-closing" aria-labelledby={`${id}-closing`}>
          <h2 id={`${id}-closing`}>{closingCopy.heading}</h2>
          <p>{closingCopy.description}</p>
          <Link className="about-action" to="/sign-up">{closingCopy.action}</Link>
        </section>
      </main>
    </>
  )
}
