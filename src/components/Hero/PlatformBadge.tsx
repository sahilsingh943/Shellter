import { motion } from 'motion/react'
import { easeOutQuint, layoutSpring, type Platform } from './heroData'
import { HeroIcon } from './HeroIcons'

interface PlatformBadgeProps {
  platform: Platform
  reducedMotion: boolean
  delay: number
}

export function PlatformBadge({ platform, reducedMotion, delay }: PlatformBadgeProps) {
  return (
    <motion.span
      aria-hidden="true"
      className={`hero-badge hero-badge--${platform}`}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.42, filter: 'blur(6px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={reducedMotion ? { duration: 0 } : {
        opacity: { duration: 0.36, delay, ease: easeOutQuint },
        scale: { ...layoutSpring, delay },
        filter: { duration: 0.38, delay, ease: easeOutQuint },
      }}
      whileHover={reducedMotion ? undefined : {
        scale: 1.08, y: -1,
        transition: { type: 'spring', stiffness: 420, damping: 32, mass: 0.6 },
      }}
    >
      <HeroIcon platform={platform} />
    </motion.span>
  )
}
