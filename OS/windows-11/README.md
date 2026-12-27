# Windows 11 demo

A trimmed copy of [win11React](https://github.com/blueedgetechno/win11React) (CC0 1.0, see `LICENSE`).
It runs inside `/operating-systems/windows/try`.

Removed from the original: Google Analytics, Firebase sign-in, the service worker, the Store, Spotify, Discord,
Camera and widgets, links to the authors' accounts, and the terminal commands that ran code or looked up an address.
Storage is kept in memory (`src/storage.js`).

Build after a change. The result goes to `public/sandbox/windows-11`, which also holds the pictures:

```sh
cd OS/windows-11
npm install --ignore-scripts   # first time only
npm run build
```
