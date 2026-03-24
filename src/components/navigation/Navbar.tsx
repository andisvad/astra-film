"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { LogoAFF, LogoAFJ } from "@/components/brand";
import { MenuIcon } from "@/components/ui/icons";
import { useNavigation } from "@/context/NavigationContext";
import type { Brand } from "@/lib/types";

interface NavbarProps {
  brand?: Brand;
  navLinks?: Array<{ label: string; href: string }>;
  className?: string;
}

/**
 * Navbar — Figma: UI-Navbar-AF-v0 (desktop 1440×82 / mobile 375×64)
 *
 * Full-width layout — color bands stretch edge to edge, no container constraint:
 * ┌─────────────────────────────────────────────┬──────────┬──────────┬──────────┐
 * │  Logo AF (dark, flex-1)                     │ AFF(red) │ AFJ(org) │ Burger   │
 * │  "ASTRA FILM" stacked white SVG + nav links │  116px   │  116px   │  82px    │
 * └─────────────────────────────────────────────┴──────────┴──────────┴──────────┘
 *
 * Mobile (375×64): Logo AF flex-1, AFF compact, AFJ compact, burger 64px
 */
export function Navbar({ brand = "af", navLinks, className }: NavbarProps) {
  const { toggleBurger } = useNavigation();

  const links = navLinks ?? [
    { label: "Câștigători 2024", href: "/festival/awards" },
    { label: "Edițiile trecute", href: "/festival/archive" },
  ];

  return (
    <nav
      className={cn("w-full sticky top-0 z-50", className)}
      aria-label="Navigare principală"
    >
      {/* Full-width flex row — NO max-width container, bands go edge to edge */}
      <div className="flex items-stretch w-full">

        {/* ── Logo AF — dark block, flex-1 ── */}
        <Link
          href="/"
          className="flex items-center flex-1 min-w-0 bg-af-dark
            px-[14px] py-[10px] md:px-[19px] md:py-[15px]
            h-[64px] md:h-[82px]"
          aria-label="Astra Film — Acasă"
        >
          {/* Stacked "ASTRA FILM" white logo — 78×52 desktop, 52×34 mobile */}
          <img
            src="/images/icons/Logo Astra Film.svg"
            width={78}
            height={52}
            alt="Astra Film"
            className="hidden md:block shrink-0"
            draggable={false}
          />
          <img
            src="/images/icons/Logo Astra Film.svg"
            width={52}
            height={34}
            alt="Astra Film"
            className="block md:hidden shrink-0"
            draggable={false}
          />

          {/* Nav links — desktop only, right-aligned inside the dark band */}
          {links.length > 0 && (
            <div className="hidden lg:flex items-center gap-6 ml-auto pr-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-[14px] font-semibold text-white
                    whitespace-nowrap hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </Link>

        {/* ── Logo AFF — red block, fixed 116px desktop / auto mobile ── */}
        <Link
          href="/festival"
          className="flex items-center justify-center shrink-0 bg-aff-red
            w-auto md:w-[116px]
            px-[10px] md:px-[20px] py-[26px]
            h-[64px] md:h-[82px]"
          aria-label="Astra Film Festival"
        >
          {/* Mobile: small logo | Desktop: full logo */}
          <LogoAFF width={41} height={16} className="block md:hidden" />
          <LogoAFF width={76} height={30} className="hidden md:block" />
        </Link>

        {/* ── Logo AFJ — orange block, fixed 116px desktop / auto mobile ── */}
        <Link
          href="/junior"
          className="flex items-center justify-center shrink-0 bg-afj-orange
            w-auto md:w-[116px]
            px-[10px] md:px-[20px] py-[24px] md:py-[26px]
            h-[64px] md:h-[82px]"
          aria-label="Astra Film Junior"
        >
          <LogoAFJ width={40} height={16} className="block md:hidden" />
          <LogoAFJ width={76} height={30} className="hidden md:block" />
        </Link>

        {/* ── Burger menu ── */}
        <button
          onClick={toggleBurger}
          className="flex items-center justify-center shrink-0 cursor-pointer
            bg-white
            w-[64px] h-[64px] md:w-[82px] md:h-[82px]
            hover:bg-af-light-gray transition-colors"
          aria-label="Deschide meniul"
          aria-expanded={false}
        >
          <MenuIcon className="text-af-dark" />
        </button>
      </div>
    </nav>
  );
}
