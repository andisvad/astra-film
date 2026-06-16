"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TabSelector } from "@/components/ui";
import type { TabItem } from "@/components/ui";
import { FilmGridSection, ProgramCalendarBar, TicketsCTASection } from "@/components/sections";
import type { ListItemWithSection } from "@/app/festival/program/data";
import { ROUTES } from "@/lib/constants";

/**
 * Base tab definitions — counts are injected at runtime from the films prop.
 *
 * "Toate" is intentionally first (UX: the default/reset state should be the
 * first item users see, not the last).
 *
 * DocSchool and DocShort navigate to their own dedicated package pages, so
 * they use `href` instead of filtering.  The → arrow in TabSelector makes
 * this distinction visually clear.
 *
 * Descriptions appear on mobile (below accordion trigger) and on desktop
 * (below the tab bar) when a specific section is active.
 *
 * Figma: AFF-Sect_competitionale-desktop (157229:39064)
 *        AFF-Sect_competitionale-mobile  (157229:39264)
 */
const BASE_TABS: TabItem[] = [
  {
    label: "Toate",
    value: "toate",
    color: "#231F20",
  },
  {
    label: "Competiția România",
    value: "Competiția România",
    color: "#D22729",
    description:
      "Competiția România reunește documentare realizate de cineaști români care explorează realitatea din unghiuri personale și stiluri cinematografice diverse. De la povești intime la observații sociale de amploare, selecția reflectă vitalitatea și curajul documentarului românesc, oferind publicului o privire complexă asupra lumii de azi prin ochii autorilor săi.",
  },
  {
    label: "Competiția Central și Est-Europeană",
    value: "Competiția Central și Est-Europeană",
    color: "#1E90FF",
    description:
      "Competiția Central și Est-Europeană prezintă documentare din regiunea care a traversat în ultimele decenii transformări profunde. Filme care explorează identitatea, memoria colectivă și prezentul în continuă schimbare al națiunilor din Europa Centrală și de Est.",
  },
  {
    label: "Voci emergente",
    value: "Voci emergente",
    color: "#FF9819",
    description:
      "Voci emergente aduce în prim-plan regizori la debut sau la primele lor lungmetraje documentare. Selecția celebrează îndrăzneala estetică, privirea proaspătă și curajul narativ al noii generații de cineaști documentariști.",
  },
  {
    label: "DocSchool",
    value: "DocSchool",
    color: "#A31A1C",
    description:
      "DocSchool prezintă programe de scurtmetraje documentare dedicate publicului tânăr și mediului educațional. Fiecare pachet reunește filme atent selecționate pentru a stimula curiozitatea, empatia și gândirea critică în rândul generațiilor viitoare.",
  },
  {
    label: "DocShort",
    value: "DocShort",
    color: "#565252",
    description:
      "DocShort aduce în față cele mai bune scurtmetraje documentare internaționale. Programe compacte, idei mari — o selecție care demonstrează că formatul scurt nu limitează profunzimea.",
  },
];

interface Props {
  films: ListItemWithSection[];
  initialTab?: string;
}

/**
 * Client component that owns tab selection state and drives film filtering.
 * The server passes all competition films (with sectionName); we filter locally.
 * initialTab comes from ?tab= URL param (resolved server-side).
 */
export function CompetitionFiltersClient({ films, initialTab = "toate" }: Props) {
  const [activeTab, setActiveTab] = useState(initialTab);

  /* ── Compute per-section film counts from the films array ─── */
  const sectionCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const f of films) {
      c[f.sectionName] = (c[f.sectionName] ?? 0) + 1;
    }
    return c;
  }, [films]);

  /* ── Inject counts into tabs ─────────────────────────────── */
  const tabs = useMemo(
    () =>
      BASE_TABS.map((tab) => ({
        ...tab,
        count: tab.href
          ? undefined // navigation tabs don't show counts
          : tab.value === "toate"
            ? films.length
            : (sectionCounts[tab.value] ?? 0),
      })),
    [films, sectionCounts],
  );

  /* ── Filter films by active tab ──────────────────────────── */
  const filtered =
    activeTab === "toate"
      ? films
      : films.filter((f) => f.sectionName === activeTab);

  return (
    <>
      {/* ── Tab selector ──────────────────────────────────────── */}
      {/* pt-[30px] mobile / pt-[64px] desktop — breathing room from hero */}
      <TabSelector
        tabs={tabs}
        value={activeTab}
        onChange={setActiveTab}
        className="pt-[10px] md:pt-[40px] lg:pt-[64px]"
      />

      {/* ── Film grid + pagination ─────────────────────────────── */}
      <FilmGridSection
        films={filtered}
        filmsPerPage={12}
        basePath="/festival/film"
      />

      {/* ── "Vezi tot programul" bar ───────────────────────────── */}
      <div className="bg-white px-5 md:px-16 pb-8 md:pb-16">
        <div className="max-w-[1440px] mx-auto">
          <ProgramCalendarBar />
        </div>
      </div>

      {/* ── "Ia-ți abonament" CTA section ──────────────────────── */}
      <TicketsCTASection />
    </>
  );
}
