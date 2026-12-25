import { Blocks, Gauge, House, KeyRound, MessageSquareText, Zap } from 'lucide-react'
import { FaApple, FaLinux, FaWindows } from 'react-icons/fa'

export const aboutCopy = {
  title: 'Every system you need, in one browser tab',
  description: 'Your system runs in the Shellter cloud, and only the picture travels to your browser. Your own device just has to show it.',
}

export const flowCopy = {
  summary: 'Windows, macOS, Linux, Shellter Home and Shellter Pro run in the Shellter cloud and open in your browser.',
  hub: 'Shellter cloud',
  output: 'Your browser',
}

/** `tail` and `head` color the pulse; they are the menu hover colors, lightened for the dark panel. */
export const flowSystems = [
  { label: 'Windows', icon: FaWindows, curvature: 70, tail: '#0078d4', head: '#5cb8ff' },
  { label: 'macOS', icon: FaApple, curvature: 35, tail: '#f5821f', head: '#ffc08a' },
  { label: 'Linux', icon: FaLinux, curvature: 0, tail: '#f4cb5a', head: '#ffe9ad' },
  { label: 'Shellter Home', icon: House, curvature: -35, tail: '#5263ff', head: '#a9b8ff' },
  { label: 'Shellter Pro', icon: Zap, curvature: -70, tail: '#5263ff', head: '#a9b8ff' },
] as const

export const startCopy = {
  heading: 'From sign-up to your own Windows desktop',
  description: 'Five steps, using Windows as the example. macOS, Linux and Shellter work the same way.',
  note: 'Shellter is still in development, so this is how it will work. Accounts open first, and desktops follow.',
}

/** `color` tints the pin, the number and the inside of the card. */
export const startSteps = [
  { id: 'account', color: '#c2570c', title: 'Create your account', description: 'Add your name, email and a password. That is your key to Shellter.' },
  { id: 'system', color: '#0078d4', title: 'Choose Windows', description: 'Pick it from the list of systems. You can add another one later.' },
  { id: 'size', color: '#5263ff', title: 'Choose your power', description: 'Light for email and notes, more for video, code and games.' },
  { id: 'open', color: '#1d7d84', title: 'Open it in your browser', description: 'Windows starts in a tab. There is nothing to install on your device.' },
  { id: 'return', color: '#c2570c', title: 'Carry on from any device', description: 'Sign in somewhere else and your desktop is as you left it.' },
] as const

export type StartStepId = (typeof startSteps)[number]['id']

export const manifesto = {
  heading: 'Why Shellter exists',
  text: 'A computer should not be a box you carry, repair and replace. It should be a place you open. We are building Shellter so your system, your power and your files can stay in one place, and any screen with a browser can be the door.',
}

export const changesCopy = {
  heading: 'What changes for you',
  before: 'Today',
  after: 'With Shellter',
}

export const changes = [
  {
    need: 'You need another system',
    before: 'Buy a second machine, or split your disk and restart to switch.',
    after: 'Open it in another tab, next to the one you already use.',
  },
  {
    need: 'You need more power',
    before: 'Replace a laptop that still works.',
    after: 'Pick a larger size and keep the laptop.',
  },
  {
    need: 'You change devices',
    before: 'Install your apps and move your files again.',
    after: 'Sign in and find the same desktop waiting.',
  },
] as const

export const shellCopy = {
  heading: 'A home that grows with you',
  paragraphs: [
    'Our logo is a shell. The animal inside one never moves out. When it needs more room, it builds a larger chamber and carries on.',
    'We want your computer to work the same way. Start small, add power when the work grows, and stay in the same place.',
  ],
  prompt: 'Choose a size',
  note: 'Example sizes, not final plans.',
}

export const principlesHeading = 'What we stand by'

export const principles = [
  {
    icon: Blocks,
    title: 'You choose the system',
    description: 'Windows, macOS, Linux or our own. The work decides which one you open, not the machine on your desk.',
  },
  {
    icon: Gauge,
    title: 'Power follows the work',
    description: 'Light for notes and email, heavy for video and code. You should not pay for a workstation to write a letter.',
  },
  {
    icon: KeyRound,
    title: 'Your work stays yours',
    description: 'Each workspace belongs to one person. We are designing Shellter to keep them apart from the start.',
  },
  {
    icon: MessageSquareText,
    title: 'We say what is real',
    description: 'If something is not ready, this site says so. You will not find made-up numbers or customers here.',
  },
] as const

export const progressCopy = {
  heading: 'Where we are today',
  description: 'Shellter is in development. This is the order we are building it in.',
}

export const progress = [
  { stage: 'In progress', active: true, title: 'The website and the first screens', description: 'What you are looking at now, with previews of each desktop.' },
  { stage: 'Next', active: false, title: 'Accounts and early access', description: 'A way to join, sign in and hear from us.' },
  { stage: 'Later', active: false, title: 'Desktops in your browser', description: 'Windows, macOS, Linux, Shellter Home and Shellter Pro, each with a choice of hardware.' },
] as const

export const closingCopy = {
  heading: 'Your next computer is a place, not a box',
  description: 'Join early and help shape it.',
  action: 'Get Early Access',
}
