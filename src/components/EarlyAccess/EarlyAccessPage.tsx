import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Mail, User } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { AuthField } from '../Auth/AuthField'
import { Navbar } from '../Navbar'
import { AccessPass } from './AccessPass'
import { earlyAccessCopy as copy, maxLength, systems, type SystemId } from './earlyAccessData'
import { requestAccess } from './requestAccess'
import './EarlyAccess.css'

export function EarlyAccessPage() {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const [name, setName] = useState('')
  const [params] = useSearchParams()
  // `?version=Windows 10` starts with that version picked; anything unknown starts with the first one.
  const asked = params.get('version')
  const [system, setSystem] = useState<SystemId>(() => systems.find(({ versions }) => versions.some(({ name: value }) => value === asked))?.id ?? 'windows')
  const [version, setVersion] = useState(() => systems.flatMap(({ versions }) => versions).find(({ name: value }) => value === asked)?.name ?? systems[0].versions[0].name)
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const { title: versionsTitle, versions } = systems.find(({ id: value }) => value === system)!
  const title = sentTo ? copy.sentTitle : copy.title

  useEffect(() => { window.scrollTo(0, 0) }, [])

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} | Shellter`
    // The form disappears once it is sent; move focus to what replaced it for keyboard and screen reader users.
    heading.current?.focus({ preventScroll: true })
    return () => { document.title = previousTitle }
  }, [title])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email')).trim().toLowerCase()
    setFailed(false)
    setSending(true)
    const stored = await requestAccess({ name: name.trim(), email, system, version, purpose: String(form.get('purpose')).trim() })
    setSending(false)
    if (stored) setSentTo(email)
    else setFailed(true)
  }

  return (
    <>
      <Navbar />
      <main className="early" aria-labelledby={id}>
        <section className="early-panel">
          <h1 ref={heading} id={id} tabIndex={-1}>{title}</h1>
          <p className="early-intro">{sentTo ? copy.sentDescription : copy.description}</p>
          {sentTo ? (
            <>
              <p className="early-address"><Mail size={20} strokeWidth={1.8} aria-hidden="true" /><span>{sentTo}</span></p>
              <Link className="early-action" to="/">{copy.sentAction}</Link>
            </>
          ) : (
            <form className="early-form" onSubmit={handleSubmit}>
              <div className="early-row">
                <AuthField label="Name" icon={User} name="name" autoComplete="name" placeholder="Enter your name" pattern=".*\S.*" title="Enter your name" maxLength={maxLength.name} value={name} onChange={(event) => setName(event.target.value)} required />
                <AuthField label="Email" icon={Mail} name="email" type="email" autoComplete="email" placeholder="Enter your email address" maxLength={maxLength.email} required />
              </div>
              <fieldset className="early-systems">
                <legend>{copy.system}</legend>
                {systems.map(({ id: value, label, icon: Icon, versions: [first] }) => (
                  <label key={value}>
                    <input type="radio" name="system" value={value} checked={system === value} onChange={() => { setSystem(value); setVersion(first.name) }} />
                    <Icon size={22} aria-hidden="true" />
                    {label}
                  </label>
                ))}
              </fieldset>
              <fieldset className="early-systems early-versions" key={system}>
                <legend>{versionsTitle}</legend>
                {versions.map(({ name: value, label, icon: Icon, mark, background }) => (
                  <label key={value}>
                    <input type="radio" name="version" value={value} checked={version === value} onChange={() => setVersion(value)} />
                    <span className="early-version-icon" style={{ background }} aria-hidden="true">{Icon ? <Icon /> : mark}</span>
                    {label}
                  </label>
                ))}
              </fieldset>
              <div>
                <label className="early-label" htmlFor={`${id}-purpose`}>{copy.purpose}<span>{copy.optional}</span></label>
                <textarea id={`${id}-purpose`} name="purpose" rows={3} maxLength={maxLength.purpose} placeholder={copy.purposePlaceholder} />
              </div>
              <button className="early-action" type="submit" disabled={sending}>{sending ? copy.sending : copy.action}</button>
              <p className="early-error" role="alert">{failed && copy.error}</p>
              <p className="early-note">{copy.note} See our <Link className="underline underline-offset-3" to="/privacy">privacy policy</Link>.</p>
            </form>
          )}
        </section>
        <AccessPass name={name} system={system} version={version} sent={sentTo !== ''} />
      </main>
    </>
  )
}
