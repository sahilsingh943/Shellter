import { Link } from 'react-router-dom'
import { notifications } from './notifications'

const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })

interface NotificationListProps {
  unread: readonly string[]
  onRead: (ids: readonly string[]) => void
  onOpen: () => void
}

export function NotificationList({ unread, onRead, onOpen }: NotificationListProps) {
  return (
    <>
      <div className="notification-bar">
        <p role="status">{unread.length ? `${unread.length} unread` : 'You are all caught up'}</p>
        {/* Stays in place when nothing is left, so keyboard focus is not lost. */}
        <button type="button" aria-disabled={!unread.length} onClick={() => onRead(unread)}>Mark all as read</button>
      </div>
      <ul className="notification-list">
        {notifications.map(({ id, title, text, date, href }) => (
          <li key={id}>
            <Link to={href} data-unread={unread.includes(id)} onClick={() => { onRead([id]); onOpen() }}>
              <span className="notification-title">{title}{unread.includes(id) && <span className="sr-only"> (unread)</span>}</span>
              <span className="notification-text">{text}</span>
              <time dateTime={date}>{day.format(new Date(date))}</time>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
