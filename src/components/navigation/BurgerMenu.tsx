"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CloseIcon } from "@/components/ui/icons";
import { LogoAFF, LogoAFJ } from "@/components/brand";
import { useNavigation } from "@/context/NavigationContext";
import { ROUTES } from "@/lib/constants";

/**
 * BurgerMenu — Figma: UI-Burgermenu-AF-v2 (desktop) / UI-Burgermenu-AF-Mobile-v1 (mobile)
 *
 * Full-screen overlay with three branded columns:
 * - AFF (red) column with festival links
 * - AFJ (orange) column with junior links
 * - General links column
 *
 * Mobile: stacked vertically with dividers between sections.
 */

interface MenuSection {
  title: string;
  links: Array<{ label: string; href: string; indent?: boolean }>;
}

const AFF_SECTIONS: MenuSection[] = [
  {
    title: "Program",
    links: [
      { label: "Calendar", href: ROUTES.festival.calendar },
      { label: "Secțiuni competiționale", href: ROUTES.festival.competition },
      { label: "Secțiuni tematice", href: ROUTES.festival.thematic },
      { label: "Expoziții", href: ROUTES.festival.exhibitions },
      { label: "Concerte", href: ROUTES.festival.concerts },
      { label: "DocTalks", href: ROUTES.festival.doctalks },
      { label: "Portret de autor", href: ROUTES.festival.portraits },
    ],
  },
  {
    title: "Despre",
    links: [
      { label: "Despre festival", href: ROUTES.festival.about },
      { label: "Echipa", href: ROUTES.festival.team },
      { label: "Juriul ediției", href: ROUTES.festival.jury },
      { label: "Parteneri", href: ROUTES.festival.partners },
    ],
  },
  {
    title: "Implică-te",
    links: [
      { label: "Voluntari", href: ROUTES.festival.volunteers },
      { label: "Acreditări presă", href: ROUTES.festival.accreditation },
    ],
  },
];

const AFJ_SECTIONS: MenuSection[] = [
  {
    title: "Program",
    links: [
      { label: "Calendar", href: ROUTES.junior.calendar },
      { label: "Filme", href: ROUTES.junior.competition },
      { label: "Astra Dome", href: ROUTES.junior.astraDome },
    ],
  },
];

const GENERAL_LINKS = [
  { label: "Știri", href: ROUTES.festival.news },
  { label: "Galerie media", href: ROUTES.festival.media },
  { label: "Arhivă", href: ROUTES.festival.archive },
  { label: "Contact", href: ROUTES.festival.contact },
  { label: "Bilete", href: ROUTES.festival.tickets },
  { label: "Întrebări frecvente", href: "/faq" },
];

export function BurgerMenu() {
  const { isBurgerOpen, closeBurger } = useNavigation();
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeBurger();
    }
    if (isBurgerOpen) {
      document.addEventListener("keydown", handleKey);
      return () => document.removeEventListener("keydown", handleKey);
    }
  }, [isBurgerOpen, closeBurger]);

  // Trap focus inside menu when open
  useEffect(() => {
    if (isBurgerOpen && overlayRef.current) {
      const firstFocusable = overlayRef.current.querySelector<HTMLElement>(
        "button, a, input"
      );
      firstFocusable?.focus();
    }
  }, [isBurgerOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300",
          isBurgerOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={closeBurger}
        aria-hidden="true"
      />

      {/* Menu panel */}
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Meniu navigare"
        className={cn(
          "fixed inset-0 z-[70] bg-white overflow-y-auto",
          "transition-transform duration-300 ease-in-out",
          isBurgerOpen ? "translate-y-0" : "-translate-y-full"
        )}
      >
        {/* Close button — top right */}
        <div className="sticky top-0 z-10 flex justify-end p-4 md:p-6 bg-white">
          <button
            onClick={closeBurger}
            className="flex items-center justify-center w-[48px] h-[48px] hover:bg-af-light-gray transition-colors cursor-pointer"
            aria-label="Închide meniul"
          >
            <CloseIcon size={24} className="text-af-dark" />
          </button>
        </div>

        {/* Menu content — desktop: horizontal, mobile: vertical */}
        <div className="flex flex-col lg:flex-row max-w-[1440px] mx-auto px-5 md:px-10 pb-16">

          {/* ── AFF Column ── */}
          <div className="flex-1 lg:border-r lg:border-af-dark/10 lg:pr-10 pb-8 lg:pb-0">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-aff-red flex items-center justify-center">
                <LogoAFF width={28} height={11} />
              </div>
              <span className="text-h3 text-af-dark">Astra Film Festival</span>
            </div>

            <div className="space-y-6">
              {AFF_SECTIONS.map((section) => (
                <div key={section.title}>
                  <h3 className="font-heading font-bold text-[18px] text-af-dark mb-2">
                    {section.title}
                  </h3>
                  <ul className="space-y-0">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={closeBurger}
                          className={cn(
                            "block py-[5px] font-body text-[15px] text-af-dark hover:text-aff-red transition-colors",
                            link.indent && "pl-[30px]"
                          )}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* ── AFJ Column ── */}
          <div className="flex-1 lg:border-r lg:border-af-dark/10 lg:px-10 py-8 lg:py-0 border-t lg:border-t-0 border-af-dark/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-afj-orange flex items-center justify-center">
                <LogoAFJ width={28} height={11} />
              </div>
              <span className="text-h3 text-af-dark">Astra Film Junior</span>
            </div>

            <div className="space-y-6">
              {AFJ_SECTIONS.map((section) => (
                <div key={section.title}>
                  <h3 className="font-heading font-bold text-[18px] text-af-dark mb-2">
                    {section.title}
                  </h3>
                  <ul className="space-y-0">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={closeBurger}
                          className="block py-[5px] font-body text-[15px] text-af-dark hover:text-afj-orange transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* ── General Links Column ── */}
          <div className="flex-1 lg:pl-10 pt-8 lg:pt-0 border-t lg:border-t-0 border-af-dark/10">
            <h3 className="font-heading font-bold text-[18px] text-af-dark mb-4">
              Alte pagini
            </h3>
            <ul className="space-y-0">
              {GENERAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeBurger}
                    className="block py-[5px] font-body text-[15px] text-af-dark hover:text-aff-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
