import { useId, type ReactNode } from 'react'
import { FaApple } from 'react-icons/fa'

/** Our own simplified drawings of every macOS, 960 x 540 each. The wallpapers only hint at the real ones. */

const appColors = ['#3e8ef7', '#30b0e8', '#f4c542', '#4cc05c', '#f06a4a', '#9b6fd0', '#e9e9ee', '#5a6270']
const lights = ['#ff5f57', '#febc2e', '#28c840']

type Look = 'aqua' | 'shelf' | 'flat' | 'round' | 'glass'

function Folder({ x, y, color }: { x: number, y: number, color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 6A6 6 0 0 1 6 0H22L29 8H54A6 6 0 0 1 60 14V40A6 6 0 0 1 54 46H6A6 6 0 0 1 0 40Z" fill={color} />
      <path d="M0 16H60V40A6 6 0 0 1 54 46H6A6 6 0 0 1 0 40Z" fill="#fff" opacity="0.25" />
      <rect x="10" y="56" width="40" height="6" rx="3" fill="#8d9294" />
    </g>
  )
}

function Finder({ look, dark }: { look: Look, dark: boolean }) {
  const id = useId()
  const old = look === 'aqua' || look === 'shelf'
  const radius = { aqua: 9, shelf: 6, flat: 7, round: 13, glass: 22 }[look]
  const bar = look === 'aqua' ? ['#fdfdfd', '#dcdfe3'] : look === 'shelf' ? ['#dadada', '#a9a9a9'] : dark ? ['#3a3a3e', '#323236'] : ['#f3f3f5', '#e9e9ec']
  return (
    <g className="os-window" transform="translate(56 66) scale(0.86)">
      <rect x="4" y="12" width="500" height="300" rx={radius} opacity="0.2" />
      <clipPath id={`${id}-window`}><rect width="500" height="300" rx={radius} /></clipPath>
      <linearGradient id={`${id}-bar`} x2="0" y2="1"><stop offset="0" stopColor={bar[0]} /><stop offset="1" stopColor={bar[1]} /></linearGradient>
      <g clipPath={`url(#${id}-window)`}>
        <rect width="500" height="300" fill={dark ? '#1f1f22' : '#fff'} />
        <rect width="500" height={old ? 60 : 44} fill={`url(#${id}-bar)`} />
        {look === 'aqua' && [8, 16, 24, 32, 40, 48, 56].map((y) => <path key={y} d={`M0 ${y}H500`} stroke="#c3c9d1" opacity="0.5" />)}
        <rect y={old ? 60 : 0} width="126" height="300" fill={dark ? '#2c2c31' : look === 'aqua' ? '#eef2f8' : look === 'shelf' ? '#d5dce6' : '#e6e8ee'} opacity={old ? 1 : 0.94} />
        {[82, 108, 134, 160, 186].map((y, index) => (
          <g key={y}>
            <rect x="14" y={y - 3} width="13" height="13" rx="4" fill={appColors[index]} />
            <rect x="35" y={y} width={[62, 48, 70, 44, 56][index]} height="7" rx="3.5" fill={dark ? '#85858c' : '#a4a9b4'} />
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5].map((index) => <Folder key={index} x={164 + (index % 3) * 112} y={86 + Math.floor(index / 3) * 104} color={old ? '#7eaee0' : '#4fb0f5'} />)}
      </g>
      {lights.map((color, index) => (
        <g key={color}>
          <circle cx={20 + index * 20} cy={old ? 17 : 22} r="6.5" fill={color} stroke="#0000002e" />
          {look === 'aqua' && <ellipse cx={20 + index * 20} cy="14" rx="4" ry="2.2" fill="#fff" opacity="0.8" />}
        </g>
      ))}
      <rect x={old ? 200 : 146} y={old ? 13 : 18} width="100" height="9" rx="4.5" fill={dark ? '#a1a1a8' : '#6f7580'} />
      <rect width="500" height="300" rx={radius} fill="none" stroke={dark ? '#ffffff3d' : '#00000026'} />
    </g>
  )
}

function Dock({ look, dark }: { look: Look, dark: boolean }) {
  const icon = { aqua: 6, shelf: 10, flat: 11, round: 11, glass: 13 }[look]
  const y = look === 'shelf' ? 474 : look === 'round' || look === 'glass' ? 474 : 484
  const fill = dark ? '#1c1c20' : '#fff'
  return (
    <>
      {look === 'aqua' && <rect x="268" y="476" width="424" height="64" fill="#fff" opacity="0.5" stroke="#fff" />}
      {look === 'shelf' && (
        <>
          <path d="M282 494H678L712 530H248Z" fill="#dfe4ee" opacity="0.72" />
          <path d="M248 530H712V535H248Z" fill="#fff" opacity="0.85" />
        </>
      )}
      {look === 'flat' && <path d="M266 540V482A6 6 0 0 1 272 476H688A6 6 0 0 1 694 482V540Z" fill={fill} opacity="0.5" />}
      {look === 'round' && <rect x="264" y="465" width="432" height="62" rx="18" fill={fill} opacity="0.45" />}
      {look === 'glass' && <rect x="260" y="463" width="440" height="66" rx="26" fill={fill} opacity="0.26" stroke="#fff" strokeOpacity="0.8" />}
      {appColors.map((color, index) => (
        <g key={color}>
          <rect x={278 + index * 52} y={y} width="42" height="42" rx={icon} fill={color} />
          <circle cx={299 + index * 52} cy={y + 21} r="9" fill="#fff" opacity={color === '#e9e9ee' ? 0 : 0.85} />
          {color === '#e9e9ee' && <circle cx={299 + index * 52} cy={y + 21} r="9" fill="#ef5da8" />}
        </g>
      ))}
    </>
  )
}

function MacDesktop({ look, dark = false, children }: { look: Look, dark?: boolean, children: ReactNode }) {
  const ink = dark ? '#fff' : '#17191c'
  return (
    <svg className="block h-full w-full" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" fontFamily="Inter Variable, Inter, sans-serif" aria-hidden="true">
      {children}
      <g className="os-bars">
        <rect width="960" height="26" fill={dark ? '#000' : '#fff'} opacity={{ aqua: 0.95, shelf: 0.78, flat: 0.72, round: 0.32, glass: 0 }[look]} />
        {look === 'aqua' && [5, 10, 15, 20].map((y) => <path key={y} d={`M0 ${y}H960`} stroke="#d3d8df" />)}
        <FaApple x={18} y={5} size={15} fill={look === 'aqua' ? '#2f7de1' : ink} />
        {['Finder', 'File', 'Edit', 'View', 'Go', 'Window', 'Help'].map((label, index) => (
          <text key={label} x={[46, 98, 132, 168, 210, 240, 300][index]} y="18" fill={ink} fontSize="13" fontWeight={index ? 400 : 700}>{label}</text>
        ))}
        <text x="942" y="18" fill={ink} fontSize="13" textAnchor="end">9:41 AM</text>
        <Dock look={look} dark={dark} />
      </g>
      <Finder look={look} dark={dark} />
    </svg>
  )
}

function Sky({ colors, slant = false }: { colors: readonly string[], slant?: boolean }) {
  const id = useId()
  return (
    <>
      <linearGradient id={id} x2={slant ? 1 : 0} y2="1">
        {colors.map((color, index) => <stop key={index} offset={index / (colors.length - 1)} stopColor={color} />)}
      </linearGradient>
      <rect width="960" height="540" fill={`url(#${id})`} />
    </>
  )
}

/** Soft ribbons of light, the wallpaper of the Aqua years. */
function Ribbons({ colors }: { colors: readonly string[] }) {
  return (
    <>
      <Sky colors={colors} slant />
      <g fill="#fff">
        <path d="M0 330C220 120 470 470 960 90V170C520 500 260 210 0 420Z" opacity="0.2" />
        <path d="M0 390C260 200 520 520 960 190V210C560 560 260 250 0 440Z" opacity="0.32" />
        <path d="M0 120C300 20 480 300 960 20V50C540 330 300 70 0 170Z" opacity="0.16" />
      </g>
    </>
  )
}

const stars = Array.from({ length: 70 }, (_, index) => ({ x: (index * index * 137 + index * 61) % 960, y: (index * index * 89 + index * 197) % 540, r: 0.6 + (index % 4) * 0.45 }))

function Space({ colors, glow }: { colors: readonly string[], glow: readonly [string, string] }) {
  const id = useId()
  return (
    <>
      <Sky colors={colors} slant />
      {glow.map((color, index) => (
        <radialGradient key={index} id={`${id}-${index}`}><stop offset="0" stopColor={color} /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
      ))}
      <ellipse cx="560" cy="260" rx="520" ry="170" fill={`url(#${id}-0)`} transform="rotate(-24 560 260)" />
      <ellipse cx="600" cy="250" rx="230" ry="80" fill={`url(#${id}-1)`} transform="rotate(-24 600 250)" />
      {stars.map(({ x, y, r }, index) => <circle key={index} cx={x} cy={y} r={r} fill="#fff" opacity={0.35 + (index % 3) * 0.25} />)}
    </>
  )
}

/** Far, middle and near ridge. */
function Peaks({ sky, ridges, night = false }: { sky: readonly string[], ridges: readonly [string, string, string], night?: boolean }) {
  return (
    <>
      <Sky colors={sky} />
      {night && stars.filter(({ y }) => y < 250).map(({ x, y, r }, index) => <circle key={index} cx={x} cy={y} r={r} fill="#fff" opacity="0.8" />)}
      <path d="M0 330 90 250 170 300 300 150 370 210 450 120 560 250 640 200 760 290 850 220 960 300V540H0Z" fill={ridges[0]} />
      <path d="M300 150 370 210 340 260 310 220 270 250ZM450 120 520 204 470 230 450 190 410 220 396 180Z" fill="#fff" opacity="0.55" />
      <path d="M0 410 120 320 230 390 360 300 520 400 700 310 830 390 960 330V540H0Z" fill={ridges[1]} />
      <path d="M0 470C200 410 380 480 560 450S820 430 960 460V540H0Z" fill={ridges[2]} />
    </>
  )
}

/** Large overlapping curves, as in the pictures since Big Sur. */
function Curves({ colors }: { colors: readonly [string, string, string, string, string] }) {
  return (
    <>
      <Sky colors={[colors[0], colors[1]]} slant />
      <path d="M0 180C260 60 420 330 960 110V540H0Z" fill={colors[1]} />
      <path d="M0 300C300 160 520 430 960 230V540H0Z" fill={colors[2]} />
      <path d="M0 400C260 300 600 520 960 340V540H0Z" fill={colors[3]} />
      <path d="M0 500C300 390 600 560 960 450V540H0Z" fill={colors[4]} />
    </>
  )
}

export const CheetahScreen = () => <MacDesktop look="aqua"><Ribbons colors={['#2d62b5', '#5e9be4', '#a8cdf4']} /></MacDesktop>
export const PumaScreen = () => <MacDesktop look="aqua"><Ribbons colors={['#1d4fa8', '#3f82da', '#86b7ee']} /></MacDesktop>
export const JaguarScreen = () => <MacDesktop look="aqua"><Ribbons colors={['#23408f', '#5a7fd0', '#b9c9f0']} /></MacDesktop>
export const PantherScreen = () => <MacDesktop look="aqua"><Ribbons colors={['#1f4d78', '#4d8bb8', '#b5d3e6']} /></MacDesktop>
export const TigerScreen = () => <MacDesktop look="aqua"><Ribbons colors={['#0f3f9a', '#2f78d8', '#6fb0f2']} /></MacDesktop>
export const LeopardScreen = () => <MacDesktop look="shelf"><Space colors={['#160d3a', '#5b2a86', '#1b1244']} glow={['#c04fc8', '#f3b6e8']} /></MacDesktop>
export const SnowLeopardScreen = () => <MacDesktop look="shelf"><Space colors={['#120f40', '#3d2f95', '#0e1238']} glow={['#7b62e8', '#d5c6ff']} /></MacDesktop>
export const LionScreen = () => <MacDesktop look="shelf"><Space colors={['#0b0c1c', '#2b1d3c', '#0b0c1c']} glow={['#a2588f', '#ffd9b8']} /></MacDesktop>
export const MountainLionScreen = () => <MacDesktop look="shelf"><Space colors={['#080b18', '#1f2947', '#080b18']} glow={['#5f77b8', '#f0e6da']} /></MacDesktop>

export function MavericksScreen() {
  return (
    <MacDesktop look="shelf">
      <Sky colors={['#8fc3cf', '#3f97a6', '#0f5563']} />
      <path d="M0 250C160 220 260 120 470 130S780 250 960 190V540H0Z" fill="#17798a" />
      <path d="M150 250C250 150 380 110 520 140C420 160 350 230 330 330Z" fill="#7fd0cf" opacity="0.7" />
      <path d="M0 330C200 280 330 330 420 420S760 460 960 340V540H0Z" fill="#0c4c5b" />
      <path d="M0 262C160 232 260 132 470 142S780 262 960 202" fill="none" stroke="#fff" strokeWidth="9" opacity="0.7" />
    </MacDesktop>
  )
}

export const YosemiteScreen = () => <MacDesktop look="flat"><Peaks sky={['#5f86c4', '#e9b7a6', '#fbe3c8']} ridges={['#a77f86', '#6a5a6e', '#33413f']} /></MacDesktop>
export const ElCapitanScreen = () => <MacDesktop look="flat"><Peaks sky={['#0d1636', '#33457f', '#8f8fbd']} ridges={['#5d6790', '#2f3a5e', '#141b2f']} night /></MacDesktop>
export const SierraScreen = () => <MacDesktop look="flat"><Peaks sky={['#6d7fb0', '#f0a98b', '#ffd9b0']} ridges={['#d98b74', '#8d5f6e', '#3b3247']} /></MacDesktop>
export const HighSierraScreen = () => <MacDesktop look="flat"><Peaks sky={['#7fb0dc', '#c9e0ee', '#f7e3c4']} ridges={['#8f9bb0', '#d9812f', '#7a3f1d']} /></MacDesktop>

export function MojaveScreen() {
  return (
    <MacDesktop look="flat" dark>
      <Sky colors={['#101c3a', '#3a4a7a', '#a77a72']} />
      <path d="M0 380C180 300 300 250 470 190C560 250 720 300 960 330V540H0Z" fill="#c98d5b" />
      <path d="M470 190C430 290 520 380 380 540H960V330C720 300 560 250 470 190Z" fill="#573a3c" />
      <path d="M0 470C240 400 420 500 960 420V540H0Z" fill="#2d2230" />
    </MacDesktop>
  )
}

export function CatalinaScreen() {
  return (
    <MacDesktop look="flat">
      <Sky colors={['#4e5f9f', '#c78fb0', '#f3c0a5']} />
      <path d="M120 360 230 270 330 290 430 170 520 200 610 130 700 240 800 260 900 360Z" fill="#6b4f73" />
      <path d="M430 170 520 200 610 130 640 168 590 250 520 260 470 340 400 280Z" fill="#a8708a" />
      <rect y="358" width="960" height="182" fill="#2b4a7c" />
      <path d="M0 392H960M120 424H820M40 458H900" stroke="#f3c0a5" strokeWidth="4" opacity="0.35" />
    </MacDesktop>
  )
}

export const BigSurScreen = () => <MacDesktop look="round"><Curves colors={['#3fa3ea', '#f6a6b8', '#ee5a6f', '#b13a8d', '#3b2c8f']} /></MacDesktop>
export const MontereyScreen = () => <MacDesktop look="round"><Curves colors={['#f1a5d8', '#c873dc', '#8a4fd6', '#5533b8', '#2a1a78']} /></MacDesktop>

export function VenturaScreen() {
  return (
    <MacDesktop look="round">
      <Sky colors={['#7ec4ee', '#cfe6f2']} />
      {[-64, -38, -12, 14, 40, 66].map((turn, index) => (
        <path key={turn} d="M480 620C300 420 330 180 480 40C630 180 660 420 480 620Z" fill={['#f9b04a', '#f58a2a', '#ef6a1f', '#f79a35', '#e8551c', '#fbc060'][index]} opacity="0.92" transform={`rotate(${turn} 480 620)`} />
      ))}
    </MacDesktop>
  )
}

export function SonomaScreen() {
  return (
    <MacDesktop look="round">
      <Sky colors={['#5c9fdc', '#cfe5f2']} />
      <path d="M0 290C200 210 360 290 540 240S840 230 960 270V540H0Z" fill="#8fbf5a" />
      <path d="M0 370C240 270 460 380 960 310V540H0Z" fill="#5f9e3e" />
      <path d="M0 460C300 360 600 470 960 390V540H0Z" fill="#3c7a34" />
      {[-60, -20, 20, 60, 100].map((shift) => <path key={shift} d={`M${520 + shift * 2} 540C${560 + shift} 480 ${640 + shift} 440 ${760 + shift} 408`} fill="none" stroke="#a8d06f" strokeWidth="5" opacity="0.6" />)}
    </MacDesktop>
  )
}

export function SequoiaScreen() {
  return (
    <MacDesktop look="round">
      <Sky colors={['#f2dca8', '#8fc3a5', '#2f6f5f']} />
      {[[60, 50], [220, 34], [340, 26], [610, 28], [720, 44], [860, 60]].map(([x, width], index) => (
        <g key={x}>
          <path d={`M${x} 0H${x + width}L${x + width + 14} 540H${x - 14}Z`} fill={index % 2 ? '#7a3f2a' : '#96512f'} />
          <path d={`M${x + width * 0.6} 0H${x + width}L${x + width + 14} 540H${x + width * 0.6}Z`} opacity="0.2" />
        </g>
      ))}
      <path d="M0 470C200 420 500 490 960 440V540H0Z" fill="#1f4a3c" />
      <path d="M430 0 300 540H620L500 0Z" fill="#fff" opacity="0.14" />
    </MacDesktop>
  )
}

export function TahoeScreen() {
  return (
    <MacDesktop look="glass">
      <Sky colors={['#a9d8f5', '#e8f4fb']} />
      <path d="M0 220 120 150 220 190 360 110 480 180 600 130 740 190 850 140 960 200V260H0Z" fill="#7fa3c4" />
      <path d="M360 110 420 145 380 165 350 145 310 160ZM600 130 650 152 610 170 570 160Z" fill="#fff" opacity="0.8" />
      <rect y="250" width="960" height="290" fill="#1f7fc0" />
      <path d="M0 330C260 290 520 380 960 310V540H0Z" fill="#2fa3cf" />
      <path d="M0 440C300 390 560 480 960 420V540H0Z" fill="#6fd0d8" />
      {[[60, 500, 60], [170, 520, 40], [820, 505, 70], [920, 525, 40]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.5} fill="#5f7480" />)}
    </MacDesktop>
  )
}

