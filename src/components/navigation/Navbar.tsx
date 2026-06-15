"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoAF, LogoAFF, LogoAFJ } from "@/components/brand";
import { useNavigation } from "@/context/NavigationContext";
import { MenuIcon, CloseIcon } from "@/components/ui/icons";

/**
 * Navbar — Figma: UI-Navbar-AF-v0 (1440×82 desktop / 375×64 mobile)
 *
 * The active brand band expands to flex-1 and shows its nav links.
 * All other bands collapse to their compact fixed widths.
 *
 * ─ Home  (/) ──────────────────────────────────────────────
 *   [AF dark — flex-1]  [AFF red 116px]  [AFJ org 116px]  [☰ 82px]
 *
 * ─ AFF section (/festival/**)  ───────────────────────────
 *   [AF dark 82px]  [AFF red — flex-1 + nav links]  [AFJ org 116px]  [☰ 82px]
 *
 * ─ AFJ section (/junior/**)  ─────────────────────────────
 *   [AF dark 82px]  [AFF red 116px]  [AFJ org — flex-1 + nav links]  [☰ 82px]
 */
export function Navbar({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const { isBurgerOpen, toggleBurger } = useNavigation();

  const isAff =
    pathname.startsWith("/festival") ||
    pathname.startsWith("/program") ||
    pathname.startsWith("/sectiuni") ||
    pathname.startsWith("/doctalks") ||
    pathname.startsWith("/portret-de-autor") ||
    pathname.startsWith("/concerte") ||
    pathname.startsWith("/expozitii") ||
    pathname.startsWith("/docschool") ||
    pathname.startsWith("/film/") ||
    pathname.startsWith("/competitie") ||
    pathname.startsWith("/bilete");

  const isAfj =
    pathname.startsWith("/junior") ||
    pathname.startsWith("/afj");

  const isExpanded = isAff || isAfj;

  return (
    <nav
      className={`w-full sticky top-0 z-50 bg-white ${className}`}
      aria-label="Navigare principală"
    >
      <div className="flex items-stretch w-full h-[64px] md:h-[82px]">

        {/* ── AF dark block ── */}
        <Link
          href="/"
          aria-label="Astra Film — Acasă"
          className={`
            bg-[#231f20] flex flex-col justify-center transition-all duration-300
            ${isExpanded
              ? "shrink-0 w-[10px] md:w-[82px] overflow-hidden items-center"
              : "flex-1 min-w-0 items-start px-[14px] py-[10px] md:px-[19px] md:py-[15px]"}
          `}
        >
          {isExpanded ? (
            /* Desktop only: small logo in 82px block; mobile: 10px strip, no logo */
            <LogoAF size="default" className="hidden md:block" />
          ) : (
            /* Home state: compact on mobile, larger on desktop */
            <>
              <LogoAF size="default" className="block md:hidden" />
              <LogoAF size="mobile" className="hidden md:block" />
            </>
          )}
        </Link>

        {/* ── AFF red block ── */}
        {isAff ? (
          /* Expanded: flex-1, logo + date descriptor + nav links */
          <div className="bg-[#d22729] flex-1 min-w-0 flex items-center px-[14px] md:px-[20px] py-[26px] gap-4 md:gap-6">
            {/* Logo + date — wrapped in Link so clicking navigates to AFF home */}
            <Link
              href="/festival"
              aria-label="Astra Film Festival — Acasă"
              className="flex items-center gap-4 md:gap-6 shrink-0 hover:opacity-90 transition-opacity"
            >
              <LogoAFF size="full" className="hidden md:block" />
              <LogoAFF size="compact" className="block md:hidden" />
              <div className="hidden md:flex flex-col text-[11px] leading-[1.3] text-black font-['Barlow_Semi_Condensed',sans-serif] font-bold whitespace-nowrap">
                <span>32<sup>ND</sup> EDITION</span>
                <span>19–26 OCT 2025</span>
                <span>SIBIU</span>
              </div>
            </Link>
            {/* Nav links — desktop only */}
            <div className="hidden lg:flex flex-1 items-center justify-end gap-6">
              <Link href="/festival/program" className="text-white text-[14px] font-semibold font-['Barlow',sans-serif] whitespace-nowrap hover:opacity-80 transition-opacity">
                Program
              </Link>
              <Link href="/festival/program/competition" className="text-white text-[14px] font-semibold font-['Barlow',sans-serif] whitespace-nowrap hover:opacity-80 transition-opacity">
                Competiție
              </Link>
              <Link href="/festival/program/thematic" className="text-white text-[14px] font-semibold font-['Barlow',sans-serif] whitespace-nowrap hover:opacity-80 transition-opacity">
                Secțiuni tematice
              </Link>
              <Link
                href="/festival/tickets"
                className="flex items-center px-5 py-2 border-[1.5px] border-white text-white text-[14px] font-semibold font-['Barlow',sans-serif] whitespace-nowrap hover:bg-white/10 transition-colors"
              >
                Bilete
              </Link>
            </div>
          </div>
        ) : (
          /* Compact — mobile: 40×16 logo + px-[10px] (≈60px total)
                       desktop: 76×30 logo in w-[116px] block */
          <Link
            href="/festival"
            aria-label="Astra Film Festival"
            className="bg-[#d22729] shrink-0 flex items-center justify-center px-[10px] md:w-[116px] md:px-[20px] hover:bg-[#B52725] transition-colors"
          >
            <LogoAFF size="navbar" className="block md:hidden" />
            <LogoAFF size="compact" className="hidden md:block" />
          </Link>
        )}

        {/* ── AFJ orange block ── */}
        {isAfj ? (
          /* Expanded: flex-1, logo + date descriptor + nav links */
          <div className="bg-[#ff9819] flex-1 min-w-0 flex items-center px-[14px] md:px-[20px] py-[26px] gap-4 md:gap-6">
            {/* Logo + date — wrapped in Link so clicking navigates to AFJ home */}
            <Link
              href="/junior"
              aria-label="Astra Film Junior — Acasă"
              className="flex items-center gap-4 md:gap-6 shrink-0 hover:opacity-90 transition-opacity"
            >
              <LogoAFJ size="full" className="hidden md:block" />
              <LogoAFJ size="compact" className="block md:hidden" />
              <div className="hidden md:flex flex-col text-[11px] leading-[1.3] text-black font-['Barlow_Semi_Condensed',sans-serif] font-bold whitespace-nowrap">
                <span>EDIȚIA 15</span>
                <span>21–25 OCT 2025</span>
                <span>SIBIU</span>
              </div>
            </Link>
            <div className="hidden lg:flex flex-1 items-center justify-end gap-6">
              <Link href="/junior" className="text-white text-[14px] font-semibold font-['Barlow',sans-serif] whitespace-nowrap hover:opacity-80 transition-opacity">
                Program
              </Link>
              <Link href="/junior" className="text-white text-[14px] font-semibold font-['Barlow',sans-serif] whitespace-nowrap hover:opacity-80 transition-opacity">
                Filme
              </Link>
              <Link href="/junior" className="text-white text-[14px] font-semibold font-['Barlow',sans-serif] whitespace-nowrap hover:opacity-80 transition-opacity">
                Ateliere
              </Link>
              <Link href="/junior" className="text-white text-[14px] font-semibold font-['Barlow',sans-serif] whitespace-nowrap hover:opacity-80 transition-opacity">
                Benzi desenate
              </Link>
              <Link
                href="/junior"
                className="flex items-center px-5 py-2 border-[1.5px] border-white text-white text-[14px] font-semibold font-['Barlow',sans-serif] whitespace-nowrap hover:bg-white/10 transition-colors"
              >
                Bilete
              </Link>
            </div>
          </div>
        ) : (
          /* Compact — mobile: 40×16 logo + px-[10px] (≈60px total)
                       desktop: 76×30 logo in w-[116px] block */
          <Link
            href="/junior"
            aria-label="Astra Film Junior"
            className="bg-[#ff9819] shrink-0 flex items-center justify-center px-[10px] md:w-[116px] md:px-[20px] hover:bg-[#ED8A00] transition-colors"
          >
            <LogoAFJ size="navbar" className="block md:hidden" />
            <LogoAFJ size="compact" className="hidden md:block" />
          </Link>
        )}

        {/* ── Burger ── */}
        <button
          onClick={toggleBurger}
          aria-label={isBurgerOpen ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={isBurgerOpen}
          className="shrink-0 w-[64px] md:w-[82px] flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
        >
          {isBurgerOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </nav>
  );
}
