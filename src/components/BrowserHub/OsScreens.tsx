import { useId, type ReactNode } from 'react'
import { FaApple, FaWindows } from 'react-icons/fa'
import linuxShot from '../../assets/images/browser-hub/linux.webp'
import macShot from '../../assets/images/browser-hub/macos.webp'
import windowsShot from '../../assets/images/browser-hub/windows.webp'

/** Simplified desktops drawn on a 960 x 540 canvas. */
function Screen({ children }: { children: ReactNode }) {
  return <svg className="block h-full w-full" viewBox="0 0 960 540" aria-hidden="true">{children}</svg>
}

interface FileWindowProps {
  x: number
  y: number
  surface: string
  sidebar: string
  line: string
  folder: string
  controls: ReactNode
}

function FileWindow({ x, y, surface, sidebar, line, folder, controls }: FileWindowProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="4" y="16" width="472" height="292" rx="16" fill="#101218" opacity="0.16" />
      <rect width="480" height="300" rx="12" fill={surface} />
      <path d="M12 0H130V300H12A12 12 0 0 1 0 288V12A12 12 0 0 1 12 0Z" fill={sidebar} />
      {controls}
      {[62, 90, 118, 146, 174].map((top, index) => (
        <rect key={top} x="20" y={top} width={[78, 62, 86, 54, 70][index]} height="8" rx="4" fill={line} />
      ))}
      <rect x="152" y="18" width="120" height="10" rx="5" fill={line} />
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <g key={index} transform={`translate(${164 + (index % 3) * 104} ${62 + Math.floor(index / 3) * 112})`}>
          <path d="M0 8A8 8 0 0 1 8 0H26L34 9H64A8 8 0 0 1 72 17V48A8 8 0 0 1 64 56H8A8 8 0 0 1 0 48Z" fill={folder} />
          <path d="M0 20H72V48A8 8 0 0 1 64 56H8A8 8 0 0 1 0 48Z" fill="#fff" opacity="0.22" />
          <rect x="12" y="68" width="48" height="7" rx="3.5" fill={line} />
        </g>
      ))}
    </g>
  )
}

