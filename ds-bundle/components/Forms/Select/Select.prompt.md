# Select — Forge Glass

A glass **trigger** that opens a cast-glass menu. Group: `Forms`. Kind: `2d`.

## What it is
- **Trigger**: a `forge-select` button showing the current value (or a muted placeholder) and a `forge-select__chevron`.
- **Menu**: NOT part of the trigger — you compose the popover yourself with `forge-sheet` (the overlay surface). Option rows are plain layout tinted with lava tokens.

## Exact classNames (2d)
- Trigger button: `forge-select`
- Chevron (svg/icon inside trigger): `forge-select__chevron`
- Open menu container: `forge-sheet`
- Highlighted/selected row: tint with `--lava-500` (background wash) + `--lava-300` (text). No dedicated class — use tokens.
- Placeholder text: color `var(--fg-muted)`.

## Props (Select.jsx)
- `value?: string` — selected value; empty ⇒ placeholder shown.
- `placeholder?: string` — default `"Select…"`.
- `onClick?` — open your `forge-sheet` menu here.

## Where the truth lives
All tokens and `forge-*` classes are defined in [`../../../styles.css`](../../../styles.css). Never invent class names or raw hex — style with tokens (`var(--...)`) only.

## Example
```jsx
import { Select } from "./Select";

function MaterialPicker() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("Basalt");

  return (
    <div style={{ display: "grid", gap: "0.5rem", maxWidth: "20rem" }}>
      <Select value={value} placeholder="Select a material…" onClick={() => setOpen(o => !o)} />
      {open && (
        <div className="forge-sheet" role="listbox" style={{ padding: "0.4rem" }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "0.15rem" }}>
            {["Obsidian", "Basalt", "Magma", "Pumice"].map(opt => (
              <li
                key={opt}
                role="option"
                aria-selected={opt === value}
                onClick={() => { setValue(opt); setOpen(false); }}
                style={{
                  padding: "0.55rem 0.7rem",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "var(--text-sm)",
                  cursor: "pointer",
                  ...(opt === value
                    ? {
                        background: "color-mix(in srgb, var(--lava-500) 14%, transparent)",
                        color: "var(--lava-300)",
                        boxShadow: "inset 0 0 0 1px rgba(255, 77, 0, 0.25)",
                      }
                    : { color: "var(--fg-body)" }),
                }}
              >
                {opt}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
```
