import { motion, useReducedMotion } from 'motion/react'
import macSmall from '../../assets/images/hero/macos-480.webp'
import macLarge from '../../assets/images/hero/macos-1200.webp'
import windowsSmall from '../../assets/images/hero/windows-480.webp'
import windowsLarge from '../../assets/images/hero/windows-1200.webp'

import macReference from '../../assets/images/hero/macos-reference.webp'
import windowsReference from '../../assets/images/hero/windows-reference.webp'

const desktops = {
  macos: {
    small: macSmall, large: macLarge, reference: macReference,
    alt: 'macOS desktop preview.',
  },
  windows: {
    small: windowsSmall, large: windowsLarge, reference: windowsReference,
    alt: 'Windows 11 desktop preview.',
  },
}

export function DesktopPreview({ platform }: { platform: keyof typeof desktops }) {
  const { small, large, reference, alt } = desktops[platform]
  const reducedMotion = useReducedMotion()

  return (
    <div className={`hero-preview hero-preview--${platform}`}>
      <motion.div
        className="hero-preview-frame"
        initial={false}
        animate={{ '--hover-progress': 0 }}
        whileHover={reducedMotion ? undefined : { '--hover-progress': 1 }}
        transition={{ type: 'spring', stiffness: 190, damping: 25, mass: 0.85 }}
      >
        <picture>
          <source media="(min-width: 1100px)" srcSet={reference} />
          <img
            className="block h-full w-full object-cover"
            src={large}
            srcSet={`${small} 480w, ${large} 1200w`}
            sizes="(min-width: 768px) 350px, (min-width: 560px) 45vw, min(86vw, 370px)"
            width={1200}
            height={675}
            decoding="async"
            draggable={false}
            alt={alt}
          />
        </picture>
      </motion.div>
    </div>
  )
}
