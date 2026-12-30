import { useRef, useState, type CSSProperties } from 'react'
import { useInView } from 'motion/react'
import { FaApple, FaLinux, FaWindows } from 'react-icons/fa'
import { SiArchlinux, SiDebian, SiFedora, SiUbuntu } from 'react-icons/si'
import { Link } from 'react-router-dom'
import { ShellterMark } from '../EarlyAccess/ShellterMark'
import { BoardParts } from './BoardParts'
import { categoryOf, readingMinutes } from './blogData'
import { posts, type CategoryId } from './posts'
import './PostChip.css'

/** On the dark chip; Apple has no color of its own. */
const systems = [
  { icon: FaWindows, color: '#3aa0ff' },
  { icon: FaApple, color: '#ffffff' },
  { icon: FaLinux, color: '#fcc624' },
  { icon: SiUbuntu, color: '#e95420' },
  { icon: ShellterMark, color: '#ffffff' },
  { icon: SiFedora, color: '#51a2da' },
  { icon: SiDebian, color: '#e0436f' },
  { icon: SiArchlinux, color: '#1793d1' },
] as const

const columns = 4
const pinsPerCore = 3
const rows = Math.ceil(posts.length / 2)

/** Articles and system logos take turns, like the fields of a chessboard. */
const cores = Array.from({ length: rows * columns }, (_, index) => {
  const row = Math.floor(index / columns)
  const column = index % columns
  const pair = Math.floor(index / 2)
  const isPost = (row + column) % 2 === 0
  return { row, column, post: isPost ? posts[pair] : undefined, system: systems[pair % systems.length] }
})

interface PinsProps {
  side: 'top' | 'right' | 'bottom' | 'left'
  count: number
  active?: number
}

function Pins({ side, count, active }: PinsProps) {
  return (
    <div className="blog-pins" data-side={side} aria-hidden="true">
      {Array.from({ length: count * pinsPerCore }, (_, index) => <span key={index} data-lit={Math.floor(index / pinsPerCore) === active} />)}
    </div>
  )
}

/** A computer in which every article is a core of the processor; an open folder powers only its own cores. */
export function PostChip({ open }: { open?: CategoryId }) {
  const board = useRef<HTMLDivElement>(null)
  const powered = useInView(board, { once: true, amount: 0.2 })
  const [active, setActive] = useState<(typeof cores)[number]>()
  const tone = active?.post && categoryOf(active.post).tone

  return (
    <div ref={board} className="blog-board" data-powered={powered} data-open={Boolean(open)} style={{ '--pin': tone } as CSSProperties}>
      <BoardParts open={open} active={active?.post?.category} />
      <div className="blog-chip">
        <Pins side="top" count={columns} active={active?.column} />
        <Pins side="right" count={rows} active={active?.row} />
        <Pins side="bottom" count={columns} active={active?.column} />
        <Pins side="left" count={rows} active={active?.row} />
        <ul className="blog-cores">
          {cores.map((core, index) => {
            const { post, system: { icon: Icon, color } } = core
            if (!post) {
              return (
                <li key={index} className="blog-core blog-core-system" aria-hidden="true" style={{ '--index': index, '--tone': color } as CSSProperties}>
                  <Icon size={64} />
                </li>
              )
            }
            const category = categoryOf(post)
            return (
              <li
                key={post.slug}
                className="blog-core"
                data-on={powered && (!open || open === post.category)}
                style={{ '--index': index, '--tone': category.tone } as CSSProperties}
                onPointerEnter={() => setActive(core)}
                onPointerLeave={() => setActive(undefined)}
                onFocus={() => setActive(core)}
                onBlur={() => setActive(undefined)}
              >
                <span className="sr-only">{category.label}</span>
                <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
                <span>{readingMinutes(post)} min read</span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
