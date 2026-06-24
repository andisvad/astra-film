import Image from "next/image";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  /** Small label above the title (e.g. "Secțiuni competiționale") */
  supertitle?: string;
  /** Main h1 headline */
  title: string;
  /** Body text below the title */
  description?: string;
  /** Absolute path to the hero image. Defaults to placeholder-2.png */
  imageSrc?: string;
  /**
   * Mobile height class.
   * "sm" = 280px  |  "md" = 360px  |  "lg" = 400px (default)
   */
  mobileHeight?: "sm" | "md" | "lg";
  /** Dark overlay opacity (0-100). Defaults to 70 */
  overlayOpacity?: number;
  className?: string;
}

const MOBILE_H: Record<NonNullable<PageHeroProps["mobileHeight"]>, string> = {
  sm: "h-[280px]",
  md: "h-[360px]",
  lg: "h-[400px]",
};

/**
 * PageHero — full-width dark-overlay hero used on program / section listing pages.
 *
 * Desktop: always h-[460px], max-w-[1440px] content, 64px padding.
 * Mobile:  configurable via `mobileHeight` prop.
 *
 * Figma references:
 *   Competition  → "Header / 1 /" node 157229:39067
 *   Thematic     → node 157229:38509
 *   DocTalks     → node 157229:37756
 */
export function PageHero({
  supertitle,
  title,
  description,
  imageSrc = "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80",
  mobileHeight = "lg",
  overlayOpacity = 70,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative w-full overflow-hidden flex items-center",
        MOBILE_H[mobileHeight],
        "md:h-[460px]",
        className,
      )}
    >
      <Image
        src={imageSrc}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        aria-hidden="true"
        priority
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `rgba(35,31,32,${overlayOpacity / 100})` }}
      />
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-16">
        <div className="flex flex-col gap-4 md:gap-6 max-w-full md:max-w-[550px]">
          {supertitle && (
            <p className="font-heading font-bold text-[16px] md:text-[24px] leading-[1.5] text-white">
              {supertitle}
            </p>
          )}
          <h1 className="font-heading font-bold text-[36px] md:text-[70px] leading-[1.2] text-white">
            {title}
          </h1>
          {description && (
            <p className="font-body text-[15px] md:text-[18px] leading-[1.5] text-white">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
