"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { LogoAF, LogoAFF, LogoAFJ } from "@/components/brand";
import { MenuIcon } from "@/components/ui/icons";
import { useNavigation } from "@/context/NavigationContext";
import type { Brand } from "@/lib/types";

interface NavbarProps {
  /** Which brand context is active — determines expanded area */
  brand?: Brand;
  /** Optional nav links shown in the AFF/AFJ red/orange band */
  navLinks?: Array<{ label: string; href: string }>;
  className?: string;
}

/**
 * Navbar — Figma: UI-Navbar-AF-v0 (desktop 1440×82) / UI-Navbar-AF-Mobile-v0 (mobile 375×64)
 *
 * Structure:
 * ┌──────────┬────────────────────────────────────┬────────────┬──────────┐
 * │ Logo AF  │  Logo AFF (red) + nav links         │ Logo AFJ   │ Burger   │
 * │ 82×82    │  flex-1                              │ 116px      │ 82×82    │
 * └──────────┴────────────────────────────────────┴────────────┴──────────┘
 *
 * Mobile: logos shrink, no nav link text, burger icon centered in 64×64.
 */
export function Navbar({ brand = "af", navLinks, className }: NavbarProps) {
  const { toggleBurger } = useNavigation();

  // Default nav links for AFF prefestival
  const links = navLinks ?? [
    { label: "Câștigători 2024", href: "/festival/awards" },
    { label: "Edițiile trecute", href: "/festival/archive" },
  ];

  return (
    <nav
      className={cn(
        "w-full bg-white sticky top-0 z-50",
        className
      )}
      aria-label="Navigare principală"
    >
      <div className="flex items-center w-full max-w-[1440px] mx-auto">
        {/* ── Logo AF — dark block ── */}
        <Link
          href="/"
          className="flex items-center justify-center shrink-0
            bg-af-dark
            w-[64px] h-[64px] md:w-[82px] md:h-[82px]
            px-[14px] py-[10px] md:px-[18px] md:py-[26px]"
          aria-label="Astra Film — Acasă"
        >
          {/* Desktop: 45×30 logo, Mobile: 45×30 */}
          <LogoAF width={45} height={30} className="text-white" />
        </Link>

        {/* ── Logo AFF — red band (flex-1) ── */}
        <Link
          href="/festival"
          className={cn(
            "flex items-center gap-5 md:gap-6 flex-1 min-w-0",
            "bg-aff-red",
            "h-[64px] md:h-[82px]",
            "px-[10px] md:px-5 py-[26px]"
          )}
          aria-label="Astra Film Festival"
        >
          {/* Logo: small on mobile, full on desktop */}
          <div className="flex items-center gap-6 shrink-0">
            <LogoAFF
              width={41}
              height={16}
              className="block md:hidden text-white"
            />
            <LogoAFF
              width={132}
              height={52}
              className="hidden md:block text-white"
            />
            {/* Descriptor text — desktop only (19-26 OCT 2025 / EDIȚIA 32, SIBIU) */}
            <div className="hidden lg:flex flex-col pt-1 shrink-0">
              <span className="font-heading font-bold text-[14px] leading-[1.2] text-white tracking-wide">
                19-26 OCT 2025
              </span>
              <span className="font-heading font-bold text-[12px] leading-[1.4] text-white/80 tracking-wider uppercase">
                Ediția 32, Sibiu
              </span>
            </div>
          </div>

          {/* Nav links — desktop only, right-aligned in the red band */}
          {links.length > 0 && (
            <div className="hidden lg:flex items-center gap-6 ml-auto">
              {links.map((link) => (
                <span
                  key={link.href}
                  className="text-small text-white whitespace-nowrap hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </span>
              ))}
            </div>
          )}
        </Link>

        {/* ── Logo AFJ — orange block ── */}
        <Link
          href="/junior"
          className={cn(
            "flex items-center justify-center shrink-0",
            "bg-afj-orange",
            "h-[64px] md:h-[82px]",
            "px-[11px] md:px-5 py-[24px] md:py-[26px]"
          )}
          aria-label="Astra Film Junior"
        >
          <LogoAFJ
            width={40}
            height={16}
            className="block md:hidden text-white"
          />
          <LogoAFJ
            width={76}
            height={30}
            className="hidden md:block text-white"
          />
        </Link>

        {/* ── Burger menu button ── */}
        <button
          onClick={toggleBurger}
          className={cn(
            "flex items-center justify-center shrink-0 cursor-pointer",
            "w-[64px] h-[64px] md:w-[82px] md:h-[82px]",
            "hover:bg-af-light-gray transition-colors"
          )}
          aria-label="Deschide meniul"
          aria-expanded={false}
        >
          <MenuIcon className="text-af-dark" />
        </button>
      </div>
    </nav>
  );
}
