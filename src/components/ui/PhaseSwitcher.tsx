"use client";

import { useFestival } from "@/context/FestivalContext";
import { cn } from "@/lib/utils";

/**
 * PhaseSwitcher — floating preview toggle (bottom-right corner)
 *
 * Lets editors/developers switch between "Prefestival" and "Festival Live"
 * layouts at runtime without touching code. Choice is persisted to
 * localStorage so it survives page refreshes.
 */
export function PhaseSwitcher() {
  const { phase, setPhase } = useFestival();

  return (
    <div
      role="group"
      aria-label="Comutator fază festival"
      className={cn(
        "fixed bottom-6 right-6 z-[200]",
        "flex items-center rounded-full overflow-hidden",
        "bg-af-dark shadow-[0_4px_24px_rgba(0,0,0,0.4)]",
        "border border-white/10",
        "text-[12px] font-heading font-bold uppercase tracking-wide"
      )}
    >
      {/* Label */}
      <span className="pl-4 pr-2 text-white/40 whitespace-nowrap select-none">
        Preview
      </span>

      {/* Prefestival pill */}
      <button
        onClick={() => setPhase("prefestival")}
        aria-pressed={phase === "prefestival"}
        className={cn(
          "px-4 py-[10px] transition-colors duration-150 whitespace-nowrap",
          phase === "prefestival"
            ? "bg-white text-af-dark"
            : "text-white/50 hover:text-white"
        )}
      >
        Prefestival
      </button>

      {/* Festival Live pill */}
      <button
        onClick={() => setPhase("live")}
        aria-pressed={phase === "live"}
        className={cn(
          "px-4 py-[10px] transition-colors duration-150 whitespace-nowrap",
          phase === "live"
            ? "bg-aff-red text-white"
            : "text-white/50 hover:text-white"
        )}
      >
        Festival Live
      </button>

      {/* Post-festival pill */}
      <button
        onClick={() => setPhase("postfestival")}
        aria-pressed={phase === "postfestival"}
        className={cn(
          "px-4 py-[10px] transition-colors duration-150 whitespace-nowrap",
          phase === "postfestival"
            ? "bg-white/20 text-white"
            : "text-white/50 hover:text-white"
        )}
      >
        Postfestival
      </button>
    </div>
  );
}
