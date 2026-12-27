import { useEffect, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { motion } from 'motion/react'
import { easeOutQuint } from '../Hero/heroData'
import { demoApps, type AppId } from './demoData'
import { DemoIcon } from './DemoIcon'

export function StartMenu({ onOpen }: { onOpen: (app: AppId) => void }) {
  const search = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const found = demoApps.filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => { search.current?.focus({ preventScroll: true }) }, [])

  return (
    <motion.div className="wdemo-start" role="dialog" aria-label="Start" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.24, ease: easeOutQuint }}>
      <form onSubmit={(event) => {
        event.preventDefault()
        if (found[0]) onOpen(found[0].id)
      }}>
        <Search size={16} aria-hidden="true" />
        <input ref={search} type="search" aria-label="Search apps" placeholder="Search for apps" autoComplete="off" value={query} onChange={({ target }) => setQuery(target.value)} />
      </form>
      <p>{query.trim() ? 'Best match' : 'Pinned'}</p>
      {found.length ? (
        <ul>{found.map((app) => <li key={app.id}><button type="button" onClick={() => onOpen(app.id)}><DemoIcon app={app} size={40} />{app.name}</button></li>)}</ul>
      ) : <p role="status">No app with that name.</p>}
    </motion.div>
  )
}
