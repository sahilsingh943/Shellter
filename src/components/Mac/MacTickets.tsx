import { useRef, type CSSProperties } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { InstallButton } from '../OsPage'
import { macCopy, macInstall, tickets } from './macData'

const copy = macCopy.tickets

function Ticket({ ticket: { version, paper, ink }, index, progress }: { ticket: (typeof tickets)[number]; index: number; progress: MotionValue<number> }) {
  const { name, short, year, line, features, screen: Screen } = version
  const reducedMotion = useReducedMotion()
  const last = tickets.length - 1
  // The last ticket stays at full size: nothing slides over it.
  const scale = useTransform(progress, [index / last, (index + 1) / last], [1, index === last ? 1 : 0.9])

  return (
    <li>
      <motion.article className="mac-ticket" style={{ '--paper': paper, '--ink': ink, scale: reducedMotion ? 1 : scale } as CSSProperties}>
        <header>
          <p><span>Version {short}</span><span>{year}</span></p>
          <h3>{name}</h3>
          <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </header>
        <div className="mac-ticket-body">
          <div className="mac-ticket-text">
            <p>{line}</p>
            <InstallButton version={version} texts={macInstall} />
          </div>
          <div className="mac-display" aria-hidden="true"><Screen /></div>
          <p className="mac-stamp" aria-hidden="true"><span>{copy.stamp}</span><strong>{year}</strong><span>{short}</span></p>
        </div>
      </motion.article>
    </li>
  )
}

/** Each ticket sticks below the navbar while the next one slides over it. */
export function MacTickets() {
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start start', 'end end'] })

  return (
    <section className="mac-turning">
      <div className="mac-statement">
        <div><p className="mac-pill">{copy.label}</p><p>{copy.description}</p></div>
        <h2>{copy.title}</h2>
      </div>
      <ol ref={list} className="mac-tickets">
        {tickets.map((ticket, index) => <Ticket key={ticket.version.short} ticket={ticket} index={index} progress={scrollYProgress} />)}
      </ol>
    </section>
  )
}
