import type { InstallCopy, OsDetailsContent } from '../OsPage'
import { distros } from './distros'
import type { ShellFile } from './shell'

export const linuxCopy = {
  title: 'Linux',
  tagline: 'Everything is a file.',
  description: 'That is an old idea behind Linux, so here are eight kinds of Linux as files. Same core, different makers. Open one to see who it is for.',
  choose: 'Choose a Linux distribution',
  since: 'Since',
  updates: 'Updates',
  command: 'Install an app, here GIMP',
  terminal: {
    title: 'Talk to your files',
    description: 'Type a command and watch the files react. Or click a file, and the terminal reads it for you.',
    files: 'Files in /home/guest',
    empty: 'No files left. Reset brings them back.',
    label: 'Terminal',
    input: 'Type a command',
    try: 'Try one',
    reset: 'Reset',
    welcome: 'Type help, or click a file.',
    note: 'A small terminal made for this page, with its own files. It is not a real Linux, and it forgets everything when you leave.',
  },
}

export const suggestions = ['ls', 'cat todo.txt', 'cp notes.md copy.md', 'echo hello > new.txt', 'rm *.txt'] as const

export const homeFiles: readonly ShellFile[] = [
  { name: 'todo.txt', body: '[x] open a terminal\n[ ] make a file\n[ ] delete it again' },
  { name: 'notes.md', body: '# Notes\nThe core is called the kernel.\nA distribution is the kernel plus everything around it.' },
  { name: 'budget.csv', body: 'item,price\nLinux,0\ncoffee,4' },
  { name: 'photo.png', body: 'PNG picture, 640 x 480. A terminal cannot show it.' },
  { name: 'backup.gz', body: 'Compressed data. Unpack it first to read it.' },
  { name: 'hello.sh', body: '#!/bin/bash\necho "Hello from Shellter"' },
]

export const fileColors: Record<string, string> = { txt: '#667079', md: '#3f4649', csv: '#0f766e', png: '#db2777', gz: '#a16207', sh: '#1f7a3f' }

/** Text after the last dot; without one it is plain text, as on Linux. */
export const typeOf = (name: string) => /.\.([^.]+)$/.exec(name)?.[1].toLowerCase() ?? 'file'

export const linuxInstall: InstallCopy = {
  download: 'Get the file from its makers',
  downloadDetail: 'Opens the official download page of this distribution. The download is free.',
  noDownload: 'No file to download',
  noDownloadDetail: 'The makers do not offer one.',
}

export const linuxDetails: OsDetailsContent = {
  versions: distros,
  apps: 'A few from the Shell Store that have a Linux version.',
  legal: 'Linux is a registered trademark of Linus Torvalds. The names and logos of the distributions belong to their owners. Shellter is not affiliated with or endorsed by any of them. The desktops on this page are our own simplified drawings.',
  questions: [
    { question: 'What is a distribution?', answer: 'Linux itself is only the core, called the kernel. A distribution adds the rest: a desktop, apps, and a way to install and update them. That is why there are so many, and why they look different.' },
    { question: 'Which one should I start with?', answer: 'Ubuntu or Linux Mint. Both are made for people who are new to Linux, and most guides you find online are written for them. You can move to another one later and take your files with you.' },
    { question: 'Is Linux free?', answer: 'Every distribution on this page is free to download and use. Some makers sell support to companies.' },
    { question: 'Will my Windows apps run?', answer: 'Some do, through a tool called Wine, and some do not. Many popular apps have a Linux version or run in the browser. Check the ones you need before you switch.' },
    { question: 'Is the terminal on this page real?', answer: 'No. It knows a few commands and works on six made-up files. Nothing you type is run on a computer or sent anywhere.' },
    { question: 'Can I use it today?', answer: 'You can try the terminal now, and get any distribution from its makers. Shellter desktops are still in development. Request early access and we will email you when your request is approved.' },
  ],
}
