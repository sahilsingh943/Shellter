import { useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Navbar } from '../Navbar'
import { closestPage } from './closest'
import { knownPages, notFoundCopy as copy } from './notFoundData'
import { PixelShell } from './PixelShell'
import './NotFound.css'

export function NotFoundPage() {
  const { pathname } = useLocation()
  const guess = closestPage(pathname, knownPages)

  useEffect(() => {
    window.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = 'Page not found | Shellter'
    return () => { document.title = previousTitle }
  }, [])

  return (
    <>
      {/* The server answers every address with 200, so this keeps search engines from listing it. */}
      <meta name="robots" content="noindex" />
      <Navbar />
      <main className="not-found">
        <PixelShell />
        <h1>{copy.title}</h1>
        <p>{copy.missing} <code>{pathname}</code></p>
        {/* After "Did you mean" on 21st.dev: https://21st.dev/@ziegfiroyt/components/error9 */}
        {guess?.built && <Link className="not-found-guess" to={guess.href}><span>{copy.guess} <strong>{guess.label}</strong>?</span><ArrowRight size={16} aria-hidden="true" /></Link>}
        {guess && !guess.built && <p className="not-found-guess"><span>{copy.soon} <strong>{guess.label}</strong></span></p>}
        <div className="not-found-actions">
          <Link to="/">{copy.home}</Link>
          <Link to={copy.reportHref}>{copy.report}</Link>
        </div>
      </main>
    </>
  )
}
