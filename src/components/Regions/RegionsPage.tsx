import { useEffect, useId, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { sizes } from '../HowItWorks/howItWorksData'
import { Navbar } from '../Navbar'
import { Flag } from './Flag'
import { distanceKm, estimateDelay, visitorPlace } from './geo'
import { RegionMap } from './RegionMap'
import { areas, baseRate, regions, regionsCopy, type AreaId, type Region } from './regionsData'
import './Regions.css'

export function RegionsPage() {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const [params, setParams] = useSearchParams()
  const [visitor] = useState(visitorPlace)
  const [area, setArea] = useState<AreaId | null>(null)
  const [hovered, setHovered] = useState<Region | null>(null)
  const [size, setSize] = useState<(typeof sizes)[number]>(sizes[1])

  const distance = (region: Region) => visitor ? distanceKm(visitor, region) : 0
  const sorted = [...regions].sort((a, b) => distance(a) - distance(b))
  const closest = visitor ? sorted[0] : null
  const selected = regions.find((region) => region.id === params.get('region')) ?? sorted[0]
  const hourly = (region: Region) => size.cpu * baseRate * region.rate
  const extra = Math.round((selected.rate - 1) * 100)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Global Regions | Shellter'
    window.scrollTo(0, 0)
    // Route changes drop focus; move it to the new page for keyboard and screen reader users.
    heading.current?.focus({ preventScroll: true })
    return () => { document.title = previousTitle }
  }, [])

  /** The region lives in the address, so a choice can be shared. */
  function select(region: Region) {
    setParams({ region: region.id }, { replace: true })
  }

  return (
    <>
      <Navbar />
      <main className="regions" aria-labelledby={id}>
        <h1 ref={heading} id={id} tabIndex={-1}>{regionsCopy.title}</h1>
        <p className="regions-intro">{regionsCopy.description}</p>

        <div className="regions-areas" role="group" aria-label="Part of the world">
          <button type="button" aria-pressed={!area} onClick={() => setArea(null)}>World</button>
          {areas.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === area} onClick={() => setArea(item.id)}>{item.label}</button>
          ))}
        </div>

        <div className="regions-stage">
          <RegionMap area={area} selected={selected} hovered={hovered} visitor={visitor} onHover={setHovered} onSelect={select} />

          <section className="region-card" aria-labelledby={`${id}-selected`}>
            <div role="status">
              <Flag country={selected.country} className="region-flag" />
              <h2 id={`${id}-selected`}>{selected.city}</h2>
              <p>{selected.country} <code>{selected.id}</code></p>
            </div>
            {closest && (selected === closest
              ? <p className="region-tag">{regionsCopy.closest}</p>
              : <button type="button" className="region-closest" onClick={() => { select(closest); setArea(null) }}>{regionsCopy.useClosest}</button>)}

            <fieldset className="region-sizes">
              <legend>{regionsCopy.size}</legend>
              {sizes.map((item) => (
                <button key={item.label} type="button" aria-pressed={item === size} onClick={() => setSize(item)}>{item.label}</button>
              ))}
            </fieldset>

            <dl>
              <div>
                <dt>{regionsCopy.price}</dt>
                <dd><strong>${hourly(selected).toFixed(2)}</strong> per hour</dd>
                <dd className="region-detail">{size.cpu} CPU, {size.ram} GB RAM. {extra ? `${extra}% above the lowest region.` : 'The lowest of all regions.'}</dd>
              </div>
              {visitor && (
                <div>
                  <dt>{regionsCopy.delay}</dt>
                  <dd><strong>{estimateDelay(distance(selected))}</strong> ms</dd>
                  <dd className="region-detail">From {visitor.zone}, the main city of your time zone.</dd>
                </div>
              )}
            </dl>
            <Link className="region-action" to="/early-access">{regionsCopy.action}</Link>
          </section>
        </div>

        <section aria-labelledby={`${id}-list`}>
          <h2 className="regions-heading" id={`${id}-list`}>{regionsCopy.listHeading}</h2>
          {areas.filter((item) => !area || item.id === area).map((item) => (
            <fieldset key={item.id} className="regions-group">
              <legend>{item.label}</legend>
              <div className="regions-list">
                {sorted.filter((region) => region.area === item.id).map((region) => (
                  <label key={region.id} onPointerEnter={() => setHovered(region)} onPointerLeave={() => setHovered(null)}>
                    <input type="radio" name={`${id}-region`} checked={region === selected} onChange={() => select(region)} />
                    <Flag country={region.country} className="region-flag" />
                    <span className="region-name">
                      <strong>{region.city}</strong>
                      <span>{region.country}</span>
                      {region === closest && <em>{regionsCopy.closest}</em>}
                      {region.rate === 1 && <em>{regionsCopy.lowest}</em>}
                    </span>
                    <span className="region-numbers">
                      <span>${hourly(region).toFixed(2)}/h</span>
                      {visitor && <span>{estimateDelay(distance(region))} ms</span>}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </section>

        <p className="regions-note">{regionsCopy.note}</p>
      </main>
    </>
  )
}
