import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ArchiveCardProps {
  year: number;
  thumbnailUrl?: string;
  className?: string;
}

/**
 * ArchiveCard — Figma: Product in "Edițiile trecute" grid (node 153472:10356)
 *
 * Desktop: flex-1 in 6-col row, ~188×188 square, 36px gap
 * - Red (#D22729) background fills the square
 * - Year text: Barlow Semi Condensed Bold 70px, centered, #231F20
 * - If thumbnail image exists, it covers the card with year overlaid
 *
 * Mobile: 3-col grid, ~98×100 squares, 18px gap
 * - Year text scales down to ~40px
 */
export function ArchiveCard({ year, thumbnailUrl, className }: ArchiveCardProps) {
  return (
    <Link
      href={`/festival/archive/${year}`}
      className={cn(
        "group relative aspect-square overflow-hidden bg-aff-red",
        className
      )}
    >
      {/* Optional thumbnail */}
      {thumbnailUrl && (
        <Image
          src={thumbnailUrl}
          alt={`Ediția ${year}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 33vw, 16vw"
        />
      )}

      {/* Year overlay — centered */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.5] text-af-dark">
          {year}
        </span>
      </div>
    </Link>
  );
}
