# Button — Forge Glass (Actions)

Primary action control for the Forge Glass system. Lava-on-obsidian; the accent is a
material (hot fill / cast-glass / bare edge), never a plain color.

## Variants (exact classNames)
- `forge-btn--primary` — hot lava fill, glow. The default / main CTA.
- `forge-btn--glass` — translucent cast-glass surface with refraction edge.
- `forge-btn--outline` — transparent, `--border-light` edge that heats to lava on hover.
- `forge-btn--ghost` — no chrome; faint ember wash on hover.

## Sizes (exact classNames)
- `forge-btn--sm`
- (default) — no modifier class
- `forge-btn--lg`

## How to use (2D)
Always start with the base class `forge-btn`, then add one variant and (optionally) one size:
`forge-btn forge-btn--{variant} [forge-btn--{size}]`. Native `disabled` dims to 0.45 opacity
and blocks the pointer. Icon/arrow children get automatic spacing from the button's own gap.

## Props (React `<Button>`)
- `variant`: `"primary" | "glass" | "outline" | "ghost"` (default `"primary"`)
- `size`: `"sm" | "default" | "lg"` (default `"default"`)
- `disabled`: `boolean`
- `children`: label and/or icon

## Where the truth lives
All classes and tokens are defined in `../../../styles.css`. Do not invent class names or use
raw hex — reference only `forge-btn*` classes and `var(--…)` tokens that exist there.

## Example
```jsx
<div style={{ display: "flex", gap: "0.9rem" }}>
  <Button variant="primary" size="lg">
    Continue <span aria-hidden="true">&rarr;</span>
  </Button>
  <Button variant="glass">Preview</Button>
  <Button variant="outline" disabled>Configure</Button>
</div>
```
