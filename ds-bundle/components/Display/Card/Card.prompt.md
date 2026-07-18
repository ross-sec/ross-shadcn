# Card — Forge Glass (Display)

A surface that groups a **title**, **description**, and an optional **footer**
(actions/meta). Two looks from one component.

## Variants
- **Solid** (default) — opaque obsidian fill, hairline border. Use for dense,
  legibility-first content.
- **Glass** — `forge-card--glass`: translucent cast-glass with backdrop blur and
  an inner ember glow. Same slots, cooler accent read.

Hover (both): border warms toward `--lava-500`, a soft ember glow lifts it.

## Exact classNames (2D)
- Root: `forge-card` (add `forge-card--glass` for the glass variant)
- Title: `forge-card__title`
- Description: `forge-card__desc`
- Footer actions: use `forge-btn` + a modifier (`forge-btn--primary`,
  `forge-btn--glass`, `forge-btn--outline`, `forge-btn--ghost`)

## Props (JSX)
`title` (string) · `description` (string) · `glass` (boolean) ·
`children` (footer) · `className`.

## Where the truth lives
All classes and tokens are defined in **`../../../styles.css`** — the only
allowed styling vocabulary. Never invent classes or use raw hex; reach for
tokens like `--lava-500`, `--fg-primary`, `--bg-card`.

## Example
```jsx
<Card glass title="Molten Glass" description="Translucent cast-glass surface.">
  <div style={{ display: "flex", gap: "0.6rem", marginTop: "1.25rem" }}>
    <button className="forge-btn forge-btn--glass">Deploy</button>
    <button className="forge-btn forge-btn--outline">Details</button>
  </div>
</Card>
```
