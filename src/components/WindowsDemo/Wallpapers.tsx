import { useId, type ReactNode } from 'react'

function Art({ children }: { children: ReactNode }) {
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{children}</svg>
}

const petal = 'M0 0C-150 -130 -170 -360 0 -470C170 -360 150 -130 0 0Z'
const rings = [{ scale: 1, count: 11, shift: 0 }, { scale: 0.76, count: 9, shift: 16 }, { scale: 0.5, count: 7, shift: 6 }]

function Flower({ sky, petals }: { sky: readonly [string, string], petals: readonly [string, string] }) {
  const id = useId()
  return (
    <Art>
      <defs>
        <linearGradient id={`${id}-sky`} x2="1" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient>
        <linearGradient id={`${id}-petal`} x1="0.1" x2="0.9" y2="1"><stop offset="0" stopColor={petals[1]} /><stop offset="0.55" stopColor={petals[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}-sky)`} />
      <g transform="translate(820 540)">
        {rings.flatMap(({ scale, count, shift }) => Array.from({ length: count }, (_, index) => (
          <path key={`${scale}-${index}`} d={petal} fill={`url(#${id}-petal)`} stroke={petals[1]} strokeOpacity="0.5" strokeWidth="2" opacity="0.88" transform={`rotate(${shift + index * 360 / count}) scale(${scale})`} />
        )))}
      </g>
    </Art>
  )
}

export function Hills() {
  const id = useId()
  return (
    <Art>
      <defs><linearGradient id={id} x2="0" y2="1"><stop offset="0" stopColor="#3b82d6" /><stop offset="0.7" stopColor="#d9ecfb" /></linearGradient></defs>
      <rect width="1600" height="900" fill={`url(#${id})`} />
      <circle cx="1240" cy="210" r="70" fill="#fff6d8" />
      <path d="M0 620C300 430 620 520 900 600S1400 560 1600 480V900H0Z" fill="#9cc96b" />
      <path d="M0 720C420 520 760 700 1100 700S1480 640 1600 650V900H0Z" fill="#6fab45" />
      <path d="M0 830C380 700 900 880 1600 760V900H0Z" fill="#4b8a34" />
    </Art>
  )
}

export function Dunes() {
  const id = useId()
  return (
    <Art>
      <defs><linearGradient id={id} x2="0" y2="1"><stop offset="0" stopColor="#4a2c6b" /><stop offset="0.65" stopColor="#f08a5d" /></linearGradient></defs>
      <rect width="1600" height="900" fill={`url(#${id})`} />
      <circle cx="560" cy="430" r="110" fill="#ffd9a0" />
      <path d="M0 610 420 480 800 640 1220 460 1600 600V900H0Z" fill="#b8485a" />
      <path d="M0 740C360 560 640 780 960 690S1420 600 1600 720V900H0Z" fill="#7c2f55" />
      <path d="M0 830C500 700 980 900 1600 790V900H0Z" fill="#43204a" />
    </Art>
  )
}

export const DayFlower = () => <Flower sky={['#dcebf9', '#6ea6e6']} petals={['#1261d8', '#6cc0ff']} />
export const NightFlower = () => <Flower sky={['#1b1436', '#07060f']} petals={['#6a2bd1', '#ff7ac6']} />
