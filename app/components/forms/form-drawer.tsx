// Form drawer component
// TODO: Implement slide-out form drawer

import { type ReactNode } from "react";

interface FormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export function FormDrawer({ isOpen, onClose, title, children }: FormDrawerProps) {
  if (!isOpen) return null;

  return (
    <div>
      <div>
        {title && <h2>{title}</h2>}
        <button onClick={onClose}>×</button>
        {children}
      </div>
    </div>
  );
}