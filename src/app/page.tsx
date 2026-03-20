"use client";

import { PageWrapper } from "@/components/layout";
import { HeroSection, NewsBlogSection, GallerySection } from "@/components/sections";
import { MOCK_NEWS, MOCK_GALLERY } from "@/lib/api/mock-data";

/**
 * Homepage — UI-HP-desktop-prefestival (1440×2795) / UI-HP-mobile-prefestival (375×3955)
 *
 * Figma structure:
 * 1. Navbar (sticky — handled by PageWrapper)
 * 2. Hero section — asymmetric card grid (AFF + AFJ + Volunteer)
 * 3. Blog / Știri section — 2-column news cards
 * 4. Gallery / Media section — horizontal scroll
 * 5. Footer (handled by PageWrapper)
 */
export default function HomePage() {
  return (
    <PageWrapper brand="af">
      {/* Hero — asymmetric card grid */}
      <HeroSection />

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
