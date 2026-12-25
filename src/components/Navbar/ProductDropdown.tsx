import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { DropdownConfig } from './navbarData'

interface ProductDropdownProps {
  id: string
  menu: DropdownConfig
  open: boolean
  onNavigate: () => void
}

export function ProductDropdown({ id, menu, open, onNavigate }: ProductDropdownProps) {
  return (
    <div className="navbar-dropdown-bridge" id={id} inert={!open}>
      <div className="navbar-dropdown-content">
        <div className="navbar-dropdown-panel" data-columns={menu.columns}>
          {menu.links.map(({ label, href, description, icon: Icon, colorIcon: ColorIcon = Icon, glow, glowText, built }) => {
            const props = {
              className: 'navbar-dropdown-link',
              style: { '--link-glow': glow, '--link-glow-text': glowText } as CSSProperties,
              onClick: onNavigate,
            }
            const content = (
              <>
                <span className="navbar-dropdown-title">
                  <span className="navbar-dropdown-icon" aria-hidden="true"><Icon /><ColorIcon /></span>
                  {label}
                </span>
                <span className="navbar-dropdown-description">{description}</span>
              </>
            )
            return built ? <Link key={href} to={href} {...props}>{content}</Link> : <a key={href} href={href} {...props}>{content}</a>
          })}
        </div>
      </div>
    </div>
  )
}
