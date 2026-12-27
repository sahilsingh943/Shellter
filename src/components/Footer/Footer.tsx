import { useId, useRef, type CSSProperties, type MouseEvent } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import { shellChambers } from '../About/shellChambers'
import { Brand } from '../Navbar'
import { footerCopy, footerGroups } from './footerData'
import './Footer.css'

/** Puts the round back of the shell above the card and keeps its open end behind it. */
const restAngle = -60

/** Layout after Together AI's footer: https://21st.dev/community/sites/www.together.ai?section=07-section */
export function Footer() {
  const id = useId()
  const footer = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: footer, offset: ['start end', 'end end'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [10, restAngle])

  /** Pages open where the last one was scrolled to, which from here is the bottom. */
  function startAtTop(event: MouseEvent) {
    if (event.defaultPrevented) window.scrollTo(0, 0)
  }

  return (
    <footer ref={footer} className="footer" onClick={startAtTop}>
      <motion.svg className="footer-shell" viewBox="-255 -255 510 510" aria-hidden="true" style={{ rotate: reduced ? restAngle : rotate }}>
        {shellChambers.map((path, index) => (
          <path key={path} d={path} style={{ '--chamber': index / shellChambers.length } as CSSProperties} />
        ))}
      </motion.svg>

      <section className="footer-invite" aria-labelledby={id}>
        <h2 id={id}>{footerCopy.heading}</h2>
        <p>{footerCopy.description}</p>
        <Link className="footer-action" to="/early-access">{footerCopy.action}</Link>
      </section>

      <div className="footer-card">
        <div className="footer-brand"><Brand /></div>

        <nav className="footer-groups" aria-label="Footer">
          {footerGroups.map(({ label, links }) => (
            <div key={label} className="footer-group">
              <h3>{label}</h3>
              <ul>
                {links.map((link) => (
                  <li key={link.href}>
                    {link.built ? <Link to={link.href}>{link.label}</Link> : <span>{link.label} <small>{footerCopy.soon}</small></span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <svg className="footer-wordmark" viewBox="0 0 400 104" aria-hidden="true">
          <text x="-4" y="98" textLength="404">Shellter</text>
        </svg>

        <p className="footer-copyright">{footerCopy.copyright}</p>
        <p className="footer-status">{footerCopy.status}</p>
      </div>
    </footer>
  )
}
