# Input — Forge Glass (Forms)

Single-line text field for the Forge Glass system. Cast-glass material: translucent
`--glass-fill`, `--border-light` edge, and a lava focus ring (`--lava-500` border +
ember halo). Pair it with a label.

## Classes (exact, 2D)
- `forge-input` — the field. Full-width, glass fill, blur, focus ring on `:focus`.
- `forge-label` — the caption above it. Bind with `for`/`htmlFor`.

There are no variant modifiers — one field, one class. States are native attributes:
- `placeholder="…"` — placeholder text renders in `--fg-muted`.
- `:focus` — border heats to `--lava-500` with a `3px` ember glow (automatic).
- `disabled` — dim + block the pointer (dim it inline; the contract has no disabled modifier).

## How to use (2D)
```html
<label class="forge-label" for="email">Email</label>
<input class="forge-input" id="email" type="email" placeholder="you@ross.dev" />
```
Stack `<label class="forge-label">` + `<input class="forge-input">` groups with your own
gap for a form. Any `type` works (text, email, password, search…).

## Props (React `<Input>`)
- `label`: `ReactNode` — optional; renders a bound `forge-label`.
- `id`: `string` — auto-generated to bind the label when omitted.
- …all native `<input>` attributes pass through (`type`, `value`, `placeholder`, `disabled`, `onChange`, …).

## Where the truth lives
All classes and tokens are defined in `../../../styles.css`. Reference only
`forge-input` / `forge-label` and `var(--…)` tokens that exist there — no invented
class names, no raw hex.

## Example
```jsx
<Input label="Work email" type="email" placeholder="name@company.com" />
```
