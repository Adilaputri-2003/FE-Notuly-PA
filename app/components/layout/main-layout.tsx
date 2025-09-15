// Main app layout component
// TODO: Implement main layout with header, sidebar, and content area

import { type ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div>
      {/* TODO: Add header, sidebar, and main content */}
      <main>{children}</main>
    </div>
  );
}