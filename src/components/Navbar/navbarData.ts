import { AppWindow, Cpu, ShoppingBag } from 'lucide-react'

export interface NavigationLink {
  label: string
  href: string
  /** The page exists, so it can be linked. */
  built?: true
}

/** shortcut: Compute opens the landing page's hardware picker until `/infra/compute` exists. */
export const navbarTabs = [
  { label: 'Compute', href: '/#how-it-works', icon: Cpu, color: '#b98cf7' },
  { label: 'Shell Store', href: '/shell-store', icon: ShoppingBag, color: '#45d483' },
  { label: 'Playground', href: '/dashboard', icon: AppWindow, color: '#ff9447' },
] as const
