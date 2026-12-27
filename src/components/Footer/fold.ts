/** A sticker folded so that the point at `x, y` lands `dx, dy` further. */
export interface Fold {
  x: number
  y: number
  dx: number
  dy: number
}

/** Longer than the wordmark, so the kept side always covers it. */
const far = 2000

/** The fold line halfway between both points, the side that stays down, and the mirror that turns the lifted side over. */
export function foldShape({ x, y, dx, dy }: Fold) {
  const length = Math.hypot(dx, dy)
  if (length < 1) return null
  const [ux, uy] = [dx / length, dy / length]
  const [mx, my] = [x + dx / 2, y + dy / 2]
  const kept = [[mx - uy * far, my + ux * far], [mx + uy * far, my - ux * far], [mx + (uy + ux) * far, my + (uy - ux) * far], [mx + (ux - uy) * far, my + (uy + ux) * far]]
  const shift = 2 * (mx * ux + my * uy)
  return {
    kept: kept.map((point) => point.join()).join(' '),
    mirror: [1 - 2 * ux * ux, -2 * ux * uy, -2 * ux * uy, 1 - 2 * uy * uy, shift * ux, shift * uy] as const,
    /** From the fold towards the lifted edge. */
    shade: { x1: mx, y1: my, x2: mx - ux * 46, y2: my - uy * 46 },
  }
}
