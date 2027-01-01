import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { PiSignOutDuotone, PiStorefrontDuotone } from 'react-icons/pi'
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom'
import { Brand } from '../Navbar'
import { signOut, useSession, type User } from '../Auth/useSession'
import { dashboardCopy, detailsOf, maxMachines, panels, statusLabels, systemVersions, type PanelId } from './dashboardData'
import { DesktopStage } from './DesktopStage'
import { NewDesktop } from './NewDesktop'
import { SidePanel } from './SidePanel'
import { useMachines } from './useMachines'
import './Dashboard.css'

/** Layout after ClickUp's home screen: https://21st.dev/ref/live-screen-click-up/3571dac2961c9dc7 */
export function DashboardPage() {
  const { user, loading } = useSession()
  const { search } = useLocation()
  if (loading) return null
  return user ? <Dashboard key={user.id} user={user} /> : <Navigate to="/sign-in" replace state={{ from: `/dashboard${search}` }} />
}

function Dashboard({ user }: { user: User }) {
  const { machines, change, start, stop, remove, add } = useMachines(user.id)
  const [activeId, setActiveId] = useState(machines[0]?.id)
  const [panel, setPanel] = useState<PanelId>('compute')
  const [signOutError, setSignOutError] = useState('')
  // `?install=Windows 95` opens the new desktop form with that version picked.
  const [params, setParams] = useSearchParams()
  const install = Object.values(systemVersions).flat().find(({ name }) => name === params.get('install'))?.name
  const full = machines.length >= maxMachines
  const [creating, setCreating] = useState(Boolean(install) && !full)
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
    closeForm()
  }

  function closeForm() {
    setCreating(false)
    if (install) setParams({}, { replace: true })
  }

  return (
    <div className="dash" data-new={showNew}>
      <header className="dash-top">
        <Brand />
        <span className="dash-user">{user.name}</span>
        <p role="alert">{signOutError}</p>
        <p>{running.length} of {machines.length} running, <strong>${total.toFixed(2)}/h</strong></p>
        <button type="button" className="dash-button" title={user.email} onClick={async () => setSignOutError(await signOut())}><PiSignOutDuotone size={16} aria-hidden="true" />Sign out</button>
      </header>

      <nav className="dash-rail" aria-label="Desktop settings">
        {panels.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" aria-pressed={!showNew && id === panel} disabled={showNew} onClick={() => setPanel(id)}>
            <span><Icon size={22} aria-hidden="true" /></span>{label}
          </button>
        ))}
        <Link to="/shell-store"><span><PiStorefrontDuotone size={22} aria-hidden="true" /></span>Store</Link>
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
          {!full && (
            <button type="button" className="dash-add" aria-current={showNew} onClick={() => setCreating(true)}>
              <Plus size={20} aria-hidden="true" />New desktop
            </button>
          )}
        </nav>

        {install && full && <p className="dash-full" role="alert">{dashboardCopy.full} {install}</p>}

        {showNew ? (
          <NewDesktop startVersion={install} onCreate={(details) => open(add(details))} onCancel={active && closeForm} />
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
