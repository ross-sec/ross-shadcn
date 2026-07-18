import React from "react";

/**
 * Textarea — Forge Glass / Forms
 *
 * Multi-line text control on the cast-glass material. Styling lives entirely in
 * the contract (../../../styles.css): `.forge-textarea` for the control,
 * `.forge-label` for the caption. Focus ring (lava border + ember glow) is the
 * contract's `:focus` rule — no JS needed.
 *
 * Props passthrough: every native <textarea> attribute (rows, placeholder,
 * value, onChange, disabled, name, …) forwards straight through.
 */
export function Textarea({ label, id, className = "", ...props }) {
  // ponytail: crypto.randomUUID for the label<->control link when no id given.
  const fieldId = id ?? React.useId();
  return (
    <div>
      {label && (
        <label className="forge-label" htmlFor={fieldId}>
          {label}
        </label>
      )}
      <textarea
        id={fieldId}
        className={`forge-textarea ${className}`.trim()}
        {...props}
      />
    </div>
  );
}

export default Textarea;
