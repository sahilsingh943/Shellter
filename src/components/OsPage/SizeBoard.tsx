import { useState, type CSSProperties } from 'react'
import { motion } from 'motion/react'
import { sizes } from '../HowItWorks/howItWorksData'
import { osPageCopy, sizeUses } from './osPageData'

const largest = sizes[sizes.length - 1]
/** GB in one memory stick. */
const stickSize = sizes[0].ram
const cores = Array.from({ length: largest.cpu }, (_, index) => index)
const sticks = Array.from({ length: largest.ram / stickSize }, (_, index) => index)
const lanes = [0, 1, 2, 3, 4, 5]
const chip = { x: 46, y: 50, side: 190, height: 16 }

/** Seen from above at an angle: x runs to the lower right, y to the lower left, z up. */
function point(x: number, y: number, z = 0) {
  return `${((x - y) * 0.866).toFixed(1)} ${((x + y) / 2 - z).toFixed(1)}`
}

interface BoxProps {
  x: number
  y: number
  z?: number
  width: number
  depth: number
  height: number
}

/** The three sides that show; their colors come from the parent's `--top`, `--left` and `--right`. */
function Box({ x, y, z = 0, width, depth, height }: BoxProps) {
  const [right, front, top] = [x + width, y + depth, z + height]
  return (
    <>
      <path fill="var(--left)" d={`M${point(x, front, top)}L${point(right, front, top)}L${point(right, front, z)}L${point(x, front, z)}Z`} />
      <path fill="var(--right)" d={`M${point(right, front, top)}L${point(right, y, top)}L${point(right, y, z)}L${point(right, front, z)}Z`} />
      <path fill="var(--top)" d={`M${point(x, y, top)}L${point(right, y, top)}L${point(right, front, top)}L${point(x, front, top)}Z`} />
    </>
  )
}

function flat(x: number, y: number, z: number, width: number, depth: number) {
  return `M${point(x, y, z)}L${point(x + width, y, z)}L${point(x + width, y + depth, z)}L${point(x, y + depth, z)}Z`
}

/** Place among the parts that one step up in size adds, so they drop in one by one. */
function turn(index: number, amounts: readonly number[]) {
  return index - Math.max(0, ...amounts.filter((amount) => amount <= index))
}

const coreTurns = sizes.map(({ cpu }) => cpu)
const stickTurns = sizes.map(({ ram }) => ram / stickSize)

/** Pick a size and its cores and memory drop onto the board. Nothing is on it until it is first seen. */
export function SizeBoard() {
  const [active, setActive] = useState(1)
  const [seen, setSeen] = useState(false)
  const { cpu, ram } = seen ? sizes[active] : { cpu: 0, ram: 0 }

  return (
    <motion.div className="ospage-sizes" viewport={{ once: true, amount: 0.4 }} onViewportEnter={() => setSeen(true)}>
      <div className="ospage-size-names" role="group" aria-label={osPageCopy.sizes.title}>
        {sizes.map((size, index) => (
          <button key={size.label} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
            <strong>{size.label}</strong>
            <span>{size.cpu} CPU, {size.ram} GB RAM</span>
            <small>{sizeUses[index]}</small>
          </button>
        ))}
      </div>

      <svg className="ospage-circuit" viewBox="-268 -26 656 420" aria-hidden="true">
        <g className="ospage-circuit-base"><Box x={0} y={0} z={-14} width={436} depth={292} height={14} /></g>

        {lanes.map((lane) => {
          const along = 66 + lane * 30
          const lines = [
            { id: 'memory', on: ram > 0, d: `M${point(236, along)}L${point(400, along)}` },
            { id: 'edge', on: cpu > 0, d: `M${point(along - 4, 240)}L${point(along - 4, 258)}L${point(along + 10, 272)}L${point(along + 10, 292)}` },
          ]
          return lines.map(({ id, on, d }) => (
            <g key={id + lane}>
              <path className="ospage-trace" d={d} />
              <path className="ospage-pulse" data-on={on} style={{ '--lane': lane } as CSSProperties} pathLength="100" d={d} />
            </g>
          ))
        })}

        <g className="ospage-chip"><Box x={chip.x} y={chip.y} width={chip.side} depth={chip.side} height={chip.height} /></g>
        {cores.map((core) => {
          const x = chip.x + 13 + (core % 4) * 42
          const y = chip.y + 13 + Math.floor(core / 4) * 42
          return (
            <g key={core}>
              <path className="ospage-slot" d={flat(x, y, chip.height, 36, 36)} />
              <g className="ospage-part ospage-core" data-on={core < cpu} style={{ '--turn': turn(core, coreTurns) } as CSSProperties}>
                <Box x={x} y={y} z={chip.height} width={36} depth={36} height={12} />
              </g>
            </g>
          )
        })}

        {sticks.map((position) => {
          // The first stick goes in front, where its label shows.
          const stick = sticks.length - 1 - position
          const x = 276 + position * 36
          return (
            <g key={position}>
              <path className="ospage-slot" d={flat(x - 3, 47, 0, 16, 196)} />
              <g className="ospage-part ospage-stick" data-on={stick < ram / stickSize} style={{ '--turn': turn(stick, stickTurns) } as CSSProperties}>
                <Box x={x} y={50} width={10} depth={190} height={58} />
                <g transform={`matrix(.866 -.5 0 1 ${point(x + 10, 240, 58)})`}>
                  {[10, 45, 116, 151].map((left) => <rect key={left} x={left} y="12" width="29" height="26" rx="3" />)}
                  <text x="95" y="30" textAnchor="middle">{stickSize} GB</text>
                  <path d="M8 52H182" />
                </g>
              </g>
            </g>
          )
        })}
      </svg>
    </motion.div>
  )
}
