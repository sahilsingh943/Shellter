// Adapted from Storage Folder Card by emiralbayrak038 on 21st.dev: https://21st.dev/@emiralbayrak038/components/storage-folder-card
import type { CSSProperties, PointerEvent } from 'react'
import { categories } from './blogData'
import { posts } from './posts'

/** Front of the folder in a 400 x 300 box: tab on the left, a little narrower at the bottom. */
const front = 'M26 0H160C186 0 192 46 222 46H372Q400 46 399 74L388 272Q386 300 358 300H42Q14 300 12 272L1 28Q0 0 26 0Z'

interface CategoryFolderProps {
  category: (typeof categories)[number]
  open: boolean
  onToggle: () => void
}

/** A folder that holds one sheet for each article; they rise when it is pointed at or open. */
export function CategoryFolder({ category: { id, label, description, icon: Icon, tone }, open, onToggle }: CategoryFolderProps) {
  const inside = posts.filter(({ category }) => category === id)

  function tilt({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLButtonElement>) {
    if (pointerType !== 'mouse') return
    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    currentTarget.style.setProperty('--turn', `${(((clientX - left) / width - 0.5) * 14).toFixed(1)}deg`)
    currentTarget.style.setProperty('--lean', `${((0.5 - (clientY - top) / height) * 10).toFixed(1)}deg`)
  }

  function rest({ currentTarget }: PointerEvent<HTMLButtonElement>) {
    currentTarget.style.removeProperty('--turn')
    currentTarget.style.removeProperty('--lean')
  }

  return (
    <button type="button" className="blog-folder" aria-pressed={open} style={{ '--tone': tone } as CSSProperties} onClick={onToggle} onPointerMove={tilt} onPointerLeave={rest}>
      <span className="blog-folder-scene" aria-hidden="true">
        <span className="blog-folder-back" />
        {inside.map(({ slug, title }, index) => (
          <span key={slug} className="blog-sheet" style={{ '--place': index - (inside.length - 1) / 2, '--behind': inside.length - 1 - index } as CSSProperties}>
            <span>{title}</span>
          </span>
        ))}
        <span className="blog-folder-front">
          <span className="blog-folder-glass" />
          <svg className="blog-folder-edge" viewBox="0 0 400 300" preserveAspectRatio="none"><path d={front} /></svg>
          <Icon className="blog-folder-icon" strokeWidth={1.75} />
        </span>
      </span>
      <strong>{label}</strong>
      <span className="blog-folder-text">{description}</span>
      <span className="blog-folder-text">{inside.length} {inside.length === 1 ? 'article' : 'articles'}</span>
    </button>
  )
}
