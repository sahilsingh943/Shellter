# macOS demo

A trimmed copy of [macos-web](https://github.com/PuruVJ/macos-web) (MIT, see `LICENSE`), taken at commit `1420480`.
It runs inside `/operating-systems/mac/try`.

Removed from the original: Microsoft Clarity tracking, the service worker, the startup sound, the VS Code window, the
author's profile and links, the notch, and wallpapers that belong to films and artists. Nothing is stored.

Added here: the files (`src/state/files.svelte.ts`, shared by the desktop, Finder, Notes and Terminal), Finder, Safari,
Notes, Terminal, a calculator that calculates (its logic is `src/components/WindowsDemo/calculator.ts` of the site), menus
that do something, minimizing, and sizes for phones.

The app icons and wallpapers are Apple's work and are not covered by the MIT license.

Build after a change. The result goes to `public/sandbox/macos`, which also holds the pictures:

```sh
cd OS/macos
npm install --ignore-scripts --legacy-peer-deps   # first time only
npm run build
```
