export interface Searchable {
  title: string
  summary: string
  words?: string
  sections: readonly { heading: string, text?: readonly string[], steps?: readonly string[], points?: readonly string[], rows?: readonly (readonly string[])[] }[]
}

/** Guides that contain every typed word, best match first: title, then summary, headings and extra words, then the text. */
export function searchGuides<T extends Searchable>(guides: readonly T[], query: string): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return guides
    .map((guide) => {
      const title = guide.title.toLowerCase()
      const short = [guide.summary, guide.words, ...guide.sections.map(({ heading }) => heading)].join(' ').toLowerCase()
      const text = guide.sections.flatMap(({ text = [], steps = [], points = [], rows = [] }) => [...text, ...steps, ...points, ...rows.flat()]).join(' ').toLowerCase()
      const scores = words.map((word) => title.includes(word) ? 9 : short.includes(word) ? 3 : text.includes(word) ? 1 : 0)
      return { guide, score: scores.includes(0) ? 0 : scores.reduce<number>((sum, score) => sum + score, 0) }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ guide }) => guide)
}
