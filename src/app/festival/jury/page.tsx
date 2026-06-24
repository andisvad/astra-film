import Image from "next/image";
import { PageWrapper } from "@/components/layout";
import { getJuryMembers } from "@/lib/eventival";
import type { EvPerson } from "@/lib/eventival";


export const dynamic = "force-dynamic";

export const metadata = {
  title: "Juriul ediției | Astra Film Festival",
};

const JURY_SECTION_ORDER = [
  "Competiția România",
  "Competiția central și est-europeană",
  "Competiția Voci emergente",
  "Competiția studențească",
  "Docshort competition",
];

const SECTION_LABELS: Record<string, string> = {
  "Competiția România":                    "Competiția România",
  "Competiția central și est-europeană":   "Competiția Central și Est-Europeană",
  "Competiția Voci emergente":             "Voci emergente ale Filmului Documentar",
  "Competiția studențească":               "DocSchool",
  "Docshort competition":                  "DocShort",
};

const SECTION_COLORS: Record<string, string> = {
  "Competiția România":                    "#D22729",
  "Competiția central și est-europeană":   "#1E90FF",
  "Competiția Voci emergente":             "#FF9819",
  "Competiția studențească":               "#A31A1C",
  "Docshort competition":                  "#565252",
};

export default async function JuryPage() {
  const jurors = await getJuryMembers();

  // Group by subgroup (= competition section)
  const bySection = new Map<string, EvPerson[]>();
  for (const person of jurors) {
    for (const g of person.groups ?? []) {
      if (g.group?.name === "Jury") {
        const key = g.subgroup?.name ?? "Altele";
        if (!bySection.has(key)) bySection.set(key, []);
        bySection.get(key)!.push(person);
      }
    }
  }

  // Sort sections in defined order; append unknown ones at end
  const sections = [
    ...JURY_SECTION_ORDER.filter(s => bySection.has(s)),
    ...[...bySection.keys()].filter(s => !JURY_SECTION_ORDER.includes(s)),
  ];

  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        <div className="max-w-[1440px] mx-auto px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <p className="font-body text-[12px] text-af-dark">AFF &gt; Juriul ediției</p>
        </div>

        <section className="px-5 lg:px-16 py-8 lg:py-[20px] max-w-[1440px] mx-auto flex flex-col gap-16 lg:gap-20">

          <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark">
            Juriul Astra Film Festival 2025
          </h1>

          {sections.length === 0 && (
            <p className="font-body text-[16px] text-af-dark/60">
              Membrii juriului vor fi anunțați în curând.
            </p>
          )}

          {sections.map(sectionKey => {
            const members = bySection.get(sectionKey) ?? [];
            const label   = SECTION_LABELS[sectionKey] ?? sectionKey;
            const color   = SECTION_COLORS[sectionKey] ?? "#D22729";
            return (
              <div key={sectionKey} className="flex flex-col gap-8">
                <h2
                  className="font-heading font-bold text-[30px] lg:text-[48px] leading-[1.2]"
                  style={{ color }}
                >
                  {label}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                  {members.map(person => (
                    <JurorCard key={person.id} person={person} />
                  ))}
                </div>
              </div>
            );
          })}

        </section>
      </main>
    </PageWrapper>
  );
}

function JurorCard({ person }: { person: EvPerson }) {
  const name       = [person.first_name, person.last_name].filter(Boolean).join(" ");
  const profession = person.professions_object?.[0]?.name ?? "";
  const bio        = (person.biography_local || person.biography || "").replace(/<[^>]+>/g, " ").trim();
  const country    = person.nationality?.name || person.country?.name || "";

  return (
    <div className="flex flex-col gap-3 items-center text-center">
      <div className="relative w-full max-w-[200px] aspect-square rounded-full bg-af-light-gray overflow-hidden">
        {person.profile_photo ? (
          <Image
            src={person.profile_photo}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 200px"
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 bg-af-dark/10" />
        )}
      </div>
      <div>
        <p className="font-heading font-bold text-[16px] leading-[1.3] text-af-dark">{name}</p>
        {(profession || country) && (
          <p className="font-body text-[13px] text-af-dark/60 mt-0.5">
            {[profession, country].filter(Boolean).join(" · ")}
          </p>
        )}
        {bio && (
          <p className="font-body text-[13px] leading-[1.5] text-af-dark/70 mt-2 line-clamp-4">{bio}</p>
        )}
      </div>
    </div>
  );
}
