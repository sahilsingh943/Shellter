export type Platform = 'windows' | 'mac' | 'linux' | 'shelter' | 'browser'

interface HeadlinePart {
  text: string
  delay?: number
  platform?: Platform
}

export const headline: readonly (readonly HeadlinePart[])[] = [
  [{ text: 'Run' }, { text: 'Windows,', platform: 'windows' }],
  [
    { text: 'macOS,', platform: 'mac' },
    { text: 'Linux', platform: 'linux', delay: 0.04 },
    { text: 'or' },
    { text: 'Shellter OS', platform: 'shelter', delay: 0.08 },
  ],
  [{ text: 'directly in your' }, { text: 'browser.', platform: 'browser' }],
]

export const heroCopy = {
  description: 'Shellter brings your computer to the cloud. Choose your operating system, customize your hardware, and access your workspace from any device, anywhere.',
  stream: 'Windows, macOS, Linux, Android and Shellter screens moving out from the center of the page.',
  primaryAction: 'Get Early Access',
  secondaryAction: 'Explore Shellter',
}

export const layoutSpring = { type: 'spring', stiffness: 260, damping: 32, mass: 0.85 } as const
export const easeOutQuint = [0.16, 1, 0.3, 1] as const
