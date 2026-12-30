import type { CSSProperties } from 'react'
import { groups } from './docsData'
import type { Guide } from './guides'

export const toneOf = ({ group }: Guide) => ({ '--tone': groups.find(({ id }) => id === group)!.tone }) as CSSProperties
