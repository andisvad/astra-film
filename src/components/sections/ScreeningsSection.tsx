import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { Container } from "@/components/layout";
import type { Screening } from "@/lib/types";

interface ScreeningsSectionProps {
  screenings: Screening[];
  className?: string;
}

/**
 * ScreeningsSection — Figma: Screenings block inside film pages
 *
 * Each screening row: date + time + venue + format + buy button
 * Separated by thin dividers.
 */
export function ScreeningsSection({ screenings, className }: ScreeningsSectionProps) {
  if (screenings.length === 0) return null;

  return (
    <section className={cn("bg-white", className)}>
      <Container className="py-10 md:py-16">
        <h2 className="text-h1 text-af-dark mb-8">Proiecții</h2>

        <div className="flex flex-col divide-y divide-af-dark/10">
          {screenings.map((screening) => (
            <div
              key={screening.id}
              className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-5"
            >
              {/* Date & time */}
              <div className="flex items-baseline gap-3 md:w-[200px] shrink-0">
                <span className="font-heading font-bold text-[20px] md:text-[24px] text-af-dark">
                  {screening.date}
                </span>
                <span className="font-body font-semibold text-[16px] text-af-dark">
                  {screening.time}
                </span>
              </div>

              {/* Venue */}
              <div className="flex-1">
                <span className="font-body text-[16px] text-af-dark">
                  {screening.venue}
                </span>
                {screening.format && (
                  <span className="ml-2 font-body text-[14px] text-af-dark/60">
                    ({screening.format})
                  </span>
                )}
              </div>

              {/* Action */}
              <div className="shrink-0">
                {screening.soldOut ? (
                  <span className="text-small text-af-dark/40">Sold out</span>
                ) : (
                  <Button variant="primary" size="sm" href={`/tickets/film-${screening.id}`}>
                    Cumpara bilet
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
