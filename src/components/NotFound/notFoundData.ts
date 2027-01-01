import { footerGroups } from '../Footer/footerData'
import { supportHref } from '../Support/supportData'
import type { KnownPage } from './closest'

export const notFoundCopy = {
  title: 'This shell is empty',
  missing: 'Error 404. There is no page at',
  guess: 'Did you mean',
  soon: 'We have not built this page yet:',
  home: 'Go to the home page',
  report: 'Report a broken link',
  reportHref: supportHref,
}

export const knownPages: readonly KnownPage[] = [
  { label: 'Home', href: '/', built: true },
  { label: 'Log in', href: '/sign-in', built: true },
  { label: 'Sign up', href: '/sign-up', built: true },
  { label: 'Early access', href: '/early-access', built: true },
  { label: 'Dashboard', href: '/dashboard', built: true },
  ...footerGroups.flatMap(({ links }) => links),
]
