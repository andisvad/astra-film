"use client";

import Image from "next/image";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";

const MOCK_IMAGES = Array.from({ length: 24 }, (_, i) => ({
  id: `img-${i}`,
  src: `/images/placeholders/gallery-${(i % 4) + 1}.jpg`,
  alt: `Astra Film Festival foto ${i + 1}`,
}));

export default function MediaPage() {
  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Galerie media" },
      ]} />
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-10">
            Galerie media
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {MOCK_IMAGES.map((img) => (
              <div key={img.id} className="relative aspect-square overflow-hidden bg-af-light-gray group cursor-pointer">
                <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
