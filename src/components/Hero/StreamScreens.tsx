import { useId } from 'react'
import { FaAndroid } from 'react-icons/fa'
import { SiUbuntu } from 'react-icons/si'
import { shellChambers } from '../About/shellChambers'

export function Shot({ src, position }: { src: string; position?: string }) {
  return <img src={src} alt="" width={960} height={540} decoding="sync" draggable={false} style={{ objectPosition: position }} />
}

export function AndroidScreen() {
  const id = useId()

  return (
    <svg viewBox="0 0 540 540" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#073b2c" />
          <stop offset="1" stopColor="#0f7a4f" />
        </linearGradient>
      </defs>
      <rect width="540" height="540" fill={`url(#${id}-sky)`} />
      <circle cx="430" cy="130" r="190" fill="#3ddc84" />
      <circle cx="90" cy="470" r="200" fill="#a6f0c6" opacity="0.32" />
      <FaAndroid x={330} y={50} size={150} fill="#073b2c" />
      <g fill="#fff" fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" fontWeight="500" letterSpacing="-4">
        <text x="44" y="130" fontSize="92">10</text>
        <text x="44" y="214" fontSize="92">24</text>
      </g>
      <rect x="44" y="290" width="452" height="60" rx="30" fill="#fff" opacity="0.94" />
      <circle cx="78" cy="320" r="13" fill="none" stroke="#0f7a4f" strokeWidth="5" />
      <rect x="106" y="314" width="130" height="12" rx="6" fill="#b9c9c0" />
      {['#4285f4', '#ea4335', '#fbbc04', '#ffffff', '#3ddc84'].map((color, index) => (
        <circle key={color} cx={80 + index * 95} cy="430" r="35" fill={color} />
      ))}
      <rect x="200" y="506" width="140" height="7" rx="3.5" fill="#fff" />
    </svg>
  )
}

export function UbuntuScreen() {
  const id = useId()

  return (
    <svg viewBox="0 0 540 540" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4b0f3f" />
          <stop offset="0.5" stopColor="#a4264f" />
          <stop offset="1" stopColor="#f0702c" />
        </linearGradient>
      </defs>
      <rect width="540" height="540" fill={`url(#${id}-sky)`} />
      <path d="M200 540 430 170 540 300V540Z" fill="#fff" opacity="0.1" />
      <SiUbuntu x={350} y={70} size={130} fill="#fff" />
      <rect width="540" height="30" fill="#1b0716" opacity="0.8" />
      <rect y="30" width="66" height="510" fill="#1b0716" opacity="0.55" />
      {['#e95420', '#f4f4f5', '#5aa9f8', '#f4cb5a', '#7bc96f'].map((color, index) => (
        <rect key={color} x="13" y={48 + index * 56} width="40" height="40" rx="11" fill={color} />
      ))}
      <rect x="106" y="236" width="370" height="250" rx="14" fill="#300a24" />
      <path d="M120 236H462A14 14 0 0 1 476 250V272H106V250A14 14 0 0 1 120 236Z" fill="#3d3d3d" />
      <circle cx="456" cy="254" r="8" fill="#e95420" />
      {[[120, '#8ae234'], [210, '#ffffff'], [160, '#729fcf'], [240, '#ffffff'], [90, '#8ae234']].map(([width, color], index) => (
        <rect key={index} x="128" y={298 + index * 34} width={width} height="11" rx="5.5" fill={String(color)} opacity="0.9" />
      ))}
    </svg>
  )
}

/** Filled by the logo's shell, so it reads even when the next card covers half of it. */
export function ShellScreen() {
  return (
    <svg viewBox="0 0 540 540" aria-hidden="true">
      <rect width="540" height="540" fill="#101218" />
      <g transform="translate(236 300) scale(1.12)" fill="#5263ff" stroke="#dfe4ff" strokeWidth="1.6" strokeLinejoin="round">
        {shellChambers.map((path, index) => <path key={path} d={path} fillOpacity={0.15 + index / shellChambers.length * 0.85} />)}
      </g>
    </svg>
  )
}
