"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import type { CalendarEvent, CalendarChildEvent } from "@/lib/types";

/** Map a section name → its program page href (for linked badges) */
function sectionHref(section: string): string | undefined {
  const s = section.toLowerCase();
  if (s === "doctalk" || s === "doctalks") return ROUTES.festival.doctalks;
  if (s.includes("docschool"))             return ROUTES.festival.docschool;
  if (s.includes("docshort"))              return ROUTES.festival.docshort;
  if (s.includes("competit"))              return ROUTES.festival.competition;
  if (s.includes("tematic"))              return ROUTES.festival.thematic;
  if (s.includes("concert"))              return ROUTES.festival.concerts;
  if (s.includes("expo"))                 return ROUTES.festival.exhibitions;
  if (s.includes("portret") || s.includes("portrait")) return ROUTES.festival.portraits;
  return undefined;
}

/* ─── Time grid constants (from Figma 157229:39443) ─────────── */

const GRID_START_HOUR = 9;   // 09:00
const GRID_END_HOUR   = 24;  // 24:00 (midnight)
/** 160 px/hour — derived from Figma time label h-[40px] + gap-[120px] */
const PX_PER_HOUR     = 160;
/** Width of the time-label column (px) */
const TIME_COL_W      = 50;
/** Min-width of each venue column (px) */
const VENUE_COL_W     = 180;
/** Height of venue header row (px) */
const VENUE_HEADER_H  = 54;

const HOURS = Array.from(
  { length: GRID_END_HOUR - GRID_START_HOUR + 1 },
  (_, i) => GRID_START_HOUR + i
); // [9, 10, 11 … 24]

/* ─── Helpers ────────────────────────────────────────────────── */

function toMin(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

/** Top offset of an event inside the venue column (px) */
function eventTop(startTime: string) {
  return ((toMin(startTime) - GRID_START_HOUR * 60) / 60) * PX_PER_HOUR;
}

/** Height of an event card (px) — minimum 40px */
function eventHeight(duration: number) {
  return Math.max((duration / 60) * PX_PER_HOUR, 40);
}

/** Convert a hex colour to rgba string at given alpha (0–1) */
function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* ─── Section badge ──────────────────────────────────────────── */

function SectionBadge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-block px-[8px] py-[5px] font-heading font-bold text-[9px] leading-[1.2] text-white truncate max-w-full"
      style={{ backgroundColor: color }}
    >
      {label}
    </span>
  );
}

/* ─── Child event block (nested inside a compound card) ─────── */

function ChildBlock({ child, totalDuration }: { child: CalendarChildEvent; totalDuration: number }) {
  const heightPx = eventHeight(child.duration);
  const isFilm   = child.eventType === "film";

  const inner = (
    <div
      className="flex flex-col gap-[2px] pt-[5px] px-[10px] pb-[6px] overflow-hidden"
      style={{ height: heightPx }}
    >
      <p className="font-body text-[12px] leading-[1.3] text-af-dark/50 shrink-0">
        {child.startTime} – {child.endTime}
      </p>
      <p className="font-heading font-bold text-[14px] leading-[1.2] text-af-dark line-clamp-2">
        {child.title}
      </p>
      {isFilm && (child.director || child.country || child.year) && (
        <p className="font-body text-[7px] leading-[1.3] text-af-dark/50 truncate shrink-0">
          {[child.director, child.country, child.year, child.duration ? `${child.duration} min` : ""]
            .filter(Boolean).join(" / ")}
        </p>
      )}
      {!isFilm && child.speakers && child.speakers.length > 0 && (
        <p className="font-body text-[7px] leading-[1.3] text-af-dark/50 line-clamp-2 shrink-0">
          {child.speakers.slice(0, 2).map(s => s.name).join(", ")}
        </p>
      )}
    </div>
  );

  if (isFilm && child.slug) {
    return (
      <Link
        href={ROUTES.festival.film(child.slug)}
        className="relative z-[2] block border-t border-af-dark/10 hover:brightness-95 transition-[filter]"
        onClick={e => e.stopPropagation()}
      >
        {inner}
      </Link>
    );
  }
  return <div className="relative z-[2] border-t border-af-dark/10">{inner}</div>;
}

/* ─── Event card inside the grid ────────────────────────────── */

