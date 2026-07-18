/**
 * Sheet — Forge Glass / Navigation
 *
 * An edge-docked drawer cast in glass, sliding in over a dimmed obsidian
 * backdrop. Styling comes entirely from the contract (../../../styles.css):
 * `forge-sheet` for the panel, `forge-nav__link` for items, `forge-btn`
 * for the footer action. No external dialog library is needed for the look —
 * only tokens and forge-* classes carry the material.
 *
 * Copy-paste ready. Positioning (fixed overlay, edge dock) is inline layout
 * CSS; every visual surface is a forge-* class.
 */
export function Sheet({ open, side = "right", children, onClose }) {
  if (!open) return null;

  const dock =
    side === "left"
      ? { left: 0, top: 0, bottom: 0 }
      : { right: 0, top: 0, bottom: 0 };

  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 50 }}
      role="dialog"
      aria-modal="true"
    >
      {/* Dimmed obsidian backdrop — click to dismiss. */}
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(5, 3, 6, 0.66)",
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
        }}
      />
      {/* The glass panel, docked to an edge. `forge-sheet` supplies the material. */}
      <div
        className="forge-sheet"
        style={{
          position: "absolute",
          ...dock,
          width: 320,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default Sheet;
