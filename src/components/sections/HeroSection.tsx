import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowActionIcon } from "@/components/ui/icons";
import { LogoAFF, LogoAFJ } from "@/components/brand";
import { ROUTES } from "@/lib/constants";

interface HeroSectionProps {
  variant?: "prefestival" | "festival-live";
  className?: string;
}

/**
 * HeroSection — Figma "Layout / 380 /"
 *
 * Pre-festival:
 *   Desktop: 153472:7958  Mobile: 153472:7726
 *   Left: AFF red card (h-712px) | Right: AFJ split + Volunteer/Team signup
 *
 * Festival-live:
 *   Desktop: 157229:43584  Mobile: 157229:43413
 *   Row 1 (h-712px): AFF red | [AFJ split + Program + Secțiuni tematice]
 *   Row 2 (h-360px): AFF Online dark | Photo
 *
 * Arrow icon colour:
 *   Red/orange bg → text-af-dark (dark arrow on colour)
 *   Dark bg       → text-white  (white arrow on dark)
 */
export function HeroSection({ variant = "prefestival", className }: HeroSectionProps) {
  const isFestival = variant === "festival-live";

  return (
    <section className={cn("bg-white overflow-hidden", className)}>
      <div className="max-w-[1440px] mx-auto px-5 py-6 lg:px-16 lg:py-16 flex flex-col gap-6 lg:gap-8">

        {/* ══════════════════════════════════════════════
            ROW 1 — Main card grid
            Desktop: side-by-side, h-712px
            Mobile:  stacked column
            ══════════════════════════════════════════════ */}
        <div className="flex flex-col lg:flex-row lg:items-stretch lg:h-[712px] gap-6 lg:gap-8">

          {/* ── LEFT: AFF card ── */}
          <Link
            href={ROUTES.festival.root}
            className="group bg-aff-red flex flex-col overflow-hidden lg:flex-1"
          >
            {/* Content area */}
            <div className="flex flex-col gap-[18px] lg:gap-6 p-6 lg:p-12 lg:h-[340px] lg:shrink-0 lg:justify-center">
              <LogoAFF size="hero-sm" className="block lg:hidden" />
              <LogoAFF size="hero"    className="hidden lg:block" />
              <div className="flex flex-col gap-5 lg:gap-[30px]">
                <p className="font-heading font-bold text-[30px] lg:text-[40px] leading-[1.2] text-af-dark">
                  19-26 OCT 2025
                </p>
                <ArrowActionIcon className="text-af-dark w-[22px] lg:w-8" />
              </div>
            </div>

            {/* Photo — fills remaining column height */}
            <div className="relative w-full flex-1 min-h-[188px] lg:min-h-0 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1619229666372-3c26c399a4cb?w=1200&q=80"
                alt="Astra Film Festival 2025"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </Link>

          {/* ── RIGHT column ── */}
          <div className="flex flex-col gap-6 lg:gap-8 lg:flex-1">

            {/* AFJ card — desktop: image left + orange right | mobile: orange only */}
            <Link href={ROUTES.junior.root} className="group overflow-hidden block lg:shrink-0 lg:h-[340px]">

              {/* Desktop: side-by-side */}
              <div className="hidden lg:flex h-full">
                <div className="relative w-[320px] shrink-0 overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80"
                    alt="Astra Film Junior"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="25vw"
                  />
                </div>
                <div className="flex-1 bg-afj-orange flex flex-col gap-4 p-12">
                  <LogoAFJ size="hero" />
                  <p className="font-heading font-bold text-[30px] leading-[1.4] text-af-dark">
                    21-25 OCT 2025
                  </p>
                  <div className="font-body text-[16px] leading-[1.5] text-white">
                    <p>Lumea e mare.</p>
                    <p>Hai să o vedem pe ecran.</p>
                  </div>
                  <ArrowActionIcon className="text-af-dark mt-auto" />
                </div>
              </div>

              {/* Mobile: orange only */}
              <div className="lg:hidden bg-afj-orange p-6">
                <div className="flex flex-col gap-3">
                  <LogoAFJ size="hero" />
                  <div className="flex flex-col gap-5">
                    <p className="font-heading font-bold text-[30px] leading-[1.2] text-af-dark whitespace-nowrap">
                      21-25 OCT 2025
                    </p>
                    <div className="font-body text-[16px] leading-[1.5] text-white">
                      <p>Lumea e mare.</p>
                      <p>Hai să o vedem pe ecran.</p>
                    </div>
                    <ArrowActionIcon className="text-af-dark w-[22px]" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Bottom-right: variant-dependent, fills remaining height */}
            {!isFestival ? (
              /* PRE-FESTIVAL: volunteer/team signup card */
              <Link
                href={ROUTES.festival.volunteers}
                className="group flex flex-col gap-5 lg:gap-6 p-6 lg:p-12 border-[1.5px] border-af-dark overflow-hidden flex-1"
              >
                <h3 className="font-heading font-bold text-[30px] lg:text-[40px] leading-[1.2] text-af-dark">
                  Hai în echipa din spatele ecranului
                </h3>
                <p className="font-body text-[16px] leading-[1.5] text-af-dark">
                  Înscrie-te ca voluntar și fă parte din echipa Astra Film.
                  Atmosferă, film, oameni faini — totul te așteaptă.
                </p>
                <ArrowActionIcon className="text-af-dark mt-auto w-[22px] lg:w-8" />
              </Link>
            ) : (
              /* FESTIVAL-LIVE: Program + Secțiuni tematice */
              <div className="grid grid-cols-2 gap-6 lg:gap-8 flex-1">
                <Link
                  href={ROUTES.festival.calendar}
                  className="group bg-aff-red flex flex-col gap-5 lg:gap-6 p-6 lg:p-12 overflow-hidden"
                >
                  <h3 className="font-heading font-bold text-[24px] lg:text-[40px] leading-[1.2] text-white">
                    Program
                  </h3>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5] text-white">
                    Tot ce aduce Astra Film Festival pe ecran, într-un singur loc. Filme, DocTalks, Dome și multe altele.
                  </p>
                  <ArrowActionIcon className="text-white mt-auto w-[22px] lg:w-8" />
                </Link>
                <Link
                  href={ROUTES.festival.thematic}
                  className="group bg-aff-red flex flex-col gap-5 lg:gap-6 p-6 lg:p-12 overflow-hidden"
                >
                  <h3 className="font-heading font-bold text-[24px] lg:text-[40px] leading-[1.2] text-white">
                    Secțiuni tematice
                  </h3>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5] text-white">
                    Privește lumea din toate unghiurile
                  </p>
                  <ArrowActionIcon className="text-white mt-auto w-[22px] lg:w-8" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            ROW 2 — AFF Online (festival-live only)
            Desktop: dark content left | photo right, h-360px
            Mobile:  content top | photo bottom, same card structure as AFF
            ══════════════════════════════════════════════ */}
        {isFestival && (
          <Link
            href={ROUTES.festival.root}
            className="group flex flex-col lg:flex-row overflow-hidden lg:h-[360px]"
          >
            {/* Dark content */}
            <div className="bg-af-dark flex flex-col gap-4 p-6 lg:p-12 lg:justify-center lg:w-1/2 lg:shrink-0">
              <LogoAFF size="hero-sm" className="block lg:hidden" />
              <LogoAFF size="hero"    className="hidden lg:block" />
              <p className="font-heading font-bold text-[30px] leading-[1.2] lg:leading-[1.4]">
                <span className="text-[#ff9891]">ONLINE</span>
                <span className="text-white"> 26 OCT – 9 NOV 2025</span>
              </p>
              <div className="font-body text-[16px] leading-[1.5] text-white">
                <p>Ceea ce vezi, te privești.</p>
                <p>Acum și de acasă.</p>
              </div>
              <ArrowActionIcon className="text-white w-[22px] lg:w-8" />
            </div>

            {/* Photo */}
            <div className="relative flex-1 min-h-[188px] lg:min-h-0 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1619229666372-3c26c399a4cb?w=1200&q=80"
                alt="Astra Film Festival Online 2025"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Link>
        )}

      </div>
    </section>
  );
}
