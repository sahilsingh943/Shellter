import { useEffect, useState } from 'react'
import { apps } from './storeData'

const storageKey = 'shellter-store-apps'

function readInstalled(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(saved) ? apps.filter(({ id }) => saved.includes(id)).map(({ id }) => id) : []
  } catch {
    return []
  }
}

/** shortcut: installs live in this browser only, move them to the account once a backend exists. */
export function useInstalledApps() {
  const [installed, setInstalled] = useState(readInstalled)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(installed))
    } catch {
      // Storage can be blocked; the page still works until it is closed.
    }
  }, [installed])

  return {
    installed,
    install: (id: string) => setInstalled((current) => current.includes(id) ? current : [...current, id]),
    remove: (id: string) => setInstalled((current) => current.filter((item) => item !== id)),
  }
}
