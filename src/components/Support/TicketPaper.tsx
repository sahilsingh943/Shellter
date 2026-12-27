import { Check } from 'lucide-react'
import { statusLabels, supportCopy, ticketSteps } from './supportData'
import { dateTime, type Ticket } from './tickets'
import { TicketThread } from './TicketThread'

const barWidths = [1.3, 2.6, 1.3, 3.2, 0, 2]

function Barcode({ number }: { number: string }) {
  const seed = [...number].reduce((sum, character) => (sum * 31 + character.charCodeAt(0)) % 9973, 7)
  return (
    <svg className="paper-barcode" viewBox="0 0 220 34" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 55 }, (_, index) => (
        <rect key={index} x={index * 4} width={barWidths[(index * 13 + seed + ((index * index) % 7)) % barWidths.length]} height="34" />
      ))}
    </svg>
  )
}

export function TicketPaper({ ticket }: { ticket: Ticket }) {
  const { number, status, created_at } = ticket
  const reached = ticketSteps.indexOf(status)

  return (
    <div className="paper">
      <div className="paper-head">
        <img src="/icons/shelter.svg" width={32} height={32} alt="" />
        <p>Shellter</p>
        <p>{dateTime.format(new Date(created_at))}</p>
      </div>
      <p className="paper-number">{number}</p>
      <ol className="paper-steps">
        {ticketSteps.map((step, index) => (
          <li key={step} data-reached={index <= reached} aria-current={index === reached ? 'step' : undefined}>
            <span>{index <= reached && <Check size={11} strokeWidth={3} aria-hidden="true" />}</span>
            {statusLabels[step]}
          </li>
        ))}
      </ol>
      <TicketThread ticket={ticket} />
      <Barcode number={number} />
      <p className="paper-end">{supportCopy.keep}</p>
    </div>
  )
}
