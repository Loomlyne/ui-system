# ui.config.json reference

Every key is optional. Missing keys fall back to the neutral defaults in `packages/core/src/config.ts`. Add `"$schema": "./node_modules/@loomlyne/ui-system-core/schema.json"` (or the repo path `packages/core/schema.json`) for autocomplete.

## name
Project name. Used by exports.

## theme
Optional theme, a way of designing, applied between the defaults and your keys: `ledger` (round) or `atelier` (sharp; `retail-editorial` is its old name). See [themes.md](themes.md).

## kind
Optional: what you build, `shop`, `app`, `website`, `booking` or `portfolio`. Sets no values; tools read it for the page set and questions. See [kinds.md](kinds.md).

## brand

| Key | Type | Default | Notes |
| --- | --- | --- | --- |
| `wordmark` | string | `"Brand"` | Logo text. |
| `caption` | string | `"Tagline"` | Small mono line under the wordmark. `""` hides it. |
| `initials` | string | first letter of wordmark | Used by the `monogram` and `ring` marks. |
| `mark` | `monogram` `ring` `spark` `stack` `orbit` `none` `custom` | `monogram` | Generated mark. `custom` uses `markSrc` or `markSvg`. |
| `logoSrc` | URL | | Full logo image. Replaces the generated lockup in every nav. |
| `markSrc` | URL | | Mark-only image for rails, docks, favicons and `variant: mark`. |
| `logoSrcDark` | URL | `logoSrc` | Full logo used in dark mode. |
| `markSrcDark` | URL | `markSrc` | Mark used in dark mode. |
| `markSvg` | SVG string | | Inline SVG mark. Use `currentColor` so it follows the text color. |
| `variant` | `lockup` `stacked` `mark` `wordmark` | `lockup` | Default arrangement. |
| `placement` | `left` `center` `right` | `left` | Default logo position in every nav. Logical: `left` is the start side, `right` the end side, so Arabic (`dir="rtl"`) mirrors it ([rtl.md](rtl.md)). |
| `wordmarkCase` | `normal` `upper` | `normal` | Upper adds wide tracking. |
| `wordmarkFont` | `display` `body` | `display` | |
| `markTone` | `current` `primary` | `current` | `current` follows the text color (works on photos and dark bars); `primary` fills with the brand color. |
| `wordmarkColor` | hex | | Wordmark color. Unset follows the text. Dark mode derives a 4.5:1 step; photos and inverse panels follow the text. |

## color

| Key | Default | Notes |
| --- | --- | --- |
| `primary` | `#1C1B19` | Primary fills, active states, links. Kept exactly in its scale. |
| `accent` | `#E0562B` | Highlights, badges, focus, charts. |
| `neutral` | `#77736B` | Tints every grey. `"auto"` borrows the primary's hue. |
| `success` `warning` `danger` `info` | green, amber, red, blue | Status roles. |
| `mode` | `light` | Default theme. Dark is always generated too. |
| `pin` | | Exact light-mode values on generated roles: `{ "line": "#E5E2DE" }`. Any role below without `--uis-`. Unknown keys throw. |
| `pinDark` | | Same for dark mode. Roles you leave out are derived from the scales. |

Generated per role: `{role}`, `{role}-hover`, `{role}-ink` (text on the fill), `{role}-soft` (tinted background), `{role}-soft-ink`, `{role}-text` (the role as text on the page). Neutral roles: `bg`, `surface`, `surface-2`, `surface-3`, `line`, `line-strong`, `ink`, `ink-2`, `ink-3`, `inverse`, `inverse-ink`, `on-image`, `scrim`, `image-scrim`, `float-bg`, `float-border`, `focus`, `focus-field`, `focus-ring`, `search-bg`, `search-border`, `search-border-hover`, `nav-bg`, `nav-active-bg`, `nav-active-ink`, `nav-active-bar` (side nav start bar, `transparent` = none), `wordmark`. Scales: `primary-50…950`, `accent-50…950`, `neutral-0…975`, and the status scales. All as CSS variables prefixed `--uis-`.

