/**
 * Premii — AFF-premii-desktop (Figma 157229:25024)
 *
 * Date din Eventival: events de tip "Award" / "Premiu".
 * Layout: H1 70px + secțiuni per competiție.
 * Fiecare secțiune: title card (bg colorat + categorie + premii) + câștigători.
 *
 * Dacă Eventival nu returnează premii (ediție în desfășurare sau viitoare),
 * afișăm un mesaj "Premiile vor fi anunțate în curând".
 */

import { PageWrapper } from "@/components/layout";
import { getEvents } from "@/lib/eventival";

export const revalidate = 3600;

export const metadata = {
  title: "Premiile ediției 2025 | Astra Film Festival",
};

/* ── Secțiunile de concurs cu culorile din design system ──── */
const COMPETITION_SECTIONS = [
  { id: "romania",    label: "Competiția România",                    color: "#D22729" },
  { id: "cee",        label: "Competiția Central și Est-Europeană",   color: "#1E90FF" },
  { id: "newvoices",  label: "Voci emergente ale Filmului Documentar", color: "#FF9819" },
  { id: "docschool",  label: "DocSchool",                             color: "#A31A1C" },
  { id: "docshort",   label: "DocShort",                              color: "#565252" },
];

interface AwardEntry {
  id: string;
  category: string;
  winner?: string;
  director?: string;
  film?: string;
  section: string;
}

export default async function AwardsPage() {
  // Fetch events tagged as awards from Eventival
  let awards: AwardEntry[] = [];
  try {
    const events = await getEvents({ maxResult: 200 });
    // Filter for award events (type name contains "Premiu" or "Award")
    const awardEvents = events.filter(ev =>
      ev.types?.some(t =>
        t.name.toLowerCase().includes("premiu") ||
        t.name.toLowerCase().includes("award") ||
        t.name.toLowerCase().includes("prize")
      )
    );
    awards = awardEvents.map(ev => ({
      id: String(ev.id),
      category: ev.name_local || "",
      winner: ev.relations?.people?.[0]
        ? `${ev.relations.people[0].name}`
        : undefined,
      film: ev.relations?.films?.[0]
        ? (ev.relations.films[0] as { title?: string }).title
        : undefined,
      section: ev.categories?.[0]?.name || "General",
    }));
  } catch {
    // Non-critical — show "coming soon"
  }

  const hasAwards = awards.length > 0;

  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        {/* Breadcrumbs */}
        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <p className="font-body text-[12px] text-af-dark">AFF &gt; Premii</p>
        </div>

        {/* Content */}
        <section className="px-5 lg:px-16 py-8 lg:py-[20px] max-w-[1440px] mx-auto flex flex-col gap-16 lg:gap-20">

          {/* H1 */}
          <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark">
            Premiile ediției 2025
          </h1>

          {!hasAwards ? (
            /* Coming soon */
            <div className="flex flex-col gap-6 py-12">
              <p className="font-heading font-bold text-[30px] leading-[1.2] text-af-dark/60">
                Premiile vor fi anunțate în curând.
              </p>
              <p className="font-body text-[18px] leading-[1.5] text-af-dark">
                Câștigătorii ediției 2025 vor fi anunțați în ultima zi a festivalului,
                pe 26 octombrie 2025.
              </p>
            </div>
          ) : (
            /* Award sections */
            COMPETITION_SECTIONS.map(section => {
              const sectionAwards = awards.filter(a =>
                a.section.toLowerCase().includes(section.id) ||
                a.category.toLowerCase().includes(section.label.toLowerCase().slice(0, 10))
              );
              if (sectionAwards.length === 0) return null;

              return (
                <div key={section.id} className="flex flex-col gap-8">
                  {/* Section title card */}
                  <div
                    className="px-8 lg:px-12 py-8 lg:py-10"
                    style={{ backgroundColor: section.color }}
                  >
                    <h2 className="font-heading font-bold text-[36px] lg:text-[48px] leading-[1.2] text-white">
                      {section.label}
                    </h2>
                  </div>

                  {/* Winners */}
                  <div className="flex flex-col divide-y divide-af-dark/10">
                    {sectionAwards.map(award => (
                      <div key={award.id} className="py-8 flex flex-col lg:flex-row gap-4 lg:gap-20 items-start">
                        {/* Category */}
                        <div className="lg:flex-1 min-w-0">
                          <h3 className="font-heading font-bold text-[24px] leading-[1.3] text-af-dark">
                            {award.category}
                          </h3>
                        </div>

                        {/* Winner */}
                        <div className="lg:w-[800px] flex flex-col gap-1">
                          {award.film && (
                            <p className="font-heading font-bold text-[24px] lg:text-[30px] leading-[1.2] text-af-dark">
                              {award.film}
                            </p>
                          )}
                          {award.winner && (
                            <p className="font-body text-[16px] leading-[1.5] text-af-dark/70">
                              {award.winner}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </section>
      </main>
    </PageWrapper>
  );
}
