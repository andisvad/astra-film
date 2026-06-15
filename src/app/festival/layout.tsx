/**
 * Festival layout shell — wraps every page under /festival/*.
 *
 * Structure (Server Component):
 *   <Navbar />       ← Client Component, rendered server-side, hydrated client-side
 *   <BurgerMenu />   ← Client Component
 *   <FestivalShell>  ← "use client" — sets LayoutShellContext.hasShell=true
 *     {children}     ← page content (server or client component)
 *   </FestivalShell>
 *   <Footer />       ← Client Component
 *
 * Pages that already use <PageWrapper> are safe: PageWrapper reads
 * LayoutShellContext and becomes a bare passthrough when hasShell=true.
 */

import { FestivalShell } from "@/components/layout/FestivalShell";
import { Navbar, BurgerMenu } from "@/components/navigation";
import { Footer } from "@/components/sections";

export default function FestivalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <BurgerMenu />
      <FestivalShell>{children}</FestivalShell>
      <Footer />
    </div>
  );
}
