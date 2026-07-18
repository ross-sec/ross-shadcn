// Badge — Forge Glass (Display)
// Compact status/label pill. Look comes entirely from forge-badge* classes
// defined in ../../../styles.css — this component only maps props to classNames.

const VARIANT_CLASS = {
  default: "",
  solid: "forge-badge--solid",
  glass: "forge-badge--glass",
  muted: "forge-badge--muted",
};

export function Badge({ variant = "default", dot = false, className = "", children, ...rest }) {
  const cls = ["forge-badge", VARIANT_CLASS[variant] || "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={cls} {...rest}>
      {dot && <span className="forge-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}

export default Badge;
