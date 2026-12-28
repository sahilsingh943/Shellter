import { useId } from 'react'
import { motion, type MotionStyle } from 'motion/react'
import type { OsVersion } from './osPageData'
import { Rocket } from './Rocket'
import type { useRocket } from './useRocket'

/** One stop per version; the rocket flies along the line between them. */
export function RocketTimeline({ rocket, versions, legend }: { rocket: ReturnType<typeof useRocket>; versions: readonly OsVersion[]; legend: string }) {
  const id = useId()

  return (
    <fieldset className="ospage-timeline">
      <legend>{legend}</legend>
      <div ref={rocket.stops} className="ospage-stops">
        <motion.div data-flying={rocket.flying} data-back={rocket.back} style={{ '--reached': rocket.flight, '--thrust': rocket.thrust } as MotionStyle}>
          {versions.map(({ name, short, year }, index) => (
            <label key={name} data-reached={index <= rocket.passed}>
              <input type="radio" name={`${id}-version`} value={name} aria-label={`${name.endsWith(short) ? name : `${name} ${short}`}, ${year}`} checked={index === rocket.active} onChange={() => rocket.pick(index)} />
              <span className="ospage-dot" aria-hidden="true" />
              <strong>{short}</strong>
              <span>{year}</span>
            </label>
          ))}
          <Rocket />
        </motion.div>
      </div>
    </fieldset>
  )
}
