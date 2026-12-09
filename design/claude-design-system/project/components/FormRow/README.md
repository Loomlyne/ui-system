# FormRow

An inline form row (field + field + button) where every control lines up on its control box.

Labels share one row, controls share the next, hints and errors the last, so a hint under one field never pushes its neighbours. The Button matches the field height (md = 44px). Hint and error space exists only when a field has one. Under 480px of row width the row stacks and buttons go full width.

Columns default to `minmax(0, 1fr)` for fields and `auto` for Button/IconButton; pass `columns` (a CSS grid-template-columns) to override. Plain CSS: `<div class="uis-formrow"><div class="uis-formrow__grid" style="--uis-formrow-cols: 1fr 1fr auto">…</div></div>`.

**Props:** `columns`, `className`, `style`, children.
