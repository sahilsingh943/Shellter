import { useEffect, useState } from 'react'
import { LogOut, Plus, Store } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { Brand } from '../Navbar'
import { useSession } from '../ShellStore/useSession'
import { detailsOf, maxMachines, panels, statusLabels, type PanelId } from './dashboardData'
import { DesktopStage } from './DesktopStage'
import { NewDesktop } from './NewDesktop'
import { SidePanel } from './SidePanel'
import { useMachines } from './useMachines'
import './Dashboard.css'

/** Layout after ClickUp's home screen: https://21st.dev/ref/live-screen-click-up/3571dac2961c9dc7 */
export function DashboardPage() {
  const { signedIn, togglePreview } = useSession()
  return signedIn ? <Dashboard onSignOut={togglePreview} /> : <Navigate to="/sign-in" replace />
}

function Dashboard({ onSignOut }: { onSignOut: () => void }) {
  const { machines, change, start, stop, remove, add } = useMachines()
  const [activeId, setActiveId] = useState(machines[0]?.id)
  const [panel, setPanel] = useState<PanelId>('compute')
  const [creating, setCreating] = useState(false)
  const active = machines.find(({ id }) => id === activeId) ?? machines[0]
  const showNew = creating || !active
  const running = machines.filter(({ status }) => status !== 'stopped')
  const total = running.reduce((sum, machine) => sum + detailsOf(machine).hourly, 0)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Dashboard | Shellter'
    window.scrollTo(0, 0)
    return () => { document.title = previousTitle }
  }, [])

  function open(id: string) {
    setActiveId(id)
    setCreating(false)
  }

  return (
    <div className="dash" data-new={showNew}>
      <header className="dash-top">
        <Brand />
        <p>{running.length} of {machines.length} running, <strong>${total.toFixed(2)}/h</strong></p>
        <button type="button" className="dash-button" onClick={onSignOut}><LogOut size={16} aria-hidden="true" />Sign out</button>
      </header>

      <nav className="dash-rail" aria-label="Desktop settings">
        {panels.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" aria-pressed={!showNew && id === panel} disabled={showNew} onClick={() => setPanel(id)}>
            <span><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>{label}
          </button>
        ))}
        <Link to="/shell-store"><span><Store size={20} strokeWidth={1.8} aria-hidden="true" /></span>Store</Link>
      </nav>

      {!showNew && (
        <SidePanel panel={panel} machine={active} machines={machines} onChange={(changes) => change(active.id, changes)} onStop={() => stop(active.id)} />
      )}

      <main className="dash-main">
        <nav className="dash-tabs" aria-label="Desktops">
          {machines.map((machine) => {
            const { system } = detailsOf(machine)
            return (
              <button key={machine.id} type="button" aria-current={!showNew && machine === active} onClick={() => open(machine.id)}>
                <system.icon size={20} aria-hidden="true" />
                <span>
                  <strong>{machine.name}</strong>
                  <small data-status={machine.status}>{system.label}, {statusLabels[machine.status].toLowerCase()}</small>
                </span>
              </button>
            )
          })}
          {machines.length < maxMachines && (
            <button type="button" className="dash-add" aria-current={showNew} onClick={() => setCreating(true)}>
              <Plus size={20} aria-hidden="true" />New desktop
            </button>
          )}
        </nav>

        {showNew ? (
          <NewDesktop onCreate={(details) => open(add(details))} onCancel={active && (() => setCreating(false))} />
        ) : (
          <DesktopStage
            key={active.id}
            machine={active}
            onStart={() => start(active.id)}
            onStop={() => stop(active.id)}
            onRemove={() => remove(active.id)}
          />
        )}
      </main>
    </div>
  )
}
