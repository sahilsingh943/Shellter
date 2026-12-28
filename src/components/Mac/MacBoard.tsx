import { useState } from 'react'
import { InstallButton } from '../OsPage'
import { macCopy, macEras, macInstall } from './macData'
import { macVersions } from './macVersions'

const copy = macCopy.board

export function MacBoard() {
  const [era, setEra] = useState(macEras[macEras.length - 1])
  const shown = macVersions.filter(({ year }) => year >= era.from && year <= era.to).toReversed()

  return (
    <section className="mac-board">
      <p className="mac-pill">{copy.label}</p>
      <h2>{copy.title}</h2>
      <div className="mac-eras" role="group" aria-label={copy.eras}>
        {macEras.map((item) => <button key={item.label} type="button" aria-pressed={item === era} onClick={() => setEra(item)}>{item.label}</button>)}
      </div>
      <ul className="mac-cards" key={era.label}>
        {shown.map((version) => {
          const { name, short, year, line, features, ended, screen: Screen } = version
          return (
            <li key={short}>
              <div className="mac-card-art mac-art" aria-hidden="true"><Screen /></div>
              <p className="mac-card-top"><span>{short}</span><span>{year}</span></p>
              <h3>{name}</h3>
              <p>{line}</p>
              <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <p className="mac-support" data-supported={!ended}>{copy.support}: {ended ? 'ended' : 'active'}</p>
              <InstallButton version={version} texts={macInstall} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}
