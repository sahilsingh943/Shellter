import { useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AppIcon } from './AppIcon'
import { apps, categories, myAppsCopy, storeCopy, storeSystems, type StoreApp } from './storeData'

interface MyAppsViewProps {
  installed: readonly string[]
  onRemove: (app: StoreApp) => void
}

export function MyAppsView({ installed, onRemove }: MyAppsViewProps) {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const [system, setSystem] = useState<(typeof storeSystems)[number]>(storeSystems[0])
  const mine = apps.filter((app) => installed.includes(app.id))

  function removeApp(app: StoreApp) {
    onRemove(app)
    // The pressed button disappears; keep keyboard users in place.
    heading.current?.focus({ preventScroll: true })
  }

  return (
    <section className="store-mine" aria-labelledby={id}>
      <h2 ref={heading} id={id} tabIndex={-1}>{mine.length ? myAppsCopy.heading : myAppsCopy.emptyHeading}</h2>
      <p>{mine.length ? myAppsCopy.description : myAppsCopy.emptyDescription}</p>

      {mine.length ? (
        <>
          <div className="store-systems" role="group" aria-label="System">
            {storeSystems.map((item) => (
              <button key={item.id} type="button" aria-pressed={item === system} onClick={() => setSystem(item)}>
                <item.icon size={18} aria-hidden="true" />{item.label}
              </button>
            ))}
          </div>

          <div className="store-desktop" data-system={system.id} role="img" aria-label={`${system.label} desktop with ${mine.map(({ name }) => name).join(', ')}`}>
            <div className="store-desktop-apps">
              {mine.map((app) => <span key={app.id}><AppIcon app={app} />{app.name}</span>)}
            </div>
            <div className="store-dock">
              <system.icon className="store-dock-system" />
              {mine.slice(0, 5).map((app) => <AppIcon key={app.id} app={app} />)}
            </div>
          </div>

          <h3 className="store-list-heading">{myAppsCopy.listHeading}</h3>
          <ul className="store-apps">
            {mine.map((app) => (
              <li key={app.id}>
                <AppIcon app={app} />
                <div>
                  <h4>{app.name}</h4>
                  <p>{categories.find((item) => item.id === app.category)?.label}</p>
                </div>
                <button type="button" className="store-install" aria-label={`${storeCopy.remove} ${app.name}`} onClick={() => removeApp(app)}>
                  {storeCopy.remove}
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <Link className="store-action" to="/shell-store">{myAppsCopy.emptyAction}</Link>
      )}
    </section>
  )
}
