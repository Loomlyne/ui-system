# Button

The button: `primary` for the one main action on a screen, `secondary`/`outline`/`ghost` for the rest.

Height follows density (`--uis-h-sm|md|lg`), corners follow `--uis-r-control` (full pill when Root `pill` is on), letter case follows `buttonCase`. Face, weight, size and width come from the font preset (`--uis-btn-font`, `--uis-btn-weight`, `--uis-btn-size`); the press effect is `--uis-press`.

**Props:** `variant` primary|accent|secondary|outline|ghost|soft|danger|light|glass, `tone` danger (outline and ghost: text `--uis-danger-text`, outline border `--uis-danger-soft`), `size` sm|md|lg, `icon`, `iconRight`, `iconOnly` (+ `label`), `block`, `href` (renders a link), `disabled`, `loading` (keeps the label, shows a spinner in place of the icon, sets `aria-busy` and disables; the spinner stops under reduced motion), `type`, `form` (id of a form outside the button, e.g. a Dialog footer submitting the body's form), `name` and `value` (sent with the form).

**Classes:** `uis-btn uis-btn--outline uis-btn--tone-danger`; loading adds `uis-btn--loading` and a `uis-spinner` icon (`Spinner` component).

Use `light` and `glass` only on photography. One `primary` per view. Labels are verbs in sentence case ("Book a table", not "Submit").
