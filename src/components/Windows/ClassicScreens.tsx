import { useId, type ReactNode } from 'react'

/** Our own simplified drawings of the Windows versions we have no picture of, 960 x 540 each. */
function Canvas({ children }: { children: ReactNode }) {
  return (
    <svg className="block h-full w-full" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" fontFamily="Tahoma, Verdana, sans-serif" aria-hidden="true">
      {children}
    </svg>
  )
}

const iconColors = ['#f4cb5a', '#3f7fd9', '#d9534f', '#3fa66a', '#9b6fd0', '#e08a3c', '#3aa6b0', '#8d9294']

function Icons({ x, y, columns, count, color, gapX = 84, gapY = 78 }: { x: number, y: number, columns: number, count: number, color: string, gapX?: number, gapY?: number }) {
  return Array.from({ length: count }, (_, index) => (
    <g key={index} transform={`translate(${x + (index % columns) * gapX} ${y + Math.floor(index / columns) * gapY})`}>
      <rect width="34" height="30" rx="3" fill={iconColors[index % iconColors.length]} stroke="#00000059" />
      <rect x="5" y="5" width="24" height="7" fill="#fff" opacity="0.75" />
      <rect x="-6" y="38" width="46" height="6" fill={color} opacity="0.8" />
    </g>
  ))
}

const files = ['CALC.EXE', 'CALENDAR.EXE', 'CLOCK.EXE', 'NOTEPAD.EXE', 'PAINT.EXE', 'REVERSI.EXE', 'TERMINAL.EXE', 'WRITE.EXE']

/** Windows 1.0 to 2.0: plain frames, a blue title and a list of files. */
function PlainWindow({ x, y, width, height, title }: { x: number, y: number, width: number, height: number, title: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height={height} fill="#fff" stroke="#000" strokeWidth="3" />
      <rect x="2" y="2" width={width - 4} height="28" fill="#0000a8" />
      <text x={width / 2} y="22" fill="#fff" fontSize="16" textAnchor="middle">{title}</text>
      <text x="14" y="50" fontSize="14">File   View   Special</text>
      <path d={`M0 60H${width}`} stroke="#000" strokeWidth="2" />
      {files.filter((_, index) => 90 + Math.floor(index / 2) * 30 < height).map((file, index) => (
        <text key={file} x={18 + (index % 2) * 150} y={88 + Math.floor(index / 2) * 30} fontSize="15">{file}</text>
      ))}
    </g>
  )
}

export function Windows1Screen() {
  return (
    <Canvas>
      <rect width="960" height="540" fill="#55c4c4" />
      <PlainWindow x={0} y={0} width={560} height={450} title="MS-DOS Executive" />
      <PlainWindow x={560} y={0} width={400} height={225} title="Calendar" />
      <PlainWindow x={560} y={225} width={400} height={225} title="Write" />
      <Icons x={40} y={472} columns={4} count={4} color="#000" />
    </Canvas>
  )
}

export function Windows2Screen() {
  return (
    <Canvas>
      <rect width="960" height="540" fill="#8fb1cc" />
      <PlainWindow x={90} y={50} width={500} height={300} title="MS-DOS Executive" />
      <PlainWindow x={330} y={130} width={440} height={300} title="Paint" />
      <PlainWindow x={600} y={260} width={300} height={180} title="Clock" />
      <Icons x={40} y={470} columns={4} count={4} color="#000" />
    </Canvas>
  )
}

/** Windows 3.x: Program Manager with a group of programs inside. */
function ProgramManager({ background, title, group }: { background: string, title: string, group: string }) {
  return (
    <Canvas>
      <rect width="960" height="540" fill={background} />
      <rect x="130" y="50" width="700" height="380" fill="#c0c0c0" stroke="#000" strokeWidth="2" />
      <rect x="136" y="56" width="688" height="30" fill="#000080" />
      <text x="480" y="77" fill="#fff" fontSize="17" fontWeight="700" textAnchor="middle">{title}</text>
      <rect x="136" y="86" width="688" height="26" fill="#fff" />
      <text x="150" y="105" fontSize="15">File   Options   Window   Help</text>
      <rect x="136" y="112" width="688" height="312" fill="#fff" />
      <rect x="170" y="136" width="500" height="250" fill="#fff" stroke="#000" strokeWidth="2" />
      <rect x="172" y="138" width="496" height="26" fill="#000080" />
      <text x="420" y="157" fill="#fff" fontSize="15" textAnchor="middle">{group}</text>
      <Icons x={200} y={186} columns={5} count={10} color="#000" gapX={96} gapY={92} />
      <Icons x={710} y={190} columns={1} count={3} color="#000" gapY={72} />
      <Icons x={50} y={466} columns={2} count={2} color="#fff" />
    </Canvas>
  )
}

