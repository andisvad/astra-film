/**
 * Expoziții — Server Component
 * Figma: AFF-Expozitii-desktop (157229:36358)
 */

import Image from "next/image";
import { PageWrapper, Container } from "@/components/layout";
import { EventCard } from "@/components/cards";
import { TicketsCTASection, ProgramCalendarBar } from "@/components/sections";
import { getExhibitionEvents } from "@/app/festival/program/data";

export const revalidate = 300;

export default async function ExhibitionsPage() {
  const exhibitions = await getExhibitionEvents().catch(() => []);

  return (
    <PageWrapper brand="aff">

      {/* ── Hero ── */}
      <section className="relative w-full h-[280px] md:h-[460px] overflow-hidden flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1735605917461-4c1b77a6616f?w=1200&q=80"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          aria-hidden="true"
          priority
        />
        <div className="absolute inset-0 bg-af-dark/70" />
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-16">
          <div className="flex flex-col gap-[16px] md:gap-[24px] max-w-full md:max-w-[550px]">
            <p className="font-heading font-bold text-[16px] md:text-[24px] leading-[1.5] text-white">
              Program
            </p>
            <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-white">
              Expoziții
            </h1>
            <p className="font-body text-[14px] md:text-[18px] leading-[1.5] text-white">
              Instalații vizuale, fotografii de documentar și artă contemporană care prelungesc experiența filmului dincolo de ecran.
            </p>
          </div>
        </div>
      </section>

      {/* ── Grid expoziții ── */}
      <section className="bg-white">
        <Container className="py-10 md:py-16">
          {exhibitions.length === 0 ? (
            <p className="font-body text-[16px] text-af-dark/50 py-8">
              Expozițiile vor fi anunțate în curând.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {exhibitions.map(ex => (
                <EventCard
                  key={ex.id}
                  slug={ex.slug}
                  title={ex.title}
                  date={ex.date}
                  time={ex.time}
                  endTime={ex.endTime}
                  venue={ex.venue}
                  description={ex.description}
                  imageUrl={ex.imageUrl}
                />
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* ── Calendar bar ── */}
      <div className="bg-white pb-8 md:pb-16">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16">
          <ProgramCalendarBar />
        </div>
      </div>

      <TicketsCTASection />
    </PageWrapper>
  );
}
