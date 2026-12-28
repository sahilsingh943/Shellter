import { useEffect, useRef, useState } from 'react'
import { animate, useMotionValue, useReducedMotion, useTransform, useVelocity } from 'motion/react'

/** Seconds the rocket needs from the oldest version to the newest while the page opens. */
const openingTime = 2.4
/** Slow lift-off, full speed in the middle, soft landing. */
const flightCurve = [0.7, 0, 0.2, 1] as const

/** Flies through `count` stops when the page opens, and to every stop picked later. RocketTimeline draws it. */
export function useRocket(count: number) {
  const newest = count - 1
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(reducedMotion ? newest : 0)
  const [picked, setPicked] = useState(false)
  /** Stop the rocket flies to, and the last one it has passed. */
  const [target, setTarget] = useState(newest)
  const [passed, setPassed] = useState(active)
  const [flying, setFlying] = useState(!reducedMotion)
  const flight = useMotionValue(active / newest)
  const thrust = useTransform(useVelocity(flight), (speed) => Math.min(1, Math.abs(speed)))
  const stops = useRef<HTMLDivElement>(null)

  // The page opens at the oldest version and flies to today, unless the visitor picks a version first.
  useEffect(() => {
    const from = flight.get()
    const to = target / newest
    const trip = animate(flight, to, {
      duration: reducedMotion ? 0 : picked ? 0.45 + Math.abs(to - from) * 0.9 : openingTime,
      ease: flightCurve,
      onUpdate(position) {
        const stop = Math.round(position * newest)
        setPassed(stop)
        if (!picked) setActive(stop)
        // Small screens show a few stops at a time; keep the rocket in the middle.
        const row = stops.current
        if (row) row.scrollLeft = ((position * newest + 0.5) / count) * row.scrollWidth - row.clientWidth / 2
      },
      onComplete: () => setFlying(false),
    })
    return () => trip.stop()
  }, [flight, newest, picked, reducedMotion, target, count])

  function pick(index: number) {
    setPicked(true)
    setActive(index)
    setTarget(index)
    setFlying(true)
  }

  return { active, passed, picked, flying, back: target < passed, flight, thrust, stops, pick }
}
