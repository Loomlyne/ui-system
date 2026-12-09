# Dialog

A centered modal for confirmations. **Props:** `title`, `description`, `open`, `actions`, `onClose`, `phone` dialog|sheet, children. `phone="sheet"` turns it into a bottom sheet under 768px (used by List toolbar). Put the destructive or primary action last.

**Keyboard:** focus moves to the dialog when it opens, Tab and Shift+Tab stay inside, Escape calls `onClose`, and focus goes back to the button that opened it. Drawer works the same way.