export const Windows30Screen = () => <ProgramManager background="#a9adb0" title="Program Manager" group="Main" />
export const Windows31Screen = () => <ProgramManager background="#3c8f8f" title="Program Manager" group="Accessories" />
export const WindowsNt31Screen = () => <ProgramManager background="#4a5a86" title="Program Manager - Administrator" group="Administrative Tools" />

/** Windows 95 to Me: grey taskbar, Start button and raised windows. */
function StartDesktop({ background, bar, title, menu, quickLaunch = false }: { background: string, bar: readonly [string, string], title: string, menu: string, quickLaunch?: boolean }) {
  const id = useId()
  return (
    <Canvas>
      <defs>
        <linearGradient id={id}><stop offset="0" stopColor={bar[0]} /><stop offset="1" stopColor={bar[1]} /></linearGradient>
      </defs>
      <rect width="960" height="540" fill={background} />
      <Icons x={34} y={28} columns={1} count={5} color="#fff" gapY={86} />
      <path d="M340 70H860V380H340Z" fill="#c0c0c0" />
      <path d="M340 380V70H860" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M340 380H860V70" fill="none" stroke="#404040" strokeWidth="3" />
      <rect x="346" y="76" width="508" height="28" fill={`url(#${id})`} />
      <text x="358" y="96" fill="#fff" fontSize="16" fontWeight="700">{title}</text>
      {[780, 804, 828].map((x) => <rect key={x} x={x} y="80" width="20" height="20" fill="#c0c0c0" stroke="#404040" />)}
      <text x="356" y="126" fontSize="15">File   Edit   View   Help</text>
      <rect x="348" y="136" width="504" height="236" fill="#fff" stroke="#808080" />
      <Icons x={380} y={160} columns={5} count={10} color="#000" gapX={94} gapY={96} />
      <path d="M4 216H236V502H4Z" fill="#c0c0c0" stroke="#404040" />
      <rect x="8" y="220" width="34" height="278" fill={`url(#${id})`} />
      <text transform="translate(32 488) rotate(-90)" fill="#fff" fontSize="20" fontWeight="700">{menu}</text>
      {['Programs', 'Documents', 'Settings', 'Find', 'Help', 'Run...', 'Shut Down...'].map((label, index) => (
        <g key={label} transform={`translate(56 ${234 + index * 38})`}>
          <rect width="22" height="20" fill={iconColors[index]} stroke="#00000059" />
          <text x="34" y="16" fontSize="16">{label}</text>
        </g>
      ))}
      <rect y="504" width="960" height="36" fill="#c0c0c0" />
      <path d="M0 505H960" stroke="#fff" strokeWidth="2" />
      <rect x="6" y="509" width="76" height="26" fill="#c0c0c0" stroke="#404040" />
      <path d="M14 516H22V521H14ZM24 516H32V521H24ZM14 523H22V528H14ZM24 523H32V528H24Z" fill="#0a5fb4" />
      <text x="38" y="528" fontSize="16" fontWeight="700">Start</text>
      {quickLaunch && [96, 120, 144].map((x, index) => <rect key={x} x={x} y="514" width="16" height="16" fill={iconColors[index]} />)}
      <rect x="180" y="509" width="170" height="26" fill="#d8d8d8" stroke="#808080" />
      <text x="190" y="527" fontSize="15">{title}</text>
      <rect x="866" y="509" width="88" height="26" fill="#c0c0c0" stroke="#808080" />
      <text x="910" y="527" fontSize="15" textAnchor="middle">9:41 AM</text>
    </Canvas>
  )
}

