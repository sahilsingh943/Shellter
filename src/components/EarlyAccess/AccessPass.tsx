import type { PointerEvent } from 'react'
import { motion, useReducedMotion, useSpring } from 'motion/react'
import { passCopy, systems, versionScreens, type SystemId } from './earlyAccessData'

/** Largest tilt toward the pointer, in degrees. */
const tilt = 7
const spring = { stiffness: 180, damping: 22 }
const today = new Date().toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' })

/** Mirrors the form while it is filled in. Layout after Early Access Pass CTA: https://21st.dev/@dhxwhy/components/early-access-pass-cta */
export function AccessPass({ name, system, version, sent }: { name: string; system: SystemId; version: string; sent: boolean }) {
  const reducedMotion = useReducedMotion()
  const rotateX = useSpring(0, spring)
  const rotateY = useSpring(0, spring)
  const Screen = versionScreens[version] ?? systems.find(({ id }) => id === system)!.screen

  function follow({ clientX, clientY, currentTarget, pointerType }: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || pointerType === 'touch') return
    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    rotateX.set((0.5 - (clientY - top) / height) * 2 * tilt)
    rotateY.set(((clientX - left) / width - 0.5) * 2 * tilt)
  }

  function settle() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div className="pass-stage" aria-hidden="true" onPointerMove={follow} onPointerLeave={settle}>
      <motion.div className="pass" data-sent={sent} style={{ rotateX, rotateY }}>
        <div className="pass-head">
          <img src="/icons/shelter.svg" width={28} height={28} alt="" />
          <span>Shellter</span>
          <span className="pass-title">{passCopy.title}</span>
        </div>
        <div className="pass-screen" key={versionScreens[version] ? version : system}><Screen /></div>
        <div className="pass-tear" />
        <p className="pass-name" data-empty={!name.trim()}>{name.trim() || passCopy.placeholder}</p>
        <dl className="pass-details">
          <div><dt>{passCopy.system}</dt><dd>{version}</dd></div>
          <div><dt>{passCopy.date}</dt><dd>{today}</dd></div>
          <div><dt>{passCopy.status}</dt><dd className="pass-status">{sent ? passCopy.sent : passCopy.draft}</dd></div>
        </dl>
      </motion.div>
    </div>
  )
}
