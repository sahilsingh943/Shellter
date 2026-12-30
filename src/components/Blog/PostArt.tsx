import type { CSSProperties, ReactNode } from 'react'
import { shellChambers } from '../About/shellChambers'
import './PostArt.css'

const step = (value: number) => ({ '--step': value }) as CSSProperties

function CloudDesktop() {
  return (
    <>
      <path className="art-white art-drift" d="M96 262a52 52 0 0 1 4-104 78 78 0 0 1 146-34 66 66 0 0 1 104 38 50 50 0 0 1 24 100Z" />
      <path className="art-line art-flow" d="M240 214v110" />
      <rect className="art-ink" x="172" y="306" width="136" height="38" rx="10" />
      <circle className="art-tone art-blink" cx="192" cy="325" r="5" />
      <path className="art-line art-line-white" d="M214 325h74" />
      <g className="art-bob">
        <rect className="art-white art-edge" x="120" y="66" width="240" height="166" rx="14" />
        <path className="art-ink" d="M120 94V80a14 14 0 0 1 14-14h212a14 14 0 0 1 14 14v14Z" />
        <path className="art-white" d="M136 94V84a7 7 0 0 1 7-7h64a7 7 0 0 1 7 7v10Z" />
        <rect className="art-tone" x="132" y="106" width="216" height="114" rx="6" />
        <rect className="art-white art-edge" x="152" y="122" width="104" height="66" rx="6" />
        <path className="art-line" d="M164 140h52M164 154h76M164 168h36" />
        <rect className="art-white art-edge" x="228" y="140" width="98" height="54" rx="6" />
        <rect className="art-ink" x="196" y="204" width="88" height="10" rx="5" />
      </g>
    </>
  )
}

/** Both signals move at the same speed, so the near one arrives first. */
function Distance() {
  return (
    <>
      <circle className="art-white" cx="240" cy="392" r="224" />
      <path className="art-line art-faint" d="M240 168v252M148 188q-80 100-74 232M332 188q80 100 74 232M52 270q188-44 376 0" />
      <path className="art-line art-faint" d="M116 205Q250-60 384 222" />
      <path className="art-line art-faint" d="M116 205q34-68 80-31" />
      <path className="art-line art-pulse" pathLength="100" d="M116 205Q250-60 384 222" style={step(1)} />
      <path className="art-line art-pulse" pathLength="100" d="M116 205q34-68 80-31" style={step(0.25)} />
      <circle className="art-ink" cx="116" cy="205" r="15" />
      <circle className="art-white" cx="116" cy="205" r="5" />
      <circle className="art-tone art-edge" cx="196" cy="174" r="12" />
      <circle className="art-tone art-edge" cx="384" cy="222" r="12" />
    </>
  )
}

function Calendar() {
  const page = (year: string) => (
    <>
      <rect className="art-white art-edge" x="136" y="72" width="208" height="224" rx="16" />
      <path className="art-tone" d="M136 126V88a16 16 0 0 1 16-16h176a16 16 0 0 1 16 16v38Z" />
      <text x="240" y="107" fontSize="21">October</text>
      <text x="240" y="230" fontSize="66">{year}</text>
    </>
  )
  return (
    <>
      <rect className="art-ink" x="144" y="86" width="208" height="224" rx="16" />
      {page('2027')}
      <g className="art-page">{page('2025')}</g>
      <path className="art-line art-thick" d="M190 56v34M290 56v34" />
      <g className="art-stamp">
        <path className="art-ink" d="M346 222q24 0 44-16 20 16 44 16v36q0 46-44 64-44-18-44-64Z" />
        <path className="art-line art-line-white art-thick" d="m370 262 14 15 28-31" />
      </g>
    </>
  )
}

function ThreeSystems() {
  return (
    <>
      {[32, 176, 320].map((x, index) => (
        <g key={x}>
          <rect className="art-white art-edge" x={x} y="96" width="128" height="196" rx="12" />
          <path className="art-line art-faint" d={`M${x} 122h128`} />
          {index === 0 && <path className="art-line" d={`M${x + 78} 109h9M${x + 95} 105h8v8h-8ZM${x + 111} 105l8 8m0-8-8 8`} />}
          {index === 1 && [14, 27, 40].map((left) => <circle key={left} className="art-ink" cx={x + left} cy="109" r="4" />)}
          {index === 2 && <path className="art-line" d={`M${x + 12} 109h34`} />}
          {index === 2 && <circle className="art-ink" cx={x + 114} cy="109" r="5" />}
          <rect className="art-soft" x={x + 28} y="172" width="72" height="72" rx="18" />
        </g>
      ))}
      <g className="art-hop">
        <rect className="art-ink" x="60" y="172" width="72" height="72" rx="18" />
        <path className="art-tone" d="M84 190h16l14 14v24H84Z" />
      </g>
    </>
  )
}

