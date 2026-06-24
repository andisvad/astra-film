import Link from "next/link";
import { buildFilmBadges } from "@/lib/filmBadges";
import type { Film } from "@/lib/types";

interface FilmBadgesProps {
  film: Pick<Film, "filmSections" | "tags">;
  className?: string;
}

/**
 * FilmBadges — shows only the four meaningful badge categories:
 *   1. Competition section  → links to competition / docschool / docshort page
 *   2. Thematic section(s)  → links to /program/thematic/[slug]
 *   3. Award-winner tags    → links to /festival/awards
 *   4. AF Online            → external link to UScreen
 *
 * Each badge auto-sizes to its text (inline, no min-width stretch).
 * White text on coloured background, consistent with section colours.
 */
export function FilmBadges({ film, className }: FilmBadgesProps) {
  const badges = buildFilmBadges(film.filmSections ?? [], film.tags ?? []);
  if (badges.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-[10px] ${className ?? ""}`}>
      {badges.map((badge, i) => (
        <Link
          key={`${badge.type}-${i}`}
          href={badge.href}
          {...(badge.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="inline-flex items-center px-3 py-[5px] text-[13px] font-body font-semibold leading-none whitespace-nowrap hover:opacity-80 transition-opacity"
          style={{ backgroundColor: badge.color, color: badge.textColor ?? "#fff" }}
        >
          {badge.label}
          {badge.external && (
            <svg
              viewBox="0 0 10 10"
              fill="none"
              className="ml-1.5 w-[9px] h-[9px] shrink-0 opacity-80"
              aria-hidden="true"
            >
              <path
                d="M1 9L9 1M9 1H4M9 1V6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </Link>
      ))}
    </div>
  );
}
