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
    { text: 'Shelter OS', platform: 'shelter', delay: 0.08 },
  ],
  [{ text: 'directly in your' }, { text: 'browser.', platform: 'browser' }],
]

export const heroCopy = {
  description: 'Shelter brings your computer to the cloud. Choose your operating system, customize your hardware, and access your workspace from any device, anywhere.',
  primaryAction: 'Get Early Access',
  secondaryAction: 'Explore Shelter',
}

export const layoutSpring = { type: 'spring', stiffness: 260, damping: 32, mass: 0.85 } as const
export const easeOutQuint = [0.16, 1, 0.3, 1] as const
