import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout";
import type { Film } from "@/lib/types";

interface MovieTitleSectionProps {
  film: Film;
  className?: string;
}

/**
 * MovieTitleSection — Figma: Movie title (node 157229:35754)
 *
 * Desktop: 64px padding, 80px gap between poster and content
 * - Poster: 480×640 (3:4 aspect)
 * - Title: Barlow Semi Condensed Bold 60px
 * - Meta: Barlow Bold 16px (director / country / year / duration)
 * - Synopsis: Barlow Regular 18px
 * - Section tags: colored pill badges (red #D22729, orange #FF9819)
 *
 * Mobile: stacked — poster full-width, then text below
 */
export function MovieTitleSection({ film, className }: MovieTitleSectionProps) {
  return (
    <section className={cn("bg-white", className)}>
      <Container className="pt-5 pb-16 flex flex-col md:flex-row gap-10 md:gap-20 items-start">
        {/* Poster — 480×640 desktop, full-width mobile */}
        <div className="relative w-full md:w-[480px] shrink-0 aspect-[3/4] overflow-hidden bg-af-light-gray">
          <Image
            src={film.posterUrl}
            alt={film.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 480px"
            priority
          />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-8 flex-1">
          {/* Title block */}
          <div className="flex flex-col gap-6">
            <h1 className="font-heading font-bold text-[36px] md:text-[60px] leading-[1.2] text-af-dark">
              {film.title}
            </h1>

            {/* Meta line: director / country / year / duration */}
            <p className="font-body font-bold text-[16px] leading-[1.5] text-af-dark">
              {film.director} / {film.country} / {film.year} / {film.duration} min
            </p>

            {/* Synopsis */}
            <p className="text-body-lg text-af-dark max-w-[752px]">
              {film.synopsis}
            </p>
          </div>

          {/* Section tags */}
          {film.tags.length > 0 && (
            <div className="flex flex-wrap gap-[14px]">
              {film.tags.map((tag, i) => (
                <Link
                  key={tag}
                  href={`/festival/program/thematic/${tag.toLowerCase().replace(/\s+/g, "-")}`}
                  className={cn(
                    "inline-flex items-center justify-center h-[28px] px-6 py-3 text-[14px] font-body font-semibold text-white whitespace-nowrap overflow-hidden hover:opacity-90 transition-opacity",
                    i % 2 === 0 ? "bg-aff-red" : "bg-afj-orange"
                  )}
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
