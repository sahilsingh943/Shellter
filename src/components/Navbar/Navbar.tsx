import { Link, useLocation } from 'react-router-dom'
import { useSession } from '../Auth/useSession'
import { AccountMenu } from './AccountMenu'
import { Brand } from './Brand'
import { navbarTabs } from './navbarData'
import './Navbar.css'

/** One curved side of the notch; CSS mirrors the second one. */
function NotchSide() {
  return (
    <svg className="navbar-notch-side" viewBox="0 0 48 54" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0C26 0 20 54 48 54V0Z" />
    </svg>
  )
}

export function Navbar() {
  const { user } = useSession()
  const { pathname } = useLocation()

  return (
    <header className="shelter-header">
      <nav className="shelter-navbar" aria-label="Main navigation">
        <Brand />
        <div className="navbar-notch">
          <NotchSide />
          <ul className="navbar-tabs">
            {navbarTabs.map(({ label, href, icon: Icon, color }) => (
              <li key={href}>
                <Link className="navbar-tab" to={href} aria-current={pathname === href ? 'page' : undefined}>
                  <span className="navbar-tab-icon" style={{ background: color }}><Icon size={14} strokeWidth={2.2} aria-hidden="true" /></span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <NotchSide />
        </div>
        <div className="navbar-actions">
          {user ? (
            <AccountMenu key={user.id} user={user} />
          ) : (
            <>
              <Link className="navbar-link" to="/sign-in">Log in</Link>
              <Link className="navbar-button" to="/sign-up">Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
