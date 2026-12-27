import {
  AppWindow,
  Bell,
  CircleQuestionMark,
  CircleUserRound,
  Cpu,
  Download,
  Gift,
  LayoutGrid,
  Settings,
  ShoppingBag,
  Smile,
  Sparkles,
  Star,
  Sun,
  UserRound,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'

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

interface AccountOption {
  label: string
  icon: LucideIcon
  /** Left out until the page exists; the option then shows "Soon". */
  href?: string
}

export const accountGroups: readonly (readonly AccountOption[])[] = [
  [{ label: 'Update status', icon: Smile }],
  [
    { label: 'Dashboard', icon: AppWindow, href: '/dashboard' },
    { label: 'My Apps', icon: LayoutGrid, href: '/shell-store?tab=my-apps' },
  ],
  [
    { label: 'Your profile', icon: CircleUserRound },
    { label: 'Appearance', icon: Sun },
    { label: 'Settings', icon: Settings },
  ],
  [
    { label: 'Upgrade to Pro', icon: Star },
    { label: 'Referrals', icon: Gift },
  ],
  [
    { label: 'Download app', icon: Download },
    { label: 'What’s new?', icon: Sparkles },
    { label: 'Get help?', icon: CircleQuestionMark, href: '/help/support-ticket' },
  ],
]

export const accountTabs = [
  { id: 'profile', label: 'Profile', icon: UserRound },
  { id: 'notifications', label: 'Notifications', icon: Bell },
] as const

export type AccountTab = (typeof accountTabs)[number]['id']

export const switchAccount: AccountOption = { label: 'Switch account', icon: UsersRound }
