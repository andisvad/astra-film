/**
 * DocTalks — pagina de listing
 * Design: AFF-DocTalks-desktop (Figma 157229:37699)
 * Responsive: mobile-first, breakpoint md (768px)
 */

import Link from "next/link";
import { PlayIcon } from "@/components/ui/icons";
import { getDocTalkEvents } from "@/app/festival/program/data";
import { ProgramCalendarBar, TicketsCTASection } from "@/components/sections";

export const revalidate = 300;

function formatDateShort(dateStr: string) {
  const d = new Date(`${dateStr}T12:00:00`);
  const day = d.getDate().toString().padStart(2, "0");
  const month = d.toLocaleDateString("ro-RO", { month: "short" }).toUpperCase();
  return `${day} ${month}`;
}

export default async function DocTalksPage() {
  const talks = await getDocTalkEvents();

  return (
    <main className="min-h-screen bg-white">

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative min-h-[280px] md:h-[460px] flex items-center px-5 md:px-16 overflow-hidden bg-[#231F20]">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-[550px] py-10 md:py-0">
          <h1 className="text-[36px] md:text-[70px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-white mb-4 md:mb-6">
            DocTalks - Filmul se vede. Ideile se discută.
          </h1>
          <p className="text-[16px] md:text-[18px] font-['Barlow'] leading-[1.5] text-white">
            DocTalks aduce pe scenă regizori, invitați speciali și jurnaliști
            pentru discuții care deschid filmul dincolo de ecran.
          </p>
        </div>
      </section>

      {/* ── Intro text + video ───────────────────────────────────── */}
      <section className="max-w-[1312px] mx-auto px-5 md:px-16 py-10 md:py-16 flex flex-col lg:flex-row gap-8 lg:gap-[34px] items-start">
        <div className="flex-1 min-w-0">
          <h2 className="text-[28px] lg:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20] mb-4 lg:mb-6">
            Un film. O temă care persistă. O sală care nu se ridică imediat.
          </h2>
          <div className="text-[16px] md:text-[18px] font-['Barlow'] leading-[1.5] text-[#231F20] space-y-4">
            <p>
              DocTalk e acel moment rar în care cinemaul se transformă în conversație.
              Când ceea ce vezi se continuă în ceea ce gândești — și împărtășești.
              Regizori, invitați, jurnaliști, public. Toți în același cadru.
            </p>
            <p>Nu pentru a închide o idee, ci pentru a o deschide.</p>
          </div>
        </div>
        {/* Video placeholder — ascuns pe mobile, vizibil de la md; lățime fixă doar de la lg */}
        <div className="hidden md:block lg:flex-shrink-0 w-full lg:w-[819px] h-[300px] md:h-[380px] lg:h-[462px] bg-[#231F20] relative overflow-hidden rounded-sm">
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="size-16 rounded-full border-2 border-white flex items-center justify-center">
              <PlayIcon className="text-white" size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Grid DocTalks ────────────────────────────────────────── */}
      <section className="max-w-[1312px] mx-auto px-5 md:px-16 pb-10 md:pb-16">
        {talks.length === 0 ? (
          <p className="text-gray-400 py-8">Niciun DocTalk disponibil momentan.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-9">
            {talks.map(talk => (
              <Link
                key={talk.id}
                href={`/festival/program/doctalks/${talk.slug}`}
                className="group flex flex-col gap-3 md:gap-4"
              >
                {/* Poster */}
                <div className="relative w-full aspect-[3/4] bg-[#F4F2F2] overflow-hidden">
                  {talk.posterUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={talk.posterUrl}
                      alt={talk.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#F4F2F2]">
                      <span className="text-2xl md:text-4xl font-bold font-['Barlow_Semi_Condensed'] text-[#D22729]">
                        DocTalk
                      </span>
                    </div>
                  )}
                  {talk.date && (
                    <div className="absolute top-2 left-2 md:top-3 md:left-3 bg-[#D22729] text-white text-[10px] md:text-xs font-semibold px-2 py-1">
                      {formatDateShort(talk.date)}
                    </div>
                  )}
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-[16px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20] group-hover:text-[#D22729] transition-colors">
                    {talk.title}
                  </h3>
                  {talk.time && (
                    <p className="text-[11px] md:text-sm text-gray-500 mt-1">
                      {talk.time} · {talk.venue}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ── "Vezi tot programul" bar ──────────────────────────── */}
      <div className="bg-white px-5 md:px-16 pb-8 md:pb-16">
        <div className="max-w-[1440px] mx-auto">
          <ProgramCalendarBar />
        </div>
      </div>

      {/* ── Tickets CTA ─────────────────────────────────────────── */}
      <TicketsCTASection />

    </main>
  );
}
