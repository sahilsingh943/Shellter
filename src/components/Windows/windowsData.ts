/** Years are inclusive and cover every version. */
export const eras = [
  { label: '1985 to 1993', from: 1985, to: 1993 },
  { label: '1995 to 2000', from: 1995, to: 2000 },
  { label: '2001 to 2009', from: 2001, to: 2009 },
  { label: '2012 to today', from: 2012, to: 2021 },
] as const

/** Matches the order of `sizes` in howItWorksData. */
export const sizeUses = ['Browsing, email and documents', 'Coding, photo editing and many tabs', 'Video, 3D and large projects'] as const

/** Ids from the Shell Store catalog. */
export const appIds: readonly string[] = ['libreoffice', 'vscodium', 'blender', 'gimp', 'obs-studio', 'audacity', 'firefox', 'steam']

export const questions = [
  { question: 'Do I need a Windows PC?', answer: 'No. Windows runs in the cloud and shows up in your browser, so a Mac, a Chromebook, a tablet or a phone can open it.' },
  { question: 'Where are my files?', answer: 'On your cloud desktop. Close the tab on one device and open it on another, and they are still there.' },
  { question: 'Is a Windows license included?', answer: 'We have not settled this yet. We will tell you what is included, and what it costs, before you pay for anything.' },
  { question: 'Where does the ISO file come from?', answer: 'From Microsoft. We link to its own download pages for Windows 10 and 11, and you need your own license to activate them. Microsoft no longer offers the older files to the public, and copies on other sites can carry malware, so we do not link to them.' },
  { question: 'Are the older versions safe to use?', answer: 'Microsoft sends regular security fixes only for Windows 11. Use the older ones for the software that needs them, and keep banking and passwords on Windows 11.' },
  { question: 'Can I use it today?', answer: 'Not yet. Shellter is still in development. Request early access and we will email you when your request is approved.' },
] as const

export const windowsCopy = {
  title: 'Every Windows, in a browser tab',
  description: 'From 1985 to today. Pick a version and open it from any computer, tablet or phone.',
  timeline: 'Choose a Windows version',
  compare: { title: 'Which one do you need?', eras: 'Years', support: 'Microsoft support' },
  sizes: { title: 'As strong as the job', description: 'Pick a size when you create your desktop. These are examples, not final plans.' },
  apps: { title: 'Bring your apps', description: 'A few from the Shell Store that run on current Windows.', action: 'Open the Shell Store' },
  questions: 'Good questions',
  legal: 'Windows is a trademark of Microsoft. Shellter is not affiliated with or endorsed by Microsoft.',
}

export const installCopy = {
  action: 'Install',
  close: 'Close',
  cloud: 'Install in Shellter Cloud',
  cloudDetail: 'Create a desktop with this version. This is a preview for now: you see a picture of it, not a running system.',
  iso: 'Download the ISO file',
  isoDetail: 'Opens the download page at Microsoft. You need your own license.',
  noIso: 'No ISO file to download',
  noIsoDetail: 'Microsoft no longer offers this version to the public.',
}
