import type { PointerEvent } from 'react'

/** Ticks grow as the pointer comes near, after @amitgajare2's Proximity Sidebar on 21st.dev; own code. */
function growTicks({ currentTarget, clientY, type }: PointerEvent<HTMLElement>) {
  for (const link of currentTarget.querySelectorAll<HTMLElement>('li a')) {
    const { top, height } = link.getBoundingClientRect()
    const near = type === 'pointerleave' ? 0 : Math.max(0, 1 - Math.abs(clientY - top - height / 2) / 90)
    link.style.setProperty('--near', near.toFixed(2))
  }
}

export const rail = { onPointerMove: growTicks, onPointerLeave: growTicks }
