"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import { TicketIcon } from "@/components/ui/icons";
import type { CalendarEvent, CalendarChildEvent } from "@/lib/types";

/* ─── Section badge ─────────────────────────────────────────── */

function SectionBadge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="self-start inline-block px-[8px] py-[7px] font-heading font-bold text-[11px] leading-[1.2] text-white"
      style={{ backgroundColor: color }}
    >
      {label}
    </span>
  );
}

/* ─── Inline child — compact row inside the details column ──── */

function InlineChild({ child }: { child: CalendarChildEvent }) {
  const isFilm = child.eventType === "film";
  const meta   = [
    child.director,
    child.country,
    child.year,
    child.duration ? `${child.duration} min` : undefined,
  ].filter(Boolean).join(" · ");

  const content = (
    <div className="flex gap-3 items-start py-[6px]">
      {/* Time */}
      <div className="shrink-0 w-[72px]">
        <p className="font-body text-[12px] leading-[1.3] text-af-dark/50 tabular-nums">
          {child.startTime}
        </p>
        <p className="font-body text-[11px] leading-[1.3] text-af-dark/30 tabular-nums">
          {child.endTime}
        </p>
      </div>
      {/* Title + meta */}
      <div className="flex-1 min-w-0">
        <p className="font-heading font-semibold text-[14px] leading-[1.2] text-af-dark">
          {child.title}
        </p>
        {isFilm && meta && (
          <p className="font-body text-[12px] leading-[1.3] text-af-dark/45 mt-[2px]">
            {meta}
          </p>
        )}
        {!isFilm && child.speakers && child.speakers.length > 0 && (
          <p className="font-body text-[12px] leading-[1.3] text-af-dark/45 mt-[2px]">
            {child.speakers.slice(0, 3).map(s => s.name).join(", ")}
          </p>
        )}
      </div>
    </div>
  );

  if (isFilm && child.slug) {
    return (
      <Link
        href={ROUTES.festival.film(child.slug)}
        className="relative z-[2] block hover:opacity-70 transition-opacity"
        onClick={e => e.stopPropagation()}
      >
        {content}
      </Link>
    );
  }
  return <div>{content}</div>;
}

/* ─── Individual event card ─────────────────────────────────── */

