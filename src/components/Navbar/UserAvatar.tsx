import { useId } from 'react'
import type { Avatar } from './avatars'

const dark = '#2a2022'

/** Lit from the top left, so a flat shape looks round. */
function Shade({ id, color }: { id: string; color: string }) {
  return (
    <radialGradient id={id} cx="0.36" cy="0.26" r="0.85">
      <stop offset="0" style={{ stopColor: `color-mix(in srgb, ${color} 68%, white)` }} />
      <stop offset="0.45" style={{ stopColor: color }} />
      <stop offset="1" style={{ stopColor: `color-mix(in srgb, ${color} 62%, black)` }} />
    </radialGradient>
  )
}

const fringe = 'M18.6 31C15.5 17 22 9.5 33 10C44.5 10 48.5 19 45.4 31C45 25.5 43 22 39 20.5C33 23 25 22.5 22 21.5C20 24 19.2 27 18.6 31Z'

/** A small 3D-style portrait, drawn here so no picture has to be loaded. */
export function UserAvatar({ avatar: { skin, top, style, shirt, beard, glasses } }: { avatar: Avatar }) {
  const id = useId()
  const fill = (name: string) => `url(#${id}${name})`

  return (
    <svg className="account-avatar" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <Shade id={`${id}skin`} color={skin} />
        <Shade id={`${id}top`} color={top} />
        <Shade id={`${id}shirt`} color={shirt} />
        {beard && <Shade id={`${id}beard`} color={beard} />}
      </defs>
      <rect width="64" height="64" fill="#d6dfe5" />

      <g fill={fill('top')}>
        {style === 'long' && <path d="M32 9C17 9 14 21 15 33C15.5 43 13 49 14.5 54H49.5C51 49 48.5 43 49 33C50 21 47 9 32 9Z" />}
        {style === 'bun' && <circle cx="32" cy="8.5" r="6.5" />}
        {style === 'curly' && <path d="M32 5C27 3 21 5 19 9C14 10 12 15 13 19C10 23 11 29 14 32C14 36 18 38 21 37H43C46 38 50 36 50 32C53 29 54 23 51 19C52 15 50 10 45 9C43 5 37 3 32 5Z" />}
      </g>

      <path d="M26 39H38V49C38 53 26 53 26 49Z" style={{ fill: `color-mix(in srgb, ${skin} 78%, black)` }} />
      <path d="M8 66C8 53 18 48.5 26 47.5C28 52 36 52 38 47.5C46 48.5 56 53 56 66Z" fill={fill('shirt')} />

      <g fill={fill('skin')}>
        <circle cx="19.5" cy="32" r="3" />
        <circle cx="44.5" cy="32" r="3" />
        <path d="M32 13.5C23 13.5 19 20 19 29C19 39 25 45.5 32 45.5S45 39 45 29C45 20 41 13.5 32 13.5Z" />
      </g>

      {beard && <path d="M19 28C18.5 41 24 48.5 32 48.5S45.5 41 45 28C43.5 35.5 39 35 32 35S20.5 35.5 19 28Z" fill={fill('beard')} />}

      <g fill={dark}>
        <ellipse cx="26.5" cy="30" rx="1.9" ry="2.3" />
        <ellipse cx="37.5" cy="30" rx="1.9" ry="2.3" />
      </g>
      <g fill="#ffffff">
        <circle cx="27.2" cy="29.2" r="0.7" />
        <circle cx="38.2" cy="29.2" r="0.7" />
      </g>
      <path d="M23.5 25.6Q26.5 23.8 29 25.4M35 25.4Q37.5 23.8 40.5 25.6" fill="none" stroke={dark} strokeWidth="1.3" strokeLinecap="round" />
      <ellipse cx="32" cy="33.6" rx="2.3" ry="1.7" style={{ fill: `color-mix(in srgb, ${skin} 84%, #b0402a)` }} />
      <path d="M26.5 37.5Q32 38.8 37.5 37.5Q36.5 43 32 43T26.5 37.5Z" fill="#7c2a30" />
      <path d="M27.2 37.7Q32 38.9 36.8 37.7L36.2 39.5Q32 40.4 27.8 39.5Z" fill="#ffffff" />

      <g fill={fill('top')}>
        {(style === 'short' || style === 'long' || style === 'bun') && <path d={fringe} />}
        {style === 'curly' && <path d="M19 26C17 17 23 11 32 11S47 17 45 26C43 21 40 21.5 37.5 19.5C35 22 31 22 29 20C26 22.5 21 21 19 26Z" />}
        {style === 'scarf' && <path fillRule="evenodd" d="M32 7C17 7 13.5 19 15 32C15.5 40 12 46 13 54C22 60 42 60 51 54C52 46 48.5 40 49 32C50.5 19 47 7 32 7ZM32 17C40 17 43 23 43 30C43 39 38.5 45 32 45S21 39 21 30C21 23 24 17 32 17Z" />}
        {style === 'beanie' && <path d="M18 23C17 10 24 5.5 32 5.5S47 10 46 23Z" />}
        {style === 'turban' && <path d="M17 24C12 17 17 6 32 5C47 6 52 17 47 24C44 21 38 17.5 32 14.5C26 17.5 20 21 17 24Z" />}
      </g>
      {style === 'beanie' && <rect x="16" y="18.5" width="32" height="7" rx="3.5" style={{ fill: `color-mix(in srgb, ${top} 82%, black)` }} />}
      {style === 'turban' && <path d="M17.5 19Q26 15 32 8M46.5 19Q38 15 32 8M20.5 13.5Q27 12 32 8M43.5 13.5Q37 12 32 8" fill="none" stroke="#000000" strokeOpacity="0.18" strokeWidth="1.2" strokeLinecap="round" />}

      {glasses && (
        <g fill="#ffffff" fillOpacity="0.2" stroke={dark} strokeWidth="1.3">
          <circle cx="26.5" cy="30" r="4.6" />
          <circle cx="37.5" cy="30" r="4.6" />
          <path d="M31.1 29.5Q32 28.8 32.9 29.5" fill="none" />
        </g>
      )}
    </svg>
  )
}
