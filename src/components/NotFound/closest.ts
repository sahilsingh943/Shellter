export interface KnownPage {
  label: string
  href: string
  built?: boolean
}

const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '')
const parts = (text: string) => text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
const tail = (path: string) => path.split('/').filter(Boolean).at(-1) ?? ''

/** How many letters to add, remove or change to get from one word to the other. */
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, index) => index)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    row = next
  }
  return row[b.length]
}

/** 0 is the same word, 1 has nothing in common. */
function difference(a: string, b: string) {
  if (!a || !b) return 1
  if (a === b) return 0
  const longest = Math.max(a.length, b.length)
  const shortest = Math.min(a.length, b.length)
  if (shortest >= 3 && shortest * 2 >= longest && (a.includes(b) || b.includes(a))) return 0.25
  return distance(a, b) / longest
}

/** The page an unknown address most likely meant, or nothing when none comes close. */
export function closestPage<T extends KnownPage>(path: string, pages: readonly T[]): T | undefined {
  // The address can be any length, and comparing takes time for every letter.
  const typed = path.slice(0, 120)
  let best: { page: T, score: number } | undefined
  for (const page of pages) {
    const href = page.href.split('?')[0]
    const names = [plain(href), plain(tail(href)), plain(page.label)]
    const score = Math.min(
      ...names.map((name) => difference(plain(typed), name)),
      // The last part alone counts a little less, so /products/home is not the home page.
      ...names.map((name) => difference(plain(tail(typed)), name) + 0.02),
      ...[...parts(href), ...parts(page.label)].map((word) => word === plain(tail(typed)) ? 0.05 : 1),
    )
    if (score <= 0.34 && (!best || score < best.score)) best = { page, score }
  }
  return best?.page
}
