import { useState } from 'react'
import { InstallButton } from './InstallButton'
import { osPageCopy as copy, type Era, type OsPageContent } from './osPageData'

/** Pictures side by side; the chosen one widens and shows its features. Idea from Hover Expand: https://21st.dev/@educalvolpz/components/hover-expand */
export function VersionPanels({ content: { versions, eras, install, support } }: { content: OsPageContent }) {
  const [era, setEra] = useState(eras[eras.length - 1])
  const shown = versions.filter(({ year }) => year >= era.from && year <= era.to)
  const [active, setActive] = useState(versions[versions.length - 1].name)

  function openEra(next: Era) {
    setEra(next)
    setActive(versions.findLast(({ year }) => year <= next.to)!.name)
  }

  return (
    <>
      <div className="ospage-eras" role="group" aria-label={copy.compare.eras}>
        {eras.map((item) => <button key={item.label} type="button" aria-pressed={item === era} onClick={() => openEra(item)}>{item.label}</button>)}
      </div>
      <ul className="ospage-panels" key={era.label}>
        {shown.map((version) => {
          const { name, short, year, features, ended, screen: Screen } = version
          return (
            <li key={name} data-open={name === active} onPointerEnter={({ pointerType }) => { if (pointerType === 'mouse') setActive(name) }}>
              <div className="ospage-panel-picture" aria-hidden="true"><Screen /></div>
              <div className="ospage-panel-card">
                <h3><button type="button" aria-expanded={name === active} onClick={() => setActive(name)}><span>{name.replace(short, '')} </span>{short}</button></h3>
                <div className="ospage-panel-more">
                  <div>
                    <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                    <p className="ospage-support" data-supported={!ended}>{support}: {ended === true ? 'ended' : ended ? `${year} to ${ended}` : 'active'}</p>
                    <InstallButton version={version} texts={install} />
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