function EventListCard({ event }: { event: CalendarEvent }) {
  const isCompound = (event.children?.length ?? 0) > 0;
  // detailHref setat la fetch time în data.ts pentru tipuri de eveniment speciale (DocTalk, pachete)
  const detailHref = event.detailHref
    ?? (event.eventType === "film"
      ? ROUTES.festival.film(event.slug)
      : ROUTES.festival.event(event.slug));

  return (
    <article className="relative border-t-[1.5px] border-af-dark first:border-t-0 group cursor-pointer transition-colors">

      {/* Stretched link — covers entire card, routes to event detail */}
      <Link
        href={detailHref}
        className="absolute inset-0 z-[1]"
        aria-label={event.title}
      />

      {/* ══ Desktop layout (lg+) ══════════════════════════════════ */}
      <div className={cn("hidden lg:flex gap-0", isCompound ? "items-stretch" : "h-[232px]")}>

        {/* Time + venue — 155px */}
        <div className="w-[155px] shrink-0 flex flex-col justify-center gap-1 py-6 pr-5">
          <p className="font-heading font-bold text-[30px] leading-[1.1] text-af-dark">
            {event.startTime}
          </p>
          <p className="font-body text-[14px] leading-[1.4] text-af-dark/60">
            {event.venue}
          </p>
        </div>

        {/* Poster */}
        <div className={cn(
          "w-[144px] shrink-0 flex items-center mx-8",
          isCompound && "items-start pt-6",
        )}>
          <div className="relative w-[144px] h-[192px] overflow-hidden bg-af-dark/10">
            <Image
              src={event.posterUrl}
              alt={event.title}
              fill
              className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
              sizes="144px"
            />
          </div>
        </div>

        {/* Details — flex-1: title + badge + children inside */}
        <div className={cn(
          "flex-1 flex flex-col min-w-0",
          isCompound ? "py-6 gap-3" : "justify-center gap-[10px] py-[40px]",
        )}>
          <h3 className="font-heading font-bold text-[24px] leading-[1.2] text-af-dark line-clamp-2">
            {event.title}
          </h3>
          {!isCompound && event.director && (
            <p className="font-body text-[14px] leading-[1.5] text-af-dark/60">
              {event.director}
              {event.country ? ` · ${event.country}` : ""}
              {event.duration ? ` · ${event.duration} min` : ""}
            </p>
          )}
          <SectionBadge label={event.section} color={event.sectionColor} />

          {/* Children — inside the details column, right of poster */}
          {isCompound && event.children!.length > 0 && (
            <div className="mt-1 flex flex-col divide-y divide-af-dark/[0.06]">
              {event.children!.map(child => (
                <InlineChild key={child.id} child={child} />
              ))}
            </div>
          )}
        </div>

        {/* CTA — 139px */}
        {event.ticketsUrl !== undefined && (
          <div className="relative z-[2] w-[139px] shrink-0 flex items-center justify-end">
            <Link
              href={event.ticketsUrl ?? ROUTES.tickets.film(event.slug)}
              className="flex items-center gap-2 bg-af-dark text-white font-heading font-bold text-[14px] leading-none px-5 py-4 hover:bg-aff-red transition-colors whitespace-nowrap"
            >
              <TicketIcon />
              Bilet
            </Link>
          </div>
        )}
      </div>

      {/* ══ Mobile layout (<lg) ══════════════════════════════════ */}
      <div className="lg:hidden py-[24px] flex flex-col gap-[16px]">

        {/* Row 1: time + venue + ticket button */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <p className="font-heading font-bold text-[20px] leading-[1.1] text-af-dark">
              {event.startTime}
            </p>
            <p className="font-body text-[14px] leading-[1.4] text-af-dark/60">
              {event.venue}
            </p>
          </div>
          {event.ticketsUrl !== undefined && (
            <Link
              href={event.ticketsUrl ?? ROUTES.tickets.film(event.slug)}
              aria-label={`Bilet ${event.title}`}
              className="relative z-[2] w-[44px] h-[44px] shrink-0 bg-aff-red text-white flex items-center justify-center hover:bg-af-dark transition-colors"
            >
              <TicketIcon />
            </Link>
          )}
        </div>

        {/* Row 2: poster + details (+ children inside details) */}
        <div className="flex gap-[16px]">
          {/* Poster */}
          <div className="relative w-[100px] h-[133px] shrink-0 overflow-hidden bg-af-dark/10">
            <Image
              src={event.posterUrl}
              alt={event.title}
              fill
              className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
              sizes="100px"
            />
          </div>

          {/* Details + children */}
          <div className="flex flex-col gap-2 min-w-0 pt-1 flex-1">
            <h3 className="font-heading font-bold text-[18px] leading-[1.2] text-af-dark line-clamp-3">
              {event.title}
            </h3>
            {!isCompound && event.director && (
              <p className="font-body text-[13px] leading-[1.4] text-af-dark/60">
                {event.director}
                {event.country ? ` · ${event.country}` : ""}
                {event.duration ? ` · ${event.duration} min` : ""}
              </p>
            )}
            <SectionBadge label={event.section} color={event.sectionColor} />

            {/* Children — inside the details column */}
            {isCompound && event.children!.length > 0 && (
              <div className="mt-1 flex flex-col divide-y divide-af-dark/[0.06]">
                {event.children!.map(child => (
                  <InlineChild key={child.id} child={child} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ─── Main component ─────────────────────────────────────────── */

interface CalendarListSectionProps {
  events: CalendarEvent[];
}

/**
 * CalendarListSection — chronological list of event cards.
 *
 * Desktop (Figma 157229:40670 / sublayer 157229:40685):
 *   Each card h-232px: [time+venue 155px] [poster 144px mx-8] [details flex] [cta 139px]
 *   border-t-[1.5px] border-af-dark separating cards.
 *
 * Mobile (Figma 157229:41706):
 *   py-[24px] gap-[16px]:
 *   Row 1 — time text-[20px] + venue text-[14px] + 44×44px aff-red ticket button
 *   Row 2 — 100×133px poster (proportional) + title text-[18px] + meta + badge
 *
 * Caller pre-filters events by day; this component renders all passed events.
 */
export function CalendarListSection({ events }: CalendarListSectionProps) {
  const sorted = [...events].sort(
    (a, b) => a.startTime.localeCompare(b.startTime)
  );

  if (sorted.length === 0) {
    return (
      <div className="bg-white">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-16 py-16 text-center">
          <p className="font-body text-[16px] text-af-dark/50">
            Nu există proiecții pentru ziua selectată.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-16">
        <div className="flex flex-col">
          {sorted.map((event) => (
            <EventListCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
}
