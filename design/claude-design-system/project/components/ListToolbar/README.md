# ListToolbar

**List toolbar:** segmented Tabs on the start side, a 16px gap, then an icon-only '+' on the end side, on one line. The '+' opens a Dialog on desktop and a bottom sheet on phone; pass the form as children.

The tabs scroll sideways if they run out of room; the '+' never wraps. Give the add button a clear `addLabel` (its accessible name and tooltip), e.g. 'Add member'.

**Props:** `tabs`, `value`/`defaultValue`, `onChange`, `tabsVariant`, `addLabel`, `onAdd`, `dialogTitle`, `dialogDescription`, `dialogActions`, `open`/`onOpenChange`, children (the dialog body). Plain CSS: `.uis-listbar` > `.uis-tabs` + `.uis-listbar__add`.
