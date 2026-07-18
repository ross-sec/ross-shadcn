# GlassCard

Group: **Glass** · kind: **3d**

A refractive glass card. Two renderers, one material:

- **3D (real):** `GlassCard.jsx` — React Three Fiber `<Canvas>` with an
  `Environment` map and drei `MeshTransmissionMaterial`. Light actually bends
  through it. Needs WebGL.
- **2D (fallback / static):** flat CSS glass using the contract's `forge-glass*`
  classes. WebGL will not run inside a static preview, so the `.html` spec sheet
  uses the CSS approximation. Use it anywhere a Canvas is overkill.

## Where the truth lives

All classes and tokens are defined in **`../../../styles.css`**. Never invent a
class or a hex — every value below exists there.

## 2D usage (classNames)

Glass surface with the card slots:

- Container: `forge-card forge-card--glass forge-glass--hot forge-glass--fringe`
- Eyebrow caption: `forge-eyebrow` (mute it with `forge-eyebrow--muted`)
- Title: `forge-card__title`
- Description: `forge-card__desc`
- Action: `forge-btn forge-btn--glass` (or `forge-btn--primary`)
- Renderer tag: `forge-badge forge-badge--muted`

Flat 2D sibling: drop `forge-card--glass forge-glass--hot forge-glass--fringe`,
keep plain `forge-card`.

```html
<div class="forge-card forge-card--glass forge-glass--hot forge-glass--fringe">
  <span class="forge-badge forge-badge--muted">WebGL · R3F</span>
  <h2 class="forge-card__title">Cast Glass</h2>
  <p class="forge-card__desc">Light bends through the accent.</p>
  <button class="forge-btn forge-btn--glass">Inspect material</button>
</div>
```

## 3D usage (props)

`<GlassCard>` props: `thickness`, `roughness`, `ior`, `chromaticAberration`,
`transmission` (plus any `div` attrs like `className`, `style`). Give it a sized
wrapper — the Canvas fills 100%.

```jsx
import GlassCard from "./GlassCard";

<div style={{ width: 320, height: 200 }}>
  <GlassCard ior={1.3} roughness={0.15} chromaticAberration={0.06} />
</div>
```
