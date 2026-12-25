import type { ReactNode, SVGProps } from 'react'

const white = '#fff'

function starPoints(x: number, y: number, radius: number, points = 5, inner = 0.4) {
  return Array.from({ length: points * 2 }, (_, index) => {
    const angle = index * Math.PI / points - Math.PI / 2
    const r = index % 2 ? radius * inner : radius
    return `${(x + r * Math.cos(angle)).toFixed(2)},${(y + r * Math.sin(angle)).toFixed(2)}`
  }).join(' ')
}

const star = (x: number, y: number, radius: number, fill = white, points = 5, inner = 0.4) =>
  <polygon key={`${x}-${y}`} points={starPoints(x, y, radius, points, inner)} fill={fill} />

const rows = (...colors: string[]) => colors.map((fill, index) =>
  <rect key={index} width="30" height={20 / colors.length + 0.05} y={index * 20 / colors.length} fill={fill} />)

const columns = (...colors: string[]) => colors.map((fill, index) =>
  <rect key={index} width={30 / colors.length + 0.05} height="20" x={index * 30 / colors.length} fill={fill} />)

const field = (fill: string) => <rect width="30" height="20" fill={fill} />

const unionJack = (
  <>
    {field('#012169')}
    <path d="M0 0 30 20M30 0 0 20" stroke={white} strokeWidth="4" />
    <path d="M0 0 30 20M30 0 0 20" stroke="#c8102e" strokeWidth="1.5" />
    <path d="M15 0V20M0 10H30" stroke={white} strokeWidth="6.6" />
    <path d="M15 0V20M0 10H30" stroke="#c8102e" strokeWidth="4" />
  </>
)

const southernFlag = (stars: ReactNode) => (
  <>
    {field('#012169')}
    <svg width="15" height="10" viewBox="0 0 30 20">{unionJack}</svg>
    {stars}
  </>
)

