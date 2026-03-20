"use client";

import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { Button } from "@/components/ui";
import { ContentBlock } from "@/components/sections";

export default function AccreditationPage() {
  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Acreditari presa" },
      ]} />
      <section className="bg-white">
        <Container className="pt-5 pb-10">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-4">Acreditari presa</h1>
          <p className="text-body-lg text-af-dark max-w-[640px] mb-8">
            Jurnalisti, critici de film si bloggeri sunt invitati sa solicite acreditare pentru Astra Film Festival 2025.
          </p>
          <Button variant="primary" href="https://forms.google.com">Solicita acreditare</Button>
        </Container>
      </section>
      <ContentBlock title="Informatii acreditare">
        <p>Acreditarea ofera acces la toate proiectiile din program, conferintele de presa, interviuri cu cineasti si materiale de presa.</p>
        <p>Termenul limita pentru solicitarea acreditarii este 1 septembrie 2025. Rezultatele vor fi comunicate in termen de 2 saptamani de la depunerea cererii.</p>
      </ContentBlock>
    </PageWrapper>
  );
}
