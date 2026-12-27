import { supportCopy } from './supportData'
import { dateTime, type Ticket } from './tickets'

/** What the visitor wrote and every answer to it. */
export function TicketThread({ ticket: { subject, message, status, replies } }: { ticket: Ticket }) {
  return (
    <>
      <div className="paper-entry">
        <h3>{supportCopy.youWrote}</h3>
        <p><strong>{subject}</strong></p>
        <p>{message}</p>
      </div>
      {replies.map((reply, index) => (
        <div className="paper-entry" key={index}>
          <h3>{supportCopy.support}<time dateTime={reply.created_at}>{dateTime.format(new Date(reply.created_at))}</time></h3>
          <p>{reply.message}</p>
        </div>
      ))}
      {replies.length === 0 && status !== 'closed' && <p className="paper-entry">{supportCopy.noReply}</p>}
    </>
  )
}
