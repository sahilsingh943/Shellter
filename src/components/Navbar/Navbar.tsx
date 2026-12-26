import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { Link, NavLink } from 'react-router-dom'
import { useSession } from '../ShellStore/useSession'
import { Brand } from './Brand'
import { ProductDropdown } from './ProductDropdown'
import { navigationItems, type DropdownId } from './navbarData'
import './Navbar.css'

interface OpenDropdown {
  id: DropdownId
  pinned: boolean
}

const desktopHover = '(width >= 1280px) and (hover: hover)'

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<OpenDropdown | null>(null)
  const { signedIn } = useSession()
  const [mobileOpen, setMobileOpen] = useState(false)
  const id = useId()
  const navRef = useRef<HTMLElement>(null)
  const menuGroups = useRef<Partial<Record<DropdownId, HTMLDivElement>>>({})
  const menuButtons = useRef<Partial<Record<DropdownId, HTMLButtonElement>>>({})
  const mobileButton = useRef<HTMLButtonElement>(null)

  function closeNavigation() {
    setOpenMenu(null)
    setMobileOpen(false)
  }

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!(event.target instanceof Node)) return

      if (!navRef.current?.contains(event.target)) {
        setOpenMenu(null)
        setMobileOpen(false)
      } else if (openMenu && !menuGroups.current[openMenu.id]?.contains(event.target)) {
        setOpenMenu(null)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return

      if (openMenu) {
        event.preventDefault()
        setOpenMenu(null)
        menuButtons.current[openMenu.id]?.focus()
      } else if (mobileOpen) {
        event.preventDefault()
        setMobileOpen(false)
        mobileButton.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [openMenu, mobileOpen])

  function openOnHover(menuId: DropdownId, pointerType: string) {
    if (pointerType === 'mouse' && window.matchMedia(desktopHover).matches) {
      setOpenMenu((current) => current?.id === menuId ? current : { id: menuId, pinned: false })
    }
  }

  function closeOnLeave(menuId: DropdownId, group: HTMLDivElement) {
    // A keyboard user may still be navigating a panel originally opened by hover.
    if (group.querySelector('.navbar-dropdown-bridge')?.contains(document.activeElement)) return

    setOpenMenu((current) => current?.id === menuId && !current.pinned ? null : current)
  }

  function toggleMenu(menuId: DropdownId) {
    setOpenMenu((current) => current?.id === menuId && current.pinned ? null : { id: menuId, pinned: true })
  }

  return (
    <header className="shelter-header">
      <nav className="shelter-navbar" ref={navRef} aria-label="Main navigation">
        <Brand onClick={closeNavigation} />
        <button
          ref={mobileButton}
          className="navbar-mobile-toggle"
          type="button"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileOpen}
          aria-controls={`${id}-navigation`}
          onClick={() => {
            setOpenMenu(null)
            setMobileOpen((current) => !current)
          }}
        >
          {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
        <div className={`navbar-content${mobileOpen ? ' is-mobile-open' : ''}`} id={`${id}-navigation`}>
          <div className="navbar-navigation" data-menu-open={Boolean(openMenu)}>
            {navigationItems.map((item) => {
              if ('href' in item) {
                if (item.built) {
                  return <NavLink className="navbar-link" to={item.href} key={item.href} onClick={closeNavigation}>{item.label}</NavLink>
                }
                return <a className="navbar-link" href={item.href} key={item.href} onClick={closeNavigation}>{item.label}</a>
              }

              const panelId = `${id}-${item.id}`
              const isOpen = openMenu?.id === item.id
              return (
                <div
                  className="navbar-menu-group"
                  data-open={isOpen}
                  key={item.id}
                  ref={(element) => { menuGroups.current[item.id] = element ?? undefined }}
                  onPointerEnter={(event) => openOnHover(item.id, event.pointerType)}
                  onPointerLeave={(event) => closeOnLeave(item.id, event.currentTarget)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenMenu((current) => current?.id === item.id ? null : current)
                    }
                  }}
                >
                  <button
                    type="button"
                    ref={(element) => { menuButtons.current[item.id] = element ?? undefined }}
                    className="navbar-link navbar-dropdown-toggle"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleMenu(item.id)}
                  >
                    {item.label}
                    <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
                  </button>
                  <ProductDropdown id={panelId} menu={item} open={isOpen} onNavigate={closeNavigation} />
                </div>
              )
            })}
          </div>
          <div className="navbar-actions">
            <a className="navbar-link navbar-github" href="https://github.com/" target="_blank" rel="noreferrer">
              <FaGithub size={18} aria-hidden="true" />
              GitHub
            </a>
            <Link className="navbar-link" to={signedIn ? '/dashboard' : '/sign-in'} onClick={closeNavigation}>{signedIn ? 'Dashboard' : 'Sign In'}</Link>
            <Link className="navbar-button navbar-button-primary" to="/sign-up" onClick={closeNavigation}>Get Early Access</Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
