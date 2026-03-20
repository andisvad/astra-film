"use client";

import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import Link from "next/link";

const MOCK_SCHEDULE = Array.from({ length: 20 }, (_, i) => ({
  id: `event-${i}`,
  time: `${10 + (i % 8)}:00`,
  title: ["Lectii de zbor", "Colectiv", "Acasa", "Romania neimblanzita", "DocTalk: Viitorul documentarului"][i % 5],
  venue: ["Astra Film Cinema", "Sala Thalia", "Casa de Cultura"][i % 3],
  type: ["film", "doctalk", "concert"][i % 3],
  day: `${20 + Math.floor(i / 5)} OCT`,
}));

export default function CalendarListPage() {
  const grouped = MOCK_SCHEDULE.reduce<Record<string, typeof MOCK_SCHEDULE>>((acc, item) => {
    (acc[item.day] ??= []).push(item);
    return acc;
  }, {});

  return (
    <PageWrapper brand="aff" navLinks={[
      { label: "Program", href: "/festival/program" },
      { label: "Calendar", href: "/festival/program/calendar" },
    ]}>
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "Calendar", href: "/festival/program/calendar" },
        { label: "Lista" },
      ]} />
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <div className="flex items-baseline justify-between mb-8">
            <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark">Calendar</h1>
            <Link href="/festival/program/calendar" className="text-link text-af-dark hover:text-aff-red transition-colors">Vezi ca tabel</Link>
          </div>
          <div className="flex flex-col gap-10">
            {Object.entries(grouped).map(([day, events]) => (
              <div key={day}>
                <h2 className="text-h2 text-af-dark mb-4 pb-2 border-b border-af-dark/10">{day}</h2>
                <div className="flex flex-col divide-y divide-af-dark/5">
                  {events.map((evt) => (
                    <Link key={evt.id} href={`/festival/film/${evt.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="group flex items-center gap-6 py-4 hover:bg-af-light-gray/50 -mx-4 px-4 transition-colors">
                      <span className="font-heading font-bold text-[20px] text-aff-red w-[60px] shrink-0">{evt.time}</span>
                      <span className="text-body font-semibold text-af-dark group-hover:text-aff-red transition-colors flex-1">{evt.title}</span>
                      <span className="text-small text-af-dark/50 hidden md:block">{evt.venue}</span>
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
