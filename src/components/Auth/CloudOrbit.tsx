import { useId, type CSSProperties } from 'react'
import { orbitTiles } from './authData'

const scene = { width: 450, height: 330 }
const tileSize = 80
const cloudPath = 'M168 162A50 50 0 1 1 177 62.8A60 60 0 0 1 295 72A45 45 0 0 1 297 162Z'
const percent = (value: number, total: number) => `${(value / total) * 100}%`

export function CloudOrbit() {
  const id = useId()

  return (
    <div className="cloud-orbit" aria-hidden="true">
      <div className="cloud-ring"><span /></div>
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${scene.width} ${scene.height}`}>
        <defs>
          <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#71717a" />
            <stop offset="0.3" stopColor="#202222" />
            <stop offset="0.6" stopColor="#52525b" />
            <stop offset="1" stopColor="#09090b" />
          </linearGradient>
          <linearGradient id={`${id}-face`} x1="0.2" y1="0" x2="0.7" y2="1">
            <stop offset="0" stopColor="#d4d4d8" />
            <stop offset="0.35" stopColor="#fafafa" />
            <stop offset="0.7" stopColor="#d9d9de" />
            <stop offset="1" stopColor="#f4f4f5" />
          </linearGradient>
          <filter id={`${id}-blur`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id={`${id}-rim`} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        <path d={cloudPath} transform="translate(8 16)" fill="#09090b" opacity="0.2" filter={`url(#${id}-blur)`} />
        {orbitTiles.map(({ id: tile, x, y, stringTop }) => (
          <path key={tile} d={`M${x + tileSize / 2} ${stringTop}V${y}`} stroke="#85858f" strokeWidth="1.3" />
        ))}
        <g strokeLinejoin="round" strokeWidth="13">
          <path d={cloudPath} transform="translate(14 -2)" fill="#202222" stroke="#202222" />
          <path d={cloudPath} transform="translate(7 -1)" fill="#3f3f46" stroke="#3f3f46" />
          <path d={cloudPath} fill={`url(#${id}-edge)`} stroke={`url(#${id}-edge)`} />
        </g>
        <path d={cloudPath} fill={`url(#${id}-face)`} />
        <path d={cloudPath} fill="none" stroke="white" strokeWidth="5" filter={`url(#${id}-rim)`} />
        <path d={cloudPath} fill="none" stroke="white" strokeWidth="1.6" />
      </svg>
      <div className="cloud-ring cloud-ring--front"><span /></div>
      {orbitTiles.map(({ id: tile, icon: Icon, colorIcon: ColorIcon, glow, x, y }, index) => (
        <span
          key={tile}
          className="cloud-tile"
          data-os={tile}
          style={{
            left: percent(x, scene.width),
            top: percent(y, scene.height),
            width: percent(tileSize, scene.width),
            '--tile-glow': glow,
            '--tile-delay': `${index * 3}s`,
          } as CSSProperties}
        >
          <span className="cloud-tile-icon"><Icon /></span>
          <span className="cloud-tile-icon cloud-tile-icon--color"><ColorIcon /></span>
        </span>
      ))}
    </div>
  )
}
