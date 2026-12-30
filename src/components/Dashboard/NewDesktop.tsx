import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { sizes } from '../HowItWorks/howItWorksData'
import { closestRegions, detailsOf, systems, systemVersions, type Machine } from './dashboardData'
import { OptionList } from './OptionList'

interface NewDesktopProps {
  /** Version picked before this form opened. */
  startVersion?: string
  onCreate: (details: Pick<Machine, 'system' | 'version' | 'size' | 'region'>) => void
  /** Left out when there is no desktop to go back to. */
  onCancel?: () => void
}

export function NewDesktop({ startVersion, onCreate, onCancel }: NewDesktopProps) {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const [system, setSystem] = useState<Machine['system']>(systems.find(({ id }) => systemVersions[id]?.some(({ name }) => name === startVersion))?.id ?? 'windows')
  const [size, setSize] = useState<Machine['size']>('Standard')
  const [picked, setPicked] = useState(startVersion)
  const versions = systemVersions[system]
  const version = versions && (versions.find(({ name }) => name === picked) ?? versions[versions.length - 1])
  const details = { system, version: version?.name, size, region: closestRegions[0].id }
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
            <span className="dash-systems-picture">{value === system && version ? <version.screen /> : <Screen />}</span>
            <span className="dash-systems-name"><Icon size={18} aria-hidden="true" />{label}</span>
          </label>
        ))}
      </fieldset>
      {versions && version && (
        <label className="dash-version">
          {systems.find(({ id: value }) => value === system)?.label} version
          <select value={version.name} onChange={({ target }) => setPicked(target.value)}>
            {versions.toReversed().map(({ name, year }) => <option key={name} value={name}>{system === 'linux' ? name : `${name} (${year})`}</option>)}
          </select>
        </label>
      )}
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
