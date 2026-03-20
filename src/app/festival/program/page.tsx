"use client";

import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { SectionTitle, ArrowRightIcon } from "@/components/ui";
import Link from "next/link";

const PROGRAM_SECTIONS = [
  { title: "Sectiuni competitionale", href: "/festival/program/competition", count: 24 },
  { title: "Sectiuni tematice", href: "/festival/program/thematic", count: 36 },
  { title: "Expozitii", href: "/festival/program/exhibitions", count: 8 },
  { title: "Concerte", href: "/festival/program/concerts", count: 6 },
  { title: "DocTalks", href: "/festival/program/doctalks", count: 12 },
  { title: "Portret de autor", href: "/festival/program/portraits", count: 4 },
];

/**
 * Program overview page — links to all program sections
 */
export default function ProgramPage() {
  return (
    <PageWrapper
      brand="aff"
      navLinks={[
        { label: "Program", href: "/festival/program" },
        { label: "Calendar", href: "/festival/program/calendar" },
        { label: "Bilete", href: "/festival/tickets" },
      ]}
    >
      <Breadcrumbs
        items={[
          { label: "Acasa", href: "/" },
          { label: "Festival", href: "/festival" },
          { label: "Program" },
        ]}
      />

      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-10">
            Program
          </h1>

          <div className="flex flex-col divide-y divide-af-dark/10">
            {PROGRAM_SECTIONS.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className="group flex items-center justify-between py-6 md:py-8 hover:bg-af-light-gray/50 transition-colors -mx-4 px-4"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-h2 md:text-h1 text-af-dark group-hover:text-aff-red transition-colors">
                    {section.title}
                  </span>
                  <span className="text-body text-af-dark/40">
                    {section.count} filme
                  </span>
                </div>
                <ArrowRightIcon className="text-af-dark shrink-0" />
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
