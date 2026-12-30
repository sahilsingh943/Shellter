import { useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Navbar } from '../Navbar'
import { supportHref } from '../Support/supportData'
import { docsCopy as copy } from './docsData'
import { GuideFinder } from './GuideFinder'
import { TopicLoop } from './TopicLoop'
import './Docs.css'

export function DocsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = `${copy.title} | Shellter`
    return () => { document.title = previousTitle }
  }, [])

  return (
    <>
      <Navbar />
      <main className="docs-home">
        <header className="docs-hero">
          <div className="docs-grid" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          <p>{copy.title}</p>
          <h1>{copy.heading[0]} <span>{copy.heading[1]}</span></h1>
          <p>{copy.description}</p>
        </header>
        <GuideFinder />
        <TopicLoop />
        <p className="docs-stuck">{copy.stuck} <Link to={supportHref}>{copy.stuckAction}<ArrowRight size={16} aria-hidden="true" /></Link></p>
      </main>
    </>
  )
}
