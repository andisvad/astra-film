/**
 * Voluntari — AFF-Volunteers-desktop (Figma 157229:30255)
 *
 * Hero dark: "Hai în echipa Astra Film Festival" (70px white)
 * Section 1: "Înscrie-te și devino voluntar!" heading + text + photo
 * Section 2: "Ce îți oferim?" + bullet list
 * Section 3: "Alege echipa" + departments accordion + CTA button
 */

import { PageWrapper } from "@/components/layout";

export const metadata = {
  title: "Voluntari | Astra Film Festival",
};

const DEPARTMENTS = [
  {
    name: "Astra Film Junior",
    description: "Dacă alegi acest departament, vei fi parte din echipa care face posibilă experiența Astra Film pentru cei mai tineri spectatori. Vei ajuta la buna desfășurare a proiecțiilor și activităților dedicate copiilor și adolescenților.",
    tasks: [
      "Coordonarea accesului publicului și verificarea biletelor",
      "Așezarea spectatorilor în sală și menținerea ordinii",
      "Colaborarea cu managerul de locație pentru buna desfășurare a proiecțiilor",
      "Ghidarea grupurilor școlare și crearea unui mediu prietenos și sigur",
      "Sprijinirea activităților educaționale pentru copii și tineri",
    ],
    schedule: "Tura de dimineață: 7:30 – 15:00 (luni – duminică), dedicată proiecțiilor Astra Film Junior.",
    requirements: [
      "Au abilități bune de comunicare, mai ales cu cei mici",
      "Lucrează bine în echipă",
      "Sunt atenți la detalii și se adaptează rapid",
      "Au răbdare și empatie",
    ],
  },
  {
    name: "Proiecții și Logistică",
    description: "Echipa de logistică asigură buna desfășurare a proiecțiilor în toate sălile festivalului.",
    tasks: [
      "Managementul accesului publicului la proiecții",
      "Coordonarea echipamentelor tehnice",
      "Asistarea publicului la orientarea în spațiile festivalului",
    ],
    schedule: "Ture flexibile pe toată durata festivalului (19–26 octombrie).",
    requirements: [
      "Organizați și proactivi",
      "Bune abilități de comunicare",
      "Disponibili pentru ture în weekend",
    ],
  },
  {
    name: "Comunicare și Social Media",
    description: "Echipa de comunicare documentează festivalul și creează conținut pentru canalele noastre.",
    tasks: [
      "Fotografierea și filmarea evenimentelor",
      "Crearea de conținut pentru rețelele sociale",
      "Interviuri cu invitații și publicul festivalului",
    ],
    schedule: "Program adaptat la evenimentele din program.",
    requirements: [
      "Pasionați de comunicare și social media",
      "Experință în fotografie sau video (avantaj)",
      "Creativi și adaptabili",
    ],
  },
];

