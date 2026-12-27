import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { LockKeyhole } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { InstallButton } from './InstallButton'
import { shortName, versions } from './versions'
import { windowsCopy as copy } from './windowsData'

const newest = versions.length - 1
/** Milliseconds each version stays in front while the page opens. */
const openingStep = 160
/** Older windows that still show behind the front one. */
const depth = 3

/** Windows from every year stand behind each other. Going back in time sends the newer ones past the viewer. The screen tilts back until the page scrolls, after Container Scroll: https://21st.dev/@manuarora700/components/container-scroll-animation */
export function VersionTimeline() {
  const id = useId()
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(reducedMotion ? newest : 0)
  const [picked, setPicked] = useState(false)
  const { scrollY } = useScroll()
  const rotateX = useTransform(scrollY, [0, 320], [18, 0])
  const stops = useRef<HTMLDivElement>(null)
  const { line, tint } = versions[active]
  const opening = !picked && active < newest

  // The page opens in 1985 and travels to today, unless the visitor picks a version first.
  useEffect(() => {
    if (picked || active === newest) return
    const timer = setTimeout(() => setActive(active + 1), openingStep)
    return () => clearTimeout(timer)
  }, [active, picked])

  // Small screens show a few stops at a time; keep the chosen one in the middle.
  useEffect(() => {
    const row = stops.current
    const stop = row?.querySelectorAll('label')[active]
    if (!row || !stop) return
    row.scrollTo({ left: stop.offsetLeft - (row.clientWidth - stop.offsetWidth) / 2, behavior: picked && !reducedMotion ? 'smooth' : 'instant' })
  }, [active, picked, reducedMotion])

  return (
    <section className="windows-hero" style={{ '--tint': tint, '--reached': active / newest } as CSSProperties} aria-labelledby={id}>
      <div className="windows-backdrop" aria-hidden="true">
        {versions.map(({ name: version, screen: Screen }, index) => <div key={version} data-active={index === active && !opening}><Screen /></div>)}
      </div>
      <h1 id={id}>{copy.title}</h1>
      <p className="windows-intro">{copy.description}</p>
      <motion.div className="windows-stack" style={reducedMotion ? undefined : { rotateX, transformPerspective: 1100, originY: 1 }} aria-hidden="true">
        {versions.map(({ name: version, screen: Screen }, index) => (
          <div
            key={version}
            className="windows-frame"
            data-state={index > active ? 'newer' : active - index > depth ? 'gone' : 'shown'}
            style={{ '--behind': Math.min(depth, Math.max(0, active - index)), zIndex: index } as CSSProperties}
          >
            <p><span>{version}</span><span className="windows-address"><LockKeyhole size={11} />Shellter</span></p>
            <div className="windows-screen"><Screen /></div>
          </div>
        ))}
      </motion.div>
      <fieldset className="windows-timeline">
        <legend>{copy.timeline}</legend>
        <div ref={stops} className="windows-stops">
          <div>
            {versions.map(({ name, year }, index) => (
              <label key={name} data-reached={index <= active}>
                <input type="radio" name={`${id}-version`} value={name} aria-label={`${name}, ${year}`} checked={index === active} onChange={() => { setPicked(true); setActive(index) }} />
                <span className="windows-dot" aria-hidden="true" />
                <strong>{shortName(name)}</strong>
                <span>{year}</span>
              </label>
            ))}
          </div>
        </div>
      </fieldset>
      <div className="windows-choice">
        <p aria-live={picked ? 'polite' : 'off'}>{line}</p>
        <InstallButton version={versions[active]} />
      </div>
    </section>
  )
}
