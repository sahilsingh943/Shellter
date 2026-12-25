import { useId } from 'react'

// Each path repeats every 674 units, so sliding a layer by half its 1348-unit width loops without a jump.
const waves = [
  { id: 'back', path: 'M0 62C120 6 217 6 337 62S554 118 674 62 891 6 1011 62 1228 118 1348 62V178H0Z' },
  { id: 'middle', path: 'M0 100C120 56 217 56 337 100S554 144 674 100 891 56 1011 100 1228 144 1348 100V178H0Z' },
  { id: 'front', path: 'M0 136C120 104 217 104 337 136S554 168 674 136 891 104 1011 136 1228 168 1348 136V178H0Z' },
] as const

export function AuthWaves() {
  const id = useId()

  return (
    <div className="absolute inset-x-0 bottom-0 -z-10 h-[24%] overflow-hidden" aria-hidden="true">
      {waves.map(({ id: wave, path }) => (
        <svg key={wave} className={`auth-wave auth-wave--${wave}`} viewBox="0 0 1348 178" preserveAspectRatio="none">
          <linearGradient id={`${id}-${wave}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--wave-top)" />
            <stop offset="0.48" stopColor="var(--wave-middle)" />
            <stop offset="1" stopColor="var(--wave-bottom)" />
          </linearGradient>
          <path d={path} fill={`url(#${id}-${wave})`} />
        </svg>
      ))}
    </div>
  )
}