export default function VolunteersPage() {
  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        {/* ── Hero ─────────────────────────────────────── */}
        <section className="relative h-[380px] lg:h-[460px] flex items-center px-5 lg:px-16 overflow-hidden bg-af-dark">
          <div className="absolute inset-0 bg-black/80" />
          <div className="relative z-10 max-w-[550px]">
            <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-white">
              Hai în echipa Astra Film Festival
            </h1>
          </div>
        </section>

        {/* ── Înscrie-te ───────────────────────────────── */}
        <section className="px-5 lg:px-16 py-12 lg:py-16 max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center">
            <div className="flex-1 min-w-0 flex flex-col gap-6">
              <h2 className="font-heading font-bold text-[36px] lg:text-[48px] leading-[1.2] text-af-dark">
                Înscrie-te și devino voluntar!
              </h2>
              <div className="flex flex-col gap-4 font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                <p>
                  Între 19 și 26 octombrie 2025, Sibiu devine locul unde filmul documentar inspiră și aduce
                  oamenii împreună. La Astra Film Festival, voluntarii sunt sufletul evenimentului — ajută la
                  organizare, susțin proiecțiile și creează atmosfera prietenoasă care ne definește.
                  Apreciem diversitatea, libertatea de exprimare și dialogul deschis, iar implicarea ta contează.
                </p>
                <p>
                  Alătură-te nouă și vei contribui la o experiență culturală de prestigiu internațional, vei lucra
                  alături de oameni pasionați și vei fi parte din energia care face festivalul posibil.
                </p>
              </div>
            </div>
            <div className="flex-1 min-w-0 h-[320px] lg:h-[405px] bg-af-light-gray relative overflow-hidden">
              {/* Placeholder — real photo to be added */}
            </div>
          </div>
        </section>

        {/* ── Ce îți oferim? ───────────────────────────── */}
        <section className="px-5 lg:px-16 py-12 lg:py-16 max-w-[1440px] mx-auto border-t border-af-dark/10">
          <h2 className="font-heading font-bold text-[36px] lg:text-[48px] leading-[1.2] text-af-dark mb-8">
            Ce îți oferim?
          </h2>
          <ul className="flex flex-col gap-4 font-body font-bold text-[16px] lg:text-[18px] leading-[1.5] text-af-dark list-disc pl-6">
            <li>O experiență practică într-un eveniment cultural internațional</li>
            <li>Tricou și ecuson oficial AFF</li>
            <li>Acces la proiecții și evenimente speciale (în limita locurilor disponibile)</li>
            <li>Decontarea transportului (unde se aplică)</li>
            <li>Evenimente dedicate voluntarilor și petrecerea voluntarilor</li>
          </ul>
          <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark mt-6">
            Vino să trăim împreună magia Astra Film Festival și să transformăm pasiunea pentru film
            într-o experiență de neuitat!
          </p>
        </section>

        {/* ── Alege echipa ────────────────────────────── */}
        <section className="px-5 lg:px-16 py-12 lg:py-16 max-w-[1440px] mx-auto border-t border-af-dark/10">
          <h2 className="font-heading font-bold text-[36px] lg:text-[48px] leading-[1.2] text-af-dark mb-8">
            Alege echipa din care vrei să faci parte
          </h2>

          <div className="flex flex-col gap-0 border-t border-af-dark">
            {DEPARTMENTS.map((dept, i) => (
              <details key={i} className="group border-b border-af-dark">
                <summary className="flex items-center justify-between p-5 lg:px-5 cursor-pointer list-none hover:bg-af-light-gray transition-colors">
                  <span className="font-body font-bold text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                    {dept.name}
                  </span>
                  <span className="material-symbols-sharp text-af-dark group-open:rotate-180 transition-transform">
                    expand_more
                  </span>
                </summary>
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 p-5 lg:p-8 bg-white">
                  <div className="flex-1 min-w-0 flex flex-col gap-5">
                    <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                      {dept.description}
                    </p>
                    <div>
                      <p className="font-body font-bold text-[16px] leading-[1.5] text-af-dark mb-2">Ce vei face:</p>
                      <ul className="list-disc pl-5 flex flex-col gap-1">
                        {dept.tasks.map((t, j) => (
                          <li key={j} className="font-body text-[16px] leading-[1.5] text-af-dark">{t}</li>
                        ))}
                      </ul>
                    </div>
                    <p className="font-body text-[16px] leading-[1.5] text-af-dark">
                      <strong>Program:</strong> {dept.schedule}
                    </p>
                    <div>
                      <p className="font-body font-bold text-[16px] leading-[1.5] text-af-dark mb-2">
                        Căutăm voluntari care:
                      </p>
                      <ul className="list-disc pl-5 flex flex-col gap-1">
                        {dept.requirements.map((r, j) => (
                          <li key={j} className="font-body text-[16px] leading-[1.5] text-af-dark">{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>

          {/* CTA */}
          <div className="flex justify-center mt-12">
            <a
              href="https://forms.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-aff-red text-white font-body font-semibold text-[20px] lg:text-[24px] leading-[1.5] px-16 py-4 hover:bg-af-dark transition-colors"
            >
              Înscrie-te acum
            </a>
          </div>
        </section>

      </main>
    </PageWrapper>
  );
}