/** Simplified for small sizes, on a 30 x 20 grid. Keys match `country` in regionsData.ts. */
const flags: Readonly<Record<string, ReactNode>> = {
  'United States': (
    <>
      {rows(...Array.from({ length: 13 }, (_, index) => index % 2 ? white : '#b22234'))}
      <rect width="13" height="10.8" fill="#3c3b6e" />
      {[2, 5, 8, 11].flatMap((x) => [2, 5.4, 8.8].map((y) => star(x, y, 1.2)))}
    </>
  ),
  Canada: (
    <>
      {field(white)}
      <path d="M0 0H7.5V20H0ZM22.5 0H30V20H22.5ZM15 3.4 16.4 6 18 5.3 17.4 8.7 19.3 7.1 19.8 8.2 21.6 7.9 21 9.9 21.8 10.4 18.4 13.1 18.7 14.3 15.4 13.9V16.6H14.6V13.9L11.3 14.3 11.6 13.1 8.2 10.4 9 9.9 8.4 7.9 10.2 8.2 10.7 7.1 12.6 8.7 12 5.3 13.6 6Z" fill="#d80621" />
    </>
  ),
  Mexico: (
    <>
      {columns('#006847', white, '#ce1126')}
      <path d="M12.4 10.4a2.7 2.7 0 0 0 5.2 0" fill="none" stroke="#006847" />
      <circle cx="15" cy="9.4" r="1.8" fill="#8c5a2b" />
    </>
  ),
  Brazil: (
    <>
      {field('#009739')}
      <path d="M15 2 27.5 10 15 18 2.5 10Z" fill="#fedd00" />
      <circle cx="15" cy="10" r="4.2" fill="#012169" />
      <path d="M11 9.2Q15.5 8.4 18.9 11.6" fill="none" stroke={white} strokeWidth="0.9" />
    </>
  ),
  Ireland: columns('#169b62', white, '#ff883e'),
  'United Kingdom': unionJack,
  France: columns('#002654', white, '#ce1126'),
  Germany: rows('#000', '#d00', '#ffce00'),
  Switzerland: <>{field('#d52b1e')}<path d="M15 4V16M9 10H21" stroke={white} strokeWidth="3.8" /></>,
  Sweden: <>{field('#006aa7')}<path d="M10.5 0V20M0 10H30" stroke="#fecc00" strokeWidth="4" /></>,
  Italy: columns('#009246', white, '#ce2b37'),
  Spain: (
    <>
      {rows('#aa151b', '#f1bf00', '#f1bf00', '#aa151b')}
      <path d="M7.5 7.5H11.5V11a2 2 0 0 1-4 0Z" fill="#aa151b" />
    </>
  ),
  Israel: (
    <>
      {field(white)}
      <path d="M0 3.6H30M0 16.4H30" stroke="#0038b8" strokeWidth="2.6" />
      <path d="M15 6.4 18.1 11.8H11.9ZM15 13.6 11.9 8.2H18.1Z" fill="none" stroke="#0038b8" strokeWidth="0.9" />
    </>
  ),
  Bahrain: <>{field('#ce1126')}<path d="M0 0H8L13 2 8 4 13 6 8 8 13 10 8 12 13 14 8 16 13 18 8 20H0Z" fill={white} /></>,
  'United Arab Emirates': <>{rows('#00732f', white, '#000')}<rect width="7.5" height="20" fill="#f00" /></>,
  'South Africa': (
    <>
      {rows('#e03c31', '#001489')}
      <path d="M0 0 15 10 0 20M12 10H30" fill="none" stroke={white} strokeWidth="6.8" />
      <path d="M0 0 13 10 0 20Z" fill="#000" />
      <path d="M0 1 13 10 0 19" fill="none" stroke="#ffb81c" strokeWidth="6" />
      <path d="M0 0 14 10 0 20M12 10H30" fill="none" stroke="#007749" strokeWidth="4" />
      <path d="M0 4.6 7.8 10 0 15.4Z" fill="#000" />
    </>
  ),
  India: (
    <>
      {rows('#ff9933', white, '#138808')}
      <circle cx="15" cy="10" r="2.5" fill="none" stroke="#000080" strokeWidth="0.6" />
      <path d="M15 7.5V12.5M12.5 10H17.5M13.2 8.2 16.8 11.8M16.8 8.2 13.2 11.8" stroke="#000080" strokeWidth="0.35" />
    </>
  ),
  Singapore: (
    <>
      {rows('#ef3340', white)}
      <circle cx="6.4" cy="5" r="3.6" fill={white} />
      <circle cx="7.8" cy="5" r="3.3" fill="#ef3340" />
      {[[9, 2.7], [11.3, 4.4], [10.4, 7.1], [7.6, 7.1], [6.8, 4.4]].map(([x, y]) => star(x, y, 1))}
    </>
  ),
  Malaysia: (
    <>
      {rows(...Array.from({ length: 14 }, (_, index) => index % 2 ? white : '#cc0001'))}
      <rect width="15" height="11.4" fill="#010066" />
      <circle cx="5.8" cy="5.7" r="3.9" fill="#fc0" />
      <circle cx="7.2" cy="5.7" r="3.4" fill="#010066" />
      {star(10.2, 5.7, 3, '#fc0', 14, 0.55)}
    </>
  ),
  Thailand: rows('#a51931', '#f4f5f8', '#2d2a4a', '#2d2a4a', '#f4f5f8', '#a51931'),
  Indonesia: rows('#ce1126', white),
  'Hong Kong': (
    <>
      {field('#de2910')}
      {[0, 72, 144, 216, 288].map((angle) => <ellipse key={angle} cx="15" cy="6.4" rx="1.9" ry="3.1" fill={white} transform={`rotate(${angle} 15 10)`} />)}
    </>
  ),
  Taiwan: (
    <>
      {field('#fe0000')}
      <rect width="15" height="10" fill="#000095" />
      {star(7.5, 5, 3.9, white, 12, 0.6)}
      <circle cx="7.5" cy="5" r="2" fill={white} stroke="#000095" strokeWidth="0.5" />
    </>
  ),
  Japan: <>{field(white)}<circle cx="15" cy="10" r="6" fill="#bc002d" /></>,
  'South Korea': (
    <>
      {field(white)}
      <g transform="rotate(33.7 15 10)">
        <circle cx="15" cy="10" r="5" fill="#0047a0" />
        <path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0Z" fill="#cd2e3a" />
      </g>
      {[[6, 4, -56], [24, 4, 56], [6, 16, 56], [24, 16, -56]].map(([x, y, angle]) => (
        <path key={`${x}-${y}`} d="M-2.2-1.4H2.2M-2.2 0H2.2M-2.2 1.4H2.2" stroke="#000" strokeWidth="0.9" transform={`translate(${x} ${y}) rotate(${angle})`} />
      ))}
    </>
  ),
  Australia: southernFlag(
    <>
      {star(7.5, 15, 2.8, white, 7, 0.45)}
      {[[22.5, 3.6], [19, 8.6], [26, 7.4], [22.5, 16.2]].map(([x, y]) => star(x, y, 1.6, white, 7, 0.45))}
    </>,
  ),
  'New Zealand': southernFlag([[22.5, 4], [19, 8.8], [26, 7.8], [22.5, 15.6]].map(([x, y]) => (
    <g key={`${x}-${y}`}>{star(x, y, 2.1)}{star(x, y, 1.4, '#c8102e')}</g>
  ))),
}

/** Decorative: the country name is always written next to it or in the map's description. */
export function Flag({ country, ...props }: { country: string } & SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 30 20" aria-hidden="true" {...props}>{flags[country]}</svg>
}
