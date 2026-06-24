/**
 * DocSchool — Pagina de detaliu pachet
 * Design: AFF-filmpage-docschool-desktop (Figma 157229:32606)
 * Responsive: mobile-first, breakpoint md (768px)
 *
 * Layout:
 *  - Poster pachet + titlu + descriere + tag "DocSchool"
 *  - "Proiecții pachet de filme": screening cards cu dată/oră/venue/Q&A/bilete
 *  - "Filme incluse în pachet": grilă 3-col
 */

import { notFound } from "next/navigation";
import Link from "next/link";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { getPackageDetail, getPackageListItems } from "@/app/festival/program/data";
import { getFilmPackages } from "@/lib/eventival";
import { SECTION_IDS } from "@/app/festival/data";

export const revalidate = 300;

export async function generateStaticParams() {
  const packages = await getFilmPackages({ sectionIds: [SECTION_IDS.DOCSCHOOL] });
  return packages.map(p => ({ slug: `pachet-${p.id}` }));
}

function formatDateShort(dateStr: string) {
  const d = new Date(`${dateStr}T12:00:00`);
  const day = d.getDate().toString().padStart(2, "0");
  const month = d.toLocaleDateString("ro-RO", { month: "short" }).toUpperCase();
  return `${day} ${month}`;
}

