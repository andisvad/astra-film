"use client";

import Image from "next/image";
import Link from "next/link";
import { PageWrapper, Container } from "@/components/layout";
import { SectionTitle, ArrowActionIcon } from "@/components/ui";
import { NewsBlogSection, GallerySection } from "@/components/sections";
import { MOCK_NEWS, MOCK_GALLERY, MOCK_DISCOVER_CARDS } from "@/lib/api/mock-data";

/**
 * Festival LP — UI-LP-AFF-desktop-prefestival (1440×3409) / mobile (375×4448)
 *
 * Figma structure:
 * 1. Navbar
 * 2. Hero carousel (full-width image with content overlay)
 * 3. Discover section — mixed card layout
 * 4. Blog / Știri section
 * 5. Gallery / Media section
 * 6. Footer
 */
export default function FestivalPage() {
  return (
    <PageWrapper
      brand="aff"
      navLinks={[
        { label: "Câștigători 2024", href: "/festival/awards" },
        { label: "Edițiile trecute", href: "/festival/archive" },
      ]}
    >
      {/* ═══ Hero Carousel ═══ */}
      <section className="relative w-full h-[400px] md:h-[729px] bg-af-dark overflow-hidden">
        <Image
          src="/images/placeholders/hero-festival-lp.jpg"
          alt="Astra Film Festival 2025"
          fill
          className="object-cover opacity-70"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <Container className="relative z-10 flex flex-col justify-end h-full pb-12 md:pb-20">
          <h1 className="text-h1 md:text-[56px] text-white max-w-[600px] mb-4">
            Astra Film Festival 2025
          </h1>
          <p className="text-body-lg text-white/80 max-w-[500px] mb-6">
            19-26 Octombrie, Sibiu. Documentare care schimbă perspective.
          </p>
          <ArrowActionIcon className="text-white" />
        </Container>
      </section>

      {/* ═══ Discover Section ═══ */}
      <section className="bg-white">
        <Container className="py-10 md:py-16">
          {/* Call-to-action banner */}
          <Link
            href="/festival/tickets"
            className="group flex items-center justify-between w-full bg-af-light-gray p-6 md:p-12 md:px-12 mb-10 hover:bg-[#eae8e8] transition-colors"
          >
            <span className="font-heading font-bold text-[18px] md:text-[24px] text-af-dark">
              Biletele pentru Astra Film Festival 2025 sunt disponibile acum. Cumpără bilete →
            </span>
            <ArrowActionIcon className="text-af-dark shrink-0 hidden md:block" />
          </Link>

          {/* Section title */}
          <SectionTitle title="Descoperă" className="mb-8" />

          {/* Discover cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Large feature card — spans left column */}
            <div className="bg-white border-[1.5px] border-af-dark p-6 md:p-12 flex flex-col gap-6">
              <h3 className="text-h1 text-af-dark">
                {MOCK_DISCOVER_CARDS[0].title}
              </h3>
              <p className="text-body text-af-dark">
                {MOCK_DISCOVER_CARDS[0].description}
              </p>
              <ArrowActionIcon className="text-af-dark mt-auto" />
            </div>

            {/* Right column — 2 stacked cards */}
            <div className="flex flex-col gap-6 md:gap-8">
              {MOCK_DISCOVER_CARDS.slice(1).map((card) => (
                <Link
                  key={card.id}
                  href={card.linkHref}
                  className="group bg-white border-[1.5px] border-af-dark p-6 md:p-12 flex flex-col gap-4 hover:bg-af-light-gray transition-colors"
                >
                  <h3 className="font-heading font-bold text-[24px] md:text-[30px] leading-[1.2] text-af-dark">
                    {card.title}
                  </h3>
                  <p className="text-body text-af-dark">{card.description}</p>
                  <ArrowActionIcon className="text-af-dark mt-2" />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ Blog / Știri ═══ */}
      <NewsBlogSection
        title="Știri"
        linkText="Vezi toate știrile"
        linkHref="/festival/news"
        articles={MOCK_NEWS}
      />

      {/* ═══ Gallery / Media ═══ */}
      <GallerySection
        title="Media"
        linkText="Vezi galeria"
        linkHref="/festival/media"
        images={MOCK_GALLERY}
      />
    </PageWrapper>
  );
}
