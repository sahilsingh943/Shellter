export interface Demo {
  /** Built from the OS folder into public/sandbox; server/app.ts sends it with the headers that lock it down. */
  address: string
  title: string
  heading: string
  description: string
  note: string
  back: string
  /** Page of the system; the demo's own page is `/try` below it. */
  backTo: string
}

export const windowsDemo: Demo = {
  address: '/sandbox/windows-11/index.html',
  title: 'Windows 11 demo',
  heading: 'It feels like Windows, because it is',
  description: 'Go ahead, use it. Click the screen, sign in as Guest, then open the Start menu.',
  note: 'A copy of the desktop made for the web, not a running Windows. Nothing is saved.',
  back: 'Back to Windows',
  backTo: '/operating-systems/windows',
}

export const macDemo: Demo = {
  address: '/sandbox/macos/index.html',
  title: 'macOS demo',
  heading: 'Take a Mac for a spin',
  description: 'Go ahead, use it. Open Finder, type a command in Terminal, or change the wallpaper.',
  note: 'A copy of the desktop made for the web, not a running macOS. Nothing is saved.',
  back: 'Back to macOS',
  backTo: '/operating-systems/mac',
}

export const sandboxCopy = {
  ownPage: 'Open on its own page',
  restart: 'Restart',
  fullScreen: 'Full screen',
}
