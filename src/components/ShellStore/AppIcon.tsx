import type { CSSProperties } from 'react'
import type { StoreApp } from './storeData'

export function AppIcon({ app: { icon: Icon, color } }: { app: StoreApp }) {
  return (
    <span className="store-icon" style={{ '--app-color': color } as CSSProperties} aria-hidden="true">
      <Icon />
    </span>
  )
}
