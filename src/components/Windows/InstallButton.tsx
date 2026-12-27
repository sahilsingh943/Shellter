import { useId, useRef } from 'react'
import { ArrowUpRight, Cloud, Disc3, Download, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { WindowsVersion } from './versions'
import { installCopy as copy } from './windowsData'

/** Asks where the version should go: a Shellter desktop, or an ISO file from Microsoft. */
export function InstallButton({ version: { name, iso } }: { version: WindowsVersion }) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button type="button" className="windows-action" onClick={() => dialog.current?.showModal()}><Download size={18} aria-hidden="true" />{copy.action} {name}</button>
      <dialog ref={dialog} className="windows-install" aria-labelledby={id} onClick={({ target, currentTarget }) => { if (target === currentTarget) currentTarget.close() }}>
        <div>
          <form method="dialog"><button aria-label={copy.close}><X size={18} aria-hidden="true" /></button></form>
          <h2 id={id}>{copy.action} {name}</h2>
          <Link className="windows-install-option" to={`/dashboard?install=${encodeURIComponent(name)}`}>
            <Cloud size={22} aria-hidden="true" />
            <span><strong>{copy.cloud}</strong><span>{copy.cloudDetail}</span></span>
          </Link>
          {iso ? (
            <a className="windows-install-option" href={iso} target="_blank" rel="noreferrer">
              <Disc3 size={22} aria-hidden="true" />
              <span><strong>{copy.iso}<ArrowUpRight size={16} aria-hidden="true" /></strong><span>{copy.isoDetail}</span></span>
            </a>
          ) : (
            <div className="windows-install-option" data-missing="true">
              <Disc3 size={22} aria-hidden="true" />
              <span><strong>{copy.noIso}</strong><span>{copy.noIsoDetail}</span></span>
            </div>
          )}
        </div>
      </dialog>
    </>
  )
}
