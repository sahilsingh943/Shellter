import { useState } from 'react'

interface Notification {
  /** Never reuse one: it is how the browser remembers what was read. */
  id: string
  title: string
  text: string
  date: string
  href: string
}

/** Newest first. Add an entry when something ships; everyone who is signed in sees it. */
export const notifications: readonly Notification[] = [
  {
    id: 'windows-11-demo',
    title: 'Try Windows 11 in your browser',
    text: 'Open the demo desktop and use its apps. Nothing to install.',
    date: '2026-12-27',
    href: '/operating-systems/windows/try',
  },
  {
    id: 'windows-page',
    title: 'Every Windows on one page',
    text: 'See all versions, from 1.0 to 11.',
    date: '2026-12-27',
    href: '/operating-systems/windows',
  },
  {
    id: 'support-tickets',
    title: 'Support tickets are here',
    text: 'Send us a question and follow it with your ticket number.',
    date: '2026-12-27',
    href: '/help/support-ticket',
  },
]

function readSaved(key: string): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

/** shortcut: what was read is kept in this browser only, move it to the account once notifications come from the database. */
export function useNotifications(userId: string) {
  const key = `shellter-read-notifications-${userId}`
  const [read, setRead] = useState(() => readSaved(key))

  function markRead(ids: readonly string[]) {
    const next = [...new Set([...read, ...ids])]
    setRead(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      // Storage can be blocked; they stay read until the page is closed.
    }
  }

  return { unread: notifications.filter(({ id }) => !read.includes(id)).map(({ id }) => id), markRead }
}
