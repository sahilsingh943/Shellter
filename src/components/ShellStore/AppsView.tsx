import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { Search } from 'lucide-react'
import { PiSquaresFourDuotone } from 'react-icons/pi'
import { Link } from 'react-router-dom'
import { AppIcon } from './AppIcon'
import { apps, categories, featured, storeCopy, type StoreApp } from './storeData'

interface AppsViewProps {
  /** Category id from the address; anything unknown shows all apps. */
  category: string | null
  installed: readonly string[]
  onInstall: (app: StoreApp) => void
  onView: () => void
}

export function AppsView({ category, installed, onInstall, onView }: AppsViewProps) {
  const id = useId()
  const top = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const active = categories.find((item) => item.id === category)
  const sections = categories
    .filter((item) => !active || item === active)
    .map((item) => ({
      ...item,
      apps: apps.filter((app) => app.category === item.id && `${app.name} ${app.tagline} ${item.label}`.toLowerCase().includes(term)),
    }))
    .filter((section) => section.apps.length)

  // A shorter list would otherwise leave the visitor below it.
  useEffect(() => {
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView()
  }, [category])

  /** One button for both states, so keyboard focus survives an install. */
  function installButton(app: StoreApp) {
    const added = installed.includes(app.id)
    const label = added ? storeCopy.view : storeCopy.install
    return (
      <button
        type="button"
        className="store-install"
        data-added={added}
        aria-label={added ? `${label} ${app.name} in My Apps` : `${label} ${app.name}`}
        onClick={() => added ? onView() : onInstall(app)}
      >
        {label}
      </button>
    )
  }

  return (
    <div className="store-browse" ref={top}>
      <div className="store-side">
        <label className="store-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={storeCopy.search} aria-label={storeCopy.search} />
        </label>
        <nav aria-label="App categories">
          <ul className="store-categories">
            <li>
              <Link to="/shell-store" aria-current={active ? undefined : 'page'}>
                <PiSquaresFourDuotone size={18} aria-hidden="true" />{storeCopy.all}
              </Link>
            </li>
            {categories.map(({ id: categoryId, label, icon: Icon }) => (
              <li key={categoryId}>
                <Link to={`/shell-store?category=${categoryId}`} aria-current={active?.id === categoryId ? 'page' : undefined}>
                  <Icon size={18} aria-hidden="true" />{label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="store-results">
        {!active && !term && (
          <ul className="store-featured">
            {featured.map(({ appId, heading, description }) => {
              const app = apps.find((item) => item.id === appId)
              if (!app) return null
              return (
                <li key={appId} style={{ '--app-color': app.color } as CSSProperties}>
                  <app.icon className="store-featured-mark" aria-hidden="true" />
                  <h2>{heading}</h2>
                  <p>{description}</p>
                  <div className="store-featured-app">
                    <AppIcon app={app} />
                    <strong>{app.name}</strong>
                    {installButton(app)}
                  </div>
                </li>
              )
            })}
          </ul>
        )}

        {sections.map((section) => (
          <section key={section.id} className="store-section" aria-labelledby={`${id}-${section.id}`}>
            <h2 id={`${id}-${section.id}`}>{section.label}</h2>
            <ul className="store-apps">
              {section.apps.map((app) => (
                <li key={app.id}>
                  <AppIcon app={app} />
                  <div>
                    <h3>{app.name}</h3>
                    <p>{app.tagline}</p>
                  </div>
                  {installButton(app)}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="store-none" role="status">
          {!sections.length && `No apps match "${query.trim()}"${active ? ` in ${active.label}` : ''}.`}
        </p>
      </div>
    </div>
  )
}
