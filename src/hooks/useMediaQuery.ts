"use client";

import { useState, useEffect } from "react";

/**
 * Hook to detect media query matches.
 * Returns true when the viewport matches the given query.
 *
 * Usage: const isDesktop = useMediaQuery("(min-width: 1440px)");
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);

    function onChange(e: MediaQueryListEvent) {
      setMatches(e.matches);
    }

    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** Convenience hook: true when viewport >= 768px */
export function useIsTablet() {
  return useMediaQuery("(min-width: 768px)");
}

/** Convenience hook: true when viewport >= 1440px */
export function useIsDesktop() {
  return useMediaQuery("(min-width: 1440px)");
}
