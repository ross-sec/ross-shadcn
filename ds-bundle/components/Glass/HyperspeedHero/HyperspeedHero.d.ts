import type { ReactNode, FC } from "react";

export interface HyperspeedHeroCta {
  label: string;
  href: string;
}

export interface HyperspeedHeroProps {
  /** Mono eyebrow above the headline. Default: "R&D Lab". */
  eyebrow?: string;
  /** Leading (non-accented) word(s) of the display headline. */
  title?: string;
  /** Accented word rendered with `text-lava`. */
  titleAccent?: string;
  /** Body subtitle under the headline. */
  subtitle?: string;
  /** Status pill text (rendered with a `forge-badge__dot`). Empty hides the pill. */
  status?: string;
  /** Corner provenance tag (forge-badge--muted). Default: "WebGL · R3F". */
  cornerLabel?: string;
  /** Primary CTA (forge-btn--primary). */
  primaryCta?: HyperspeedHeroCta;
  /** Secondary CTA (forge-btn--glass). */
  secondaryCta?: HyperspeedHeroCta;
  /**
   * Background slot — the ported Hyperspeed WebGL canvas (three.js +
   * postprocessing / R3F). Mounted behind content with pointer-events:none.
   * Must ship a prefers-reduced-motion static fallback. When omitted, a
   * static ember-glow fallback renders.
   */
  background?: ReactNode;
}

declare const HyperspeedHero: FC<HyperspeedHeroProps>;
export default HyperspeedHero;
