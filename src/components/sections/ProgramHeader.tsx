"use client";

import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icons";
import { ProgramFilterPanel } from "./ProgramFilterPanel";
import { ProgramSearch } from "./ProgramSearch";
import type { FestivalDay } from "@/lib/types";
import type { FilterGroup } from "@/lib/filter-data";

/* ─── Props ──────────────────────────────────────────────────── */

interface ProgramHeaderProps {
  view: "calendar" | "list";
  /** Toggle view fără navigare — păstrează filtrele și ziua activă */
  onViewChange: (view: "calendar" | "list") => void;
  days: FestivalDay[];
  activeDay: string;
  onDayChange: (day: string) => void;
  filterGroups: FilterGroup[];
  activeFilters: string[];
  onFilterItemToggle: (filterId: string) => void;
  onClearFilters: () => void;
  /** Mobile-only: toggles the filter panel open/closed */
  onFilterPanelToggle: () => void;
  filterOpen: boolean;
}

/**
 * ProgramHeader — sticky below navbar, shared by Calendar Table + List views.
 * Sticky offset: top-[64px] mobile / top-[82px] desktop.
 *
 * Figma 157229:39432 "Event / 31 /":
 *   outer: flex flex-col gap-[30px] pt-[20px] px-[64px]
 *   ├─ Section Title (768px):  "Program" 70px + view-icon group (gap-[24px] pl-[20px] pt-[20px])
 *   ├─ Filter panel — ALWAYS VISIBLE on desktop (no toggle), toggled on mobile
 *   └─ Day tabs row: border-b-[1.5px] flex gap-[32px] items-center
 *       active = bg-aff-red h-[75px] px-[36px] py-[8px] text-[36px]
 *       inactive = px-[16px] py-[8px] text-[36px] (no weekday sublabel)
 */
