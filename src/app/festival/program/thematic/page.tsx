/**
 * Secțiuni tematice — Server Component
 *
 * Figma reference: AFF-Sect_tematice-desktop (157229:38506)
 *
 * UI: "Panoramic strips" layout — one full-width row per thematic section,
 * alternating image-left/content-right.  The image block is a live poster
 * carousel cycling through actual film posters from that section.
 */

import Image from "next/image";
import Link from "next/link";
import { getThematicSections } from "@/app/festival/program/data";
import type { ThematicSectionMeta } from "@/app/festival/program/data";
import { PosterCarousel } from "./PosterCarousel";
import { ArrowRightIcon } from "@/components/ui";
import { ProgramCalendarBar, TicketsCTASection } from "@/components/sections";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const revalidate = 300;

/* ── Placeholder fallbacks (rotated when section has no posters) ─ */
const PLACEHOLDERS = [
  "https://images.unsplash.com/photo-1619229666372-3c26c399a4cb?w=1200&q=80",
  "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80",
  "https://images.unsplash.com/photo-1607872863060-fb85bd7229c4?w=1200&q=80",
  "https://images.unsplash.com/photo-1596040078821-9b5f50e71ea5?w=1200&q=80",
];

/* ── Hero ─────────────────────────────────────────────────────── */
function ThematicHero() {
  return (
    <section className="relative w-full h-[280px] md:h-[460px] overflow-hidden flex items-center">
      <Image
        src="https://images.unsplash.com/photo-1619229666372-3c26c399a4cb?w=1200&q=80"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        aria-hidden="true"
        priority
      />
      <div className="absolute inset-0 bg-af-dark/70" />
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-16">
        <div className="flex flex-col gap-4 md:gap-6 max-w-full md:max-w-[550px]">
          <p className="font-heading font-bold text-[16px] md:text-[24px] leading-[1.5] text-white">
            Secțiuni tematice
          </p>
          <h1 className="font-heading font-bold text-[36px] md:text-[70px] leading-[1.2] text-white">
            Privește lumea din toate unghiurile
          </h1>
          <p className="font-body text-[14px] md:text-[18px] leading-[1.5] text-white">
            Documentare grupate în parcursuri tematice — fiecare secțiune o
            lentilă diferită prin care poți privi lumea de azi.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Single strip ─────────────────────────────────────────────── */
function ThematicStrip({
  section,
  index,
}: {
  section: ThematicSectionMeta;
  index: number;
}) {
  const isEven = index % 2 === 0;
  const num = String(index + 1).padStart(2, "0");

  // Use real posters; fall back to a placeholder when the section has none yet
  const posterSources =
    section.posters.length > 0
      ? section.posters
      : [PLACEHOLDERS[index % PLACEHOLDERS.length]];

  /* ── Image block ── */
  const imageBlock = (
    <div className="relative w-full h-[220px] lg:w-1/2 lg:h-full shrink-0 overflow-hidden">
      <PosterCarousel posters={posterSources} alt={section.name} />
      {/* Soft gradient blending image into content block */}
      <div
        className={cn(
          "absolute inset-0 hidden lg:block pointer-events-none",
          isEven
            ? "bg-gradient-to-r from-transparent to-af-light-gray/30"
            : "bg-gradient-to-l from-transparent to-af-light-gray/30",
        )}
      />
    </div>
  );

  /* ── Content block — always bg-af-light-gray ── */
  const contentBlock = (
    <div className="flex flex-col justify-center gap-[20px] lg:gap-[24px] bg-af-light-gray px-[24px] py-[24px] lg:px-[48px] lg:py-[48px] lg:flex-1">
      {/* Section number */}
      <span className="font-body font-semibold text-[11px] lg:text-[12px] leading-none tracking-[0.2em] text-af-dark/35 uppercase">
        {num}
      </span>

      {/* Section name */}
      <h2 className="font-heading font-bold text-[22px] lg:text-[32px] leading-[1.2] text-af-dark">
        {section.name}
      </h2>

      {/* Description */}
      <p className="font-body text-[14px] lg:text-[16px] leading-[1.6] text-af-dark/65">
        {section.description}
      </p>

      {/* Footer: film count + CTA */}
      <div className="flex items-center gap-6">
        {section.filmCount > 0 && (
          <span className="font-body font-semibold text-[12px] lg:text-[13px] leading-none text-af-dark/40 tabular-nums">
            {section.filmCount}&nbsp;{section.filmCount === 1 ? "film" : "filme"}
          </span>
        )}
        <Link
          href={`${ROUTES.festival.thematic}/${section.slug}`}
          className="flex items-center gap-2 font-heading font-semibold text-[15px] lg:text-[16px] leading-none text-af-dark underline-offset-4 hover:underline hover:opacity-70 transition-opacity"
        >
          <span>Vezi filmele</span>
          <ArrowRightIcon size={20} />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="group flex flex-col lg:flex-row lg:h-[380px] overflow-hidden">
      {isEven ? (
        <>
          {imageBlock}
          {contentBlock}
        </>
      ) : (
        <>
          {/* Mobile / tablet: image always on top */}
          <div className="lg:hidden">{imageBlock}</div>

          {/* Desktop: content left */}
          <div className="hidden lg:flex lg:flex-1">{contentBlock}</div>

          {/* Desktop: image right */}
          <div className="hidden lg:block lg:w-1/2 lg:h-full shrink-0 overflow-hidden relative">
            <PosterCarousel posters={posterSources} alt={section.name} />
            <div className="absolute inset-0 bg-gradient-to-r from-af-light-gray/30 to-transparent pointer-events-none" />
          </div>

          {/* Mobile / tablet: content below image */}
          <div className="lg:hidden">{contentBlock}</div>
        </>
      )}
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────── */
export default async function ThematicPage() {
  const sections = await getThematicSections();

  return (
    <>
      <ThematicHero />

      {/* ── Strips list + calendar bar — same container keeps widths in sync ── */}
      <div className="bg-white border-t-[1.5px] border-af-dark">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-16 pt-[10px] md:pt-[40px] lg:pt-[64px] pb-[30px] lg:pb-[64px]">
          <div className="flex flex-col gap-[24px] lg:gap-[32px]">
            {sections.map((section, i) => (
              <ThematicStrip key={section.id} section={section} index={i} />
            ))}

            {/* Calendar bar — same gap as between cards */}
            <ProgramCalendarBar />
          </div>
        </div>
      </div>

      {/* ── Tickets CTA ─────────────────────────────────────── */}
      <TicketsCTASection />
    </>
  );
}
