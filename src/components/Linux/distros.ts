import type { IconType } from 'react-icons'
import { SiAlpinelinux, SiArchlinux, SiDebian, SiFedora, SiKalilinux, SiLinuxmint, SiOpensuse, SiUbuntu } from 'react-icons/si'
import type { OsVersion } from '../OsPage'
import { AlpineScreen, ArchScreen, DebianScreen, FedoraScreen, KaliScreen, MintScreen, OpensuseScreen, UbuntuScreen } from './DistroScreens'

export interface Distro extends OsVersion {
  logo: IconType
  color: string
  /** Ending of its packages. */
  format: string
  updates: string
  /** Installs the same app everywhere, so the commands can be compared. */
  command: string
}

/** `year` is the first release. No version numbers: they change every few months. The last one is the default in the dashboard. */
export const distros: readonly Distro[] = [
  {
    name: 'Kali Linux', short: 'Kali', year: 2013, tint: '#dde6f7', color: '#2f62bd', logo: SiKalilinux, screen: KaliScreen, format: 'deb',
    line: 'A toolbox for security testers. Not meant for everyday use.', features: ['Security tools ready to go', 'Built on Debian', 'For systems you are allowed to test'],
    updates: 'All the time, with a fresh image every few months', command: 'sudo apt install gimp', download: 'https://www.kali.org/get-kali/',
  },
  {
    name: 'Alpine Linux', short: 'Alpine', year: 2005, tint: '#dbe9f1', color: '#0d597f', logo: SiAlpinelinux, screen: AlpineScreen, format: 'apk',
    line: 'Tiny and quick. Popular inside containers.', features: ['Very small download', 'Starts with a command line', 'Only what you add'],
    updates: 'A new release about every six months', command: 'apk add gimp', download: 'https://alpinelinux.org/downloads/',
  },
  {
    name: 'Arch Linux', short: 'Arch', year: 2002, tint: '#d8ecf9', color: '#1277ab', logo: SiArchlinux, screen: ArchScreen, format: 'pkg',
    line: 'You build it yourself, piece by piece, and learn how it works.', features: ['Starts with a command line', 'Newest software first', 'A famous wiki'],
    updates: 'All the time, there are no big releases', command: 'sudo pacman -S gimp', download: 'https://archlinux.org/download/',
  },
  {
    name: 'openSUSE', short: 'openSUSE', year: 2005, tint: '#e2f1d3', color: '#4c8a12', logo: SiOpensuse, screen: OpensuseScreen, format: 'rpm',
    line: 'Two speeds: Leap stays calm, Tumbleweed is always new.', features: ['Choose your pace', 'Undo a bad update with snapshots', 'Several desktops to pick from'],
    updates: 'Tumbleweed all the time, Leap in set releases', command: 'sudo zypper install gimp', download: 'https://get.opensuse.org/',
  },
  {
    name: 'Fedora', short: 'Fedora', year: 2003, tint: '#dbe8f8', color: '#2f6fb0', logo: SiFedora, screen: FedoraScreen, format: 'rpm',
    line: 'New ideas arrive here early. A favorite of developers.', features: ['Recent software', 'A clean GNOME desktop', 'Supported by Red Hat'],
    updates: 'A new release about every six months', command: 'sudo dnf install gimp', download: 'https://fedoraproject.org/workstation/download',
  },
  {
    name: 'Debian', short: 'Debian', year: 1993, tint: '#f8dde6', color: '#c00a48', logo: SiDebian, screen: DebianScreen, format: 'deb',
    line: 'Slow on purpose. Ubuntu, Mint and Kali are built on it.', features: ['Very stable', 'Made by volunteers', 'Good for servers'],
    updates: 'A new release about every two years', command: 'sudo apt install gimp', download: 'https://www.debian.org/distrib/',
  },
  {
    name: 'Linux Mint', short: 'Mint', year: 2006, tint: '#e3f3d6', color: '#4a8c26', logo: SiLinuxmint, screen: MintScreen, format: 'deb',
    line: 'Coming from Windows? This one feels familiar.', features: ['A start menu and a taskbar', 'Kind to older computers', 'Built on Ubuntu'],
    updates: 'Follows the long-term releases of Ubuntu', command: 'sudo apt install gimp', download: 'https://www.linuxmint.com/download.php',
  },
  {
    name: 'Ubuntu', short: 'Ubuntu', year: 2004, tint: '#fbe3d9', color: '#d9480f', logo: SiUbuntu, screen: UbuntuScreen, format: 'deb',
    line: 'New to Linux? A good place to start.', features: ['Easy to install', 'Lots of help online', 'Runs on laptops and servers'],
    updates: 'Every six months, and a long-term release every two years', command: 'sudo apt install gimp', download: 'https://ubuntu.com/download/desktop',
  },
]
