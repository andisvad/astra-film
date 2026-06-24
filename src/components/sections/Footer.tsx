"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Divider, ArrowRightIcon } from "@/components/ui";
import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from "@/components/ui/icons";
import { ROUTES, SOCIAL_LINKS, INDUSTRY_NEWSLETTER_URL } from "@/lib/constants";
import svgPaths from "@/lib/svg-paths/svg-hero-footer";

/** Footer AFF logo — horizontal red wordmark (177×30 mobile, 235×40 desktop) */
function FooterLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`h-[30px] w-[177px] lg:h-[40px] lg:w-[235px] relative overflow-clip ${className}`}>
      <div className="absolute inset-[0_43.52%_0_0]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 132.724 40">
          <path d={svgPaths.p1e398600} fill="#D22729" />
          <path d={svgPaths.p1f4e4280} fill="#D22729" />
          <path d={svgPaths.p36724c00} fill="#D22729" />
          <path d={svgPaths.p2eb2d0f0} fill="#D22729" />
          <path d={svgPaths.pf71580} fill="#D22729" />
        </svg>
      </div>
      <div className="absolute inset-[1.12%_0_1.11%_62.38%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88.3981 39.1114">
          <path d={svgPaths.p16da9880} fill="#D22729" />
          <path d={svgPaths.p272600} fill="#D22729" />
          <path d={svgPaths.p171440} fill="#D22729" />
          <path d={svgPaths.p336ac300} fill="#D22729" />
        </svg>
      </div>
    </div>
  );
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
 * Footer — Figma: Footer/3 (desktop 1440×777 / mobile 375×1458)
 *
 * Row 1: [Newsletter — gray, flex-1] [Donation — red, 388px]
 * Row 2: [Logo + address + social — 745px] [Links col 1] [Links col 2]
 * Row 3: [Divider] [Copyright] [Legal links]
 */
export function Footer({ className }: { className?: string }) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up newsletter API
    console.log("Newsletter signup:", email);
  };

  return (
    <footer className={cn("bg-white w-full", className)}>

      {/* ══ Row 1: Newsletter + Donation ══ */}
      <div className="flex flex-col lg:flex-row w-full">

        {/* Newsletter — gray bg */}
        <div className="bg-[#f4f2f2] flex-1 p-8 lg:p-16">
          <div className="max-w-[688px] flex flex-col gap-[10px]">
            <div className="flex flex-col gap-[10px]">
              <h2 className="font-['Barlow_Semi_Condensed',sans-serif] font-bold text-[36px] lg:text-[40px] leading-[1.2] text-[#231f20]">
                Abonează-te la newsletter
              </h2>
              <p className="font-['Barlow',sans-serif] font-normal text-[16px] lg:text-[18px] leading-[1.5] text-[#231f20]">
                Anunțuri de program, invitați, premiere, tot ce contează — direct în inbox.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-4 lg:gap-[26px] items-start lg:items-center mt-2">
              <div className="bg-white flex-1 h-[48px] lg:h-[60px] w-full flex items-center px-[12px] py-[8px] lg:px-[20px] lg:py-[12px]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Introdu adresa de email"
                  className="flex-1 font-['Barlow',sans-serif] text-[16px] leading-[1.5] text-[#231f20] placeholder:text-[rgba(0,0,0,0.6)] outline-none bg-transparent"
                />
                <ArrowRightIcon className="shrink-0" />
              </div>
              <p className="font-['Barlow',sans-serif] text-[12px] leading-[1.5] text-[#231f20] shrink-0 lg:max-w-[149px]">
                Prin înscrierea la newsletter, ești de acord cu{" "}
                <Link href="/privacy" className="underline hover:text-[#d22729] transition-colors">
                  Politica de Confidențialitate
                </Link>
              </p>
            </form>
          </div>
        </div>

        {/* Industry newsletter — red bg */}
        <div className="bg-[#d22729] w-full lg:w-[480px] shrink-0 p-8 lg:p-16 flex flex-col gap-5">
          <div className="flex flex-col gap-[10px]">
            <h2 className="font-['Barlow_Semi_Condensed',sans-serif] font-bold text-[36px] lg:text-[40px] leading-[1.2] text-white">
              Newsletter industrie
            </h2>
            <p className="font-['Barlow',sans-serif] font-normal text-[16px] lg:text-[18px] leading-[1.5] text-white">
              Proiecte în dezvoltare, sesiuni de pitching, acreditări profesionale — rămâi conectat la industria documentarului.
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <a
              href={INDUSTRY_NEWSLETTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-[30px] py-3 h-[54px] border-[1.5px] border-white text-white font-['Barlow',sans-serif] font-semibold text-[16px] leading-[1.5] whitespace-nowrap hover:bg-white/10 transition-colors"
            >
              Abonează-te
            </a>
            <Link
              href={ROUTES.festival.contact}
              className="flex items-center justify-center px-6 py-3 h-[54px] text-white font-['Barlow',sans-serif] font-semibold text-[16px] leading-[1.5] underline whitespace-nowrap hover:bg-white/10 transition-colors"
            >
              Contactează-ne
            </Link>
          </div>
        </div>
      </div>

      {/* ══ Row 2: Logo / Address / Social + Link columns ══ */}
      <div className="px-5 lg:px-16 py-[34px] lg:py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

          {/* Left: Logo + address + social */}
          <div className="flex flex-col gap-8 w-full lg:w-[745px] shrink-0">
            <FooterLogo />
            <div className="flex flex-col gap-1">
              <p className="font-['Barlow',sans-serif] font-semibold text-[14px] leading-[1.5] text-[#231f20]">Adresă:</p>
              <p className="font-['Barlow',sans-serif] font-normal text-[14px] leading-[1.5] text-[#231f20]">11 Piața Mică, Sibiu, Romania</p>
            </div>
            <div className="flex gap-[12px] lg:gap-[22px] items-center">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:opacity-70 transition-opacity">
                <FacebookIcon size={20} />
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-70 transition-opacity">
                <InstagramIcon size={20} />
              </a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="hover:opacity-70 transition-opacity">
                <TikTokIcon size={20} />
              </a>
              <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:opacity-70 transition-opacity">
                <YouTubeIcon size={20} />
              </a>
            </div>
          </div>

          {/* Right: Link columns */}
          <div className="flex flex-col sm:flex-row flex-1 gap-8 sm:gap-6">
            <div className="flex-1 flex flex-col">
              {LINKS_COL_1.map((link) => (
                <Link key={link.href} href={link.href} className="py-2 font-['Barlow',sans-serif] font-semibold text-[14px] leading-[1.5] text-[#231f20] hover:opacity-70 transition-opacity">
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex-1 flex flex-col">
              {LINKS_COL_2.map((link) => (
                <Link key={link.href} href={link.href} className="py-2 font-['Barlow',sans-serif] font-semibold text-[14px] leading-[1.5] text-[#231f20] hover:opacity-70 transition-opacity">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ Row 3: Credits ══ */}
      <div className="px-5 lg:px-16 pb-4 lg:pb-20">
        <Divider />
        <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <p className="font-['Barlow',sans-serif] font-normal text-[14px] leading-[1.5] text-[#231f20] whitespace-nowrap">
            © 2025 Astra Film Festival. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="font-['Roboto',sans-serif] font-normal text-[14px] leading-[1.5] text-[#231f20] underline hover:opacity-70 transition-opacity">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}
