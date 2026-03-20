"use client";

import { use } from "react";
import { PageWrapper } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { FilmGridSection } from "@/components/sections";
import { MOCK_FILMS } from "@/lib/api/mock-data";

/**
 * Film List page — UI-LP-AFF-List-desktop-arhiva (1440×3586) / mobile (375×3564)
 *
 * Figma structure:
 * 1. Navbar
 * 2. Breadcrumbs (Acasă / Festival / Arhivă / 2024)
 * 3. "Astra Film Festival {year}" title + 4-col film grid with pagination
 * 4. Footer
 */
export default function EditionFilmListPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = use(params);
  const yearNum = parseInt(year, 10);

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
          { label: "Arhivă", href: "/festival/archive" },
          { label: String(yearNum) },
        ]}
      />

      <FilmGridSection
        title={`Astra Film Festival ${yearNum}`}
        films={MOCK_FILMS}
        filmsPerPage={12}
        basePath="/festival/film"
      />
    </PageWrapper>
  );
}
