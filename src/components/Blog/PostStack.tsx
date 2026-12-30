import { useRef, type CSSProperties } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { easeOutQuint } from '../Hero/heroData'
import { PostCard } from './PostCard'
import type { Post } from './posts'

interface StackedPostProps {
  post: Post
  index: number
  count: number
  progress: MotionValue<number>
}

function StackedPost({ post, index, count, progress }: StackedPostProps) {
  const item = useRef<HTMLLIElement>(null)
  const reduced = useReducedMotion()
  const scale = useTransform(progress, [index / count, 1], [1, 1 - (count - 1 - index) * 0.018])

  /** A card under the pile counts as visible for the browser, so Tab would leave its link hidden. */
  const uncover = () => {
    const { current } = item
    const list = current?.parentElement
    if (!current || !list || !current.querySelector(':focus-visible') || getComputedStyle(current).position !== 'sticky') return
    const before = [...list.children].slice(0, index) as HTMLElement[]
    const place = before.reduce((sum, { offsetHeight }) => sum + offsetHeight + parseFloat(getComputedStyle(list).rowGap), 0)
    window.scrollTo(0, list.getBoundingClientRect().top + window.scrollY + place - parseFloat(getComputedStyle(current).top))
  }

  return (
    <li ref={item} style={{ '--index': index } as CSSProperties} onFocus={uncover}>
      <motion.div
        style={{ scale: reduced ? 1 : scale }}
        initial={{ opacity: 0, y: -32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: Math.min(index, 3) * 0.07, ease: easeOutQuint }}
      >
        <PostCard post={post} />
      </motion.div>
    </li>
  )
}

/** Cards stop under the navbar and pile up, like the sheets in the folders. */
export function PostStack({ posts }: { posts: readonly Post[] }) {
  const list = useRef<HTMLUListElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.1', 'end 0.6'] })
  return (
    <ul ref={list} className="blog-stack">
      {posts.map((post, index) => <StackedPost key={post.slug} post={post} index={index} count={posts.length} progress={scrollYProgress} />)}
    </ul>
  )
}
