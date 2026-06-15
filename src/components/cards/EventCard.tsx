import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface EventCardProps {
  slug: string;
  title: string;
  date: string;        // "2025-10-21"
  time: string;        // "20:00"
  endTime?: string;
  venue: string;
  description?: string;
  imageUrl?: string;
  href?: string;
  className?: string;
}

function formatDateShort(dateStr: string) {
  const d = new Date(`${dateStr}T12:00:00`);
  const day   = d.getDate().toString().padStart(2, "0");
  const month = d.toLocaleDateString("ro-RO", { month: "short" }).toUpperCase();
  return `${day} ${month}`;
}

/**
 * EventCard — card pentru concerte, expoziții, gale
 *
 * Desktop: imagine wide 16:9 + badge dată (roșu, top-left) + titlu + locație/oră
 * Mobile: same structure, full width
 */
export function EventCard({
  slug,
  title,
  date,
  time,
  endTime,
  venue,
  description,
  imageUrl,
  href,
  className,
}: EventCardProps) {
  const linkHref = href ?? `/festival/event/${slug}`;
  const dateLabel = formatDateShort(date);
  const timeLabel = endTime ? `${time} – ${endTime}` : time;

  return (
    <Link href={linkHref} className={cn("group flex flex-col gap-4 w-full", className)}>
      {/* Image */}
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-af-light-gray">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="absolute inset-0 bg-af-dark/10 flex items-center justify-center">
            <span className="font-heading font-bold text-[32px] text-af-dark/20">AFF</span>
          </div>
        )}
        {/* Date badge */}
        <span className="absolute top-0 left-0 bg-aff-red text-white font-body font-semibold text-[12px] leading-none px-3 py-2">
          {dateLabel}
        </span>
      </div>

      {/* Text */}
      <div className="flex flex-col gap-2">
        <h3 className="font-heading font-bold text-[20px] md:text-[24px] leading-[1.3] text-af-dark group-hover:text-aff-red transition-colors line-clamp-2">
          {title}
        </h3>
        <p className="font-body text-[13px] md:text-[14px] leading-[1.5] text-af-dark/60">
          {timeLabel} · {venue}
        </p>
        {description && (
          <p className="font-body text-[14px] md:text-[16px] leading-[1.5] text-af-dark/80 line-clamp-2">
            {description}
          </p>
        )}
      </div>
    </Link>
  );
}
