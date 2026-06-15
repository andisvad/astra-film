import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { FilmBadges } from "@/components/ui/FilmBadges";

interface FilmCardProps {
  slug: string;
  title: string;
  subtitle?: string;
  posterUrl: string;
  className?: string;
  /** Base path for the link (e.g. /festival/film or /junior/film) */
  basePath?: string;
  /**
   * Full href override — when provided, used directly instead of
   * `${basePath}/${slug}`.  Used for package items (DocSchool / DocShort)
   * whose detail routes differ from regular film routes.
   */
  href?: string;
  /** Eventival sections — drives FilmBadges (competition, thematic, online) */
  filmSections?: Array<{ id: number; name: string; color: string; slug: string }>;
  /** Film tags — drives FilmBadges (awards) */
  tags?: string[];
  /** Show section/award badges below the title. Off by default — only enable on programme/event pages. */
  showBadges?: boolean;
}

/**
 * FilmCard — Figma: Product card in Event / 31 / grid (node 153472:9787)
 *
 * Desktop: 301px wide, poster 301×401 (aspect ~3:4), 16px gap to text
 * - Title: Barlow Semi Condensed Bold 24px (mobile: same but card is 158px)
 * - Subtitle: Barlow Regular 14px, secondary text
 * - Badges: FilmBadges — competition / thematic / award / online
 */
export function FilmCard({
  slug,
  title,
  subtitle,
  posterUrl,
  className,
  basePath = "/festival/film",
  href,
  filmSections,
  tags,
  showBadges = false,
}: FilmCardProps) {
  const linkHref = href ?? `${basePath}/${slug}`;
  const hasBadges = showBadges && ((filmSections?.length ?? 0) > 0 || (tags?.length ?? 0) > 0);

  return (
    <Link
      href={linkHref}
      className={cn("group flex flex-col w-full", className)}
    >
      {/* Poster — 3:4 aspect ratio */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-af-light-gray">
        <Image
          src={posterUrl}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </div>

      {/* Text content — 16px gap from poster */}
      <div className="flex flex-col gap-2 mt-4">
        <h3 className="font-heading font-bold text-[16px] md:text-[24px] leading-[1.4] text-af-dark group-hover:text-aff-red transition-colors line-clamp-2">
          {title}
        </h3>
        {subtitle && (
          <p className="font-body text-[12px] md:text-[14px] leading-[1.5] text-af-dark/70 line-clamp-1">
            {subtitle}
          </p>
        )}
        {hasBadges && (
          <FilmBadges
            film={{ filmSections, tags: tags ?? [] }}
            className="mt-1"
          />
        )}
      </div>
    </Link>
  );
}
