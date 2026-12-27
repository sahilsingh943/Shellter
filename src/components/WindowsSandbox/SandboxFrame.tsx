import type { Ref } from 'react'
import { sandboxAddress, sandboxCopy } from './sandboxData'

/** The win11React desktop in a frame that cannot reach this site, its storage or the visitor's account. */
export function SandboxFrame({ ref }: { ref: Ref<HTMLIFrameElement> }) {
  // Never add allow-same-origin: it would let the demo read the visitor's sign-in from localStorage.
  return <iframe ref={ref} src={sandboxAddress} title={sandboxCopy.title} loading="lazy" sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox" />
}
