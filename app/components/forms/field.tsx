// Form field component
// TODO: Implement reusable form field with validation

import { type ReactNode } from "react";

interface FieldProps {
  label?: string;
  error?: string;
  helperText?: string;
  children: ReactNode;
  required?: boolean;
}

export function Field({ label, error, helperText, children, required }: FieldProps) {
  return (
    <div>
      {label && (
        <label>
          {label} {required && <span>*</span>}
        </label>
      )}
      {children}
      {error && <span>{error}</span>}
      {helperText && <span>{helperText}</span>}
    </div>
  );
}