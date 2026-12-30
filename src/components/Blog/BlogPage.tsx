import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { useSearchParams } from 'react-router-dom'
import { Navbar } from '../Navbar'
import { blogCopy, categories } from './blogData'
import { CategoryFolder } from './CategoryFolder'
import { PostStack } from './PostStack'
import { posts } from './posts'
import './Blog.css'

/** The open folder is kept in `?category=`, so it can be shared and survives going back from an article. */
export function BlogPage() {
  const [params, setParams] = useSearchParams()
  const open = categories.find(({ id }) => id === params.get('category'))
  const shown = open ? posts.filter(({ category }) => category === open.id) : posts

  useEffect(() => {
    window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = `${blogCopy.title} | Shellter`
    return () => { document.title = previousTitle }
  }, [])

  const show = (id?: string) => setParams(id ? { category: id } : {}, { replace: true, preventScrollReset: true })

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="blog">
        <h1>{blogCopy.title}</h1>
        <p className="blog-intro">{blogCopy.description}</p>

        <div className="blog-folders" role="group" aria-label={blogCopy.folders}>
          {categories.map((category) => (
            <CategoryFolder key={category.id} category={category} open={category === open} onToggle={() => show(category === open ? undefined : category.id)} />
          ))}
        </div>

        <div className="blog-list-head">
          <h2 aria-live="polite">{open?.label ?? blogCopy.all}</h2>
          {open && <button type="button" className="blog-button" onClick={() => show()}>{blogCopy.all}</button>}
        </div>
        <PostStack key={open?.id ?? 'all'} posts={shown} />
      </main>
    </MotionConfig>
  )
}
