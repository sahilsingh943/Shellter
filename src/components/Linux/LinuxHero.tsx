import { useEffect, useId, useState, type CSSProperties } from 'react'
import { InstallButton } from '../OsPage'
import { distros } from './distros'
import { FileCard } from './FileCard'
import { linuxCopy as copy, linuxInstall } from './linuxData'

/** Easiest first. */
const files = distros.toReversed()

/** A fan of files, one for each distribution; the chosen one is opened below. */
export function LinuxHero() {
  const id = useId()
  const [active, setActive] = useState(0)
  const [spread, setSpread] = useState(false)
  const { name, line, features, year, updates, command, tint, color, screen: Screen } = files[active]

  useEffect(() => {
    const frame = requestAnimationFrame(() => setSpread(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section className="linux-hero" aria-labelledby={id} style={{ '--tint': tint, '--tone': color } as CSSProperties}>
      <h1 id={id}>{copy.title}<span>{copy.tagline}</span></h1>
      <p className="ospage-intro">{copy.description}</p>
      <div className="linux-fan" role="radiogroup" aria-label={copy.choose} data-spread={spread}>
        {files.map((distro, index) => (
          <label key={distro.name} style={{ '--place': index - (files.length - 1) / 2, '--index': index } as CSSProperties}>
            <input type="radio" className="sr-only" name={`${id}-distro`} checked={index === active} onChange={() => setActive(index)} />
            <FileCard type={distro.format} color={distro.color} logo={distro.logo} />
            <span className="linux-fan-name">{distro.short}</span>
          </label>
        ))}
      </div>
      <article key={name} className="linux-open">
        <div className="linux-screen"><Screen /></div>
        <div className="linux-about">
          <h2>{name}</h2>
          <p>{line}</p>
          <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <dl>
            <div><dt>{copy.since}</dt><dd>{year}</dd></div>
            <div><dt>{copy.updates}</dt><dd>{updates}</dd></div>
            <div><dt>{copy.command}</dt><dd><code>{command}</code></dd></div>
          </dl>
          <InstallButton version={files[active]} texts={linuxInstall} />
        </div>
      </article>
    </section>
  )
}
