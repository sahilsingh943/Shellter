import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Maximize, RotateCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SandboxFrame } from './SandboxFrame'
import { sandboxCopy as copy, type Demo } from './sandboxData'
import './Sandbox.css'

/** Give it a `key` per demo, so a restart count never carries over. */
export function SandboxPage({ demo }: { demo: Demo }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [run, setRun] = useState(0)

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${demo.title} | Shellter`
    return () => { document.title = previousTitle }
  }, [demo.title])

  return (
    <main className="wsandbox">
      <header>
        <Link to={demo.backTo} aria-label={demo.back}><ArrowLeft size={18} aria-hidden="true" /></Link>
        <h1>{demo.title}</h1>
        <p>{demo.note}</p>
        <button type="button" aria-label={copy.restart} onClick={() => setRun(run + 1)}><RotateCw size={16} aria-hidden="true" /><span>{copy.restart}</span></button>
        {document.fullscreenEnabled && (
          <button type="button" aria-label={copy.fullScreen} onClick={() => { void frame.current?.requestFullscreen() }}><Maximize size={16} aria-hidden="true" /><span>{copy.fullScreen}</span></button>
        )}
      </header>
      <SandboxFrame key={run} demo={demo} ref={frame} />
    </main>
  )
}
