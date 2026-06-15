"use client";

import { LayoutShellProvider } from "@/context/LayoutShellContext";

/**
 * Thin client-side wrapper used by festival/layout.tsx.
 * Sets LayoutShellContext so nested PageWrapper components
 * know a shell is already present and skip rendering their own
 * Navbar + Footer.
 */
export function FestivalShell({ children }: { children: React.ReactNode }) {
  return (
    <LayoutShellProvider>
      <div className="flex-1">{children}</div>
    </LayoutShellProvider>
  );
}
