import type { OsPageContent } from '../OsPage'
import { macDemo } from '../Sandbox'
import { macVersions } from './macVersions'

export const macContent: OsPageContent = {
  versions: macVersions,
  demo: macDemo,
  pageTitle: 'macOS',
  title: 'Every macOS, in a browser tab',
  description: 'From Cheetah in 2001 to Golden Gate today. See how each one looked, then try a Mac desktop further down.',
  timeline: 'Choose a macOS version',
  support: 'Apple security updates',
  apps: 'A few from the Shell Store that run on current macOS.',
  legal: 'Mac and macOS are trademarks of Apple Inc. Shellter is not affiliated with or endorsed by Apple. The desktops at the top of this page are our own simplified drawings.',
  eras: [
    { label: '2001 to 2005', from: 2001, to: 2005 },
    { label: '2007 to 2013', from: 2007, to: 2013 },
    { label: '2014 to 2019', from: 2014, to: 2019 },
    { label: '2020 to today', from: 2020, to: 2026 },
  ],
  install: {
    download: 'Get the installer from Apple',
    downloadDetail: 'Opens Apple’s own guide with the download steps. You need a Mac that can run this version.',
    noDownload: 'No installer to download',
    noDownloadDetail: 'Apple’s download guide does not offer this version.',
  },
  questions: [
    { question: 'Do I need a Mac?', answer: 'Not for this page or the demo: both run in any browser. Apple’s own installers only work on a Mac.' },
    { question: 'Is the demo a real macOS?', answer: 'No. It is a copy of the desktop made for the web, so you can get a feel for it. Nothing you do in it is saved.' },
    { question: 'Will Shellter run real macOS?', answer: 'That is the plan, but it is not settled. Apple’s license only allows macOS on Apple computers, so it has to run on real Macs. We will say here which versions you can get once we know.' },
    { question: 'Where does the installer come from?', answer: 'From Apple. We link to its own guide, which covers most versions since Lion. Copies on other sites can carry malware, so we do not link to them.' },
    { question: 'Are the older versions safe to use?', answer: 'Apple usually sends security updates to the newest version and the two before it, and fixes some problems only in the newest. Keep banking and passwords on a version that still gets them.' },
    { question: 'Can I use it today?', answer: 'You can use the demo on this page now. Shellter desktops are still in development. Request early access and we will email you when your request is approved.' },
  ],
}
