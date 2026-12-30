import { useRef, type CSSProperties } from 'react'
import { useInView } from 'motion/react'
import { Link } from 'react-router-dom'
import { categoryOf, formatDate, readingMinutes } from './blogData'
import { PostArt } from './PostArt'
import type { Post } from './posts'

export function PostCard({ post }: { post: Post }) {
  const { label, tone } = categoryOf(post)
  const card = useRef<HTMLElement>(null)
  const seen = useInView(card, { once: true, amount: 0.6 })
  return (
    <article ref={card} className="blog-card" data-seen={seen} style={{ '--tone': tone } as CSSProperties}>
      <div className="blog-card-text">
        <p className="blog-label">{label}</p>
        <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
        <p>{post.summary}</p>
        <p className="blog-meta"><time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(post)} min read</p>
      </div>
      <div className="blog-card-art"><PostArt slug={post.slug} /></div>
    </article>
  )
}
