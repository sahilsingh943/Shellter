import {
  PiChatCircleDuotone,
  PiCodeDuotone,
  PiCubeDuotone,
  PiFilmSlateDuotone,
  PiGameControllerDuotone,
  PiGlobeHemisphereWestDuotone,
  PiMusicNotesDuotone,
  PiNotebookDuotone,
  PiPaletteDuotone,
} from 'react-icons/pi'
import { FaApple, FaCloud, FaLinux, FaWindows } from 'react-icons/fa'
import {
  SiAnki, SiArdour, SiAudacity, SiBitwarden, SiBlender, SiBrave, SiDavinciresolve, SiDbeaver, SiElement, SiFirefoxbrowser,
  SiFreecad, SiGimp, SiGodotengine, SiInkscape, SiJoplin, SiJupyter, SiKdenlive, SiKeepassxc, SiKrita, SiLibreoffice, SiLogseq,
  SiLuanti, SiNeovim, SiNextcloud, SiObsidian, SiObsstudio, SiOpenscad, SiPenpot, SiPostman, SiRetroarch, SiSignal, SiSteam,
  SiTelegram, SiThunderbird, SiVlcmediaplayer, SiVscodium, SiZedindustries,
} from 'react-icons/si'
import type { IconType } from 'react-icons'

export const storeCopy = {
  title: 'Install once, open on every system',
  description: 'Your apps belong to your Shellter account, not to one desktop. Get them here and find them on Windows, macOS, Linux and Shellter.',
  search: 'Search apps',
  all: 'All apps',
  install: 'Install',
  view: 'View',
  remove: 'Remove',
  note: 'This is a preview of the store. Installs are saved only in this browser, and apps will open once Shellter desktops are ready.',
}

export const myAppsCopy = {
  heading: 'The same apps, wherever you sign in',
  description: 'Switch the system. Your apps stay with you.',
  listHeading: 'Installed',
  emptyHeading: 'No apps here yet',
  emptyDescription: 'Install an app from the store and it will show up on every system you use.',
  emptyAction: 'Browse apps',
}

export const signInCopy = {
  heading: 'Sign in to see your apps',
  description: 'My Apps is tied to your account, so your apps can follow you to any system.',
  signIn: 'Sign in',
  signUp: 'Create account',
  back: 'Keep browsing apps',
}

export const categories = [
  { id: 'video', label: 'Video editing', icon: PiFilmSlateDuotone },
  { id: 'design', label: 'Designing', icon: PiPaletteDuotone },
  { id: 'coding', label: 'Coding', icon: PiCodeDuotone },
  { id: '3d', label: '3D and game making', icon: PiCubeDuotone },
  { id: 'audio', label: 'Music and media', icon: PiMusicNotesDuotone },
  { id: 'office', label: 'Office and notes', icon: PiNotebookDuotone },
  { id: 'chat', label: 'Mail and chat', icon: PiChatCircleDuotone },
  { id: 'internet', label: 'Web and security', icon: PiGlobeHemisphereWestDuotone },
  { id: 'games', label: 'Games', icon: PiGameControllerDuotone },
] as const

export type CategoryId = (typeof categories)[number]['id']

export interface StoreApp {
  id: string
  name: string
  tagline: string
  category: CategoryId
  icon: IconType
  /** Tile behind the white logo. */
  color: string
}

