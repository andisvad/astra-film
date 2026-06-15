"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowActionIcon } from "@/components/ui/icons";

export interface HeroSlide {
  imageUrl: string;
  imageAlt: string;
  title: string;
  body?: string;
  ctaHref?: string;
}

interface HeroCarouselSectionProps {
  slides: HeroSlide[];
  /** Auto-advance interval in ms (default 5000). Pass 0 to disable. */
  interval?: number;
  className?: string;
}

/**
 * HeroCarouselSection — Figma "Layout / AFF LP"
 *
 * Pre-festival desktop : 153472:8839  Mobile: 153472:8413
 * Festival-live desktop: 157229:42783  Mobile: 157229:42433
 *
 * Desktop: h-729px, full-bleed photo + gradient overlay
 *   Title 70px bold white, body 18px, dot indicators 119×3px
 * Mobile:  h-570px, title 48px, body 14px
 *
 * Features:
 *   • Crossfade between slide images and content
 *   • Auto-advance every 5 s (pauses on hover / focus)
 *   • Clickable dot indicators
 *   • Touch swipe (left / right)
 *   • Keyboard arrow navigation
 */
export function HeroCarouselSection({
  slides,
  interval = 5000,
  className,
}: HeroCarouselSectionProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwiping = useRef(false);
  const mouseStartX = useRef<number | null>(null);
  const mouseDelta = useRef(0);
  const count = slides.length;

  const goTo = useCallback(
    (index: number) => setActive(((index % count) + count) % count),
    [count]
  );
  const next = useCallback(() => goTo(active + 1), [goTo, active]);
  const prev = useCallback(() => goTo(active - 1), [goTo, active]);

  /* ── Auto-advance ── */
  useEffect(() => {
    if (count <= 1 || paused || interval <= 0) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [next, paused, interval, count]);

  /* ── Keyboard navigation ── */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  /* ── Mouse drag (desktop) ── */
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // left-click only
    mouseStartX.current = e.clientX;
    mouseDelta.current = 0;
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (mouseStartX.current === null) return;
    mouseDelta.current = mouseStartX.current - e.clientX;
  };
  const handleMouseUp = () => {
    if (mouseStartX.current === null) return;
    if (Math.abs(mouseDelta.current) > 48) mouseDelta.current > 0 ? next() : prev();
    mouseStartX.current = null;
  };
  // Capture-phase click handler: suppress link navigation when the user dragged
  const handleClickCapture = (e: React.MouseEvent) => {
    if (Math.abs(mouseDelta.current) > 8) {
      e.preventDefault();
      e.stopPropagation();
      mouseDelta.current = 0;
    }
  };

  /* ── Touch / swipe ── */
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwiping.current = false;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = Math.abs(e.touches[0].clientX - touchStartX.current);
    const dy = Math.abs(e.touches[0].clientY - touchStartY.current);
    // Determine swipe axis on first significant movement
    if (!isSwiping.current && (dx > 5 || dy > 5)) {
      isSwiping.current = dx > dy; // true = horizontal swipe
    }
    // Prevent page scroll only when swiping horizontally
    if (isSwiping.current) e.preventDefault();
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !isSwiping.current) {
      touchStartX.current = null;
      touchStartY.current = null;
      return;
    }
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 48) delta > 0 ? next() : prev();
    touchStartX.current = null;
    touchStartY.current = null;
    isSwiping.current = false;
  };

  return (
    <section
      className={cn(
        "relative w-full h-[570px] lg:h-[729px] bg-af-dark overflow-hidden select-none touch-pan-y",
        "cursor-grab active:cursor-grabbing",
        className
      )}
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => { setPaused(false); handleMouseUp(); }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={handleKeyDown}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onClickCapture={handleClickCapture}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* ── Background images (crossfade) ── */}
      {slides.map((slide, i) => (
        <div
          key={i}
          aria-hidden={i !== active}
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-in-out",
            i === active ? "opacity-100" : "opacity-0"
          )}
        >
          <Image
            src={slide.imageUrl}
            alt={slide.imageAlt}
            fill
            className="object-cover opacity-80"
            priority={i === 0}
            sizes="100vw"
          />
        </div>
      ))}

      {/* ── Gradient overlay ── */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

      {/* ── Content + dots ── */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto w-full flex flex-col justify-end px-5 pb-[34px] lg:px-16 lg:pb-20">

        {/* Slide text content (crossfade) */}
        <div className="relative max-w-[584px] min-h-[160px] lg:min-h-[220px]">
          {slides.map((slide, i) => {
            const isActive = i === active;
            const inner = (
              <>
                <h1 className="font-heading font-bold leading-[1.1] text-white text-[48px] lg:text-[70px]">
                  {slide.title}
                </h1>
                {slide.body && (
                  <p className="font-body text-[14px] lg:text-[18px] leading-[1.5] text-white mt-5 lg:mt-6">
                    {slide.body}
                  </p>
                )}
                <ArrowActionIcon className="text-white w-[22px] lg:w-8 mt-5 lg:mt-6" />
              </>
            );

            return (
              <div
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${i + 1} of ${count}`}
                aria-hidden={!isActive}
                className={cn(
                  "absolute inset-0 flex flex-col justify-end transition-opacity duration-700 ease-in-out",
                  isActive ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}
              >
                {slide.ctaHref ? (
                  <Link
                    href={slide.ctaHref}
                    tabIndex={isActive ? 0 : -1}
                    className="group flex flex-col justify-end h-full"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="flex flex-col justify-end h-full">{inner}</div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Dot indicators ── */}
        <div
          role="tablist"
          aria-label="Slides"
          className="flex gap-[10px] lg:gap-[34px] mt-8 lg:mt-[34px]"
        >
          {slides.map((slide, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === active}
              aria-label={slide.title}
              onClick={() => goTo(i)}
              className={cn(
                "h-[3px] w-[60px] lg:w-[119px] rounded-none cursor-pointer",
                "transition-colors duration-300",
                i === active ? "bg-white" : "bg-white/30 hover:bg-white/60"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
