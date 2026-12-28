import { useId, type CSSProperties } from 'react'
import { LockKeyhole } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { InstallButton } from './InstallButton'
import type { OsPageContent } from './osPageData'
import { RocketTimeline } from './RocketTimeline'
import { useRocket } from './useRocket'

/** Older windows that still show behind the front one. */
const depth = 3

/** The desktops of every year stand behind each other. Going back in time sends the newer ones past the viewer. The screen tilts back until the page scrolls, after Container Scroll: https://21st.dev/@manuarora700/components/container-scroll-animation */
export function VersionTimeline({ content: { versions, install, title, description, timeline } }: { content: OsPageContent }) {
  const id = useId()
  const reducedMotion = useReducedMotion()
  const rocket = useRocket(versions.length)
  const { active, picked } = rocket
  const { scrollY } = useScroll()
  const rotateX = useTransform(scrollY, [0, 320], [18, 0])
  const { line, tint } = versions[active]
  const opening = !picked && active < versions.length - 1

  return (
    <section className="ospage-hero" style={{ '--tint': tint } as CSSProperties} aria-labelledby={id}>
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
      <RocketTimeline rocket={rocket} versions={versions} legend={timeline} />
      <div className="ospage-choice">
        <p aria-live={picked ? 'polite' : 'off'}>{line}</p>
        <InstallButton version={versions[active]} texts={install} />
      </div>
    </section>
  )
}
