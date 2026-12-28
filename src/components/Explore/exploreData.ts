import { regions } from '../Regions/regionsData'
import { apps } from '../ShellStore/storeData'
import { versions } from '../Windows/versions'

export const exploreCopy = {
  heading: 'Look around before you move in',
  description: 'Shellter is still being built, and these parts are open to try today.',
  windows: {
    title: 'Click around Windows 11',
    description: `Open a web copy of the desktop, then walk through all ${versions.length} versions since 1985.`,
    action: 'See Windows',
    href: '/operating-systems/windows',
  },
  store: {
    title: 'Pick your apps once',
    description: 'Browse the Shell Store. What you choose is meant to follow you to every system.',
    action: 'Browse the Shell Store',
    href: '/shell-store',
  },
  regions: {
    title: 'Run it close to home',
    description: 'A closer region feels faster. Compare delay and example prices on the map.',
    action: 'Compare regions',
    href: '/infra/regions',
  },
}

const appIds = ['blender', 'firefox', 'vscodium', 'obs-studio', 'libreoffice', 'steam']
export const exploreApps = apps.filter(({ id }) => appIds.includes(id))

const regionIds = ['ap-south-1', 'eu-central-1', 'us-east-1', 'ap-northeast-1', 'sa-east-1', 'af-south-1']
export const exploreRegions = regions.filter(({ id }) => regionIds.includes(id))
