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
  description: 'Pick a system and a size below, and the preview follows. The sizes are examples while we build.',
  system: { title: 'Pick a system', description: 'Start with the one you need today. You can keep more than one.' },
  size: { title: 'Choose your hardware', description: 'Light is enough for email and browsing. Power is for video, 3D and large projects.' },
  open: { title: 'Open it in your browser', description: 'The heavy work happens in the cloud, so an old laptop is enough.' },
}
