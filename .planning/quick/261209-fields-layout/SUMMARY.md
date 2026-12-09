# Summary: 261209 fields and layout (0.4.0)

## Changes (0.4.0, both packages)

- **Notched field outline** (Input, Select, Textarea): the floated label sits in a real gap in the border, 4px clear each side; surface shows through on any background, light and dark. Focus ring, hover, invalid and disabled follow the notch. New export `FieldNotch` for custom controls. Bug fix, default on.
- **Hint space only when needed**: Field no longer reserves an empty hint line under floating-label fields. `reserveHint` prop (Input, Select, Textarea, Field) brings the old behaviour back. Bug fix, default on.
- **FormRow** (new): inline field + field + button row aligned on the control box; Button height = field height; stacks under 480px. Plain CSS `.uis-formrow` / `.uis-formrow__grid` / `--uis-formrow-cols`.
- **AppShell gutter**: main area padding `--uis-gutter` = 16 / 24 / 32px (phone < 768, tablet < 1024, desktop); PageHeader inside the shell uses it. Tokens `gutter-phone`, `gutter-tablet`, `gutter-desktop`; config `sizes.gutterPhone|gutterTablet|gutterDesktop`. Bug fix, default on.
- **Page** (new): `--uis-content-max` 960px (`sizes.content`), `--uis-content-wide` 1280px (`sizes.contentWide`); `width` content|wide|full, `align` start|center. Opt-in.
- **ListToolbar** (new, "List toolbar"): segmented Tabs + 16px gap + icon '+' on one line; '+' opens Dialog (desktop) / bottom sheet (phone). Opt-in.
- **Dialog** `phone="sheet"` (new prop, default `dialog`).
- Playground: dashboard drops its hard-coded `0 32px` padding, uses Page + ListToolbar; components page shows the Email | Role | Invite FormRow.
- Catalog: Input, Dialog, AppShell, PageHeader READMEs; new FormRow, Page, ListToolbar entries (41 components).

## Not breaking

No prop removed or renamed. Changed defaults only where the old output was the bug (notch, hint reserve, gutter). Products that added their own page padding inside AppShell get double padding and should drop it.

## Checks

- `pnpm build`, `pnpm typecheck`, `pnpm test` (RTL audit 7/7), `pnpm design`, `pnpm playground:build`: pass, 2026-12-09 11:52–12:05.
- Pictures: `ui-system-pictures-261209/before` (32) and `after` (40): 5 scenes × 390/768/1024/1440 × light/dark.

## Combobox / DatePicker

UI System has neither. A product-made one gets the same notch by wrapping its control in `.uis-control.uis-control--float.uis-control--notch` and rendering `<FieldNotch label=…/>` before the label.
