"use client";

import { useState, useEffect, useRef } from "react";

type ScrollDirection = "up" | "down" | null;

/**
 * Detects scroll direction. Returns "up" or "down".
 * Useful for auto-hiding navbar on scroll down, showing on scroll up.
 *
 * @param threshold - minimum scroll delta (px) before direction change registers
 */
export function useScrollDirection(threshold = 10): ScrollDirection {
  const [direction, setDirection] = useState<ScrollDirection>(null);
  const prevScroll = useRef(0);
  const prevDirection = useRef<ScrollDirection>(null);

  useEffect(() => {
    function handleScroll() {
      const currentScroll = window.scrollY;
      const diff = currentScroll - prevScroll.current;

      if (Math.abs(diff) < threshold) return;

      const newDirection: ScrollDirection = diff > 0 ? "down" : "up";

      if (newDirection !== prevDirection.current) {
        setDirection(newDirection);
        prevDirection.current = newDirection;
      }

      prevScroll.current = currentScroll;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return direction;
}
