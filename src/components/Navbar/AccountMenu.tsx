import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { PiSignOutDuotone } from 'react-icons/pi'
import { Link } from 'react-router-dom'
import { signOut, type User } from '../Auth/useSession'
import { avatarFor } from './avatars'
import { accountGroups, accountTabs, switchAccount, type AccountTab } from './navbarData'
import { NotificationList } from './NotificationList'
import { useNotifications } from './notifications'
import { UserAvatar } from './UserAvatar'

function Option({ option: { label, icon: Icon, href }, onOpen }: { option: typeof switchAccount; onOpen: () => void }) {
  const content = <><Icon size={18} aria-hidden="true" />{label}</>
  if (href) return <Link className="account-option" to={href} onClick={onOpen}>{content}</Link>
  return <button className="account-option" type="button" disabled>{content}<span className="account-soon">Soon</span></button>
}

/**
 * Uses the browser's own popover, which closes on Escape and outside clicks and gives focus back.
 * Layout after User Dropdown by aymanch-03: https://21st.dev/@aymanch-03/components/user-dropdown
 * and the pill Tabs by ReUI: https://21st.dev/@sean0205/components/tabs/pill
 */
export function AccountMenu({ user }: { user: User }) {
  const id = useId()
  const menu = useRef<HTMLDivElement>(null)
  const [error, setError] = useState('')
  const [tab, setTab] = useState<AccountTab>('profile')
  const { unread, markRead } = useNotifications(user.id)
  const avatar = <UserAvatar avatar={avatarFor(user.id)} />
  const close = () => menu.current?.hidePopover()

  function moveTab(event: KeyboardEvent) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    // With two tabs, both arrows lead to the other one.
    const next = tab === 'profile' ? 'notifications' : 'profile'
    setTab(next)
    document.getElementById(`${id}-${next}`)?.focus()
  }

  return (
    <>
      <button className="account-button" type="button" popoverTarget={id} aria-label={`Account of ${user.name}${unread.length ? `, ${unread.length} unread notifications` : ''}`}>
        {avatar}
        {unread.length > 0 && <span className="account-dot" />}
      </button>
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
          <div className="account-tabs" role="tablist" aria-label="Account" data-tab={tab} onKeyDown={moveTab}>
            {accountTabs.map(({ id: name, label, icon: Icon }) => (
              <button key={name} id={`${id}-${name}`} type="button" role="tab" aria-selected={tab === name} aria-controls={`${id}-panel`} tabIndex={tab === name ? 0 : -1} onClick={() => setTab(name)}>
                <Icon size={18} aria-hidden="true" />
                {label}
                {name === 'notifications' && unread.length > 0 && <span className="account-count">{unread.length}</span>}
              </button>
            ))}
          </div>
          <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${tab}`}>
            {tab === 'notifications' ? <NotificationList unread={unread} onRead={markRead} onOpen={close} /> : accountGroups.map((group) => (
              <div key={group[0].label} className="account-group">
                {group.map((option) => <Option key={option.label} option={option} onOpen={close} />)}
              </div>
            ))}
          </div>
        </div>
        <div className="account-group">
          <Option option={switchAccount} onOpen={close} />
          <button className="account-option" type="button" onClick={async () => setError(await signOut())}><PiSignOutDuotone size={18} aria-hidden="true" />Log out</button>
          <p className="account-error" role="alert">{error}</p>
        </div>
      </div>
    </>
  )
}
