import { useId, useRef, useState } from 'react'
import { Maximize, Monitor, RotateCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SandboxFrame } from './SandboxFrame'
import { sandboxCopy as copy, windowsDemo } from './sandboxData'
import './Sandbox.css'

/** Section of the Windows page with the working Windows 11 demo in it. */
export function WindowsSandbox() {
  const id = useId()
  const frame = useRef<HTMLIFrameElement>(null)
  const [run, setRun] = useState(0)

  return (
    <section className="wsandbox-section" aria-labelledby={id}>
      <h2 id={id}>{windowsDemo.heading}</h2>
      <p className="wsandbox-intro">{windowsDemo.description}</p>
      <div className="wsandbox-screen"><SandboxFrame key={run} demo={windowsDemo} ref={frame} /></div>
      <div className="wsandbox-foot">
        <p>{windowsDemo.note}</p>
        <button type="button" onClick={() => setRun(run + 1)}><RotateCw size={16} aria-hidden="true" />{copy.restart}</button>
        <Link to="/operating-systems/windows/try"><Monitor size={16} aria-hidden="true" />{copy.ownPage}</Link>
        {document.fullscreenEnabled && (
          <button type="button" onClick={() => { void frame.current?.requestFullscreen() }}><Maximize size={16} aria-hidden="true" />{copy.fullScreen}</button>
        )}
      </div>
    </section>
  )
}
