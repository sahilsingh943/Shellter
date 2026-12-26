import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { sizes } from '../HowItWorks/howItWorksData'
import { closestRegions, detailsOf, systems, type Machine } from './dashboardData'
import { OptionList } from './OptionList'

interface NewDesktopProps {
  onCreate: (details: Pick<Machine, 'system' | 'size' | 'region'>) => void
  /** Left out when there is no desktop to go back to. */
  onCancel?: () => void
}

export function NewDesktop({ onCreate, onCancel }: NewDesktopProps) {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const [system, setSystem] = useState<Machine['system']>('windows')
  const [size, setSize] = useState<Machine['size']>('Standard')
  const details = { system, size, region: closestRegions[0].id }
  const { hourly, region } = detailsOf(details)

  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [])

  function create(event: FormEvent) {
    event.preventDefault()
    onCreate(details)
  }

  return (
    <form className="dash-new" aria-labelledby={id} onSubmit={create}>
      <h1 ref={heading} id={id} tabIndex={-1}>New desktop</h1>
      <fieldset className="dash-systems">
        <legend>System</legend>
        {systems.map(({ id: value, label, icon: Icon, screen: Screen }) => (
          <label key={value}>
            <input className="sr-only" type="radio" name={`${id}-system`} checked={value === system} onChange={() => setSystem(value)} />
            <span className="dash-systems-picture"><Screen /></span>
            <span className="dash-systems-name"><Icon size={18} aria-hidden="true" />{label}</span>
          </label>
        ))}
      </fieldset>
      <h2>Size</h2>
      <OptionList
        label="Size"
        value={size}
        options={sizes.map(({ label, cpu, ram }) => ({ value: label, title: label, detail: `${cpu} CPU, ${ram} GB` }))}
        onChange={(value) => setSize(sizes.find(({ label }) => label === value)?.label ?? size)}
      />
      <p className="dash-hint">Runs in {region.city}, ${hourly.toFixed(2)} an hour as an example price. You can change the region later.</p>
      <div className="dash-actions">
        <button type="submit" className="dash-button" data-primary="true">Create and start</button>
        {onCancel && <button type="button" className="dash-button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
