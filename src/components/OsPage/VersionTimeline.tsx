import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { LockKeyhole } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { InstallButton } from './InstallButton'
import type { OsPageContent } from './osPageData'

/** Milliseconds the trip from the oldest version to the newest takes. */
const openingTime = 2560
/** Older windows that still show behind the front one. */
const depth = 3

/** The desktops of every year stand behind each other. Going back in time sends the newer ones past the viewer. The screen tilts back until the page scrolls, after Container Scroll: https://21st.dev/@manuarora700/components/container-scroll-animation */
export function VersionTimeline({ content: { versions, install, title, description, timeline } }: { content: OsPageContent }) {
  const newest = versions.length - 1
  const id = useId()
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(reducedMotion ? newest : 0)
  const [picked, setPicked] = useState(false)
  const { scrollY } = useScroll()
  const rotateX = useTransform(scrollY, [0, 320], [18, 0])
  const stops = useRef<HTMLDivElement>(null)
  const { line, tint } = versions[active]
  const opening = !picked && active < newest

  // The page opens at the oldest version and travels to today, unless the visitor picks a version first.
  useEffect(() => {
    if (picked || active === newest) return
    const timer = setTimeout(() => setActive(active + 1), openingTime / newest)
    return () => clearTimeout(timer)
  }, [active, newest, picked])

  // Small screens show a few stops at a time; keep the chosen one in the middle.
  useEffect(() => {
    const row = stops.current
    const stop = row?.querySelectorAll('label')[active]
    if (!row || !stop) return
    row.scrollTo({ left: stop.offsetLeft - (row.clientWidth - stop.offsetWidth) / 2, behavior: picked && !reducedMotion ? 'smooth' : 'instant' })
  }, [active, picked, reducedMotion])

  return (
    <section className="ospage-hero" style={{ '--tint': tint, '--reached': active / newest } as CSSProperties} aria-labelledby={id}>
      <div className="ospage-backdrop" aria-hidden="true">
        {versions.map(({ name: version, screen: Screen }, index) => <div key={version} data-active={index === active && !opening}><Screen /></div>)}
      </div>
      <h1 id={id}>{title}</h1>
      <p className="ospage-intro">{description}</p>
      <motion.div className="ospage-stack" style={reducedMotion ? undefined : { rotateX, transformPerspective: 1100, originY: 1 }} aria-hidden="true">
        {versions.map(({ name: version, screen: Screen }, index) => (
          <div
            key={version}
            className="ospage-frame"
            data-state={index > active ? 'newer' : active - index > depth ? 'gone' : 'shown'}
            style={{ '--behind': Math.min(depth, Math.max(0, active - index)), zIndex: index } as CSSProperties}
          >
            <p><span>{version}</span><span className="ospage-address"><LockKeyhole size={11} />Shellter</span></p>
            <div className="ospage-screen"><Screen /></div>
          </div>
        ))}
      </motion.div>
      <fieldset className="ospage-timeline">
        <legend>{timeline}</legend>
        <div ref={stops} className="ospage-stops">
          <div>
            {versions.map(({ name, short, year }, index) => (
              <label key={name} data-reached={index <= active}>
                <input type="radio" name={`${id}-version`} value={name} aria-label={`${name.endsWith(short) ? name : `${name} ${short}`}, ${year}`} checked={index === active} onChange={() => { setPicked(true); setActive(index) }} />
                <span className="ospage-dot" aria-hidden="true" />
                <strong>{short}</strong>
                <span>{year}</span>
              </label>
            ))}
          </div>
        </div>
      </fieldset>
      <div className="ospage-choice">
        <p aria-live={picked ? 'polite' : 'off'}>{line}</p>
        <InstallButton version={versions[active]} texts={install} />
      </div>
    </section>
  )
}
