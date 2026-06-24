"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CloseIcon } from "@/components/ui/icons";
import { LogoAFF, LogoAFJ, LogoAFD } from "@/components/brand";
import { useNavigation } from "@/context/NavigationContext";
import { useFestival } from "@/context/FestivalContext";
import { ROUTES, BRAND_LIVE } from "@/lib/constants";

/**
 * BurgerMenu — Figma:
 *   Desktop: UI-Burgermenu-AF-v2  (157229:23117, 1440×871)
 *   Mobile:  UI-Burgermenu-AF-Mobile (157229:23280, 375×2343)
 *
 * Desktop layout:
 *   [AFF col 1 — 263px] [AFF col 2 — 391px] [AFJ col — flex-1] [RO/EN] [✕]
 *   ── border-t ──────────────────────────────────────────────────────────────
 *   [Voluntari · Parteneri · Contact · Acreditări · …]
 *
 * Mobile layout (single scroll column):
 *   AFF logo → all AFF links
 *   ── 2px dark divider (64px wide) ──
 *   AFJ logo → all AFJ links
 *   ── 2px dark divider (64px wide) ──
 *   General utility links
 */

/* ─── Brand logo blocks ─── */

function AffLogoBlock({ onClick, showMeta = true }: { onClick: () => void; showMeta?: boolean }) {
  return (
    <Link
      href="/festival"
      onClick={onClick}
      aria-label="Astra Film Festival"
      className="bg-white inline-flex items-center gap-4 px-5 py-3 self-start hover:opacity-70 transition-opacity"
    >
      <LogoAFF size="full" className="[&_path]:fill-[#D22729]" />
      {showMeta && (
        <div className="flex flex-col text-[11px] leading-[1.3] text-af-dark font-heading font-bold whitespace-nowrap">
          <span>32<sup>ND</sup> EDITION</span>
          <span>19–26 OCT 2025</span>
          <span>SIBIU</span>
        </div>
      )}
    </Link>
  );
}

function AfjLogoBlock({ onClick }: { onClick: () => void }) {
  return (
    <Link
      href="/junior"
      onClick={onClick}
      aria-label="Astra Film Junior"
      className="bg-white inline-flex items-center gap-4 px-5 py-3 self-start hover:opacity-70 transition-opacity"
    >
      <LogoAFJ size="full" className="[&_path]:fill-[#FF9819]" />
      <div className="flex flex-col text-[11px] leading-[1.3] text-af-dark font-heading font-bold whitespace-nowrap">
        <span>EDIȚIA 15</span>
        <span>21–25 OCT 2025</span>
        <span>SIBIU</span>
      </div>
    </Link>
  );
}

/* ─── Link primitives ─── */

function NavHeader({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="font-heading font-bold text-[26px] leading-[1.2] text-af-dark hover:opacity-60 transition-opacity"
    >
      {label}
    </Link>
  );
}

function NavSub({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="font-heading font-normal text-[18px] leading-[1.2] text-af-dark hover:opacity-60 transition-opacity"
    >
      {label}
    </Link>
  );
}

function SubGroup({ children }: { children: React.ReactNode }) {
  return (
    <div className="pl-[30px] py-[5px] flex flex-col gap-[18px]">
      {children}
    </div>
  );
}

/* ─── Static link data ─── */

const BOTTOM_LINKS = [
  { label: "Voluntari", href: ROUTES.festival.volunteers },
  { label: "Parteneri / Sponsori", href: ROUTES.festival.partners },
  { label: "Contact", href: ROUTES.festival.contact },
  { label: "Acreditări presă", href: ROUTES.festival.accreditation },
  { label: "Întrebări frecvente", href: "/faq" },
  { label: "Politica de confidențialitate", href: "/privacy" },
  { label: "Termeni și condiții", href: "/terms" },
  { label: "Setări cookies", href: "/cookies" },
];

