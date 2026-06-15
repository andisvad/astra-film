import Link from "next/link";
import { ArrowActionIcon } from "@/components/ui";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface VolunteerBannerProps {
  /** CTA destination. Defaults to ROUTES.festival.volunteers */
  href?: string;
  /** Banner label. Defaults to the standard CTA copy */
  label?: string;
  className?: string;
}

/**
 * VolunteerBanner — full-width light-gray recruitment CTA bar.
 *
 * Canonical spec (Figma: AFF Festival Live):
 *   bg-af-light-gray  |  px-6 md:px-12, py-6 md:py-[30px]
 *   Text left (BSC Bold 18px/24px) + ArrowActionIcon right
 *   hover: bg-[#eae8e8]
 *
 * Usage: wrap in a container div for page-level padding when needed.
 */
export function VolunteerBanner({
  href,
  label = "Hai în echipa Astra Film. Înscrie-te ca voluntar pentru ediția 2025!",
  className,
}: VolunteerBannerProps) {
  return (
    <div className={cn("bg-white", className)}>
      <div className="max-w-[1440px] mx-auto px-5 pt-6 md:px-16 md:pt-8">
        <Link
          href={href ?? ROUTES.festival.volunteers}
          className="group flex items-center justify-between bg-af-light-gray px-6 py-6 md:px-12 md:py-[30px] hover:bg-[#eae8e8] transition-colors"
        >
          <span className="font-heading font-bold text-[18px] md:text-[24px] leading-[1.2] text-af-dark">
            {label}
          </span>
          <ArrowActionIcon className="text-af-dark shrink-0 ml-4 w-[22px] md:w-8" />
        </Link>
      </div>
    </div>
  );
}
