import type { FC } from "react";

export interface NavigationLink {
  /** Visible label for the item. */
  label: string;
  /** Destination href. */
  href: string;
  /** Marks the current route (adds forge-nav__link--active + aria-current). */
  active?: boolean;
}

export interface NavigationMenuProps {
  /** Ordered nav items. */
  links: NavigationLink[];
  /** Accessible label for the <nav> landmark. Defaults to "Primary". */
  "aria-label"?: string;
}

declare const NavigationMenu: FC<NavigationMenuProps>;
export default NavigationMenu;
