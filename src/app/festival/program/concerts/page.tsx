/**
 * Concerte — Server Component
 * Figma: AFF-Concerte-desktop (157229:36809)
 */

import Image from "next/image";
import { PageWrapper, Container } from "@/components/layout";
import { EventCard } from "@/components/cards";
import { TicketsCTASection, ProgramCalendarBar } from "@/components/sections";
import { getConcertEvents } from "@/app/festival/program/data";

export const revalidate = 300;

export default async function ConcertsPage() {
  const concerts = await getConcertEvents().catch(() => []);

  return (
    <PageWrapper brand="aff">

      {/* ── Hero ── */}
      <section className="relative w-full h-[280px] md:h-[460px] overflow-hidden flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=80"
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
              Concerte
            </h1>
            <p className="font-body text-[14px] md:text-[18px] leading-[1.5] text-white">
              Muzică live și performanțe artistice care completează atmosfera Astra Film Festival în serile de toamnă sibiene.
            </p>
          </div>
        </div>
      </section>

      {/* ── Grid concerte ── */}
      <section className="bg-white">
        <Container className="py-10 md:py-16">
          {concerts.length === 0 ? (
            <p className="font-body text-[16px] text-af-dark/50 py-8">
              Concertele vor fi anunțate în curând.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {concerts.map(concert => (
                <EventCard
                  key={concert.id}
                  slug={concert.slug}
                  title={concert.title}
                  date={concert.date}
                  time={concert.time}
                  endTime={concert.endTime}
                  venue={concert.venue}
                  description={concert.description}
                  imageUrl={concert.imageUrl}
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
