/**
 * Select — Forge Glass trigger.
 *
 * The closed trigger only. It renders a `forge-select` button showing the
 * current `value` (or `placeholder` when empty) plus a `forge-select__chevron`.
 * The open menu is NOT owned here — compose it with `forge-sheet` in your app
 * (see Select.prompt.md). This keeps the trigger a dumb, controllable surface.
 *
 * Styling comes entirely from the Forge Glass contract (../../../styles.css).
 */
export function Select({ value, placeholder = "Select…", onClick, ...props }) {
  const hasValue = value != null && value !== "";
  return (
    <button
      type="button"
      className="forge-select"
      aria-haspopup="listbox"
      onClick={onClick}
      {...props}
    >
      {/* Muted color for the placeholder is applied inline so the trigger needs
          no extra contract class; token keeps it on-brand. */}
      <span style={hasValue ? undefined : { color: "var(--fg-muted)" }}>
        {hasValue ? value : placeholder}
      </span>
      <svg
        className="forge-select__chevron"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
  );
}

export default Select;
