import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowActionIcon } from "@/components/ui/icons";
import { LogoAFF, LogoAFJ } from "@/components/brand";
import { Container } from "@/components/layout";

interface HeroSectionProps {
  className?: string;
}

/**
 * HeroSection — Figma: Layout / 380 / (node 153472:7960)
 *
 * Desktop (1440px): 64px padding, 32px grid gap
 * ┌──────────────────────┬──────────────────────┐
 * │  AFF Card (red)      │  AFJ Card (img+orange)│ ← 340px tall
 * │  Logo + date + arrow │  half-img | half-text │
 * │  Full-height image   ├──────────────────────┤
 * │  below (372px)       │  Volunteer Card       │ ← 340px tall
 * │                      │  bordered, text only  │
 * └──────────────────────┴──────────────────────┘
 *
 * Mobile (375px): 20px padding, stacked vertical
 * - AFF card: full-width, image below text
 * - AFJ card: full-width, horizontal split
 * - Volunteer card: full-width
 */
export function HeroSection({ className }: HeroSectionProps) {
  return (
    <section className={cn("bg-white overflow-hidden", className)}>
      <Container className="py-8 md:py-16">
        {/* Desktop: 2-column grid | Mobile: stacked */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 md:gap-8">

          {/* ═══ LEFT: AFF Festival Card ═══ */}
          <Link
            href="/festival"
            className="group bg-aff-red flex flex-col overflow-hidden lg:row-span-2"
          >
            {/* Text content — 48px padding on desktop, 24px on mobile */}
            <div className="flex flex-col gap-6 p-6 md:p-12 justify-center">
              <LogoAFF width={248} height={97} className="hidden md:block" />
              <LogoAFF width={160} height={63} className="block md:hidden" />
              <div className="flex flex-col gap-[30px]">
                <p className="text-h1 text-af-dark whitespace-nowrap">
                  19-26 OCT 2025
                </p>
                <ArrowActionIcon className="text-af-dark" />
              </div>
            </div>

            {/* Hero image */}
            <div className="relative w-full h-[200px] md:h-[388px] overflow-hidden">
              <Image
                src="/images/placeholders/hero-festival.jpg"
                alt="Astra Film Festival 2025"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </Link>

          {/* ═══ RIGHT TOP: AFJ Junior Card ═══ */}
          <Link
            href="/junior"
            className="group flex flex-row h-auto md:h-[340px] overflow-hidden"
          >
            {/* Left half: image */}
            <div className="relative w-1/2 min-h-[200px] md:min-h-0">
              <Image
                src="/images/placeholders/hero-junior.jpg"
                alt="Astra Film Junior"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>

            {/* Right half: orange content */}
            <div className="w-1/2 bg-afj-orange flex flex-col gap-4 p-6 md:p-12">
              <LogoAFJ width={188} height={74} className="hidden md:block" />
              <LogoAFJ width={120} height={47} className="block md:hidden" />
              <p className="text-h2 text-af-dark">21-25 OCT 2025</p>
              <div className="text-body text-white">
                <p>Lumea e mare.</p>
                <p>Hai să o vedem pe ecran.</p>
              </div>
              <ArrowActionIcon className="text-af-dark mt-auto" />
            </div>
          </Link>

          {/* ═══ RIGHT BOTTOM: Volunteer Card ═══ */}
          <Link
            href="/festival/volunteers"
            className="group flex flex-col gap-6 p-6 md:p-12 border-[1.5px] border-af-dark overflow-hidden h-auto md:h-[340px]"
          >
            <h3 className="text-h1 text-af-dark">
              Hai în echipa din spatele ecranului
            </h3>
            <p className="text-body text-af-dark">
              Înscrie-te ca voluntar și fă parte din echipa Astra Film.
              Atmosferă, film, oameni faini — totul te așteaptă.
            </p>
            <ArrowActionIcon className="text-af-dark mt-auto" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
