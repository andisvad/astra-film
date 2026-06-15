/**
 * Parteneri — AFF-filmpage-Partners-desktop (Figma 157229:23727)
 *
 * Layout: H1 70px + secțiuni per categorie (titlu 30px stânga + logo-uri dreapta).
 * Categorii: Patronaj, Partener strategic, Organizatori, Cofinanțat de,
 *            Parteneri instituționali, Sponsor principal.
 *
 * Notă: Logo-urile reale sunt imagini statice în /public/images/partners/.
 * Deocamdată afișăm placeholder-uri cu dimensiunile corecte.
 */

import { PageWrapper } from "@/components/layout";

export const metadata = {
  title: "Partenerii Astra Film Festival | AFF 2025",
};

interface PartnerSection {
  category: string;
  logos: Array<{ alt: string; src?: string; width: number; height: number }>;
}

const PARTNER_SECTIONS: PartnerSection[] = [
  {
    category: "Eveniment desfășurat sub Înaltul Patronaj al Președintelui României",
    logos: [{ alt: "Președintele României", width: 273, height: 200 }],
  },
  {
    category: "Partener Strategic",
    logos: [{ alt: "Ministerul Culturii și Identității Naționale", width: 288, height: 100 }],
  },
  {
    category: "Organizatori",
    logos: [
      { alt: "Astra Film", width: 115, height: 80 },
      { alt: "Consiliul Județean Sibiu", width: 178, height: 100 },
      { alt: "Muzeul Astra", width: 217, height: 50 },
    ],
  },
  {
    category: "Eveniment cofinanțat de",
    logos: [{ alt: "Primăria Sibiu", width: 197, height: 100 }],
  },
  {
    category: "Parteneri instituționali",
    logos: [
      { alt: "CNC", width: 80, height: 80 },
      { alt: "Institutul Cultural Român", width: 228, height: 80 },
      { alt: "Consulatul German", width: 224, height: 100 },
    ],
  },
  {
    category: "Sponsor principal",
    logos: [{ alt: "ING Bank", width: 214, height: 100 }],
  },
];

function LogoPlaceholder({ alt, width, height }: { alt: string; width: number; height: number }) {
  return (
    <div
      className="bg-af-light-gray flex items-center justify-center"
      style={{ width: Math.min(width, 280), height: Math.min(height, 120), maxWidth: "100%" }}
    >
      <span className="font-body text-[12px] text-af-dark/50 text-center px-2">{alt}</span>
    </div>
  );
}

export default function PartnersPage() {
  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        {/* Breadcrumbs */}
        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <p className="font-body text-[12px] text-af-dark">AFF &gt; Parteneri</p>
        </div>

        {/* Content */}
        <section className="px-5 lg:px-16 py-8 lg:py-[20px] max-w-[1440px] mx-auto flex flex-col gap-16 lg:gap-20">

          {/* H1 */}
          <h1 className="font-heading font-bold text-[40px] lg:text-[70px] leading-[1.2] text-af-dark">
            Partenerii Astra Film Festival 2025
          </h1>

          {/* Partner sections */}
          {PARTNER_SECTIONS.map((section, i) => (
            <div key={i} className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-start border-t border-af-dark/10 pt-8 lg:pt-0 lg:border-0">

              {/* Category label */}
              <div className="lg:flex-1 min-w-0">
                <h2 className="font-heading font-bold text-[20px] lg:text-[30px] leading-[1.2] text-af-dark">
                  {section.category}
                </h2>
              </div>

              {/* Logos */}
              <div className="flex flex-wrap gap-6 lg:gap-8 items-center lg:w-[800px]">
                {section.logos.map((logo, j) => (
                  <LogoPlaceholder key={j} {...logo} />
                ))}
              </div>
            </div>
          ))}

        </section>
      </main>
    </PageWrapper>
  );
}
