import type { DemoApp } from './demoData'

export function DemoIcon({ app: { icon: Icon, color }, size }: { app: DemoApp, size: number }) {
  return <span className="wdemo-icon" style={{ width: size, height: size, background: color }} aria-hidden="true"><Icon size={size * 0.58} strokeWidth={1.8} /></span>
}
