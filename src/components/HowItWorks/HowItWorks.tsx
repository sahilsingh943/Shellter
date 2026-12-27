import { useId, useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import { GlowingEffect } from '../GlowingEffect'
import { howItWorksCopy, sizes, systems } from './howItWorksData'
import './HowItWorks.css'

export function HowItWorks() {
  const id = useId()
  const [systemIndex, setSystemIndex] = useState(0)
  const [sizeIndex, setSizeIndex] = useState(1)
  const { label: system, icon: SystemIcon, screen: SystemScreen } = systems[systemIndex]
  const { cpu, ram } = sizes[sizeIndex]
  const { heading, description, system: systemStep, size: sizeStep, open: openStep } = howItWorksCopy

  return (
    <section id="how-it-works" className="how-it-works" aria-labelledby={id}>
      <h2 id={id}>{heading}</h2>
      <p className="how-intro">{description}</p>
      <ol className="how-steps">
        <li className="how-step">
          <GlowingEffect />
          <h3><span aria-hidden="true">1</span>{systemStep.title}</h3>
          <p>{systemStep.description}</p>
          <div className="how-options" role="group" aria-label={systemStep.title}>
            {systems.map(({ label, icon: Icon }, index) => (
              <button key={label} type="button" aria-pressed={index === systemIndex} onClick={() => setSystemIndex(index)}>
                <Icon size={20} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </li>
        <li className="how-step">
          <GlowingEffect />
          <h3><span aria-hidden="true">2</span>{sizeStep.title}</h3>
          <p>{sizeStep.description}</p>
          <div className="how-options" role="group" aria-label={sizeStep.title}>
            {sizes.map((size, index) => (
              <button key={size.label} type="button" aria-pressed={index === sizeIndex} onClick={() => setSizeIndex(index)}>
                {size.label}
                <span className="how-spec">{size.cpu} CPU, {size.ram} GB</span>
              </button>
            ))}
          </div>
        </li>
        <li className="how-step">
          <GlowingEffect />
          <h3><span aria-hidden="true">3</span>{openStep.title}</h3>
          <p>{openStep.description}</p>
          <div className="how-window">
            <div className="how-address" aria-hidden="true"><LockKeyhole size={11} />Shellter</div>
            <div className="how-desktop" key={system}><SystemScreen /></div>
            <div className="how-status" role="status">
              <SystemIcon size={16} aria-hidden="true" />
              <strong>{system}</strong>
              <span>{cpu} CPU, {ram} GB RAM</span>
            </div>
          </div>
        </li>
      </ol>
    </section>
  )
}
