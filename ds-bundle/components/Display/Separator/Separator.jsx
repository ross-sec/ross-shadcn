// Separator — Forge Glass (Display)
// A 1px seam. `divider` = quiet neutral rule; `vein` = glowing molten seam.
// All look comes from the contract classes forge-divider / forge-vein.
// Truth for those classes lives in ../../../styles.css.

export function Separator({
  variant = "divider",     // "divider" | "vein"
  orientation = "horizontal", // "horizontal" | "vertical"
  className = "",
  ...props
}) {
  const cls = `forge-${variant}${className ? ` ${className}` : ""}`;

  // Vertical: a 1px-wide full-height strip (span). Horizontal: a native <hr>.
  if (orientation === "vertical") {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={cls}
        style={{ width: 1, alignSelf: "stretch", minHeight: "100%", ...props.style }}
        {...props}
      />
    );
  }

  return <hr className={cls} {...props} />;
}

export default Separator;
