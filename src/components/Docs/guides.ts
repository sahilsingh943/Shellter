import type { IconType } from 'react-icons'
import {
  PiAppWindowDuotone,
  PiCpuDuotone,
  PiCurrencyCircleDollarDuotone,
  PiDatabaseDuotone,
  PiDoorOpenDuotone,
  PiGlobeHemisphereWestDuotone,
  PiLifebuoyDuotone,
  PiMonitorDuotone,
  PiRocketLaunchDuotone,
  PiSquaresFourDuotone,
  PiStackDuotone,
  PiTerminalWindowDuotone,
  PiUserDuotone,
  PiWrenchDuotone,
} from 'react-icons/pi'
import { minPasswordLength } from '../Auth/authData'
import { maxMachines, storageSizes } from '../Dashboard/dashboardData'
import { sizes } from '../HowItWorks/howItWorksData'
import { distros } from '../Linux/distros'
import { macVersions } from '../Mac/macVersions'
import { baseRate, regions } from '../Regions/regionsData'
import { versions as windowsVersions } from '../Windows/versions'
import type { GroupId, statusLabels } from './docsData'

export interface Section {
  heading: string
  text?: readonly string[]
  /** In `text`, `steps` and `points`, **double stars** mark a button or field and `backticks` something to type. */
  steps?: readonly string[]
  points?: readonly string[]
  /** The first row holds the headings. */
  rows?: readonly (readonly string[])[]
  note?: string
}

export interface Guide {
  /** The address: /docs/<slug>. Do not change it once the guide is live. */
  slug: string
  group: GroupId
  icon: IconType
  title: string
  summary: string
  status: keyof typeof statusLabels
  /** Other words people search for. */
  words?: string
  sections: readonly Section[]
  /** The page the guide is about. */
  open: { label: string, href: string }
}

const money = (amount: number) => `$${amount.toFixed(2)}`

