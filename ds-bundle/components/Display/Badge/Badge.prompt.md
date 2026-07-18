# Badge (Forge Glass · Display)

Compact pill for status, counts, and short labels. Lava-on-obsidian; four surface reads plus an optional status dot.

## Variants → exact classNames

Base class is always `forge-badge`. Add one modifier for the variant:

| Variant | classNames |
|---------|------------|
| default (lava outline) | `forge-badge` |
| solid (hot fill) | `forge-badge forge-badge--solid` |
| glass (cast-glass) | `forge-badge forge-badge--glass` |
| muted (quiet meta) | `forge-badge forge-badge--muted` |

Status dot: nest `<span class="forge-badge__dot"></span>` as the first child of any variant.

## React props (Badge.jsx)

- `variant?: "default" | "solid" | "glass" | "muted"` (default `"default"`)
- `dot?: boolean` — glowing status indicator
- `children` — label content

## Where the truth lives

All styling comes from `../../../styles.css` (the `forge-badge*` block). Use only tokens (`var(--...)`) and `forge-*` classes defined there — no raw hex, no invented classes.

## Example

```jsx
<Badge variant="glass" dot>Running</Badge>
<Badge variant="solid">New</Badge>
<Badge variant="muted">Archived</Badge>
```
