"use client";

import { PageWrapper } from "@/components/layout";
import { HeroSection, NewsBlogSection, GallerySection } from "@/components/sections";
import { MOCK_NEWS, MOCK_GALLERY } from "@/lib/api/mock-data";
import { useFestival } from "@/context/FestivalContext";

/**
 * Homepage
 *
 * Figma frames:
 *   Pre-festival desktop: node 153472:7958  (1440×2795)
 *   Pre-festival mobile:  node 153472:7726  (375×3955)
 *   Festival-live desktop: node 157229:43584 (1440×2795)
 *   Festival-live mobile:  node 157229:43413 (375×3562)
 *
 * Phase is controlled globally via FestivalContext (toggle with the
 * floating PhaseSwitcher in the bottom-right corner).
 */

export default function HomePage() {
  const { phase } = useFestival();
  return (
    <PageWrapper brand="af">
      {/* Hero — asymmetric card grid, two variants */}
      <HeroSection variant={phase === "live" ? "festival-live" : "prefestival"} />

      {/* News / Știri — 2-column blog cards */}
      <NewsBlogSection
        title="Știri"
        linkText="Vezi toate știrile"
        linkHref="/festival/news"
        articles={MOCK_NEWS}
      />

      {/* Media Gallery — horizontal scroll */}
      <GallerySection
        title="Media"
        linkText="Vezi galeria"
        linkHref="/festival/media"
        images={MOCK_GALLERY}
      />
    </PageWrapper>
  );
}
