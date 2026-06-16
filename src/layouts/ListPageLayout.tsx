"use client";

import { PageWrapper } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { FilmGridSection } from "@/components/sections";

interface ListPageLayoutProps {
  /** Page title shown in the large heading */
  title: string;
  /** Breadcrumb trail */
  breadcrumbs: Array<{ label: string; href?: string }>;
  /** Items to show in the grid */
  items: Array<{
    slug: string;
    title: string;
    subtitle?: string;
    posterUrl: string;
  }>;
  /** Base path for item links */
  basePath?: string;
  /** Items per page */
  perPage?: number;
  /** Children rendered between breadcrumbs and grid */
  children?: React.ReactNode;
  /** Optional hero/header section rendered before breadcrumbs */
  headerSlot?: React.ReactNode;
  /** Whether to show breadcrumbs (default: true) */
  showBreadcrumbs?: boolean;
}

/**
 * ListPageLayout — Figma: AFF-Expozitii / AFF-Concerte / AFF-DocTalks / etc.
 *
 * All program list pages share the same structure:
 * 1. Navbar
 * 2. Breadcrumbs
 * 3. Optional sub-navigation or filters (children slot)
 * 4. Title + Film/Event grid with pagination
 * 5. Footer
 */
export function ListPageLayout({
  title,
  breadcrumbs,
  items,
  basePath = "/festival/film",
  perPage = 12,
  children,
  headerSlot,
  showBreadcrumbs = true,
}: ListPageLayoutProps) {
  return (
    <PageWrapper
      brand="aff"
      navLinks={[
        { label: "Program", href: "/festival/program" },
        { label: "Calendar", href: "/festival/program/calendar/list" },
        { label: "Bilete", href: "/festival/tickets" },
      ]}
    >
      {/* Optional full-bleed hero/header rendered before breadcrumbs */}
      {headerSlot}

      {showBreadcrumbs && <Breadcrumbs items={breadcrumbs} />}

      {/* Optional content slot (program nav tabs, filters, etc.) */}
      {children}

      <FilmGridSection
        title={title}
        films={items}
        filmsPerPage={perPage}
        basePath={basePath}
      />
    </PageWrapper>
  );
}
