"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { FestivalPhase } from "@/lib/types";

interface FestivalState {
  phase: FestivalPhase;
  festivalYear: number;
  festivalDates: string;
}

const FestivalContext = createContext<FestivalState | null>(null);

interface FestivalProviderProps {
  children: ReactNode;
  phase?: FestivalPhase;
}

export function FestivalProvider({
  children,
  phase = "prefestival",
}: FestivalProviderProps) {
  const value: FestivalState = {
    phase,
    festivalYear: 2025,
    festivalDates: "19-26 OCT 2025",
  };

  return (
    <FestivalContext.Provider value={value}>
      {children}
    </FestivalContext.Provider>
  );
}

export function useFestival() {
  const ctx = useContext(FestivalContext);
  if (!ctx) {
    throw new Error("useFestival must be used within a FestivalProvider");
  }
  return ctx;
}
