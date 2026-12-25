// Adapted from Ballmac UI's Animated Beam on 21st.dev, itself based on Magic UI's Animated Beam (MIT, Copyright (c) Magic UI).
import { useEffect, useId, useRef, useState, type RefObject } from 'react'
import { useReducedMotion } from 'motion/react'
import './AnimatedBeam.css'

interface AnimatedBeamProps {
  /** Positioned element without a border that holds both endpoints. */
  containerRef: RefObject<HTMLElement | null>
  fromRef: RefObject<HTMLElement | null>
  toRef: RefObject<HTMLElement | null>
  /** Pixels the curve bows: positive bends up, negative bends down. */
  curvature?: number
  /** Seconds before the first pulse. */
  delay?: number
  tailColor: string
  headColor: string
}

const duration = 3.2
const cycle = duration + 0.8
const pulseLength = 0.35

function easeInOut(t: number) {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
}

export function AnimatedBeam({ containerRef, fromRef, toRef, curvature = 0, delay = 0, tailColor, headColor }: AnimatedBeamProps) {
  const id = useId()
  const reduced = Boolean(useReducedMotion())
  const svgRef = useRef<SVGSVGElement>(null)
  const pulseRef = useRef<SVGPathElement>(null)
  const glowRef = useRef<SVGPathElement>(null)
  const gradientRef = useRef<SVGLinearGradientElement>(null)
  const [path, setPath] = useState('')

  useEffect(() => {
    const container = containerRef.current
    const from = fromRef.current
    const to = toRef.current
    if (!container || !from || !to) return

    const observer = new ResizeObserver(() => {
      const box = container.getBoundingClientRect()
      const [start, end] = [from, to].map((element) => {
        const { left, top, width, height } = element.getBoundingClientRect()
        return { x: left - box.left + width / 2, y: top - box.top + height / 2 }
      })
      setPath(`M ${start.x},${start.y} Q ${(start.x + end.x) / 2},${(start.y + end.y) / 2 - curvature} ${end.x},${end.y}`)
    })
    for (const element of [container, from, to]) observer.observe(element)
    return () => observer.disconnect()
  }, [containerRef, fromRef, toRef, curvature])

  useEffect(() => {
    const svg = svgRef.current
    const pulse = pulseRef.current
    const glow = glowRef.current
    const gradient = gradientRef.current
    if (!svg || !pulse || !glow || !gradient || !path || reduced) return

    const total = pulse.getTotalLength()
    let frame = 0
    let start: number | null = null

    function pointAt(fraction: number) {
      return pulse!.getPointAtLength(Math.min(Math.max(fraction, 0), 1) * total)
    }

    // A dash slides along the curve and the gradient follows it from tail to head.
    function paint(now: number) {
      start ??= now
      const elapsed = (now - start) / 1000 - delay
      const progress = elapsed < 0 ? -1 : (elapsed % cycle) / duration
      const moving = progress >= 0 && progress <= 1
      pulse!.style.opacity = moving ? '1' : '0'
      glow!.style.opacity = moving ? '0.55' : '0'
      if (moving) {
        const head = easeInOut(progress) * (1 + pulseLength)
        const tail = head - pulseLength
        pulse!.style.strokeDashoffset = glow!.style.strokeDashoffset = String(-tail)
        const tailPoint = pointAt(tail)
        const headPoint = pointAt(head)
        gradient!.setAttribute('x1', String(tailPoint.x))
        gradient!.setAttribute('y1', String(tailPoint.y))
        gradient!.setAttribute('x2', String(headPoint.x))
        gradient!.setAttribute('y2', String(headPoint.y))
      }
      frame = requestAnimationFrame(paint)
    }

    // Browsers already pause animation frames in hidden tabs; this pauses beams that are scrolled away.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(paint)
    })
    observer.observe(svg)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [path, reduced, delay])

  const pulseProps = {
    d: path,
    pathLength: 1,
    stroke: `url(#${id}-gradient)`,
    strokeDasharray: reduced ? undefined : `${pulseLength} 3`,
  }

  return (
    <svg ref={svgRef} className="animated-beam" aria-hidden="true">
      <defs>
        <linearGradient ref={gradientRef} id={`${id}-gradient`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100%" y2="0">
          <stop offset="0" stopColor={tailColor} stopOpacity="0" />
          <stop offset="0.35" stopColor={tailColor} />
          <stop offset="1" stopColor={headColor} />
        </linearGradient>
        {/* Sized in user space: a straight beam has no height, so a relative region would hide its glow. */}
        <filter id={`${id}-glow`} filterUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <path className="animated-beam-path" d={path} />
      <path ref={glowRef} {...pulseProps} strokeWidth="6" filter={`url(#${id}-glow)`} opacity="0" />
      <path ref={pulseRef} {...pulseProps} strokeWidth="2" opacity={reduced ? 0.6 : 0} />
    </svg>
  )
}
