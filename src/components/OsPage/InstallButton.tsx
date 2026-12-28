import { useId, useRef } from 'react'
import { ArrowUpRight, Cloud, Disc3, Download, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { osPageCopy, type InstallCopy, type OsVersion } from './osPageData'

const copy = osPageCopy.install

/** Asks where the version should go: a Shellter desktop, or the maker's own download page. */
export function InstallButton({ version: { name, download }, texts }: { version: OsVersion; texts: InstallCopy }) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button type="button" className="ospage-action" onClick={() => dialog.current?.showModal()}><Download size={18} aria-hidden="true" />{copy.action} {name}</button>
      <dialog ref={dialog} className="ospage-install" aria-labelledby={id} onClick={({ target, currentTarget }) => { if (target === currentTarget) currentTarget.close() }}>
        <div>
          <form method="dialog"><button aria-label={copy.close}><X size={18} aria-hidden="true" /></button></form>
          <h2 id={id}>{copy.action} {name}</h2>
          <Link className="ospage-install-option" to={`/dashboard?install=${encodeURIComponent(name)}`}>
            <Cloud size={22} aria-hidden="true" />
            <span><strong>{copy.cloud}</strong><span>{copy.cloudDetail}</span></span>
          </Link>
          {download ? (
            <a className="ospage-install-option" href={download} target="_blank" rel="noreferrer">
              <Disc3 size={22} aria-hidden="true" />
              <span><strong>{texts.download}<ArrowUpRight size={16} aria-hidden="true" /></strong><span>{texts.downloadDetail}</span></span>
            </a>
          ) : (
            <div className="ospage-install-option" data-missing="true">
              <Disc3 size={22} aria-hidden="true" />
              <span><strong>{texts.noDownload}</strong><span>{texts.noDownloadDetail}</span></span>
            </div>
          )}
        </div>
      </dialog>
    </>
  )
}
