import type { Ref } from 'react'
import type { Demo } from './sandboxData'

/** A demo desktop in a frame that cannot reach this site, its storage or the visitor's account. */
export function SandboxFrame({ demo, ref }: { demo: Demo; ref: Ref<HTMLIFrameElement> }) {
  // Never add allow-same-origin: it would let the demo read the visitor's sign-in from localStorage.
  return <iframe ref={ref} src={demo.address} title={demo.title} loading="lazy" sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox" />
}
