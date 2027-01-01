import type { NavigationLink } from '../Navbar'

export const footerCopy = {
  heading: 'Your next computer opens in a tab',
  description: 'We are building it now. Join early and help shape it.',
  action: 'Get Early Access',
  soon: 'Soon',
  copyright: `© ${new Date().getFullYear()} Shellter`,
  status: 'Shellter is still in development.',
}

interface FooterGroup {
  label: string
  links: readonly NavigationLink[]
}

/** Links without `built` show as "Soon" until their page exists. */
export const footerGroups: readonly FooterGroup[] = [
  {
    label: 'Operating System',
    links: [
      { label: 'Windows', href: '/operating-systems/windows', built: true },
      { label: 'Mac', href: '/operating-systems/mac', built: true },
      { label: 'Linux', href: '/operating-systems/linux', built: true },
      { label: 'Shellter Home', href: '/products/home' },
      { label: 'Shellter Pro', href: '/products/pro' },
    ],
  },
  {
    label: 'Infra',
    links: [
      { label: 'Compute', href: '/infra/compute' },
      { label: 'Cloud Storage', href: '/infra/storage' },
      { label: 'Global Regions', href: '/infra/regions', built: true },
      { label: 'Security', href: '/infra/security' },
    ],
  },
  {
    label: 'Help',
    links: [
      { label: 'Raise a Support Ticket', href: '/help/support-ticket', built: true },
      { label: 'Documentation', href: '/docs', built: true },
      { label: 'Privacy', href: '/privacy', built: true },
      { label: 'Terms', href: '/terms', built: true },
    ],
  },
  {
    label: 'Explore',
    links: [
      { label: 'Shell Store', href: '/shell-store', built: true },
      { label: 'About', href: '/about', built: true },
      { label: 'Blog', href: '/blog', built: true },
    ],
  },
  {
    label: 'Account',
    links: [
      { label: 'Sign in', href: '/sign-in', built: true },
      { label: 'My Apps', href: '/shell-store?tab=my-apps', built: true },
    ],
  },
]
