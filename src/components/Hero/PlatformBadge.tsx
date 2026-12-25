import { useEffect, useRef, useState } from 'react'
import { animate, motion } from 'motion/react'
import { growBadge } from './badgeGrowth'
import { easeOutQuint, layoutSpring, type Platform } from './heroData'
import { HeroIcon } from './HeroIcons'
import { platformVariants } from './platformVariants'

interface PlatformBadgeProps {
  platform: Platform
  reducedMotion: boolean
  delay: number
}

const growSpring = { type: 'spring', stiffness: 260, damping: 28, mass: 0.8 } as const

export function PlatformBadge({ platform, reducedMotion, delay }: PlatformBadgeProps) {
  const badge = useRef<HTMLSpanElement>(null)
  const strip = useRef<HTMLSpanElement>(null)
  const width = useRef(0)
  const [open, setOpen] = useState(false)
  const group = platformVariants[platform]

  useEffect(() => {
    const element = badge.current
    if (!element || !strip.current || (!open && !width.current)) return
    const target = open ? strip.current.offsetWidth / parseFloat(getComputedStyle(element).fontSize) : 0
    const growing = animate(width.current, target, {
      ...(reducedMotion ? { duration: 0 } : growSpring),
      onUpdate: (value) => {
        width.current = value
        growBadge(element, value)
      },
    })
    return () => growing.stop()
  }, [open, reducedMotion])

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !badge.current?.contains(event.target)) setOpen(false)
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <motion.span
      ref={badge}
      aria-hidden={group ? undefined : true}
      className={`hero-badge hero-badge--${platform}`}
      data-open={open}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.42, filter: 'blur(6px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={reducedMotion ? { duration: 0 } : {
        opacity: { duration: 0.36, delay, ease: easeOutQuint },
        scale: { ...layoutSpring, delay },
        filter: { duration: 0.38, delay, ease: easeOutQuint },
      }}
      whileHover={reducedMotion || group ? undefined : {
        scale: 1.08, y: -1,
        transition: { type: 'spring', stiffness: 420, damping: 32, mass: 0.6 },
      }}
    >
      {group ? (
        <button
          type="button"
          className="hero-badge-trigger"
          aria-label={`${group.name}: ${group.variants.map(({ label }) => label).join(', ')}`}
          onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOpen(true) }}
          onPointerLeave={(event) => { if (event.pointerType === 'mouse') setOpen(false) }}
          onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setOpen(true) }}
          onBlur={() => setOpen(false)}
          onClick={(event) => {
            // A mouse already opened it by hovering; touch and keyboard toggle.
            if ((event.nativeEvent as PointerEvent).pointerType !== 'mouse') setOpen((current) => !current)
          }}
        >
          <span className="hero-badge-logo"><HeroIcon platform={platform} /></span>
          <span className="hero-badge-window" aria-hidden="true">
            <span className="hero-badge-strip" ref={strip}>
              {group.variants.map(({ label, icon: Icon, mark, background }) => (
                <span className="hero-variant" key={label} data-label={label} style={{ background }}>
                  {Icon && <Icon />}
                  {mark && <span className="hero-variant-mark">{mark}</span>}
                </span>
              ))}
            </span>
          </span>
        </button>
      ) : <HeroIcon platform={platform} />}
    </motion.span>
  )
}
