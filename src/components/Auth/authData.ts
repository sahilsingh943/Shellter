import { FaApple, FaGithub, FaWindows } from 'react-icons/fa'
import { FcGoogle, FcLinux } from 'react-icons/fc'
import { AppleColorIcon, TerminalColorIcon, TerminalIcon } from './OsIcons'

export type AuthMode = 'sign-in' | 'sign-up' | 'forgot-password' | 'reset-password'

export const minPasswordLength = 8

/** Wait before an email can be sent again, in milliseconds. Supabase itself refuses anything under a minute. */
export const resendDelay = 3 * 60 * 1000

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
  'forgot-password': {
    title: 'Forgot your password?',
    description: 'Enter your email and we will send you a link to set a new one.',
    action: 'Send reset link',
    switchPrompt: 'Remembered it?',
    switchLabel: 'Sign in',
    switchHref: '/sign-in',
  },
  'reset-password': {
    title: 'Set a new password',
    description: 'You will use it the next time you sign in.',
    action: 'Save password',
    switchPrompt: 'Link not working?',
    switchLabel: 'Send a new one',
    switchHref: '/forgot-password',
  },
} as const

export const socialProviders = [
  { id: 'google', name: 'Google', icon: FcGoogle },
  { id: 'github', name: 'GitHub', icon: FaGithub },
] as const

export type SocialProvider = (typeof socialProviders)[number]

/** Shown in place of the form once an email is on its way. Supabase does not say whether the address has an account, so the text has to fit both cases. */
export const emailSentCopy = {
  title: 'Check your email',
  'sign-up': {
    description: 'Open the link we sent to this address to confirm your account:',
    hint: 'No email after a few minutes? Check your spam folder. If you already have an account, sign in instead.',
  },
  'forgot-password': {
    description: 'If this address has an account, we sent it a link to reset your password:',
    hint: 'No email after a few minutes? Check your spam folder.',
  },
  resend: 'Send again',
  resendWait: 'Send again in',
  resent: 'Sent again. Use the link in the newest email.',
  back: 'Use a different email',
} as const

export const linkErrors = {
  signIn: 'That link or sign in did not work. Try again.',
  reset: 'This link has expired or was already used. Send a new one below.',
}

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
