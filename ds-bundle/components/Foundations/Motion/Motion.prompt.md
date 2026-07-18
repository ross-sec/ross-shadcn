# Motion — Forge Glass Foundation

Ambient forge motion: pulsing glow, rising embers, loading shimmer. Heat that
reads as alive, used sparingly. All timing runs on the shared easing/duration
tokens so motion stays one system, and everything is disabled automatically
under `prefers-reduced-motion`.

## What you get

The contract ships **three keyframes** and **one ready class**:

| Use | How | Purpose |
|-----|-----|---------|
| Pulsing glow | class `forge-pulse` | breathes `--glow-lava` ⇄ `--glow-lava-strong` (2.6s). Compose onto any glass surface. |
| Rising embers | `animation: forge-ember-rise <dur> var(--ease-forge) infinite` | particle drift upward; stagger with `animation-delay`. |
| Loading shimmer | `animation: forge-shimmer <dur> var(--ease-forge) infinite` on a `background-size: 200%` gradient | skeleton sweep. |

Only `forge-pulse` is a class. `forge-ember-rise` and `forge-shimmer` are
`@keyframes` you reference by name — wire your own geometry, but pull color from
tokens (`--lava-400`, `--lava-500`, `--lava-300`, `--bg-elevated`) and timing
from `--ease-forge` / `--dur*`. Do not invent easings or hard-code durations off-scale.

## Motion tokens

- `--ease-forge` — the one easing curve
- `--dur-fast` (0.18s) · `--dur` (0.3s) · `--dur-slow` (0.6s)

## Reduced motion

Nothing to add. `styles.css` already cancels `.forge-pulse` and flattens every
animation under `@media (prefers-reduced-motion: reduce)`. Don't re-implement it.

## Where the truth lives

`../../../styles.css` — the `MOTION` section (keyframes + `.forge-pulse` +
the reduced-motion block). If a name isn't there, it doesn't exist.

## Example

```html
<!-- Pulsing call-to-action tile -->
<div class="forge-glass forge-glass--hot forge-pulse" style="padding:1.5rem">
  <p class="forge-eyebrow">Live</p>
  <p class="forge-h3">Forge is hot</p>
</div>

<!-- Loading skeleton bar -->
<div class="shimmer" style="height:.9rem;border-radius:var(--radius-full);
  background:linear-gradient(100deg,var(--bg-elevated) 30%,
    color-mix(in srgb,var(--lava-500) 40%,transparent) 50%,var(--bg-elevated) 70%);
  background-size:200% 100%;
  animation:forge-shimmer 1.8s var(--ease-forge) infinite"></div>
```
