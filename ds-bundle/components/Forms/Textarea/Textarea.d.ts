import * as React from "react";

/**
 * Props for <Textarea>. Extends the native <textarea> attribute set, so
 * rows, placeholder, value, defaultValue, onChange, disabled, name, etc. all
 * pass through unchanged.
 */
export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Optional caption rendered as a `.forge-label` above the control. */
  label?: React.ReactNode;
}

/** Multi-line text control styled with `.forge-textarea` from the contract. */
export declare const Textarea: React.FC<TextareaProps>;

export default Textarea;
