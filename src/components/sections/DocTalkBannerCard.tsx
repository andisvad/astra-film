/**
 * DocTalkBannerCard — "Parte din DocTalks" card
 *
 * Desktop: Figma 157229:35160 — bg-light-gray, flex row, 604px wide
 *   poster (105×140) | "Parte din" + badge + title (24px) + date | arrow
 * Mobile: Figma 157229:35408 — full-width, poster (89×119), title 20px
 *
 * Afișat sub taguri pe pagina de film, când filmul face parte dintr-un DocTalk.
 */

import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { ROUTES } from "@/lib/constants";

interface DocTalkBannerCardProps {
  slug: string;
  title: string;
  date: string;      // "2025-10-21"
  time: string;      // "18:00"
  venue: string;
  posterUrl?: string;
}

function formatDate(dateStr: string): string {
  const d = new Date(`${dateStr}T12:00:00`);
  const day = d.getDate().toString().padStart(2, "0");
  const month = d.toLocaleDateString("ro-RO", { month: "short" }).toUpperCase();
  return `${day} ${month} ${d.getFullYear()}`;
}

export function DocTalkBannerCard({
  slug,
  title,
  date,
  time,
  venue,
  posterUrl,
}: DocTalkBannerCardProps) {
  return (
    <Link
      href={`${ROUTES.festival.doctalks}/${slug}`}
      className="flex items-center bg-af-light-gray hover:bg-[#eae8e8] transition-colors gap-5 lg:gap-[39px] pr-5 lg:pr-6 w-full lg:w-auto lg:max-w-[604px]"
    >
      {/* Poster */}
      <div className="shrink-0 w-[89px] h-[119px] lg:w-[105px] lg:h-[140px] relative overflow-hidden bg-[#e0dede]">
        {posterUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={posterUrl}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-heading font-bold text-[#FF9891]">DocTalk</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col items-start justify-center flex-1 min-w-0 overflow-hidden py-3">
        {/* "Parte din" + badge */}
        <div className="flex items-center gap-[10px] mb-1">
          <span className="font-body text-[16px] leading-[1.5] text-af-dark whitespace-nowrap">
            Parte din
          </span>
          <span className="bg-[#FF9891] text-white font-body font-semibold text-[14px] leading-none px-[8px] py-[5px] whitespace-nowrap">
            DocTalks
          </span>
        </div>

        {/* DocTalk title */}
        <p className="font-heading font-bold text-[20px] lg:text-[24px] leading-[1.3] text-af-dark whitespace-nowrap overflow-hidden text-ellipsis w-full">
          {title}
        </p>

        {/* Date + time */}
        <p className="font-heading font-bold text-[16px] leading-[1.3] text-af-dark mt-1">
          {formatDate(date)}, {time}
        </p>
      </div>

      {/* Arrow */}
      <ArrowRightIcon size={20} className="shrink-0 text-af-dark" />
    </Link>
  );
}
