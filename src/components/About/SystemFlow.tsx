import { createRef, useRef, useState } from 'react'
import { Monitor } from 'lucide-react'
import { AnimatedBeam } from '../AnimatedBeam'
import { flowCopy, flowSystems } from './aboutData'

export function SystemFlow() {
  const container = useRef<HTMLDivElement>(null)
  const hub = useRef<HTMLSpanElement>(null)
  const output = useRef<HTMLSpanElement>(null)
  const [systems] = useState(() => flowSystems.map((system) => ({ ...system, ref: createRef<HTMLSpanElement>() })))

  return (
    <div className="system-flow" role="img" aria-label={flowCopy.summary}>
      <div className="system-flow-scene" ref={container}>
        <div className="system-flow-sources">
          {systems.map(({ label, icon: Icon, ref }) => (
            <div className="system-flow-source" key={label}>
              <span className="system-flow-label">{label}</span>
              <span className="system-flow-node" ref={ref}><Icon size={18} /></span>
            </div>
          ))}
        </div>
        <div className="system-flow-stop">
          <span className="system-flow-node system-flow-node--hub" ref={hub}>
            <img src="/icons/shelter.svg" alt="" width={40} height={40} />
          </span>
          <span className="system-flow-label">{flowCopy.hub}</span>
        </div>
        <div className="system-flow-stop">
          <span className="system-flow-node system-flow-node--output" ref={output}><Monitor size={24} /></span>
          <span className="system-flow-label">{flowCopy.output}</span>
        </div>
        {systems.map(({ label, ref, curvature, tail, head }, index) => (
          <AnimatedBeam
            key={label}
            containerRef={container}
            fromRef={ref}
            toRef={hub}
            curvature={curvature}
            delay={index * 0.35}
            tailColor={tail}
            headColor={head}
          />
        ))}
        <AnimatedBeam containerRef={container} fromRef={hub} toRef={output} delay={1.6} tailColor="#5263ff" headColor="#ffffff" />
      </div>
    </div>
  )
}
