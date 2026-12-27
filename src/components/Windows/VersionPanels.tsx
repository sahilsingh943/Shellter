import { useState } from 'react'
import { InstallButton } from './InstallButton'
import { shortName, versions } from './versions'
import { eras, windowsCopy as copy } from './windowsData'

/** Pictures side by side; the chosen one widens and shows its features. Idea from Hover Expand: https://21st.dev/@educalvolpz/components/hover-expand */
export function VersionPanels() {
  const [era, setEra] = useState<(typeof eras)[number]>(eras[eras.length - 1])
  const shown = versions.filter(({ year }) => year >= era.from && year <= era.to)
  const [active, setActive] = useState(versions[versions.length - 1].name)

  function openEra(next: (typeof eras)[number]) {
    setEra(next)
    setActive(versions.findLast(({ year }) => year <= next.to)!.name)
  }

  return (
    <>
      <div className="windows-eras" role="group" aria-label={copy.compare.eras}>
        {eras.map((item) => <button key={item.label} type="button" aria-pressed={item === era} onClick={() => openEra(item)}>{item.label}</button>)}
      </div>
      <ul className="windows-panels" key={era.label}>
        {shown.map((version) => {
          const { name, year, features, ended, screen: Screen } = version
          return (
            <li key={name} data-open={name === active} onPointerEnter={({ pointerType }) => { if (pointerType === 'mouse') setActive(name) }}>
              <div className="windows-panel-picture" aria-hidden="true"><Screen /></div>
              <div className="windows-panel-card">
                <h3><button type="button" aria-expanded={name === active} onClick={() => setActive(name)}><span>Windows </span>{shortName(name)}</button></h3>
                <div className="windows-panel-more">
                  <div>
                    <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                    <p className="windows-support" data-supported={!ended}>{copy.compare.support}: {ended ? `${year} to ${ended}` : 'active'}</p>
                    <InstallButton version={version} />
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
