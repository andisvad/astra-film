/**
 * PackageBannerCard — "Parte din DocSchool / DocShort" card
 *
 * Afișat sub taguri pe pagina de film, când filmul face parte
 * dintr-un pachet DocSchool sau DocShort.
 * Structură identică cu DocTalkBannerCard, culori diferite.
 */

import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";

interface PackageBannerCardProps {
  packageUrl: string;
  title: string;
  section: "DocSchool" | "DocShort";
  posterUrl?: string;
  date?: string;
  time?: string;
  venue?: string;
}

const SECTION_CONFIG = {
  DocSchool: { color: "#A31A1C", badgeBg: "#C8595B" },
  DocShort:  { color: "#565252", badgeBg: "#7A7676" },
} as const;

function formatDate(dateStr?: string): string {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T12:00:00`);
  const day = d.getDate().toString().padStart(2, "0");
  const month = d.toLocaleDateString("ro-RO", { month: "short" }).toUpperCase();
  return `${day} ${month} ${d.getFullYear()}`;
}

export function PackageBannerCard({
  packageUrl,
  title,
  section,
  posterUrl,
  date,
  time,
  venue,
}: PackageBannerCardProps) {
  const { badgeBg } = SECTION_CONFIG[section];
  const dateLabel = formatDate(date);

  return (
    <Link
      href={packageUrl}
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
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ backgroundColor: badgeBg }}
          >
            <span className="text-xs font-heading font-bold text-white text-center px-2">{section}</span>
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
          <span
            className="text-white font-body font-semibold text-[14px] leading-none px-[8px] py-[5px] whitespace-nowrap"
            style={{ backgroundColor: badgeBg }}
          >
            {section}
          </span>
        </div>

        {/* Package title */}
        <p className="font-heading font-bold text-[20px] lg:text-[24px] leading-[1.3] text-af-dark whitespace-nowrap overflow-hidden text-ellipsis w-full">
          {title}
        </p>

        {/* Date + venue */}
        {(dateLabel || venue) && (
          <p className="font-heading font-bold text-[16px] leading-[1.3] text-af-dark mt-1">
            {[dateLabel, time, venue].filter(Boolean).join(", ")}
          </p>
        )}
      </div>

      {/* Arrow */}
      <ArrowRightIcon size={20} className="shrink-0 text-af-dark" />
    </Link>
  );
}
