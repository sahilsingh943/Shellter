import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { myTicketsCopy as copy, statusLabels, supportHref } from './supportData'
import { closeTicket, dateTime, listTickets, type Ticket } from './tickets'
import { TicketThread } from './TicketThread'

function TicketRow({ ticket, onClosed }: { ticket: Ticket; onClosed: () => void }) {
  const { number, subject, status, created_at } = ticket
  const [asking, setAsking] = useState(false)
  const [closing, setClosing] = useState(false)
  const [error, setError] = useState('')

  async function close() {
    if (closing) return
    setClosing(true)
    const problem = await closeTicket(number)
    setClosing(false)
    setError(problem)
    if (!problem) onClosed()
  }

  return (
    <li>
      <details className="ticket">
        <summary>
          <span className="ticket-title">
            <strong>{subject}</strong>
            <span>{number} · {dateTime.format(new Date(created_at))}</span>
          </span>
          <span className="ticket-status" data-status={status}>{statusLabels[status]}</span>
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <div className="ticket-body">
          <TicketThread ticket={ticket} />
          {status !== 'closed' && (
            <div className="ticket-actions">
              {asking ? (
                <>
                  <p>{copy.confirm}</p>
                  <button key="yes" type="button" data-primary="true" autoFocus aria-disabled={closing} onClick={close}>{closing ? copy.closing : copy.yes}</button>
                  <button key="no" type="button" onClick={() => setAsking(false)}>{copy.no}</button>
                </>
              ) : <button key="close" type="button" onClick={() => setAsking(true)}>{copy.close}</button>}
            </div>
          )}
          <p className="ticket-error" role="alert">{error}</p>
        </div>
      </details>
    </li>
  )
}

/** Tickets sent with the signed-in user's email, also those sent before signing in. */
export function MyTickets() {
  const [result, setResult] = useState<Awaited<ReturnType<typeof listTickets>>>()
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let current = true
    listTickets().then((loaded) => { if (current) setResult(loaded) })
    return () => { current = false }
  }, [])

  function markClosed(number: string) {
    setNotice(`${number} ${copy.closed}`)
    setResult((previous) => previous && 'tickets' in previous
      ? { tickets: previous.tickets.map((ticket) => ticket.number === number ? { ...ticket, status: 'closed' } : ticket) }
      : previous)
  }

  if (!result) return <p className="support-intro" role="status">{copy.loading}</p>
  if ('error' in result) return <p className="support-intro" role="alert">{result.error}</p>
  if (result.tickets.length === 0) return <p className="support-intro">{copy.empty} <Link to={supportHref}>{copy.create}</Link></p>

  return (
    <>
      <p className="ticket-notice" role="status">{notice}</p>
      <ul className="ticket-list">
        {result.tickets.map((ticket) => <TicketRow key={ticket.number} ticket={ticket} onClosed={() => markClosed(ticket.number)} />)}
      </ul>
    </>
  )
}
