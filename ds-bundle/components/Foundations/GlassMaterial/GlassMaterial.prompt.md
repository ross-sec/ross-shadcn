# GlassMaterial (Foundation)

The signature material of Forge Glass: cast volcanic glass. A translucent obsidian
fill under a top refraction sheen, lit from below by an inner ember glow, optionally
edged with a chromatic fringe. Compose it onto any block element — cards, panels,
navs, sheets — to make that surface read as the same substance.

This is a **foundation**, not a component: no props, no JS. You style with class
names only.

## How to use

Put `forge-glass` on any block element, then add modifiers:

| Class | Effect |
|-------|--------|
| `forge-glass` | Base material: blur + translucent fill + sheen + inner ember. Required. |
| `forge-glass--hot` | Hot molten edge, amplified ember. Use near primary/heat. |
| `forge-glass--frost` | Deeper blur, cool edge. Calmer, secondary surfaces. |
| `forge-glass--fringe` | Adds the chromatic refraction fringe. Strongest glass read. |
| `forge-glass--strong` | More opaque fill for legibility over busy ground. |
| `forge-panel` | Pairs with `forge-glass`: adds generous padding + larger radius for a surface to lay UI on. |

Modifiers stack: `forge-glass forge-glass--hot forge-glass--fringe`.

Tokens you may reference directly (all defined in the contract): `--glass-fill`,
`--glass-edge`, `--glass-edge-hot`, `--glass-inner-glow`, `--glass-fringe-warm`,
`--glass-fringe-cool`, `--glass-blur`, `--shadow-glass`.

## Where the truth lives

`../../../styles.css` — the `GLASS — the material` section. All classes and tokens
above are defined there. Never invent class names or hex values; if it isn't in that
file, it doesn't exist.

## Example

```html
<div class="forge-glass forge-glass--hot forge-glass--fringe forge-panel">
  <p class="forge-eyebrow">Live</p>
  <h2 class="forge-h2">Furnace status</h2>
  <p class="forge-body">Running at 1480°C.</p>
  <button class="forge-btn forge-btn--primary">Open</button>
</div>
```
