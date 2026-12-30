import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { categoryOf, formatDate, readingMinutes } from './blogData'
import type { Post } from './posts'

export function PostCard({ post }: { post: Post }) {
  const { label, tone } = categoryOf(post)
  return (
    <article className="blog-card" style={{ '--tone': tone } as CSSProperties}>
      <p className="blog-label">{label}</p>
      <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
      <p>{post.summary}</p>
      <p className="blog-meta"><time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(post)} min read</p>
    </article>
  )
}
