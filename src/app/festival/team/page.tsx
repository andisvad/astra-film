/**
 * Echipa festivalului — AFF-filmpage-Team-desktop (Figma 157229:26012)
 *
 * TODO: conectare Eventival când se confirmă endpoint-ul corect.
 * Endpoint-ul /api/people returnează 17MB (toți oamenii) — filtrul
 * contact_type nu e suportat. Se va folosi un endpoint dedicat echipei.
 */

import { PageWrapper } from "@/components/layout";

export const revalidate = 3600;

export const metadata = {
  title: "Echipa festivalului | Astra Film Festival",
};

export default function TeamPage() {
  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        {/* Breadcrumbs */}
        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <p className="font-body text-[12px] text-af-dark">AFF &gt; Echipa festivalului</p>
        </div>

        {/* Content */}
        <section className="px-5 lg:px-16 py-8 lg:py-[20px] max-w-[1440px] mx-auto flex flex-col gap-12 lg:gap-16">

          {/* H1 */}
          <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark">
            Echipa Astra Film Festival 2025
          </h1>

          {/* Intro */}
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

          {/* Coming soon */}
          <div className="bg-af-light-gray p-8 lg:p-12 flex flex-col gap-4">
            <p className="font-heading font-bold text-[24px] leading-[1.2] text-af-dark">
              Echipa completă va fi publicată în curând.
            </p>
            <p className="font-body text-[16px] leading-[1.5] text-af-dark">
              Dacă vrei să intri în legătură cu echipa noastră, ne poți contacta la{" "}
              <a href="mailto:aff@astrafilm.ro" className="underline">aff@astrafilm.ro</a>.
            </p>
          </div>

        </section>
      </main>
    </PageWrapper>
  );
}
