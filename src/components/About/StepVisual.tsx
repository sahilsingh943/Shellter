import { Laptop, LockKeyhole, Smartphone, Tablet } from 'lucide-react'
import { FaApple, FaLinux, FaWindows } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { WindowsScreen } from '../BrowserHub/OsScreens'
import { sizes } from '../HowItWorks/howItWorksData'
import { footerCopy } from '../Footer/footerData'
import type { StartStepId } from './aboutData'

/** The small picture inside each getting-started card. */
export function StepVisual({ id }: { id: StartStepId }) {
  switch (id) {
    case 'account':
      return <Link className="start-action" to="/early-access">{footerCopy.action}</Link>
    case 'system':
      return (
        <div className="start-options" aria-hidden="true">
          <span data-active="true"><FaWindows size={18} />Windows</span>
          <span><FaApple size={18} />macOS</span>
          <span><FaLinux size={18} />Linux</span>
        </div>
      )
    case 'size':
      return (
        <div className="start-options" aria-hidden="true">
          {sizes.map(({ label, cpu }, index) => (
            <span key={label} data-active={index === 1}>
              <i style={{ height: 4 + cpu * 3 }} />
              {label}
            </span>
          ))}
        </div>
      )
    case 'open':
      return (
        <div className="start-window" aria-hidden="true">
          <span><LockKeyhole size={10} />Shellter</span>
          <WindowsScreen />
        </div>
      )
    case 'return':
      return (
        <div className="start-devices" aria-hidden="true">
          <Laptop size={36} strokeWidth={1.4} />
          <Tablet size={30} strokeWidth={1.4} />
          <Smartphone size={26} strokeWidth={1.4} />
        </div>
      )
  }
}
