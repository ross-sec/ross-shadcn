// Tabs — Forge Glass (Navigation · 2d)
// Pill-in-track segmented control. Look comes entirely from the forge-tabs /
// forge-tab classes in ../../../styles.css. Controlled via value/onValueChange.

export function Tabs({ items = [], value, onValueChange, "aria-label": ariaLabel }) {
  return (
    <div className="forge-tabs" role="tablist" aria-label={ariaLabel}>
      {items.map((item) => {
        const val = typeof item === "string" ? item : item.value;
        const label = typeof item === "string" ? item : item.label;
        const selected = val === value;
        return (
          <button
            key={val}
            type="button"
            role="tab"
            className="forge-tab"
            aria-selected={selected}
            onClick={() => onValueChange?.(val)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
