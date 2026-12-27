import type { ComponentType } from 'react'
import { FaApple, FaLinux, FaWindows } from 'react-icons/fa'
import { LinuxScreen, MacScreen, ShelterScreen, Windows10Screen, Windows7Screen, Windows8Screen, WindowsScreen } from '../BrowserHub/OsScreens'
import { platformVariants } from '../Hero/platformVariants'
import { ShellterMark } from './ShellterMark'

/** The hero's versions of one system. `name` is stored with the request; the database accepts only the names in supabase/migrations. */
function versionsOf(platform: 'windows' | 'mac' | 'linux' | 'shelter', prefix = '') {
  const { name, variants } = platformVariants[platform]!
  return { title: name, versions: variants.map((variant) => ({ ...variant, name: prefix + variant.label })) }
}

const windows = versionsOf('windows')
const mac = versionsOf('mac', 'macOS ')

/** Versions with a picture of their own; the others show their system's. */
export const versionScreens: Readonly<Record<string, ComponentType>> = {
  'Windows 10': Windows10Screen,
  'Windows 8': Windows8Screen,
  'Windows 7': Windows7Screen,
}

/** `id` is stored with the request; the database accepts only these four. The first version is preselected, so the newest comes first. */
export const systems = [
  { id: 'windows', label: 'Windows', icon: FaWindows, screen: WindowsScreen, ...windows, versions: windows.versions.toReversed() },
  { id: 'macos', label: 'macOS', icon: FaApple, screen: MacScreen, ...mac, versions: mac.versions.toReversed() },
  { id: 'linux', label: 'Linux', icon: FaLinux, screen: LinuxScreen, ...versionsOf('linux') },
  { id: 'shellter', label: 'Shellter OS', icon: ShellterMark, screen: ShelterScreen, ...versionsOf('shelter', 'Shellter ') },
] as const

export type SystemId = (typeof systems)[number]['id']

/** The database refuses anything longer. */
export const maxLength = { name: 100, email: 254, purpose: 500 }

export const earlyAccessCopy = {
  title: 'Request early access',
  description: 'Shellter opens to a small group first. Tell us what you want to run, and we will email you when your request is approved.',
  system: 'What do you want to run first?',
  purpose: 'What will you use it for?',
  purposePlaceholder: 'Coding, design, testing an app...',
  optional: 'Optional',
  action: 'Request access',
  sending: 'Sending...',
  note: 'We use your email only to answer this request.',
  sentTitle: 'Request received',
  sentDescription: 'Thank you. A confirmation is on its way, and we will write again when your request is approved:',
  sentAction: 'Back to Home',
  error: 'Your request could not be sent. Try again in a few minutes.',
}

export const passCopy = {
  title: 'Early access',
  placeholder: 'Your name',
  system: 'System',
  date: 'Date',
  status: 'Status',
  draft: 'Not sent',
  sent: 'Requested',
}
