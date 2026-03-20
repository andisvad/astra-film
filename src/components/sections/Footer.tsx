import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button, Input, Divider } from "@/components/ui";
import {
  ArrowRightIcon,
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/ui/icons";
import { LogoAF } from "@/components/brand";
import { ROUTES, SOCIAL_LINKS } from "@/lib/constants";

interface FooterProps {
  className?: string;
}

/** Footer link data */
const LINKS_COL_1 = [
  { label: "Echipa festivalului", href: ROUTES.festival.team },
  { label: "Povestea noastră", href: ROUTES.festival.about },
  { label: "Juriul ediției", href: ROUTES.festival.jury },
  { label: "Parteneri", href: ROUTES.festival.partners },
];

const LINKS_COL_2 = [
  { label: "Arhivă", href: ROUTES.festival.archive },
  { label: "Galerie media", href: ROUTES.festival.media },
  { label: "Știri", href: ROUTES.festival.news },
  { label: "Voluntari", href: ROUTES.festival.volunteers },
  { label: "Acreditări presă", href: ROUTES.festival.accreditation },
  { label: "Întrebări frecvente", href: "/faq" },
  { label: "Contact", href: ROUTES.festival.contact },
];

const LEGAL_LINKS = [
  { label: "Politica de confidențialitate", href: "/privacy" },
  { label: "Termeni și condiții", href: "/terms" },
  { label: "Setări cookies", href: "/cookies" },
];

/**
 * Footer — Figma: Footer/3 (desktop node 153688:8640, mobile node 153472:8717)
 *
 * Desktop layout (1440×777):
 *   Row 1: [Newsletter (gray, flex-1)] [Donation (red, 388px)]
 *   Row 2: [Logo + address + social (745px)] [Links col 1 (flex)] [Links col 2 (flex)]
 *   Row 3: [Divider] [Copyright — left] [Legal links — right]
 *
 * Mobile layout (375×1458):
 *   Stacked: Newsletter → Donation → Logo+address+social → Links → Legal
 */
export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn("bg-white w-full", className)}>
      {/* ══════════════════════════════════════════════════
         ROW 1: Newsletter + Donation
         Desktop: side-by-side | Mobile: stacked
         ══════════════════════════════════════════════════ */}
      <div className="flex flex-col md:flex-row w-full max-w-[1440px] mx-auto">
        {/* Newsletter section — gray bg */}
        <div className="flex-1 bg-af-light-gray p-[30px] md:p-16">
          <div className="flex flex-col gap-[10px]">
            {/* Heading */}
            <div className="flex flex-col gap-[10px] mb-0">
              <h2 className="font-heading font-bold text-[36px] md:text-[40px] leading-[1.2] text-af-dark">
                Abonează-te la newsletter
              </h2>
              <p className="text-body md:text-body-lg text-af-dark max-w-[465px]">
                Anunțuri de program, invitați, premiere, tot ce contează — direct în inbox.
              </p>
            </div>

            {/* Form row */}
            <div className="flex flex-col md:flex-row gap-3 md:gap-[26px] items-start md:items-center mt-2">
              {/* Email input — desktop: 60px, mobile: 48px */}
              <div className="flex items-center bg-white w-full md:flex-1 h-[48px] md:h-[60px] px-3 md:px-5 py-2 md:py-3">
                <input
                  type="email"
                  placeholder="Introdu adresa de email"
                  className="flex-1 font-body text-[16px] leading-[1.5] text-af-dark placeholder:text-af-text-muted bg-transparent outline-none min-w-0"
                />
                <ArrowRightIcon className="text-af-dark ml-3 shrink-0" />
              </div>

              {/* Privacy notice */}
              <p className="text-caption text-af-dark shrink-0 max-w-[149px]">
                Prin înscrierea la newsletter, ești de acord cu{" "}
                <Link href="/privacy" className="underline">
                  Politica de Confidențialitate
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Donation card — red bg */}
        <div className="bg-aff-red p-[30px] md:p-16 md:w-[388px] md:shrink-0">
          <div className="flex flex-col gap-5 md:gap-5">
            <div className="flex flex-col gap-[10px] md:gap-[10px]">
              <h2 className="font-heading font-bold text-[36px] md:text-[40px] leading-[1.2] text-white">
                Fă o donație
              </h2>
              <p className="text-body md:text-body-lg text-white">
                Mic gest. Mare impact. Ca într-un documentar bun.
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <Button
                variant="outline"
                className="text-white border-white hover:bg-white/10"
                href="/donate"
              >
                Donează
              </Button>
              <Button
                variant="text"
                className="text-white"
                href={ROUTES.festival.contact}
              >
                Contactează-ne
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
         ROW 2: Logo/Address/Social + Link Columns
         Desktop: horizontal, 64px gap | Mobile: stacked, 48px gap
         ══════════════════════════════════════════════════ */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-[34px] md:py-0 md:pt-10">
        <div className="flex flex-col lg:flex-row gap-[48px] lg:gap-16">
          {/* Left: Logo + address + social */}
          <div className="flex flex-col gap-5 md:gap-8 lg:w-[745px] shrink-0">
            {/* Astra Film logo — 177px mobile, 235px desktop */}
            <div className="overflow-clip">
              <LogoAF
                width={177}
                height={30}
                className="block md:hidden text-af-dark"
              />
              <LogoAF
                width={235}
                height={40}
                className="hidden md:block text-af-dark"
              />
            </div>

            {/* Address */}
            <div className="flex flex-col gap-1">
              <p className="text-small text-af-dark">Adresă:</p>
              <p className="font-body text-[14px] text-af-dark">
                11 Piața Mică, Sibiu, Romania
              </p>
            </div>

            {/* Social links */}
            <div className="flex gap-3 md:gap-[22px]">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-af-dark hover:opacity-70 transition-opacity"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-af-dark hover:opacity-70 transition-opacity"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-af-dark hover:opacity-70 transition-opacity"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-af-dark hover:opacity-70 transition-opacity"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
            </div>
          </div>

          {/* Right: Link columns — desktop: side-by-side, mobile: stacked with 40px gap */}
          <div className="flex flex-col md:flex-row flex-1 gap-10 md:gap-6">
            {/* Column 1 */}
            <div className="flex-1">
              <ul>
                {LINKS_COL_1.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-2 text-small text-af-dark hover:text-aff-red transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 */}
            <div className="flex-1">
              <ul>
                {LINKS_COL_2.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-2 text-small text-af-dark hover:text-aff-red transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
         ROW 3: Credits — divider + copyright + legal links
         Desktop: horizontal, between | Mobile: stacked
         ══════════════════════════════════════════════════ */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 pb-4 md:pb-20">
        <div className="flex flex-col gap-6 md:gap-8">
          <Divider />

          {/* Desktop: row, Mobile: column (reversed order) */}
          <div className="flex flex-col-reverse md:flex-row md:items-start md:justify-between gap-8 md:gap-0 text-[14px] leading-[1.5]">
            {/* Copyright */}
            <p className="font-body text-af-dark">
              © 2025 Astra Film Festival. All rights reserved.
            </p>

            {/* Legal links */}
            <div className="flex flex-col md:flex-row gap-4 md:gap-6">
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-meta text-af-dark underline hover:opacity-70 transition-opacity"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
