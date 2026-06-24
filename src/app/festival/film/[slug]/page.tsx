/**
 * Film detail page — AFF-filmpage-Q&A-desktop (Figma 157229:35750)
 * Server Component — fetch date reale din Eventival.
 *
 * Sections:
 *  1. Breadcrumbs
 *  2. Movie title (poster + title + tagline + synopsis + section tags)
 *  3. Proiecții (two-column, screening cards)
 *  4. Despre film (two-column: heading | synopsis + metadata list) + video placeholder
 *  5. Pe aceeași temă (4-col)
 *  6. Din aceeași secțiune competițională (4-col)
 */

import { notFound } from "next/navigation";
import Link from "next/link";
import { getFilmDetailData } from "@/app/festival/program/data";
import { getFilms } from "@/lib/eventival";
import { slugify } from "@/lib/utils";
import { MovieTitleSection } from "@/components/sections/MovieTitleSection";
import { ScreeningsSection } from "@/components/sections/ScreeningsSection";
import { TrailerEmbed } from "@/components/ui/TrailerEmbed";
import { LinkArrow } from "@/components/ui/LinkArrow";
import type { Film } from "@/lib/types";

export const revalidate = 300;

export async function generateStaticParams() {
  try {
    const films = await getFilms({ hasScreening: true, skipCustomForms: true, maxResult: 200 });
    return films.map(f => {
      const title = f.title_local || f.title_english || f.title_original;
      return { slug: slugify(`${title}-${f.id}`) };
    });
  } catch {
    return [];
  }
}

/* ── Metadata list helper ─────────────────────────────────── */

interface MetaRow {
  label: string;
  value: string;
  isLink?: boolean;
  href?: string;
}

function buildMetadata(film: Film): MetaRow[] {
  const rows: MetaRow[] = [];
  if (film.producers)         rows.push({ label: "Producător", value: film.producers });
  if (film.productionCompany) rows.push({ label: "Casa de producție", value: film.productionCompany });
  if (film.editor)            rows.push({ label: "Editor", value: film.editor });
  if (film.sound)             rows.push({ label: "Sunet", value: film.sound });
  if (film.cinematography)    rows.push({ label: "Imagine", value: film.cinematography });
  if (film.pressKitUrl) {
    rows.push({ label: "Press Kit", value: "Descarcă", isLink: true, href: film.pressKitUrl });
  }
  return rows;
}

/* ── Related films grid ───────────────────────────────────── */

function RelatedGrid({
  title,
  href,
  films,
}: {
  title: string;
  href: string;
  films: Array<{ slug: string; title: string; subtitle?: string; posterUrl: string }>;
}) {
  if (films.length === 0) return null;
  return (
    <section className="max-w-[1440px] mx-auto flex flex-col gap-6 md:gap-8 pb-10 md:pb-16 pt-5 px-5 md:px-16">
      <div className="flex flex-wrap gap-4 md:gap-8 items-center">
        <h2 className="text-[24px] md:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.4] text-[#231F20]">
          {title}
        </h2>
        <LinkArrow href={href} size="sm" className="text-af-dark">
          Vezi toate filmele
        </LinkArrow>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-9">
        {films.slice(0, 4).map(film => (
          <Link
            key={film.slug}
            href={`/festival/film/${film.slug}`}
            className="group flex flex-col gap-3 md:gap-4"
          >
            <div className="relative w-full aspect-[3/4] bg-[#F4F2F2] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={film.posterUrl}
                alt={film.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div>
              <p className="text-[16px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20] group-hover:text-[#D22729] transition-colors">
                {film.title}
              </p>
              {film.subtitle && (
                <p className="text-[12px] md:text-[14px] font-['Barlow'] text-[#231F20] leading-[1.5] mt-1">
                  {film.subtitle}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ── Page ─────────────────────────────────────────────────── */

export default async function FilmPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getFilmDetailData(slug);
  if (!data) notFound();

  const { film, relatedFilms, associatedDocTalk, associatedPackage } = data;
  const metadata = buildMetadata(film);

  return (
    <main className="min-h-screen bg-white">

      {/* ── Breadcrumbs ──────────────────────────────────────── */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 pt-8 md:pt-[60px]">
        <nav className="text-[12px] font-['Barlow'] text-[#231F20] flex flex-wrap gap-1">
          <Link href="/" className="hover:underline">AFF</Link>
          <span className="mx-1">{">"}</span>
          <Link href="/festival/program" className="hover:underline">Program</Link>
          <span className="mx-1">{">"}</span>
          <span>{film.title}</span>
        </nav>
      </div>

      {/* ── Movie title (+ "Parte din DocTalk/DocSchool/DocShort" dacă există) ──────── */}
      <MovieTitleSection film={film} associatedDocTalk={associatedDocTalk} associatedPackage={associatedPackage} />

      {/* ── Proiecții ─────────────────────────────────────────── */}
      {film.screenings.length > 0 && (
        <ScreeningsSection
          screenings={film.screenings}
          associatedDocTalk={associatedDocTalk}
        />
      )}

      {/* ── Despre film ───────────────────────────────────────── */}
      {(film.synopsis || metadata.length > 0) && (
        <section className="max-w-[1440px] mx-auto flex flex-col gap-10 lg:gap-20 pb-10 md:pb-16 pt-5 px-5 md:px-16">
          {/* Two-column: heading | synopsis + metadata */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-start">
            <div className="min-w-0 lg:w-[338px] lg:shrink-0">
              <h2 className="text-[24px] lg:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-none text-[#231F20]">
                Despre film
              </h2>
            </div>
            <div className="flex flex-col gap-10 lg:gap-16 w-full lg:flex-1 min-w-0">
              {film.synopsis && (
                <p className="text-[16px] md:text-[18px] font-['Barlow'] leading-[1.6] text-[#231F20]">
                  {film.synopsis}
                </p>
              )}
              {metadata.length > 0 && (
                <div className="border-b border-[#231F20] w-full">
                  {metadata.map((row, i) => (
                    <div
                      key={i}
                      className="border-t border-[#231F20] flex items-center justify-between py-5 gap-4"
                    >
                      <span className="text-[16px] font-['Barlow'] leading-[1.4] text-[#231F20] flex-shrink-0">
                        {row.label}
                      </span>
                      {row.isLink && row.href ? (
                        <a
                          href={row.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[16px] font-['Barlow'] leading-[1.5] text-[#231F20] underline text-right"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <span className="text-[16px] font-bold font-['Barlow'] leading-[1.5] text-[#231F20] text-right">
                          {row.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Trailer */}
          {film.trailerUrl && (
            <TrailerEmbed url={film.trailerUrl} title={`Trailer — ${film.title}`} />
          )}
        </section>
      )}

      {/* ── Pe aceeași temă ───────────────────────────────────── */}
      <RelatedGrid
        title="Pe aceeași temă"
        href="/festival/program"
        films={relatedFilms}
      />

      {/* ── Din aceeași secțiune ──────────────────────────────── */}
      {relatedFilms.length > 0 && (
        <RelatedGrid
          title="Din aceeași secțiune competițională"
          href={film.section ? `/festival/program/${film.section.toLowerCase().replace(/\s+/g, "-")}` : "/festival/program"}
          films={relatedFilms}
        />
      )}

    </main>
  );
}
