import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowActionIcon } from "@/components/ui/icons";
import { LogoAFF, LogoAFJ } from "@/components/brand";

interface HeroSectionProps {
  /** Switch between pre-festival card layout and festival-live layout */
  variant?: "prefestival" | "festival-live";
  className?: string;
}

/**
 * HeroSection — Figma Layout / 380 /
 *
 * PRE-FESTIVAL
 *   Desktop (153472:7958): 2-col grid, 64px padding, 32px gap
 *   ┌──────────────────────┬──────────────────────┐
 *   │  AFF (red)           │  AFJ (img | orange)  │ 340px
 *   │  logo + date + arrow │  half-half split      │
 *   │  festival photo      ├──────────────────────┤
 *   │  (388px)             │  Volunteer (bordered) │ 340px
 *   └──────────────────────┴──────────────────────┘
 *
 *   Mobile (153472:7726): 20px padding, 24px gap, stacked
 *   ┌─────────────────────────┐
 *   │  AFF (red) — logo+date  │ text 24px pad, image 188px
 *   ├─────────────────────────┤
 *   │  AFJ (full orange)      │ full-width, no image split
 *   ├─────────────────────────┤
 *   │  Volunteer (bordered)   │
 *   └─────────────────────────┘
 *
 * FESTIVAL-LIVE
 *   Desktop (157229:43584): same top, bottom-right = 2 red cards
 *   + full-width dark online row below
 *
 *   Mobile (157229:43413): stacked + 2 half-width red cards
 *   + dark online card below
 */
