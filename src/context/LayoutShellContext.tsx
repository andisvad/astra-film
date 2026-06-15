"use client";

import { createContext, useContext } from "react";

interface LayoutShellContextValue {
  /** True when a parent layout (e.g. festival/layout.tsx) already renders Navbar + Footer */
  hasShell: boolean;
}

const LayoutShellContext = createContext<LayoutShellContextValue>({ hasShell: false });

/**
 * Provider placed by route-segment layouts (e.g. festival/layout.tsx).
 * PageWrapper reads this and skips rendering its own Navbar/Footer
 * so pages that are already wrapped by a layout shell don't double-render.
 */
export function LayoutShellProvider({ children }: { children: React.ReactNode }) {
  return (
    <LayoutShellContext.Provider value={{ hasShell: true }}>
      {children}
    </LayoutShellContext.Provider>
  );
}

export function useLayoutShell() {
  return useContext(LayoutShellContext);
}
