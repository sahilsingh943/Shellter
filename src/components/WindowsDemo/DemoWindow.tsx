import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { Copy, Minus, Square, X } from 'lucide-react'
import { motion } from 'motion/react'
import { easeOutQuint } from '../Hero/heroData'
import { appById, type DemoWindowState, type WindowMode } from './demoData'

interface DemoWindowProps {
  state: DemoWindowState
  active: boolean
  onFocus: () => void
  onChange: (changes: Partial<DemoWindowState>) => void
  onClose: () => void
  /** Where the window would land if it were let go now. */
  onPreview: (mode: WindowMode | null) => void
  children: ReactNode
}

/** Below this width every window fills the desktop, as in the container query in the CSS. */
const smallDesk = 640
const smallest = { width: 280, height: 220 }

export function DemoWindow({ state, active, onFocus, onChange, onClose, onPreview, children }: DemoWindowProps) {
  const { app, x, y, width, height, mode, minimized, z } = state
  const { name, icon: Icon } = appById(app)
  const ref = useRef<HTMLElement>(null)
  const drag = useRef<{ kind: 'move' | 'resize', x: number, y: number, startX: number, startY: number, moved: boolean, target: WindowMode | null } | null>(null)
  const [moving, setMoving] = useState(false)

  useEffect(() => {
    const element = ref.current
    // Take focus only from inside the desktop, so the page does not grab it while loading.
    if (!active || !element || element.contains(document.activeElement) || !element.parentElement?.parentElement?.contains(document.activeElement)) return
    const field = matchMedia('(pointer: coarse)').matches ? null : element.querySelector<HTMLElement>('[data-autofocus]')
    ;(field ?? element).focus({ preventScroll: true })
  }, [active])

  function start(kind: 'move' | 'resize', event: PointerEvent<HTMLElement>) {
    const desk = ref.current!.parentElement!
    if (event.button !== 0 || desk.clientWidth < smallDesk || (event.target as Element).closest('button')) return
    const box = ref.current!.getBoundingClientRect()
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      kind,
      // Keeps the pointer at the same place on the title bar when a large window shrinks back.
      x: kind === 'resize' ? box.left : (event.clientX - box.left) / box.width * (mode === 'normal' ? box.width : width),
      y: kind === 'resize' ? box.top : event.clientY - box.top,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
      target: null,
    }
  }

  function move({ clientX, clientY }: PointerEvent) {
    const current = drag.current
    if (!current || (!current.moved && Math.hypot(clientX - current.startX, clientY - current.startY) < 4)) return
    current.moved = true
    setMoving(true)
    if (current.kind === 'resize') {
      onChange({ width: Math.max(smallest.width, clientX - current.x), height: Math.max(smallest.height, clientY - current.y) })
      return
    }
    const desk = ref.current!.parentElement!.getBoundingClientRect()
    const left = clientX - desk.left
    const top = clientY - desk.top
    onChange({
      mode: 'normal',
      x: Math.min(desk.width - 100, Math.max(120 - width, left - current.x)),
      y: Math.min(desk.height - 40, Math.max(0, top - current.y)),
    })
    current.target = left < 24 ? 'left' : left > desk.width - 24 ? 'right' : top < 8 ? 'full' : null
    onPreview(current.target)
  }

  function end(event: PointerEvent) {
    const target = event.type === 'pointerup' ? drag.current?.target : null
    drag.current = null
    setMoving(false)
    onPreview(null)
    if (target) onChange({ mode: target })
  }

  const toggleFull = () => onChange({ mode: mode === 'full' ? 'normal' : 'full' })

  return (
    <motion.section
      ref={ref}
      className="wdemo-window"
      role="dialog"
      aria-label={name}
      tabIndex={-1}
      inert={minimized}
      data-app={app}
      data-active={active}
      data-mode={mode}
      data-moving={moving}
      style={{ '--x': `${x}px`, '--y': `${y}px`, '--width': `${width}px`, '--height': `${height}px`, zIndex: z } as CSSProperties}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={minimized
        ? { opacity: 0, scale: 0.6, y: 220 }
        : { opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.28, ease: easeOutQuint }}
      onPointerDownCapture={onFocus}
      onFocusCapture={onFocus}
    >
      <header
        onPointerDown={(event) => start('move', event)}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onDoubleClick={({ target }) => { if (!(target as Element).closest('button')) toggleFull() }}
      >
        <Icon size={15} aria-hidden="true" />
        <span>{name}</span>
        <button type="button" aria-label={`Minimize ${name}`} onClick={() => onChange({ minimized: true })}><Minus size={15} aria-hidden="true" /></button>
        <button type="button" className="wdemo-maximize" aria-label={`${mode === 'full' ? 'Restore' : 'Maximize'} ${name}`} onClick={toggleFull}>
          {mode === 'full' ? <Copy size={13} aria-hidden="true" /> : <Square size={12} aria-hidden="true" />}
        </button>
        <button type="button" className="wdemo-close" aria-label={`Close ${name}`} onClick={onClose}><X size={16} aria-hidden="true" /></button>
      </header>
      <div className="wdemo-content">{children}</div>
      {mode === 'normal' && (
        <span className="wdemo-corner" aria-hidden="true" onPointerDown={(event) => start('resize', event)} onPointerMove={move} onPointerUp={end} onPointerCancel={end} />
      )}
    </motion.section>
  )
}
