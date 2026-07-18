// Forge Glass — Button
// Maps props to the contract's forge-btn* classes. No styling lives here; the
// look comes entirely from ../../../styles.css. Copy-paste ready.

const VARIANT_CLASS = {
  primary: "forge-btn--primary",
  glass: "forge-btn--glass",
  outline: "forge-btn--outline",
  ghost: "forge-btn--ghost",
};

const SIZE_CLASS = {
  sm: "forge-btn--sm",
  default: "", // default size carries no modifier
  lg: "forge-btn--lg",
};

export function Button({
  variant = "primary",
  size = "default",
  disabled = false,
  children,
  className = "",
  ...props
}) {
  const classes = [
    "forge-btn",
    VARIANT_CLASS[variant] ?? VARIANT_CLASS.primary,
    SIZE_CLASS[size] ?? "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}

export default Button;
