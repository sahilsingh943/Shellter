import { useEffect, useId, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { LayoutGroup, motion, MotionConfig, useReducedMotion } from 'motion/react'
import { ImageStream } from '../ImageStream'
import { easeOutQuint, headline, heroCopy, layoutSpring } from './heroData'
import { PlatformBadge } from './PlatformBadge'
import { streamCards } from './streamCards'
import './Hero.css'

export interface HeroProps {
  onPrimaryClick?: () => void
  onSecondaryClick?: () => void
}

const stagger = 0.09
const revealed = { opacity: 1, y: 0, filter: 'blur(0px)' }
const headingText = headline.flat().map(({ text }) => text).join(' ')

export function Hero({ onPrimaryClick, onSecondaryClick }: HeroProps) {
  const id = useId()
  const reduced = Boolean(useReducedMotion())
  const [visibleRows, setVisibleRows] = useState(0)

  useEffect(() => {
    if (reduced) return
    const timers = headline.map((_, row) => window.setTimeout(
      () => setVisibleRows(row + 1), (4.5 + row * 1.4) * stagger * 1000,
    ))
    return () => timers.forEach(window.clearTimeout)
  }, [reduced])

  function entrance(order: number, heading = false) {
    return {
      initial: reduced ? false as const : { opacity: 0, y: heading ? 10 : 8, filter: heading ? 'blur(6px)' : 'blur(5px)' },
      animate: revealed,
      transition: reduced ? { duration: 0 } : {
        duration: heading ? 0.56 : 0.6, delay: order * stagger, ease: easeOutQuint,
      },
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="shelter-hero" aria-labelledby={id}>
        <h1 id={id} aria-label={headingText}>
          {headline.map((parts, row) => {
            const showBadges = reduced || row < visibleRows
            return (
              <LayoutGroup id={`${id}-row-${row}`} key={row}>
                <motion.span className="hero-line" {...entrance(row, true)}>
                  {parts.map(({ platform, text, delay = 0 }) => (
                    <span
                      key={text}
                      className="hero-word"
                      data-reserve={Boolean(platform && !showBadges)}
                    >
                      {platform && showBadges && (
                        <PlatformBadge platform={platform} reducedMotion={reduced} delay={delay} />
                      )}
                      <motion.span layout={reduced ? false : 'position'} transition={{ layout: layoutSpring }}>
                        {text}
                      </motion.span>
                    </span>
                  ))}
                </motion.span>
              </LayoutGroup>
            )
          })}
        </h1>
        <motion.div
          className="hero-stream"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduced ? { duration: 0 } : { duration: 1, delay: 0.3, ease: easeOutQuint }}
        >
          <ImageStream cards={streamCards} label={heroCopy.stream} />
        </motion.div>
        <div className="hero-copy">
          <motion.p className="hero-description" {...entrance(3.1)}>{heroCopy.description}</motion.p>
          <motion.div className="hero-actions" {...entrance(3.8)}>
            <button className="hero-primary" type="button" disabled={!onPrimaryClick} onClick={onPrimaryClick}>
              {heroCopy.primaryAction}
            </button>
            <button className="hero-secondary" type="button" disabled={!onSecondaryClick} onClick={onSecondaryClick}>
              {heroCopy.secondaryAction}
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
