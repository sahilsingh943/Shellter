import { useEffect, useRef } from 'react'
import { animate, useReducedMotion, type AnimationPlaybackControls } from 'motion/react'
import { easeOutQuint } from '../Hero/heroData'
import './GlowingEffect.css'

/** How far outside the parent, in px, the pointer already lights its border. */
const proximity = 72

/**
 * Lights the border of its positioned parent nearest the pointer.
 * Adapted from Glowing Effect by Aceternity UI: https://21st.dev/@manuarora700/components/glowing-effect
 */
export function GlowingEffect() {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    let frame = 0
    let angle = 0
    let turn: AnimationPlaybackControls | undefined

    function handlePointerMove({ clientX, clientY, pointerType }: PointerEvent) {
      if (pointerType === 'touch') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const element = ref.current
        if (!element) return

        const { left, top, right, bottom, width, height } = element.getBoundingClientRect()
        const active = clientX > left - proximity && clientX < right + proximity
          && clientY > top - proximity && clientY < bottom + proximity
        element.dataset.active = String(active)
        if (!active) return

        const target = Math.atan2(clientY - top - height / 2, clientX - left - width / 2) * 180 / Math.PI + 90
        // Turn the short way round instead of sweeping back across the whole border.
        const difference = ((target - angle) % 360 + 540) % 360 - 180
        turn?.stop()
        turn = animate(angle, angle + difference, {
          duration: 1.2,
          ease: easeOutQuint,
          onUpdate: (value) => {
            angle = value
            element.style.setProperty('--glow-angle', `${value}deg`)
          },
        })
      })
    }

    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => {
      document.removeEventListener('pointermove', handlePointerMove)
      cancelAnimationFrame(frame)
      turn?.stop()
    }
  }, [reducedMotion])

  return <div ref={ref} className="glowing-effect" aria-hidden="true" />
}
