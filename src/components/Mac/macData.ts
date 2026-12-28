import bigSur from '../../assets/images/mac/big-sur.webp'
import monterey from '../../assets/images/mac/monterey.webp'
import ventura from '../../assets/images/mac/ventura.webp'
import type { Era, InstallCopy, OsDetailsContent } from '../OsPage'
import { macVersions } from './macVersions'

export const macCopy = {
  title: 'macOS',
  versions: 'Choose a macOS version',
  story: {
    label: 'Up close',
    description: 'The pictures come from the demo further down this page. Open it and use the desktop yourself.',
    title: 'Big Sur, Monterey and Ventura on a MacBook.',
    versions: 'Version on the MacBook',
  },
  board: { label: 'All versions', title: 'Every macOS on the board', eras: 'Years', support: 'Apple security updates' },
}

export const facts = [
  { value: String(macVersions.length), text: 'Versions, from 10.0 to 27.' },
  { value: String(macVersions[macVersions.length - 1].year - macVersions[0].year), text: 'Years between the first one and the current one.' },
  { value: '7', text: 'Apps you can open in the demo on this page.' },
] as const

/** Shown one after the other on the MacBook, oldest first. The pictures are screenshots of our own demo, OS/macos. */
export const closeUps = [
  { short: '11', picture: bigSur },
  { short: '12', picture: monterey },
  { short: '13', picture: ventura },
].map(({ short, picture }) => ({ picture, version: macVersions.find((version) => version.short === short)! }))

export const macEras: readonly Era[] = [
  { label: '2001 to 2005', from: 2001, to: 2005 },
  { label: '2007 to 2013', from: 2007, to: 2013 },
  { label: '2014 to 2019', from: 2014, to: 2019 },
  { label: '2020 to today', from: 2020, to: 2026 },
]

export const macInstall: InstallCopy = {
  download: 'Get the installer from Apple',
  downloadDetail: 'Opens Apple’s own guide with the download steps. You need a Mac that can run this version.',
  noDownload: 'No installer to download',
  noDownloadDetail: 'Apple’s download guide does not offer this version.',
}

/** Store categories shown as folders. */
export const macFolders: readonly string[] = ['design', 'coding', 'video', 'office']

export const macDetails: OsDetailsContent = {
  versions: macVersions,
  apps: 'A few from the Shell Store that run on current macOS.',
  legal: 'Mac and macOS are trademarks of Apple Inc. Shellter is not affiliated with or endorsed by Apple. The desktops on this page are our own simplified drawings, except for the demo and its pictures on the MacBook.',
  questions: [
    { question: 'Do I need a Mac?', answer: 'Not for this page or the demo: both run in any browser. Apple’s own installers only work on a Mac.' },
    { question: 'Is the demo a real macOS?', answer: 'No. It is a copy of the desktop made for the web, so you can get a feel for it. Nothing you do in it is saved.' },
    { question: 'Will Shellter run real macOS?', answer: 'That is the plan, but it is not settled. Apple’s license only allows macOS on Apple computers, so it has to run on real Macs. We will say here which versions you can get once we know.' },
    { question: 'Where does the installer come from?', answer: 'From Apple. We link to its own guide, which covers most versions since Lion. Copies on other sites can carry malware, so we do not link to them.' },
    { question: 'Are the older versions safe to use?', answer: 'Apple usually sends security updates to the newest version and the two before it, and fixes some problems only in the newest. Keep banking and passwords on a version that still gets them.' },
    { question: 'Can I use it today?', answer: 'You can use the demo on this page now. Shellter desktops are still in development. Request early access and we will email you when your request is approved.' },
  ],
}
