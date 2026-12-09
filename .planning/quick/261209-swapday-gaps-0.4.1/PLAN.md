---
id: 261209-swapday-gaps-0.4.1
type: quick
base: fix/fields-layout-0.4.0 (PR #13)
release: 0.4.1 (core + react)
---
# UI System 0.4.1: Swapday gaps

Source: Swapday brief (owner-approved scope, needed by 10 Dec 2026 Dubai). G-6 Skeleton out of scope.

| Gap | Change |
|---|---|
| G-1 | AppSidebar account foot is a real `<button>` with `accountMenu` (Menu anchored above it, `aria-haspopup="menu"`, `aria-expanded`, `aria-controls`) and `onAccount` |
| G-2 | AppDock avatar uses the same `accountMenu` / `onAccount`; `logoHref` (default "/") replaces every hard-coded `href="#"` on back-nav logos |
| G-3 | `MenuItem.tone: 'danger'`, `{ separator: true }`, `disabled`; Button `tone="danger"` on outline (text danger-text, border danger-soft) and ghost |
| G-4 | Hand-written `overlay.ts` (no `@ui-sdk/*`, no new dependency): Dialog/Drawer trap focus, Escape closes, focus returns; Menu roving tabindex with Arrow Up/Down (wrap), Home/End; Popover Escape + outside click + Tab-out closes |
| G-5 | Button `loading`: keeps label, spinner (Hugeicons `Loading03Icon`) in place of icon, `aria-busy`, disabled; spinner stops under reduced motion and `motion: off` |
| G-7 | PageHeader title `uis-h1` 30px, description `uis-body-s` 14px 8px below, crumbs / `uis-label` 8px above title |
| G-8 | Root `logoSrcDark` / `markSrcDark`, used in dark mode, fall back to light |

Extra: `accountMenuOpen` (start open) so canvas boards and pictures can show the open menu.

Checks: `pnpm build && pnpm typecheck && pnpm test && pnpm design && pnpm playground:build`; danger contrast in 3 themes x 2 modes; pictures 390/768/1024/1440 light + dark.
