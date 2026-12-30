import { LayoutGrid, LifeBuoy, Monitor, Rocket } from 'lucide-react'

export const docsCopy = {
  title: 'Documentation',
  heading: ['Shellter, explained', 'one short guide at a time'],
  description: 'Each guide says what works today and what is still a preview.',
  search: 'Search the guides',
  results: 'Results',
  move: 'move',
  openHint: 'open',
  state: 'State',
  inside: 'In this guide',
  none: 'No guide mentions that yet.',
  ask: 'Ask support',
  topics: 'Guides by topic',
  topicsDetail: 'Start at the left and go round, or jump to the part you need.',
  all: 'All guides',
  home: 'Documentation',
  onPage: 'On this page',
  previous: 'Previous',
  next: 'Next',
  stuck: 'Still stuck?',
  stuckAction: 'Raise a support ticket',
  missing: { title: 'We could not find that guide', description: 'It may have moved, or the link has a typo.' },
}

/** How far the thing in the guide is. */
export const statusLabels = { works: 'Works today', preview: 'Preview' } as const

export const groups = [
  { id: 'start', label: 'Get started', tone: '#5cb8ff', icon: Rocket },
  { id: 'desktops', label: 'Desktops', tone: '#ff9447', icon: Monitor },
  { id: 'apps', label: 'Apps and demos', tone: '#45d483', icon: LayoutGrid },
  { id: 'help', label: 'Help', tone: '#b98cf7', icon: LifeBuoy },
] as const

export type GroupId = (typeof groups)[number]['id']
