import { Cloud, Globe } from 'lucide-react'
import { FaApple, FaLinux, FaWindows } from 'react-icons/fa'
import type { Platform } from './heroData'

const icons = {
  windows: FaWindows,
  mac: FaApple,
  linux: FaLinux,
  shelter: Cloud,
  browser: Globe,
}

export function HeroIcon({ platform }: { platform: Platform }) {
  const Icon = icons[platform]
  return <Icon aria-hidden="true" focusable="false" />
}
