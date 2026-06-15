/**
 * Povestea noastră — AFF-DespreAFF-desktop (Figma 157229:24237)
 * Static page: heading 70px + lead bold 30px + body 18px + video placeholder
 */

import { PageWrapper } from "@/components/layout";
import { PlayIcon } from "@/components/ui/icons";

export const metadata = {
  title: "Povestea noastră | Astra Film Festival",
};

export default function AboutPage() {
  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        {/* Breadcrumbs */}
        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <p className="font-body text-[12px] text-af-dark">AFF &gt; Povestea noastră</p>
        </div>

        {/* Main content */}
        <section className="px-5 lg:px-16 py-8 lg:py-[20px] max-w-[1440px] mx-auto">

          {/* H1 */}
          <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark mb-10 lg:mb-20">
            Povestea noastră
          </h1>

          {/* Two columns: lead left + body right */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 mb-12 lg:mb-20">
            {/* Lead */}
            <div className="flex-1 min-w-0">
              <p className="font-heading font-bold text-[22px] lg:text-[30px] leading-[1.2] text-af-dark">
                Astra Film Festival este cel mai longeviv și prestigios festival de documentar
                din România, desfășurat anual la Sibiu din 1993.
              </p>
            </div>

            {/* Body */}
            <div className="flex-1 min-w-0 flex flex-col gap-5">
              <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                În inima Transilvaniei, festivalul oferă cineaștilor și publicului o experiență
                cinematică autentică, combinând selecții curajoase de film documentar,
                proiecții 360° în Astra Film Dome, discuții cu invitați speciali și programe
                de dezvoltare profesională.
              </p>
              <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                Pe durata evenimentului, peste 100 de documentare de impact din întreaga lume
                sunt proiectate în diferite spații de festival — de la săli de cinema clasice
                la spațiul imersiv Dome. Programul include competiții naționale și regionale,
                secțiuni dedicate tinerilor cineaști (Junior, DocStudentHub), dialoguri în
                DocTalks, ateliere de pitching (DocTank) și expoziții tematice.
              </p>
              <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                Astra Film Festival nu este doar un eveniment, ci un manifest al prudenței în
                a privi lumea așa cum este ea — direct, curajos și empatic. Un loc în care
                documentarul devine dialog, conexiune și schimbare.
              </p>
            </div>
          </div>

          {/* Video placeholder */}
          <div className="relative w-full h-[220px] lg:h-[738px] bg-af-dark overflow-hidden">
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-16 rounded-full border-2 border-white flex items-center justify-center">
                <PlayIcon className="text-white" size={24} fill={1} />
              </div>
            </div>
          </div>

        </section>
      </main>
    </PageWrapper>
  );
}
