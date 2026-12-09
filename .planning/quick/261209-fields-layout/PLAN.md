# Quick 261209: fields and layout fixes (0.4.0)

- Opened: 2026-12-09, owner request (repeat defects seen in Turn Your Work, canvas v11). Fix in UI System components and tokens, never in product CSS.
- Branch: `fix/fields-layout-0.4.0` from `c055c9c` (0.3.3).

## Tasks

1. Notched outline for floating-label fields (Input, Select, Textarea; `FieldNotch` for custom controls): border stops 4px before and restarts 4px after the label; the gap is empty so any surface shows through (page, Card default/flat/raised/sunken, Popover, Dialog, light and dark). Focus ring notched too.
2. `FormRow`: grid with per-Field subgrid (label / control / hint rows), controls aligned on the control box, Button = field height (md 44px). Hint space only when a hint or error exists (bug fix: `reserveHint` now opt-in). Stacks under 480px.
3. AppShell main owns the gutter: `--uis-gutter` 16 / 24 / 32 (phone / tablet / desktop) from tokens `gutter-phone|tablet|desktop`; PageHeader drops its own side padding inside the shell.
4. `--uis-content-max: 960px` (+ `--uis-content-wide: 1280px`); `Page` (width content|wide|full, align start|center). `ListToolbar`: segmented Tabs, 16px gap, icon '+' on the end; opens Dialog on desktop, bottom sheet on phone (`Dialog phone="sheet"`).
5. Tokens only, 4/8 spacing, RTL-safe (logical properties), light + dark, 390/768/1024/1440. Before/after pictures per fix. Both packages 0.4.0. Catalog, playground, docs updated.

## Stop

Owner sees the pictures. No merge, no publish, no Claude Design / canvas sync before his yes.
