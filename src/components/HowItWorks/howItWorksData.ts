import { FaApple, FaLinux, FaWindows } from 'react-icons/fa'
import { LinuxScreen, MacScreen, WindowsScreen } from '../BrowserHub/OsScreens'

export const systems = [
  { label: 'Windows', icon: FaWindows, screen: WindowsScreen },
  { label: 'macOS', icon: FaApple, screen: MacScreen },
  { label: 'Linux', icon: FaLinux, screen: LinuxScreen },
] as const

/** Example sizes for the demo, not final plans. */
export const sizes = [
  { label: 'Light', cpu: 4, ram: 8 },
  { label: 'Standard', cpu: 8, ram: 16 },
  { label: 'Power', cpu: 16, ram: 32 },
] as const

export const howItWorksCopy = {
  heading: 'From browser tab to desktop in three steps',
  description: 'Try it here: pick a system and a size, and watch your desktop change.',
  system: { title: 'Pick a system', description: 'Start with the operating system you need today.' },
  size: { title: 'Choose your hardware', description: 'Match the power to the work you do.' },
  open: { title: 'Open it in your browser', description: 'Your desktop runs in the cloud and appears in a tab.' },
}
