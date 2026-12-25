import { FaApple, FaGithub, FaWindows } from 'react-icons/fa'
import { FcGoogle, FcLinux } from 'react-icons/fc'
import { AppleColorIcon, TerminalColorIcon, TerminalIcon } from './OsIcons'

export type AuthMode = 'sign-in' | 'sign-up'

export const minPasswordLength = 8

export const authCopy = {
  'sign-in': {
    title: 'Welcome back',
    description: 'Sign in to your Shellter workspace.',
    action: 'Sign in',
    switchPrompt: 'No account?',
    switchLabel: 'Create account',
    switchHref: '/sign-up',
  },
  'sign-up': {
    title: 'Create your account',
    description: 'Get started with your Shellter workspace.',
    action: 'Create account',
    switchPrompt: 'Have an account?',
    switchLabel: 'Sign in',
    switchHref: '/sign-in',
  },
} as const

export const socialProviders = [
  { name: 'Google', icon: FcGoogle },
  { name: 'GitHub', icon: FaGithub },
] as const

/**
 * Tile positions in CloudOrbit's 450 x 330 scene; strings run from `stringTop` to the tile.
 * `glow` is the halo color while the tile shows its brand colors.
 */
export const orbitTiles = [
  { id: 'windows', icon: FaWindows, colorIcon: FaWindows, glow: '#0078d4', x: 28, y: 202, stringTop: 179 },
  { id: 'apple', icon: FaApple, colorIcon: AppleColorIcon, glow: '#f5821f', x: 141, y: 205, stringTop: 164 },
  { id: 'linux', icon: FcLinux, colorIcon: FcLinux, glow: '#f4cb5a', x: 256, y: 227, stringTop: 164 },
  { id: 'terminal', icon: TerminalIcon, colorIcon: TerminalColorIcon, glow: '#4ade80', x: 353, y: 187, stringTop: 96 },
] as const