function EventCard({ event }: { event: CalendarEvent }) {
  const top    = eventTop(event.startTime);
  const height = eventHeight(event.duration);
  const slim   = height < 80;
  const isCompound = (event.children?.length ?? 0) > 0;

  const eventHref = event.detailHref
    ?? (event.eventType === "film"
      ? ROUTES.festival.film(event.slug)
      : ROUTES.festival.event(event.slug));

  const cardContent = (
    <div
      className="absolute left-[10px] right-[10px] overflow-hidden"
      style={{
        top,
        height,
        backgroundColor: hexToRgba(event.sectionColor, 0.3),
      }}
    >
      {/* Stretched link — covers entire card. Children override with z-[2]. */}
      {isCompound && (
        <Link
          href={eventHref}
          className="absolute inset-0 z-[1]"
          aria-label={event.title}
        />
      )}

      {/* ── Header ── */}
      <div className={cn(
        "flex flex-col gap-[3px] pt-[5px] px-[10px] pb-[6px]",
        isCompound ? "shrink-0" : "h-full",
      )}>
        <p className="font-body text-[12px] leading-[1.3] text-af-dark/50 shrink-0">
          {event.startTime} {isCompound ? `– ${event.endTime}` : ""}
        </p>
        <p className={cn(
          "font-heading font-bold text-[14px] leading-[1.2] text-af-dark",
          slim && !isCompound ? "line-clamp-2" : "line-clamp-3"
        )}>
          {event.title}
        </p>
        {!slim && !isCompound && event.director && (
          <p className="font-body text-[7px] leading-[1.3] text-af-dark/50 truncate shrink-0">
            {event.director}
            {event.country ? ` · ${event.country}` : ""}
          </p>
        )}
        {!slim && !isCompound && (
          <div className="mt-auto shrink-0">
            <SectionBadge label={event.section} color={event.sectionColor} />
          </div>
        )}
        {isCompound && (
          <div className="shrink-0 mt-[2px]">
            <SectionBadge label={event.section} color={event.sectionColor} />
          </div>
        )}
      </div>

      {/* ── Nested children ── */}
      {isCompound && event.children!.map(child => (
        <ChildBlock key={child.id} child={child} totalDuration={event.duration} />
      ))}
    </div>
  );

  // Compound cards use a div wrapper (children have their own links)
  // Simple cards link directly to the event/film page
  if (isCompound) {
    return cardContent;
  }

  return (
    <Link
      href={eventHref}
      className="absolute left-[10px] right-[10px] group overflow-hidden hover:brightness-95 transition-[filter]"
      style={{
        top,
        height,
        backgroundColor: hexToRgba(event.sectionColor, 0.3),
      }}
    >
      <div className="flex flex-col gap-[3px] pt-[5px] px-[10px] pb-[10px] h-full overflow-hidden">
        <p className="font-body text-[12px] leading-[1.3] text-af-dark/50 shrink-0">
          {event.startTime}
        </p>
        <p className={cn(
          "font-heading font-bold text-[14px] leading-[1.2] text-af-dark group-hover:text-aff-red transition-colors",
          slim ? "line-clamp-2" : "line-clamp-3"
        )}>
          {event.title}
        </p>
        {!slim && event.director && (
          <p className="font-body text-[7px] leading-[1.3] text-af-dark/50 truncate shrink-0">
            {event.director}
            {event.country ? ` · ${event.country}` : ""}
          </p>
        )}
        {!slim && (
          <div className="mt-auto shrink-0">
            <SectionBadge label={event.section} color={event.sectionColor} />
          </div>
        )}
      </div>
    </Link>
  );
}

/* ─── Main component ─────────────────────────────────────────── */

interface CalendarTableSectionProps {
  events: CalendarEvent[];
  venues: string[];
}

/**
 * CalendarTableSection — time × venue grid.
 *
 * Desktop (Figma 157229:39428 / sublayer 157229:39443):
 *   Time column 50px + 7 venue columns 180px each (≈1262px for 7 venues).
 *   PX_PER_HOUR = 160 (derived from Figma: time-slot h-40 + gap-120 = 160px/hour).
 *   Events absolutely positioned — top = (startMin − 9×60)/60 × 160.
 *   Event bg = sectionColor at 30% opacity.
 *   Venue headers alternating #f4f2f2 / white.
 *
 * Mobile: horizontally scrollable — same grid, narrower viewport.
 * Caller pre-filters events by day.
 */
export function CalendarTableSection({ events, venues }: CalendarTableSectionProps) {
  const totalH = (GRID_END_HOUR - GRID_START_HOUR) * PX_PER_HOUR;

  return (
    <div className="bg-white border-t border-af-dark/10">
      <div className="max-w-[1440px] mx-auto">
        {/* Horizontal scroll wrapper */}
        <div className="overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          <div
            className="relative flex"
            style={{ minWidth: TIME_COL_W + venues.length * VENUE_COL_W }}
          >
            {/* ── Time column ── */}
            <div
              className="shrink-0 border-r border-af-dark/10"
              style={{ width: TIME_COL_W, paddingTop: VENUE_HEADER_H }}
            >
              {HOURS.map((h) => (
                <div
                  key={h}
                  className="relative flex items-start justify-end pr-2"
                  style={{ height: PX_PER_HOUR }}
                >
                  {/* Print the hour label at the top of each slot (except last) */}
                  {h < GRID_END_HOUR && (
                    <span className="font-body text-[12px] leading-none text-af-dark/40 -translate-y-[6px]">
                      {String(h).padStart(2, "0")}:00
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* ── Venue columns ── */}
            {venues.map((venue, venueIdx) => {
              const venueEvents = events.filter((e) => e.venue === venue);
              // Alternate venue header background
              const headerBg = venueIdx % 2 === 0 ? "#f4f2f2" : "#ffffff";

              return (
                <div
                  key={venue}
                  className="flex-1 border-r border-af-dark/10 last:border-r-0"
                  style={{ minWidth: VENUE_COL_W }}
                >
                  {/* Venue header */}
                  <div
                    className="flex items-center justify-center px-2 pt-[20px] border-b border-af-dark"
                    style={{ height: VENUE_HEADER_H, backgroundColor: headerBg, borderBottomWidth: "0.5px" }}
                  >
                    <p className="font-heading font-bold text-[12px] leading-[1.2] text-af-dark text-center line-clamp-2">
                      {venue}
                    </p>
                  </div>

                  {/* Event area */}
                  <div className="relative" style={{ height: totalH }}>
                    {/* Hour grid lines */}
                    {HOURS.slice(0, -1).map((h) => (
                      <div
                        key={h}
                        className="absolute left-0 right-0 border-t border-af-dark/8"
                        style={{ top: (h - GRID_START_HOUR) * PX_PER_HOUR }}
                      />
                    ))}

                    {/* Event cards */}
                    {venueEvents.map((ev) => (
                      <EventCard key={ev.id} event={ev} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
