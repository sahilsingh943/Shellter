import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react'
import { AppIcon } from '../ShellStore/AppIcon'
import { apps, type StoreApp } from '../ShellStore/storeData'
import { appIds } from './windowsData'

/** How far from the pointer, in px, an icon still grows. */
const reach = 130

function TaskbarApp({ app, pointerX }: { app: StoreApp, pointerX: MotionValue<number> }) {
  const ref = useRef<HTMLLIElement>(null)
  const size = useTransform(pointerX, (x) => {
    const box = ref.current?.getBoundingClientRect()
    if (!box) return 1
    return 1 + 0.4 * Math.max(0, 1 - Math.abs(x - box.left - box.width / 2) / reach)
  })
  const scale = useSpring(size, { stiffness: 320, damping: 26, mass: 0.4 })

  return (
    <li ref={ref}>
      <motion.span style={{ scale, originY: 1 }}><AppIcon app={app} /></motion.span>
      {app.name}
    </li>
  )
}

/** Icons grow towards the pointer. Idea from macOS Dock: https://21st.dev/@ssychui/components/macos-dock */
export function AppTaskbar() {
  const reducedMotion = useReducedMotion()
  const pointerX = useMotionValue(-Infinity)

  return (
    <ul
      className="windows-taskbar"
      onPointerMove={({ clientX, pointerType }) => { if (pointerType === 'mouse' && !reducedMotion) pointerX.set(clientX) }}
      onPointerLeave={() => pointerX.set(-Infinity)}
    >
      {apps.filter(({ id }) => appIds.includes(id)).map((app) => <TaskbarApp key={app.id} app={app} pointerX={pointerX} />)}
    </ul>
  )
}
