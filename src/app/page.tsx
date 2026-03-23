"use client";

import { PageWrapper } from "@/components/layout";
import { HeroSection, NewsBlogSection, GallerySection } from "@/components/sections";
import { MOCK_NEWS, MOCK_GALLERY } from "@/lib/api/mock-data";

/**
 * Homepage
 *
 * Figma frames:
 *   Pre-festival desktop: node 153472:7958  (1440×2795)
 *   Pre-festival mobile:  node 153472:7726  (375×3955)
 *   Festival-live desktop: node 157229:43584 (1440×2795)
 *   Festival-live mobile:  node 157229:43413 (375×3562)
 *
 * Toggle FESTIVAL_LIVE to switch between the two hero layouts.
 * In production this should come from a CMS flag or env variable.
 */

// Set to true during the festival (19–26 Oct 2025)
const FESTIVAL_LIVE = false;

export default function HomePage() {
  return (
    <PageWrapper brand="af">
      {/* Hero — asymmetric card grid, two variants */}
      <HeroSection variant={FESTIVAL_LIVE ? "festival-live" : "prefestival"} />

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
