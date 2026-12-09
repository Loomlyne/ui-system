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

## Decisions
- No `@ui-sdk/*`: focus and keyboard code is hand-written in `packages/react/src/overlay.ts`.
- `logoHref` defaults to "/" on every back-nav logo (sidebar, rail, topbar, dock, dock header).
- G-7 "uis-label margin 8px" read as: a `uis-label` or crumbs above the title sit 8px over it.

## Not verified
- Keyboard flows in a real browser by hand (Tab trap, Escape, focus return, arrows) — code paths only, no interactive test.
- Independent review (antigravity kz out of quota, Codex limited; `antigravity_2` needs owner yes).
- Merge, npm publish, clean install from npm, Claude Design + canvas sync: all wait for owner.
