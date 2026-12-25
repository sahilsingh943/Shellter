import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, LockKeyhole, RotateCw } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { environments, slideInterval } from './browserHubData'
import './BrowserHub.css'

const count = environments.length

export function BrowserHub() {
  const reducedMotion = useReducedMotion()
  const [slide, setSlide] = useState<{ active: number; previous: number | null }>({ active: 0, previous: null })
  const [paused, setPaused] = useState(false)
  const [picked, setPicked] = useState(false)
  const { active, previous } = slide
  const autoplay = !reducedMotion && !paused && !picked

  function show(index: number) {
    setSlide((current) => current.active === index ? current : { active: index, previous: current.active })
  }

  useEffect(() => {
    if (!autoplay) return
    const timer = window.setTimeout(() => show((active + 1) % count), slideInterval)
    return () => window.clearTimeout(timer)
  }, [active, autoplay])

  const { icon: PreviousIcon, screen: PreviousScreen } = environments[(active + count - 1) % count]
  const { icon: NextIcon, screen: NextScreen } = environments[(active + 1) % count]

  return (
    <section className="browser-hub" id="browser-hub" aria-label="Operating systems running in a browser window">
      <div className="browser-hub-stage">
        <div className="browser-hub-side browser-hub-side--previous" aria-hidden="true">
          <div className="browser-hub-side-backdrop" key={`screen-${active}`}><PreviousScreen /></div>
          <span className="browser-hub-side-icon" key={`icon-${active}`}><PreviousIcon size={36} /></span>
        </div>
        <div className="browser-hub-side browser-hub-side--next" aria-hidden="true">
          <div className="browser-hub-side-backdrop" key={`screen-${active}`}><NextScreen /></div>
          <span className="browser-hub-side-icon" key={`icon-${active}`}><NextIcon size={36} /></span>
        </div>
        <div
          className="browser-hub-window"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="browser-hub-tabs" role="group" aria-label="Preview an environment">
            <span className="browser-hub-dots" aria-hidden="true"><span /><span /><span /></span>
            {environments.map(({ id, label, icon: Icon }, index) => (
              <button
                key={id}
                type="button"
                className="browser-hub-tab"
                aria-pressed={index === active}
                onClick={() => { setPicked(true); show(index) }}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <div className="browser-hub-toolbar" aria-hidden="true">
            <ChevronLeft size={16} />
            <ChevronRight size={16} />
            <RotateCw size={13} />
            <span className="browser-hub-address"><LockKeyhole size={11} />Shellter</span>
          </div>
          <div className="browser-hub-viewport" aria-hidden="true">
            {environments.map(({ id, screen: OsScreen }, index) => (
              <div
                key={id}
                className="browser-hub-screen"
                data-state={index === active ? 'active' : index === previous ? 'previous' : 'idle'}
                data-moving={previous !== null}
              >
                <OsScreen />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
