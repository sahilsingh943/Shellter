import { useId, useState, type CSSProperties } from 'react'
import { sizes } from '../HowItWorks/howItWorksData'
import { shellCopy } from './aboutData'
import { shellChambers } from './shellChambers'

/** Chambers in use for each hardware size; the last size fills the shell. */
const chambersPerSize = [16, 23, shellChambers.length]

export function GrowingShell() {
  const id = useId()
  const [sizeIndex, setSizeIndex] = useState(1)
  const { label: size, cpu, ram } = sizes[sizeIndex]
  const filled = chambersPerSize[sizeIndex]

  return (
    <section className="about-section about-shell" aria-labelledby={id}>
      <div>
        <h2 id={id}>{shellCopy.heading}</h2>
        {shellCopy.paragraphs.map((text) => <p key={text}>{text}</p>)}
        <div className="about-sizes" role="group" aria-label={shellCopy.prompt}>
          {sizes.map(({ label }, index) => (
            <button key={label} type="button" aria-pressed={index === sizeIndex} onClick={() => setSizeIndex(index)}>{label}</button>
          ))}
        </div>
        <p className="about-size" role="status"><span className="sr-only">{size}: </span><strong>{cpu} CPU, {ram} GB RAM</strong></p>
        <p className="about-note">{shellCopy.note}</p>
      </div>
      <svg className="about-shell-drawing" viewBox="-190 -240 440 420" aria-hidden="true">
        {shellChambers.map((path, index) => (
          <path
            key={path}
            d={path}
            data-filled={index < filled}
            style={{ '--chamber': index / shellChambers.length, '--order': Math.max(0, index - chambersPerSize[0]) } as CSSProperties}
          />
        ))}
      </svg>
    </section>
  )
}
