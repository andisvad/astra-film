"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface PosterCarouselProps {
  /** Ordered list of poster URLs to cycle through */
  posters: string[];
  /** Alt text — only applied to the first/active poster */
  alt: string;
  className?: string;
}

/**
 * PosterCarousel — auto-advances through film poster images with a CSS crossfade.
 *
 * All images are rendered absolutely stacked; the active one has opacity-100,
 * the rest opacity-0. A CSS transition handles the crossfade.
 *
 * Interval: 3.5 s per slide.
 */
export function PosterCarousel({ posters, alt, className }: PosterCarouselProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (posters.length <= 1) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % posters.length);
    }, 3500);
    return () => clearInterval(id);
  }, [posters.length]);

  if (posters.length === 0) {
    return <div className={cn("w-full h-full bg-af-dark/10", className)} />;
  }

  return (
    <div className={cn("relative w-full h-full overflow-hidden", className)}>
      {posters.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          fill
          className={cn(
            "object-cover absolute inset-0 transition-opacity duration-700",
            i === active ? "opacity-100" : "opacity-0",
          )}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={i === 0}
        />
      ))}

      {/* Progress dots — shown only when there are multiple posters */}
      {posters.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-[5px] z-10">
          {posters.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Poster ${i + 1}`}
              className={cn(
                "w-[5px] h-[5px] rounded-full transition-all duration-300",
                i === active ? "bg-white scale-125" : "bg-white/40",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
