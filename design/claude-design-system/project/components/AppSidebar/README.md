# AppSidebar

The full backend sidebar: logo, search, grouped links with icons and counts, and one account block at the bottom. When a `workspace` is given with a `user`, they merge into that block (name, workspace · plan, switcher), so nothing is shown twice.

The panel is `--uis-nav-bg`; the current page is `--uis-nav-active-bg` with `--uis-nav-active-ink` and a 2px start bar in `--uis-nav-active-bar` (transparent by default; off-white panel, white item, ink bar in atelier).

**Props:** `sections`, `workspace`, `search` (true or placeholder), `user`, `logoPlacement` left|center|right, `logoVariant`, `logoHref` ['/'], `footer`, `accountMenu` (Menu items; the account block becomes a real button with `aria-haspopup="menu"` and `aria-expanded`, and the menu opens above it), `accountMenuTitle` (heading at the top of that menu, e.g. the signed-in email), `onAccount`, `accountMenuOpen` (start open, for boards), `collapsed` and `onCollapse`: the collapse toggle in the head renders only with `onCollapse` (never a dead control); it is labelled Collapse/Expand sidebar with `aria-expanded`, and the sidebar gets `data-collapsed`. Your app applies the collapsed layout.
