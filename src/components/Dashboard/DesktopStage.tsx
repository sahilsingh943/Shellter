import { useEffect, useId, useRef } from 'react'
import { Maximize, Play, RotateCw, Square, Trash2 } from 'lucide-react'
import { Flag } from '../Regions/Flag'
import { dashboardCopy, detailsOf, statusLabels, type Machine } from './dashboardData'

interface DesktopStageProps {
  machine: Machine
  onStart: () => void
  onStop: () => void
  onRemove: () => void
}

export function DesktopStage({ machine, onStart, onStop, onRemove }: DesktopStageProps) {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const { system, size, region } = detailsOf(machine)
  const { status, name } = machine
  const Screen = system.screen

  useEffect(() => {
    // Opening the page or removing a desktop drops focus; keep keyboard and screen reader users here.
    if (document.activeElement === document.body) heading.current?.focus({ preventScroll: true })
  }, [machine.id])

  return (
    <section className="dash-stage" aria-labelledby={id}>
      <div className="dash-toolbar">
        <h1 ref={heading} id={id} tabIndex={-1}>{name}</h1>
        <span className="dash-status" data-status={status} role="status">{statusLabels[status]}</span>
        <p className="dash-summary">
          {size.cpu} CPU, {size.ram} GB RAM <Flag country={region.country} className="dash-flag" /> {region.city}
        </p>
        <div className="dash-actions">
          {status === 'stopped' ? (
            <button type="button" className="dash-button" onClick={onStart}><Play size={16} aria-hidden="true" />Start</button>
          ) : (
            <>
              <button type="button" className="dash-button" onClick={onStop}><Square size={16} aria-hidden="true" />Stop</button>
              <button type="button" className="dash-button" disabled={status === 'starting'} onClick={onStart}><RotateCw size={16} aria-hidden="true" />Restart</button>
            </>
          )}
          {document.fullscreenEnabled && (
            <button type="button" className="dash-button" disabled={status !== 'running'} onClick={() => { void screen.current?.requestFullscreen() }}>
              <Maximize size={16} aria-hidden="true" />Full screen
            </button>
          )}
          <button type="button" className="dash-button" data-icon="true" aria-label={`Delete ${name}`} onClick={() => dialog.current?.showModal()}><Trash2 size={16} aria-hidden="true" /></button>
        </div>
      </div>

      <div ref={screen} className="dash-screen" data-status={status}>
        {status === 'running' ? (
          <div className="dash-picture" role="img" aria-label={`Picture of a ${system.label} desktop`}><Screen /></div>
        ) : (
          <div className="dash-off">
            <span className="dash-off-icon"><system.icon size={44} aria-hidden="true" /></span>
            {status === 'starting' ? <p>Starting {system.label}</p> : (
              <>
                <p>{name} is stopped</p>
                <button type="button" className="dash-start" onClick={onStart}><Play size={16} aria-hidden="true" />Start {system.label}</button>
              </>
            )}
          </div>
        )}
      </div>
      <p className="dash-note">{dashboardCopy.preview}</p>

      <dialog ref={dialog} className="dash-dialog" aria-labelledby={`${id}-delete`}>
        <h2 id={`${id}-delete`}>Delete {name}?</h2>
        <p>This removes the desktop and everything on it. You cannot undo this.</p>
        <form method="dialog">
          <button className="dash-button">Keep it</button>
          <button className="dash-button" data-danger="true" onClick={onRemove}>Delete {name}</button>
        </form>
      </dialog>
    </section>
  )
}
