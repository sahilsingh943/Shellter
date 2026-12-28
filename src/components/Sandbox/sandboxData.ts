export interface Demo {
  /** Built from the OS folder into public/sandbox; server/app.ts sends it with the headers that lock it down. */
  address: string
  title: string
  note: string
  back: string
  backTo: string
}

export const windowsDemo = {
  address: '/sandbox/windows-11/index.html',
  title: 'Windows 11 demo',
  heading: 'It feels like Windows, because it is',
  description: 'Go ahead, use it. Click the screen, sign in as Guest, then open the Start menu.',
  note: 'A copy of the desktop made for the web, not a running Windows. Nothing is saved.',
  back: 'Back to Windows',
  backTo: '/operating-systems/windows',
}

/** shortcut: goes back to the landing page until `/operating-systems/mac` exists. */
export const macDemo: Demo = {
  address: '/sandbox/macos/index.html',
  title: 'macOS demo',
  note: 'A copy of the desktop made for the web, not a running macOS. Nothing is saved.',
  back: 'Back to Shellter',
  backTo: '/',
}

export const sandboxCopy = {
  ownPage: 'Open on its own page',
  restart: 'Restart',
  fullScreen: 'Full screen',
}
