import { coastlines, islands, lakes, timeZonePlaces } from './worldData'

export interface Place {
  lat: number
  lng: number
}

/** Map units: the world is 1000 wide, cut off at 78° north and 56° south. */
export const mapWidth = 1000
export const mapHeight = 454
const northEdge = 78

const toRadians = (degrees: number) => degrees * Math.PI / 180

/** Miller projection, which keeps the far north from swelling. */
const miller = (lat: number) => 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * toRadians(lat)))

export function project({ lat, lng }: Place) {
  return {
    x: (lng + 180) / 360 * mapWidth,
    y: (miller(northEdge) - miller(lat)) * mapWidth / (2 * Math.PI),
  }
}

/** x, y, width and height of a part of the map, in map units. */
export type View = readonly [number, number, number, number]

type Point = readonly [number, number]

function parsePoints(text: string): Point[] {
  return text.split(' ').map((pair) => {
    const [lng, lat] = pair.split(',').map(Number)
    const { x, y } = project({ lng, lat })
    return [x, y]
  })
}

function toShape(text: string) {
  const points = parsePoints(text)
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  return { points, left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) }
}

type Shape = ReturnType<typeof toShape>

const landShapes = coastlines.map(toShape)
const lakeShapes = lakes.map(toShape)
const islandPoints = parsePoints(islands)

/** Even-odd rule: a point is inside when a line to its right crosses the edge an odd number of times. */
function contains({ points, left, right, top, bottom }: Shape, x: number, y: number) {
  if (x < left || x > right || y < top || y > bottom) return false
  let inside = false
  points.forEach(([x1, y1], index) => {
    const [x2, y2] = points.at(index - 1)!
    if ((y1 > y) !== (y2 > y) && x < (x2 - x1) * (y - y1) / (y2 - y1) + x1) inside = !inside
  })
  return inside
}

/** Land as one path of zero-length lines, which round caps turn into dots. The grid gets finer as the view gets smaller. */
export function landDots([left, top, width, height]: View) {
  const step = width === mapWidth ? 5 : width / 90
  const row = step * Math.sqrt(3) / 2
  // The frame can be wider or taller than the view, so draw past its edges.
  const fromX = Math.max(0, left - width * 0.4)
  const toX = Math.min(mapWidth, left + width * 1.4)
  const fromY = Math.max(0, top - height * 0.4)
  const toY = Math.min(mapHeight, top + height * 1.4)
  let path = islandPoints.map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}h0`).join('')

  for (let r = Math.ceil(fromY / row); r * row < toY; r += 1) {
    const y = r * row
    for (let x = (Math.ceil(fromX / step) + (r % 2 ? 0.5 : 0)) * step; x < toX; x += step) {
      if (landShapes.some((shape) => contains(shape, x, y)) && !lakeShapes.some((shape) => contains(shape, x, y))) {
        path += `M${x.toFixed(2)} ${y.toFixed(2)}h0`
      }
    }
  }
  return { path, size: step * 0.54 }
}

export function distanceKm(a: Place, b: Place) {
  const half = Math.sin(toRadians(b.lat - a.lat) / 2) ** 2
    + Math.cos(toRadians(a.lat)) * Math.cos(toRadians(b.lat)) * Math.sin(toRadians(b.lng - a.lng) / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(half))
}

/** Rough round trip: light in fiber covers 100 km there and back per ms, cables take detours, and devices add a little. */
export const estimateDelay = (km: number) => Math.round(km / 100 * 1.5 + 5)

/** Names some browsers still report. */
const oldZoneNames: Readonly<Record<string, string>> = {
  'Asia/Calcutta': 'Asia/Kolkata',
  'Asia/Katmandu': 'Asia/Kathmandu',
  'Asia/Rangoon': 'Asia/Yangon',
  'Asia/Saigon': 'Asia/Ho_Chi_Minh',
  'Europe/Kiev': 'Europe/Kyiv',
  'America/Buenos_Aires': 'America/Argentina/Buenos_Aires',
  'America/Indianapolis': 'America/Indiana/Indianapolis',
  'America/Louisville': 'America/Kentucky/Louisville',
  'America/Godthab': 'America/Nuuk',
}

/** Guesses where the visitor is from the browser's time zone. Nothing is sent anywhere. */
export function visitorPlace(): (Place & { zone: string }) | null {
  const reported = Intl.DateTimeFormat().resolvedOptions().timeZone
  const zone = oldZoneNames[reported] ?? reported
  const place = timeZonePlaces[zone]
  return place ? { lat: place[0], lng: place[1], zone: zone.split('/').at(-1)!.replaceAll('_', ' ') } : null
}
