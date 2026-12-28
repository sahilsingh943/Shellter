import { GrowingShell, LaptopFriend, MonitorFriend, TicketFriend, WindowStack } from './Friends'

export const useCasesHeading = 'See what Shellter can do'

/** Only pages that work. */
export const useCases = [
  { label: 'Try a Windows 11 desktop', href: '/operating-systems/windows/try', color: '#2f7de1', friend: MonitorFriend },
  { label: 'Give an old laptop more power', href: '/#how-it-works', color: '#f2b13c', friend: LaptopFriend },
  { label: 'Keep a desktop for each job', href: '/dashboard', color: '#e4573d', friend: WindowStack },
  { label: 'Start small and grow later', href: '/about', color: '#5263ff', friend: GrowingShell },
  { label: 'Get help and track the answer', href: '/help/support-ticket', color: '#2f9e6b', friend: TicketFriend },
] as const
