import type { CSSProperties } from 'react'
import { shellChambers } from '../About/shellChambers'
import { promises, termsCopy as copy } from './termsData'

/** One wavy cut, used by both halves so that they fit. The halves overlap by `depth` in Terms.css, less 3px so that the cut shows. */
const depth = 30
const cut = Array.from({ length: 61 }, (_, index) => ({
  along: `${(index / 60 * 100).toFixed(2)}%`,
  offset: depth / 2 * (1 + Math.sin(index * 0.62) * 0.7 + Math.sin(index * 1.47) * 0.3),
}))
const far = ({ offset }: (typeof cut)[number]) => `calc(100% - ${(depth - offset).toFixed(1)}px)`
const near = ({ offset }: (typeof cut)[number]) => `${offset.toFixed(1)}px`

/** Side by side the cut runs down, stacked it runs across. */
const shapes = {
  '--you-down': `polygon(0 0, ${cut.map((point) => `${far(point)} ${point.along}`).join(', ')}, 0 100%)`,
  '--us-down': `polygon(100% 0, ${cut.map((point) => `${near(point)} ${point.along}`).join(', ')}, 100% 100%)`,
  '--you-across': `polygon(0 0, ${cut.map((point) => `${point.along} ${far(point)}`).join(', ')}, 100% 0)`,
  '--us-across': `polygon(0 100%, ${cut.map((point) => `${point.along} ${near(point)}`).join(', ')}, 100% 100%)`,
} as CSSProperties

const halves = [
  { side: 'you', title: copy.you, note: copy.youNote },
  { side: 'shellter', title: copy.shellter, note: copy.shellterNote },
] as const

/**
 * Two halves of one sheet, as contracts were once cut so that each side could prove its copy.
 * The seal across the cut comes from Wax Seal Button: https://21st.dev/@uistax/components/wax-seal-button; own code.
 */
export function Agreement() {
  return (
    <div className="terms-stage">
      <div className="terms-sheet" style={shapes}>
        {halves.map(({ side, title, note }) => (
          <div key={side} className="terms-half" data-side={side}>
            <section>
              <header>
                <h2>{title}</h2>
                <p>{note}</p>
              </header>
              {promises.map(({ [side]: [promise, detail] }) => (
                <div key={promise} className="terms-promise">
                  <h3>{promise}</h3>
                  <p>{detail}</p>
                </div>
              ))}
            </section>
          </div>
        ))}
        <svg className="terms-seal" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="96" />
          <circle cx="100" cy="100" r="66" />
          <path id="terms-seal-line" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1 -152 0" />
          <text textLength="470"><textPath href="#terms-seal-line">{copy.seal}</textPath></text>
          <g transform="translate(100 100) rotate(-60) scale(0.215)">{shellChambers.map((path) => <path key={path} d={path} />)}</g>
        </svg>
      </div>
    </div>
  )
}