/* ─── AFF link tree (mobile) — phase-aware ─── */
function AffLinks({ onClick }: { onClick: () => void }) {
  const { isPreFestival, isLive } = useFestival();
  return (
    <>
      {!isPreFestival && (
        <>
          <NavHeader href={ROUTES.festival.calendar}    label="Program"                  onClick={onClick} />
          <NavHeader href={ROUTES.festival.doctalks}    label="DocTalks"                 onClick={onClick} />
          <NavHeader href={ROUTES.festival.thematic}    label="Secțiuni tematice"        onClick={onClick} />
          <SubGroup>
            <NavSub href={`${ROUTES.festival.thematic}/femeie-mam-cu-ce-pre`}                        label="Femeie/Mamă - Cu ce preț?"                       onClick={onClick} />
            <NavSub href={`${ROUTES.festival.thematic}/occident-o-privire-critic`}                   label="#occident - o privire critică"                    onClick={onClick} />
            <NavSub href={`${ROUTES.festival.thematic}/dictaturi-ghid-de-supravie-uire`}             label="Dictaturi - ghid de supraviețuire"                onClick={onClick} />
            <NavSub href={`${ROUTES.festival.thematic}/pe-ambele-p-r-i-ale-frontului-s-ngeros`}     label="Pe ambele părți ale frontului sângeros"           onClick={onClick} />
            <NavSub href={`${ROUTES.festival.thematic}/masculinitatea-n-criz`}                       label="Masculinitatea în criză"                          onClick={onClick} />
            <NavSub href={`${ROUTES.festival.thematic}/arta-ca-unealt-de-autoexplorare-i-vindecare`} label="Arta ca unealtă de autoexplorare și vindecare"   onClick={onClick} />
            <NavSub href={`${ROUTES.festival.thematic}/neo-fascism-online-i-offline`}                label="Neo-fascism Online și Offline"                    onClick={onClick} />
            <NavSub href={`${ROUTES.festival.thematic}/cum-devii-adult-cum-devii-p-rinte`}           label="Cum devii adult, cum devii părinte"               onClick={onClick} />
            <NavSub href={`${ROUTES.festival.thematic}/c-nd-presa-devine-o-fabric-de-tiri-false`}    label="Când presa devine o fabrică de știri false"       onClick={onClick} />
            <NavSub href={`${ROUTES.festival.thematic}/vie-ile-noastre-online`}                      label="Viețile noastre online"                           onClick={onClick} />
            <NavSub href={`${ROUTES.festival.thematic}/weekend-film-pentru-familie`}                 label="Weekend film pentru familie"                      onClick={onClick} />
          </SubGroup>
          <NavHeader href={ROUTES.festival.competition} label="Secțiuni competiționale"  onClick={onClick} />
          <SubGroup>
            <NavSub href={`${ROUTES.festival.competition}?tab=romania`}   label="Competiția România"                        onClick={onClick} />
            <NavSub href={`${ROUTES.festival.competition}?tab=est`}       label="Competiția Central și Est-Europeană"       onClick={onClick} />
            <NavSub href={`${ROUTES.festival.competition}?tab=voci`}      label="Voci emergente ale Filmului Documentar"    onClick={onClick} />
            <NavSub href={`${ROUTES.festival.competition}?tab=docschool`} label="DocSchool"                                 onClick={onClick} />
            <NavSub href={`${ROUTES.festival.competition}?tab=docshort`}  label="DocShort"                                  onClick={onClick} />
          </SubGroup>
          <NavHeader href={ROUTES.festival.docTank}       label="DocTank"               onClick={onClick} />
          <NavHeader href={ROUTES.festival.docStudentHub} label="DocStudentHub"         onClick={onClick} />
        </>
      )}
      {isLive && (
        <NavHeader href={ROUTES.festival.tickets} label="Bilete și abonamente" onClick={onClick} />
      )}
      <div className="h-[4px]" />
      {!isPreFestival && (
        <>
          <NavSub href={ROUTES.festival.jury}   label="Juriu"  onClick={onClick} />
          <NavSub href={ROUTES.festival.awards} label="Premii" onClick={onClick} />
        </>
      )}
      <NavSub href={ROUTES.festival.team}    label="Echipa festivalului"        onClick={onClick} />
      <NavSub href={ROUTES.festival.media}   label="Galerie media"              onClick={onClick} />
      <NavSub href={ROUTES.festival.news}    label="Știri"                      onClick={onClick} />
      <NavSub href={ROUTES.festival.about}   label="Despre Astra Film Festival" onClick={onClick} />
      <NavSub href={ROUTES.festival.archive} label="Arhivă"                     onClick={onClick} />
    </>
  );
}

/* ─── AFF Chișinău logo block ─── */
function ChisinauLogoBlock({ onClick }: { onClick: () => void }) {
  return (
    <Link
      href="/chisinau"
      onClick={onClick}
      aria-label="AFF Chișinău"
      className="bg-[#1E90FF] inline-flex items-center gap-4 px-5 py-3 self-start hover:opacity-70 transition-opacity"
    >
      <LogoAFF size="full" className="[&_path]:fill-white" />
      <div className="flex flex-col text-[11px] leading-[1.3] text-white font-heading font-bold whitespace-nowrap">
        <span>10–15 NOV 2025</span>
        <span>CHIȘINĂU</span>
      </div>
    </Link>
  );
}

