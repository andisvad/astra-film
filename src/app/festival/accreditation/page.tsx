/**
 * Acreditări presă — static page (no specific Figma node found, style matches About/Volunteers)
 */

import { PageWrapper } from "@/components/layout";

export const metadata = {
  title: "Acreditări presă | Astra Film Festival",
};

export default function AccreditationPage() {
  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        {/* Breadcrumbs */}
        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <p className="font-body text-[12px] text-af-dark">AFF &gt; Acreditări presă</p>
        </div>

        {/* Content */}
        <section className="px-5 lg:px-16 py-8 lg:py-[20px] max-w-[1440px] mx-auto flex flex-col gap-12 lg:gap-16">

          {/* H1 */}
          <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark">
            Acreditări presă
          </h1>

          {/* Two columns */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
            <div className="lg:flex-1 min-w-0">
              <h2 className="font-heading font-bold text-[24px] lg:text-[30px] leading-[1.2] text-af-dark mb-6">
                Jurnaliști, critici de film și bloggeri sunt invitați să solicite acreditare pentru
                Astra Film Festival 2025.
              </h2>
            </div>
            <div className="lg:flex-1 min-w-0 flex flex-col gap-5">
              <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                Acreditarea oferă acces la toate proiecțiile din program, conferințele de presă,
                interviuri cu cineaști și materiale de presă.
              </p>
              <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                Termenul limită pentru solicitarea acreditării este <strong>1 septembrie 2025</strong>.
                Rezultatele vor fi comunicate în termen de 2 săptămâni de la depunerea cererii.
              </p>

              <div className="mt-4">
                <a
                  href="https://forms.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-aff-red text-white font-body font-semibold text-[16px] leading-[1.5] px-8 py-3 hover:bg-af-dark transition-colors"
                >
                  Solicită acreditare
                </a>
              </div>
            </div>
          </div>

          {/* Info sections */}
          <div className="flex flex-col gap-0 border-t border-af-dark">
            {[
              {
                title: "Cine poate solicita?",
                content: "Jurnaliști acreditați din publicații naționale și internaționale, critici de film, bloggeri de film cu audiență relevantă, reprezentanți radio/TV.",
              },
              {
                title: "Ce include acreditarea?",
                content: "Acces la toate proiecțiile festivalului, conferințele de presă, intervievarea invitaților speciali și a cineaștilor, materiale de presă și fotografii oficiale.",
              },
              {
                title: "Cum se aplică?",
                content: "Completați formularul online atașând dovada calității de jurnalist/critic (legitimație de presă, articole publicate sau profil editorial). Acreditările se aprobă individual.",
              },
              {
                title: "Contact",
                content: "Pentru întrebări despre acreditare: press@astrafilm.ro sau melinda@astrafilm.ro",
              },
            ].map((item, i) => (
              <div key={i} className="border-b border-af-dark py-6 flex flex-col lg:flex-row gap-4 lg:gap-20">
                <div className="lg:w-[340px] shrink-0">
                  <h3 className="font-heading font-bold text-[20px] lg:text-[24px] leading-[1.3] text-af-dark">
                    {item.title}
                  </h3>
                </div>
                <div className="flex-1">
                  <p className="font-body text-[16px] leading-[1.5] text-af-dark">{item.content}</p>
                </div>
              </div>
            ))}
          </div>

        </section>
      </main>
    </PageWrapper>
  );
}