/** The kitchen from the article: the cook, the counter and the pantry. */
function Kitchen() {
  return (
    <>
      <rect className="art-white art-edge" x="40" y="72" width="112" height="244" rx="12" />
      <path className="art-line" d="M40 136h112M40 198h112M40 258h112" />
      {[[56, 96, 22], [86, 104, 22], [116, 92, 20], [58, 156, 34], [104, 166, 30], [56, 222, 22], [90, 214, 40]].map(([x, y, width]) => (
        <rect key={`${x}-${y}`} className="art-tone" x={x} y={y} width={width} height={[136, 198, 258].find((shelf) => shelf > y)! - y - 1} rx="4" />
      ))}
      <rect className="art-ink" x="172" y="228" width="268" height="16" rx="6" />
      <path className="art-white art-edge" d="M184 244h244v72H184Z" />
      <path className="art-line art-faint" d="M306 244v72" />
      <rect className="art-white art-edge" x="190" y="214" width="92" height="12" rx="4" />
      <circle className="art-tone" cx="212" cy="201" r="13" />
      <circle className="art-tone" cx="240" cy="203" r="11" />
      <circle className="art-ink" cx="263" cy="205" r="9" />
      <path className="art-tone art-flame" d="M334 228q-8-16 8-28 0 10 8 12 2-12 12-20-2 14 8 18 10 8 2 18Z" />
      <g className="art-toss">
        <path className="art-ink" d="M304 172h96l-8 20q-3 8-12 8h-56q-9 0-12-8Z" />
        <path className="art-line art-thick" d="M396 178h52" />
      </g>
      <g className="art-food">
        <circle className="art-tone art-edge" cx="334" cy="160" r="10" />
        <circle className="art-white art-edge" cx="358" cy="156" r="10" />
      </g>
      <text x="96" y="346" fontSize="17">Disk</text>
      <text x="236" y="346" fontSize="17">Memory</text>
      <text x="366" y="346" fontSize="17">CPU</text>
    </>
  )
}

function Cores() {
  return (
    <>
      <path className="art-line art-thick" d="M164 40v280M202 40v280M240 40v280M278 40v280M316 40v280M100 104h280M100 142h280M100 180h280M100 218h280M100 256h280" />
      <rect className="art-ink" x="122" y="62" width="236" height="236" rx="24" />
      {Array.from({ length: 16 }, (_, index) => (
        <g key={index} transform={`translate(${142 + (index % 4) * 51} ${82 + Math.floor(index / 4) * 51})`}>
          <rect className="art-off" width="43" height="43" rx="9" />
          <rect className="art-tone art-core" width="43" height="43" rx="9" style={step(index)} data-kept={index < 4} />
        </g>
      ))}
    </>
  )
}

function Shell() {
  return (
    <g transform="translate(218 208) scale(.76)">
      {shellChambers.map((path, index) => <path key={path} className="art-chamber" d={path} style={step(index)} />)}
    </g>
  )
}

function Progress() {
  return (
    <>
      <rect className="art-ink" x="98" y="52" width="296" height="272" rx="18" />
      <rect className="art-white art-edge" x="88" y="42" width="296" height="272" rx="18" />
      {['Works', 'Preview', 'Not yet'].map((label, index) => (
        <g key={label} transform={`translate(88 ${62 + index * 80})`}>
          {index > 0 && <path className="art-line art-faint" d="M24-4h248" />}
          <text className="art-start" x="26" y="45" fontSize="25">{label}</text>
          <rect className={index === 2 ? 'art-soft' : 'art-tone'} x="196" y="16" width="76" height="42" rx="21" opacity={index === 1 ? 0.6 : 1} />
          <circle className="art-white art-edge art-knob" cx="217" cy="37" r="15" style={{ '--to': `${[34, 17, 0][index]}px`, ...step(index) } as CSSProperties} />
        </g>
      ))}
    </>
  )
}

const drawings: Record<string, () => ReactNode> = {
  'what-is-a-cloud-desktop': CloudDesktop,
  'why-distance-makes-a-desktop-feel-slow': Distance,
  'windows-10-after-the-end-of-support': Calendar,
  'windows-macos-or-linux': ThreeSystems,
  'cpu-memory-and-disk-in-plain-words': Kitchen,
  'how-many-cores-do-you-need': Cores,
  'why-we-are-building-shellter': Shell,
  'what-works-on-shellter-today': Progress,
}

/** One drawing per article. An article without its own gets the shell. */
export function PostArt({ slug }: { slug: string }) {
  const Drawing = drawings[slug] ?? Shell
  return <svg className="post-art" viewBox="0 0 480 360" aria-hidden="true"><Drawing /></svg>
}
