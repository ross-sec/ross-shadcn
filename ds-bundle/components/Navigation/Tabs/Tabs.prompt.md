# Tabs — Forge Glass

Segmented **pill-in-track** control for switching views. Buttons sit in a recessed
obsidian track; the active one lights an ember pill.

## Variants / states
- **Active** — mark the selected button with `aria-selected="true"` (preferred) or add the `forge-tab--active` class. Both render the identical ember pill (lava tint + inset ring).
- **Inactive** — plain `forge-tab`, muted body text, brightens on hover.

## Classes (2d)
- Track: `forge-tabs`
- Each button: `forge-tab`
- Active button: `aria-selected="true"` **or** `forge-tab--active`

No other classes exist for this component. Do not invent modifiers or hex colors — the pill color comes from `--lava-500` / `--lava-300` inside the contract.

## Where the truth lives
`../../../styles.css` (TABS section). All tokens and `forge-*` classes are defined there — that file is the only allowed styling vocabulary.

## Example
```html
<div class="forge-tabs" role="tablist" aria-label="View">
  <button class="forge-tab" role="tab" aria-selected="true">Overview</button>
  <button class="forge-tab" role="tab" aria-selected="false">Activity</button>
  <button class="forge-tab" role="tab" aria-selected="false">Settings</button>
</div>
```
