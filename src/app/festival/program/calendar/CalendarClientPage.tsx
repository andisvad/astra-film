"use client";

import { useState, useCallback } from "react";
import { PageWrapper } from "@/components/layout";
import { ProgramHeader, CalendarTableSection, CalendarListSection } from "@/components/sections";
import { FILTER_GROUPS, VENUE_FILTER_IDS } from "@/lib/filter-data";
import type { CalendarEvent, FestivalDay } from "@/lib/types";

interface CalendarClientPageProps {
  /** View inițial — determinat de ruta accesată (/calendar vs /calendar/list) */
  initialView: "calendar" | "list";
  events: CalendarEvent[];
  festivalDays: FestivalDay[];
  venueNames: string[];
}

/**
 * Logica client-side a calendarului (state: zi activă, view, filtre, panel).
 * View-ul este state local — toggle-ul NU navighează la o rută nouă,
 * astfel că filtrele și ziua selectată se păstrează la schimbarea view-ului.
 */
export default function CalendarClientPage({
  initialView,
  events,
  festivalDays,
  venueNames,
}: CalendarClientPageProps) {
  const [view, setView] = useState<"calendar" | "list">(initialView);
  const [activeDay, setActiveDay] = useState(festivalDays[0]?.day ?? "20");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);

  const handleFilterItemToggle = useCallback((filterId: string) => {
    setActiveFilters(prev =>
      prev.includes(filterId) ? prev.filter(f => f !== filterId) : [...prev, filterId]
    );
  }, []);

  const handleClearFilters = useCallback(() => setActiveFilters([]), []);

  const sectionFilters = activeFilters.filter(f => !VENUE_FILTER_IDS.has(f));
  const venueFilters   = activeFilters.filter(f => VENUE_FILTER_IDS.has(f));

  const dayEvents = events.filter(
    e =>
      e.day === activeDay &&
      (sectionFilters.length === 0 || sectionFilters.includes(e.section)) &&
      (venueFilters.length === 0   || venueFilters.includes(e.venue))
  );

  return (
    <PageWrapper>
      <ProgramHeader
        view={view}
        onViewChange={setView}
        days={festivalDays}
        activeDay={activeDay}
        onDayChange={setActiveDay}
        filterGroups={FILTER_GROUPS}
        activeFilters={activeFilters}
        onFilterItemToggle={handleFilterItemToggle}
        onClearFilters={handleClearFilters}
        onFilterPanelToggle={() => setFilterOpen(v => !v)}
        filterOpen={filterOpen}
      />

      {view === "calendar" ? (
        <CalendarTableSection events={dayEvents} venues={venueNames} />
      ) : (
        <CalendarListSection events={dayEvents} />
      )}
    </PageWrapper>
  );
}
