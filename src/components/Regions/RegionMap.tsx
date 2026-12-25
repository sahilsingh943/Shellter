import { memo, useEffect, useMemo, useRef, useState } from 'react'
import { animate, motion, useReducedMotion } from 'motion/react'
import { easeOutQuint } from '../Hero/heroData'
import { Flag } from './Flag'
import { landDots, mapHeight, mapWidth, project, type Place, type View } from './geo'
import { areas, regions, type AreaId, type Region } from './regionsData'

interface RegionMapProps {
  area: AreaId | null
  selected: Region
  hovered: Region | null
  visitor: Place | null
  onHover: (region: Region | null) => void
  onSelect: (region: Region) => void
}

const world: View = [0, 0, mapWidth, mapHeight]

function viewOf(area: AreaId | null): View {
  const bounds = areas.find((item) => item.id === area)?.bounds
  if (!bounds) return world
  const start = project({ lng: bounds[0], lat: bounds[1] })
  const end = project({ lng: bounds[2], lat: bounds[3] })
  return [start.x, start.y, end.x - start.x, end.y - start.y]
}

// Thousands of dots; keep them out of every zoom frame.
const Land = memo(function Land({ area }: { area: AreaId | null }) {
  const { path, size } = useMemo(() => landDots(viewOf(area)), [area])
  return <path key={area} className="region-land" d={path} strokeWidth={size} />
})

/** Dotted map after Map by Shailendra Kumar: https://21st.dev/@shailendrakumar19999/components/map. The region list next to it is the keyboard way in. */
export function RegionMap({ area, selected, hovered, visitor, onHover, onSelect }: RegionMapProps) {
  const svg = useRef<SVGSVGElement>(null)
  const reduced = Boolean(useReducedMotion())
  const [view, setView] = useState<View>(() => viewOf(area))
  const current = useRef(view)
  const [size, setSize] = useState({ width: mapWidth, height: mapHeight })

  useEffect(() => {
    if (!svg.current) return
    const observer = new ResizeObserver(([{ contentRect }]) => setSize({ width: contentRect.width, height: contentRect.height }))
    observer.observe(svg.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const from = current.current
    const to = viewOf(area)
    const zoom = animate(0, 1, {
      duration: reduced ? 0 : 0.9,
      ease: easeOutQuint,
      onUpdate: (t) => {
        const step = (index: 0 | 1 | 2 | 3) => from[index] + (to[index] - from[index]) * t
        current.current = [step(0), step(1), step(2), step(3)]
        setView(current.current)
      },
    })
    return () => zoom.stop()
  }, [area, reduced])

  /** Map units in one CSS pixel, so pins and labels keep their size while the map zooms. */
  const px = Math.max(view[2] / size.width, view[3] / size.height) || 1
  const target = project(selected)
  const origin = visitor && project(visitor)
  const lift = origin ? Math.hypot(target.x - origin.x, target.y - origin.y) * 0.3 : 0
  const arc = origin && `M${origin.x} ${origin.y}Q${(origin.x + target.x) / 2} ${(origin.y + target.y) / 2 - lift} ${target.x} ${target.y}`
  const labelled = hovered && hovered !== selected ? [selected, hovered] : [selected]

  return (
    <div className="region-map">
      <svg ref={svg} viewBox={view.join(' ')} role="img" aria-label={`World map with ${regions.length} regions. ${selected.city} is selected.`}>
        <Land area={area} />

        {arc && (
          <g key={selected.id} fill="none" strokeLinecap="round">
            <motion.path className="region-arc" d={arc} strokeWidth={2 * px} initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: easeOutQuint }} />
            {!reduced && (
              <motion.path className="region-pulse" d={arc} strokeWidth={4 * px} initial={{ pathLength: 0.06, pathOffset: 0, opacity: 0 }} animate={{ pathOffset: 0.94, opacity: [0, 1, 1, 0] }} transition={{ duration: 1.6, delay: 0.7, repeat: 2, ease: 'easeInOut' }} />
            )}
          </g>
        )}

        {/* The selected pin comes last, so close neighbors never cover it. */}
        {[...regions.filter((region) => region !== selected), selected].map((region) => {
          const { x, y } = project(region)
          const active = region === selected
          // The world view is too crowded for flags, so they replace the dots once a part is open.
          const flagWidth = region.area === area ? (active || region === hovered ? 30 : 21) * px : 0
          return (
            <g
              key={region.id}
              className="region-pin"
              data-active={active}
              data-dim={Boolean(area && region.area !== area)}
              onPointerEnter={() => onHover(region)}
              onPointerLeave={() => onHover(null)}
              onClick={() => onSelect(region)}
            >
              <circle className="region-pin-target" cx={x} cy={y} r={14 * px} />
              {active && <circle className="region-pin-halo" cx={x} cy={y} r={13 * px} />}
              {flagWidth ? (
                <>
                  <rect className="region-pin-flag" x={x - flagWidth / 2} y={y - flagWidth / 3} width={flagWidth} height={flagWidth * 2 / 3} strokeWidth={3 * px} />
                  <Flag country={region.country} x={x - flagWidth / 2} y={y - flagWidth / 3} width={flagWidth} height={flagWidth * 2 / 3} />
                </>
              ) : (
                <circle className="region-pin-dot" cx={x} cy={y} r={(active || region === hovered ? 7 : 4.5) * px} strokeWidth={2 * px} />
              )}
            </g>
          )
        })}

        {origin && (
          <g className="region-visitor">
            <circle cx={origin.x} cy={origin.y} r={5 * px} strokeWidth={2.5 * px} />
            <text x={origin.x} y={origin.y + 21 * px} fontSize={13 * px} strokeWidth={4 * px}>You</text>
          </g>
        )}

        {labelled.map((region) => {
          const { x, y } = project(region)
          // Next to the visitor's marker, let the name grow away from it; near the right edge, keep it from being cut off.
          const crowded = origin && Math.hypot(origin.x - x, origin.y - y) < 70 * px
          const toLeft = crowded ? origin.x >= x : (x - view[0]) / view[2] > 0.92
          const anchor = toLeft ? 'end' : crowded ? 'start' : 'middle'
          return (
            <text
              key={region.id}
              className="region-label"
              x={crowded ? x + (toLeft ? 15 : -15) * px : x}
              y={y - 20 * px}
              fontSize={14 * px}
              strokeWidth={4 * px}
              textAnchor={anchor}
            >
              {region.city}
            </text>
          )
        })}
      </svg>
    </div>
  )
}
