"use client";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";

const PARTNER_CATEGORIES = [
  { title: "Parteneri principali", count: 4 },
  { title: "Parteneri media", count: 6 },
  { title: "Sponsori", count: 8 },
  { title: "Parteneri institutionali", count: 5 },
];

export default function PartnersPage() {
  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[{ label: "Acasa", href: "/" }, { label: "Festival", href: "/festival" }, { label: "Parteneri" }]} />
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-10">Parteneri si sponsori</h1>
          <div className="flex flex-col gap-16">
            {PARTNER_CATEGORIES.map((cat) => (
              <div key={cat.title}>
                <h2 className="text-h2 text-af-dark mb-8">{cat.title}</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                  {Array.from({ length: cat.count }, (_, i) => (
                    <div key={i} className="aspect-[2/1] bg-af-light-gray flex items-center justify-center">
                      <span className="text-small text-af-dark/30">Logo {i + 1}</span>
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