export const Windows95Screen = () => <StartDesktop background="#008080" bar={['#000080', '#000080']} title="My Computer" menu="Windows 95" />
export const WindowsNt4Screen = () => <StartDesktop background="#00686e" bar={['#000080', '#000080']} title="Network Neighborhood" menu="Windows NT" />
export const Windows98Screen = () => <StartDesktop background="#1f8a8a" bar={['#000080', '#1084d0']} title="My Computer" menu="Windows 98" quickLaunch />
export const Windows2000Screen = () => <StartDesktop background="#3a6ea5" bar={['#0a246a', '#a6caf0']} title="My Computer" menu="Windows 2000" quickLaunch />
export const WindowsMeScreen = () => <StartDesktop background="#5b8ed1" bar={['#0a246a', '#6fa8e8']} title="My Pictures" menu="Windows Me" quickLaunch />

export function WindowsXpScreen() {
  const id = useId()
  return (
    <Canvas>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop offset="0" stopColor="#2f77d8" /><stop offset="1" stopColor="#cfe6fa" /></linearGradient>
        <linearGradient id={`${id}-bar`} x2="0" y2="1"><stop offset="0" stopColor="#3f8cf3" /><stop offset="0.2" stopColor="#245edb" /><stop offset="1" stopColor="#1941a5" /></linearGradient>
      </defs>
      <rect width="960" height="540" fill={`url(#${id}-sky)`} />
      <g fill="#fff" opacity="0.8">
        <ellipse cx="230" cy="120" rx="120" ry="24" /><ellipse cx="290" cy="100" rx="70" ry="24" />
        <ellipse cx="730" cy="80" rx="130" ry="20" /><ellipse cx="680" cy="64" rx="60" ry="20" />
      </g>
      <path d="M0 400C240 300 420 330 960 420V540H0Z" fill="#7dbb3c" />
      <path d="M0 450C320 360 640 340 960 380V540H0Z" fill="#5a9e2b" />
      <Icons x={34} y={30} columns={1} count={4} color="#fff" gapY={90} />
      <path d="M340 380V98A10 10 0 0 1 350 88H830A10 10 0 0 1 840 98V380Z" fill="#245edb" />
      <text x="356" y="111" fill="#fff" fontSize="17" fontWeight="700">My Computer</text>
      {['#3f8cf3', '#3f8cf3', '#e0533a'].map((color, index) => <rect key={index} x={762 + index * 25} y="94" width="21" height="21" rx="4" fill={color} stroke="#fff" />)}
      <rect x="344" y="122" width="492" height="254" fill="#fff" />
      <rect x="344" y="122" width="140" height="254" fill="#7ba2e7" />
      {[136, 220, 304].map((y) => <rect key={y} x="354" y={y} width="120" height="62" rx="6" fill="#d6dff7" />)}
      <Icons x={516} y={148} columns={3} count={6} color="#000" gapX={104} gapY={104} />
      <rect y="504" width="960" height="36" fill={`url(#${id}-bar)`} />
      <path d="M0 504H104A14 18 0 0 1 104 540H0Z" fill="#3f9b3a" />
      <text x="34" y="529" fill="#fff" fontSize="20" fontStyle="italic" fontWeight="700">start</text>
      <path d="M10 514H18V521H10Z" fill="#e0533a" /><path d="M20 514H28V521H20Z" fill="#8cc63f" />
      <path d="M10 523H18V530H10Z" fill="#3f8cf3" /><path d="M20 523H28V530H20Z" fill="#f4cb5a" />
      <rect x="136" y="509" width="180" height="26" rx="4" fill="#1941a5" />
      <text x="148" y="527" fill="#fff" fontSize="15">My Computer</text>
      <rect x="850" y="504" width="110" height="36" fill="#1291e6" />
      <text x="905" y="528" fill="#fff" fontSize="15" textAnchor="middle">9:41 AM</text>
    </Canvas>
  )
}

