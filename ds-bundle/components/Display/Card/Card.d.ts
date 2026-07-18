import type { ReactNode, HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Heading text, rendered into forge-card__title. */
  title?: string;
  /** Body copy, rendered into forge-card__desc. */
  description?: string;
  /** Toggle the cast-glass variant (forge-card--glass). */
  glass?: boolean;
  /** Footer slot — actions, badges, meta. */
  children?: ReactNode;
}

export declare function Card(props: CardProps): JSX.Element;
export default Card;
