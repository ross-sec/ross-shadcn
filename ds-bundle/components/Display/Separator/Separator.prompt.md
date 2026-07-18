# Separator (Display · 2d)

A single-pixel seam that divides content on the obsidian ground.

## Variants
- **divider** — quiet neutral rule (`--border-light` fade). Use for ordinary structure.
- **vein** — glowing molten lava seam (glow + lava gradient). Use for a charged, load-bearing break. Use sparingly.

Both run **horizontal** or **vertical**.

## Exact classNames (2d)
- `forge-divider` — the quiet seam.
- `forge-vein` — the molten seam.

Horizontal: apply the class to an `<hr>`. Vertical: apply to a `<span>` sized `width:1px` + full height (add `role="separator" aria-orientation="vertical"`).

## Props (JSX component)
- `variant`: `"divider" | "vein"` (default `"divider"`)
- `orientation`: `"horizontal" | "vertical"` (default `"horizontal"`)

## Where the truth lives
All styling is defined in `../../../styles.css`. Only use tokens (`var(--...)`) and `forge-*` classes that exist there. Never introduce raw hex.

## Example
```jsx
<div style={{ display: "flex", gap: "1.5rem" }}>
  <section>Spec</section>
  <Separator variant="vein" orientation="vertical" />
  <section>Renderer</section>
</div>

<Separator variant="divider" />
```
