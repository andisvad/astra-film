"use client";

import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { Button, ArrowActionIcon } from "@/components/ui";

const TICKET_TYPES = [
  { name: "Bilet individual", price: "25 LEI", desc: "Acces la o singura proiectie" },
  { name: "Abonament 5 filme", price: "100 LEI", desc: "Alege orice 5 proiectii din program" },
  { name: "Abonament Full", price: "200 LEI", desc: "Acces nelimitat la toate proiectiile" },
  { name: "Day Pass Luni", price: "50 LEI", desc: "Toate proiectiile din ziua de luni, 20 OCT" },
  { name: "Day Pass Marti", price: "50 LEI", desc: "Toate proiectiile din ziua de marti, 21 OCT" },
  { name: "Day Pass Miercuri", price: "50 LEI", desc: "Toate proiectiile din ziua de miercuri, 22 OCT" },
];

export default function TicketsPage() {
  return (
    <PageWrapper brand="aff" navLinks={[
      { label: "Program", href: "/festival/program" },
      { label: "Calendar", href: "/festival/program/calendar/list" },
      { label: "Bilete", href: "/festival/tickets" },
    ]}>
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Bilete si abonamente" },
      ]} />
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-4">
            Bilete si abonamente
          </h1>
          <p className="text-body-lg text-af-dark mb-12 max-w-[640px]">
            Alege tipul de bilet sau abonament care ti se potriveste. Toate biletele sunt valabile pentru editia 2025 a festivalului.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {TICKET_TYPES.map((ticket) => (
              <div key={ticket.name} className="border-[1.5px] border-af-dark p-6 md:p-10 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h3 className="text-h3 text-af-dark">{ticket.name}</h3>
                  <p className="font-heading font-bold text-[36px] leading-[1.2] text-aff-red">{ticket.price}</p>
                </div>
                <p className="text-body text-af-dark flex-1">{ticket.desc}</p>
                <Button variant="primary" href={`/tickets/${ticket.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  Cumpara
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
