# Tabs

Switch between views of the same content: `segmented` for compact filters, `pill` for prominent sections, `underline` for page-level tabs.

**Props:** `items` (strings or {label, value, icon, href}), `value`/`defaultValue`, `onChange`, `variant` segmented|pill|underline|plain, `label` (accessible name).

**Link tabs:** when items have `href` (routes, `?tab=`), Tabs renders `<nav>` with real `<a class="uis-tab">` links; the current one gets `aria-current="page"` and the selected look. Keyboard order is the item order, Tab moves between links. Without `href` it stays a `tablist` of buttons.
