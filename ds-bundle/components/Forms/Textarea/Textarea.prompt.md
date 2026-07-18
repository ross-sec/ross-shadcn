# Textarea — Forge Glass (Forms)

Multi-line text input on the cast-glass material. Translucent obsidian fill,
refraction edge, lava focus ring.

## Variants / states
- **Default** — empty with placeholder.
- **Filled** — has a value.
- **Focus** — lava border + 3px ember ring (automatic via the contract's `:focus` rule).
- **Disabled** — set the native `disabled` attribute (dims to 0.45 opacity).

There are no size/color modifier classes — the base class is the whole look.
Base ships `min-height: 6rem` and `resize: vertical`.

## Exact classNames (2D)
- Control: `forge-textarea`
- Label above it: `forge-label`
- Optional mono caption: `forge-eyebrow` / `forge-eyebrow--muted`

No other classes apply to this component. Do not invent modifiers.

## Where the truth lives
All styling is defined in `../../../styles.css` (`.forge-textarea`, `.forge-label`,
and the tokens they reference). Never hardcode hex — use tokens if you must inline.

## Example
```html
<label class="forge-label" for="bio">Bio</label>
<textarea id="bio" class="forge-textarea" rows="4"
  placeholder="Tell us about yourself…"></textarea>
```

React:
```jsx
<Textarea label="Bio" rows={4} placeholder="Tell us about yourself…" />
```
