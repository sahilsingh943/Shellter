import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { shellChambers, sizeChambers } from '../About/shellChambers'
import { sizes } from '../HowItWorks/howItWorksData'
import { Flag } from '../Regions/Flag'
import { AppIcon } from '../ShellStore/AppIcon'
import { apps } from '../ShellStore/storeData'
import { useInstalledApps } from '../ShellStore/useInstalledApps'
import { closestRegions, dashboardCopy, delayTo, detailsOf, hourlyPrice, panels, storageSizes, type Machine, type PanelId } from './dashboardData'
import { OptionList } from './OptionList'

interface SidePanelProps {
  panel: PanelId
  machine: Machine
  machines: readonly Machine[]
  onChange: (changes: Partial<Machine>) => void
  onStop: () => void
}

export function SidePanel({ panel, machine, machines, onChange, onStop }: SidePanelProps) {
  const id = useId()
  const locked = machine.status !== 'stopped'

  return (
    <section className="dash-panel" aria-labelledby={id}>
      <p className="dash-panel-for">{machine.name}</p>
      <h2 id={id}>{panels.find((item) => item.id === panel)?.label}</h2>
      <p className="dash-hint">{dashboardCopy[panel]}</p>

      {locked && (panel === 'compute' || panel === 'region') && (
        <div className="dash-locked">
          <p>{dashboardCopy.stopFirst}</p>
          <button type="button" className="dash-button" onClick={onStop}>Stop {machine.name}</button>
        </div>
      )}

      {panel === 'compute' && <Compute machine={machine} locked={locked} onChange={onChange} />}
      {panel === 'storage' && (
        <>
          <p className="dash-figure"><strong>{machine.storage}</strong> GB</p>
          <OptionList
            label="Storage"
            value={String(machine.storage)}
            options={storageSizes.map((size) => ({ value: String(size), title: `${size} GB`, detail: size < machine.storage ? 'Too small' : '', disabled: size < machine.storage }))}
            onChange={(value) => onChange({ storage: Number(value) })}
          />
        </>
      )}
      {panel === 'region' && (
        <>
          <OptionList
            label="Region"
            value={machine.region}
            disabled={locked}
            options={closestRegions.map((region) => {
              const delay = delayTo(region)
              return {
                value: region.id,
                title: region.city,
                detail: `$${hourlyPrice(detailsOf(machine).size, region).toFixed(2)}/h${delay ? `, ${delay} ms` : ''}`,
                icon: <Flag country={region.country} className="dash-flag" />,
              }
            })}
            onChange={(region) => onChange({ region })}
          />
          <Link className="dash-link" to={`/infra/regions?region=${machine.region}`}>See all regions on the map</Link>
        </>
      )}
      {panel === 'apps' && <Apps />}
      {panel === 'cost' && <Cost machine={machine} machines={machines} />}
    </section>
  )
}

function Compute({ machine, locked, onChange }: { machine: Machine; locked: boolean; onChange: SidePanelProps['onChange'] }) {
  const { system, size, region, hourly } = detailsOf(machine)
  const filled = sizeChambers[sizes.indexOf(size)]

  return (
    <>
      <svg className="dash-shell" viewBox="-190 -240 440 420" aria-hidden="true">
        {shellChambers.map((path, index) => <path key={path} d={path} data-filled={index < filled} />)}
      </svg>
      <OptionList
        label="Size"
        value={size.label}
        disabled={locked}
        options={sizes.map(({ label, cpu, ram }) => ({ value: label, title: label, detail: `${cpu} CPU, ${ram} GB` }))}
        onChange={(value) => onChange({ size: sizes.find(({ label }) => label === value)?.label })}
      />
      <h3>Specification</h3>
      <dl className="dash-facts">
        <div><dt>System</dt><dd>{system.label}</dd></div>
        <div><dt>Processor</dt><dd>{size.cpu} CPU</dd></div>
        <div><dt>Memory</dt><dd>{size.ram} GB</dd></div>
        <div><dt>Storage</dt><dd>{machine.storage} GB</dd></div>
        <div><dt>Region</dt><dd>{region.city}</dd></div>
        <div><dt>Example price</dt><dd>${hourly.toFixed(2)}/h</dd></div>
      </dl>
    </>
  )
}

function Apps() {
  const { installed } = useInstalledApps()
  const mine = apps.filter((app) => installed.includes(app.id))

  return (
    <>
      {mine.length ? (
        <ul className="dash-apps">
          {mine.map((app) => <li key={app.id}><AppIcon app={app} />{app.name}</li>)}
        </ul>
      ) : <p className="dash-empty">{dashboardCopy.noApps}</p>}
      <Link className="dash-button" to="/shell-store">Open Shell Store</Link>
    </>
  )
}

function Cost({ machine, machines }: Pick<SidePanelProps, 'machine' | 'machines'>) {
  const id = useId()
  const [hours, setHours] = useState(8)
  const { hourly } = detailsOf(machine)

  return (
    <>
      <p className="dash-figure"><strong>${(hourly * hours * 30).toFixed(0)}</strong> a month for {machine.name}</p>
      <label className="dash-range" htmlFor={id}>Hours a day <output htmlFor={id}>{hours}</output></label>
      <input id={id} className="dash-slider" type="range" min={1} max={24} value={hours} onChange={(event) => setHours(event.target.valueAsNumber)} />
      <h3>Per hour</h3>
      <dl className="dash-facts">
        {machines.map((item) => (
          <div key={item.id}><dt>{item.name}</dt><dd>{item.status === 'stopped' ? 'Stopped' : `$${detailsOf(item).hourly.toFixed(2)}`}</dd></div>
        ))}
      </dl>
    </>
  )
}
