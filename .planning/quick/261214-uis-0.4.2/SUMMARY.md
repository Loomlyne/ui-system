---
id: 261214-uis-0.4.2
status: complete
---
# Summary: UI System 0.4.2

Built G-12, G-13, G-14, G-15, G-16, G-21 on `feat/uis-0.4.2` (stacked on #15). Shipped 2026-12-14 (see Shipped). All additive: no prop removed or renamed, defaults unchanged.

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

- 01:12 Real keys in Brave (Playwright, live React 19 from built `dist/`, Root `vars={false}`), 18/18 pass, 0 page errors: G-12 OS light shows only the light logo, OS dark only the dark one, `data-uis-mode=light` beats OS dark, `color-scheme: light dark`; G-14 tabs are `<a href>` in `nav "Listing sections"`, only the current has `aria-current="page"`, Tab walks Listings→Reviews→About, arrows don't move focus; G-13 Enter collapses (`aria-expanded=false`, "Expand sidebar", `data-collapsed`), Space expands, focus stays; G-15 Enter opens the account menu labelled "maya@example.com", focus on first item, Escape closes and returns focus; G-21 crumbs link / text / current text, no `href="#"`; G-16 a `form="f"` Button outside the form submits it with `intent=save`. Rig: scratchpad `keys/keys.cjs`.
- 01:12 Accessibility tree (Playwright `ariaSnapshot`) reads as intended: Sidebar landmark, "Collapse sidebar" button [expanded], navigation "Breadcrumb", heading level 1, navigation "Listing sections" with three links, status output.

## Shipped (2026-12-14, Koss's word "Merge + publish now", ~01:00 +04)
- #15 squash-merged as `fc82af0`, #16 squash-merged as `89f2b12` on main.
- npm by OIDC, run 49163715405 (success, provenance): `@loomlyne/ui-system-core@0.4.2` shasum 66d2c314c7774c2794499dae49c3152cfbf13d24, `@loomlyne/ui-system-react@0.4.2` shasum 3b9d9463c578f8fe050d83fcae1b1bb76dfa01b9. 01:09 clean install from npm renders Button form props and Breadcrumb nav.
- Claude Design System synced 01:07: 15 component files, then design-system.json (live `1797196055-9014`).
- Canvas synced 01:08: 15 state boards, ds/uis tokens + bundle, canvas.json (Tabs 1380, Menu 1300, NavBack 1660 high; designSystems bumped), live `1797196105-f006`.

## Not verified
- Independent review (Codex or Gemini 4 Neon xhigh): providers out of quota at 01:02. Koss chose to ship first; the review runs at 03:40 +04 (scheduled task 52afcf82) and any finding becomes 0.4.3 on `fix/uis-0.4.3`.

## Accepted
- VoiceOver: Koss accepted the automated accessibility-tree and key test (18/18) in place of a person's pass.

## Queued for 0.4.3 (Koss, 2026-12-14)
- G-22: nav items with no `href` render `href="#"` (`packages/react/src/nav/shared.tsx:53`; also `Chips` `primitives.tsx:473`, front-nav logos `nav/front.tsx`). Fix: no `href` + `onClick` renders a `<button>` with the same class; neither renders text.
