---
id: 261214-uis-0.4.2
status: planned
---
# Plan: UI System 0.4.2 (Swapday gaps G-12..G-16, G-21)

Asked by the Swapday controller thread (hand-off signed by Koss 2026-12-14). Additive only; one test per gap; component sheets updated. Branch `feat/uis-0.4.2`, stacked on #15 (`chore/canvas-041-boards`).

## Tasks
1. G-12: in auto mode (`Root vars={false}`) Root sets `color-scheme: light dark`; `Logo`/`LogoMark` render both artworks and CSS shows the right one (`prefers-color-scheme`, overridden by `data-uis-mode` / `.light` / `.dark`). No JS flash.
2. G-13: AppSidebar/AppShell `collapsed` + `onCollapse`; the toggle renders only when `onCollapse` is given (`aria-expanded`, label Expand/Collapse sidebar). Never a dead control.
3. G-14: a Tabs item with `href` renders `<a class="uis-tab" href>` inside `<nav aria-label>`, `aria-current="page"` when current; keyboard order unchanged (plain Tab). Selected look shared via `:is([aria-selected], [aria-current=page], [aria-pressed])`.
4. G-15: `accountMenuTitle` on AppSidebar, AppDock, AppShell; Menu `title` renders `uis-menu__title` and labels the menu.
5. G-16: Button passes `form`, `name`, `value` to `<button>`.
6. G-21: PageHeader `crumbs: Array<string | {label, href?}>` in `<nav aria-label="Breadcrumb">`; href items are links, the last crumb is text with `aria-current="page"`, never `href="#"`.
7. Tests: Vitest in `packages/react/test/gaps-0.4.2.test.tsx`, wired into root `pnpm test`.
8. Catalog READMEs/previews, `pnpm design`, canvas state boards (Tabs link tabs, Menu title, NavBack collapse toggle + account menu title), heights re-measured.
9. Review (Codex or Gemini 4 Neon xhigh) covering 0.4.1 + 0.4.2; fold in findings before merge.
10. Merge + npm publish only on Koss's own word; then sync Claude Design + canvas and reply to Swapday with version and changelog.
