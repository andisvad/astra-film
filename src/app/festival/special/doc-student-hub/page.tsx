"use client";

import Image from "next/image";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { Button } from "@/components/ui";
import { ContentBlock } from "@/components/sections";

const PROGRAM_ITEMS = [
  { title: "Workshop: Introducere in filmul documentar", date: "21 OCT", time: "10:00 - 13:00", venue: "Casa de Cultura" },
  { title: "Masterclass: De la idee la ecran", date: "22 OCT", time: "14:00 - 17:00", venue: "Astra Film Cinema" },
  { title: "Panel: Finantarea filmului documentar", date: "23 OCT", time: "10:00 - 12:00", venue: "Sala Thalia" },
  { title: "Proiectie + Q&A: Filme studentesti", date: "24 OCT", time: "16:00 - 19:00", venue: "Astra Film Cinema" },
  { title: "Networking: Tineri cineasti", date: "25 OCT", time: "11:00 - 13:00", venue: "Casa de Cultura" },
];

export default function DocStudentHubPage() {
  return (
    <PageWrapper brand="aff" navLinks={[
      { label: "Program", href: "/festival/program" },
      { label: "Calendar", href: "/festival/program/calendar/list" },
    ]}>
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Doc Student Hub" },
      ]} />

      {/* Hero */}
      <section className="bg-white">
        <Container className="pt-5 pb-10">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16">
            <div className="flex-1 flex flex-col gap-6">
              <h1 className="font-heading font-bold text-[40px] md:text-[60px] leading-[1.2] text-af-dark">
                Doc Student Hub
              </h1>
              <p className="text-body-lg text-af-dark max-w-[600px]">
                Programul dedicat studentilor si tinerilor cineasti. Workshop-uri, masterclass-uri, proiectii si oportunitati de networking cu profesionisti din industrie.
              </p>
              <Button variant="primary" href="https://forms.google.com">
                Inscrie-te acum
              </Button>
            </div>
            <div className="relative w-full md:w-[400px] aspect-[4/3] overflow-hidden bg-af-light-gray shrink-0">
              <Image
                src="https://images.unsplash.com/photo-1686605053487-914dcf0389d7?w=1200&q=80"
                alt="Doc Student Hub"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>
          </div>
        </Container>
      </section>

      <ContentBlock title="Despre program">
        <p>
          Doc Student Hub este programul Astra Film Festival dedicat noii generatii de documentaristi. Lansat in 2018, programul ofera un spatiu de formare, dialog si inspiratie pentru studenti si tineri cineasti din Romania si din strainatate.
        </p>
        <p>
          Participantii au acces la workshop-uri practice, masterclass-uri sustinute de cineasti consacrati, sesiuni de pitch si proiectii urmate de discutii cu autorii.
        </p>
      </ContentBlock>

      {/* Program schedule */}
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h2 className="text-h1 text-af-dark mb-8">Program</h2>
          <div className="flex flex-col divide-y divide-af-dark/10">
            {PROGRAM_ITEMS.map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8 py-5">
                <div className="flex items-baseline gap-3 md:w-[200px] shrink-0">
                  <span className="font-heading font-bold text-[18px] text-aff-red">{item.date}</span>
                  <span className="font-body font-semibold text-[14px] text-af-dark">{item.time}</span>
                </div>
                <div className="flex-1">
                  <span className="font-body font-semibold text-[16px] text-af-dark">{item.title}</span>
                </div>
                <span className="text-small text-af-dark/50">{item.venue}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
