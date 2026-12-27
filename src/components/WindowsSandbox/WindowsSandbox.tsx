import { useId, useRef, useState } from 'react'
import { Maximize, Monitor, RotateCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SandboxFrame } from './SandboxFrame'
import { sandboxCopy as copy } from './sandboxData'
import './WindowsSandbox.css'

/** Section of the Windows page with the working Windows 11 demo in it. */
export function WindowsSandbox() {
  const id = useId()
  const frame = useRef<HTMLIFrameElement>(null)
  const [run, setRun] = useState(0)

  return (
    <section className="wsandbox-section" aria-labelledby={id}>
      <h2 id={id}>{copy.heading}</h2>
      <p className="wsandbox-intro">{copy.description}</p>
      <div className="wsandbox-screen"><SandboxFrame key={run} ref={frame} /></div>
      <div className="wsandbox-foot">
        <p>{copy.note}</p>
        <button type="button" onClick={() => setRun(run + 1)}><RotateCw size={16} aria-hidden="true" />{copy.restart}</button>
        <Link to="/operating-systems/windows/try"><Monitor size={16} aria-hidden="true" />{copy.ownPage}</Link>
        {document.fullscreenEnabled && (
          <button type="button" onClick={() => { void frame.current?.requestFullscreen() }}><Maximize size={16} aria-hidden="true" />{copy.fullScreen}</button>
        )}
      </div>
    </section>
  )
}
