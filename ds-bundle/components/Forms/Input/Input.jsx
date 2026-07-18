// Forge Glass — Input
// Wraps the contract's forge-input (and optional forge-label). No styling lives
// here; the fill, edge, and lava focus ring come entirely from ../../../styles.css.
// Copy-paste ready. Standard <input> props pass through.

let _id = 0;

export function Input({
  label,
  id,
  className = "",
  ...props
}) {
  // Only mint an id when we actually render a label to bind to.
  const inputId = id ?? (label ? `forge-input-${++_id}` : undefined);

  const classes = ["forge-input", className].filter(Boolean).join(" ");

  const input = <input id={inputId} className={classes} {...props} />;

  if (!label) return input;

  return (
    <div>
      <label className="forge-label" htmlFor={inputId}>
        {label}
      </label>
      {input}
    </div>
  );
}

export default Input;
