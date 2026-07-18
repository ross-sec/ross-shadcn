# Label — Forge Glass / Forms

What it is: the text caption that names a form field. Pair it directly above a
`forge-input`, `forge-textarea`, or `forge-select`. Optionally shows a lava
required-asterisk.

## Classes (2d — use these exact names)
- `forge-label` — the label element itself. Always.
- `text-lava` — wrap the `*` in a `<span class="text-lava" aria-hidden="true">` to render the lava required-asterisk.

That's the whole vocabulary. `forge-label` already sets font, weight, color
(`--fg-primary`), and its `margin-bottom` spacing to the control below it —
don't restyle it.

## Props (JSX `<Label>`)
- `htmlFor: string` — id of the control it names (emits `for`). Always set it.
- `required?: boolean` — appends the lava asterisk. Default false.
- `children` — the label text.

## Idiom
Label stacked above its control, both wrapped in a flex column. Bind `for` →
input `id`. Requiredness lives on the input (`required`); the asterisk is
`aria-hidden` decoration.

## Where the truth lives
The only styling contract is `../../../styles.css`. Every class/token above is
defined there. Do not invent class names or use raw hex.

## Example
```jsx
<div style={{ display: "flex", flexDirection: "column", maxWidth: "22rem" }}>
  <Label htmlFor="api-key" required>API key</Label>
  <input className="forge-input" id="api-key" type="text" placeholder="sk_live_…" required />
</div>
```
