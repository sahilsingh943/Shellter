import { useRef, useState } from 'react'
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { InstallButton } from '../OsPage'
import { macCopy, macInstall, turningPoints } from './macData'

const copy = macCopy.story
const count = turningPoints.length

/** One MacBook whose desktop changes while the page scrolls. Small screens do not pin it; there the names change it. */
export function MacStory() {
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const version = turningPoints[active]

  const pinned = () => track.current!.offsetHeight > stage.current!.offsetHeight + 1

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
            {turningPoints.map(({ name, year }, index) => (
              <button key={name} type="button" aria-pressed={index === active} onClick={() => show(index)}>
                <span>{year}</span>{name}
              </button>
            ))}
          </div>
          <div className="mac-book" aria-hidden="true">
            <div className="mac-lid">
              {turningPoints.map(({ short, screen: Screen }, index) => <div key={short} data-shown={index <= active}><Screen /></div>)}
            </div>
          </div>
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
