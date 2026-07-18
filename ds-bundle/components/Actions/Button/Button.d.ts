import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "glass" | "outline" | "ghost";
export type ButtonSize = "sm" | "default" | "lg";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Visual variant. Maps to forge-btn--{variant}. Default: "primary". */
  variant?: ButtonVariant;
  /** Size. "default" adds no modifier; sm/lg map to forge-btn--{size}. Default: "default". */
  size?: ButtonSize;
  /** Native disabled state (forge-btn dims to 0.45 opacity). */
  disabled?: boolean;
  children?: ReactNode;
}

export declare function Button(props: ButtonProps): JSX.Element;
export default Button;
