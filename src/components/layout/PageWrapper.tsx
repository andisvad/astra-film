"use client";

import { cn } from "@/lib/utils";
import { Navbar, BurgerMenu } from "@/components/navigation";
import { Footer } from "@/components/sections";
import { useLayoutShell } from "@/context/LayoutShellContext";
import type { Brand } from "@/lib/types";

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  /** Override navbar with custom component — pass `null` to hide */
  navbar?: React.ReactNode | null;
  /** Override footer with custom component — pass `null` to hide */
  footer?: React.ReactNode | null;
  /** Which brand context for the navbar */
  brand?: Brand;
  /** Nav links shown in the navbar's brand band */
  navLinks?: Array<{ label: string; href: string }>;
}

/**
 * PageWrapper — Default page layout shell.
 *
 * By default renders:
 * - Navbar (sticky top, brand-aware)
 * - BurgerMenu (overlay, always mounted)
 * - Main content area
 * - Footer (newsletter + donation + links + credits)
 *
 * Pass `navbar={null}` or `footer={null}` to hide them.
 * Pass custom React nodes to replace them entirely.
 */
export function PageWrapper({
  children,
  className,
  navbar,
  footer,
  brand = "af",
  navLinks,
}: PageWrapperProps) {
  const { hasShell } = useLayoutShell();

  // When a parent layout (e.g. festival/layout.tsx) already renders the
  // Navbar + Footer shell, PageWrapper acts as a bare passthrough so the
  // shell is never duplicated.
  if (hasShell) {
    return <div className={cn("flex-1", className)}>{children}</div>;
  }

  const showNavbar = navbar !== null;
  const showFooter = footer !== null;

  return (
    <div className="flex min-h-screen flex-col">
      {/* Navbar */}
      {showNavbar && (
        navbar !== undefined ? (
          <header className="sticky top-0 z-50">{navbar}</header>
        ) : (
          <Navbar />
        )
      )}

      {/* BurgerMenu — always mounted, visibility controlled by context */}
      <BurgerMenu />

      {/* Page content */}
      <main className={cn("flex-1", className)}>{children}</main>

      {/* Footer */}
      {showFooter && (
        footer !== undefined ? footer : <Footer />
      )}
    </div>
  );
}
