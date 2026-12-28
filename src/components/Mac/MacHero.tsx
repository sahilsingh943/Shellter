import { useId, type CSSProperties, type PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, type MotionStyle } from 'motion/react'
import { InstallButton, useRocket } from '../OsPage'
import { macCopy as copy, macInstall } from './macData'
import { macVersions } from './macVersions'

const half = Math.ceil(macVersions.length / 2)
const rows = [macVersions.slice(0, half), macVersions.slice(half)]
const drift = { stiffness: 60, damping: 18 }

/** The name stands between two walls of wallpapers. The wallpapers get their colors one after the other when the page opens, a click picks a version, and the walls drift away from the pointer. */
export function MacHero() {
  const id = useId()
  const reducedMotion = useReducedMotion()
  const rocket = useRocket(macVersions.length)
  const version = macVersions[rocket.active]
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const driftX = useSpring(x, drift)
  const driftY = useSpring(y, drift)

  function follow({ clientX, clientY, pointerType }: PointerEvent) {
    if (pointerType !== 'mouse' || reducedMotion) return
    x.set(1 - (2 * clientX) / window.innerWidth)
    y.set(1 - (2 * clientY) / window.innerHeight)
  }

  function wall(row: number) {
    const last = rows[row].length - 1
    const focus = Math.min(Math.max(rocket.active - row * half, 0), last) - last / 2
    return (
      <div className="mac-wall" data-row={row} style={{ '--focus': focus, '--last': last } as CSSProperties}>
        {rows[row].map(({ name, short, year, screen: Screen }, column) => {
          const index = row * half + column
          return (
            <label
              key={short}
              className="mac-tile"
              data-front={column % 2 === 1}
              data-lit={rocket.picked || index <= rocket.passed}
              data-active={index === rocket.active}
              style={{ '--column': column - last / 2 } as CSSProperties}
            >
              <input type="radio" className="sr-only" name={`${id}-version`} value={name} aria-label={`${name.endsWith(short) ? name : `${name} ${short}`}, ${year}`} checked={index === rocket.active} onChange={() => rocket.pick(index)} />
              <div className="mac-art" aria-hidden="true"><Screen /></div>
              <span aria-hidden="true">{short}</span>
            </label>
          )
        })}
      </div>
    )
  }

  return (
    <section className="mac-hero" aria-labelledby={id} onPointerMove={follow} onPointerLeave={() => { x.set(0); y.set(0) }}>
      <motion.div className="mac-walls" style={{ '--drift-x': driftX, '--drift-y': driftY } as MotionStyle} role="radiogroup" aria-label={copy.versions}>
        {wall(0)}
        {wall(1)}
      </motion.div>
      <h1 id={id}>{copy.title}</h1>
      <div className="mac-foot">
        <p aria-live={rocket.picked ? 'polite' : 'off'}><strong>{version.name}</strong> {version.line}</p>
        <InstallButton version={version} texts={macInstall} />
      </div>
    </section>
  )
}
