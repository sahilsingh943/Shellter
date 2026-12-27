import linuxShot from '../../assets/images/browser-hub/linux.webp'
import macShot from '../../assets/images/browser-hub/macos.webp'
import windowsShot from '../../assets/images/browser-hub/windows.webp'
import finderShot from '../../assets/images/hero/macos-reference.webp'
import windows7Shot from '../../assets/images/windows/windows-7.webp'
import windows10Shot from '../../assets/images/windows/windows-10.webp'
import { LinuxScreen } from '../BrowserHub/OsScreens'
import { AndroidScreen, ShellScreen, Shot, UbuntuScreen } from './StreamScreens'

export const streamCards = [
  { id: 'windows', content: <Shot src={windowsShot} /> },
  { id: 'ubuntu', content: <UbuntuScreen /> },
  { id: 'macos', content: <Shot src={macShot} position="60% top" /> },
  { id: 'android', content: <AndroidScreen /> },
  { id: 'shellter', content: <ShellScreen /> },
  { id: 'windows-10', content: <Shot src={windows10Shot} position="70%" /> },
  { id: 'kali', content: <Shot src={linuxShot} position="left" /> },
  { id: 'finder', content: <Shot src={finderShot} /> },
  { id: 'linux', content: <LinuxScreen /> },
  { id: 'windows-7', content: <Shot src={windows7Shot} /> },
]
