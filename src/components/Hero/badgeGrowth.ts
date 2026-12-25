interface LineLayout {
  /** Widths in em, so they stay true while the line's font size changes. */
  available: number
  rows: { width: number; badges: HTMLElement[] }[]
}

const layouts = new WeakMap<HTMLElement, LineLayout>()
const growth = new WeakMap<HTMLElement, number>()

function measureLine(line: HTMLElement): LineLayout {
  const fontSize = parseFloat(getComputedStyle(line).fontSize)
  const rows = new Map<number, HTMLElement[]>()
  for (const word of line.querySelectorAll<HTMLElement>('.hero-word')) {
    rows.set(word.offsetTop, [...rows.get(word.offsetTop) ?? [], word])
  }
  return {
    available: (line.clientWidth - 1) / fontSize,
    rows: [...rows.values()].map((words) => ({
      width: (words[words.length - 1].getBoundingClientRect().right - words[0].getBoundingClientRect().left) / fontSize,
      badges: words.flatMap((word) => [...word.querySelectorAll<HTMLElement>('.hero-badge')]),
    })),
  }
}

/** Widens a headline logo by `em` and shrinks its line just enough that no word wraps. */
export function growBadge(badge: HTMLElement, em: number) {
  const line = badge.closest<HTMLElement>('.hero-line')
  if (!line) return

  const badges = [...line.querySelectorAll<HTMLElement>('.hero-badge')]
  const isResting = () => badges.every((item) => !growth.get(item))
  if (isResting()) {
    layouts.set(line, measureLine(line))
    // A smaller font would shorten the line and pull up the page below it.
    line.style.height = `${line.offsetHeight}px`
  }

  growth.set(badge, Math.max(0, em))
  badge.style.setProperty('--grow', `${Math.max(0, em)}em`)
  if (isResting()) {
    line.style.height = line.style.fontSize = ''
    return
  }

  const { available, rows } = layouts.get(line)!
  const scale = Math.min(1, ...rows.map((row) => (
    available / (row.width + row.badges.reduce((total, item) => total + (growth.get(item) ?? 0), 0))
  )))
  line.style.fontSize = `${scale}em`
}
