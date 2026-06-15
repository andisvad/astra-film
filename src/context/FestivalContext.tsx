"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { FestivalPhase } from "@/lib/types";

interface FestivalState {
  phase: FestivalPhase;
  setPhase: (phase: FestivalPhase) => void;
  festivalYear: number;
  festivalDates: string;
}

const FestivalContext = createContext<FestivalState | null>(null);

const STORAGE_KEY = "aff-festival-phase";

export function FestivalProvider({ children }: { children: ReactNode }) {
  const [phase, setPhaseState] = useState<FestivalPhase>("prefestival");

  // Hydrate from localStorage after first render (avoids SSR mismatch)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as FestivalPhase | null;
      if (stored === "prefestival" || stored === "live") {
        setPhaseState(stored);
      }
    } catch {
      // localStorage unavailable (private mode, etc.) — use default
    }
  }, []);

  const setPhase = (next: FestivalPhase) => {
    setPhaseState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore write errors
    }
  };

  return (
    <FestivalContext.Provider
      value={{
        phase,
        setPhase,
        festivalYear: 2025,
        festivalDates: "19-26 OCT 2025",
      }}
    >
      {children}
    </FestivalContext.Provider>
  );
}

export function useFestival() {
  const ctx = useContext(FestivalContext);
  if (!ctx) throw new Error("useFestival must be used within a FestivalProvider");
  return ctx;
}