## radius

| Key | Default | Notes |
| --- | --- | --- |
| `roundness` | `60` | 0–100. Scales every role. |
| `pill` | `false` | Full pills for `chip`, `control`, `field`, `shell`. |
| `overrides` | | Pin any role in px: `{ "card": 8 }`. Roles: `chip` `control` `field` `search` `card` `panel` `media` `shell`, plus `avatar` (999 = circle). |

See [radius.md](radius.md).

## type

| Key | Default | Notes |
| --- | --- | --- |
| `theme` | `modern` | `modern` Inter Tight/Inter, `geometric` Geist, `editorial` Fraunces/Inter, `grotesk` Space Grotesk/Inter, `humanist` Manrope, `classic` Instrument Serif/Instrument Sans, `retail` Archivo/Inter (uppercase 900 headings and buttons). |
| `display` `body` `mono` | | Any Google Fonts family, overrides the font preset. |
| `buttonCase` | `normal` | `upper` for spaced capitals on buttons. |

## density
`compact` (32/38/46 px controls), `comfortable` (36/44/52), `spacious` (40/48/56).

## sizes
Pin px over the density values: `sm`, `md`, `lg` (control heights), `pad` (card padding), `gap`, `ring` (field focus ring width, default 4), `check` (checkbox edge width, default 1.5), `hint` (minimum height of a hint or error line, default 18; fields keep no empty hint space unless you pass `reserveHint`, and `FormRow` lines controls up on their control box without it), `gutterPhone` `gutterTablet` `gutterDesktop` (side gutter of the app shell's main area, default 16 / 24 / 32 under 768px / under 1024px / above), `content` (`--uis-content-max`, default 960, used by `<Page width="content">`), `contentWide` (default 1280, `<Page width="wide">`).

## space
Spacing scale in px for token exports. Default `[4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96]`.

## surface

| Key | Default | Notes |
| --- | --- | --- |
| `float` | `solid` | `glass` frosts floating navs, docks and popovers. |
| `shadow` | `medium` | `none`, `soft`, `medium`, `deep`. |
| `border` | `hairline` | `none` removes card borders. |
| `shadows` | | Exact light-mode `sm` `md` `lg` `float` box-shadows. Dark follows `shadow`. |

## nav

| Key | Default | Values |
| --- | --- | --- |
| `front` | `island` | `island` `bar` `stacked` `dock` `minimal` |
| `back` | `sidebar` | `sidebar` `rail` `inset` `topbar` `dock` |

`<SiteNav>` and `<AppShell>` read these when no `variant` is passed.

## avatars
| Key | Values | Default |
| --- | --- | --- |
| `style` | `notionists-neutral`, `lorelei-neutral`, `thumbs`, `glass`, `shapes`, `initials` | `notionists-neutral` |

People without a photo get a DiceBear avatar seeded by their name (CC0). Pass `src` for a real photo. See [libraries.md](libraries.md).

## motion
| Key | Values | Default |
| --- | --- | --- |
| `enabled` | boolean | `true` |
| `intensity` | `subtle`, `expressive` | `subtle` |
| `timing` | `{ fast, base, slow }` ms, `easeOut`, `easeInOut`, `press` | 160 / 280 / 500, engine curves, `translateY(1px)` |

Drives `Reveal` and `CountUp` (anime.js). Visitors with reduced motion always see the final state.

## fields
| Key | Values | Default |
| --- | --- | --- |
| `label` | `float`, `above` | `float` |

`float`: every labelled Input, Select and Textarea shows its label inside the field as the hint; on focus or once filled it rises onto the top border at the start side (left; right in Arabic) and shrinks. `above`: the label line over the field. One field can differ with `labelPlacement`; Root takes `fieldLabel`. Works the same in every theme.
