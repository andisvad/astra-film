/**
 * DocTalk — Pagina de detaliu eveniment
 * Design: AFF-filmpage-doctalk-desktop (Figma 157229:34516)
 * Responsive: mobile-first, breakpoint md (768px)
 *
 * Layout:
 *  - Poster film + titlu + tag "DocTalk"
 *  - "Program DocTalk": timeline cu event total / film / discuție panel
 *  - "Discuție Panel": descriere + moderator + invitați
 *  - Recomandări alte DocTalks
 */

import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { TrailerEmbed } from "@/components/ui/TrailerEmbed";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { getDocTalkBySlug, getDocTalkEvents } from "@/app/festival/program/data";

export const revalidate = 300;

export async function generateStaticParams() {
  const talks = await getDocTalkEvents();
  return talks.map(t => ({ slug: t.slug }));
}

function formatDateLong(dateStr: string) {
  const d = new Date(`${dateStr}T12:00:00`);
  const day = d.getDate().toString().padStart(2, "0");
  const month = d.toLocaleDateString("ro-RO", { month: "short" }).toUpperCase();
  return `${day} ${month}`;
}

/** Adaugă `minutes` minute la un string "HH:MM" */
function addMinutes(timeStr: string, minutes: number): string {
  const [h, m] = timeStr.split(":").map(Number);
  const total = h * 60 + m + minutes;
  const hh = Math.floor(total / 60) % 24;
  const mm = total % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

export default async function DocTalkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const talk = await getDocTalkBySlug(slug);
  if (!talk) notFound();

  // Calcul timeline: film → discuție
  const filmDuration = talk.associatedFilm?.duration ?? 0;
  const filmEndTime  = filmDuration > 0 ? addMinutes(talk.time, filmDuration) : null;
  const discussionStart = filmEndTime ?? talk.time;

  // Related DocTalks (excludem cel curent)
  const allTalks   = await getDocTalkEvents();
  const related    = allTalks.filter(t => t.id !== talk.id).slice(0, 4);

  const moderators = talk.speakers.filter(s => s.role === "Moderator");
  const guests     = talk.speakers.filter(s => s.role !== "Moderator");

  const dateLabel = talk.date ? formatDateLong(talk.date) : "";

  return (
    <main className="min-h-screen bg-white">

      {/* ── Breadcrumbs ──────────────────────────────────────────── */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 pt-8 md:pt-[60px]">
        <nav className="text-[12px] font-['Barlow'] text-[#231F20] flex flex-wrap gap-1">
          <Link href="/" className="hover:underline">AFF</Link>
          <span className="mx-1">{">"}</span>
          <Link href="/festival/program" className="hover:underline">Program</Link>
          <span className="mx-1">{">"}</span>
          <Link href="/festival/program/doctalks" className="hover:underline">DocTalks</Link>
          <span className="mx-1">{">"}</span>
          <span className="text-[#231F20]">{talk.title}</span>
        </nav>
      </div>

      {/* ── Movie Title / Hero ───────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto flex flex-col md:flex-row gap-8 md:gap-20 items-start md:items-center pb-10 md:pb-16 pt-5 px-5 md:px-16">
        {/* Film poster */}
        <div className="w-full md:flex-shrink-0 md:w-[480px] h-[300px] md:h-[640px] relative overflow-hidden bg-[#F4F2F2]">
          {talk.associatedFilm?.posterUrl || talk.posterUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={talk.associatedFilm?.posterUrl ?? talk.posterUrl}
              alt={talk.associatedFilm?.title ?? talk.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl md:text-5xl font-bold font-['Barlow_Semi_Condensed'] text-[#D22729]">
                DocTalk
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-6 md:gap-8 flex-1 max-w-full md:max-w-[752px]">
          <div>
            <h1 className="text-[28px] md:text-[60px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20] mb-4 md:mb-6">
              {talk.title}
            </h1>
            {talk.description && (
              <div
                className="text-[16px] md:text-[18px] font-['Barlow'] leading-[1.5] text-[#231F20]"
                dangerouslySetInnerHTML={{
                  __html: talk.description.replace(/<[^>]+>/g, (m) =>
                    ["<p>", "</p>", "<br>", "<br/>"].includes(m) ? m : "",
                  ),
                }}
              />
            )}
          </div>
          {/* Tag */}
          <div className="flex flex-wrap gap-3 items-center">
            <span className="bg-[#FF9891] text-white text-[14px] font-semibold px-6 py-1">
              DocTalk
            </span>
            {talk.associatedFilm && (
              <Link
                href={`/festival/film/${talk.associatedFilm.slug}`}
                className="text-[14px] font-['Barlow'] text-[#D22729] hover:underline"
              >
                Vezi filmul →
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Program DocTalk ──────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto flex flex-col md:flex-row gap-6 md:gap-12 items-start pb-10 md:pb-16 pt-5 px-5 md:px-16">
        {/* Heading */}
        <div className="flex-1 min-w-0">
          <h2 className="text-[28px] md:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20]">
            Program DocTalk
          </h2>
        </div>

        {/* Timeline cards */}
        <div className="flex flex-col w-full md:w-[800px]">

          {/* Row 1 — Evenimentul complet */}
          <div className="bg-[#F4F2F2] flex flex-col md:flex-row gap-4 md:gap-10 md:items-center px-5 md:px-8 pt-5 md:pt-8 pb-4 md:pb-5">
            {/* Date + venue */}
            <div className="flex flex-col justify-center w-full md:w-[210px]">
              <p className="text-[18px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20]">
                {dateLabel}, {talk.time} - {talk.endTime}
              </p>
              <p className="text-[14px] md:text-[16px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20] mt-1">
                {talk.venue}
              </p>
            </div>

            {/* Vertical divider — only on desktop */}
            <div className="hidden md:block self-stretch w-px bg-[#D22729] flex-shrink-0" />
            {/* Horizontal divider — only on mobile */}
            <div className="md:hidden h-px w-full bg-[#D22729]" />

            {/* Event name + buy ticket */}
            <div className="flex flex-1 gap-4 md:gap-10 items-center min-w-0">
              <p className="text-[18px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20] flex-1">
                {talk.title}
              </p>
              {talk.ticketsUrl && (
                <a
                  href={talk.ticketsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 bg-[#D22729] text-white text-[14px] md:text-[16px] font-semibold px-4 md:px-5 py-2 md:py-3 hover:bg-red-700 transition-colors whitespace-nowrap"
                >
                  Cumpără Bilet
                </a>
              )}
            </div>
          </div>

          {/* Row 2 — Film */}
          {talk.associatedFilm && (
            <Link
              href={`/festival/film/${talk.associatedFilm.slug}`}
              className="bg-[#F4F2F2] flex flex-col md:flex-row gap-4 md:gap-10 md:items-center px-5 md:px-8 py-4 md:py-5 hover:bg-[#ece9e9] transition-colors"
            >
              {/* Time slot */}
              <div className="w-full md:w-[210px]">
                <p className="text-[18px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20]">
                  {talk.time}{filmEndTime ? ` - ${filmEndTime}` : ""}
                </p>
              </div>

              {/* Divider */}
              <div className="hidden md:block self-stretch w-px bg-[#D22729] flex-shrink-0" />
              <div className="md:hidden h-px w-full bg-[#D22729]" />

              {/* Film info */}
              <div className="flex flex-1 items-center justify-between min-w-0 gap-4">
                <div>
                  <p className="text-[18px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20]">
                    {talk.associatedFilm.title}
                  </p>
                  {(talk.associatedFilm.director || talk.associatedFilm.country || talk.associatedFilm.year) && (
                    <p className="text-[12px] md:text-[14px] font-['Barlow'] text-[#231F20] mt-0.5">
                      {[
                        talk.associatedFilm.director,
                        talk.associatedFilm.country,
                        talk.associatedFilm.year,
                        talk.associatedFilm.duration ? `${talk.associatedFilm.duration} min` : null,
                      ].filter(Boolean).join("  /  ")}
                    </p>
                  )}
                </div>
                <ArrowRightIcon size={20} className="flex-shrink-0" />
              </div>
            </Link>
          )}

          {/* Row 3 — Discuție panel */}
          <div className="bg-[#F4F2F2] flex flex-col md:flex-row gap-4 md:gap-10 md:items-center px-5 md:px-8 pb-5 md:pb-8 pt-4 md:pt-5">
            {/* Time slot */}
            <div className="w-full md:w-[210px]">
              <p className="text-[18px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20]">
                {discussionStart} - {talk.endTime}
              </p>
            </div>

            {/* Divider */}
            <div className="hidden md:block self-stretch w-px bg-[#D22729] flex-shrink-0" />
            <div className="md:hidden h-px w-full bg-[#D22729]" />

            {/* Label */}
            <div className="flex-1">
              <p className="text-[18px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20]">
                Discuție panel
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ── Discuție Panel — Speakers ────────────────────────────── */}
      {talk.speakers.length > 0 && (
        <section className="bg-white max-w-[1440px] mx-auto px-5 md:px-16 pb-10 md:pb-16 pt-5">
          <div className="flex flex-col md:flex-row gap-8 md:gap-20 items-start">
            {/* Description */}
            <div className="flex-1 min-w-0">
              <h2 className="text-[28px] md:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20] mb-4 md:mb-6">
                Discuție Panel
              </h2>
              <p className="text-[16px] md:text-[18px] font-['Barlow'] leading-[1.5] text-[#231F20]">
                DocTalk e momentul în care cinemaul se transformă în conversație.
                Ceea ce vezi se continuă în ceea ce gândești — și împărtășești.
                Regizori, invitați, jurnaliști, public. Toți în același cadru.
                Nu pentru a închide o idee, ci pentru a o deschide.
              </p>
            </div>

            {/* Speakers grid */}
            <div className="flex flex-col md:flex-row gap-6 w-full md:w-[800px]">
              {/* Moderator */}
              {moderators.length > 0 && (
                <div className="flex flex-col gap-5 w-full md:w-[387px]">
                  <p className="text-[16px] md:text-[18px] font-['Barlow'] leading-[1.5] text-[#231F20]">Moderator:</p>
                  {moderators.map((s, i) => (
                    <div key={i} className="flex gap-5 md:gap-8 items-start">
                      <div className="flex-shrink-0 size-16 md:size-20 rounded-full bg-[#F4F2F2]" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[18px] md:text-[20px] font-bold font-['Barlow'] text-[#231F20]">{s.name}</p>
                        <p className="text-[14px] md:text-[16px] font-['Barlow'] text-[#231F20]">{s.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Guests */}
              {guests.length > 0 && (
                <div className="flex flex-col gap-5 flex-1 min-w-0">
                  <p className="text-[16px] md:text-[18px] font-['Barlow'] leading-[1.5] text-[#231F20]">Invitați:</p>
                  {guests.map((s, i) => (
                    <div key={i} className="flex gap-5 md:gap-8 items-start">
                      <div className="flex-shrink-0 size-16 md:size-20 rounded-full bg-[#F4F2F2]" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[18px] md:text-[20px] font-bold font-['Barlow'] text-[#231F20]">{s.name}</p>
                        <p className="text-[14px] md:text-[16px] font-['Barlow'] text-[#231F20]">{s.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── Urmărește live / Video ───────────────────────────────── */}
      {talk.videoUrl && (
        <section className="max-w-[1440px] mx-auto px-5 md:px-16 pb-10 md:pb-16 pt-5">
          <h2 className="text-[24px] md:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-none text-[#231F20] mb-6 md:mb-10">
            Urmărește live
          </h2>
          <TrailerEmbed url={talk.videoUrl} title={talk.title} />
        </section>
      )}

      {/* ── Recomandări alte DocTalks ────────────────────────────── */}
      {related.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-5 md:px-16 pb-10 md:pb-16 pt-5">
          <div className="flex flex-wrap gap-4 md:gap-8 items-baseline mb-6 md:mb-8">
            <h2 className="text-[24px] md:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.4] text-[#231F20]">
              Descoperă alte DocTalks
            </h2>
            <LinkArrow href="/festival/program/doctalks" size="sm" className="text-af-dark">
              Vezi toate DocTalks
            </LinkArrow>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-9">
            {related.map(t => (
              <Link
                key={t.id}
                href={`/festival/program/doctalks/${t.slug}`}
                className="group flex flex-col gap-3 md:gap-4"
              >
                <div className="relative w-full aspect-[3/4] bg-[#F4F2F2] overflow-hidden">
                  {t.posterUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={t.posterUrl}
                      alt={t.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl md:text-3xl font-bold font-['Barlow_Semi_Condensed'] text-[#D22729]">DocTalk</span>
                    </div>
                  )}
                </div>
                <h3 className="text-[16px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.2] text-[#231F20] group-hover:text-[#D22729] transition-colors">
                  {t.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}

    </main>
  );
}
