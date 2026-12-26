# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.
It also applies to other coding agents.
Codex reads `AGENTS.md`; if one is added, keep it consistent with this file rather than diverging.

## Project overview

Shellter is a browser-based cloud operating system platform. It aims to provide five environments:
Windows, macOS, Linux, Shellter Home (everyday use), and Shellter Pro (demanding workloads). Users pick an
environment, configure hardware, and use the desktop from a browser.

This repo is currently the **marketing frontend only**: a landing page (`Navbar` + animated `Hero`)
plus `/about`, `/dashboard`, `/shell-store`, `/infra/regions`, `/sign-in` and `/sign-up` pages. There is no backend, API layer, real authentication, state management,
test suite, or CI yet.

- The product name is **Shellter** (two l's) in all copy. Internal names keep the old spelling: this folder, `package.json`, CSS classes,
  `shelter.svg` and identifiers such as `ShelterScreen`. Never show that spelling to visitors.
- This folder is the Git root; its parent is not a repository. Run all commands here.
- Remote: `github.com/sahilsingh943/Shellter`, default branch `main`.

## Implementation status

| Area | Status |
|------|--------|
| Navbar: desktop dropdowns, mobile menu, keyboard handling | Built |
| Hero: headline animation, expanding badges, 3D stream of OS screens | Built |
| Hero CTAs | "Get Early Access" goes to `/sign-up`; "Explore Shellter" scrolls to `#browser-hub` (handlers in `App.tsx`) |
| `/sign-in`, `/sign-up` (`AuthPage`) | UI and native form validation only; submit, Google, GitHub and "Forgot?" show a "not available yet" message and send nothing |
| `/about` (`AboutPage`): beam hero, getting-started steps, manifesto, comparison, growing shell, principles, progress | Built; principles and progress order are drafts for the owner to confirm |
| `/dashboard` (`DashboardPage`): one tab per desktop, settings rail, start and stop, new and delete | First design; desktops are pictures and live in `localStorage` only. Needs a session: a build always redirects to `/sign-in`; in `npm run dev` submitting the sign-in or sign-up form opens it without checking anything |
| `/shell-store` (`ShellStorePage`): Apps (search, categories, featured) and My Apps (`?tab=my-apps`) | First design; example catalog, installs saved in `localStorage` only, apps do not open. My Apps needs a session (`useSession.ts`); nobody can sign in yet, so `npm run dev` shows a preview toggle |
| `/infra/regions` (`RegionsPage`): dotted world map, region list, delay and price | Built; AWS region list, prices are examples, choice is kept in `?region=` only |
| Every other nav destination in `navbarData.ts` | Link only, no page; set `built: true` on a link once its page exists |
| Primary action | One label everywhere: "Get Early Access" to `/sign-up` (navbar and hero). Do not add competing CTAs |
| Navbar GitHub link | Placeholder, points to `https://github.com/` |
| "Page" nav item (`/page`) | Placeholder |
| `BrowserHub` below the hero: OS screens in a 3D browser window | Built |
| `HowItWorks`: three-step interactive demo; sizes are examples, not real plans | Built |
| `Footer` on every page except sign in and sign up | Built; unbuilt pages show "Soon" instead of a link. No legal pages or social links yet |
| Other landing sections | Not started |
| OS environments, hardware configuration, accounts | Not started; the desktops shown are images and drawings |

## Tech stack

| Area | Choice |
|------|--------|
| Framework | React 19 (`StrictMode`, `react-jsx`) |
| Language | TypeScript ~7.0 (project references, `noEmit`, bundler resolution) |
| Build | Vite 8 with `@vitejs/plugin-react` and `@tailwindcss/vite` |
| Styling | Plain per-component CSS + Tailwind v4 (imported, used sparingly) |
| Animation | `motion` (import from `motion/react`) |
| Icons | `lucide-react` (generic UI icons), `react-icons/fa` (brand logos) |
| Lint | `oxlint` (`.oxlintrc.json`: react, typescript, oxc plugins) |
| Package manager | npm (`package-lock.json` is committed) |

Routing uses `react-router-dom` (`BrowserRouter` in `App.tsx`). Use `<Link>` for pages that exist; nav links to
pages that do not exist yet are still plain `<a href>`.

## Commands

```sh
npm install        # install deps
npm run dev        # Vite dev server
npm run build      # tsc -b type-check, then vite build to dist/
npm run lint       # oxlint
npm run preview    # serve dist/
```

There is no test runner, so there is no single-test command. Before finishing any change, run `npm run lint` and `npm run build`; both must pass.

## Architecture

```
index.html                 # mounts #root, loads /src/main.tsx
src/
  main.tsx                 # createRoot + StrictMode, imports styles/globals.css
  App.tsx                  # BrowserRouter routes; unknown paths render LandingPage (Navbar + Hero + BrowserHub + HowItWorks)
  styles/globals.css       # @import "tailwindcss"; root font/colors; :focus-visible ring
  assets/images/hero/      # {macos,windows}-reference.webp, used by the stream cards
  components/
    Auth/                  # split-screen auth pages, no Navbar
      AuthPage.tsx         # form side; `mode` prop: sign-in | sign-up
      AuthField.tsx        # labelled input with icon, hint and action slots
      AuthShowcase.tsx     # left panel: Back to Home, Brand, headline
      AuthWaves.tsx        # three looping wave layers in grey
      CloudOrbit.tsx       # stationary SVG cloud, rotating ring, OS tiles
      OsIcons.tsx          # Apple color and Terminal icons that react-icons lacks
      authData.ts          # copy, social providers, tile positions
      Auth.css             # scene and animations only; layout uses Tailwind utilities
    About/                 # /about page; SystemFlow (beam diagram), GettingStarted (steps pinned to a board; StepVisual draws each card), Manifesto (words light up on scroll),
                           # GrowingShell + shellChambers.ts (nautilus that fills with hardware size), aboutData.ts (all copy)
    Regions/               # /infra/regions; regionsData.ts (regions, example rates), geo.ts (projection, distance, time zone guess), worldData.ts (coastlines, time zone cities), Flag.tsx (SVG flags by country name; emoji flags do not show on Windows), RegionMap
    ShellStore/            # /shell-store page; storeData.ts (catalog, categories, copy), useInstalledApps.ts (localStorage), AppsView, MyAppsView (system switcher)
    ImageStream/           # two rails of cards riding out of the center in 3D, own code after 21st.dev's Image Stream Hero; used by Hero
    AnimatedBeam/          # light pulse along a curve between two refs (adapted from 21st.dev, MIT credit in the file)
    Footer/                # invitation, turning shell, link card; links come from navbarData.ts. Rendered by WithFooter in App.tsx
    Dashboard/             # /dashboard, no Navbar or Footer; dashboardData.ts (panels, disk sizes, prices), useMachines.ts (desktops), DesktopStage, SidePanel, NewDesktop, OptionList
    GlowingEffect/         # border light that follows the pointer; put it inside any `position: relative` parent (adapted from 21st.dev)
    HowItWorks/            # landing section: pick a system and size, step 3 previews the result
    BrowserHub/            # landing section: browser window that slides through OS screens
      BrowserHub.tsx       # tabs, autoplay, glass side panels
      OsScreens.tsx        # simplified SVG desktops, 960 x 540 each
      browserHubData.ts    # environment order, icons, screens, slideInterval
      BrowserHub.css
    Navbar/
      index.ts             # barrel: Navbar, Brand, ProductDropdown, navigationItems, types
      Brand.tsx            # logo link, shared by Navbar and Auth (styled in Navbar.css)
      Navbar.tsx           # header, desktop hover/click dropdowns, mobile toggle, Esc/outside-click handling
      ProductDropdown.tsx  # dropdown panel (uses `inert` when closed)
      navbarData.ts        # navigationItems: NavigationLink | DropdownConfig, typed DropdownId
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

- **Navbar menu state** lives in `Navbar.tsx` as one `openMenu: { id, pinned } | null`, so only one dropdown
  can be open. Hover opens unpinned (closes on leave); click pins. `ProductDropdown` is presentational.
- **The 1280px navbar breakpoint exists twice**: `desktopHover` in `Navbar.tsx` and the media query in
  `Navbar.css`. Change both together.
- **Adding a dropdown** needs a new `DropdownId` member and a `navigationItems` entry; items with `href`
  render as plain links, all others as dropdowns.
- **Dropdown hover color**: each link blinks three times in `glow`, colors its title (`glowText` when `glow` is too light to read) and swaps to `colorIcon` (`navbarData.ts`; `Navbar.css` holds the
  Shellter default). The Apple color icon comes from `Auth/OsIcons.tsx`.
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
  `scroll-margin-top` clears the sticky 58px navbar.

### Component pattern (follow it for new sections)

One folder per component under `src/components/<Name>/` containing:

- `<Name>.tsx`: named export (`export function Name`), imports its own `./<Name>.css`.
- `<name>Data.ts`: copy, links, typed config, and shared animation constants. Keep content out of JSX.
- Small sub-components in sibling files (`PlatformBadge.tsx`, `ProductDropdown.tsx`).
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
  (`shelter-hero`, `hero-badge--mac`, `navbar-dropdown-link`). Tailwind utilities appear only occasionally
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
- Typography: Inter with system fallbacks (Inter is named but not loaded, see Known issues). Weight 430 for headings and body, 500 for
  buttons and labels. Headings: line height 1.3, letter-spacing -0.03em, 58px at most. Card text 14px, line height 1.6.
- Shapes: `--radius-control` 8px (buttons, fields), `--radius-tile` 12px, `--radius-card` 16px. Hero buttons are 40px tall.
- Spacing steps: 8, 12, 16, 20, 24, 32, 44, 80px. Sections use 80px.
- Responsive: `Hero.css` is mobile-first (`min-width` 640, 768, 1100px, plus a `max-width: 380px` tweak).
  `Navbar.css` is desktop-first (`width < 1280px`, `max-width: 600px`). Follow the file you are in; use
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

- Unknown URLs render the landing page (no 404 page), so unbuilt nav links reload the page and show the hero.
- Production hosting needs an SPA fallback to `index.html`, or direct visits to `/sign-in` return 404.
- Inter has no `@font-face`, package, or font link. Visitors without it installed see a system font.
- `index.html` has no meta description or social tags.
- Naming is inconsistent: the hero says "Shellter OS", while the navbar lists Shellter Home and Shellter Pro.
- "Help & Support" sits in the Operating System dropdown although a separate Help menu exists.
- Hero's shared motion constants live inside `Hero/`, although other sections import them.

## Working rules for agents

- Make the smallest change that completes the task; keep the folder/barrel/data-file structure.
- Do not commit `dist/`, `node_modules/`, `.env*`, or credentials (`.gitignore` already covers them).
- Commit only when asked. Branch off `main` for feature work.
- Run `npm run lint` and `npm run build` before reporting work as done; report failures honestly.
