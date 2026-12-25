import { useId } from 'react'
import { FaApple } from 'react-icons/fa'

const appleStripes = ['#61bb46', '#fdb827', '#f5821f', '#e03a3e', '#963d97', '#009ddc']
const stripeStops = [0, 38, 50, 62, 74, 87, 100]

/** The six-stripe Apple mark; the current one is monochrome, so it has no color state to show. */
export function AppleColorIcon() {
  const id = useId()

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          {appleStripes.flatMap((color, index) => [stripeStops[index], stripeStops[index + 1]].map((offset) => (
            <stop key={`${color}-${offset}`} offset={`${offset}%`} stopColor={color} />
          )))}
        </linearGradient>
      </defs>
      <FaApple size={24} fill={`url(#${id})`} />
    </svg>
  )
}

export function TerminalIcon({ prompt = 'white' }: { prompt?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="2" width="22" height="20" rx="3" fill="#202222" />
      <path d="m5 7 4 4-4 4M11 16h7" fill="none" stroke={prompt} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function TerminalColorIcon() {
  return <TerminalIcon prompt="#4ade80" />
}
