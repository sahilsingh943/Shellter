const chamberCount = 30
const step = 26 * Math.PI / 180
const turn = 2 * Math.PI
/** A nautilus grows about three times wider with every full turn. */
const growth = Math.log(3) / turn
const outerRadius = 250
const rotation = -0.5

function point(angle: number, radius: number) {
  return `${(Math.cos(angle + rotation) * radius).toFixed(1)} ${(Math.sin(angle + rotation) * radius).toFixed(1)}`
}

function radiusAt(angle: number) {
  return outerRadius * Math.exp(growth * (angle - chamberCount * step))
}

/** The curved wall between two chambers, bent back towards the center. */
function wallControl(angle: number) {
  return point(angle - 0.3, (radiusAt(angle) + radiusAt(angle - turn)) / 2)
}

function chamber(index: number) {
  const start = index * step
  const end = start + step
  // Short enough steps that the edge stays round in the footer, where the shell is drawn largest.
  const angles = Array.from({ length: 11 }, (_, part) => start + step * part / 10)
  const outer = angles.slice(1).map((angle) => point(angle, radiusAt(angle)))
  const inner = angles.slice(0, -1).reverse().map((angle) => point(angle, radiusAt(angle - turn)))
  return [
    `M${point(start, radiusAt(start))}`,
    ...outer.map((position) => `L${position}`),
    `Q${wallControl(end)} ${point(end, radiusAt(end - turn))}`,
    ...inner.map((position) => `L${position}`),
    `Q${wallControl(start)} ${point(start, radiusAt(start))}Z`,
  ].join('')
}

/** SVG paths around (0, 0), from the smallest chamber to the largest. */
export const shellChambers = Array.from({ length: chamberCount }, (_, index) => chamber(index))

/** Chambers in use for each hardware size; the last size fills the shell. */
export const sizeChambers = [16, 23, chamberCount] as const
