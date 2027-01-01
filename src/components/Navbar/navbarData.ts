import type { IconType } from 'react-icons'
import {
  PiAppWindowDuotone,
  PiBellDuotone,
  PiCpuDuotone,
  PiDownloadSimpleDuotone,
  PiGearSixDuotone,
  PiGiftDuotone,
  PiQuestionDuotone,
  PiSmileyDuotone,
  PiSparkleDuotone,
  PiSquaresFourDuotone,
  PiStarDuotone,
  PiStorefrontDuotone,
  PiSunDuotone,
  PiUserCircleDuotone,
  PiUserDuotone,
  PiUsersThreeDuotone,
} from 'react-icons/pi'

export interface NavigationLink {
  label: string
  href: string
  /** The page exists, so it can be linked. */
  built?: true
}

/** shortcut: Compute opens the landing page's hardware picker until `/infra/compute` exists. */
export const navbarTabs = [
  { label: 'Compute', href: '/#how-it-works', icon: PiCpuDuotone, color: '#b98cf7' },
  { label: 'Shell Store', href: '/shell-store', icon: PiStorefrontDuotone, color: '#45d483' },
  { label: 'Playground', href: '/dashboard', icon: PiAppWindowDuotone, color: '#ff9447' },
] as const

interface AccountOption {
  label: string
  icon: IconType
  /** Left out until the page exists; the option then shows "Soon". */
  href?: string
}

export const accountGroups: readonly (readonly AccountOption[])[] = [
  [{ label: 'Update status', icon: PiSmileyDuotone }],
  [
    { label: 'Dashboard', icon: PiAppWindowDuotone, href: '/dashboard' },
    { label: 'My Apps', icon: PiSquaresFourDuotone, href: '/shell-store?tab=my-apps' },
  ],
  [
    { label: 'Your profile', icon: PiUserCircleDuotone },
    { label: 'Appearance', icon: PiSunDuotone },
    { label: 'Settings', icon: PiGearSixDuotone },
  ],
  [
    { label: 'Upgrade to Pro', icon: PiStarDuotone },
    { label: 'Referrals', icon: PiGiftDuotone },
  ],
  [
    { label: 'Download app', icon: PiDownloadSimpleDuotone },
    { label: 'What’s new?', icon: PiSparkleDuotone },
    { label: 'Get help?', icon: PiQuestionDuotone, href: '/help/support-ticket' },
  ],
]

export const accountTabs = [
  { id: 'profile', label: 'Profile', icon: PiUserDuotone },
  { id: 'notifications', label: 'Notifications', icon: PiBellDuotone },
] as const

export type AccountTab = (typeof accountTabs)[number]['id']

export const switchAccount: AccountOption = { label: 'Switch account', icon: PiUsersThreeDuotone }
