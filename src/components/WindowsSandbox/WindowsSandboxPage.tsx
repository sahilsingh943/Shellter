import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Maximize, RotateCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SandboxFrame } from './SandboxFrame'
import { sandboxCopy as copy } from './sandboxData'
import './WindowsSandbox.css'

export function WindowsSandboxPage() {
  const frame = useRef<HTMLIFrameElement>(null)
  const [run, setRun] = useState(0)

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${copy.title} | Shellter`
    return () => { document.title = previousTitle }
  }, [])

  return (
    <main className="wsandbox">
      <header>
        <Link to="/operating-systems/windows" aria-label={copy.back}><ArrowLeft size={18} aria-hidden="true" /></Link>
        <h1>{copy.title}</h1>
        <p>{copy.note}</p>
        <button type="button" aria-label={copy.restart} onClick={() => setRun(run + 1)}><RotateCw size={16} aria-hidden="true" /><span>{copy.restart}</span></button>
        {document.fullscreenEnabled && (
          <button type="button" aria-label={copy.fullScreen} onClick={() => { void frame.current?.requestFullscreen() }}><Maximize size={16} aria-hidden="true" /><span>{copy.fullScreen}</span></button>
        )}
      </header>
      <SandboxFrame key={run} ref={frame} />
    </main>
  )
}
