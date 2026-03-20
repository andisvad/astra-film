import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface FilmCardProps {
  slug: string;
  title: string;
  subtitle?: string;
  posterUrl: string;
  className?: string;
  /** Base path for the link (e.g. /festival/film or /junior/film) */
  basePath?: string;
}

/**
 * FilmCard — Figma: Product card in Event / 31 / grid (node 153472:9787)
 *
 * Desktop: 301px wide, poster 301×401 (aspect ~3:4), 16px gap to text
 * - Title: Barlow Semi Condensed Bold 24px (mobile: same but card is 158px)
 * - Subtitle: Barlow Regular 14px, secondary text
 * - No explicit border
 *
 * Mobile: 158px wide, poster 158×211
 */
export function FilmCard({
  slug,
  title,
  subtitle,
  posterUrl,
  className,
  basePath = "/festival/film",
}: FilmCardProps) {
  return (
    <Link
      href={`${basePath}/${slug}`}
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
      <div className="flex flex-col mt-4">
        <h3 className="font-heading font-bold text-[16px] md:text-[24px] leading-[1.4] text-af-dark group-hover:text-aff-red transition-colors line-clamp-2">
          {title}
        </h3>
        {subtitle && (
          <p className="font-body text-[12px] md:text-[14px] leading-[1.5] text-af-dark/70 mt-0 line-clamp-1">
            {subtitle}
          </p>
        )}
      </div>
    </Link>
  );
}
