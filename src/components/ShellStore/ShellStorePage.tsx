import { useEffect, useId, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useSession } from '../Auth/useSession'
import { Navbar } from '../Navbar'
import { AppsView } from './AppsView'
import { MyAppsView } from './MyAppsView'
import { SignInReminder } from './SignInReminder'
import { storeCopy } from './storeData'
import { useInstalledApps } from './useInstalledApps'
import './ShellStore.css'

const myAppsHref = '/shell-store?tab=my-apps'

export function ShellStorePage() {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { installed, install, remove } = useInstalledApps()
  const { user, loading } = useSession()
  const [message, setMessage] = useState('')
  const showMine = params.get('tab') === 'my-apps'

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Shell Store | Shellter'
    // Route changes drop focus; move it to the new page for keyboard and screen reader users.
    heading.current?.focus({ preventScroll: true })
    return () => { document.title = previousTitle }
  }, [])

  useEffect(() => { window.scrollTo(0, 0) }, [showMine])

  return (
    <>
      <Navbar />
      <main className="store" aria-labelledby={id}>
        <header className="store-header">
          <h1 ref={heading} id={id} tabIndex={-1}>{storeCopy.title}</h1>
          <p>{storeCopy.description}</p>
        </header>

        <nav className="store-tabs" aria-label="Shell Store">
          <Link to="/shell-store" aria-current={showMine ? undefined : 'page'}>Apps</Link>
          <Link to={myAppsHref} aria-current={showMine ? 'page' : undefined}>
            My Apps{user && installed.length > 0 && <span>{installed.length}</span>}
          </Link>
        </nav>

        {showMine && !loading && !user && <SignInReminder waiting={installed.length} />}
        {showMine && user && (
          <MyAppsView
            installed={installed}
            onRemove={(app) => { remove(app.id); setMessage(`${app.name} removed from My Apps`) }}
          />
        )}
        {!showMine && (
          <AppsView
            category={params.get('category')}
            installed={installed}
            onInstall={(app) => { install(app.id); setMessage(`${app.name} added to My Apps`) }}
            onView={() => navigate(myAppsHref)}
          />
        )}

        <p className="store-note">{storeCopy.note}</p>
        <p className="sr-only" role="status">{message}</p>
      </main>
    </>
  )
}
