export const supportHref = '/help/support-ticket'

/** `id` is stored with the ticket; the database accepts only these. */
export const topics = [
  { id: 'account', label: 'Sign in and account' },
  { id: 'early-access', label: 'Early access' },
  { id: 'desktop', label: 'My desktops' },
  { id: 'shell-store', label: 'Shell Store' },
  { id: 'other', label: 'Something else' },
] as const

/** The database refuses anything longer. */
export const maxLength = { email: 254, subject: 120, message: 2000 }

export type TicketStatus = 'open' | 'in_progress' | 'answered' | 'closed'

export const statusLabels: Readonly<Record<TicketStatus, string>> = {
  open: 'Received',
  in_progress: 'We are on it',
  answered: 'Answered',
  closed: 'Closed',
}

/** The steps every ticket goes through, in order. */
export const ticketSteps: readonly TicketStatus[] = ['open', 'in_progress', 'answered', 'closed']

export const views = {
  create: {
    tab: 'New ticket',
    title: 'Tell us what went wrong',
    description: 'You get a ticket number right away. Use it here to see our answer.',
    print: 'Print my ticket',
    next: 'New ticket',
    ready: 'Your ticket is ready',
  },
  find: {
    tab: 'Check a ticket',
    title: 'See what support said',
    description: 'Enter your ticket number and the email you used. The printer shows where your ticket is and every answer from us.',
    print: 'Print the update',
    next: 'Check another',
    ready: 'Update printed',
  },
  mine: {
    tab: 'Raised tickets',
    title: 'Your tickets',
    description: 'Every ticket sent with your account email, with our answers. Close one when you no longer need help.',
  },
} as const

export type View = keyof typeof views
export type PrinterView = Exclude<View, 'mine'>

export const myTicketsCopy = {
  loading: 'Loading your tickets...',
  empty: 'You have not sent a ticket with this email yet.',
  create: 'Send one',
  signedOut: 'Sign in to see the tickets you sent with your email.',
  signIn: 'Sign in',
  signUp: 'Create account',
  close: 'Close ticket',
  confirm: 'Close this ticket? You cannot open it again.',
  yes: 'Yes, close it',
  no: 'Keep it open',
  closing: 'Closing...',
  closed: 'is closed.',
  closeError: 'The ticket was not closed. Check your connection and try again.',
  loadError: 'Your tickets could not be loaded. Check your connection and reload the page.',
}

export const supportCopy = {
  topic: 'What is it about?',
  subject: 'Subject',
  subjectPlaceholder: 'My desktop does not start',
  message: 'What happened?',
  messagePlaceholder: 'What did you do, and what did you see?',
  note: 'We use your email only for this ticket. Do not send passwords.',
  number: 'Ticket number',
  numberHint: 'It is in the email we sent you.',
  youWrote: 'You wrote',
  support: 'Shellter support',
  noReply: 'No answer yet. Check again later.',
  keep: 'Keep this number to check for our answer.',
}

export const printerCopy = {
  idle: 'Printer ready',
  sending: 'Sending...',
  printing: 'Printing...',
  tear: 'Tear off',
  copy: 'Copy number',
  copied: 'Copied',
}

export const ticketErrors: Readonly<Record<number, string>> = {
  400: 'Some of this could not be read. Check the form and try again.',
  404: 'No ticket has this number and email. Check both and try again.',
  429: 'Too many tickets came in this hour. Try again later.',
}

export const ticketFallbackError = 'We could not reach support. Try again in a few minutes.'
