# GlassBadge

A cast-glass pill for the **Forge Glass** system (group: `Glass`, kind: `3d`).
Same material as the flat badge — translucent obsidian, cool refraction edge,
ember from below — but rendered with real WebGL optics.

Two forms, pick by context:

- **2D (default for UI):** use the CSS badge classes. No WebGL, works everywhere,
  fast. This is what you want in lists, tables, headers, cards.
- **3D (`GlassBadge.jsx`):** a react-three-fiber component with
  `MeshTransmissionMaterial`. Use only as a hero/feature accent. WebGL does not
  run in the static preview card, so the `.html` shows a CSS-glass stand-in; the
  `.jsx` is the real refracting component.

## 2D — exact classNames (all defined in the contract)

- `forge-badge` — base pill (lava outline, the default look)
- `forge-badge--glass` — the glass material (backdrop-blur, refraction edge)
- `forge-badge--solid` — filled lava, `--fg-on-lava` text
- `forge-badge--muted` — quiet neutral outline
- `forge-badge__dot` — leading status dot (place as first child)

There are **no size modifiers**; scale a pill by setting `font-size` on it —
padding and the dot are em-relative, so the material read holds at any scale.

## 3D — props

`label?: string` · `tint?: string` (hex, default `--lava-500` = `#FF4D00`) ·
`height?: number` (px, width scales 3:1) · `className?: string`.

## Where the truth lives

All classNames and tokens are defined in **`../../../styles.css`** — the single
styling contract. Never invent a class; if it is not in that file, it does not
exist. Do not use raw hex in 2D markup — the badge classes already carry the
tokens.

## Example

```html
<!-- status pill in a card header -->
<span class="forge-badge forge-badge--glass">
  <span class="forge-badge__dot"></span>Live
</span>
```

```jsx
// hero accent — the real glass
import GlassBadge from "./GlassBadge";
<GlassBadge label="Beta" height={56} />
```
