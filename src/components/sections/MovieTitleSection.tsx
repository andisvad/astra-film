import Image from "next/image";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout";
import { FilmBadges } from "@/components/ui/FilmBadges";
import { DocTalkBannerCard } from "./DocTalkBannerCard";
import { PackageBannerCard } from "./PackageBannerCard";
import type { Film } from "@/lib/types";

interface MovieTitleSectionProps {
  film: Film;
  className?: string;
  associatedDocTalk?: {
    slug: string;
    title: string;
    date: string;
    time: string;
    venue: string;
    posterUrl?: string;
  };
  associatedPackage?: {
    slug: string;
    title: string;
    section: "DocSchool" | "DocShort";
    packageUrl: string;
    posterUrl?: string;
    date?: string;
    time?: string;
    venue?: string;
  };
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
export function MovieTitleSection({ film, className, associatedDocTalk, associatedPackage }: MovieTitleSectionProps) {
  return (
    <section className={cn("bg-white", className)}>
      <Container className="pt-5 pb-16 flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
        {/* Poster — 480×640 desktop, full-width mobile/tablet */}
        <div className="relative w-full lg:w-[480px] shrink-0 aspect-[3/4] overflow-hidden bg-af-light-gray">
          <Image
            src={film.posterUrl}
            alt={film.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 480px"
            priority
          />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-8 flex-1 min-w-0">
          {/* Title block */}
          <div className="flex flex-col gap-6">
            <h1 className="font-heading font-bold text-[36px] lg:text-[60px] leading-[1.2] text-af-dark">
              {film.title}
            </h1>

            {/* Meta line: director / country / year / duration */}
            <p className="font-body font-bold text-[16px] leading-[1.5] text-af-dark">
              {film.director} / {film.country} / {film.year} / {film.duration} min
            </p>

            {/* Synopsis scurt (teaser) */}
            {(film.synopsisShort || film.synopsis) && (
              <p className="text-body-lg text-af-dark max-w-[752px]">
                {film.synopsisShort || film.synopsis}
              </p>
            )}
          </div>

          {/* Section + award badges — only relevant categories */}
          <FilmBadges film={film} />

          {/* "Parte din DocTalk" — afișat sub taguri, exact ca în Figma */}
          {associatedDocTalk && (
            <DocTalkBannerCard {...associatedDocTalk} />
          )}

          {/* "Parte din DocSchool / DocShort" — afișat când filmul e în pachet */}
          {associatedPackage && (
            <PackageBannerCard {...associatedPackage} />
          )}
        </div>
      </Container>
    </section>
  );
}