/** Example catalog. Every app here has a version for, or runs in a browser on, Windows, macOS and Linux. */
export const apps: readonly StoreApp[] = [
  { id: 'kdenlive', name: 'Kdenlive', tagline: 'Edit video on many tracks', category: 'video', icon: SiKdenlive, color: '#3f6ea6' },
  { id: 'davinci-resolve', name: 'DaVinci Resolve', tagline: 'Edit, grade color and mix', category: 'video', icon: SiDavinciresolve, color: '#233a51' },
  { id: 'obs-studio', name: 'OBS Studio', tagline: 'Record and stream your screen', category: 'video', icon: SiObsstudio, color: '#302e31' },
  { id: 'gimp', name: 'GIMP', tagline: 'Retouch and edit photos', category: 'design', icon: SiGimp, color: '#5c5543' },
  { id: 'inkscape', name: 'Inkscape', tagline: 'Draw logos and vector art', category: 'design', icon: SiInkscape, color: '#1d1f20' },
  { id: 'krita', name: 'Krita', tagline: 'Paint and sketch by hand', category: 'design', icon: SiKrita, color: '#a63d8f' },
  { id: 'penpot', name: 'Penpot', tagline: 'Design screens together', category: 'design', icon: SiPenpot, color: '#2b2f36' },
  { id: 'vscodium', name: 'VSCodium', tagline: 'Code editor with extensions', category: 'coding', icon: SiVscodium, color: '#2f80ed' },
  { id: 'zed', name: 'Zed', tagline: 'Fast editor for teams', category: 'coding', icon: SiZedindustries, color: '#084ccf' },
  { id: 'neovim', name: 'Neovim', tagline: 'Edit text from the keyboard', category: 'coding', icon: SiNeovim, color: '#3f7d34' },
  { id: 'jupyter', name: 'Jupyter', tagline: 'Notebooks for data work', category: 'coding', icon: SiJupyter, color: '#d9641a' },
  { id: 'dbeaver', name: 'DBeaver', tagline: 'Browse any database', category: 'coding', icon: SiDbeaver, color: '#382923' },
  { id: 'postman', name: 'Postman', tagline: 'Build and test APIs', category: 'coding', icon: SiPostman, color: '#e8552a' },
  { id: 'blender', name: 'Blender', tagline: 'Model, animate and render', category: '3d', icon: SiBlender, color: '#d96b09' },
  { id: 'godot', name: 'Godot', tagline: 'Make 2D and 3D games', category: '3d', icon: SiGodotengine, color: '#3d7aa6' },
  { id: 'freecad', name: 'FreeCAD', tagline: 'Design parts to build', category: '3d', icon: SiFreecad, color: '#b3303d' },
  { id: 'openscad', name: 'OpenSCAD', tagline: 'Write 3D models as code', category: '3d', icon: SiOpenscad, color: '#8a6d10' },
  { id: 'audacity', name: 'Audacity', tagline: 'Record and cut sound', category: 'audio', icon: SiAudacity, color: '#1f2fc4' },
  { id: 'ardour', name: 'Ardour', tagline: 'Mix and record music', category: 'audio', icon: SiArdour, color: '#b52a35' },
  { id: 'vlc', name: 'VLC', tagline: 'Play almost any file', category: 'audio', icon: SiVlcmediaplayer, color: '#e67300' },
  { id: 'libreoffice', name: 'LibreOffice', tagline: 'Documents, sheets and slides', category: 'office', icon: SiLibreoffice, color: '#148a10' },
  { id: 'obsidian', name: 'Obsidian', tagline: 'Notes that link together', category: 'office', icon: SiObsidian, color: '#6d3fe0' },
  { id: 'joplin', name: 'Joplin', tagline: 'Notes and to-do lists', category: 'office', icon: SiJoplin, color: '#1071d3' },
  { id: 'logseq', name: 'Logseq', tagline: 'Outline your thinking', category: 'office', icon: SiLogseq, color: '#3f7381' },
  { id: 'anki', name: 'Anki', tagline: 'Flashcards that stick', category: 'office', icon: SiAnki, color: '#2b2b2b' },
  { id: 'thunderbird', name: 'Thunderbird', tagline: 'Mail and calendar', category: 'chat', icon: SiThunderbird, color: '#0a66d6' },
  { id: 'signal', name: 'Signal', tagline: 'Private messages and calls', category: 'chat', icon: SiSignal, color: '#3a5fe0' },
  { id: 'telegram', name: 'Telegram', tagline: 'Chats, groups and channels', category: 'chat', icon: SiTelegram, color: '#1b86bf' },
  { id: 'element', name: 'Element', tagline: 'Team chat on Matrix', category: 'chat', icon: SiElement, color: '#0a8f68' },
  { id: 'firefox', name: 'Firefox', tagline: 'Browse with less tracking', category: 'internet', icon: SiFirefoxbrowser, color: '#d9462b' },
  { id: 'brave', name: 'Brave', tagline: 'Browser that blocks ads', category: 'internet', icon: SiBrave, color: '#e04a1f' },
  { id: 'bitwarden', name: 'Bitwarden', tagline: 'Keep passwords in one place', category: 'internet', icon: SiBitwarden, color: '#175ddc' },
  { id: 'keepassxc', name: 'KeePassXC', tagline: 'Passwords in your own file', category: 'internet', icon: SiKeepassxc, color: '#4f8a24' },
  { id: 'nextcloud', name: 'Nextcloud', tagline: 'Sync your own files', category: 'internet', icon: SiNextcloud, color: '#0074b3' },
  { id: 'steam', name: 'Steam', tagline: 'Your game library', category: 'games', icon: SiSteam, color: '#17212e' },
  { id: 'retroarch', name: 'RetroArch', tagline: 'Play classic systems', category: 'games', icon: SiRetroarch, color: '#26262b' },
  { id: 'luanti', name: 'Luanti', tagline: 'Build in open block worlds', category: 'games', icon: SiLuanti, color: '#3f8a3a' },
]

/** Large panels at the top of the store; the first one is the widest. */
export const featured = [
  { appId: 'blender', heading: 'Build a world in 3D', description: 'Model, animate and render, all in one app.' },
  { appId: 'kdenlive', heading: 'Cut your first video', description: 'A timeline that is easy to learn.' },
  { appId: 'krita', heading: 'Paint without paper', description: 'Brushes made by artists.' },
] as const

export const storeSystems = [
  { id: 'windows', label: 'Windows', icon: FaWindows },
  { id: 'macos', label: 'macOS', icon: FaApple },
  { id: 'linux', label: 'Linux', icon: FaLinux },
  { id: 'shellter', label: 'Shellter', icon: FaCloud },
] as const
