import { useState } from 'react'

const previewKey = 'shellter-preview-session'

function readPreview() {
  try {
    return import.meta.env.DEV && localStorage.getItem(previewKey) === 'true'
  } catch {
    return false
  }
}

/** shortcut: nobody can sign in yet, so this is always false outside `npm run dev`; read the real session here once accounts exist. */
export function useSession() {
  const [signedIn, setSignedIn] = useState(readPreview)

  function togglePreview() {
    try {
      localStorage.setItem(previewKey, String(!signedIn))
    } catch {
      // Storage can be blocked; the preview then lasts until a reload.
    }
    setSignedIn(!signedIn)
  }

  return { signedIn, togglePreview }
}
