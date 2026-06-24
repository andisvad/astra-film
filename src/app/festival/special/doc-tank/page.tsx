"use client";

import Image from "next/image";
import Link from "next/link";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { Button, ArrowRightIcon } from "@/components/ui";
import { ContentBlock } from "@/components/sections";

export default function DocTankPage() {
  return (
    <PageWrapper brand="aff" navLinks={[
      { label: "Program", href: "/festival/program" },
      { label: "Calendar", href: "/festival/program/calendar/list" },
    ]}>
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "DocTank" },
      ]} />

      {/* Hero */}
      <section className="bg-white">
        <Container className="pt-5 pb-10">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16">
            <div className="flex-1 flex flex-col gap-6">
              <h1 className="font-heading font-bold text-[40px] md:text-[60px] leading-[1.2] text-af-dark">
                DocTank
              </h1>
              <p className="text-body-lg text-af-dark max-w-[600px]">
                Platforma de dezvoltare de proiecte documentare a Astra Film Festival. Un program de mentorat intensiv pentru cineasti aflati in diferite stadii ale productiei.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button variant="primary" href="https://forms.google.com">
                  Aplica acum
                </Button>
                <Link href="/festival/special/doc-tank/program" className="flex items-center gap-2 text-link text-af-dark hover:text-aff-red transition-colors">
                  Vezi programul <ArrowRightIcon />
                </Link>
              </div>
            </div>
            <div className="relative w-full md:w-[400px] aspect-[4/3] overflow-hidden bg-af-light-gray shrink-0">
              <Image
                src="https://images.unsplash.com/photo-1553101497-d1cd9d74660b?w=1200&q=80"
                alt="DocTank"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>
          </div>
        </Container>
      </section>

      <ContentBlock title="Despre DocTank">
        <p>
          DocTank este programul de industrie al Astra Film Festival, destinat cineastilor documentaristi care doresc sa isi dezvolte proiectele intr-un cadru profesional, alaturi de mentori si experti internationali.
        </p>
        <p>
          De-a lungul celor 5 zile de program, participantii beneficiaza de sesiuni de mentorat individual, workshop-uri de pitch, prezentari de caz si oportunitati de networking cu producatori, distribuitori si reprezentanti ai fondurilor de finantare.
        </p>
        <h3>Criterii de eligibilitate</h3>
        <p>
          Pot aplica cineasti cu un proiect de documentar in stadiu de dezvoltare sau productie. Sunt acceptate proiecte din orice tara, cu prioritate pentru cele din Europa Centrala si de Est.
        </p>
      </ContentBlock>

      {/* Past editions highlights */}
      <section className="bg-af-light-gray">
        <Container className="py-10 md:py-16">
          <h2 className="text-h1 text-af-dark mb-8">Editii anterioare</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[2024, 2023, 2022].map((year) => (
              <div key={year} className="bg-white p-6 md:p-8 flex flex-col gap-3">
                <span className="font-heading font-bold text-[36px] text-aff-red">{year}</span>
                <p className="text-body text-af-dark">12 proiecte selectate, 8 mentori internationali, 3 premii acordate.</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
