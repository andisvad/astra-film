"use client";

import { PageWrapper } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { ArchiveGridSection } from "@/components/sections";
import { MOCK_EDITIONS } from "@/lib/api/mock-data";

/**
 * Archive page — UI-LP-AFF-Arhiva-desktop (1440×1805) / mobile (375×2354)
 *
 * Figma structure:
 * 1. Navbar
 * 2. Breadcrumbs
 * 3. "Edițiile trecute" title + 6-col grid of year cards
 * 4. Footer
 */
export default function ArchivePage() {
  return (
    <PageWrapper
      brand="aff"
      navLinks={[
        { label: "Câștigători 2024", href: "/festival/awards" },
        { label: "Edițiile trecute", href: "/festival/archive" },
      ]}
    >
      <Breadcrumbs
        items={[
          { label: "Acasă", href: "/" },
          { label: "Festival", href: "/festival" },
          { label: "Arhivă" },
        ]}
      />

      <ArchiveGridSection editions={MOCK_EDITIONS} />
    </PageWrapper>
  );
}
