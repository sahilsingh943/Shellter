# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.
It also applies to other coding agents.
Codex reads `AGENTS.md`; if one is added, keep it consistent with this file rather than diverging.

## Project overview

Shellter is a browser-based cloud operating system platform. It aims to provide five environments:
Windows, macOS, Linux, Shellter Home (everyday use), and Shellter Pro (demanding workloads). Users pick an
environment, configure hardware, and use the desktop from a browser.

This repo is the website plus a small Express server: a landing page (`Navbar` + animated `Hero`)
plus `/early-access`, `/about`, `/dashboard`, `/shell-store`, `/infra/regions`, `/help/support-ticket`, `/operating-systems/windows`, `/operating-systems/mac`, `/operating-systems/linux`, `/blog`, `/docs`, `/privacy`, `/terms`, `/sign-in`, `/sign-up`, `/forgot-password` and `/reset-password` pages. Accounts live in Supabase Auth. There is no state management library or CI yet.

- The product name is **Shellter** (two l's) in all copy. Internal names keep the old spelling: this folder, `package.json`, CSS classes,
  `shelter.svg` and identifiers such as `ShelterScreen`. Never show that spelling to visitors.
- This folder is the Git root; its parent is not a repository. Run all commands here.
- Remote: `github.com/sahilsingh943/Shellter`, default branch `main`.

## Implementation status

| Area | Status |
|------|--------|
| Navbar: logo, a notch with three tabs (Compute, Shell Store, Playground), Log in and Sign up | Built; Compute scrolls to `#how-it-works` until `/infra/compute` exists, Playground opens `/dashboard` |
| Hero: headline animation, expanding badges, 3D stream of OS screens | Built |
| Hero CTAs | "Get Early Access" goes to `/early-access`; "Explore Shellter" scrolls to `#browser-hub` (handlers in `App.tsx`) |
| `/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password` (`AuthPage`) | Built on Supabase Auth. Without keys in `.env.local` the forms say accounts are not set up yet; Google and GitHub say they are not available until switched on in Supabase |
| `/early-access` (`EarlyAccessPage`): request form and a pass that mirrors it | The Edge Function `supabase/functions/request-access` stores to `access_requests` and emails the visitor and the owner (secrets `SMTP_USER`, `SMTP_PASS`, `ADMIN_EMAIL`). Approval and the approval email are not built |
| `/help/support-ticket` (`SupportPage`): new ticket, `?view=check` to look one up by number and email, `?view=mine` for a signed-in user's own tickets, which they can close | The Edge Function `supabase/functions/support-ticket` stores to `support_tickets` and emails the number to the visitor and the ticket to the owner. Support answers by adding a row to `support_replies` in the Supabase dashboard, which marks the ticket answered. No admin page, and no email when support answers |
| `/operating-systems/windows` (`WindowsPage`): version timeline, version panels, Windows 11 demo in a frame (`SandboxSection`), sizes, apps, questions | First design. 17 versions, 1.0 to 11; no NT 3.5x or Server. Install opens a dialog: `/dashboard?install=<version>` (preview desktop, no real system) or Microsoft's own ISO page, only for 10 and 11 because Microsoft offers no others. Never link to other ISO sources. Whether a Windows license is included is undecided, so make no promise about it |
| `/operating-systems/windows/try` (`SandboxPage`): full Windows 11 look-alike in a frame | Trimmed win11React (CC0) from `OS/windows-11`, built into `public/sandbox/windows-11`. Not a real Windows; nothing is saved. It contains Microsoft icons and wallpapers, so the owner must check the rights before launch. The app's Browser pane blocks the frame and shows it empty; check it in Chrome |
| `/operating-systems/mac/try` (`SandboxPage`): macOS look-alike in a frame | Trimmed macos-web (MIT) from `OS/macos`, built into `public/sandbox/macos`. Finder, Notes and Terminal share one set of files; nothing is saved. It contains Apple icons and wallpapers, so the owner must check the rights before launch. |
| `/operating-systems/mac` (`MacPage`): own layout, after the Stubwork template on 21st.dev (paid, so only the idea was used): name between two walls of wallpapers that pick the version (no timeline: the owner found 23 stops too many), facts, one MacBook that opens, changes its desktop and closes again on scroll (Big Sur, Monterey, Ventura; the MacBook is CSS, its pictures are screenshots of our demo, so they show Apple's wallpapers and icons), dark board of all versions, demo, then the shared `OsDetails` with folders that lead to store categories (`MacApps`) in place of the taskbar | First design. 23 versions, 10.0 Cheetah to 27 Golden Gate; no Mac OS 9 or older. The other pictures are our own drawings (`MacScreens.tsx`). Install opens the same dialog: `/dashboard?install=<version>` or Apple's own download guide, for the versions that guide covers. Apple's license allows macOS only on Apple computers and nothing is decided, so make no promise about running real macOS |
| `/operating-systems/linux` (`LinuxPage`): own layout on the idea that everything is a file. Every distribution is a file card in a fan, and a small terminal works on file cards beside it, then the shared `OsDetails` | First design. 8 distributions, no version numbers because they change every few months. Install opens the same dialog: `/dashboard?install=<name>` or the makers' own download page. The terminal is our own (`shell.ts`), not a real Linux |
| `/about` (`AboutPage`): beam hero, getting-started steps, manifesto, comparison, growing shell, principles, progress | Built; principles and progress order are drafts for the owner to confirm |
| `/dashboard` (`DashboardPage`): one tab per desktop, settings rail, start and stop, new and delete | First design; desktops are pictures and live in `localStorage` only. Needs a signed-in user, else redirects to `/sign-in`; the desktops are kept per user id |
| `/shell-store` (`ShellStorePage`): Apps (search, categories, featured) and My Apps (`?tab=my-apps`) | First design; example catalog, installs saved in `localStorage` only, apps do not open. My Apps needs a signed-in user |
| `/infra/regions` (`RegionsPage`): dotted world map, region list, delay and price | Built; AWS region list, prices are examples, choice is kept in `?region=` only |
| `/blog` (`BlogPage`) and `/blog/<slug>` (`PostPage`): one folder per category that filters the list through `?category=`, eight articles as cores of a processor on a drawn motherboard, between system logos; an open folder powers only its cores and memory stick | Built; articles were drafted for the owner to review. They state what works today, so update `what-works-on-shellter-today` when that changes, and check dated facts before editing them |
| `/docs` (`DocsPage`) and `/docs/<slug>` (`GuidePage`): dark hero with a window that lists, searches and previews all guides (arrow keys, Enter, Cmd or Ctrl K), then the four topics on a loop; the guide page has lists whose ticks grow near the pointer. The look follows designs on 21st.dev, the code is our own | 14 guides. They name real buttons and say what is a preview, so update the guide when a page changes. |
| `/privacy` (`PrivacyPage`): pick an action and see what stays in the browser and what reaches us, then the full policy | Built; a draft the owner and a lawyer must check before launch. It states what the code stores, so update `privacyData.ts` and its date whenever a table, a `localStorage` key or an outside service changes. Before launch add the legal name, a contact address and the company that hosts the site. |
| `/terms` (`TermsPage`): the deal as two halves of one cut sheet with a seal, then the full terms | Built; a draft the owner and a lawyer must check before launch. Governing law and the legal name are not decided, so the text leaves them out. Update `termsData.ts` and its dates when something costs money or real desktops start |
| Unknown addresses (`NotFoundPage`): 404 in pixels that flee the pointer, with the shell as the zero, and a guess at the page that was meant | Built. Guesses come from `footerData.ts` and `notFoundData.ts`; a link without `built` is named as not built yet. Unknown blog and docs slugs have their own message |
| Every other destination in `footerData.ts` | No page yet, shown as "Soon"; set `built: true` on a link once its page exists |
| Primary action | One label everywhere: "Get Early Access" to `/early-access` (hero, footer, About, Regions). The navbar has Log in and Sign up instead, at the owner's request. Do not add competing CTAs |
| `BrowserHub` below the hero: OS screens in a 3D browser window | Built |
| `HowItWorks`: three-step interactive demo; sizes are examples, not real plans | Built |
| `Footer` on every page except sign in and sign up | Built; unbuilt pages show "Soon" instead of a link. No social links yet |
| `UseCases`: row of five small cards with drawn characters, below `BrowserHub` | Built; link only to pages that work |
| `Explore`: cards on the landing page that lead to Windows, Shell Store and Regions | Built; add a card only for a page that works |
| Other landing sections | Not started |
| OS environments, hardware configuration | Not started; the desktops shown are images and drawings |

## Tech stack

| Area | Choice |
|------|--------|
| Framework | React 19 (`StrictMode`, `react-jsx`) |
| Language | TypeScript ~7.0 (project references, `noEmit`, bundler resolution) |
| Build | Vite 8 with `@vitejs/plugin-react` and `@tailwindcss/vite` |
| Styling | Plain per-component CSS + Tailwind v4 (imported, used sparingly) |
| Animation | `motion` (import from `motion/react`) |
| Icons | `react-icons/pi`, only the `Duotone` ones (Phosphor, MIT, picked on shadcn.io/icons): anything that stands for a page, topic or category. `lucide-react`: small controls and form fields (arrows, close, search). `react-icons/fa` and `si`: brand logos. Do not mix sets in one list |
| Lint | `oxlint` (`.oxlintrc.json`: react, typescript, oxc plugins) |
| API | Express 5 on Node 24, which runs the TypeScript directly; `morgan` logs requests; no routes yet |
| Accounts | Supabase Auth through `@supabase/supabase-js`, called from the browser; keys in `.env.local` (see `README.md`) |
| Package manager | npm (`package-lock.json` is committed) |

Routing uses `react-router-dom` (`BrowserRouter` in `App.tsx`). Use `<Link>` for pages that exist; nav links to
pages that do not exist yet are still plain `<a href>`.

## Commands

```sh
npm install        # install deps
npm run dev        # Vite dev server with the API inside it (plugin in vite.config.ts)
npm run build      # tsc -b type-check, then vite build to dist/
npm run lint       # oxlint
npm run preview    # serve dist/ without the API
npm start          # production: dist/ and the API, needs a build first
npm test           # server tests
```

Tests use Node's own runner; run one with `node --test --test-name-pattern="unknown API" server/app.test.ts`. The frontend has no tests.
Before finishing any change, run `npm run lint`, `npm run build` and `npm test`; all must pass.

## Architecture

```
index.html                 # mounts #root, loads /src/main.tsx
supabase/config.jsonc      # settings of the hosted project (site URL, redirects, password length); preview with `npx supabase config diff`, and ask the owner before `config push`
supabase/functions/        # request-access and support-ticket; _shared/mail.ts holds the mail server and the email layout for both
OS/windows-11/             # source of the framed Windows 11 demo, own package.json and README; run its build after a change and commit public/sandbox too
OS/macos/                  # source of the framed macOS demo (Svelte), same rules as windows-11; its calculator imports src/components/WindowsDemo/calculator.ts
server/                    # app.ts (Express, morgan, future API routes), index.ts (production server), app.test.ts
src/
  main.tsx                 # createRoot + StrictMode, imports styles/globals.css
  App.tsx                  # BrowserRouter routes; unknown paths render NotFoundPage; LandingPage is (Navbar + Hero + BrowserHub + UseCases + HowItWorks + Explore)
  styles/globals.css       # @import "tailwindcss"; root font/colors; :focus-visible ring
  assets/images/hero/      # macos-reference.webp, used by the stream cards
  assets/images/mac/       # screenshots of OS/macos at 1280 x 800, 1.25x, for the MacBook on the Mac page
  assets/images/apps/      # real app icons, named by store id, used by the folders on the Mac page; trademarks of their makers
  assets/images/windows/   # one desktop per Windows version (7, 8, 10, 11), used by OsScreens, the stream cards and the early access pass
  components/
    Auth/                  # split-screen auth pages, no Navbar
      AuthPage.tsx         # form side; `mode` prop: sign-in | sign-up | forgot-password | reset-password
      AuthField.tsx        # labelled input with icon, hint and action slots
      ResendButton.tsx     # "Send again" on the check-your-email screen, waits `resendDelay` (3 minutes)
      AuthShowcase.tsx     # left panel: Back to Home, Brand, headline
      AuthWaves.tsx        # three looping wave layers in grey
      CloudOrbit.tsx       # stationary SVG cloud, rotating ring, OS tiles
      OsIcons.tsx          # Apple color and Terminal icons that react-icons lacks
      supabase.ts          # the one Supabase client
      useSession.ts        # signed-in user shared by the whole site; all account calls (forms, Google, GitHub, sign out, error messages)
      authData.ts          # copy, social providers, tile positions
      Auth.css             # scene and animations only; layout uses Tailwind utilities
    EarlyAccess/           # /early-access; EarlyAccessPage (form), AccessPass (ticket that follows the form), requestAccess.ts (calls the Edge Function), earlyAccessData.ts
    Support/               # /help/support-ticket; SupportPage (forms), TicketPrinter (print and tear, adapted from 21st.dev), TicketPaper (steps and answers), MyTickets (reads and closes through row level security, by the account's confirmed email), tickets.ts (calls the Edge Function), supportData.ts
    OsPage/                # OsPage is the Windows page; content comes in as `OsPageContent` (osPageData.ts). Shared with Mac: useRocket (flight to the newest version on load, and to a picked one), OsDetails (SizeBoard, AppTaskbar, questions), InstallButton (dialog). Windows only: VersionTimeline (stack of desktops) with RocketTimeline, VersionPanels (pictures that widen)
    Windows/               # /operating-systems/windows; versions.ts (all versions, also used by the dashboard), ClassicScreens.tsx (our drawings of versions without a picture), windowsData.ts (eras, copy)
    Mac/                   # /operating-systems/mac; MacHero, MacStory (pinned MacBook), MacBoard, MacApps; macVersions.ts (also used by the dashboard), MacScreens.tsx (our drawings; `os-bars` and `os-window` are hidden where only the wallpaper shows), macData.ts (eras, close-ups, copy)
    Linux/                 # /operating-systems/linux; distros.ts (also used by the dashboard), LinuxHero (fan and opened file), LinuxTerminal, shell.ts (commands, pure, tested in server/linuxShell.test.ts), FileCard (adapted from 21st.dev), DistroScreens.tsx (our drawings), linuxData.ts (copy, files)
    Sandbox/               # SandboxSection (section of an OsPage) and SandboxPage (the full-page demos; their data is in sandboxData.ts), both around SandboxFrame, which shows public/sandbox. Never add `allow-same-origin`: the demo could then read the visitor's sign-in
    WindowsDemo/           # not used by the site now, replaced by Sandbox, but the macOS demo uses its calculator.ts; our own small desktop: WindowsDemo (state of windows, files and look), DemoWindow (drag, snap, resize), StartMenu, apps.tsx (Notepad, Paint, Calculator, Files, Settings), Wallpapers.tsx (own drawings), calculator.ts (tested in server/calculator.test.ts). Nothing is stored
    About/                 # /about page; SystemFlow (beam diagram), GettingStarted (steps pinned to a board; StepVisual draws each card), Manifesto (words light up on scroll),
                           # GrowingShell + shellChambers.ts (nautilus that fills with hardware size), aboutData.ts (all copy)
    Blog/                  # /blog; posts.ts (all articles as data), blogData.ts (categories, copy), CategoryFolder (glass folder adapted from 21st.dev; its outline is also the mask in Blog.css), PostChip (the processor that lists all articles), BoardParts (disk, memory, fan and the traces around it; the wide board has fixed coordinates, so change PostChip.css with it), PostCard ("Keep reading"), PostArt (its drawings, one per article, by slug; an article without one gets the shell)
    Docs/                  # /docs; GuideFinder (the window), TopicLoop, guides.ts (all guides as data), docsData.ts (groups, copy), search.ts (pure, tested in server/docsSearch.test.ts), tone.ts (group color)
    Privacy/               # /privacy; RecordStage (the two sides), privacyData.ts (actions and policy). The text and contents list come from Docs/Sections.tsx, which guides use too
    Terms/                 # /terms; Agreement (two halves with a shared wavy edge), termsData.ts. Layout and long text come from Privacy (PolicyText, Privacy.css)
    NotFound/              # 404 page; PixelShell (canvas), closest.ts (guesses the page, pure, tested in server/closest.test.ts), notFoundData.ts
    Regions/               # /infra/regions; regionsData.ts (regions, example rates), geo.ts (projection, distance, time zone guess), worldData.ts (coastlines, time zone cities), Flag.tsx (SVG flags by country name; emoji flags do not show on Windows), RegionMap
    ShellStore/            # /shell-store page; storeData.ts (catalog, categories, copy), useInstalledApps.ts (localStorage), AppsView, MyAppsView (system switcher)
    ImageStream/           # two rails of cards riding out of the center in 3D, own code after 21st.dev's Image Stream Hero; used by Hero
    AnimatedBeam/          # light pulse along a curve between two refs (adapted from 21st.dev, MIT credit in the file)
    Footer/                # invitation, turning shell, link card; links in footerData.ts. StickerWordmark is the big name that peels when pulled (geometry in fold.ts, tested in server/fold.test.ts). Rendered by WithFooter in App.tsx
    Dashboard/             # /dashboard, no Navbar or Footer; dashboardData.ts (panels, disk sizes, prices), useMachines.ts (desktops), DesktopStage, SidePanel, NewDesktop, OptionList
    GlowingEffect/         # border light that follows the pointer; put it inside any `position: relative` parent (adapted from 21st.dev)
    HowItWorks/            # landing section: pick a system and size, step 3 previews the result
    UseCases/              # landing section: five link cards; Friends.tsx draws the characters
    Explore/               # landing section: three link cards; reuses the store's AppIcon and the regions' Flag
    BrowserHub/            # landing section: browser window that slides through OS screens
      BrowserHub.tsx       # tabs, autoplay, glass side panels
      OsScreens.tsx        # Windows and browser photos, and simplified SVG desktops, 960 x 540 each
      browserHubData.ts    # environment order, icons, screens, slideInterval
      BrowserHub.css
    Navbar/
      index.ts             # barrel: Navbar, Brand, NavigationLink type
      Brand.tsx            # logo link, shared by Navbar and Auth (styled in Navbar.css)
      Navbar.tsx           # header: brand, notch with tabs, account links; no state, no mobile menu
      AccountMenu.tsx      # signed-in user's avatar and menu, on the browser's popover; options in navbarData.ts, those without `href` show "Soon". Its Notifications tab lists notifications.ts (written by hand, same for everyone, read state in `localStorage`)
      UserAvatar.tsx       # 3D-style SVG portrait; avatars.ts holds the ten looks and picks one per user id
      navbarData.ts        # navbarTabs (label, href, icon, icon color)
      Navbar.css
    Hero/
      index.ts             # barrel: Hero, HeroProps
      Hero.tsx             # staggered headline reveal, platform badges, CTA buttons
      PlatformBadge.tsx    # animated OS badge
      HeroIcons.tsx        # Platform -> icon map
      streamCards.tsx      # cards of the 3D stream behind the headline; drawings in StreamScreens.tsx
      heroData.ts          # headline, heroCopy, Platform type, shared easing/spring constants
      Hero.css
public/icons/shelter.svg   # Shellter logo, traced from the owner's PNG; used by Brand and as the favicon
public/images/             # empty placeholder (.gitkeep)
```

### Behavior that spans files

- **Demo desktops** in `public/sandbox` are sent with `sandboxHeaders` (`server/app.ts`, used by Vite too). A static host needs the same headers, or the frame stays empty.
- **Navbar height** is `--navbar-height` in `globals.css`: 104px in two rows, 64px in one row from 900px. That breakpoint is also in
  `Navbar.css`, so change both together. Sections that are scrolled to use the token in `scroll-margin-top`.
- **Links to a landing section** use `/#id`; the effect in `LandingPage` (`App.tsx`) does the scrolling.
- **Hero badge reveal**: timers in `Hero.tsx` mount badges row by row. Until then `data-reserve` pads each
  word by the badge width (`--badge-size` + `--badge-gap`) so the line does not reflow. Keep these in sync.
- **Hero logo growth**: hovering, focusing or tapping a headline logo widens it to show its versions (`platformVariants.ts`).
  `badgeGrowth.ts` shrinks that line's font just enough to avoid a wrap, so size everything inside a badge in em. Only list versions that exist.
- **Adding a hero platform** touches the `Platform` type and `headline` (`heroData.ts`), the icon map
  (`HeroIcons.tsx`), and a `hero-badge--<platform>` class (`Hero.css`).

- **Cloud ring**: `CloudOrbit` draws the ring twice, behind and in front of the cloud; the front copy is clipped
  to the near half. A CSS mask holds the ellipse still while a metallic gradient turns behind it in 3D. The
  14deg tilt appears in the mask, the clip path and the keyframes, so change all of them together.

- **OS tile sequence**: each tile crossfades a monochrome and a color icon. The 12s loop gives each of the four
  tiles a 25% slot (3s delay steps in `CloudOrbit.tsx`), so only one is active. Adding a tile means changing the
  loop length and the keyframe percentages in `Auth.css`.
- **Auth waves** are greys that end in `--primary`, set in `Auth.css`.
- **Hero stream**: the headline and copy sit in the V the rails leave, through the negative `margin-block` on `.hero-stream` (`Hero.css`).
  It depends on the stage height in `ImageStream.css` and the rail shape in `ImageStream.tsx`; check 768px and up after changing any of them.

- **BrowserHub slides**: state holds the `active` and `previous` index; CSS keyframes keyed on `data-state` move both.
  Autoplay pauses on hover and focus, stops for good once a tab is picked, and is off for reduced motion.
  It has no top padding: the hero's bottom padding is the gap between the two. The hero has no minimum height; keep it so or a gap shows there.
  `scroll-margin-top` clears the sticky navbar.

### Component pattern (follow it for new sections)

One folder per component under `src/components/<Name>/` containing:

- `<Name>.tsx`: named export (`export function Name`), imports its own `./<Name>.css`.
- `<name>Data.ts`: copy, links, typed config, and shared animation constants. Keep content out of JSX.
- Small sub-components in sibling files (`PlatformBadge.tsx`, `AccessPass.tsx`).
- `index.ts`: barrel that re-exports the public API. Import components via the folder (`./components/Hero`).

`App.tsx` defines routes. Add a new page as a `<Route>`; keep the `*` route last.

## Coding standards

Match the existing code exactly:

- **Formatting**: 2-space indent, single quotes, **no semicolons**, trailing commas in multiline literals.
- **Exports**: named exports for components; `App` is the only default export.
- **Types**: `interface` for props/object shapes, `type` for unions. Use `import type` / inline `type` imports
  (`verbatimModuleSyntax` is on). Use `as const` and `readonly` arrays for static data.
  `erasableSyntaxOnly` is on: no `enum`, no `namespace`, no constructor parameter properties.
  `noUnusedLocals` / `noUnusedParameters` are on.
- **Hooks**: `useId()` for ARIA ids; refs for DOM; effects clean up listeners/timers.
  oxlint enforces `rules-of-hooks` and `only-export-components` (constant exports allowed).
- **Comments**: rare, one line, explain *why* only.
- **Dependencies**: do not add new ones when an installed package covers it. Use npm, keep the lockfile in sync.

### Styling and design system

- Styling lives in each component's CSS file with BEM-ish, component-prefixed classes
  (`shelter-hero`, `hero-badge--mac`, `navbar-tab-icon`). Tailwind utilities appear only occasionally
  (e.g. `block h-full w-full object-cover`). Prefer the component CSS file for new styles.
- Component CSS is unlayered, so it always beats Tailwind v4 utilities (which sit in a cascade layer).
  A utility class cannot override a property that the component CSS already sets.
- State is styled via attributes: `data-open`, `data-reserve`, `data-columns`, `aria-expanded`.
- Per-component CSS custom properties for tunables (`--badge-size`, `--yaw`, `--hover-progress`).
- Shared tokens live in `:root` in `src/styles/globals.css` (colors, `--radius-*`, `--shadow-*`). Use them, not new hex values.
  In Tailwind write `bg-(--muted)`. The look follows measurements of plane.so (via 21st.dev); never copy its logo, name or text.
  - White page, `--foreground` text, `--muted-foreground` paragraphs, near-black `--primary` buttons. No gradients or blue glows.
  - OS badges, drawn desktops and screenshots keep their own colors.
  - Prefer 1px borders over shadows; only the two shadow tokens exist.
- Typography: Inter with optical sizes, self-hosted from `@fontsource-variable/inter`. Body weight 400, 500 for buttons and labels.
  Landing page and footer headings follow notion.com: `--heading-weight` (600), `--heading-spacing`, line height 1.15 to 1.2. Other pages
  still have the older headings: weight 430, line height 1.3, letter-spacing -0.03em. 58px at most. Card text 14px, line height 1.6.
- Shapes: `--radius-control` 8px (buttons, fields), `--radius-tile` 12px, `--radius-card` 16px. Hero buttons are 40px tall.
- Spacing steps: 8, 12, 16, 20, 24, 32, 44, 80px. Sections use 80px.
- Responsive: `Hero.css` is mobile-first (`min-width` 640, 768, 1100px, plus a `max-width: 380px` tweak).
  `Navbar.css` is mobile-first (`min-width: 900px`). Follow the file you are in; use
  mobile-first for new sections. Fluid sizes via `clamp()`.
- Motion: springs and the `easeOutQuint` curve from `heroData.ts`. Reuse `layoutSpring` / `easeOutQuint`
  rather than inventing new curves.

### Accessibility (required, not optional)

- Respect reduced motion everywhere: `useReducedMotion()`, `MotionConfig reducedMotion="user"`, and a
  `@media (prefers-reduced-motion: reduce)` block in every CSS file with transitions.
- Decorative icons get `aria-hidden="true"`; menus use `aria-expanded` / `aria-controls`; closed panels use `inert`.
- Keyboard support: Esc closes menus and restores focus; blur outside a group closes it.
- Buttons without a handler render `disabled` (see `Hero` CTAs).
- Keep the global `:focus-visible` outline working; do not remove outlines.

### Images

Raster images are `.webp`, imported as modules, with explicit `width`/`height`. Stream cards and `BrowserHub` use `decoding="sync"` so no
blank card slides in; use `srcSet`/`sizes` and `decoding="async"` for new images that stand still.

## Known issues

Found by reading the code on 2026-12-23; not fixed. Remove an entry when you fix it.

- Unknown URLs show the 404 page, but the server still answers them with status 200; the page carries `noindex` instead.
- `npm start` has the SPA fallback; a static host needs its own, or direct visits to `/sign-in` and the links in emails fail.
- `index.html` has no social tags.
- Naming is inconsistent: the hero and tabs say "Shellter", while the footer lists Shellter Home and Shellter Pro.
- Hero's shared motion constants live inside `Hero/`, although other sections import them.

## Working rules for agents

- Make the smallest change that completes the task; keep the folder/barrel/data-file structure.
- Do not commit `dist/`, `node_modules/`, `.env*`, or credentials (`.gitignore` already covers them).
- Commit only when asked. Branch off `main` for feature work.
- Run `npm run lint` and `npm run build` before reporting work as done; report failures honestly.
