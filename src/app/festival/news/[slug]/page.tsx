"use client";

import { use } from "react";
import Image from "next/image";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { Tag } from "@/components/ui";

export default function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Stiri", href: "/festival/news" },
        { label: "Articol" },
      ]} />
      <article className="bg-white">
        <Container className="pt-5 pb-16">
          {/* Hero image */}
          <div className="relative w-full aspect-[632/300] md:aspect-[1312/500] overflow-hidden bg-af-light-gray mb-8">
            <Image src="/images/placeholders/news-1.jpg" alt="" fill className="object-cover" sizes="100vw" priority />
            <Tag className="absolute top-0 left-0">Eticheta</Tag>
          </div>
          {/* Article content */}
          <div className="max-w-[800px]">
            <h1 className="font-heading font-bold text-[30px] md:text-[48px] leading-[1.2] text-af-dark mb-4">
              S-au deschis inscrierile pentru Astra Film Festival 2025
            </h1>
            <p className="text-small text-af-dark/50 mb-8">15 martie 2025</p>
            <div className="text-body-lg text-af-dark space-y-6">
              <p>Festivalul International de Film Documentar Astra Film de la Sibiu a deschis sesiunea de inscrieri pentru editia 2025.</p>
              <p>Cineasti din intreaga lume sunt invitati sa inscrie productii documentare realizate dupa 1 ianuarie 2024. Festivalul accepta inscrierea filmelor de lungmetraj, scurtmetraj si filme de animatie documentara.</p>
              <p>Astra Film Festival 2025 va avea loc in perioada 19-26 octombrie la Sibiu, Romania. Editia din acest an se anunta a fi una speciala, marcand cea de-a 32-a editie a festivalului.</p>
            </div>
          </div>
        </Container>
      </article>
    </PageWrapper>
  );
}
