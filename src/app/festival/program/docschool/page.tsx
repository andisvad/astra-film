/**
 * DocSchool — listing pachete
 * Design inspirat din: AFF-filmpage-docschool (Figma 157229:32606)
 * Header colorat (#A31A1C) + grilă 4 coloane cu pachete.
 * Responsive: mobile-first, breakpoint md (768px)
 */

import Link from "next/link";
import { getPackageListItems } from "@/app/festival/program/data";
import { SECTION_IDS } from "@/app/festival/data";

export const revalidate = 300;

function formatDateShort(dateStr: string) {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T12:00:00`);
  const day = d.getDate().toString().padStart(2, "0");
  const month = d.toLocaleDateString("ro-RO", { month: "short" }).toUpperCase();
  return `${day} ${month}`;
}

export default async function DocSchoolPage() {
  const packages = await getPackageListItems(SECTION_IDS.DOCSCHOOL);

  return (
    <main className="min-h-screen bg-white">

      {/* ── Title card ───────────────────────────────────────────── */}
      <section className="bg-[#A31A1C] pt-12 md:pt-20 pb-8 md:pb-12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16">
          {/* Breadcrumb */}
          <nav className="text-[12px] font-['Barlow'] text-white/70 flex flex-wrap gap-1 mb-6 md:mb-8">
            <Link href="/" className="hover:text-white transition-colors">Acasă</Link>
            <span className="mx-1">{">"}</span>
            <Link href="/festival/program" className="hover:text-white transition-colors">Program</Link>
            <span className="mx-1">{">"}</span>
            <span className="text-white">DocSchool</span>
          </nav>

          <h1 className="text-[28px] md:text-[40px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-white">
            DocSchool
          </h1>
          <p className="text-[15px] md:text-[18px] font-['Barlow'] leading-[1.5] text-white/80 mt-3 max-w-[640px]">
            Pachete de scurtmetraje dedicate educației prin documentar.
            Fiecare pachet reunește filme care explorează teme sociale, culturale și umane.
          </p>
        </div>
      </section>

      {/* ── Package grid ─────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-16 py-10 md:py-16">
        {packages.length === 0 ? (
          <p className="text-gray-400">Niciun pachet disponibil momentan.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-9">
            {packages.map(pkg => (
              <Link
                key={pkg.id}
                href={`/festival/program/docschool/${pkg.slug}`}
                className="group flex flex-col gap-3 md:gap-4"
              >
                {/* Poster */}
                <div className="relative w-full aspect-[3/4] bg-[#F4F2F2] overflow-hidden">
                  {pkg.posterUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={pkg.posterUrl}
                      alt={pkg.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#A31A1C]">
                      <span className="text-white text-lg md:text-2xl font-bold font-['Barlow_Semi_Condensed'] text-center px-4">
                        {pkg.title}
                      </span>
                    </div>
                  )}
                  {/* Film count badge */}
                  <div className="absolute top-2 left-2 md:top-3 md:left-3 bg-[#A31A1C] text-white text-[10px] md:text-xs font-semibold px-2 py-1">
                    {pkg.filmCount} filme
                  </div>
                </div>

                {/* Info */}
                <div>
                  <h2 className="text-[16px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20] group-hover:text-[#D22729] transition-colors">
                    {pkg.title}
                  </h2>
                  {pkg.date && (
                    <p className="text-[11px] md:text-sm text-gray-500 mt-1">
                      {formatDateShort(pkg.date)} · {pkg.time} · {pkg.venue}
                    </p>
                  )}
                  {pkg.ticketsUrl && (
                    <a
                      href={pkg.ticketsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 bg-[#D22729] text-white text-xs md:text-sm font-semibold px-3 md:px-4 py-1.5 md:py-2 hover:bg-red-700 transition-colors"
                    >
                      Bilete
                    </a>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

    </main>
  );
}
