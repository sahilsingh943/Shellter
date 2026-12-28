import type { OsVersion } from '../OsPage'
import {
  BigSurScreen, CatalinaScreen, CheetahScreen, ElCapitanScreen, GoldenGateScreen, HighSierraScreen, JaguarScreen, LeopardScreen, LionScreen, MavericksScreen,
  MojaveScreen, MontereyScreen, MountainLionScreen, PantherScreen, PumaScreen, SequoiaScreen, SierraScreen, SnowLeopardScreen, SonomaScreen, TahoeScreen,
  TigerScreen, VenturaScreen, YosemiteScreen,
} from './MacScreens'

/** Apple's guide to its own downloads. It has no Mavericks and nothing before Lion. */
const download = 'https://support.apple.com/en-us/102662'

/** Oldest first. Apple names no end dates; `ended` follows its habit of updating the newest version and the two before it. */
export const macVersions: readonly OsVersion[] = [
  { name: 'Mac OS X Cheetah', short: '10.0', year: 2001, tint: '#d5e4f7', screen: CheetahScreen, line: 'A new start: the Dock, and buttons that look like water.', features: ['The Dock', 'Aqua look', 'Built on Unix'], ended: true },
  { name: 'Mac OS X Puma', short: '10.1', year: 2001, tint: '#d3e0f5', screen: PumaScreen, line: 'The same Mac, much faster.', features: ['Faster everywhere', 'DVD playback', 'Easier CD burning'], ended: true },
  { name: 'Mac OS X Jaguar', short: '10.2', year: 2002, tint: '#d8dff2', screen: JaguarScreen, line: 'Chat and contacts move in.', features: ['iChat', 'Address Book', 'Smoother graphics with Quartz Extreme'], ended: true },
  { name: 'Mac OS X Panther', short: '10.3', year: 2003, tint: '#d6e3ee', screen: PantherScreen, line: 'All your windows at a glance.', features: ['Exposé', 'Fast user switching', 'Finder with a sidebar'], ended: true },
  { name: 'Mac OS X Tiger', short: '10.4', year: 2005, tint: '#d0e1f6', screen: TigerScreen, line: 'Search arrives in the corner of the screen.', features: ['Spotlight search', 'Dashboard widgets', 'Automator'], ended: true },
  { name: 'Mac OS X Leopard', short: '10.5', year: 2007, tint: '#e3daf2', screen: LeopardScreen, line: 'Backups that anyone can use.', features: ['Time Machine', 'Quick Look', 'Spaces for more desktops'], ended: true },
  { name: 'Mac OS X Snow Leopard', short: '10.6', year: 2009, tint: '#dcd9f3', screen: SnowLeopardScreen, line: 'Few new features, a lot of polish.', features: ['Smaller and faster', 'Built for 64-bit', 'Mac App Store, added in 2011'], ended: true },
  { name: 'Mac OS X Lion', short: '10.7', year: 2011, tint: '#e4daea', screen: LionScreen, line: 'Ideas from the iPhone come to the Mac.', features: ['Launchpad', 'Mission Control', 'Full-screen apps'], ended: true, download },
  { name: 'OS X Mountain Lion', short: '10.8', year: 2012, tint: '#d9dcec', screen: MountainLionScreen, line: 'Messages, Notes and Reminders join the Dock.', features: ['Notification Center', 'Messages', 'Notes and Reminders'], ended: true, download },
  { name: 'OS X Mavericks', short: '10.9', year: 2013, tint: '#cfe6ea', screen: MavericksScreen, line: 'Big cats out, California in. And it was free.', features: ['Tabs in Finder', 'Maps and iBooks', 'Longer battery life'], ended: true },
  { name: 'OS X Yosemite', short: '10.10', year: 2014, tint: '#f1dfd6', screen: YosemiteScreen, line: 'A flat, bright new look.', features: ['Flat design', 'Handoff with the iPhone', 'iCloud Drive'], ended: true, download },
  { name: 'OS X El Capitan', short: '10.11', year: 2015, tint: '#d8dcec', screen: ElCapitanScreen, line: 'Two apps side by side.', features: ['Split View', 'Smarter Spotlight', 'Faster graphics with Metal'], ended: true, download },
  { name: 'macOS Sierra', short: '10.12', year: 2016, tint: '#f2ddd3', screen: SierraScreen, line: 'A new name, and Siri on the Mac.', features: ['Siri', 'Copy on iPhone, paste on Mac', 'Unlock with Apple Watch'], ended: true, download },
  { name: 'macOS High Sierra', short: '10.13', year: 2017, tint: '#f4e1cf', screen: HighSierraScreen, line: 'Quiet work under the hood.', features: ['Apple File System', 'Smaller video files with HEVC', 'Better photo editing'], ended: true, download },
  { name: 'macOS Mojave', short: '10.14', year: 2018, tint: '#f3e0cb', screen: MojaveScreen, line: 'Lights off: dark mode is here.', features: ['Dark mode', 'Desktop stacks', 'Wallpaper that follows the time'], ended: true, download },
  { name: 'macOS Catalina', short: '10.15', year: 2019, tint: '#e2dbee', screen: CatalinaScreen, line: 'iTunes splits into three apps.', features: ['Music, TV and Podcasts', 'iPad as a second screen', 'Only 64-bit apps'], ended: true, download },
  { name: 'macOS Big Sur', short: '11', year: 2020, tint: '#f3d9e2', screen: BigSurScreen, line: 'Round icons, and the first Macs with Apple chips.', features: ['Redesigned look', 'Control Center', 'Runs on Apple silicon'], ended: true, download },
  { name: 'macOS Monterey', short: '12', year: 2021, tint: '#e5d8f3', screen: MontereyScreen, line: 'One mouse for the Mac and the iPad.', features: ['Universal Control', 'Shortcuts', 'Focus modes'], ended: true, download },
  { name: 'macOS Ventura', short: '13', year: 2022, tint: '#f8e2cc', screen: VenturaScreen, line: 'Tidy windows, and the iPhone as a webcam.', features: ['Stage Manager', 'iPhone as a camera', 'New System Settings'], ended: true, download },
  { name: 'macOS Sonoma', short: '14', year: 2023, tint: '#dceacf', screen: SonomaScreen, line: 'Widgets move to the desktop.', features: ['Widgets on the desktop', 'Web apps in the Dock', 'Moving wallpapers'], ended: true, download },
  { name: 'macOS Sequoia', short: '15', year: 2024, tint: '#d3e6df', screen: SequoiaScreen, line: 'Your iPhone, in a window on the Mac.', features: ['iPhone Mirroring', 'Window tiling', 'Passwords app'], download },
  { name: 'macOS Tahoe', short: '26', year: 2025, tint: '#d0e5f5', screen: TahoeScreen, line: 'Everything turns to glass. The last one for Intel Macs.', features: ['Liquid Glass look', 'Phone app', 'Actions in Spotlight'], download },
  { name: 'macOS Golden Gate', short: '27', year: 2026, tint: '#f8ddcf', screen: GoldenGateScreen, line: 'The current macOS, for Macs with Apple chips.', features: ['New Siri AI', 'Ask from Spotlight', 'Edge-to-edge sidebars'], download },
]