/** In reading order, which is also the order of "Next". */
export const guides: readonly Guide[] = [
  {
    slug: 'start-here', group: 'start', icon: PiRocketLaunchDuotone, status: 'works',
    title: 'Start here',
    summary: 'What Shellter is, what you can use today, and what is still a preview.',
    words: 'intro introduction overview begin what is shellter',
    sections: [
      { heading: 'What Shellter is', text: ['Shellter is a cloud computer you open in a browser tab. You choose a system and how strong it should be, and the heavy work happens in a data center instead of on your own device.', 'We are still building it. A real system does not run yet, so these guides say which parts work and which are a preview.'] },
      { heading: 'What you can do today', rows: [['Part', 'State'], ['Account, early access, support tickets', 'Works'], ['Windows 11 and macOS demos', 'Work, but are copies made for the web'], ['Linux terminal', 'Works on its own made-up files'], ['Region map', 'Works, with example prices'], ['Dashboard', 'Preview: desktops are pictures'], ['Shell Store', 'Preview: apps do not open yet']] },
      { heading: 'A good first five minutes', steps: ['Open the Windows 11 demo and click around.', 'Request early access, so we can email you when it is approved.', 'Create an account and open the dashboard.', 'Create a desktop there to see how it will work.'] },
    ],
    open: { label: 'Try the Windows 11 demo', href: '/operating-systems/windows/try' },
  },
  {
    slug: 'your-account', group: 'start', icon: PiUserDuotone, status: 'works',
    title: 'Your account',
    summary: 'Create an account, confirm your email, sign in, and set a new password.',
    words: 'login log in sign up register forgot reset email google github',
    sections: [
      { heading: 'Create an account', steps: ['Open **Sign up** at the top of any page.', `Enter your name, your email and a password of at least ${minPasswordLength} characters.`, 'Choose **Create account**.', 'Open the link we email you. Your account works once the email is confirmed.'], note: 'Google and GitHub may say they are not available yet. Use your email in that case.' },
      { heading: 'Set a new password', steps: ['On the sign in page, choose the link for a forgotten password.', 'Enter your email and choose **Send reset link**.', 'Open the link in the email and type a new password.', 'Choose **Save password**.'], text: ['Each link works once and expires after a while. Always use the one in the newest email.'] },
      { heading: 'The email did not arrive', points: ['Check your spam folder.', 'Wait three minutes, then choose **Send again**.', 'Check the address for a typo. For your safety we do not say whether an address has an account.'] },
      { heading: 'Sign out', text: ['Open your picture at the top of the page, or use **Sign out** in the dashboard. This signs out the browser you are in. Other devices stay signed in.'] },
    ],
    open: { label: 'Create an account', href: '/sign-up' },
  },
  {
    slug: 'early-access', group: 'start', icon: PiDoorOpenDuotone, status: 'works',
    title: 'Early access',
    summary: 'Ask to be one of the first people in, and know what happens next.',
    words: 'waitlist invite join request beta',
    sections: [
      { heading: 'Send a request', steps: ['Open the early access page.', 'Enter your name and email.', 'Choose the system you want to run first, and its version.', 'If you like, tell us what you will use it for.', 'Choose **Request access**. The pass beside the form changes to Requested.'] },
      { heading: 'What happens next', text: ['You get a confirmation email. A person reads each request, and we write again when yours is approved. We do not have dates to promise yet.'] },
      { heading: 'Good to know', points: ['You do not need an account to ask.', 'Your email is used only to answer the request.', 'Nothing is charged.'] },
    ],
    open: { label: 'Request early access', href: '/early-access' },
  },
  {
    slug: 'create-a-desktop', group: 'desktops', icon: PiMonitorDuotone, status: 'preview',
    title: 'Create a desktop',
    summary: 'Make, start, stop and delete desktops in the dashboard.',
    words: 'dashboard playground machine new start stop restart delete remove full screen',
    sections: [
      { heading: 'Make one', steps: ['Sign in and open the dashboard.', 'Choose **New desktop**.', 'Pick a system, a version and a size.', 'Choose **Create and start**.'], text: [`It starts in the region closest to you with ${storageSizes[0]} GB of storage. You can change both later. You can have up to ${maxMachines} desktops.`], note: 'This is a preview. The desktop is a picture, nothing is charged, and it is remembered only in this browser.' },
      { heading: 'Start and stop', rows: [['Button', 'What it does'], ['Start', 'Turns the desktop on'], ['Stop', 'Turns it off, and its hourly price stops'], ['Restart', 'Turns it off and on again'], ['Full screen', 'Fills your screen. Press Esc to leave']] },
      { heading: 'Delete one', text: ['Choose the bin icon, then confirm. This cannot be undone. If you only want to stop the hourly price, stop the desktop instead.'] },
    ],
    open: { label: 'Open the dashboard', href: '/dashboard' },
  },
  {
    slug: 'systems-and-versions', group: 'desktops', icon: PiStackDuotone, status: 'preview',
    title: 'Systems and versions',
    summary: 'Pick between Windows, macOS and Linux, and get a version from its maker.',
    words: 'windows mac macos linux ubuntu iso download install distribution operating system',
    sections: [
      { heading: 'What you can pick', rows: [['System', 'Choices'], ['Windows', `${windowsVersions.length} versions, ${windowsVersions[0].name} to ${windowsVersions.at(-1)!.name}`], ['macOS', `${macVersions.length} versions, ${macVersions[0].name} to ${macVersions.at(-1)!.name}`], ['Linux', `${distros.length} distributions, such as Ubuntu and Fedora`]], note: 'In the preview each version is a picture. Which ones we will offer for real is not decided.' },
      { heading: 'Install a version', steps: ['Open the page of a system.', 'Pick a version and choose **Install**.', 'Choose **Install in Shellter Cloud** to open the dashboard with that version picked.'] },
      { heading: 'Get it for your own computer', text: ['The same window links to the official download page, when the maker still has one. We link only to the makers themselves. Their license rules apply.'] },
      { heading: 'Not sure which one?', points: ['Windows: most apps and games are made for it.', 'macOS: familiar if you use a Mac or an iPhone.', 'Linux: free, and good for coding. Start with Ubuntu or Linux Mint.'] },
    ],
    open: { label: 'See every Windows version', href: '/operating-systems/windows' },
  },
  {
    slug: 'power-and-storage', group: 'desktops', icon: PiCpuDuotone, status: 'preview',
    title: 'Power and storage',
    summary: 'Choose a size, change it later, and add disk space.',
    words: 'cpu ram memory processor size compute disk upgrade slow',
    sections: [
      { heading: 'The three sizes', rows: [['Size', 'Processor', 'Memory', 'Good for'], ...sizes.map(({ label, cpu, ram }, index) => [label, `${cpu} CPU`, `${ram} GB`, ['Email and browsing', 'Coding and many tabs', 'Video, 3D, large projects'][index]])], note: 'These sizes are examples, not final plans.' },
      { heading: 'Change the size', steps: ['Open the desktop in the dashboard.', 'Choose **Stop**. A running desktop cannot change size.', 'Open **Compute** and pick a size.', 'Choose **Start**.'] },
      { heading: 'Add storage', text: [`Open **Storage** and pick ${storageSizes.slice(0, -1).join(', ')} or ${storageSizes.at(-1)} GB. The desktop can keep running. Storage only grows: a smaller disk might not fit your files, so start small.`] },
    ],
    open: { label: 'Open the dashboard', href: '/dashboard' },
  },
  {
    slug: 'regions', group: 'desktops', icon: PiGlobeHemisphereWestDuotone, status: 'works',
    title: 'Regions and delay',
    summary: 'Choose where a desktop runs, so it feels fast.',
    words: 'location latency ping lag map country server data center',
    sections: [
      { heading: 'Why it matters', text: ['Every click travels to the region and the new picture travels back. The farther away, the longer you wait. For most people the closest region is the right one.'] },
      { heading: 'Compare regions', steps: ['Open the region map.', 'Choose **Go to the closest region**, or pick one on the map or in the list.', 'Change the desktop size to see its example price there.'], text: [`There are ${regions.length} regions. The address of the page keeps your choice, so you can send the link to someone.`], note: 'The delay is estimated from the distance, not measured. We guess where you are from the time zone of your device.' },
      { heading: 'Move a desktop', text: ['Stop the desktop, open **Region** in the dashboard and pick another one. In the preview this only changes the numbers.'] },
    ],
    open: { label: 'Open the region map', href: '/infra/regions' },
  },
  {
    slug: 'cost', group: 'desktops', icon: PiCurrencyCircleDollarDuotone, status: 'preview',
    title: 'What it costs',
    summary: 'How the example prices work. Today nothing is charged.',
    words: 'price pricing money bill billing pay payment free plan',
    sections: [
      { heading: 'Today', text: ['Nothing. You cannot buy anything on Shellter yet, and we never ask for a card. The prices you see are examples that show how it could work.'] },
      { heading: 'How an example price is made', text: [`Processors x ${money(baseRate)} an hour x the price level of the region. In the cheapest regions that gives:`], rows: [['Size', 'An hour', '8 hours a day, 30 days'], ...sizes.map(({ label, cpu }) => [label, money(cpu * baseRate), money(cpu * baseRate * 8 * 30)])] },
      { heading: 'See your own numbers', text: ['Open **Cost** in the dashboard and move the slider to the hours you work each day. Only a running desktop counts toward the hourly price.'] },
    ],
    open: { label: 'Open the dashboard', href: '/dashboard' },
  },
  {
    slug: 'install-apps', group: 'apps', icon: PiSquaresFourDuotone, status: 'preview',
    title: 'Install apps',
    summary: 'Collect apps in the Shell Store and find them again in My Apps.',
    words: 'shell store software program my apps remove uninstall',
    sections: [
      { heading: 'Get an app', steps: ['Open the Shell Store.', 'Search, or pick a category.', 'Choose **Install**.'], text: ['You need no account to do this.'], note: 'This is a preview. Apps do not open yet, and your list is kept only in this browser.' },
      { heading: 'Find it again', text: ['Open **My Apps**, which asks you to sign in. Switch between the systems there to see how your apps follow you. The dashboard shows the same list under **Apps**.'] },
      { heading: 'Remove an app', text: ['Choose **Remove** beside the app. You can install it again at any time.'] },
    ],
    open: { label: 'Open the Shell Store', href: '/shell-store' },
  },
  {
    slug: 'windows-and-mac-demos', group: 'apps', icon: PiAppWindowDuotone, status: 'works',
    title: 'Windows and macOS demos',
    summary: 'Use a look-alike desktop in your browser, with no account.',
    words: 'sandbox try test windows 11 macos guest',
    sections: [
      { heading: 'Open a demo', steps: ['Open the Windows or the Mac page and scroll to the demo.', 'Choose **Open on its own page** for more room.', 'In Windows 11, click the screen and sign in as Guest.'] },
      { heading: 'Things to try', points: ['Windows 11: open the Start menu, then move and resize a window.', 'macOS: open Finder, or type `ls` in Terminal.', 'macOS: change the wallpaper.'] },
      { heading: 'What it is not', text: ['The demos are copies of the desktops made for the web, not real systems. You cannot install programs in them, and nothing is saved. **Restart** brings everything back to the beginning.'] },
    ],
    open: { label: 'Try the macOS demo', href: '/operating-systems/mac/try' },
  },
  {
    slug: 'linux-commands', group: 'apps', icon: PiTerminalWindowDuotone, status: 'works',
    title: 'Linux terminal commands',
    summary: 'Every command the small terminal on the Linux page knows.',
    words: 'shell bash console command line ls cat rm',
    sections: [
      { heading: 'Commands', rows: [['Type', 'To'], ['`ls`', 'List the files'], ['`cat notes.md`', 'Read a file'], ['`touch new.txt`', 'Make an empty file'], ['`echo hello > new.txt`', 'Write text to a file'], ['`echo more >> new.txt`', 'Add a line to a file'], ['`cp notes.md copy.md`', 'Copy a file'], ['`mv copy.md old.md`', 'Rename a file'], ['`rm old.md`', 'Delete a file'], ['`grep kernel notes.md`', 'Find a word in a file'], ['`clear`', 'Empty the terminal'], ['`help`', 'Show this list']] },
      { heading: 'Shortcuts', points: ['Press the up arrow to get your last command back.', 'Use `*` for many files at once, as in `rm *.txt`.', 'Put quotes around a name with spaces: `cat "my file.txt"`.'] },
      { heading: 'It is safe to break', text: ['The terminal is not a real Linux. It works on a few made-up files and cannot touch your computer. **Reset** brings the files back.'] },
    ],
    open: { label: 'Open the terminal', href: '/operating-systems/linux' },
  },
  {
    slug: 'support-tickets', group: 'help', icon: PiLifebuoyDuotone, status: 'works',
    title: 'Support tickets',
    summary: 'Ask for help, keep your number, and read our answer.',
    words: 'contact email help problem question number answer',
    sections: [
      { heading: 'Send a ticket', steps: ['Open the support page.', 'Pick a topic and write what you did and what you saw.', 'Choose **Print my ticket**.', 'Keep the ticket number. We also email it to you.'], note: 'Never send passwords in a ticket.' },
      { heading: 'Read our answer', steps: ['On the support page, open **Check a ticket**.', 'Enter the ticket number and the email you used.', 'Choose **Print the update**.'], text: ['We do not send an email when we answer, so please look here.'] },
      { heading: 'See and close all your tickets', steps: ['Sign in with the email you used for the ticket.', 'On the support page, open **Raised tickets**.', 'To close one, choose **Close ticket**, then **Yes, close it**.'], note: 'You cannot open a closed ticket again. Send a new one instead.' },
      { heading: 'What the steps mean', rows: [['Step', 'Meaning'], ['Received', 'It is in our list'], ['We are on it', 'Someone is working on it'], ['Answered', 'There is an answer to read'], ['Closed', 'Finished. Send a new ticket if you need more help']] },
    ],
    open: { label: 'Raise a support ticket', href: '/help/support-ticket' },
  },
  {
    slug: 'fix-a-problem', group: 'help', icon: PiWrenchDuotone, status: 'works',
    title: 'Fix a problem',
    summary: 'Quick answers for the things that go wrong most often.',
    words: 'error broken not working troubleshoot blank empty bug',
    sections: [
      { heading: 'I cannot sign in', points: ['“The email or password is wrong”: check both, or set a new password.', '“Confirm your email first”: open the link in our email.', '“Too many attempts”: wait a few minutes.'] },
      { heading: 'My desktops or apps are gone', text: ['In the preview they are kept in one browser. They are missing in another browser, on another device, in a private window, or after you clear site data. We cannot bring them back.'] },
      { heading: 'A demo stays empty', points: ['Reload the page.', 'Turn off ad or script blockers for this site.', 'Try another browser.'] },
      { heading: 'A size or region cannot be changed', text: ['The desktop is running. Stop it first, then change it.'] },
    ],
    open: { label: 'Raise a support ticket', href: '/help/support-ticket' },
  },
  {
    slug: 'what-we-keep', group: 'help', icon: PiDatabaseDuotone, status: 'works',
    title: 'What is kept, and where',
    summary: 'What stays in your browser and what is stored with us.',
    words: 'privacy data security storage cookies delete account',
    sections: [
      { heading: 'Only in your browser', points: ['The desktops in your dashboard.', 'The apps you installed from the Shell Store.', 'Which notifications you have read.', 'Your sign-in, so you do not have to type it each time.'], text: ['Clearing the site data in your browser removes all of these.'] },
      { heading: 'Stored with us', points: ['Your account: name and email. Your password is stored only in scrambled form.', 'The internet address and browser of each device that is signed in.', 'Your early access request: what you entered in the form.', 'Your support tickets and our answers.'] },
      { heading: 'Not kept at all', points: ['What you do in the Windows and macOS demos.', 'What you type in the Linux terminal.'] },
      { heading: 'Have something removed', text: ['There is no button for this yet. Send a support ticket from the email in question.'], note: 'This is the short version. The privacy policy has all of it, with who handles it and your rights.' },
    ],
    open: { label: 'Read the privacy policy', href: '/privacy' },
  },
]
