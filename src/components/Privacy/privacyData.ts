import type { IconType } from 'react-icons'
import { PiAppWindowDuotone, PiEyeDuotone, PiLifebuoyDuotone, PiMonitorPlayDuotone, PiRocketLaunchDuotone, PiUserDuotone } from 'react-icons/pi'
import type { Section } from '../Docs/guides'

export const privacyHref = '/privacy'

export const privacyCopy = {
  title: 'What we know about you,',
  titleEnd: 'and what we don’t',
  description: 'Shellter keeps little, and we can show you all of it. Pick something you do here and see what happens to your data.',
  updated: 'Last changed on 1 January 2027',
  browser: 'Your browser',
  browserNote: 'Stays on this device',
  shellter: 'Shellter',
  shellterNote: 'Reaches us',
  nothing: 'Nothing',
  hidden: 'Scrambled, so nobody can read it',
  example: 'Example data. What you pick here is not sent.',
  policy: 'The full policy',
  policyIntro: 'Written in plain words. It describes the site as it works today.',
  ask: 'Ask about your data',
}

/** `hidden` shows a black bar in place of the value. */
interface Item {
  label: string
  value?: string
  hidden?: boolean
}

interface Action {
  id: string
  label: string
  icon: IconType
  browser: readonly Item[]
  shellter: readonly Item[]
  note: string
}

const visit: readonly Item[] = [
  { label: 'Internet address', value: '203.0.113.7' },
  { label: 'Browser', value: 'Chrome on Windows' },
]

/** Keep in step with the tables in supabase/migrations and with every use of localStorage. */
export const actions: readonly Action[] = [
  {
    id: 'visit', label: 'Look around', icon: PiEyeDuotone,
    browser: [],
    shellter: [...visit, { label: 'Page', value: '/blog, 10:42' }],
    note: 'Web servers write these lines for every visit. We use them to find faults and stop attacks, not to follow you.',
  },
  {
    id: 'account', label: 'Create an account', icon: PiUserDuotone,
    browser: [{ label: 'Sign-in key', value: 'Until you log out' }],
    shellter: [{ label: 'Name', value: 'Asha Rao' }, { label: 'Email', value: 'asha@example.com' }, { label: 'Password', hidden: true }, ...visit],
    note: 'The address and browser belong to your sign-in. They are removed from it when you log out.',
  },
  {
    id: 'early-access', label: 'Ask for early access', icon: PiRocketLaunchDuotone,
    browser: [],
    shellter: [{ label: 'Name', value: 'Asha Rao' }, { label: 'Email', value: 'asha@example.com' }, { label: 'System', value: 'Windows 11' }, { label: 'What you plan to do', value: 'School projects' }],
    note: 'What you plan to do is optional. You can leave it empty.',
  },
  {
    id: 'ticket', label: 'Send a ticket', icon: PiLifebuoyDuotone,
    browser: [],
    shellter: [{ label: 'Ticket number', value: 'SH-7K2M-Q9XD' }, { label: 'Email', value: 'asha@example.com' }, { label: 'Subject', value: 'I cannot sign in' }, { label: 'Message and our answers', value: 'As you wrote them' }],
    note: 'Opening a ticket takes its number and your email together, or your own account.',
  },
  {
    id: 'dashboard', label: 'Use the dashboard', icon: PiAppWindowDuotone,
    browser: [{ label: 'Your desktops', value: 'My Windows PC, 4 CPU' }, { label: 'Installed apps', value: '3 from the Shell Store' }, { label: 'Notifications', value: 'Which ones you read' }],
    shellter: [],
    note: 'We cannot see your desktops yet, because they never leave your browser.',
  },
  {
    id: 'demo', label: 'Try a demo', icon: PiMonitorPlayDuotone,
    browser: [],
    shellter: [],
    note: 'Files and notes you make in a demo are gone when you reload. Sites you open inside the demo’s own browser do see your visit.',
  },
]