export function ProgramHeader({
  view,
  onViewChange,
  days,
  activeDay,
  onDayChange,
  filterGroups,
  activeFilters,
  onFilterItemToggle,
  onClearFilters,
  onFilterPanelToggle,
  filterOpen,
}: ProgramHeaderProps) {
  const activeFilterCount = activeFilters.length;

  return (
    <div className="bg-white sticky top-[64px] lg:top-[82px] z-30 border-b-[1.5px] border-af-dark">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-16">

        {/*
          ── Section Title row ──────────────────────────────────
          Figma: flex gap-[24px] items-center, pt-[20px], Section Title w-768px
          "Program" heading (70px) + icons group (pl-[20px] pt-[20px] gap-[24px])
        */}
        <div className="flex items-center pt-6 lg:pt-[20px] pb-4 lg:pb-0">

          {/* "Program" heading */}
          <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark shrink-0">
            Program
          </h1>

          {/*
            View-toggle icon group.
            Figma: pl-[20px] pt-[20px] gap-[24px] items-center
            Two 38×38 clickable icon links.
          */}
          {/* Desktop view toggle + search — buttons, fără navigare */}
          <div className="hidden lg:flex items-center gap-[24px] pl-[20px] pt-[20px]">
            <button
              onClick={() => onViewChange("calendar")}
              aria-label="Vizualizare calendar"
              aria-pressed={view === "calendar"}
              className={cn(
                "flex items-center justify-center size-[38px] transition-colors text-af-dark",
                view === "calendar" ? "bg-aff-red text-white" : "hover:bg-af-light-gray"
              )}
            >
              <Icon name="grid_view" size={20} className={view === "calendar" ? "opacity-100" : "opacity-40"} />
            </button>
            <button
              onClick={() => onViewChange("list")}
              aria-label="Vizualizare listă"
              aria-pressed={view === "list"}
              className={cn(
                "flex items-center justify-center size-[38px] transition-colors text-af-dark",
                view === "list" ? "bg-aff-red text-white" : "hover:bg-af-light-gray"
              )}
            >
              <Icon name="view_list" size={20} className={view === "list" ? "opacity-100" : "opacity-40"} />
            </button>
            <ProgramSearch />
            {activeFilterCount > 0 && (
              <button
                onClick={onClearFilters}
                className="shrink-0 h-[38px] flex items-center font-heading font-semibold text-[13px] leading-none text-af-dark/50 hover:text-aff-red transition-colors whitespace-nowrap"
              >
                Resetează filtrele
              </button>
            )}
          </div>

          {/* Mobile: filter toggle + view toggle + search */}
          <div className="lg:hidden flex items-center gap-1 ml-auto">
            <button
              onClick={onFilterPanelToggle}
              aria-expanded={filterOpen}
              aria-label="Filtrează programul"
              className={cn(
                "flex items-center justify-center w-[38px] h-[38px] transition-colors relative",
                filterOpen ? "text-af-dark bg-af-light-gray" : "text-af-dark/40 hover:bg-af-light-gray hover:text-af-dark"
              )}
            >
              <Icon name="filter_list" size={20} />
              {activeFilterCount > 0 && (
                <span className="absolute top-[4px] right-[4px] w-[8px] h-[8px] rounded-full bg-aff-red" />
              )}
            </button>
            <button
              onClick={() => onViewChange("calendar")}
              aria-label="Vizualizare calendar"
              aria-pressed={view === "calendar"}
              className={cn(
                "flex items-center justify-center w-[38px] h-[38px] transition-colors",
                view === "calendar" ? "bg-aff-red text-white" : "text-af-dark hover:bg-af-light-gray"
              )}
            >
              <Icon name="grid_view" size={20} className={view === "calendar" ? "opacity-100" : "opacity-40"} />
            </button>
            <button
              onClick={() => onViewChange("list")}
              aria-label="Vizualizare listă"
              aria-pressed={view === "list"}
              className={cn(
                "flex items-center justify-center w-[38px] h-[38px] transition-colors",
                view === "list" ? "bg-aff-red text-white" : "text-af-dark hover:bg-af-light-gray"
              )}
            >
              <Icon name="view_list" size={20} className={view === "list" ? "opacity-100" : "opacity-40"} />
            </button>
            <ProgramSearch />
          </div>
        </div>

        {/*
          ── Filter panel ────────────────────────────────────────
          Desktop: ALWAYS VISIBLE (Figma shows filters open always).
          Mobile: toggled by the filter icon above.
          Both share the same ProgramFilterPanel component.
        */}

        {/* Desktop — always shown */}
        <div className="hidden lg:block">
          <ProgramFilterPanel
            groups={filterGroups}
            activeFilters={activeFilters}
            onFilterItemToggle={onFilterItemToggle}
            onClearAll={onClearFilters}
          />
        </div>

        {/* Mobile — toggled */}
        {filterOpen && (
          <div className="lg:hidden">
            <ProgramFilterPanel
              groups={filterGroups}
              activeFilters={activeFilters}
              onFilterItemToggle={onFilterItemToggle}
              onClearAll={onClearFilters}
            />
          </div>
        )}

        {/*
          ── Day tabs row ─────────────────────────────────────────
          Figma "Data": border-b-[1.5px] border-[#231f20] flex gap-[32px] items-center w-full
          Active tab:   bg-aff-red h-[75px] px-[36px] py-[8px] text-[36px]
          Inactive tab: px-[16px] py-[8px] text-[36px]
          NO weekday sublabel on desktop.
          Mobile: OCT prefix + day numbers, no gap.
        */}
        <div
          className="flex overflow-x-auto lg:gap-[32px]"
          style={{ scrollbarWidth: "none" }}
        >
          {/* Mobile: "OCT" prefix */}
          <div className="lg:hidden flex items-center justify-center px-3 py-2 shrink-0">
            <span className="font-heading font-bold text-[16px] leading-[1.5] text-af-dark">
              OCT
            </span>
          </div>

          {days.map(({ day, label }) => {
            const isActive = day === activeDay;
            return (
              <button
                key={day}
                onClick={() => onDayChange(day)}
                className={cn(
                  "flex-none flex items-center justify-center cursor-pointer transition-colors shrink-0 whitespace-nowrap",
                  isActive
                    ? "bg-aff-red text-white px-[10px] py-[8px] lg:px-[36px] lg:py-[8px] lg:h-[75px]"
                    : "text-af-dark hover:bg-af-light-gray px-[10px] py-[8px] lg:px-[16px] lg:py-[8px]"
                )}
              >
                <span className="font-heading font-bold leading-[1.5] text-[16px] lg:text-[36px]">
                  {/* Mobile: day number only */}
                  <span className="lg:hidden">{day}</span>
                  {/* Desktop: full "19 OCT" label */}
                  <span className="hidden lg:inline">{label}</span>
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
