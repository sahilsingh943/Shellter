import { useEffect, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Navbar } from '../Navbar'
import { blogCopy, categoryOf, formatDate, readingMinutes, relatedPosts } from './blogData'
import { PostCard } from './PostCard'
import { posts } from './posts'
import './Blog.css'

export function PostPage() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)
  const title = post?.title ?? blogCopy.missing.title

  useEffect(() => {
    window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = `${title} | Shellter`
    return () => { document.title = previousTitle }
  }, [title, slug])

  if (!post) {
    return (
      <>
        <Navbar />
        <main className="blog">
          <h1>{title}</h1>
          <p className="blog-intro">{blogCopy.missing.description}</p>
          <Link className="blog-button" to="/blog"><ArrowLeft size={16} aria-hidden="true" />{blogCopy.back}</Link>
        </main>
      </>
    )
  }

  const { id, label, tone } = categoryOf(post)
  return (
    <>
      <Navbar />
      <main className="blog">
        <article className="blog-post" style={{ '--tone': tone } as CSSProperties}>
          <Link className="blog-back" to="/blog"><ArrowLeft size={16} aria-hidden="true" />{blogCopy.back}</Link>
          <header>
            <Link className="blog-label" to={`/blog?category=${id}`}>{label}</Link>
            <h1>{post.title}</h1>
            <p className="blog-summary">{post.summary}</p>
            <p className="blog-meta"><time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(post)} min read</p>
          </header>
          {post.sections.map(({ heading, text, points }) => (
            <section key={heading ?? 'start'}>
              {heading && <h2>{heading}</h2>}
              {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {points && <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>}
            </section>
          ))}
          <Link className="blog-next" to={post.next.href}>{post.next.label}<ArrowRight size={16} aria-hidden="true" /></Link>
          {post.sources && (
            <section className="blog-sources">
              <h2>{blogCopy.sources}</h2>
              <ul>{post.sources.map(({ label: source, href }) => <li key={href}><a href={href} target="_blank" rel="noreferrer">{source}</a></li>)}</ul>
            </section>
          )}
        </article>

        <h2 className="blog-more">{blogCopy.more}</h2>
        <ul className="blog-list">
          {relatedPosts(post).map((item) => <li key={item.slug}><PostCard post={item} /></li>)}
        </ul>
      </main>
    </>
  )
}
