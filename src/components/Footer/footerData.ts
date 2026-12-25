import { navigationItems, type NavigationLink } from '../Navbar'

export const footerCopy = {
  heading: 'Your next computer is a place, not a box',
  description: 'Join early and help shape it.',
  action: 'Get Early Access',
  soon: 'Soon',
  copyright: `© ${new Date().getFullYear()} Shellter`,
  status: 'Shellter is still in development.',
}

interface FooterGroup {
  label: string
  links: readonly NavigationLink[]
}

/** Navbar entries without a place in the footer: a placeholder, and a second link to help. */
const leftOut = ['/page', '/help']

/** Taken from the navbar, so a page marked `built` there becomes a link here too. */
export const footerGroups: readonly FooterGroup[] = [
  ...navigationItems.flatMap((item) => 'links' in item
    ? [{ label: item.label, links: item.links.filter(({ href }) => !leftOut.includes(href)) }]
    : []),
  {
    label: 'Explore',
    links: navigationItems.flatMap((item) => 'links' in item || leftOut.includes(item.href) ? [] : [item]),
  },
  {
    label: 'Account',
    links: [
      { label: 'Sign in', href: '/sign-in', built: true },
      { label: 'My Apps', href: '/shell-store?tab=my-apps', built: true },
    ],
  },
]
