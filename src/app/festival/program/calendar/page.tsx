"use client";

import { useState } from "react";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

const DAYS = [
  { label: "Lun 20", date: "20 OCT" },
  { label: "Mar 21", date: "21 OCT" },
  { label: "Mie 22", date: "22 OCT" },
  { label: "Joi 23", date: "23 OCT" },
  { label: "Vin 24", date: "24 OCT" },
  { label: "Sam 25", date: "25 OCT" },
  { label: "Dum 26", date: "26 OCT" },
];

const VENUES = ["Astra Film Cinema", "Sala Thalia", "Casa de Cultura", "Astra Dome"];

const MOCK_EVENTS = DAYS.flatMap((day, di) =>
  VENUES.flatMap((venue, vi) =>
    Array.from({ length: 2 + (di % 3) }, (_, i) => ({
      id: `${di}-${vi}-${i}`,
      title: ["Lectii de zbor", "Colectiv", "Acasa", "Romania neimblanzita", "Tata muta muntii"][
        (di + vi + i) % 5
      ],
      time: `${10 + i * 3}:00`,
      venue,
      day: day.date,
      dayIndex: di,
      type: ["film", "concert", "doctalk", "exhibition"][(di + i) % 4],
    }))
  )
);

/**
 * Calendar Table — Figma: AFF-Calendar-Table-desktop (1440x3875)
 */
export default function CalendarTablePage() {
  const [activeDay, setActiveDay] = useState(0);

  const dayEvents = MOCK_EVENTS.filter((e) => e.dayIndex === activeDay);
  const eventsByVenue = VENUES.map((v) => ({
    venue: v,
    events: dayEvents.filter((e) => e.venue === v),
  }));

  return (
    <PageWrapper brand="aff" navLinks={[
      { label: "Program", href: "/festival/program" },
      { label: "Calendar", href: "/festival/program/calendar" },
      { label: "Bilete", href: "/festival/tickets" },
    ]}>
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "Calendar" },
      ]} />

      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <div className="flex items-baseline justify-between mb-8">
            <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark">
              Calendar
            </h1>
            <Link href="/festival/program/calendar/list" className="text-link text-af-dark hover:text-aff-red transition-colors">
              Vezi ca lista
            </Link>
          </div>

          {/* Day tabs */}
          <div className="flex gap-2 md:gap-4 overflow-x-auto pb-4 mb-8 border-b border-af-dark/10">
            {DAYS.map((day, i) => (
              <button
                key={i}
                onClick={() => setActiveDay(i)}
                className={cn(
                  "px-4 md:px-6 py-3 font-heading font-bold text-[16px] md:text-[20px] whitespace-nowrap cursor-pointer transition-colors",
                  i === activeDay
                    ? "text-aff-red border-b-2 border-aff-red"
                    : "text-af-dark/50 hover:text-af-dark"
                )}
              >
                {day.label}
              </button>
            ))}
          </div>

          {/* Venue rows */}
          <div className="flex flex-col gap-8">
            {eventsByVenue.map(({ venue, events }) => (
              <div key={venue}>
                <h3 className="text-h3 text-af-dark mb-4">{venue}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {events.map((evt) => (
                    <Link
                      key={evt.id}
                      href={`/festival/film/${evt.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="group border border-af-dark/10 p-4 hover:border-aff-red transition-colors"
                    >
                      <p className="font-heading font-bold text-[14px] text-aff-red mb-1">
                        {evt.time}
                      </p>
                      <p className="text-small text-af-dark group-hover:text-aff-red transition-colors">
                        {evt.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
