import type { ComponentType } from 'react'
import { Windows10Screen, Windows7Screen, Windows8Screen, WindowsScreen } from '../BrowserHub/OsScreens'
import {
  Windows1Screen, Windows2000Screen, Windows2Screen, Windows30Screen, Windows31Screen, Windows81Screen, Windows95Screen, Windows98Screen,
  WindowsMeScreen, WindowsNt31Screen, WindowsNt4Screen, WindowsVistaScreen, WindowsXpScreen,
} from './ClassicScreens'

export interface WindowsVersion {
  name: string
  year: number
  /** Colors the page behind it. */
  tint: string
  screen: ComponentType
  line: string
  features: readonly string[]
  /** Year Microsoft's regular support ended; left out while it is active. */
  ended?: number
  /** Microsoft's own download page. Left out when Microsoft no longer offers the file. */
  iso?: string
}

/** Desktop versions for the public, oldest first. */
export const versions: readonly WindowsVersion[] = [
  { name: 'Windows 1.0', year: 1985, tint: '#d3eeee', screen: Windows1Screen, line: 'Where it all began: programs in tiles, side by side.', features: ['Windows that sit side by side', 'Mouse and menus on top of MS-DOS', 'Paint, Write and Reversi'], ended: 2001 },
  { name: 'Windows 2.0', year: 1987, tint: '#dbe6ef', screen: Windows2Screen, line: 'Windows could finally overlap.', features: ['Overlapping windows', 'Minimize and maximize', 'Keyboard shortcuts'], ended: 2001 },
  { name: 'Windows 3.0', year: 1990, tint: '#e6e8e9', screen: Windows30Screen, line: 'Icons, Program Manager and the first Solitaire.', features: ['Program Manager and File Manager', 'Solitaire', 'Sharper icons in 16 colors'], ended: 2001 },
  { name: 'Windows 3.1', year: 1992, tint: '#d3e8e8', screen: Windows31Screen, line: 'The one that put Windows on office desks everywhere.', features: ['TrueType fonts', 'Drag and drop', 'Minesweeper'], ended: 2001 },
  { name: 'Windows NT 3.1', year: 1993, tint: '#dcdfec', screen: WindowsNt31Screen, line: 'A new 32-bit core, built for business.', features: ['32-bit from the ground up', 'NTFS file system', 'User accounts and permissions'], ended: 2000 },
  { name: 'Windows 95', year: 1995, tint: '#cfe8e8', screen: Windows95Screen, line: 'The Start button arrives.', features: ['Start menu and taskbar', 'Plug and Play', 'Long file names'], ended: 2001 },
  { name: 'Windows NT 4.0', year: 1996, tint: '#cfe4e6', screen: WindowsNt4Screen, line: 'The Windows 95 look on the business core.', features: ['Start menu on the NT core', 'Task Manager', 'Built for networks'], ended: 2004 },
  { name: 'Windows 98', year: 1998, tint: '#d3eaea', screen: Windows98Screen, line: 'Made for the web, USB and a golden age of games.', features: ['Quick Launch bar', 'Better USB support', 'FAT32 for larger disks'], ended: 2006 },
  { name: 'Windows 2000', year: 2000, tint: '#d8e3ef', screen: Windows2000Screen, line: 'Steady and plain, loved by offices.', features: ['Active Directory', 'Encrypted files', 'Plug and Play on the NT core'], ended: 2010 },
  { name: 'Windows Me', year: 2000, tint: '#dee8f7', screen: WindowsMeScreen, line: 'The last Windows built on MS-DOS, made for home.', features: ['System Restore', 'Windows Movie Maker', 'Easier home networks'], ended: 2006 },
  { name: 'Windows XP', year: 2001, tint: '#dbeaf9', screen: WindowsXpScreen, line: 'Green hills, a blue taskbar, and software that still needs it.', features: ['Fast user switching', 'Remote Desktop', 'ClearType text'], ended: 2014 },
  { name: 'Windows Vista', year: 2007, tint: '#d5ebe6', screen: WindowsVistaScreen, line: 'Glass everywhere, and search in the Start menu.', features: ['Aero glass', 'Search in the Start menu', 'Desktop gadgets'], ended: 2017 },
  { name: 'Windows 7', year: 2009, tint: '#e6e4f7', screen: Windows7Screen, line: 'The favorite of many, for software that never moved on.', features: ['Apps pinned to the taskbar', 'Snap windows to the side', 'Jump Lists'], ended: 2020 },
  { name: 'Windows 8', year: 2012, tint: '#ecdff6', screen: Windows8Screen, line: 'Tiles and touch, with a full-screen Start.', features: ['Start screen with live tiles', 'Windows Store', 'Made for touch'], ended: 2016 },
  { name: 'Windows 8.1', year: 2013, tint: '#d6e0ea', screen: Windows81Screen, line: 'The Start button comes back.', features: ['Start button is back', 'Start straight to the desktop', 'Tiles in more sizes'], ended: 2023 },
  { name: 'Windows 10', year: 2015, tint: '#f5e0f0', screen: Windows10Screen, line: 'The familiar Start menu, for tools your team already knows.', features: ['Start menu with tiles', 'Virtual desktops', 'Linux inside Windows'], ended: 2025, iso: 'https://www.microsoft.com/software-download/windows10ISO' },
  { name: 'Windows 11', year: 2021, tint: '#dceaf7', screen: WindowsScreen, line: 'The current Windows, for everyday work, study and play.', features: ['Snap layouts', 'Tabs in File Explorer', 'Centered Start menu'], iso: 'https://www.microsoft.com/software-download/windows11' },
]

export const shortName = (name: string) => name.replace('Windows ', '')
