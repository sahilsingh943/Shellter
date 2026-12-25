import linuxShot from '../../assets/images/browser-hub/linux.webp'
import macShot from '../../assets/images/browser-hub/macos.webp'
import windowsShot from '../../assets/images/browser-hub/windows.webp'
import finderShot from '../../assets/images/hero/macos-reference.webp'
import bloomShot from '../../assets/images/hero/windows-reference.webp'
import { LinuxScreen, MacScreen } from '../BrowserHub/OsScreens'
import { AndroidScreen, ShellScreen, Shot, UbuntuScreen } from './StreamScreens'

export const streamCards = [
  { id: 'windows', content: <Shot src={windowsShot} /> },
  { id: 'ubuntu', content: <UbuntuScreen /> },
  { id: 'macos', content: <Shot src={macShot} position="60% top" /> },
  { id: 'android', content: <AndroidScreen /> },
  { id: 'shellter', content: <ShellScreen /> },
  { id: 'windows-bloom', content: <Shot src={bloomShot} /> },
  { id: 'kali', content: <Shot src={linuxShot} position="left" /> },
  { id: 'finder', content: <Shot src={finderShot} /> },
  { id: 'linux', content: <LinuxScreen /> },
  { id: 'mac-drawn', content: <MacScreen /> },
]
