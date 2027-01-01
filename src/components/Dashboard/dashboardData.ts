import { PiCpuDuotone, PiCurrencyCircleDollarDuotone, PiGlobeHemisphereWestDuotone, PiHardDriveDuotone, PiSquaresFourDuotone } from 'react-icons/pi'
import { environments } from '../BrowserHub/browserHubData'
import { sizes } from '../HowItWorks/howItWorksData'
import { distanceKm, estimateDelay, visitorPlace } from '../Regions/geo'
import { distros } from '../Linux/distros'
import { macVersions } from '../Mac/macVersions'
import type { OsVersion } from '../OsPage'
import { versions as windowsVersions } from '../Windows/versions'
import { baseRate, regions, type Region } from '../Regions/regionsData'

export const panels = [
  { id: 'compute', label: 'Compute', icon: PiCpuDuotone },
  { id: 'storage', label: 'Storage', icon: PiHardDriveDuotone },
  { id: 'region', label: 'Region', icon: PiGlobeHemisphereWestDuotone },
  { id: 'apps', label: 'Apps', icon: PiSquaresFourDuotone },
  { id: 'cost', label: 'Cost', icon: PiCurrencyCircleDollarDuotone },
] as const

export type PanelId = (typeof panels)[number]['id']

/** Shellter's own system is not offered yet; its screen still says "Coming soon". */
export const systems = environments.filter(({ id }) => id !== 'shelter')

export type System = (typeof systems)[number]
export type Size = (typeof sizes)[number]

/** Systems that come in more than one version, oldest first. */
export const systemVersions: Partial<Record<System['id'], readonly OsVersion[]>> = { windows: windowsVersions, mac: macVersions, linux: distros }

/** Example disk sizes in GB. */
export const storageSizes = [64, 128, 256, 512] as const

export const maxMachines = 4
export const startTime = 2400

export type MachineStatus = 'stopped' | 'starting' | 'running'

export interface Machine {
  id: string
  name: string
  system: System['id']
  /** Of Linux, the distribution; desktops made before versions existed have none. */
  version?: string
  size: Size['label']
  storage: number
  region: string
  status: MachineStatus
}

export const statusLabels: Readonly<Record<MachineStatus, string>> = {
  stopped: 'Stopped',
  starting: 'Starting',
  running: 'Running',
}

const place = visitorPlace()

export const delayTo = (region: Region) => place && estimateDelay(distanceKm(place, region))

export const closestRegions = place
  ? [...regions].sort((a, b) => distanceKm(place, a) - distanceKm(place, b))
  : regions

/** Everything a stored machine points to. */
export function detailsOf(machine: Pick<Machine, 'system' | 'version' | 'size' | 'region'>) {
  const base = systems.find(({ id }) => id === machine.system) ?? systems[0]
  const version = systemVersions[base.id]?.find(({ name }) => name === machine.version)
  const system = version ? { ...base, label: version.name, screen: version.screen } : base
  const size = sizes.find(({ label }) => label === machine.size) ?? sizes[0]
  const region = regions.find(({ id }) => id === machine.region) ?? closestRegions[0]
  return { system, size, region, hourly: hourlyPrice(size, region) }
}

export const hourlyPrice = (size: Size, region: Region) => size.cpu * baseRate * region.rate

export const dashboardCopy = {
  preview: 'Preview: this is a picture of the desktop. Shellter desktops do not run yet, and nothing here is charged.',
  stopFirst: 'Stop this desktop to change it.',
  compute: 'More power for heavy work, less to save money.',
  storage: 'Storage can grow at any time, but it cannot shrink.',
  region: 'Closest regions come first. A closer one feels faster.',
  apps: 'Your apps are the same on every desktop.',
  full: 'You already have the most desktops you can. Delete one, then install this version again:',
  noApps: 'You have no apps yet.',
  cost: 'Example prices. A desktop costs compute only while it runs.',
}
