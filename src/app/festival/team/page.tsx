"use client";

import Image from "next/image";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";

const TEAM_MEMBERS = Array.from({ length: 12 }, (_, i) => ({
  id: `member-${i + 1}`,
  name: ["Dumitru Budrala", "Ana Popescu", "Ion Marin", "Maria Ionescu", "Andrei Vasile", "Elena Stanescu", "Radu Gheorghe", "Cristina Moldovan", "Tudor Popa", "Ioana Dragomir", "Mihai Lungu", "Alexandra Rus"][i],
  role: ["Director Festival", "Director Artistic", "Director Executiv", "Coordonator Program", "Coordonator Logistica", "Responsabil Comunicare", "Coordonator Tehnic", "Coordonator Voluntari", "Manager Evenimente", "Responsabil Parteneri", "Producator", "Coordonator Junior"][i],
}));

export default function TeamPage() {
  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Echipa" },
      ]} />
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-10">
            Echipa festivalului
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.id} className="flex flex-col gap-4">
                <div className="relative aspect-[3/4] overflow-hidden bg-af-light-gray">
                  <Image src="/images/placeholders/poster-1.jpg" alt={member.name} fill className="object-cover" sizes="25vw" />
                </div>
                <div>
                  <h3 className="text-h3 text-af-dark text-[18px]">{member.name}</h3>
                  <p className="text-body text-af-dark/60 text-[14px]">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