/** Describes what the code does. When the code stores something new, change this, `actions` and the date above. */
export const policy: readonly Section[] = [
  {
    heading: 'Who this is from',
    text: [
      'Shellter runs this website and decides how the data described here is used. “We” means Shellter.',
      'We are still building Shellter. This policy covers the website as it works today: accounts, early access, support tickets, the demos and the previews. We will change it before real cloud desktops start.',
    ],
  },
  {
    heading: 'What we store, and why',
    rows: [
      ['What', 'What is in it', 'Why'],
      ['Account', 'Name, email, scrambled password, when you joined and last signed in', 'So you can sign in'],
      ['Sign-in', 'Internet address and browser of each device that is signed in', 'To keep you signed in and protect the account'],
      ['Early access request', 'Name, email, system and version, what you plan to do, our decision', 'To decide and write to you'],
      ['Support ticket', 'Email, topic, subject, message, our answers, how far it is', 'To help you'],
      ['Technical records', 'Internet address, browser, page or request, time', 'To find faults and stop attacks'],
    ],
    text: [
      'We use accounts, requests and tickets to do what you asked us to do. We keep technical records because we need a site that works and is safe.',
      'We do not use your data for ads, and we do not build profiles or let a computer decide about you.',
    ],
  },
  {
    heading: 'What stays in your browser',
    points: ['Your sign-in, until you log out.', 'The desktops in your dashboard.', 'The apps you installed from the Shell Store.', 'Which notifications you have read.'],
    text: ['Some things never reach us, or only when they are needed. Clearing the site data in your browser removes everything in this list.'],
  },
  {
    heading: 'Cookies and trackers',
    text: [
      'Our own pages set no cookies, and there is no analytics or advertising code on them. Fonts and pictures come from our own site.',
      'When you sign in or send a form, your browser talks to Supabase, which runs our database. Its network may set a short security cookie, named `__cf_bm`, to tell people from bots. It is not used to follow you.',
    ],
  },
  {
    heading: 'The demos',
    text: [
      'The Windows and macOS demos and the Linux terminal run in your browser. We do not receive what you type or make there.',
      'Both demo desktops have a small web browser. A site you open in it, such as Google or Wikipedia, sees your visit as it would in any other tab, and its own policy applies.',
    ],
  },
  {
    heading: 'Who handles it for us',
    rows: [
      ['Who', 'What they do'],
      ['Supabase', 'Keeps accounts, requests and tickets, and runs our forms'],
      ['Titan', 'Carries our email, including copies of requests and tickets sent to us'],
      ['Google or GitHub', 'Confirms who you are, only if you choose to sign in with them once that is available'],
    ],
    text: ['We do not sell your data or give it to advertisers. We would hand data to an authority only if the law requires it.'],
  },
  {
    heading: 'Where it is',
    text: ['The database is in Frankfurt, Germany. The companies above also work from other countries, and email passes through servers around the world, so some data can leave yours.'],
  },
  {
    heading: 'How long we keep it',
    points: ['Your account: until you ask us to delete it.', 'Requests and tickets, and the emails about them: until you ask us to delete them.', 'Details of a sign-in: until you log out on that device.', 'Technical records: a limited time, set by the company that runs the server.'],
    text: ['Accounts, requests and tickets are not deleted by themselves yet.'],
  },
  {
    heading: 'How we protect it',
    points: ['Data travels to our database over an encrypted connection.', 'Passwords are stored only in scrambled form. We cannot read yours.', 'A signed-in person can open only their own tickets.', 'Other visitors cannot read requests or tickets.'],
    text: ['No system is perfectly safe. If a leak puts your data at risk, we will tell you.'],
  },
  {
    heading: 'Your choices',
    points: ['Ask what we have about you, and get a copy.', 'Have something corrected.', 'Have your data deleted.', 'Take back a permission, or object to how we use something.'],
    text: ['Wherever you live, you can ask us to do any of this. It costs nothing.'],
  },
  {
    heading: 'How to ask',
    steps: ['Send a support ticket from the email your data belongs to, so we know it is you.', 'Choose the topic **Something else** and write what you want.', 'Check the ticket for our answer.'],
    text: ['There is no delete button yet, so a person does it.', 'If you are not happy with our answer, you can complain to the data protection authority where you live. In India that is the Data Protection Board of India.'],
  },
  {
    heading: 'Children',
    text: ['Shellter is not made for children. If a child has sent us their data, a parent or guardian can send us a ticket and we will delete it.'],
  },
  {
    heading: 'When this changes',
    text: ['We change this page whenever the site starts to handle data differently, and put the new date at the top.'],
  },
]
