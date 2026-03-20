"use client";

import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { Button, ArrowActionIcon } from "@/components/ui";
import { ContentBlock } from "@/components/sections";

export default function VolunteersPage() {
  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Voluntari" },
      ]} />
      <section className="bg-white">
        <Container className="pt-5 pb-10">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-4">Voluntari</h1>
          <p className="text-body-lg text-af-dark max-w-[640px] mb-8">
            Fii parte din echipa care face festivalul posibil. Experienta, atmosfera si oameni faini te asteapta.
          </p>
          <Button variant="primary" href="https://forms.google.com" className="mb-8">Inscrie-te ca voluntar</Button>
        </Container>
      </section>
      <ContentBlock title="De ce sa fii voluntar?">
        <p>Voluntarii sunt inima festivalului. In fiecare an, peste 200 de voluntari contribuie la buna desfasurare a evenimentelor, proiectiilor si activitatilor speciale.</p>
        <p>Ca voluntar, vei avea acces la proiectii, vei cunoaste cineasti din intreaga lume si vei face parte dintr-o comunitate creativa unica.</p>
        <h3>Ce implica?</h3>
        <p>Programul de voluntariat presupune un minim de 4 ore pe zi pe durata festivalului. Vei fi repartizat intr-una din echipele: logistica, comunicare, protocol invitati sau asistenta tehnica.</p>
      </ContentBlock>
    </PageWrapper>
  );
}
