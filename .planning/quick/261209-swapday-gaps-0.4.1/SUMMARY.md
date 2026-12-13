---
id: 261209-swapday-gaps-0.4.1
status: complete
---
# Summary: UI System 0.4.1 Swapday gaps

Built G-1, G-2, G-3, G-4, G-5, G-7, G-8 on `fix/swapday-gaps-0.4.1` (branched from `fix/fields-layout-0.4.0`). Both packages at 0.4.1 in package.json; not published.

## Verified (2026-12-09)
- 20:47 `pnpm build`, `typecheck`, `test` (7/7), `design`, `playground:build` all exit 0.
- Danger text contrast, lowest 4.54:1 (neutral light, on surface-2); all themes and modes pass 4.5:1.
- Pictures, 40/40 (5 scenes x 4 widths x light/dark): buttons (danger outline/ghost, loading), menu (separator, danger, disabled), account menu open in sidebar (>=768) and phone dock (390), PageHeader, dark logo swap. Rig: `/Users/koss/Developer/ui-system-pictures-261209/pictures-041.mjs`, output `after-041/`.
- Found and fixed while picturing: missing `.uis-appdock__account` CSS; sidebar account button no longer overrides its visible name with `aria-label`.
- 20:58 Real keys in headless Chromium (Playwright, built `dist/`), 26/26 pass: Dialog focus moves in, Tab and Shift+Tab stay inside, Escape closes, focus returns to the opener; Popover Escape closes and returns focus, Tab out closes, outside click closes; account menu Enter and ArrowDown open it (`aria-expanded`, `aria-controls`), focus lands on the first item, arrows skip the disabled item and wrap, Home/End, Escape closes and returns focus, Enter on "Sign out" runs `onClick` and closes, outside click closes; no page errors.
- Found and fixed by the key test: the sidebar account button was named "Maya Maya" (avatar label + visible name). New `Avatar` prop `decorative` hides it from screen readers; the button now reads "Maya".

## Decisions
- No `@ui-sdk/*`: focus and keyboard code is hand-written in `packages/react/src/overlay.ts`.
- `logoHref` defaults to "/" on every back-nav logo (sidebar, rail, topbar, dock, dock header).
- G-7 "uis-label margin 8px" read as: a `uis-label` or crumbs above the title sit 8px over it.

## Shipped (2026-12-09, owner's word: merge + publish, review on 12 Dec)
- #13 merged as `241f1e4`, #14 as `4c54fdf`.
- 21:06 `0.4.1` of both packages published by OIDC, run `48356802201`; `npm view` shows `0.4.1` (core shasum `dc6df34243aa12fb26eae9af009aed0a5319aa9e`, react `4ddd7b394376d5d330fb860ca5ebfb5db5b1a11d`); clean install from npm works.
- Claude Design System: changed files as version 53 (`1796836138-0d68`), index as version 54 (`1796836196-d365`).
- Canvas: tokens + bundle copied, version 90 (`1796836233-4ee1`), hashes match local. State boards regenerated as version 91 (`1796836478-d8dc`): Button loading + danger tone rows, Menu disabled/danger/separator, Dialog loading, sidebar account menu open; heights measured in Brave across all 11 styles (Button 1853, Menu 1040, Overlay 1820, NavBack 1440).
- Found while syncing: the live boards had `type.preset` rewritten to `type.theme` in product skins (engine ignores it, so Vamos, Koussay, Sahti and Obox lost their font preset). The generator now emits top-level `theme`, keeps `type.preset`, calls `buildTokens`; all 15 boards republished.

## Not verified
- Screen reader pass (VoiceOver) by a person.
- Independent review: k0 and Codex both out of quota. Owner chose to merge and publish now; Codex reviews after 12 Dec 15:49, findings ship as 0.4.2.

## Queued for 0.4.2 (with the Codex review findings, after 2026-12-12 15:49; build on owner's yes)
- G-12 (Swapday controller, 2026-12-09): `Logo`/`LogoMark` pick dark artwork from `config.color.mode` only (`packages/react/src/Logo.tsx:31`, `:129`). With mode auto and OS dark, the light lockup renders (teal #0d3a44 on #12292e, near invisible). Fix: in auto mode use `<picture>` + `<source media="(prefers-color-scheme: dark)">` (or two images switched by CSS), no JS flash.
- Related: Root sets `color-scheme` to the mode (`Root.tsx:174`); Swapday overrides it to `light dark` via `style`. Make auto mode emit `light dark` by default.
- When shipped: reply in the Swapday controller thread with the version and changelog (Swapday stays pinned at 0.4.1 until then).
- G-13 (Swapday 01-10): AppSidebar draws a "Collapse sidebar" IconButton that does nothing (`nav/back.tsx:72`). Fix: render it only when `onCollapse` is given (add `collapsed`/`onCollapse`); never a dead control.
- G-14: `TabItem.href` is typed (`primitives.tsx:253`) but Tabs always renders buttons. Fix: an item with `href` renders `<a>` with `aria-current="page"` when current.
- G-15: AppSidebar/AppDock `accountMenu` has no title. Fix: `accountMenuTitle` (or a MenuItem `heading`) rendered as the Menu title, like the canvas "[Account]" popover.
- G-16: Button has no `form`, `name`, `value` (`primitives.tsx:32`). Fix: pass them through to `<button>` so a Dialog button can submit an outside form.
- G-14 confirmed again (Swapday 02.1 plan check, 2026-12-14): profile tabs (`?tab=`) need real links; Swapday keeps the onChange-navigate workaround until 0.4.2. Ship G-14 with a test: href item renders `<a href>`, current one has `aria-current="page"`, keyboard order unchanged.
- G-21 (Swapday 02.1 plan check, 2026-12-14): `PageHeader({crumbs})` takes `string[]` and renders every crumb as `<a href="#">` (`nav/back.tsx:244`, `:258`), a dead control. Fix: accept `Array<string | { label: string; href?: string }>`; an item with `href` renders `<a href>`, the last crumb renders plain text with `aria-current="page"`, a string without href renders text (no `href="#"`). Wrap in `<nav aria-label="Breadcrumb">`. Additive: string crumbs keep working. Swapday uses a manual `nav.uis-crumbs` with router links until the bump.
