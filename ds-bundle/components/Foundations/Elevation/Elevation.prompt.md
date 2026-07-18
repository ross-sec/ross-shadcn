# Elevation — Forge Glass foundation

The depth scale for the Forge Glass system. Five rungs, flat → glowing. Elevation is a
**shadow/glow token**, applied as `box-shadow`. There is no `.forge-elevation` class — you
apply the token directly to whatever surface needs lift.

## The ramp (low → high)

| Token | Reads as | Use for |
|-------|----------|---------|
| `var(--shadow-sm)` | hairline drop | inputs, chips, barely-raised surfaces |
| `var(--shadow-md)` | raised card | cards, dropdowns, popovers |
| `var(--shadow-glass)` | cast glass (drop + refraction edge) | glass panels, sheets, `.forge-glass` surfaces |
| `var(--glow-lava)` | radiating heat | primary buttons, hover emphasis |
| `var(--glow-lava-strong)` | molten | active/pressed accent surfaces, top emphasis |

All five are CSS custom properties defined in the contract — set them via `box-shadow: var(--…)`.
For the full glass material (blur + edge + inner ember), compose the `forge-glass` class instead of
just its shadow token.

## How to apply

Apply the token as `box-shadow` inline or in a class. Pair a neutral fill (`var(--bg-card)`) and
border (`var(--border)` / `--border-light`) so the shadow carries the depth. Bump the border to
`var(--border-active)` on the molten rung.

## Where the truth lives

`../../../styles.css` (`:root` → *Elevation & glow*). Never hardcode a shadow — if a rung is missing,
add the token there first.

## Example

```html
<!-- raised card -->
<div class="forge-card" style="box-shadow: var(--shadow-md)">…</div>

<!-- accent surface radiating heat -->
<button class="forge-btn forge-btn--primary" style="box-shadow: var(--glow-lava-strong)">
  Deploy
</button>
```
