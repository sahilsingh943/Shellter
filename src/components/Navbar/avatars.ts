export interface Avatar {
  skin: string
  /** Color of the hair, scarf, turban or beanie. */
  top: string
  style: 'short' | 'long' | 'bun' | 'curly' | 'scarf' | 'turban' | 'beanie'
  shirt: string
  beard?: string
  glasses?: true
}

export const avatars: readonly Avatar[] = [
  { skin: '#f0bd98', top: '#33272a', style: 'short', shirt: '#3f7fd6' },
  { skin: '#eab58d', top: '#d79a86', style: 'scarf', shirt: '#e0b04a' },
  { skin: '#7a4a31', top: '#5d6aa0', style: 'beanie', shirt: '#3b8a5c', beard: '#241a18' },
  { skin: '#dfa67c', top: '#3b3e47', style: 'scarf', shirt: '#ead9b5', glasses: true },
  { skin: '#c98a5e', top: '#e58a2e', style: 'turban', shirt: '#4a4f63', beard: '#2b2220' },
  { skin: '#8a5638', top: '#2a1d1b', style: 'curly', shirt: '#e2697c' },
  { skin: '#f3c6a5', top: '#a8562f', style: 'long', shirt: '#5aa99a' },
  { skin: '#d79c70', top: '#2c2325', style: 'bun', shirt: '#8d6fd1', glasses: true },
  { skin: '#f0bf9d', top: '#c98f45', style: 'short', shirt: '#d9604a', beard: '#b87c38', glasses: true },
  { skin: '#b9784e', top: '#231b1c', style: 'long', shirt: '#eab43e' },
]

/** Looks random from one account to the next, but stays the same for each. */
export function avatarFor(userId: string) {
  const sum = [...userId].reduce((total, character) => (total * 31 + character.charCodeAt(0)) % 100_003, 0)
  return avatars[sum % avatars.length]
}
