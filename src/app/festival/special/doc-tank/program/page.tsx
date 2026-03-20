"use client";

import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";

const DOCTANK_SCHEDULE = [
  { day: "Ziua 1 — 20 OCT", events: [
    { time: "10:00", title: "Deschidere oficiala DocTank", venue: "Sala Thalia" },
    { time: "11:00", title: "Prezentari proiecte — Sesiunea 1", venue: "Sala Thalia" },
    { time: "14:00", title: "Sesiuni mentorat individual", venue: "Casa de Cultura" },
    { time: "17:00", title: "Workshop: Structura narativa in documentar", venue: "Sala Thalia" },
  ]},
  { day: "Ziua 2 — 21 OCT", events: [
    { time: "10:00", title: "Prezentari proiecte — Sesiunea 2", venue: "Sala Thalia" },
    { time: "13:00", title: "Sesiuni mentorat individual", venue: "Casa de Cultura" },
    { time: "16:00", title: "Panel: Coproductia internationala", venue: "Sala Thalia" },
  ]},
  { day: "Ziua 3 — 22 OCT", events: [
    { time: "10:00", title: "Workshop: Pitch-ul perfect", venue: "Sala Thalia" },
    { time: "14:00", title: "Sesiuni mentorat individual", venue: "Casa de Cultura" },
    { time: "17:00", title: "Networking & cocktail", venue: "Piata Mica" },
  ]},
  { day: "Ziua 4 — 23 OCT", events: [
    { time: "10:00", title: "Prezentari finale", venue: "Astra Film Cinema" },
    { time: "14:00", title: "Deliberari juriu", venue: "Sala Thalia" },
    { time: "18:00", title: "Ceremonia de premiere DocTank", venue: "Astra Film Cinema" },
  ]},
];

export default function DocTankProgramPage() {
  return (
    <PageWrapper brand="aff" navLinks={[
      { label: "Program", href: "/festival/program" },
      { label: "DocTank", href: "/festival/special/doc-tank" },
    ]}>
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "DocTank", href: "/festival/special/doc-tank" },
        { label: "Program" },
      ]} />

      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-4">
            DocTank — Program
          </h1>
          <p className="text-body-lg text-af-dark max-w-[640px] mb-12">
            Programul complet al sesiunilor DocTank in cadrul Astra Film Festival 2025.
          </p>

          <div className="flex flex-col gap-12">
            {DOCTANK_SCHEDULE.map((day) => (
              <div key={day.day}>
                <h2 className="text-h2 text-af-dark mb-4 pb-3 border-b-2 border-aff-red">
                  {day.day}
                </h2>
                <div className="flex flex-col divide-y divide-af-dark/5">
                  {day.events.map((evt, i) => (
                    <div key={i} className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8 py-4">
                      <span className="font-heading font-bold text-[20px] text-aff-red w-[70px] shrink-0">
                        {evt.time}
                      </span>
                      <span className="font-body font-semibold text-[16px] text-af-dark flex-1">
                        {evt.title}
                      </span>
                      <span className="text-small text-af-dark/50">{evt.venue}</span>
                    </div>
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
