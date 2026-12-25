import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { Pin } from 'lucide-react'
import { startCopy, startSteps } from './aboutData'
import { StepVisual } from './StepVisual'
import './GettingStarted.css'

/** Distance from the top of a card to its pin, also the point the card swings from; matches `--pin` in the CSS. */
const pinOffset = 26

/** A slack thread from pin to pin. */
function threadThrough(cards: HTMLElement[]) {
  const pins = cards.map((card) => ({ x: card.offsetLeft + card.offsetWidth / 2, y: card.offsetTop + pinOffset }))
  return pins.map(({ x, y }, index) => {
    if (!index) return `M${x} ${y}`
    const from = pins[index - 1]
    const drop = (y - from.y) * 0.6
    return `C${from.x} ${from.y + drop} ${x} ${y - drop / 3} ${x} ${y}`
  }).join('')
}

/** Steps pinned to a board. Look after How It Works by chamaac: https://21st.dev/@chamaac/components/how-it-works */
export function GettingStarted() {
  const id = useId()
  const board = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const reduced = Boolean(useReducedMotion())
  const [thread, setThread] = useState('')
  const { scrollYProgress } = useScroll({ target: board, offset: ['start 0.6', 'end 0.75'] })

  useEffect(() => {
    if (!list.current) return
    const cards = [...list.current.children] as HTMLElement[]
    const observer = new ResizeObserver(() => setThread(threadThrough(cards)))
    observer.observe(list.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="about-section about-start" aria-labelledby={id}>
      <h2 id={id}>{startCopy.heading}</h2>
      <p>{startCopy.description}</p>
      <div className="start-board" ref={board}>
        <svg className="start-thread" aria-hidden="true">
          <mask id={`${id}-drawn`} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <motion.path d={thread} fill="none" stroke="#fff" strokeWidth="6" style={{ pathLength: reduced ? 1 : scrollYProgress }} />
          </mask>
          <path d={thread} />
          <path className="start-thread-drawn" d={thread} mask={`url(#${id}-drawn)`} />
        </svg>
        <ol ref={list}>
          {startSteps.map((step, index) => {
            const side = index % 2 ? -1 : 1
            return (
              <motion.li
                key={step.id}
                style={{ '--step-color': step.color, '--tilt': `${side * 5}deg`, transformOrigin: `50% ${pinOffset}px` } as CSSProperties}
                initial={reduced ? false : { opacity: 0, rotate: side * -14 }}
                whileInView={{ opacity: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ opacity: { duration: 0.3 }, rotate: { type: 'spring', stiffness: 70, damping: 7 } }}
              >
                <div className="start-card">
                  <Pin className="start-pin" size={22} aria-hidden="true" />
                  <div className="start-card-body">
                    <span className="start-number" aria-hidden="true">{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <StepVisual id={step.id} />
                  </div>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
      <p className="start-note">{startCopy.note}</p>
    </section>
  )
}
