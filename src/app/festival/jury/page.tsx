"use client";
import Image from "next/image";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";

const JURY_MEMBERS = Array.from({ length: 6 }, (_, i) => ({
  id: `jury-${i + 1}`,
  name: ["Sophie Fiennes", "Werner Herzog", "Petra Costa", "Kim Longinotto", "Frederick Wiseman", "Mira Nair"][i],
  bio: "Cineast de renume international, cu o cariera ce se intinde pe mai multe decenii. Lucrarile sale au fost premiate la festivaluri de prestigiu din intreaga lume.",
}));

export default function JuryPage() {
  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[{ label: "Acasa", href: "/" }, { label: "Festival", href: "/festival" }, { label: "Juriul editiei" }]} />
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-10">Juriul editiei</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {JURY_MEMBERS.map((member) => (
              <div key={member.id} className="flex flex-col gap-6">
                <div className="relative aspect-[3/4] overflow-hidden bg-af-light-gray">
                  <Image src="/images/placeholders/poster-1.jpg" alt={member.name} fill className="object-cover" sizes="33vw" />
                </div>
                <div>
                  <h3 className="text-h2 text-af-dark mb-2">{member.name}</h3>
                  <p className="text-body text-af-dark/80">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
