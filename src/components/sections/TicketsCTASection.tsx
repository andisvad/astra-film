import Image from "next/image";
import Link from "next/link";
import { ArrowActionIcon } from "@/components/ui";
import { ROUTES, FESTIVAL_PHASE } from "@/lib/constants";

interface TicketsCTASectionProps {
  /** Section headline */
  title?: string;
  /** Body copy below the title */
  description?: string;
  /** Background image path. Defaults to placeholder-2.png */
  backgroundImage?: string;
  /** Tickets / CTA destination. Defaults to ROUTES.festival.tickets */
  ticketsHref?: string;
  /** CTA button label. Defaults to "Bilete și abonamente" */
  ctaLabel?: string;
}

/**
 * TicketsCTASection — full-width dark-overlay tickets CTA.
 *
 * Canonical spec (Figma: node 157229:39252 desktop / 157229:39368 mobile):
 *   Background: hero image + bg-af-dark/80 overlay
 *   Layout: text left (max-w-[560px]) + red CTA button right (w-[493px] desktop)
 *   Desktop padding: px-16 py-16  |  Mobile: px-5 py-9
 *   CTA button: bg-aff-red, 40px BSC Bold white, ArrowActionIcon
 */
export function TicketsCTASection({
  title = "Ia-ți abonament și descoperă Astra Film Festival",
  description = "Astra Film Festival înseamnă peste 100 de documentare din toată lumea, întâlniri cu regizori, discuții care continuă după proiecții. E locul unde vezi ce contează și înțelegi mai mult.",
  backgroundImage = "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80",
  ticketsHref,
  ctaLabel = "Bilete și abonamente",
}: TicketsCTASectionProps) {
  if (FESTIVAL_PHASE !== "live") return null;

  return (
    <section className="relative w-full overflow-hidden">
      <Image
        src={backgroundImage}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-af-dark/80" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-16 py-9 md:py-16 flex flex-col md:flex-row md:items-end gap-6 md:gap-8">
        {/* Text */}
        <div className="flex flex-col gap-5 md:gap-6 md:max-w-[560px]">
          <h2 className="font-heading font-bold text-[36px] md:text-[40px] leading-[1.2] text-white">
            {title}
          </h2>
          <p className="font-body text-[14px] md:text-[18px] leading-[1.5] text-white">
            {description}
          </p>
        </div>

        {/* CTA button */}
        <div className="flex md:flex-1 md:items-end md:justify-end">
          <Link
            href={ticketsHref ?? ROUTES.festival.tickets}
            className="flex items-center justify-between bg-aff-red w-full md:w-[493px] px-6 md:px-12 py-5 gap-4 hover:opacity-90 transition-opacity"
          >
            <span className="font-heading font-bold text-[24px] md:text-[40px] leading-[1.2] text-white">
              {ctaLabel}
            </span>
            <ArrowActionIcon className="shrink-0 text-white w-5 md:w-8" />
          </Link>
        </div>
      </div>
    </section>
  );
}
