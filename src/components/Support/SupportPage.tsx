import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Mail, MessageSquareText, Ticket as TicketIcon } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { AuthField } from '../Auth/AuthField'
import { useSession } from '../Auth/useSession'
import { Navbar } from '../Navbar'
import { MyTickets } from './MyTickets'
import { maxLength, myTicketsCopy, supportCopy as copy, supportHref, topics, views, type View } from './supportData'
import { TicketPrinter } from './TicketPrinter'
import { sendTicket, type Ticket } from './tickets'
import './Support.css'

const links: readonly { view: View; href: string }[] = [
  { view: 'create', href: supportHref },
  { view: 'find', href: `${supportHref}?view=check` },
  { view: 'mine', href: `${supportHref}?view=mine` },
]

export function SupportPage() {
  const id = useId()
  const formId = `${id}-form`
  const form = useRef<HTMLFormElement>(null)
  const { user, loading } = useSession()
  const [params] = useSearchParams()
  const view = links.find(({ href }) => href.endsWith(`?view=${params.get('view')}`))?.view ?? 'create'
  const { title, description } = views[view]
  const [typedEmail, setEmail] = useState<string>()
  const email = typedEmail ?? user?.email ?? ''
  const [number, setNumber] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [ticket, setTicket] = useState<Ticket | null>(null)

  useEffect(() => { window.scrollTo(0, 0) }, [])

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} | Shellter`
    return () => { document.title = previousTitle }
  }, [title])

  function clearPrinter() {
    setTicket(null)
    setError('')
  }

  function startAgain() {
    clearPrinter()
    form.current?.querySelector('input')?.focus()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending || ticket) return
    const element = event.currentTarget
    const values = new FormData(element)
    const field = (name: string) => String(values.get(name)).trim()
    setError('')
    setSending(true)
    const result = await sendTicket(view === 'create'
      ? { action: 'create', email, topic: field('topic'), subject: field('subject'), message: field('message') }
      : { action: 'find', email, number })
    setSending(false)
    if ('error' in result) return setError(result.error)
    setTicket(result.ticket)
    // Ready for the other tab.
    setNumber(result.ticket.number)
    if (view === 'create') element.reset()
  }

  const emailField = <AuthField label="Email" icon={Mail} name="email" type="email" autoComplete="email" placeholder="Enter your email address" maxLength={maxLength.email} value={email} onChange={(event) => setEmail(event.target.value)} required />

  return (
    <>
      <Navbar />
      <main className="support" data-view={view} aria-labelledby={id}>
        <section className="support-panel">
          <nav className="support-tabs" aria-label="Support">
            {links.map(({ view: target, href }) => (
              <Link key={target} to={href} aria-current={target === view ? 'page' : undefined} aria-disabled={sending || undefined} onClick={(event) => {
                if (sending) event.preventDefault()
                else clearPrinter()
              }}>{views[target].tab}</Link>
            ))}
          </nav>
          <h1 id={id}>{title}</h1>
          <p className="support-intro">{description}</p>
          {view === 'mine' ? (
            user ? <MyTickets key={user.id} /> : !loading && (
              <div className="ticket-gate">
                <p>{myTicketsCopy.signedOut}</p>
                <Link to="/sign-in" data-primary="true">{myTicketsCopy.signIn}</Link>
                <Link to="/sign-up">{myTicketsCopy.signUp}</Link>
              </div>
            )
          ) : (
            <form key={view} ref={form} id={formId} className="support-form" onSubmit={handleSubmit}>
              {view === 'create' ? (
                <>
                  {emailField}
                  <fieldset className="support-topics">
                    <legend>{copy.topic}</legend>
                    {topics.map((topic, index) => (
                      <label key={topic.id}><input type="radio" name="topic" value={topic.id} defaultChecked={index === 0} />{topic.label}</label>
                    ))}
                  </fieldset>
                  <AuthField label={copy.subject} icon={MessageSquareText} name="subject" placeholder={copy.subjectPlaceholder} pattern=".*\S.*" title="Enter a subject" maxLength={maxLength.subject} required />
                  <div>
                    <label className="support-label" htmlFor={`${id}-message`}>{copy.message}</label>
                    <textarea id={`${id}-message`} name="message" rows={5} maxLength={maxLength.message} placeholder={copy.messagePlaceholder} required />
                  </div>
                  <p className="support-note">{copy.note} See our <Link className="underline underline-offset-3" to="/privacy">privacy policy</Link>.</p>
                </>
              ) : (
                <>
                  <AuthField label={copy.number} icon={TicketIcon} name="number" autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="SH-XXXX-XXXX" hint={copy.numberHint} maxLength={20} value={number} onChange={(event) => setNumber(event.target.value)} required />
                  {emailField}
                </>
              )}
            </form>
          )}
        </section>
        {view !== 'mine' && <TicketPrinter key={view} view={view} formId={formId} sending={sending} error={error} ticket={ticket} onNext={startAgain} />}
      </main>
    </>
  )
}
