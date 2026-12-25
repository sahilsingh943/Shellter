import { Cpu, Globe, HardDrive, House, LifeBuoy, Shield, Ticket, BookOpen, Zap } from 'lucide-react'
import { FaApple, FaLinux, FaWindows } from 'react-icons/fa'
import { FcLinux } from 'react-icons/fc'
import type { ComponentType } from 'react'
import type { IconType } from 'react-icons'
import { AppleColorIcon } from '../Auth/OsIcons'

export interface NavigationLink {
  label: string
  href: string
  /** The page exists, so the navbar can open it without a reload. */
  built?: true
}

export type DropdownId = 'operating-system' | 'infra' | 'help'

export interface DropdownLink extends NavigationLink {
  description: string
  icon: IconType
  /** Shown on hover when the brand icon has more than one color. */
  colorIcon?: ComponentType
  /** Hover color; the Shellter color when left out. */
  glow?: string
  /** Hover text color, for a `glow` too light to read as text. */
  glowText?: string
}

export interface DropdownConfig {
  id: DropdownId
  label: string
  columns: 1 | 2
  links: readonly DropdownLink[]
}

export const navigationItems: readonly (NavigationLink | DropdownConfig)[] = [
  {
    id: 'operating-system',
    label: 'Operating System',
    columns: 2,
    links: [
      {
        label: 'Windows',
        href: '/operating-systems/windows',
        description: 'Explore Windows cloud desktops.',
        icon: FaWindows,
        glow: '#0078d4',
      },
      {
        label: 'Mac',
        href: '/operating-systems/mac',
        description: 'Discover the macOS cloud experience.',
        icon: FaApple,
        colorIcon: AppleColorIcon,
        glow: '#f5821f',
        glowText: '#a8480a',
      },
      {
        label: 'Linux',
        href: '/operating-systems/linux',
        description: 'Explore flexible Linux environments.',
        icon: FaLinux,
        colorIcon: FcLinux,
        glow: '#f4cb5a',
        glowText: '#8a6100',
      },
      {
        label: 'Shellter Home',
        href: '/products/home',
        description: 'Essential cloud computing for everyday use.',
        icon: House,
      },
      {
        label: 'Shellter Pro',
        href: '/products/pro',
        description: 'Advanced computing for demanding workloads.',
        icon: Zap,
      },
      {
        label: 'Help & Support',
        href: '/help',
        description: 'Get assistance with your cloud workspace.',
        icon: LifeBuoy,
      },
    ],
  },
  { label: 'Shell Store', href: '/shell-store', built: true },
  {
    id: 'infra',
    label: 'Infra',
    columns: 2,
    links: [
      {
        label: 'Compute',
        href: '/infra/compute',
        description: 'Explore CPU, RAM, and GPU configurations.',
        icon: Cpu,
      },
      {
        label: 'Cloud Storage',
        href: '/infra/storage',
        description: 'Discover persistent storage and backup options.',
        icon: HardDrive,
      },
      {
        label: 'Global Regions',
        href: '/infra/regions',
        built: true,
        description: 'Choose where your desktop runs.',
        icon: Globe,
      },
      {
        label: 'Security',
        href: '/infra/security',
        description: 'Learn about workspace isolation and data protection.',
        icon: Shield,
      },
    ],
  },
  { label: 'About', href: '/about', built: true },
  { label: 'Blog', href: '/blog' },
  { label: 'Page', href: '/page' },
  {
    id: 'help',
    label: 'Help',
    columns: 1,
    links: [
      {
        label: 'Raise a Support Ticket',
        href: '/help/support-ticket',
        description: 'Get assistance from our support team.',
        icon: Ticket,
      },
      {
        label: 'Documentation',
        href: '/docs',
        description: 'Explore guides and technical resources.',
        icon: BookOpen,
      },
    ],
  },
]