/* ─── Astra Dome logo block ─── */
function DomeLogoBlock({ onClick }: { onClick: () => void }) {
  return (
    <Link
      href="/dome"
      onClick={onClick}
      aria-label="Astra Dome"
      className="bg-[#D62AF9] inline-flex items-center gap-4 px-5 py-4 self-start hover:opacity-70 transition-opacity"
    >
      <LogoAFD size="full" />
    </Link>
  );
}

/* ─── AFF Chișinău link tree ─── */
function ChisinauLinks({ onClick }: { onClick: () => void }) {
  return (
    <>
      <NavHeader href="/chisinau/program"  label="Program"    onClick={onClick} />
      <NavHeader href="/chisinau/program"  label="Filme"      onClick={onClick} />
      <NavHeader href="/chisinau"          label="Evenimente" onClick={onClick} />
      <NavHeader href="/chisinau/tickets"  label="Bilete"     onClick={onClick} />
    </>
  );
}

/* ─── Astra Dome link tree ─── */
function DomeLinks({ onClick }: { onClick: () => void }) {
  return (
    <>
      <NavHeader href="/dome/program" label="Program" onClick={onClick} />
      <NavHeader href="/dome/program" label="Filme"   onClick={onClick} />
      <NavHeader href="/dome/tickets" label="Bilete"  onClick={onClick} />
    </>
  );
}

/* ─── AFJ link tree ─── */
function AfjLinks({ onClick }: { onClick: () => void }) {
  return (
    <>
      <NavHeader href={ROUTES.junior.calendar}    label="Program"      onClick={onClick} />
      <NavHeader href={ROUTES.junior.competition} label="Filme 6+"     onClick={onClick} />
      <NavHeader href={ROUTES.junior.competition} label="Filme 11+"    onClick={onClick} />
      <NavHeader href={ROUTES.junior.competition} label="Filme 14+"    onClick={onClick} />
      <NavHeader href="/junior/profesori"         label="Pentru profesori" onClick={onClick} />
      <SubGroup>
        <NavSub href="/junior/profesori" label="Proiecție pentru profesori" onClick={onClick} />
        <NavSub href="/junior/profesori" label="Regulament"                 onClick={onClick} />
        <NavSub href="/junior/profesori" label="Bilete și acces"            onClick={onClick} />
        <NavSub href="/junior/profesori" label="Adeverințe"                 onClick={onClick} />
      </SubGroup>
      <NavHeader href="/junior/atelier-media"   label="Atelier media"          onClick={onClick} />
      <NavHeader href="/junior/benzi-desenate"  label="Concurs benzi desenate" onClick={onClick} />
      <div className="h-[4px]" />
      <NavSub href="/junior/despre"        label="Despre Astra Film Junior" onClick={onClick} />
      <NavSub href={ROUTES.festival.media} label="Galerie media"             onClick={onClick} />
    </>
  );
}