export function WindowsScreen() {
  const id = useId()

  return (
    <Screen>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6f1ff" />
          <stop offset="1" stopColor="#a9c8ff" />
        </linearGradient>
        <linearGradient id={`${id}-petal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fb4ff" />
          <stop offset="0.5" stopColor="#3e6eff" />
          <stop offset="1" stopColor="#1c3a8a" />
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill={`url(#${id}-sky)`} />
      {[-76, -52, -28, 0, 28, 52, 76].map((angle) => (
        <path key={angle} d="M640 560C520 420 540 220 640 90 740 220 760 420 640 560Z" fill={`url(#${id}-petal)`} opacity="0.62" transform={`rotate(${angle} 640 520)`} />
      ))}
      <FileWindow
        x={110} y={84} surface="#ffffff" sidebar="#f3f6fc" line="#d5dceb" folder="#f4cb5a"
        controls={<path d="M404 22H414M430 17H440V27H430ZM456 17 466 27M466 17 456 27" fill="none" stroke="#52525b" strokeWidth="1.5" />}
      />
      <rect y="494" width="960" height="46" fill="#f6f9ff" opacity="0.92" />
      <FaWindows x={366} y={506} size={22} fill="#0078d4" />
      {['#1c3a8a', '#f4cb5a', '#3e6eff', '#1d7d84', '#7b96ff'].map((color, index) => (
        <rect key={color} x={408 + index * 40} y="506" width="22" height="22" rx="6" fill={color} />
      ))}
    </Screen>
  )
}

export function MacScreen() {
  const id = useId()

  return (
    <Screen>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5263ff" />
          <stop offset="0.6" stopColor="#b9c4ff" />
          <stop offset="1" stopColor="#f0f2ff" />
        </linearGradient>
        <linearGradient id={`${id}-hill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7b96ff" />
          <stop offset="1" stopColor="#1c3a8a" />
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill={`url(#${id}-sky)`} />
      <path d="M0 300C160 210 300 250 470 330S800 380 960 250V540H0Z" fill="#a9b7ff" opacity="0.75" />
      <path d="M0 400C200 300 380 350 560 410S840 440 960 360V540H0Z" fill={`url(#${id}-hill)`} opacity="0.85" />
      <rect width="960" height="26" fill="#fff" opacity="0.5" />
      <FaApple x={18} y={5} size={15} fill="#101218" />
      {[46, 92, 128, 168].map((x, index) => (
        <rect key={x} x={x} y="10" width={[34, 24, 28, 32][index]} height="6" rx="3" fill="#101218" opacity="0.55" />
      ))}
      <FileWindow
        x={240} y={72} surface="#ffffff" sidebar="#eceffb" line="#d6daea" folder="#5aa9f8"
        controls={['#ff5f57', '#febc2e', '#28c840'].map((color, index) => <circle key={color} cx={24 + index * 18} cy="22" r="5.5" fill={color} />)}
      />
      <rect x="300" y="456" width="360" height="64" rx="20" fill="#fff" opacity="0.5" />
      {['#3e6eff', '#28c840', '#f4f4f5', '#7b96ff', '#febc2e', '#141416', '#1d7d84'].map((color, index) => (
        <rect key={color} x={316 + index * 48} y="468" width="40" height="40" rx="10" fill={color} />
      ))}
    </Screen>
  )
}

export function LinuxScreen() {
  const id = useId()

  return (
    <Screen>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#101218" />
          <stop offset="0.55" stopColor="#1c3a8a" />
          <stop offset="1" stopColor="#1d7d84" />
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill={`url(#${id}-sky)`} />
      <path d="M430 540 700 190 960 440V540Z" fill="#fff" opacity="0.07" />
      <path d="M620 540 850 270 960 380V540Z" fill="#fff" opacity="0.08" />
      <rect width="960" height="28" fill="#101218" opacity="0.85" />
      <rect x="18" y="10" width="54" height="8" rx="4" fill="#fff" opacity="0.8" />
      <rect x="450" y="10" width="60" height="8" rx="4" fill="#fff" opacity="0.8" />
      <rect x="892" y="10" width="50" height="8" rx="4" fill="#fff" opacity="0.5" />
      <rect x="14" y="70" width="60" height="400" rx="18" fill="#101218" opacity="0.72" />
      {['#f4cb5a', '#7b96ff', '#ffffff', '#1d9aa3', '#3e6eff', '#a1a1aa'].map((color, index) => (
        <rect key={color} x="26" y={88 + index * 62} width="36" height="36" rx="10" fill={color} />
      ))}
      <FileWindow
        x={250} y={104} surface="#262a35" sidebar="#1b1e27" line="#4a5061" folder="#f4cb5a"
        controls={<><rect x="20" y="17" width="52" height="10" rx="5" fill="#f4cb5a" /><path d="M454 17 464 27M464 17 454 27" stroke="#d4d4d8" strokeWidth="1.6" /></>}
      />
    </Screen>
  )
}

export function ShelterScreen() {
  const id = useId()

  return (
    <Screen>
      <defs>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0" r="1.1">
          <stop offset="0" stopColor="#3e6eff" />
          <stop offset="0.48" stopColor="#1c3a8a" />
          <stop offset="1" stopColor="#101218" />
        </radialGradient>
      </defs>
      <rect width="960" height="540" fill={`url(#${id}-glow)`} />
      <circle cx="480" cy="230" r="150" fill="#7b96ff" opacity="0.12" />
      <image href="/icons/shelter.svg" x="436" y="118" width="88" height="88" />
      <g fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" textAnchor="middle">
        <text x="480" y="270" fill="#fff" fontSize="44" fontWeight="600" letterSpacing="-1.4">Shellter OS</text>
        <text x="480" y="310" fill="#c7d2fe" fontSize="18">Your own cloud desktop, built for the browser.</text>
        <rect x="402" y="342" width="156" height="40" rx="20" fill="#fff" fillOpacity="0.1" stroke="#fff" strokeOpacity="0.24" />
        <circle className="browser-hub-cursor" cx="426" cy="362" r="5" fill="#4ade80" />
        <text x="490" y="368" fill="#fff" fontSize="16" fontWeight="500">Coming soon</text>
      </g>
    </Screen>
  )
}

interface ScreenPhotoProps {
  src: string
  width: number
  height: number
  position?: string
}

// shortcut: owner-supplied screenshots; macOS is not 16:9 (dock is cropped) and Linux is 889px (soft); replace with 2480x1395 captures.
function ScreenPhoto({ src, width, height, position = 'center' }: ScreenPhotoProps) {
  return (
    <img
      className="block h-full w-full object-cover"
      style={{ objectPosition: position }}
      src={src}
      width={width}
      height={height}
      decoding="sync"
      draggable={false}
      alt=""
    />
  )
}

export function WindowsPhoto() {
  return <ScreenPhoto src={windowsShot} width={2000} height={1090} />
}

// Anchor to the top so the menu bar and window stay in frame.
export function MacPhoto() {
  return <ScreenPhoto src={macShot} width={1584} height={1028} position="top" />
}

export function LinuxPhoto() {
  return <ScreenPhoto src={linuxShot} width={889} height={500} />
}
