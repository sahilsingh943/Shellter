import { useId, useRef, useState } from 'react'
import { AppWindow, LayoutGrid, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import { signOut, type User } from '../Auth/useSession'
import { avatarFor } from './avatars'
import { UserAvatar } from './UserAvatar'

/**
 * Uses the browser's own popover, which closes on Escape and outside clicks and gives focus back.
 * Layout after Popover by shaban: https://21st.dev/@shaban/components/popover
 */
export function AccountMenu({ user }: { user: User }) {
  const id = useId()
  const menu = useRef<HTMLDivElement>(null)
  const [error, setError] = useState('')
  const avatar = <UserAvatar avatar={avatarFor(user.id)} />
  const close = () => menu.current?.hidePopover()

  return (
    <>
      <button className="account-button" type="button" popoverTarget={id} aria-label={`Account of ${user.name}`}>{avatar}</button>
      <div ref={menu} id={id} className="account-menu" popover="auto">
        <div className="account-header">
          {avatar}
          <div>
            <p className="account-name">{user.name}</p>
            {user.email !== user.name && <p className="account-email">{user.email}</p>}
          </div>
        </div>
        <div className="account-links">
          <Link to="/dashboard" onClick={close}><AppWindow size={16} aria-hidden="true" />Dashboard</Link>
          <Link to="/shell-store?tab=my-apps" onClick={close}><LayoutGrid size={16} aria-hidden="true" />My Apps</Link>
        </div>
        <div className="account-footer">
          <button type="button" onClick={async () => setError(await signOut())}><LogOut size={16} aria-hidden="true" />Sign out</button>
          <p className="account-error" role="alert">{error}</p>
        </div>
      </div>
    </>
  )
}
