"use client";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";

const AWARD_CATEGORIES = [
  { category: "Marele Premiu Astra Film", winner: "Filmul XYZ", director: "Regizor ABC" },
  { category: "Premiul pentru cel mai bun lungmetraj", winner: "Documentarul DEF", director: "Regizor GHI" },
  { category: "Premiul pentru cel mai bun scurtmetraj", winner: "Povestea JKL", director: "Regizor MNO" },
  { category: "Premiul special al juriului", winner: "Viziunea PQR", director: "Regizor STU" },
  { category: "Premiul publicului", winner: "Momentul VWX", director: "Regizor YZA" },
  { category: "Competitia Romania", winner: "Romania BCD", director: "Regizor EFG" },
];

export default function AwardsPage() {
  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[{ label: "Acasa", href: "/" }, { label: "Festival", href: "/festival" }, { label: "Premii" }]} />
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-10">Premii</h1>
          <div className="flex flex-col divide-y divide-af-dark/10">
            {AWARD_CATEGORIES.map((award) => (
              <div key={award.category} className="py-8 md:py-10 flex flex-col md:flex-row md:items-start gap-4 md:gap-16">
                <div className="md:w-[400px] shrink-0">
                  <h3 className="text-h3 text-aff-red">{award.category}</h3>
                </div>
                <div className="flex-1">
                  <p className="text-h2 text-af-dark">{award.winner}</p>
                  <p className="text-body text-af-dark/60 mt-1">{award.director}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
