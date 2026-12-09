# PageHeader

The top of a backend page: breadcrumbs, title (`uis-h1`, 30px), description (`uis-body-s`, 14px, 8px below the title) and actions. Crumbs or a `uis-label` above the title sit 8px over it.

**Props:** `title`, `description`, `crumbs` (strings), `actions`; children also render in the actions slot. Inside AppShell it drops its own side padding and uses the shell gutter.
