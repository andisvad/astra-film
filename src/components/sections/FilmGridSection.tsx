"use client";

import { cn } from "@/lib/utils";
import { FilmCard } from "@/components/cards";
import { Pagination } from "@/components/navigation";
import { Container } from "@/components/layout";
import { useState, useEffect } from "react";

interface FilmItem {
  slug: string;
  title: string;
  subtitle?: string;
  posterUrl: string;
  /** Full link override — see FilmCard `href` prop */
  href?: string;
  /** Eventival section data — used by FilmBadges */
  filmSections?: Array<{ id: number; name: string; color: string; slug: string }>;
  /** Film tags — used by FilmBadges */
  tags?: string[];
}

interface FilmGridSectionProps {
  /** Section heading. Omit or pass empty string to hide the title row. */
  title?: string;
  films: FilmItem[];
  filmsPerPage?: number;
  className?: string;
  basePath?: string;
  /** Show section/award badges on each card. Off by default — only enable on programme/event pages. */
  showBadges?: boolean;
}

/**
 * FilmGridSection — Figma: Event / 31 / film grid (node 153472:9775)
 *
 * Desktop: 4-column grid, 301×465 cards (poster 301×401 + 48px text area), 36px gap
 * Pagination row below: page numbers 30px bold
 *
 * Mobile: 2-column grid, 158×283 cards (poster 158×211 + text), 20px gap
 */
export function FilmGridSection({
  title,
  films,
  filmsPerPage = 12,
  className,
  basePath = "/festival/film",
  showBadges = false,
}: FilmGridSectionProps) {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 whenever the films array changes (e.g. after tab filter)
  useEffect(() => {
    setCurrentPage(1);
  }, [films]);

  const totalPages = Math.ceil(films.length / filmsPerPage);
  const startIndex = (currentPage - 1) * filmsPerPage;
  const visibleFilms = films.slice(startIndex, startIndex + filmsPerPage);

  return (
    <section className={cn("bg-white", className)}>
      <Container className="pt-6 md:pt-[34px] pb-16 flex flex-col gap-8 md:gap-10">
        {/* Title — hidden when not provided */}
        {title && (
          <h2 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark">
            {title}
          </h2>
        )}

        {/* Film grid — 2 mobile / 3 tablet / 4 desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-[36px]">
          {visibleFilms.map((film) => (
            <FilmCard
              key={film.slug}
              slug={film.slug}
              title={film.title}
              subtitle={film.subtitle}
              posterUrl={film.posterUrl}
              basePath={basePath}
              href={film.href}
              filmSections={film.filmSections}
              tags={film.tags}
              showBadges={showBadges}
            />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </Container>
    </section>
  );
}
