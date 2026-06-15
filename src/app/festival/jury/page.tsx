/**
 * Juriul AFF — AFF-filmpage-Jury-desktop (Figma 157229:26909)
 *
 * TODO: conectare Eventival când se confirmă endpoint-ul corect.
 * Endpoint-ul /api/people returnează 17MB (toți oamenii) fără filtrare.
 * Se va folosi un endpoint dedicat sau o metodă de filtrare pe server.
 */

import { PageWrapper } from "@/components/layout";
import { SECTION_IDS } from "@/app/festival/data";

export const revalidate = 3600;

export const metadata = {
  title: "Juriul ediției | Astra Film Festival",
};

const JURY_SECTIONS = [
  { id: SECTION_IDS.ROMANIA,    label: "Competiția România",                    color: "#D22729" },
  { id: SECTION_IDS.EASTERN_EU, label: "Competiția Central și Est-Europeană",   color: "#1E90FF" },
  { id: SECTION_IDS.NEW_VOICES, label: "Voci emergente ale Filmului Documentar", color: "#FF9819" },
  { id: SECTION_IDS.DOCSCHOOL,  label: "DocSchool",                             color: "#A31A1C" },
  { id: SECTION_IDS.DOCSHORT,   label: "DocShort",                              color: "#565252" },
];

export default function JuryPage() {
  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        {/* Breadcrumbs */}
        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <p className="font-body text-[12px] text-af-dark">AFF &gt; Juriul ediției</p>
        </div>

        {/* Content */}
        <section className="px-5 lg:px-16 py-8 lg:py-[20px] max-w-[1440px] mx-auto flex flex-col gap-16 lg:gap-20">

          {/* H1 */}
          <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark">
            Juriul Astra Film Festival 2025
          </h1>

          {/* Sections placeholder */}
          {JURY_SECTIONS.map(section => (
            <div key={section.id} className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-start">
              {/* Label */}
              <div className="lg:flex-1 min-w-0">
                <h2 className="font-heading font-bold text-[30px] lg:text-[48px] leading-[1.2] text-af-dark">
                  {section.label}
                </h2>
              </div>

              {/* Placeholder */}
              <div className="lg:w-[608px] bg-af-light-gray p-6">
                <p className="font-body text-[16px] leading-[1.5] text-af-dark/60">
                  Membrii juriului vor fi anunțați în curând.
                </p>
              </div>
            </div>
          ))}

        </section>
      </main>
    </PageWrapper>
  );
}