export default async function DocSchoolPackagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [data, allPackages] = await Promise.all([
    getPackageDetail(slug),
    getPackageListItems(SECTION_IDS.DOCSCHOOL),
  ]);
  if (!data) notFound();

  // Alte pachete (excludem curentul)
  const related = allPackages.filter(p => p.slug !== slug).slice(0, 4);

  // Coloane de filme: max 3 per rând
  const filmCols = Math.min(data.films.length, 3);

  return (
    <main className="min-h-screen bg-white">

      {/* ── Breadcrumbs ──────────────────────────────────────────── */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 pt-8 md:pt-[60px]">
        <nav className="text-[12px] font-['Barlow'] text-[#231F20] flex flex-wrap gap-1">
          <Link href="/" className="hover:underline">AFF</Link>
          <span className="mx-1">{">"}</span>
          <Link href="/festival/program" className="hover:underline">Program</Link>
          <span className="mx-1">{">"}</span>
          <Link href="/festival/program/docschool" className="hover:underline">DocSchool</Link>
          <span className="mx-1">{">"}</span>
          <span>{data.title}</span>
        </nav>
      </div>

      {/* ── Movie Title / Header ─────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto flex flex-col md:flex-row gap-8 md:gap-20 items-start md:items-center pb-10 md:pb-16 pt-5 px-5 md:px-16">
        {/* Package poster */}
        <div className="w-full md:flex-shrink-0 md:w-[480px] h-[300px] md:h-[640px] relative overflow-hidden bg-[#F4F2F2]">
          {data.posterUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={data.posterUrl}
              alt={data.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl md:text-4xl font-bold font-['Barlow_Semi_Condensed'] text-[#A31A1C]">
                DocSchool
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-6 md:gap-8 flex-1 max-w-full md:max-w-[752px]">
          <div>
            <h1 className="text-[28px] md:text-[60px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20] mb-4 md:mb-6">
              {data.title}
            </h1>
            <p className="text-[16px] md:text-[18px] font-['Barlow'] leading-[1.5] text-[#231F20]">
              {data.films.length} filme · {data.duration} min total
            </p>
          </div>
          {/* Section tag */}
          <div className="flex gap-3 items-center">
            <span className="bg-[#A31A1C] text-white text-[14px] font-semibold px-6 py-1">
              DocSchool
            </span>
          </div>
        </div>
      </section>

      {/* ── Proiecții pachet de filme ────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto flex flex-col md:flex-row gap-6 md:gap-12 items-start pb-10 md:pb-16 pt-5 px-5 md:px-16">
        {/* Heading */}
        <div className="flex-1 min-w-0">
          <h2 className="text-[24px] md:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20]">
            Proiecții pachet de filme
          </h2>
        </div>

        {/* Screening cards */}
        <div className="flex flex-col gap-5 md:gap-8 w-full md:w-[800px]">
          {data.screenings.length === 0 ? (
            <p className="text-gray-400">Nicio proiecție disponibilă momentan.</p>
          ) : (
            data.screenings.map((s, i) => (
              <div key={i} className="bg-[#F4F2F2] flex flex-col md:flex-row gap-4 md:gap-10 md:items-center p-5 md:p-8">
                {/* Date + venue */}
                <div className="flex flex-col justify-center w-full md:w-[210px]">
                  <p className="text-[18px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20]">
                    {formatDateShort(s.date)}, {s.time} - {s.endTime}
                  </p>
                  <p className="text-[14px] md:text-[16px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20] mt-1">
                    {s.venue}
                  </p>
                </div>

                {/* Vertical divider — desktop only */}
                <div className="hidden md:block self-stretch w-px bg-[#A31A1C] flex-shrink-0" />
                {/* Horizontal divider — mobile only */}
                <div className="md:hidden h-px w-full bg-[#A31A1C]" />

                {/* Title + Q&A info + ticket */}
                <div className="flex flex-1 gap-4 md:gap-6 items-center min-w-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] md:text-[16px] font-['Barlow'] leading-[1.2] text-[#231F20]">
                      {data.title}
                    </p>
                    {(s.presenters.length > 0 || s.guests.length > 0) && (
                      <>
                        <p className="text-[15px] md:text-[16px] font-['Barlow'] leading-[1.5] text-[#231F20] mt-1">Q&A</p>
                        <div className="text-[11px] font-['Barlow'] text-[#231F20] leading-[1.5]">
                          {s.presenters.length > 0 && (
                            <p>Prezintă: {s.presenters.join(", ")}</p>
                          )}
                          {s.guests.length > 0 && (
                            <p>Invitați: {s.guests.join(", ")}</p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                  {s.ticketsUrl && (
                    <a
                      href={s.ticketsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 bg-[#D22729] text-white text-[14px] md:text-[16px] font-semibold px-4 md:px-5 py-2 md:py-3 hover:bg-red-700 transition-colors whitespace-nowrap"
                    >
                      Cumpără Bilet
                    </a>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* ── Filme incluse în pachet ──────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto flex flex-col md:flex-row gap-8 md:gap-20 items-start pb-10 md:pb-16 pt-5 px-5 md:px-16">
        {/* Heading */}
        <div className="flex-1 min-w-0">
          <h2 className="text-[24px] md:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-none text-[#231F20] md:w-[338px]">
            Filme incluse în pachet
          </h2>
        </div>

        {/* Film grid — on mobile always 2 cols, desktop uses filmCols */}
        <div className="grid grid-cols-2 gap-4 w-full md:w-[800px] md:gap-6"
          style={{ gridTemplateColumns: undefined }}
        >
          {data.films.map(film => (
            <Link
              key={film.id}
              href={`/festival/film/${film.slug}`}
              className="group flex flex-col gap-3 md:gap-4"
            >
              {/* Poster */}
              <div className="relative w-full aspect-[3/4] bg-[#F4F2F2] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={film.posterUrl}
                  alt={film.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              {/* Title + meta */}
              <div>
                <p className="text-[16px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.5] text-[#231F20] group-hover:text-[#A31A1C] transition-colors">
                  {film.title}
                </p>
                <p className="text-[12px] md:text-[14px] font-['Barlow'] text-[#231F20] leading-[1.5]">
                  {film.subtitle}
                  {film.duration > 0 ? `  /  ${film.duration} min` : ""}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Alte pachete de filme ─────────────────────────────────── */}
      {related.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-5 md:px-16 pb-10 md:pb-16 pt-5">
          <div className="flex flex-wrap gap-4 md:gap-8 items-baseline mb-6 md:mb-8">
            <h2 className="text-[24px] md:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.4] text-[#231F20]">
              Alte pachete de filme
            </h2>
            <LinkArrow href="/festival/program/docschool" size="sm" className="text-af-dark">
              Vezi toate pachetele
            </LinkArrow>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-9">
            {related.map(pkg => (
              <Link
                key={pkg.id}
                href={`/festival/program/docschool/${pkg.slug}`}
                className="group flex flex-col gap-3 md:gap-4"
              >
                <div className="relative w-full aspect-[3/4] bg-[#F4F2F2] overflow-hidden">
                  {pkg.posterUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={pkg.posterUrl}
                      alt={pkg.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#231F20]">
                      <span className="text-white text-lg md:text-2xl font-bold font-['Barlow_Semi_Condensed'] text-center px-4">
                        {pkg.title}
                      </span>
                    </div>
                  )}
                  <div className="absolute top-2 left-2 md:top-3 md:left-3 bg-[#231F20] text-white text-[10px] md:text-xs font-semibold px-2 py-1">
                    {pkg.filmCount} filme
                  </div>
                </div>
                <div>
                  <p className="text-[16px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20] group-hover:text-[#A31A1C] transition-colors">
                    {pkg.title}
                  </p>
                  {pkg.date && (
                    <p className="text-[11px] md:text-sm text-gray-500 mt-1">
                      {pkg.date} · {pkg.time} · {pkg.venue}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

    </main>
  );
}
