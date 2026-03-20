import { cn } from "@/lib/utils";
import { SectionTitle } from "@/components/ui";
import { FilmCard } from "@/components/cards";
import { Container } from "@/components/layout";

interface RecommendedFilm {
  slug: string;
  title: string;
  subtitle?: string;
  posterUrl: string;
}

interface RecommendationsSectionProps {
  title?: string;
  linkText?: string;
  linkHref?: string;
  films: RecommendedFilm[];
  className?: string;
}

/**
 * RecommendationsSection — Figma: Recomandari (node 157229:35903)
 *
 * Desktop: "Pe aceeași temă" title (48px) + "Vezi toate filmele" link
 * 4-column grid, poster 401px tall, 36px gap, 16px gap poster-to-text
 *
 * Mobile: 2-column grid, horizontal scroll optional
 */
export function RecommendationsSection({
  title = "Pe aceeasi tema",
  linkText = "Vezi toate filmele",
  linkHref = "/festival/program",
  films,
  className,
}: RecommendationsSectionProps) {
  if (films.length === 0) return null;

  return (
    <section className={cn("bg-white", className)}>
      <Container className="pt-5 pb-16 flex flex-col gap-8">
        <SectionTitle
          title={title}
          linkText={linkText}
          linkHref={linkHref}
        />

        {/* 4-column grid — 36px gap desktop, 16px mobile */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-9">
          {films.slice(0, 4).map((film) => (
            <FilmCard
              key={film.slug}
              slug={film.slug}
              title={film.title}
              subtitle={film.subtitle}
              posterUrl={film.posterUrl}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
