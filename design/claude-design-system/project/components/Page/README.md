# Page

The content wrapper for a backend page: stacks PageHeader, toolbars and body with the shared gap, and caps the width at `--uis-content-max` (960px, `sizes.content`).

Side padding comes from AppShell's gutter, so Page adds none. **Props:** `width` content (960) | wide (`--uis-content-wide`, 1280) | full, `align` start | center, `as`. Plain CSS: `.uis-content`, `.uis-content--wide`, `.uis-content--full`, `.uis-content--center`.