export function WindowsVistaScreen() {
  const id = useId()
  return (
    <Canvas>
      <defs>
        <linearGradient id={`${id}-sky`} x2="1" y2="1"><stop offset="0" stopColor="#0b3b52" /><stop offset="0.5" stopColor="#1f8f86" /><stop offset="1" stopColor="#b5d56a" /></linearGradient>
      </defs>
      <rect width="960" height="540" fill={`url(#${id}-sky)`} />
      <path d="M0 420C260 160 520 460 960 90V200C560 500 300 260 0 500Z" fill="#fff" opacity="0.16" />
      <path d="M0 300C300 120 560 380 960 30V60C600 400 300 180 0 350Z" fill="#fff" opacity="0.2" />
      <Icons x={34} y={30} columns={1} count={4} color="#fff" gapY={90} />
      <rect x="210" y="86" width="510" height="310" rx="10" fill="#fff" opacity="0.4" stroke="#fff" />
      <text x="228" y="110" fontSize="16">Computer</text>
      <rect x="218" y="122" width="494" height="266" fill="#fff" />
      <rect x="218" y="122" width="494" height="30" fill="#1d5a6b" />
      <rect x="218" y="152" width="130" height="236" fill="#e3f0f3" />
      <Icons x={378} y={176} columns={3} count={6} color="#000" gapX={104} gapY={100} />
      <rect x="800" width="160" height="504" fill="#000" opacity="0.22" />
      <circle cx="880" cy="90" r="56" fill="#fff" stroke="#30383c" strokeWidth="6" />
      <path d="M880 52V90L906 104" fill="none" stroke="#30383c" strokeWidth="5" />
      <rect x="820" y="176" width="120" height="86" rx="6" fill="#e08a3c" />
      <rect x="820" y="282" width="120" height="86" rx="6" fill="#3f7fd9" />
      <rect y="504" width="960" height="36" fill="#0b1417" opacity="0.88" />
      <circle cx="30" cy="521" r="22" fill="#1d6fb0" stroke="#b9dcef" strokeWidth="2" />
      <path d="M20 511H29V520H20ZM31 511H40V520H31ZM20 522H29V531H20ZM31 522H40V531H31Z" fill="#fff" />
      <rect x="150" y="509" width="170" height="26" rx="3" fill="#fff" opacity="0.24" />
      <text x="162" y="527" fill="#fff" fontSize="15">Computer</text>
      <text x="910" y="527" fill="#fff" fontSize="15" textAnchor="middle">9:41 AM</text>
    </Canvas>
  )
}

const tiles = [
  [0, 0, 2, '#2d89ef', 'Mail'], [2, 0, 1, '#00a300', 'Store'], [3, 0, 1, '#b91d47', 'Photos'],
  [0, 1, 1, '#da532c', 'Maps'], [1, 1, 1, '#603cba', 'Music'], [2, 1, 2, '#00aba9', 'Weather'],
  [0, 2, 2, '#1e7145', 'Finance'], [2, 2, 1, '#2b5797', 'People'], [3, 2, 1, '#e3a21a', 'Games'],
  [4.3, 0, 2, '#9f00a7', 'Calendar'], [4.3, 1, 1, '#2d89ef', 'Desktop'], [5.3, 1, 1, '#da532c', 'News'], [4.3, 2, 2, '#00a300', 'Travel'],
] as const

export function Windows81Screen() {
  return (
    <Canvas>
      <rect width="960" height="540" fill="#1c3f60" />
      <path d="M0 540 380 0H620L240 540Z" fill="#fff" opacity="0.05" />
      <text x="80" y="82" fill="#fff" fontSize="42">Start</text>
      {tiles.map(([column, row, span, color, label]) => (
        <g key={label} transform={`translate(${80 + column * 124} ${122 + row * 124})`}>
          <rect width={span * 124 - 8} height="116" fill={color} />
          <circle cx={(span * 124 - 8) / 2} cy="48" r="20" fill="#fff" opacity="0.9" />
          <text x="10" y="106" fill="#fff" fontSize="14">{label}</text>
        </g>
      ))}
      <circle cx="96" cy="512" r="13" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M90 508 96 515 102 508" fill="none" stroke="#fff" strokeWidth="2" />
    </Canvas>
  )
}
