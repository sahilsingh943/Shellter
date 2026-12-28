import type { ComponentType } from 'react'
import type { Demo } from '../Sandbox'

export interface OsVersion {
  name: string
  /** Label where the full name does not fit. */
  short: string
  year: number
  /** Colors the page behind it. */
  tint: string
  screen: ComponentType
  line: string
  features: readonly string[]
  /** Year the maker's regular updates ended, or `true` when the maker names no year; left out while they are active. */
  ended?: number | true
  /** The maker's own download page. Left out when the maker no longer offers the file. */
  download?: string
}

export interface Era {
  label: string
  /** Years are inclusive, and the eras together cover every version. */
  from: number
  to: number
}

export interface InstallCopy {
  download: string
  downloadDetail: string
  noDownload: string
  noDownloadDetail: string
}

/** What the parts shared by all systems need. */
export interface OsDetailsContent {
  /** Oldest first. */
  versions: readonly OsVersion[]
  questions: readonly { question: string; answer: string }[]
  apps: string
  legal: string
}

export interface OsPageContent extends OsDetailsContent {
  eras: readonly Era[]
  demo: Demo
  install: InstallCopy
  pageTitle: string
  title: string
  description: string
  timeline: string
  support: string
}

/** Matches the order of `sizes` in howItWorksData. */
export const sizeUses = ['Browsing, email and documents', 'Coding, photo editing and many tabs', 'Video, 3D and large projects'] as const

/** Ids from the Shell Store catalog. */
export const appIds: readonly string[] = ['libreoffice', 'vscodium', 'blender', 'gimp', 'obs-studio', 'audacity', 'firefox', 'steam']

export const osPageCopy = {
  compare: { title: 'Which one do you need?', eras: 'Years' },
  sizes: { title: 'As strong as the job', description: 'Pick a size when you create your desktop. These are examples, not final plans.' },
  apps: { title: 'Bring your apps', action: 'Open the Shell Store' },
  questions: 'Good questions',
  install: {
    action: 'Install',
    close: 'Close',
    cloud: 'Install in Shellter Cloud',
    cloudDetail: 'Create a desktop with this version. This is a preview for now: you see a picture of it, not a running system.',
  },
}
