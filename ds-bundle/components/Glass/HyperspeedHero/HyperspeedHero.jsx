/**
 * HyperspeedHero — Forge Glass (Glass · 3d)
 *
 * Full-bleed hero: forge-classed glass content rendered OVER a background slot.
 * In production the `background` slot receives the ported Hyperspeed engine —
 * three.js + postprocessing (bloom) mounted as a React Three Fiber canvas, a
 * lava light-tunnel converging to a molten vanishing point. That canvas sits
 * behind the content with `pointer-events: none` and MUST ship a
 * prefers-reduced-motion static fallback (render one frame, kill the loop).
 *
 * WebGL cannot run in the static preview card, so HyperspeedHero.html shows a
 * pure-CSS glass representation of this same stage. THIS file is the real
 * component — copy-paste-ready, self-contained, styled only with forge-*
 * classes + var(--*) tokens from the design contract (../../../styles.css).
 *
 * Drop your <HyperspeedBackground /> (the R3F canvas) into the `background`
 * prop. If omitted, a static ember-glow fallback renders so the hero is never
 * bare — and that same fallback is what reduced-motion users should see.
 */

// Layout-only inline styles. Every *look* (glass, lava, type) is a forge class.
const STAGE = {
  position: "relative",
  overflow: "hidden",
  isolation: "isolate",
  minHeight: "440px",
  display: "flex",
  alignItems: "center",
  padding: "3.25rem 2.75rem",
  borderRadius: "var(--radius-2xl)",
  border: "1px solid var(--border)",
  background: "var(--bg-deep)",
};

// Static fallback glow — matches the tunnel's vanishing point. Also the
// prefers-reduced-motion frame. Uses lava tokens, no hex.
const FALLBACK_GLOW = {
  position: "absolute",
  inset: 0,
  zIndex: 0,
  pointerEvents: "none",
  background:
    "radial-gradient(38% 46% at 50% 46%, color-mix(in srgb, var(--lava-400) 42%, transparent), transparent 60%)," +
    "radial-gradient(70% 80% at 50% 46%, color-mix(in srgb, var(--lava-500) 16%, transparent), transparent 68%)",
};

export default function HyperspeedHero({
  eyebrow = "R&D Lab",
  title = "Warp",
  titleAccent = "forward",
  subtitle = "A ported Hyperspeed tunnel rendered in real time — lava rails converging to a molten vanishing point, cast behind glass UI.",
  status = "Engine online",
  cornerLabel = "WebGL · R3F",
  primaryCta = { label: "Launch demo", href: "#" },
  secondaryCta = { label: "View source", href: "#" },
  background = null, // <HyperspeedBackground /> — the R3F WebGL canvas
}) {
  return (
    <section style={STAGE}>
      {/* Background slot: WebGL tunnel behind the content, never intercepting
          clicks. Falls back to a static ember glow when no canvas is passed. */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }} aria-hidden="true">
        {background ?? <div style={FALLBACK_GLOW} />}
      </div>

      {/* Corner provenance stamp */}
      <span className="forge-badge forge-badge--muted" style={{ position: "absolute", top: "1.1rem", right: "1.1rem", zIndex: 2 }}>
        {cornerLabel}
      </span>

      {/* Foreground glass content */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: "34rem" }}>
        {status && (
          <div style={{ marginBottom: "1.4rem" }}>
            <span className="forge-badge">
              <span className="forge-badge__dot" />
              {status}
            </span>
          </div>
        )}

        <p className="forge-eyebrow">{eyebrow}</p>

        <h1 className="forge-display" style={{ marginTop: "0.9rem" }}>
          {title} <span className="text-lava">{titleAccent}</span>
        </h1>

        <p className="forge-body" style={{ marginTop: "1.15rem", maxWidth: "30rem" }}>
          {subtitle}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", marginTop: "1.9rem" }}>
          <a className="forge-btn forge-btn--primary forge-btn--lg" href={primaryCta.href}>
            {primaryCta.label}
          </a>
          <a className="forge-btn forge-btn--glass forge-btn--lg" href={secondaryCta.href}>
            {secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
