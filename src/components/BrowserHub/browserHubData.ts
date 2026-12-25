import { Cloud } from 'lucide-react'
import { FaApple, FaLinux, FaWindows } from 'react-icons/fa'
import { LinuxPhoto, MacPhoto, ShelterScreen, WindowsPhoto } from './OsScreens'

export const slideInterval = 4000

export const environments = [
  { id: 'windows', label: 'Windows', icon: FaWindows, screen: WindowsPhoto },
  { id: 'mac', label: 'macOS', icon: FaApple, screen: MacPhoto },
  { id: 'linux', label: 'Linux', icon: FaLinux, screen: LinuxPhoto },
  { id: 'shelter', label: 'Shellter', icon: Cloud, screen: ShelterScreen },
] as const
