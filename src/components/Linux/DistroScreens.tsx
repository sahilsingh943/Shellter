import { useId } from 'react'
import type { IconType } from 'react-icons'
import { SiAlpinelinux, SiArchlinux, SiDebian, SiFedora, SiKalilinux, SiLinuxmint, SiOpensuse, SiUbuntu } from 'react-icons/si'

/** Our own simplified desktops, 960 x 540 each. The wallpapers only hint at the real ones. */

const appColors = ['#f4c542', '#4c9bf5', '#f06a4a', '#4cc05c', '#9b6fd0', '#e9e9ee']

interface DesktopProps {
  logo: IconType
  /** Wallpaper from one corner to the other. */
  colors: readonly [string, string]
  accent: string
  /** Where the apps are: beside the screen, in a floating row, or in a bar. */
  apps: 'side' | 'row' | 'bar'
}

function Desktop({ logo: Logo, colors, accent, apps }: DesktopProps) {
  const id = useId()
  const left = apps === 'side' ? 200 : 130
  return (
    <svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <linearGradient id={id} x2="1" y2="1"><stop stopColor={colors[0]} /><stop offset="1" stopColor={colors[1]} /></linearGradient>
      <rect width="960" height="540" fill={`url(#${id})`} />
      <path d="M0 540 330 150 610 540ZM420 540 740 230 960 500V540Z" fill="#fff" opacity="0.06" />
      <Logo x="690" y="150" size="190" color="#ffffff" opacity="0.92" />
      {apps !== 'bar' && <><rect width="960" height="30" fill="#0e1012" opacity="0.88" /><path d="M20 15h46M456 15h48M892 15h48" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.8" /></>}
      <g transform={`translate(${left} 96)`}>
        <rect y="8" width="470" height="310" rx="14" opacity="0.25" />
        <rect width="470" height="310" rx="14" fill="#1b1e21" />
        <path d="M0 40V14A14 14 0 0 1 14 0H456A14 14 0 0 1 470 14V40Z" fill="#2d3135" />
        <path d="M185 20h100" stroke="#8b9297" strokeWidth="8" strokeLinecap="round" />
        <circle cx="446" cy="20" r="8" fill={accent} />
        {[[92, 150], [64, 0], [120, 210], [120, 120], [92, 80], [40, 0]].map(([command, output], index) => (
          <g key={index} transform={`translate(24 ${72 + index * 38})`} strokeWidth="8" strokeLinecap="round">
            <path d="M0 0h70" stroke={accent} />
            <path d={`M88 0h${command}`} stroke="#e6e9ea" />
            {output > 0 && <path d={`M0 18h${output}`} stroke="#687076" />}
          </g>
        ))}
      </g>
      {apps === 'bar' && <><rect y="496" width="960" height="44" fill="#0e1012" opacity="0.9" /><circle cx="28" cy="518" r="12" fill={accent} /><path d="M876 518h60" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.7" /></>}
      {apps === 'side' && <rect y="30" width="74" height="510" fill="#0e1012" opacity="0.6" />}
      {apps === 'row' && <rect x="300" y="462" width="360" height="64" rx="20" fill="#0e1012" opacity="0.7" />}
      {appColors.map((color, index) => {
        const [x, y, size] = { side: [17, 48 + index * 58, 40], row: [318 + index * 56, 474, 40], bar: [60 + index * 40, 505, 26] }[apps]
        return <rect key={color} x={x} y={y} width={size} height={size} rx={size / 4} fill={color} />
      })}
    </svg>
  )
}

/** These two start without a desktop; you add one yourself. */
function Console({ logo: Logo, name, accent }: { logo: IconType, name: string, accent: string }) {
  return (
    <svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <rect width="960" height="540" fill="#0c0e10" />
      <Logo x="640" y="150" size="230" color={accent} />
      <g fill="#dfe3e5" fontFamily="ui-monospace, Menlo, monospace" fontSize="25">
        <text x="64" y="130">{name} login: guest</text>
        <text x="64" y="172">Password:</text>
        <text x="64" y="256" fill={accent}>guest@{name}:~$</text>
        <text x="64" y="298">uname</text>
        <text x="64" y="340">Linux</text>
        <text x="64" y="382" fill={accent}>guest@{name}:~$</text>
      </g>
      <rect x="64" y="402" width="15" height="28" fill="#dfe3e5" />
    </svg>
  )
}

export const UbuntuScreen = () => <Desktop logo={SiUbuntu} colors={['#5e2750', '#e95420']} accent="#f08763" apps="side" />
export const MintScreen = () => <Desktop logo={SiLinuxmint} colors={['#1d3b2a', '#69b53f']} accent="#87cf3e" apps="bar" />
export const DebianScreen = () => <Desktop logo={SiDebian} colors={['#2b1030', '#c70a4c']} accent="#f0628f" apps="row" />
export const FedoraScreen = () => <Desktop logo={SiFedora} colors={['#16294f', '#51a2da']} accent="#7fc0ee" apps="row" />
export const OpensuseScreen = () => <Desktop logo={SiOpensuse} colors={['#0b322c', '#73ba25']} accent="#98d650" apps="bar" />
export const KaliScreen = () => <Desktop logo={SiKalilinux} colors={['#0b0f1c', '#2a55a5']} accent="#6f9cf0" apps="row" />
export const ArchScreen = () => <Console logo={SiArchlinux} name="arch" accent="#3fa9e8" />
export const AlpineScreen = () => <Console logo={SiAlpinelinux} name="alpine" accent="#4f8fb3" />
