import { useId, useState, type CSSProperties } from 'react'
import { ShellterMark } from '../EarlyAccess/ShellterMark'
import { actions, privacyCopy as copy } from './privacyData'

/** One side of the stage; an empty side says so. */
function Records({ items }: { items: (typeof actions)[number]['browser'] }) {
  if (!items.length) return <p className="privacy-nothing">{copy.nothing}</p>
  return (
    <dl>
      {items.map(({ label, value, hidden }, index) => (
        <div key={label} style={{ '--index': index } as CSSProperties}>
          <dt>{label}</dt>
          <dd>{hidden ? <><span className="privacy-bar" aria-hidden="true" /><small>{copy.hidden}</small></> : value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Shows which data stays and which leaves. Idea after AI Redact by Kokonut UI: https://21st.dev/@kokonutd/components/kokonut-ai-redact; own code. */
export function RecordStage() {
  const id = useId()
  const [picked, setPicked] = useState(actions[1].id)
  const action = actions.find((item) => item.id === picked)!

  return (
    <div className="privacy-stage">
      <fieldset className="privacy-actions">
        <legend className="sr-only">What you do on Shellter</legend>
        {actions.map(({ id: value, label, icon: Icon }) => (
          <label key={value}>
            <input type="radio" name={id} value={value} checked={picked === value} onChange={() => setPicked(value)} />
            <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
            {label}
          </label>
        ))}
      </fieldset>

      <div className="privacy-sides" aria-live="polite">
        <section className="privacy-browser">
          <div className="privacy-chrome" aria-hidden="true"><i /><i /><i /></div>
          <h2>{copy.browser}</h2>
          <p>{copy.browserNote}</p>
          <Records key={picked} items={action.browser} />
        </section>
        <div className="privacy-wire" data-active={action.shellter.length > 0} aria-hidden="true"><i /><i /><i /></div>
        <section className="privacy-shellter">
          <span className="privacy-mark" aria-hidden="true"><ShellterMark size={22} /></span>
          <h2>{copy.shellter}</h2>
          <p>{copy.shellterNote}</p>
          <Records key={picked} items={action.shellter} />
        </section>
        <p className="privacy-note">{action.note}</p>
      </div>
      <p className="privacy-example">{copy.example}</p>
    </div>
  )
}
