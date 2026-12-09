# Input

A text field with optional label, hint, error, leading icon and keyboard hint.

**Floating label (default in every theme):** the `label` sits inside the field as its hint; when the field is focused or filled it moves onto the top border line on the start side (left, right in Arabic) and shrinks to 12px, text only with no background. A `placeholder` then shows only while focused. Select's label always sits on the border; Textarea's rests on its first line. `labelPlacement="above"` on a field, `fieldLabel="above"` on Root or `"fields": { "label": "above" }` in ui.config.json brings back the label line over the field. Plain CSS: `<div class="uis-control uis-control--float"><input class="uis-input" placeholder=" " id="e"><label class="uis-flabel" for="e">Email</label></div>`. `type="password"` adds a show/hide eye button on the physical right (also in RTL), 40px hit area, `aria-pressed`.

**Notched outline:** the floated label sits in a real gap in the border, 4px clear on each side, like Material's outlined field. The gap is empty, so whatever surface the field sits on (page, Card in any surface, Popover, Dialog, light or dark) shows through; no colour is painted behind the label. Custom controls get the same notch with `<FieldNotch label="…"/>` (or the two `.uis-notch` fieldsets) inside `.uis-control--float.uis-control--notch`.

Hint and error space exists only when there is a hint or error (since 0.4.0). To line fields up in a row, use **FormRow**, which aligns every control on its control box. `reserveHint` on a field brings back the old always-reserved line (`--uis-hint-reserve`, `sizes.hint`). **Write hints and errors as one line:** a longer message wraps and pushes what is below it.

Corners follow `--uis-r-field`. Focus draws a `--uis-focus-field` border and a `--uis-focus-ring-width` ring. `variant="search"` reads `--uis-r-search`, `--uis-search-bg`, `--uis-search-border` and `--uis-search-border-hover` (a grey pill in atelier). **Props:** `label`, `hint`, `error`, `icon`, `kbd`, `size` sm|md, `variant` default|search, plus any native input attribute.

Always give a visible `label` in forms; a placeholder is not a label. **Props:** also `labelPlacement` float|above, `reserveHint`.