export function HeroSection({ variant = "prefestival", className }: HeroSectionProps) {
  return (
    <section className={cn("bg-white overflow-hidden", className)}>
      <div className="px-5 py-6 md:px-16 md:py-16 flex flex-col gap-6 md:gap-8">

        {/* ═══ DESKTOP 2-COL / MOBILE STACKED ═══ */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 md:gap-8">

          {/* ─── LEFT / TOP: AFF Festival Card ─── */}
          <Link
            href="/festival"
            className="group bg-aff-red flex flex-col overflow-hidden lg:row-span-2"
          >
            {/* Text: 24px pad + 18px gap mobile | 48px pad + 24px gap desktop */}
            <div className="flex flex-col gap-[18px] md:gap-6 p-6 md:p-12">
              {/* Logo: 183×72 mobile (Figma), 248×97 desktop */}
              <LogoAFF width={248} height={97} className="hidden md:block" />
              <LogoAFF width={183} height={72} className="block md:hidden" />
              <div className="flex flex-col gap-5 md:gap-[30px]">
                {/* Date: 30px mobile, 40px desktop */}
                <p className="font-heading font-bold text-[30px] md:text-[40px] leading-[1.2] text-af-dark whitespace-nowrap">
                  19-26 OCT 2025
                </p>
                <ArrowActionIcon className="text-af-dark" />
              </div>
            </div>

            {/* Image: 188px mobile, 388px desktop */}
            <div className="relative w-full h-[188px] md:h-[388px] overflow-hidden">
              <Image
                src="/images/placeholders/hero-festival.jpg"
                alt="Astra Film Festival 2025"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </Link>

          {/* ─── RIGHT COLUMN ─── */}
          <div className="flex flex-col gap-6 md:gap-8">

            {/* AFJ Card:
                Desktop → horizontal 50/50: image (left) + orange (right), 340px tall
                Mobile  → full-width orange only (no image) per Figma mobile spec */}
            <Link href="/junior" className="group overflow-hidden block">
              {/* DESKTOP: side by side */}
              <div className="hidden md:flex flex-row h-[340px]">
                <div className="relative w-1/2">
                  <Image
                    src="/images/placeholders/hero-junior.jpg"
                    alt="Astra Film Junior"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="25vw"
                  />
                </div>
                <div className="w-1/2 bg-afj-orange flex flex-col gap-4 p-12">
                  <LogoAFJ width={188} height={74} />
                  <p className="font-heading font-bold text-[30px] leading-[1.2] text-af-dark">
                    21-25 OCT 2025
                  </p>
                  <div className="text-body text-white">
                    <p>Lumea e mare.</p>
                    <p>Hai să o vedem pe ecran.</p>
                  </div>
                  <ArrowActionIcon className="text-af-dark mt-auto" />
                </div>
              </div>

              {/* MOBILE: full-width orange card */}
              <div className="block md:hidden bg-afj-orange p-6">
                <div className="flex flex-col gap-3">
                  <LogoAFJ width={188} height={74} />
                  <div className="flex flex-col gap-5">
                    <p className="font-heading font-bold text-[30px] leading-[1.2] text-af-dark whitespace-nowrap">
                      21-25 OCT 2025
                    </p>
                    <div className="text-body text-white">
                      <p>Lumea e mare.</p>
                      <p>Hai să o vedem pe ecran.</p>
                    </div>
                    <ArrowActionIcon className="text-af-dark" />
                  </div>
                </div>
              </div>
            </Link>

            {/* BOTTOM RIGHT: variant-specific */}
            {variant === "prefestival" ? (
              /* Volunteer card — bordered */
              <Link
                href="/festival/volunteers"
                className="group flex flex-col gap-5 md:gap-6 p-6 md:p-12 border-[1.5px] border-af-dark overflow-hidden md:h-[340px]"
              >
                <h3 className="font-heading font-bold text-[30px] md:text-[40px] leading-[1.2] text-af-dark">
                  Hai în echipa din spatele ecranului
                </h3>
                <p className="text-body text-af-dark">
                  Înscrie-te ca voluntar și fă parte din echipa Astra Film.
                  Atmosferă, film, oameni faini — totul te așteaptă.
                </p>
                <ArrowActionIcon className="text-af-dark mt-auto" />
              </Link>
            ) : (
              /* Festival-live: two red cards side-by-side */
              <div className="grid grid-cols-2 gap-6 md:gap-8 md:h-[340px]">
                <Link
                  href="/festival/program/calendar"
                  className="group bg-aff-red flex flex-col gap-5 md:gap-6 p-6 md:p-12 overflow-hidden"
                >
                  <h3 className="font-heading font-bold text-[30px] md:text-[40px] leading-[1.2] text-white">
                    Program
                  </h3>
                  <p className="text-body text-white">
                    Tot ce aduce Astra Film Festival pe ecran, într-un singur
                    loc. Filme, DocTalks, Dome și multe altele.
                  </p>
                  <ArrowActionIcon className="text-white mt-auto" />
                </Link>

                <Link
                  href="/festival/program/thematic"
                  className="group bg-aff-red flex flex-col gap-5 md:gap-6 p-6 md:p-12 overflow-hidden"
                >
                  <h3 className="font-heading font-bold text-[30px] md:text-[40px] leading-[1.2] text-white">
                    Secțiuni tematice
                  </h3>
                  <p className="text-body text-white">
                    Privește lumea din toate unghiurile
                  </p>
                  <ArrowActionIcon className="text-white mt-auto" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* ═══ FESTIVAL-LIVE ONLY: AFF Online full-width row ═══ */}
        {variant === "festival-live" && (
          <div className="flex flex-col md:flex-row overflow-hidden md:h-[360px]">
            {/* Dark left panel */}
            <div className="bg-af-dark flex flex-col gap-4 p-6 md:p-12 justify-center md:w-1/2">
              <LogoAFF width={248} height={97} className="hidden md:block" />
              <LogoAFF width={183} height={72} className="block md:hidden" />
              <p className="font-heading font-bold text-[30px] leading-[1.4]">
                <span className="text-[#ff9891]">ONLINE</span>
                <span className="text-white"> 26 OCT - 9 NOV 2025</span>
              </p>
              <div className="text-body text-white">
                <p>Ceea ce vezi, te privește.</p>
                <p>Acum și de acasă.</p>
              </div>
              <ArrowActionIcon className="text-white" />
            </div>

            {/* Right: image */}
            <div className="relative md:w-1/2 h-[200px] md:h-auto overflow-hidden">
              <Image
                src="/images/placeholders/hero-junior.jpg"
                alt="Astra Film Festival Online 2025"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
