import type { CSSProperties } from 'react'
import { categories } from './blogData'
import type { CategoryId } from './posts'

/** Coordinates are those of the wide board, 1056 x 660, with the processor from 268 to 788. */
const pinAt = (index: number) => 106.3 + index * 40.67
const topPinAt = (index: number) => 304.3 + index * 40.67

/** Level, then at 45 degrees, then level again into the pin. */
function trace(from: number, start: number, to: number, pin: number) {
  const direction = Math.sign(to - from)
  const slope = Math.abs(pin - start)
  const level = Math.max(0, (Math.abs(to - from) - slope) / 2)
  return `M${from} ${start}h${direction * level}L${from + direction * (level + slope)} ${pin}H${to}`
}

const traces = [
  ...[0, 1, 2, 3, 4].map((index) => trace(180, 150 + index * 18, 246, pinAt(index))),
  ...[6, 7, 8].map((index) => trace(180, 384 + (index - 6) * 16, 246, pinAt(index))),
  ...[10, 11].map((index) => trace(148, 522 + (index - 10) * 18, 246, pinAt(index))),
  ...Array.from({ length: 9 }, (_, index) => trace(810, pinAt(index), 876, pinAt(index) + (index < 5 ? 16 : -16))),
  ...[10, 11].map((index) => trace(810, pinAt(index), 896, 535 + (index - 10) * 18)),
]

const stubs = Array.from({ length: 12 }, (_, index) => ({ x: topPinAt(index), length: index % 2 ? 14 : 24 }))

function Traces() {
  return (
    <svg className="board-traces" width="1056" height="660" viewBox="0 0 1056 660">
      {stubs.map(({ x, length }) => (
        <g key={x}>
          <path d={`M${x} 48v${-length}M${x} 612v${length}`} />
          <circle cx={x} cy={48 - length} r="4" />
          <circle cx={x} cy={612 + length} r="4" />
        </g>
      ))}
      <text className="board-name" x="946" y="86">RAM</text>
      {traces.map((path) => <path key={path} d={path} />)}
      {traces.map((path, index) => (
        <path key={path} className="board-pulse" pathLength="100" d={path} style={{ '--tone': categories[index % categories.length].tone, '--order': index * 7 % 10 } as CSSProperties} />
      ))}
    </svg>
  )
}

function Disk() {
  return (
    <svg className="board-disk" viewBox="0 0 140 190">
      <rect className="board-body" width="140" height="190" rx="14" />
      {[[12, 12], [128, 12], [12, 178], [128, 178]].map(([x, y]) => <circle key={`${x}-${y}`} className="board-dim" cx={x} cy={y} r="3.5" />)}
      <g className="board-platter">
        <circle className="board-metal" cx="70" cy="74" r="54" />
        <path className="board-shine" d="M70 74 38 31A54 54 0 0 1 70 20ZM70 74l32 43a54 54 0 0 1-32 11Z" />
        <circle className="board-groove" cx="70" cy="74" r="40" />
        <circle className="board-groove" cx="70" cy="74" r="28" />
        <circle className="board-body" cx="70" cy="74" r="13" />
        <circle className="board-metal" cx="70" cy="67" r="2.5" />
      </g>
      <g className="board-arm">
        <path className="board-arm-line" d="M112 150 84 92" />
        <circle className="board-metal" cx="112" cy="150" r="13" />
        <circle className="board-body" cx="112" cy="150" r="5" />
      </g>
      <circle className="board-light" cx="24" cy="160" r="4.5" />
      <text x="36" y="165">Disk</text>
    </svg>
  )
}

function Ssd() {
  return (
    <svg className="board-ssd" viewBox="0 0 140 56">
      <rect className="board-body" width="140" height="56" rx="8" />
      <rect className="board-dim" x="12" y="12" width="32" height="32" rx="5" />
      <rect className="board-dim" x="50" y="12" width="32" height="32" rx="5" />
      <text x="91" y="33">SSD</text>
      <circle className="board-light" cx="128" cy="28" r="3.5" />
    </svg>
  )
}

function Battery() {
  return (
    <svg className="board-battery" viewBox="0 0 76 76">
      <circle className="board-body" cx="38" cy="38" r="38" />
      <circle className="board-metal" cx="38" cy="38" r="29" />
      <path className="board-plus" d="M38 28v20M28 38h20" />
    </svg>
  )
}

/** One stick for each category, lit while its articles are in use. */
function Memory({ open, active }: PartsProps) {
  return (
    <svg className="board-memory" viewBox="0 0 140 380">
      {categories.map(({ id, tone }, stick) => (
        <g key={id} className="board-stick" data-on={!open || open === id} data-active={active === id} transform={`translate(${stick * 38} 0)`} style={{ '--tone': tone } as CSSProperties}>
          <rect className="board-body" width="26" height="380" rx="6" />
          {Array.from({ length: 8 }, (_, cell) => (
            <rect key={cell} className="board-cell" x="6" y={12 + cell * 41} width="14" height="32" rx="3" style={{ '--order': stick * 2 + 7 - cell } as CSSProperties} />
          ))}
          <path className="board-contacts" d="M7 348v22M13 348v22M19 348v22" />
        </g>
      ))}
    </svg>
  )
}

function Fan() {
  return (
    <svg className="board-fan" viewBox="0 0 110 110">
      <rect className="board-body" width="110" height="110" rx="18" />
      <circle className="board-dim" cx="55" cy="55" r="47" />
      <g className="board-blades">
        <circle cx="55" cy="55" r="47" fill="none" />
        {[0, 72, 144, 216, 288].map((angle) => <path key={angle} className="board-metal" d="M55 55C42 42 44 18 62 12c14 4 16 24-7 43Z" transform={`rotate(${angle} 55 55)`} />)}
      </g>
      <circle className="board-body" cx="55" cy="55" r="13" />
    </svg>
  )
}

interface PartsProps {
  open?: CategoryId
  /** Category of the article that is pointed at. */
  active?: CategoryId
}

/** The computer around the processor. A new `open` starts the signals again. */
export function BoardParts({ open, active }: PartsProps) {
  return (
    <div className="board-parts" aria-hidden="true">
      <Traces key={open ?? 'all'} />
      <Disk />
      <Ssd />
      <Battery />
      <Memory open={open} active={active} />
      <Fan />
    </div>
  )
}
