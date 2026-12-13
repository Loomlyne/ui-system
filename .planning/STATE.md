# Project State

## Project Reference

See: .planning/PROJECT.md (updated 2026-11-15)

**Core value:** A product repo picks a preset, a kind and a brand, installs UI System from npm, and gets a themed, contrast-safe UI that passes `ui-system check`.
**Current focus:** Phase 1 — npm publish (milestone v0.1 "Published and current")

## Current Position

Phase: 1 of 5 (npm publish)
Plan: 0 of TBD (live steps: ROADMAP Phase 1 Success Criteria, from decisions/2026-11-15-npm-*.md, until `/gsd-plan-phase 1` writes 01-01-PLAN.md)
Status: Phase 1 publish is done. `0.2.0` (themes rename, neutral default, tokens) published by OIDC in run `43917624097` (`e4a44a2`); `latest` is `0.2.0`, verified by a clean install. `0.1.0` and `0.1.1` stay. Never publish an existing version again
Quick: 261118 right-to-left safe ui.css shipped: PR #12 squash `2ee3522`, `0.3.3` of both packages published by OIDC in run `44285103323` (core shasum `cd96e115`, react `824ced54`, provenance signed); `latest` is `0.3.3`, verified by a clean install. Claude Design System synced (versions 44, 45). Never publish an existing version again
Quick: 261209 fields and layout (0.4.0): notched field outline, FormRow, AppShell gutter, Page + content max, List toolbar. PR #13 squash `241f1e4`, shipped inside 0.4.1 (0.4.0 never published)
Quick: 261209 Swapday gaps (0.4.1): account menu (sidebar + dock), logoHref, danger tone, Menu separator, focus/keyboard for Dialog/Drawer/Popover/Menu, Button loading, PageHeader sizes, dark logos, PR #14 squash `4c54fdf`. `0.4.1` of both packages published by OIDC in run `48356802201` (core shasum `dc6df342`, react `4ddd7b39`); `latest` is `0.4.1`, verified by a clean install. Claude Design System synced (versions 53, 54); canvas bundle v90, 0.4.1 state boards v91. Codex review after 2026-12-12 15:49, findings ship as 0.4.2. Never publish an existing version again
Quick: 261214 UI System 0.4.2 (Swapday G-12..G-16, G-21): logo follows OS in auto mode, collapse toggle only with onCollapse, link tabs, accountMenuTitle, Button form/name/value, breadcrumb links. Shipped 2026-12-14: #16 `89f2b12`, npm 0.4.2 (core + react), Claude Design + canvas synced; post-ship review 03:40 → 0.4.3 with G-22
Last activity: 2026-12-14 01:10 +0400 — 0.4.2 shipped (npm, Claude Design, canvas); review → 0.4.3 scheduled 03:40

Progress: [░░░░░░░░░░] 0%

## Performance Metrics

**Velocity:**
- Total plans completed: 0
- Average duration: -
- Total execution time: -

**By Phase:**

| Phase | Plans | Total | Avg/Plan |
|-------|-------|-------|----------|
| - | - | - | - |

*Updated after each plan completion*

## Accumulated Context

### Decisions

Full log: PROJECT.md `<decisions>` (D-01 … D-20) and .planning/decisions/.

- 2026-11-15 D-20: publish both packages 0.1.0 in milestone 1 via `publish.yml`; driver Caractère Phase 1
- 2026-11-10 D-09: grouped canvas Tweaks
- 2026-11-09 D-05: presets are ways of designing; mist, signal, studio one at a time, pictures first

### Pending Todos

None yet.

### Blockers/Concerns

- Phase 1: both 0.1.0 packages are public. Core tarball has no `LICENSE` file (`"license": "MIT"` only). React tarball includes `LICENSE`. Each name also has placeholder `0.0.0-stage`. A later version is the only way to add the core LICENSE file.
- Phase 1: CLI `npm stage approve` and `npm stage reject` return 404 for this login. The Staged Packages tab is the approve path. The page can keep showing the row after the green "published successfully" banner.
- Phases 3-5: a new preset reaches products only after a version bump and republish; decide at Phase 3 discuss whether each preset phase ends with a release.
- Outside repo: Caractère .planning names `@ui-system/*`; its own session updates it.

## Deferred Items

| Category | Item | Status | Deferred At |
|----------|------|--------|-------------|
| *(none)* | | | |

## Session Continuity

Last session: 2026-11-15
Stopped at: 0.1.1 is public from publish.yml run 43736677043. Do not re-run 92f00d1. Do not republish 0.1.0 or 0.1.1. Next phase is docs, only when Koss says so.
Resume file: None
