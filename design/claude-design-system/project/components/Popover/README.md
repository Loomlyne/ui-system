# Popover

A floating panel on the float surface (solid or glass). Corners follow `--uis-r-panel`. Holds a Menu, Chips, or short content.

**Props:** `title`, `open`, `onClose`, children. With `onClose`, Escape closes it and gives focus back to the trigger, and a click or Tab out of it closes it (Tab is never trapped). `Chips` takes `items` [{label, href}].

**Menu:** `items` [{label, icon, kbd, href, onClick, tone: 'danger', disabled}] and `{ separator: true }` for a divider; `label`, `title` (visible heading above the items, e.g. the signed-in email; it also names the menu, class `uis-menu__title`), `autoFocus`, `onClose`. Keyboard: one item in the Tab order, Arrow Up/Down move (wrapping), Home/End jump, Escape calls `onClose`. Classes: `uis-menu__item--danger` (text `--uis-danger-text`, 4.5:1 in both modes), `uis-menu__sep`.
