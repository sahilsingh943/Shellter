import type { ComponentType } from 'react'
import { PiHouseDuotone, PiLightningDuotone } from 'react-icons/pi'
import { FaChrome, FaEdge, FaFirefoxBrowser, FaSafari, FaWindows } from 'react-icons/fa'
import { SiArchlinux, SiBrave, SiDebian, SiFedora, SiKalilinux, SiUbuntu } from 'react-icons/si'
import type { Platform } from './heroData'
import { WindowsElevenIcon, WindowsSevenIcon } from './WindowsIcons'

interface PlatformVariant {
  label: string
  background: string
  icon?: ComponentType
  /** Version number, shown after the icon when both are set. */
  mark?: string
}

interface VariantGroup {
  /** Read out by screen readers before the list of labels. */
  name: string
  variants: readonly PlatformVariant[]
}

/** Shown when a headline logo is hovered. The macOS colors only hint at each release's wallpaper. */
export const platformVariants: Partial<Record<Platform, VariantGroup>> = {
  windows: {
    name: 'Windows versions',
    variants: [
      { label: 'Windows 7', mark: '7', icon: WindowsSevenIcon, background: 'radial-gradient(circle at 50% 40%, #3f9fdc, #0b3f7d)' },
      { label: 'Windows 8', mark: '8', icon: FaWindows, background: '#5b2d91' },
      { label: 'Windows 10', mark: '10', icon: FaWindows, background: 'linear-gradient(135deg, #0a2a5e, #0078d4)' },
      { label: 'Windows 11', mark: '11', icon: WindowsElevenIcon, background: 'linear-gradient(135deg, #1f8fff, #0a55c4)' },
    ],
  },
  mac: {
    name: 'macOS versions',
    variants: [
      { label: 'Ventura', mark: '13', background: 'linear-gradient(135deg, #f7a23b, #d9480f 60%, #3558b8)' },
      { label: 'Sonoma', mark: '14', background: 'linear-gradient(160deg, #3f7fc9, #4c8a3f 65%, #7a5a1e)' },
      { label: 'Sequoia', mark: '15', background: 'linear-gradient(135deg, #1c7fb0, #5b4bc4 55%, #b8412f)' },
      { label: 'Tahoe', mark: '26', background: 'linear-gradient(160deg, #3d9be0, #123f8f)' },
    ],
  },
  linux: {
    name: 'Linux distributions',
    variants: [
      { label: 'Ubuntu', icon: SiUbuntu, background: '#e95420' },
      { label: 'Debian', icon: SiDebian, background: '#a81d33' },
      { label: 'Fedora', icon: SiFedora, background: '#294172' },
      { label: 'Arch', icon: SiArchlinux, background: '#1793d1' },
      { label: 'Kali', icon: SiKalilinux, background: '#22252b' },
    ],
  },
  shelter: {
    name: 'Shellter editions',
    variants: [
      { label: 'Home', icon: PiHouseDuotone, background: 'linear-gradient(135deg, #7b96ff, #5263ff)' },
      { label: 'Pro', icon: PiLightningDuotone, background: 'linear-gradient(135deg, #3a3f5c, #101218)' },
    ],
  },
  browser: {
    name: 'Browsers',
    variants: [
      { label: 'Chrome', icon: FaChrome, background: '#1a73e8' },
      { label: 'Safari', icon: FaSafari, background: 'linear-gradient(180deg, #1ec8fb, #1d6ff2)' },
      { label: 'Firefox', icon: FaFirefoxBrowser, background: 'linear-gradient(135deg, #ff9a1f, #e3364f)' },
      { label: 'Edge', icon: FaEdge, background: 'linear-gradient(135deg, #0c59a4, #2bb39a)' },
      { label: 'Brave', icon: SiBrave, background: '#fb542b' },
    ],
  },
}
