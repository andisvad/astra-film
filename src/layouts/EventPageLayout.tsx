import Image from "next/image";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { RecommendationsSection } from "@/components/sections";
import type { Event } from "@/lib/types";

interface EventPageLayoutProps {
  event: Event;
  children?: React.ReactNode;
  relatedFilms?: Array<{
    slug: string;
    title: string;
    subtitle?: string;
    posterUrl: string;
  }>;
}

/**
 * EventPageLayout — Figma: AFF-eventpage-expo / AFF-eventpage-concert
 *
 * Structure:
 * 1. Navbar
 * 2. Breadcrumbs
 * 3. Event hero (full-width image + title + details)
 * 4. {children} — event-specific content
 * 5. Recommendations
 * 6. Footer
 */
export function EventPageLayout({
  event,
  children,
  relatedFilms = [],
}: EventPageLayoutProps) {
  return (
    <PageWrapper
      brand="aff"
      navLinks={[
        { label: "Program", href: "/festival/program" },
        { label: "Calendar", href: "/festival/program/calendar" },
      ]}
    >
      <Breadcrumbs
        items={[
          { label: "Acasa", href: "/" },
          { label: "Festival", href: "/festival" },
          { label: event.type === "exhibition" ? "Expozitii" : "Concerte", href: `/festival/program/${event.type === "exhibition" ? "exhibitions" : "concerts"}` },
          { label: event.title },
        ]}
      />

      {/* Event hero */}
      <section className="bg-white">
        <Container className="pt-5 pb-10 md:pb-16">
          {/* Hero image */}
          <div className="relative w-full aspect-[16/9] md:aspect-[1440/755] overflow-hidden bg-af-light-gray mb-8 md:mb-12">
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>

          {/* Event details */}
          <div className="flex flex-col gap-6 max-w-[800px]">
            <h1 className="font-heading font-bold text-[36px] md:text-[60px] leading-[1.2] text-af-dark">
              {event.title}
            </h1>

            <div className="flex flex-wrap gap-4 text-body text-af-dark">
              <span className="font-semibold">{event.date}</span>
              <span>|</span>
              <span>{event.time}</span>
              <span>|</span>
              <span>{event.venue}</span>
            </div>

            <p className="text-body-lg text-af-dark">{event.description}</p>

            {/* Event tags */}
            {event.tags.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {event.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center h-[28px] px-6 py-3 bg-aff-red text-[14px] font-body font-semibold text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Event-specific content slot */}
      {children}

      {relatedFilms.length > 0 && (
        <RecommendationsSection
          title="Recomandari"
          linkText="Vezi toate evenimentele"
          linkHref="/festival/program"
          films={relatedFilms}
        />
      )}
    </PageWrapper>
  );
}
