import { useId, useRef, useState } from 'react'
import { Maximize, Monitor, RotateCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SandboxFrame } from './SandboxFrame'
import { sandboxCopy as copy, type Demo } from './sandboxData'
import './Sandbox.css'

/** Section of a system's page with the working demo in it. */
export function SandboxSection({ demo }: { demo: Demo }) {
  const id = useId()
  const frame = useRef<HTMLIFrameElement>(null)
  const [run, setRun] = useState(0)

  return (
    <section className="wsandbox-section" aria-labelledby={id}>
      <h2 id={id}>{demo.heading}</h2>
      <p className="wsandbox-intro">{demo.description}</p>
      <div className="wsandbox-screen"><SandboxFrame key={run} demo={demo} ref={frame} /></div>
      <div className="wsandbox-foot">
        <p>{demo.note}</p>
        <button type="button" onClick={() => setRun(run + 1)}><RotateCw size={16} aria-hidden="true" />{copy.restart}</button>
        <Link to={`${demo.backTo}/try`}><Monitor size={16} aria-hidden="true" />{copy.ownPage}</Link>
        {document.fullscreenEnabled && (
          <button type="button" onClick={() => { void frame.current?.requestFullscreen() }}><Maximize size={16} aria-hidden="true" />{copy.fullScreen}</button>
        )}
      </div>
    </section>
  )
}
