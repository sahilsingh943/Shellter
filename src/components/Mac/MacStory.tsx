import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionStyle } from 'motion/react'
import { InstallButton } from '../OsPage'
import { macCopy, macInstall, closeUps } from './macData'

const copy = macCopy.story
const count = closeUps.length
/** Screen heights the opening is spread over. */
const travel = 1.35
const spring = { stiffness: 220, damping: 34 }

/** One MacBook that opens as it scrolls into view, whose desktop then changes while the page scrolls, and that closes as the section leaves. Small screens do not pin it; there the names change it. */
export function MacStory() {
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const book = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  function pinned() {
    return track.current!.offsetHeight > stage.current!.offsetHeight + 1
  }

  // How many screen heights the track has moved up since it came into view.
  const { scrollYProgress: arrival } = useScroll({ target: track, offset: ['start end', `start -${travel - 1}`] })
  const smoothArrival = useSpring(arrival, spring)
  // 0 to 1 while the section leaves: from just before the stage lets go, or where it is not pinned, as the MacBook nears the navbar.
  const { scrollYProgress: letGo } = useScroll({ target: track, offset: ['end 1.35', 'end 0.85'] })
  const { scrollYProgress: passBy } = useScroll({ target: book, offset: ['center 0.3', 'end 0.2'] })
  const smoothLetGo = useSpring(letGo, spring)
  const smoothPassBy = useSpring(passBy, spring)
  /** 0 closed, 1 open. The lid waits until the whole MacBook is on the screen, which is later where it is pinned. */
  const open = useTransform(() => {
    const progress = smoothArrival.get() * travel
    const leaving = [smoothLetGo.get(), smoothPassBy.get()]
    if (!track.current || !stage.current) return 0
    const [from, to] = pinned() ? [0.8, 1.3] : [0.45, 0.85]
    return Math.min(1 - leaving[pinned() ? 0 : 1], Math.max(0, (progress - from) / (to - from)))
  })
  const angle = useTransform(open, [0, 1], ['-88deg', '0deg'])
  const sleep = useTransform(open, [0.4, 1], [1, 0])
  const { version } = closeUps[active]

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (pinned()) setActive(Math.min(count - 1, Math.floor(progress * count)))
  })

  function show(index: number) {
    if (!pinned()) return setActive(index)
    const { top, height } = track.current!.getBoundingClientRect()
    window.scrollTo({
      top: window.scrollY + top + ((index + 0.5) / count) * (height - window.innerHeight),
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <section>
      <div className="mac-statement">
        <div><p className="mac-pill">{copy.label}</p><p>{copy.description}</p></div>
        <h2>{copy.title}</h2>
      </div>
      <div ref={track} className="mac-track">
        <div ref={stage} className="mac-stage">
          <div className="mac-names" role="group" aria-label={copy.versions}>
            {closeUps.map(({ version: { name, year } }, index) => (
              <button key={name} type="button" aria-pressed={index === active} onClick={() => show(index)}>
                <span>{year}</span>{name}
              </button>
            ))}
          </div>
          <motion.div ref={book} className="mac-book" style={(reducedMotion ? {} : { '--angle': angle, '--sleep': sleep }) as MotionStyle} aria-hidden="true">
            <div className="mac-lid">
              <div className="mac-screen">
                {closeUps.map(({ picture }, index) => <img key={picture} src={picture} alt="" width="1600" height="1000" decoding="sync" data-shown={index <= active} />)}
              </div>
            </div>
            <div className="mac-base" />
          </motion.div>
          <div className="mac-story-text">
            <h3>{version.line}</h3>
            <ul>{version.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <InstallButton version={version} texts={macInstall} />
          </div>
        </div>
      </div>
    </section>
  )
}
