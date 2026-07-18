# GlassPanel

A cast-glass **container** surface from the Forge Glass system. Lay UI over it;
the obsidian ground and ember glow read through the translucency. Use it as a
panel, sheet, modal body, or hero card backing.

## Variants (`surface` prop / classNames for plain 2D markup)

| Variant | classNames | Look |
|---------|-----------|------|
| `sheet` (default) | `forge-sheet` | Strong translucent panel, big shadow |
| `glass` | `forge-glass forge-panel` | Base glass container |
| `hot` | `forge-glass forge-glass--hot forge-panel` | Molten ember edge + inner glow |
| `frost` | `forge-glass forge-glass--frost forge-panel` | Cooler edge, deeper blur |

Add `forge-glass--fringe` (prop `fringe`) for the strongest chromatic-refraction read.

## Content classes to place inside

Use these existing contract classes for the UI on the panel:
`forge-eyebrow`, `forge-h2`, `forge-h3`, `forge-body`, `forge-small`,
`forge-vein` (glowing divider), and buttons `forge-btn` +
`forge-btn--primary` / `forge-btn--glass` / `forge-btn--outline` / `forge-btn--ghost`.
Tokens available: `var(--fg-primary)`, `var(--lava-500)`, etc.

## Where the truth lives

All classes and tokens are defined in `../../../styles.css`. Never invent class
names or use raw hex — pull from that file. WebGL will not run in the static
preview card, so `GlassPanel.html` shows a CSS-glass representation; the real
component is `GlassPanel.jsx` (a 3D R3F transmission backing is a documented,
unbuilt hook — CSS glass is the shipped default).

## Example

```jsx
<GlassPanel surface="hot" fringe>
  <p className="forge-eyebrow">Deploy · v2.4.0</p>
  <h2 className="forge-h2">Cast the molten build</h2>
  <p className="forge-body">Content floats over the obsidian ground.</p>
  <hr className="forge-vein" />
  <button className="forge-btn forge-btn--primary">Pour build</button>
</GlassPanel>
```
