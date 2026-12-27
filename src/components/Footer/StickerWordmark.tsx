import { useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { animate, useReducedMotion } from 'motion/react'
import { foldShape, type Fold } from './fold'

const letters = [...'Shellter']
const middle = 200

/** Where the word can be lifted, with the small lift that shows it can be pulled. */
const corners: readonly Fold[] = [
  { x: 402, y: 28, dx: -44, dy: 26 },
  { x: 374, y: 102, dx: -40, dy: -28 },
  { x: -2, y: 14, dx: 44, dy: 26 },
  { x: -2, y: 98, dx: 44, dy: -28 },
]

const wordProps = { x: -4, y: 98, textLength: 404 }

/** Idea after Sticker Peel by louisstudios: https://21st.dev/@louisstudios/components/sticker-peel */
export function StickerWordmark() {
  const id = useId()
  const reduced = useReducedMotion()
  const [fold, setFold] = useState(corners[0])
  const [light, setLight] = useState({ x: middle, y: 50 })
  const corner = useRef(corners[0])
  const grab = useRef<{ x: number; y: number; from: Fold } | null>(null)
  const running = useRef<{ stop: () => void } | null>(null)
  const shape = foldShape(fold)

  useEffect(() => () => running.current?.stop(), [])

  function settle(from: Fold) {
    running.current?.stop()
    const { dx, dy } = corner.current
    if (reduced) return setFold(corner.current)
    running.current = animate(0, 1, {
      type: 'spring',
      stiffness: 260,
      damping: 20,
      onUpdate: (t) => setFold({ ...corner.current, dx: from.dx + (dx - from.dx) * t, dy: from.dy + (dy - from.dy) * t }),
    })
  }

  function pointIn({ currentTarget, clientX, clientY }: PointerEvent<SVGSVGElement>) {
    return new DOMPoint(clientX, clientY).matrixTransform(currentTarget.getScreenCTM()!.inverse())
  }

  /** Lifts the corner closest to the pointer. */
  function chooseCorner({ x, y }: DOMPoint) {
    const next = corners[(x < middle ? 2 : 0) + (y > 60 ? 1 : 0)]
    if (next === corner.current) return fold
    corner.current = next
    const flat = { ...next, dx: 0, dy: 0 }
    settle(flat)
    return flat
  }

  function press(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0) return
    const point = pointIn(event)
    const from = chooseCorner(point)
    running.current?.stop()
    event.currentTarget.setPointerCapture(event.pointerId)
    grab.current = { x: point.x, y: point.y, from }
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    const point = pointIn(event)
    setLight({ x: point.x, y: point.y })
    if (!grab.current) {
      if (event.pointerType === 'mouse') chooseCorner(point)
      return
    }
    const { x, y, from } = grab.current
    // Only inwards: pulled the other way, the fold would turn the whole word over.
    const inwards = (value: number, sign: number) => sign * Math.max(0, value * sign)
    setFold({
      ...from,
      dx: inwards(from.dx + point.x - x, Math.sign(corner.current.dx)),
      dy: inwards(from.dy + point.y - y, Math.sign(corner.current.dy)),
    })
  }

  function release() {
    if (!grab.current) return
    grab.current = null
    settle(fold)
  }

  return (
    <svg className="footer-wordmark" viewBox="-10 -4 420 118" aria-hidden="true" onPointerDown={press} onPointerMove={move} onPointerUp={release} onPointerCancel={release}>
      <defs>
        <clipPath id={`${id}kept`}><polygon points={shape?.kept ?? '-2000,-2000 2000,-2000 2000,2000 -2000,2000'} /></clipPath>
        <radialGradient id={`${id}light`} gradientUnits="userSpaceOnUse" cx={light.x} cy={light.y} r="90">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        {shape && (
          <linearGradient id={`${id}back`} gradientUnits="userSpaceOnUse" {...shape.shade}>
            <stop offset="0" stopColor="#b9bfe6" />
            <stop offset="0.3" stopColor="#f3f4ff" />
            <stop offset="1" stopColor="#dfe3ff" />
          </linearGradient>
        )}
      </defs>

      <text className="footer-imprint" {...wordProps}>Shellter</text>

      <g className="footer-sticker">
        <g clipPath={`url(#${id}kept)`}>
          <text className="footer-sticker-edge" {...wordProps}>Shellter</text>
          <text {...wordProps}>
            {letters.map((letter, index) => <tspan key={index} style={{ '--letter': index / letters.length } as CSSProperties}>{letter}</tspan>)}
          </text>
          <text className="footer-sticker-light" fill={`url(#${id}light)`} {...wordProps}>Shellter</text>
        </g>
      </g>
      {shape && (
        <g className="footer-flap">
          <g clipPath={`url(#${id}kept)`}>
            <text className="footer-sticker-edge" transform={`matrix(${shape.mirror.join()})`} style={{ fill: `url(#${id}back)`, stroke: `url(#${id}back)` }} {...wordProps}>Shellter</text>
          </g>
        </g>
      )}
    </svg>
  )
}
