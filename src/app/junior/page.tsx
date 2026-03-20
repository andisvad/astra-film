"use client";

import Image from "next/image";
import Link from "next/link";
import { PageWrapper, Container } from "@/components/layout";
import { SectionTitle, Button, ArrowActionIcon } from "@/components/ui";
import { FilmCard, NewsCard } from "@/components/cards";
import { GallerySection } from "@/components/sections";
import { LogoAFJ } from "@/components/brand";
import { MOCK_NEWS, MOCK_GALLERY, MOCK_FILMS } from "@/lib/api/mock-data";

/**
 * AFJ Junior landing page — Figma: AFJ-desktop (1440x3810) / AFJ-mobile (375x5347)
 *
 * Structure:
 * 1. Navbar (with AFJ branding context)
 * 2. Hero — orange card with AFJ logo + dates + image
 * 3. Discover section — program highlights
 * 4. Film selection preview
 * 5. Blog section
 * 6. Gallery
 * 7. Footer
 */
export default function JuniorPage() {
  return (
    <PageWrapper
      brand="afj"
      navLinks={[
        { label: "Program", href: "/junior/program/calendar" },
        { label: "Bilete", href: "/junior/tickets" },
      ]}
    >
      {/* ═══ Hero ═══ */}
      <section className="bg-white">
        <Container className="py-8 md:py-16">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 md:gap-8">
            {/* AFJ Hero card — orange */}
            <Link
              href="/junior/program/calendar"
              className="group bg-afj-orange flex flex-col overflow-hidden"
            >
              <div className="flex flex-col gap-6 p-6 md:p-12 justify-center">
                <LogoAFJ width={188} height={74} className="hidden md:block" />
                <LogoAFJ width={120} height={47} className="block md:hidden" />
                <div className="flex flex-col gap-6">
                  <p className="text-h1 text-af-dark">21-25 OCT 2025</p>
                  <div className="text-body text-white">
                    <p>Lumea e mare.</p>
                    <p>Hai sa o vedem pe ecran.</p>
                  </div>
                  <ArrowActionIcon className="text-af-dark" />
                </div>
              </div>
              <div className="relative w-full h-[200px] md:h-[340px] overflow-hidden">
                <Image
                  src="/images/placeholders/hero-junior.jpg"
                  alt="Astra Film Junior 2025"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </Link>

            {/* Right column — discover cards */}
            <div className="flex flex-col gap-6 md:gap-8">
              <Link
                href="/junior/astra-dome"
                className="group bg-af-dark p-6 md:p-12 flex flex-col gap-4 text-white flex-1 hover:bg-[#3a3637] transition-colors"
              >
                <h3 className="text-h2 text-white">Astra Dome</h3>
                <p className="text-body text-white/80">
                  Proiectii imersive sub cupola. O experienta unica pentru toata familia.
                </p>
                <ArrowActionIcon className="text-white mt-auto" />
              </Link>

              <Link
                href="/junior/program/calendar"
                className="group border-[1.5px] border-af-dark p-6 md:p-12 flex flex-col gap-4 flex-1 hover:bg-af-light-gray transition-colors"
              >
                <h3 className="text-h2 text-af-dark">Program complet</h3>
                <p className="text-body text-af-dark">
                  Filme, ateliere, spectacole si activitati interactive pentru copii si tineri.
                </p>
                <ArrowActionIcon className="text-af-dark mt-auto" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ Film selection ═══ */}
      <section className="bg-white">
        <Container className="pt-5 pb-16 flex flex-col gap-9">
          <SectionTitle
            title="Selectie filme"
            linkText="Vezi toate filmele"
            linkHref="/junior/program/calendar"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {MOCK_FILMS.slice(0, 4).map((film) => (
              <FilmCard
                key={film.slug}
                slug={film.slug}
                title={film.title}
                subtitle={film.subtitle}
                posterUrl={film.posterUrl}
                basePath="/junior/film"
              />
            ))}
          </div>
        </Container>
      </section>

      {/* ═══ News ═══ */}
      <section className="bg-white">
        <Container className="pt-5 pb-16 flex flex-col gap-9">
          <SectionTitle title="Stiri" linkText="Vezi toate stirile" linkHref="/festival/news" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {MOCK_NEWS.slice(0, 2).map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </Container>
      </section>

      {/* ═══ Gallery ═══ */}
      <GallerySection
        title="Media"
        linkText="Vezi galeria"
        linkHref="/festival/media"
        images={MOCK_GALLERY}
      />
    </PageWrapper>
  );
}
