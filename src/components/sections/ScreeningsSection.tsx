/**
 * ScreeningsSection — Figma: AFF-filmpage-Q&A-desktop (157229:35786)
 *
 * Desktop: two-column — "Proiecții" heading + "Vezi tot programul" link on left,
 *          screening cards (bg-[#F4F2F2]) on right (w-800px)
 * Each card: date+venue | vertical divider | "Proiecție" + Q&A info | Cumpără Bilet + "Rezervă loc"
 *
 * Mobile: stacked, cards full-width with horizontal divider
 */

import Link from "next/link";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { ROUTES } from "@/lib/constants";
import type { Screening } from "@/lib/types";

interface ScreeningsSectionProps {
  screenings: Screening[];
  /** Link "Vezi tot programul" */
  programHref?: string;
  /** DocTalk asociat — afișat ca notă în fiecare card de proiecție */
  associatedDocTalk?: {
    slug: string;
    title: string;
    date: string;
    time: string;
    venue: string;
  };
}

function formatDateShort(dateStr: string) {
  const d = new Date(`${dateStr}T12:00:00`);
  const day = d.getDate().toString().padStart(2, "0");
  const month = d.toLocaleDateString("ro-RO", { month: "short" }).toUpperCase();
  return `${day} ${month}`;
}

export function ScreeningsSection({
  screenings,
  programHref = "/festival/program",
  associatedDocTalk,
}: ScreeningsSectionProps) {
  if (screenings.length === 0) return null;

  return (
    <section className="max-w-[1440px] mx-auto flex flex-col md:flex-row gap-6 md:gap-12 items-start pb-10 md:pb-16 pt-5 px-5 md:px-16">
      {/* ── Left: heading + link ── */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap gap-4 md:gap-8 items-center">
          <h2 className="text-[24px] md:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-none text-[#231F20]">
            Proiecții
          </h2>
          <LinkArrow href={programHref} size="sm" className="text-af-dark">
            Vezi tot programul
          </LinkArrow>
        </div>
      </div>

      {/* ── Right: screening cards ── */}
      <div className="flex flex-col gap-5 md:gap-8 w-full md:w-[800px]">
        {screenings.map((s, i) => (
          <div
            key={s.id ?? i}
            className="bg-[#F4F2F2] flex flex-col md:flex-row gap-4 md:gap-10 md:items-center p-5 md:p-8"
          >
            {/* Date + venue */}
            <div className="flex flex-col justify-center w-full md:w-[210px]">
              <p className="text-[18px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20]">
                {formatDateShort(s.date)}, {s.time}
                {s.endTime ? ` - ${s.endTime}` : ""}
              </p>
              <p className="text-[14px] md:text-[16px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20] mt-1">
                {s.venue}
              </p>
            </div>

            {/* Vertical divider — desktop */}
            <div className="hidden md:block self-stretch w-px bg-[#231F20] flex-shrink-0" />
            {/* Horizontal divider — mobile */}
            <div className="md:hidden h-px w-full bg-[#231F20]" />

            {/* Content: projection info + Q&A */}
            <div className="flex flex-1 gap-4 md:gap-6 items-center min-w-0">
              <div className="flex-1 min-w-0">
                <p className="text-[15px] md:text-[16px] font-['Barlow'] leading-[1.5] text-[#231F20]">
                  Proiecție
                </p>
                {/* DocTalk asociat — afișat doar pe card-ul cu aceeași dată */}
                {associatedDocTalk && s.date === associatedDocTalk.date && (
                  <Link
                    href={`${ROUTES.festival.doctalks}/${associatedDocTalk.slug}`}
                    className="inline-flex items-center gap-[6px] mt-1 hover:opacity-70 transition-opacity"
                  >
                    <span className="bg-[#FF9891] text-white font-body font-semibold text-[11px] leading-none px-[6px] py-[3px] whitespace-nowrap">
                      DocTalk
                    </span>
                    <span className="text-[13px] font-heading font-bold text-[#231F20] leading-[1.3] truncate">
                      {associatedDocTalk.title}
                    </span>
                  </Link>
                )}
                {((s.presenters?.length ?? 0) > 0 || (s.guests?.length ?? 0) > 0) && (
                  <>
                    <p className="text-[15px] md:text-[16px] font-['Barlow'] leading-[1.5] text-[#231F20] mt-1">
                      Q&A
                    </p>
                    <div className="text-[11px] font-['Barlow'] text-[#231F20] leading-[1.5]">
                      {(s.presenters?.length ?? 0) > 0 && (
                        <p>Prezintă: {s.presenters!.join(", ")}</p>
                      )}
                      {(s.guests?.length ?? 0) > 0 && (
                        <p>Invitați: {s.guests!.join(", ")}</p>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Ticket actions */}
              <div className="flex flex-col items-center gap-2 flex-shrink-0">
                {s.soldOut ? (
                  <span className="text-[14px] font-['Barlow'] text-[#231F20]/40">Sold out</span>
                ) : s.ticketsUrl ? (
                  <>
                    <a
                      href={s.ticketsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#D22729] text-white text-[14px] md:text-[16px] font-semibold font-['Barlow'] px-4 md:px-5 py-2 md:py-3 hover:bg-red-700 transition-colors whitespace-nowrap"
                    >
                      Cumpără Bilet
                    </a>
                    {s.reserveUrl && (
                      <a
                        href={s.reserveUrl}
                        className="text-[11px] font-['Barlow'] text-[#231F20] underline text-center whitespace-nowrap"
                      >
                        Rezervă loc
                      </a>
                    )}
                  </>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
