---
id: 261214-uis-0.4.2
status: incomplete
---
# Summary: UI System 0.4.2

Built G-12, G-13, G-14, G-15, G-16, G-21 on `feat/uis-0.4.2` (stacked on #15). Both packages at 0.4.2 in package.json; not published. All additive: no prop removed or renamed, defaults unchanged.

## Changelog (0.4.2)
- **Logo follows the OS in auto mode (G-12).** With `Root vars={false}`, Root sets `color-scheme: light dark` (a `style` prop still wins) and `Logo`/`LogoMark` render the light and dark artwork; CSS shows the right one by `prefers-color-scheme`, overridden by `data-uis-mode`/`.light`/`.dark`. The hidden copy has `alt=""` and `aria-hidden`.
- **Sidebar collapse toggle only when wired (G-13).** New `collapsed` + `onCollapse` on AppSidebar and AppShell. Without `onCollapse` no toggle is drawn. The toggle has `aria-expanded` and reads "Collapse sidebar"/"Expand sidebar"; the sidebar gets `data-collapsed`.
- **Link tabs (G-14).** A Tabs item with `href` renders `<a href>` in a `<nav>` (`label` prop names it), `aria-current="page"` on the current one; items without `href` in a link set are `aria-pressed` buttons. Plain Tab moves through them in order. Without any `href`, Tabs is the same tablist as before (now with optional `aria-label`).
- **Account menu title (G-15).** `accountMenuTitle` on AppSidebar, AppDock, AppShell. Menu has a new `title` (shown as `uis-menu__title`, labels the menu).
- **Button form props (G-16).** `form`, `name`, `value` pass through to `<button>`.
- **Breadcrumb links (G-21).** PageHeader `crumbs` takes `Array<string | {label, href?}>`, wrapped in `<nav aria-label="Breadcrumb">`. Items with `href` are links; the last crumb is text with `aria-current="page"`; no `href="#"` is ever emitted. Exported type `Crumb`.
- IconButton: new `expanded` → `aria-expanded`.

## Verified (2026-12-14, +04)
- 00:33 `pnpm build && pnpm typecheck && pnpm test && pnpm design` exit 0: core node tests 7/7, Vitest 16/16 (`packages/react/test/gaps-0.4.2.test.tsx`, at least one per gap), design wrote 41 components.
- ~00:55 Canvas state boards rendered in Playwright/Brave across all 11 styles, 0 page errors; new heights Tabs 1339, Menu 1245, NavBack 1601 (`scripts/canvas/componentpages_heights.json`). Screenshots checked: Link tabs section (4 variants, current/hover/focus), titled menu cell, Collapse toggle (expanded, collapsed, focus, no onCollapse), account menu with title in the sidebar, breadcrumb crumbs.

## Not verified
- Independent review (Codex gpt-6.3-astra or Gemini 4 Neon xhigh) of 0.4.1 + 0.4.2: both providers out of quota until ~03:30 2026-12-14. Must run before merge.
- Real-browser key test of link tabs and the collapse toggle (static markup tests only so far).
- Screen reader pass by a person.
- Merge, npm publish, Claude Design and canvas sync: wait for Koss's own word.
