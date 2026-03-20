"use client";

import Image from "next/image";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";

export default function AboutPage() {
  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Despre festival" },
      ]} />
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[60px] leading-[1.2] text-af-dark mb-8">
            Despre Astra Film Festival
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <div className="text-body-lg text-af-dark space-y-6">
              <p>Astra Film Festival este cel mai mare festival de film documentar din Romania, cu o traditie de peste trei decenii. Fondat in 1993, festivalul are loc anual la Sibiu, reunind cineasti, producatori si iubitori de film documentar din intreaga lume.</p>
              <p>In fiecare an, festivalul prezinta peste 200 de filme din toate colturile lumii, in cadrul a peste 30 de sectiuni competitionale si tematice. Astra Film Festival este un spatiu de dialog, creativitate si descoperire, un loc unde povestile reale capata puterea de a schimba perspective.</p>
              <p>Editia 2025, cea de-a 32-a, va avea loc in perioada 19-26 octombrie la Sibiu si se anunta a fi una memorabila.</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-af-light-gray">
              <Image src="/images/placeholders/hero-festival.jpg" alt="Astra Film Festival" fill className="object-cover" sizes="50vw" />
            </div>
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
