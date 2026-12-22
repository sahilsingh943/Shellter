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
          {menu.links.map(({ label, href, description, icon: Icon }) => (
            <a className="navbar-dropdown-link" href={href} key={href} onClick={onNavigate}>
              <span className="navbar-dropdown-title">
                <Icon size={16} aria-hidden="true" />
                {label}
              </span>
              <span className="navbar-dropdown-description">{description}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
