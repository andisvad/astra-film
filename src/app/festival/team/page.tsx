import Image from "next/image";
import { PageWrapper } from "@/components/layout";
import { getTeamMembers } from "@/lib/eventival";
import type { EvPerson } from "@/lib/eventival";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

export const metadata = {
  title: "Echipa festivalului | Astra Film Festival",
};

// Subgroups to show and their display order
const ROLE_ORDER = [
  "Festival director",
  "Artistic director",
  "Gala Director",
  "Guest services manager",
  "PR & Communication",
  "Print Traffic Manager",
  "Manager Q&A/ DocTalk",
  "Production",
  "Logistics",
  "Festival office",
  "Ticketing  Event Book",
  "Photographer",
  "Graphic Designer",
  "Video Production",
  "Jury manager",
  "Location Manager",
  "Driver",
  "Volunteer Assistant",
  "Press Accreditation ",
  "Guest Office",
  "Casier Info Point",
  "Agence K",
];

export default async function TeamPage() {
  const team = await getTeamMembers();

  // Group by subgroup (role)
  const byRole = new Map<string, EvPerson[]>();
  for (const person of team) {
    for (const g of person.groups ?? []) {
      if (g.group?.name === "Festival team") {
        const key = g.subgroup?.name ?? "Altele";
        if (!byRole.has(key)) byRole.set(key, []);
        byRole.get(key)!.push(person);
      }
    }
  }

  // Sort roles in defined order; append unknown at end
  const roles = [
    ...ROLE_ORDER.filter(r => byRole.has(r)),
    ...[...byRole.keys()].filter(r => !ROLE_ORDER.includes(r)),
  ];

  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <p className="font-body text-[12px] text-af-dark">AFF &gt; Echipa festivalului</p>
        </div>

        <section className="px-5 lg:px-16 py-8 lg:py-[20px] max-w-[1440px] mx-auto flex flex-col gap-12 lg:gap-16">

          <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark">
            Echipa Astra Film Festival 2025
          </h1>

          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
            <div className="lg:flex-1 min-w-0">
              <p className="font-heading font-bold text-[22px] lg:text-[30px] leading-[1.2] text-af-dark">
                Oamenii din spatele festivalului care fac ca totul să fie posibil.
              </p>
            </div>
            <div className="lg:flex-1 min-w-0">
              <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                Astra Film Festival este rezultatul muncii unei echipe dedicate de profesioniști,
                voluntari și colaboratori care lucrează tot anul pentru a aduce cei mai buni
                cineaști documentariști la Sibiu.
              </p>
            </div>
          </div>

          {team.length === 0 ? (
            <div className="bg-af-light-gray p-8 lg:p-12">
              <p className="font-heading font-bold text-[24px] leading-[1.2] text-af-dark">
                Echipa completă va fi publicată în curând.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-12 lg:gap-16">
              {roles.map(roleKey => {
                const members = byRole.get(roleKey) ?? [];
                return (
                  <div key={roleKey} className="flex flex-col gap-6">
                    <h2 className="font-heading font-bold text-[22px] lg:text-[30px] leading-[1.2] text-af-dark border-b border-af-dark/10 pb-3">
                      {roleKey.trim()}
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                      {members.map(person => (
                        <TeamMemberCard key={person.id} person={person} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </section>
      </main>
    </PageWrapper>
  );
}

function TeamMemberCard({ person }: { person: EvPerson }) {
  const name    = [person.first_name, person.last_name].filter(Boolean).join(" ");
  const company = person.contacts?.[0]?.company?.name ?? "";

  return (
    <div className="flex flex-col gap-3 items-center text-center">
      <div className="relative w-full max-w-[160px] aspect-square rounded-full bg-af-light-gray overflow-hidden">
        {person.profile_photo ? (
          <Image
            src={person.profile_photo}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 160px"
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 bg-af-dark/10 flex items-center justify-center">
            <span className="font-heading font-bold text-[32px] text-af-dark/20">
              {person.first_name?.[0]}{person.last_name?.[0]}
            </span>
          </div>
        )}
      </div>
      <div>
        <p className="font-heading font-bold text-[15px] leading-[1.3] text-af-dark">{name}</p>
        {company && (
          <p className="font-body text-[12px] text-af-dark/50 mt-0.5">{company}</p>
        )}
      </div>
    </div>
  );
}
