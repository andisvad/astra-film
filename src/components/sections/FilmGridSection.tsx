"use client";

import { cn } from "@/lib/utils";
import { FilmCard } from "@/components/cards";
import { Pagination } from "@/components/navigation";
import { Container } from "@/components/layout";
import { useState } from "react";

interface FilmItem {
  slug: string;
  title: string;
  subtitle?: string;
  posterUrl: string;
}

interface FilmGridSectionProps {
  title: string;
  films: FilmItem[];
  filmsPerPage?: number;
  className?: string;
  basePath?: string;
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
}: FilmGridSectionProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(films.length / filmsPerPage);
  const startIndex = (currentPage - 1) * filmsPerPage;
  const visibleFilms = films.slice(startIndex, startIndex + filmsPerPage);

  return (
    <section className={cn("bg-white", className)}>
      <Container className="pt-5 pb-16 flex flex-col gap-10">
        {/* Title */}
        <h2 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark">
          {title}
        </h2>

        {/* Film grid — 4 columns desktop, 2 mobile */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {visibleFilms.map((film) => (
            <FilmCard
              key={film.slug}
              slug={film.slug}
              title={film.title}
              subtitle={film.subtitle}
              posterUrl={film.posterUrl}
              basePath={basePath}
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
