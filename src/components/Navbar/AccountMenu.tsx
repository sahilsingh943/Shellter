import { useId, useRef, useState } from 'react'
import { LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import { signOut, type User } from '../Auth/useSession'
import { avatarFor } from './avatars'
import { accountGroups, switchAccount } from './navbarData'
import { UserAvatar } from './UserAvatar'

function Option({ option: { label, icon: Icon, href }, onOpen }: { option: typeof switchAccount; onOpen: () => void }) {
  const content = <><Icon size={16} aria-hidden="true" />{label}</>
  if (href) return <Link className="account-option" to={href} onClick={onOpen}>{content}</Link>
  return <button className="account-option" type="button" disabled>{content}<span className="account-soon">Soon</span></button>
}

/**
 * Uses the browser's own popover, which closes on Escape and outside clicks and gives focus back.
 * Layout after User Dropdown by aymanch-03: https://21st.dev/@aymanch-03/components/user-dropdown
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
        <div className="account-main">
          <div className="account-header">
            {avatar}
            <div>
              <p className="account-name">{user.name}</p>
              {user.email !== user.name && <p className="account-email">{user.email}</p>}
            </div>
            <span className="account-online">Online</span>
          </div>
          {accountGroups.map((group) => (
            <div key={group[0].label} className="account-group">
              {group.map((option) => <Option key={option.label} option={option} onOpen={close} />)}
            </div>
          ))}
        </div>
        <div className="account-group">
          <Option option={switchAccount} onOpen={close} />
          <button className="account-option" type="button" onClick={async () => setError(await signOut())}><LogOut size={16} aria-hidden="true" />Log out</button>
          <p className="account-error" role="alert">{error}</p>
        </div>
      </div>
    </>
  )
}
