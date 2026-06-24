"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { FestivalPhase } from "@/lib/types";
import { FESTIVAL_PHASE } from "@/lib/constants";

interface FestivalState {
  phase: FestivalPhase;
  setPhase: (phase: FestivalPhase) => void;
  isPreFestival: boolean;
  isLive: boolean;
  isPostFestival: boolean;
  festivalYear: number;
  festivalDates: string;
}

const FestivalContext = createContext<FestivalState | null>(null);

const STORAGE_KEY = "aff-festival-phase";
const VALID_PHASES: FestivalPhase[] = ["prefestival", "live", "postfestival"];

export function FestivalProvider({ children }: { children: ReactNode }) {
  const [phase, setPhaseState] = useState<FestivalPhase>(FESTIVAL_PHASE);

  // Dev override via localStorage — lets the PhaseSwitcher preview each phase locally.
  // In production, FESTIVAL_PHASE in constants.ts is the source of truth.
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as FestivalPhase | null;
      if (stored && VALID_PHASES.includes(stored)) {
        setPhaseState(stored);
      }
    } catch {
      // localStorage unavailable — use constant default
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
        isPreFestival: phase === "prefestival",
        isLive: phase === "live",
        isPostFestival: phase === "postfestival",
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
