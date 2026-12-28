import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { osPageCopy } from '../OsPage'
import { apps, categories } from '../ShellStore/storeData'
import { macDetails, macFolders } from './macData'

/** The apps' own icons, from Flathub and Wikimedia Commons; file names are the store's app ids. */
const icons = import.meta.glob<string>('../../assets/images/apps/*.webp', { eager: true, import: 'default' })
/** These icons bring their own tile; the others stand on a white one. */
const tiles = ['joplin', 'obsidian', 'zed']

const folders = categories
  .filter(({ id }) => macFolders.includes(id))
  .map(({ id, label }) => ({ id, label, apps: apps.filter(({ category }) => category === id).slice(0, 3) }))

/** Finder folders that open under the pointer and lead to their store category. Idea from Icon Folder: https://21st.dev/@romanvasnev/components/icon-folder */
export function MacApps() {
  const copy = osPageCopy.apps

  return (
    <section className="ospage-section">
      <div className="mac-apps-head">
        <div>
          <h2>{copy.title}</h2>
          <p className="ospage-intro">{macDetails.apps}</p>
        </div>
        <Link className="ospage-link" to="/shell-store">{copy.action}<ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <ul className="mac-folders">
        {folders.map(({ id, label, apps }) => (
          <li key={id}>
            <Link to={`/shell-store?category=${id}`}>
              <div className="mac-folder" aria-hidden="true">
                {apps.map((app) => (
                  <span key={app.id} className="mac-app" data-tile={tiles.includes(app.id)}>
                    <img src={icons[`../../assets/images/apps/${app.id}.webp`]} alt="" width="192" height="192" loading="lazy" decoding="async" />
                  </span>
                ))}
                <i />
              </div>
              <h3>{label}</h3>
              <p>{apps.map(({ name }) => name).join(', ')}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