/* ─── Main component ─── */
export function BurgerMenu() {
  const { isBurgerOpen, closeBurger } = useNavigation();
  const { isPreFestival, isLive } = useFestival();
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape; lock body scroll while open
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeBurger();
    }
    if (isBurgerOpen) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", handleKey);
        document.body.style.overflow = "";
      };
    }
  }, [isBurgerOpen, closeBurger]);

  // Move focus into menu when opened
  useEffect(() => {
    if (isBurgerOpen && overlayRef.current) {
      const firstFocusable = overlayRef.current.querySelector<HTMLElement>("button, a");
      firstFocusable?.focus();
    }
  }, [isBurgerOpen]);

  return (
    <>
      {/* Backdrop — quick fade */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/40 transition-opacity duration-200",
          isBurgerOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={closeBurger}
        aria-hidden="true"
      />

      {/*
        Close button — sibling of the panel, NOT a child.
        Being outside the scaling panel means it is unaffected by the
        scale(0.98) transform and won't glitch on close.
        Dimensions mirror the navbar burger exactly: w-[64px] md:w-[82px],
        full navbar height, same icon size (30 px), same hover state.
      */}
      <button
        onClick={closeBurger}
        aria-label="Închide meniul"
        className={cn(
          "fixed top-0 right-0 z-[80]",
          "w-[64px] md:w-[82px] h-[64px] md:h-[82px]",
          "flex items-center justify-center",
          "hover:bg-gray-50 transition-colors cursor-pointer",
          isBurgerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <CloseIcon size={30} />
      </button>

      {/* Menu panel — fade + very subtle scale from top */}
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Meniu navigare"
        className={cn(
          "fixed inset-0 z-[70] bg-white overflow-y-auto origin-top",
          "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
          isBurgerOpen
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-[0.98] pointer-events-none"
        )}
      >

        {/* ══════════════════════════════════════════════
            DESKTOP  (lg+)
            ══════════════════════════════════════════════ */}
        <div className="hidden lg:flex flex-col px-[64px]">

          {/* ── Top nav row ── */}
          <div className="flex items-start">

            {/* AFF col 1: logo + Program / DocTalks / Secțiuni tematice (hidden in pre-festival) */}
            {!isPreFestival && (
              <div className="w-[263px] shrink-0 pl-[40px] py-[46px] flex flex-col gap-[6px]">
                <AffLogoBlock onClick={closeBurger} showMeta={false} />
                <div className="pt-[20px] flex flex-col gap-[10px]">
                  <NavHeader href={ROUTES.festival.calendar} label="Program"           onClick={closeBurger} />
                  <NavHeader href={ROUTES.festival.doctalks} label="DocTalks"          onClick={closeBurger} />
                  <NavHeader href={ROUTES.festival.thematic} label="Secțiuni tematice" onClick={closeBurger} />
                  <SubGroup>
                    <NavSub href={`${ROUTES.festival.thematic}/femeie-mam-cu-ce-pre`}                        label="Femeie/Mamă - Cu ce preț?"                      onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.thematic}/occident-o-privire-critic`}                   label="#occident - o privire critică"                   onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.thematic}/dictaturi-ghid-de-supravie-uire`}             label="Dictaturi - ghid de supraviețuire"               onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.thematic}/pe-ambele-p-r-i-ale-frontului-s-ngeros`}     label="Pe ambele părți ale frontului sângeros"          onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.thematic}/masculinitatea-n-criz`}                       label="Masculinitatea în criză"                         onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.thematic}/arta-ca-unealt-de-autoexplorare-i-vindecare`} label="Arta ca unealtă de autoexplorare și vindecare"  onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.thematic}/neo-fascism-online-i-offline`}                label="Neo-fascism Online și Offline"                   onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.thematic}/cum-devii-adult-cum-devii-p-rinte`}           label="Cum devii adult, cum devii părinte"              onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.thematic}/c-nd-presa-devine-o-fabric-de-tiri-false`}    label="Când presa devine o fabrică de știri false"      onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.thematic}/vie-ile-noastre-online`}                      label="Viețile noastre online"                          onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.thematic}/weekend-film-pentru-familie`}                 label="Weekend film pentru familie"                     onClick={closeBurger} />
                  </SubGroup>
                </div>
              </div>
            )}

            {/* AFF col 2: Secțiuni competiționale → Bilete + secondary links */}
            <div className="w-[391px] shrink-0 pl-[40px] py-[46px] flex flex-col gap-[10px]">
              {!isPreFestival && (
                <>
                  <NavHeader href={ROUTES.festival.competition} label="Secțiuni competiționale" onClick={closeBurger} />
                  <SubGroup>
                    <NavSub href={`${ROUTES.festival.competition}?tab=romania`}   label="Competiția România"                      onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.competition}?tab=est`}       label="Competiția Central și Est-Europeană"     onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.competition}?tab=voci`}      label="Voci emergente ale Filmului Documentar"  onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.competition}?tab=docschool`} label="DocSchool"                               onClick={closeBurger} />
                    <NavSub href={`${ROUTES.festival.competition}?tab=docshort`}  label="DocShort"                                onClick={closeBurger} />
                  </SubGroup>
                  <NavHeader href={ROUTES.festival.docTank}       label="DocTank"              onClick={closeBurger} />
                  <NavHeader href={ROUTES.festival.docStudentHub} label="DocStudentHub"        onClick={closeBurger} />
                </>
              )}
              {isLive && (
                <NavHeader href={ROUTES.festival.tickets} label="Bilete și abonamente" onClick={closeBurger} />
              )}
              {isPreFestival && (
                /* In pre-festival, col 2 shows only the AFF logo + secondary links */
                <AffLogoBlock onClick={closeBurger} showMeta={false} />
              )}
              <div className="h-[20px]" />
              {!isPreFestival && (
                <>
                  <NavSub href={ROUTES.festival.jury}   label="Juriu"  onClick={closeBurger} />
                  <NavSub href={ROUTES.festival.awards} label="Premii" onClick={closeBurger} />
                </>
              )}
              <NavSub href={ROUTES.festival.team}    label="Echipa festivalului"        onClick={closeBurger} />
              <NavSub href={ROUTES.festival.media}   label="Galerie media"              onClick={closeBurger} />
              <NavSub href={ROUTES.festival.news}    label="Știri"                      onClick={closeBurger} />
              <NavSub href={ROUTES.festival.about}   label="Despre Astra Film Festival" onClick={closeBurger} />
              <NavSub href={ROUTES.festival.archive} label="Arhivă"                     onClick={closeBurger} />
            </div>

            {/* AFJ col: logo + full AFJ link tree */}
            <div className="flex-1 min-w-0 px-[40px] py-[46px] flex flex-col gap-[6px]">
              <AfjLogoBlock onClick={closeBurger} />
              <div className="pt-[20px] flex flex-col gap-[10px]">
                <AfjLinks onClick={closeBurger} />
              </div>
            </div>

            {/* AFF Chișinău col — hidden until BRAND_LIVE.chisinau = true */}
            {BRAND_LIVE.chisinau && (
              <div className="flex-1 min-w-0 px-[40px] py-[46px] flex flex-col gap-[6px]">
                <ChisinauLogoBlock onClick={closeBurger} />
                <div className="pt-[20px] flex flex-col gap-[10px]">
                  <ChisinauLinks onClick={closeBurger} />
                </div>
              </div>
            )}

            {/* Astra Dome col — hidden until BRAND_LIVE.dome = true */}
            {BRAND_LIVE.dome && (
              <div className="flex-1 min-w-0 px-[40px] py-[46px] flex flex-col gap-[6px]">
                <DomeLogoBlock onClick={closeBurger} />
                <div className="pt-[20px] flex flex-col gap-[10px]">
                  <DomeLinks onClick={closeBurger} />
                </div>
              </div>
            )}

            {/* Language switcher — pr-[82px] reserves space for the absolute close button */}
            <div className="shrink-0 pt-[32px] pr-[92px] whitespace-nowrap">
              <span className="font-heading font-black text-[14px] leading-[1.2] text-af-dark">RO</span>
              <span className="font-heading font-semibold text-[14px] leading-[1.2] text-af-dark">{"  /  EN"}</span>
            </div>
          </div>

          {/* ── Bottom utility row ── */}
          <div className="px-[40px] pb-10">
            <div className="border-t-[1.5px] border-af-dark pt-[20px] flex flex-wrap gap-x-[40px] gap-y-3">
              {BOTTOM_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeBurger}
                  className="font-heading font-normal text-[16px] leading-[1.2] text-af-dark hover:opacity-60 transition-opacity whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            MOBILE  (< lg)
            ══════════════════════════════════════════════ */}
        <div className="lg:hidden flex flex-col gap-[30px] px-[30px] pt-[84px] pb-[20px]">

          {/* AFF section */}
          <div className="flex flex-col gap-[6px]">
            <AffLogoBlock onClick={closeBurger} />
            <div className="pt-[20px] flex flex-col gap-[10px]">
              <AffLinks onClick={closeBurger} />
            </div>
          </div>

          {/* Divider */}
          <div className="bg-af-dark h-[2px] w-[64px] shrink-0" />

          {/* AFJ section */}
          <div className="flex flex-col gap-[6px]">
            <AfjLogoBlock onClick={closeBurger} />
            <div className="pt-[20px] flex flex-col gap-[10px]">
              <AfjLinks onClick={closeBurger} />
            </div>
          </div>

          {/* Divider */}
          <div className="bg-af-dark h-[2px] w-[64px] shrink-0" />

          {/* AFF Chișinău section — hidden until BRAND_LIVE.chisinau = true */}
          {BRAND_LIVE.chisinau && (
            <>
              <div className="flex flex-col gap-[6px]">
                <ChisinauLogoBlock onClick={closeBurger} />
                <div className="pt-[20px] flex flex-col gap-[10px]">
                  <ChisinauLinks onClick={closeBurger} />
                </div>
              </div>
              <div className="bg-af-dark h-[2px] w-[64px] shrink-0" />
            </>
          )}

          {/* Astra Dome section — hidden until BRAND_LIVE.dome = true */}
          {BRAND_LIVE.dome && (
            <>
              <div className="flex flex-col gap-[6px]">
                <DomeLogoBlock onClick={closeBurger} />
                <div className="pt-[20px] flex flex-col gap-[10px]">
                  <DomeLinks onClick={closeBurger} />
                </div>
              </div>
              <div className="bg-af-dark h-[2px] w-[64px] shrink-0" />
            </>
          )}

          {/* General / utility links */}
          <div className="flex flex-col gap-[14px] pb-8">
            {BOTTOM_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeBurger}
                className="font-heading font-normal text-[18px] leading-[1.2] text-af-dark hover:opacity-60 transition-opacity"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}
