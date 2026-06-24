/**
 * Secțiuni competitive — Server Component
 * România + Europa Centrală și de Est + Voci Emergente
 *
 * Figma: AFF-Sect_competitionale-desktop (157229:39064)
 *
 * Architecture:
 *  - Server: fetches all competition films with sectionName attached
 *  - CompetitionFiltersClient: owns tab state, filters films client-side
 */

import Image from "next/image";
import {
  getMultiSectionListItemsWithSection,
  getPackageListItemsWithSection,
} from "@/app/festival/program/data";
import { SECTION_IDS } from "@/app/festival/data";
import { CompetitionFiltersClient } from "./CompetitionFiltersClient";

export const revalidate = 300;

/**
 * Hero — Figma:
 *   Desktop: "Header / 1 /" node 157229:39067 — h-[460px], p-[64px]
 *   Mobile:  node 157229:39266 — h-[400px], px-[20px] py-[64px]
 */
function CompetitionHero() {
  return (
    <section className="relative w-full h-[400px] md:h-[460px] overflow-hidden flex items-center">
      <Image
        src="https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        aria-hidden="true"
        priority
      />
      <div className="absolute inset-0 bg-af-dark/70" />
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-16">
        <div className="flex flex-col gap-[20px] md:gap-[24px] max-w-full md:max-w-[550px]">
          {/* Supertitle — 18px mobile / 24px desktop */}
          <p className="font-heading font-bold text-[18px] md:text-[24px] leading-[1.5] text-white">
            Secțiuni competiționale
          </p>
          {/* Main title — 36px mobile / 70px desktop */}
          <h1 className="font-heading font-bold text-[36px] md:text-[70px] leading-[1.2] text-white">
            O lume, cinci perspective
          </h1>
          {/* Description — 16px mobile / 18px desktop */}
          <p className="font-body text-[16px] md:text-[18px] leading-[1.5] text-white">
            De la cineaști consacrați la voci emergente, de la realitatea locală
            la perspective globale — selecția competițională Astra reunește cele
            mai relevante documentare ale momentului.
          </p>
        </div>
      </div>
    </section>
  );
}

const SLUG_TO_TAB: Record<string, string> = {
  "romania":   "Competiția România",
  "est":       "Competiția Central și Est-Europeană",
  "voci":      "Voci emergente",
  "docschool": "DocSchool",
  "docshort":  "DocShort",
};

export default async function CompetitionPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const initialTab = (tab && SLUG_TO_TAB[tab.toLowerCase()]) ?? "toate";

  // Fetch all sections in parallel — regular films + package sections
  const [competitionFilms, docschoolPackages, docshortPackages] = await Promise.all([
    getMultiSectionListItemsWithSection([
      SECTION_IDS.ROMANIA,
      SECTION_IDS.EASTERN_EU,
      SECTION_IDS.NEW_VOICES,
    ]),
    getPackageListItemsWithSection(
      SECTION_IDS.DOCSCHOOL,
      "DocSchool",
      "/festival/program/docschool",
    ),
    getPackageListItemsWithSection(
      SECTION_IDS.DOCSHORT,
      "DocShort",
      "/festival/program/docshort",
    ),
  ]);

  const films = [...competitionFilms, ...docschoolPackages, ...docshortPackages];

  return (
    <>
      <CompetitionHero />
      <CompetitionFiltersClient films={films} initialTab={initialTab} />
    </>
  );
}