export function GoldenGateScreen() {
  const cables = Array.from({ length: 19 }, (_, index) => {
    const x = 246 + index * 26
    return { x, top: 300 - 190 * ((x - 480) / 240) ** 2 }
  })
  return (
    <MacDesktop look="glass">
      <Sky colors={['#5f8fd0', '#f4b183', '#ffe0b5']} />
      <circle cx="800" cy="250" r="44" fill="#fff3d6" />
      <path d="M0 330C160 260 300 300 420 320S760 260 960 310V540H0Z" fill="#8c6f86" />
      <rect y="390" width="960" height="150" fill="#41618c" />
      <path d="M0 420H960M90 452H760" stroke="#ffe0b5" strokeWidth="4" opacity="0.4" />
      <g stroke="#d2452d" fill="none">
        <path d="M0 330Q160 300 240 110Q480 490 720 110Q800 300 960 330" strokeWidth="6" />
        {cables.map(({ x, top }) => <path key={x} d={`M${x} ${top}V344`} strokeWidth="2" />)}
        <path d="M0 350H960" strokeWidth="13" />
        <path d="M228 440V96M252 440V96M708 440V96M732 440V96M228 150H252M228 220H252M228 290H252M708 150H732M708 220H732M708 290H732" strokeWidth="9" />
      </g>
      <path d="M0 400C120 390 200 440 300 540H0ZM960 400C850 400 760 450 690 540H960Z" fill="#2f4a3c" />
    </MacDesktop>
  )
}
