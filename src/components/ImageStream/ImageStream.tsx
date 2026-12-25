import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import './ImageStream.css'

interface ImageStreamProps {
  /** Square cards, ordered from the edge of the stage to its center. */
  cards: readonly { id: string; content: ReactNode }[]
  label: string
}

/** Lengths are in cqw, so the scene scales with the stage. `depth` is the distance to the viewer divided by `perspective`. */
const perspective = 60
const start = { depth: 9, x: 12, turn: 8 }
const end = { depth: 0.44, x: 40, turn: 62 }
const duration = 28000
const samples = 48

/** Depth shrinks by a constant ratio, so cards look evenly spaced however close they are. */
function transformAt(progress: number, side: 1 | -1) {
  const depth = start.depth * (end.depth / start.depth) ** progress
  const x = start.x + (end.x - start.x) * (start.depth - depth) / (start.depth - end.depth)
  const turn = start.turn + (end.turn - start.turn) * progress
  return `translate3d(${(side * x).toFixed(3)}cqw, 0, ${(perspective * (1 - depth)).toFixed(3)}cqw) rotateY(${(-side * turn).toFixed(2)}deg)`
}

function keyframes(side: 1 | -1): Keyframe[] {
  return Array.from({ length: samples + 1 }, (_, index) => {
    const progress = index / samples
    return { transform: transformAt(progress, side), opacity: Math.min(1, progress * 12) }
  })
}

/** Two mirrored rails of cards that ride out of the center. Look and motion after Image Stream Hero by Ruixen UI: https://21st.dev/@ruixen.ui/components/image-stream-hero */
export function ImageStream({ cards, label }: ImageStreamProps) {
  const stage = useRef<HTMLDivElement>(null)
  const animations = useRef<Animation[]>([])
  const reducedMotion = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (reducedMotion || !stage.current) return
    animations.current = [...stage.current.querySelectorAll<HTMLElement>('.image-stream-card')].map((card) => (
      card.animate(keyframes(card.dataset.side === 'left' ? -1 : 1), {
        duration,
        iterations: Infinity,
        iterationStart: Number(card.dataset.progress),
      })
    ))
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(stage.current)
    return () => {
      observer.disconnect()
      animations.current.forEach((animation) => animation.cancel())
      animations.current = []
    }
  }, [reducedMotion, cards])

  useEffect(() => {
    animations.current.forEach((animation) => (paused || !visible ? animation.pause() : animation.play()))
  }, [paused, visible, reducedMotion, cards])

  return (
    <div className="image-stream">
      <div className="image-stream-stage" ref={stage} role="img" aria-label={label}>
        <div className="image-stream-scene" style={{ perspective: `${perspective}cqw` }}>
          {([-1, 1] as const).flatMap((side) => cards.map(({ id, content }, index) => {
            const progress = 1 - (index + 0.5) / cards.length
            return (
              <div
                key={`${side}-${id}`}
                className="image-stream-card"
                data-side={side === -1 ? 'left' : 'right'}
                data-progress={progress}
                style={{ transform: transformAt(progress, side) }}
              >
                {content}
              </div>
            )
          }))}
        </div>
      </div>
      {!reducedMotion && (
        <button type="button" className="image-stream-toggle" aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused((current) => !current)}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      )}
    </div>
  )
}
