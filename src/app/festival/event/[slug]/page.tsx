import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout";
import { ContentBlock } from "@/components/sections";
import { TrailerEmbed } from "@/components/ui/TrailerEmbed";
import { EventPageLayout } from "@/layouts/EventPageLayout";
import type { Event } from "@/lib/types";
import {
  getEventBySlugFromEventival,
  getGalaBySlug,
} from "@/app/festival/program/data";
import type { GalaEntry, GalaChildEvent } from "@/app/festival/program/data";
import { getPeopleByIds } from "@/lib/eventival";
import type { EvPerson } from "@/lib/eventival";

export const revalidate = 300;

/* ─────────────────────────────────────────────────────────── */
/*  GALA PAGE                                                   */
/* ─────────────────────────────────────────────────────────── */

const EVENT_TYPE_LABEL: Record<string, string> = {
  "Public":     "Gală",
  "DocTalk":    "DocTalk",
  "Concert":    "Concert",
  "Concerte":   "Concert",
  "Expozitie":  "Expoziție",
  "Exhibition": "Expoziție",
  "Screening":  "Proiecție",
};

const EVENT_TYPE_COLOR: Record<string, string> = {
  "DocTalk":   "#FF9891",
  "Concert":   "#1E90FF",
  "Screening": "#231F20",
  "Proiecție": "#231F20",
};

function eventBadgeColor(type: string): string {
  return EVENT_TYPE_COLOR[type] ?? "#D22729";
}

async function GalaPage({ gala }: { gala: GalaEntry }) {
  const people = gala.people.length > 0
    ? await getPeopleByIds(gala.people.map(p => p.id))
    : [];

  const hosts  = people.filter(p => {
    const rel = gala.people.find(r => r.id === p.id)?.relationship?.toLowerCase();
    return rel === "host" || rel === "prezentator" || rel === "mc";
  });
  const guests = people.filter(p => !hosts.some(h => h.id === p.id));

  const hasProgram = gala.childEvents.length > 0;

  const event: Event = {
    id:          gala.id,
    slug:        gala.slug,
    title:       gala.title,
    type:        "gala",
    description: "",
    imageUrl:    gala.imageUrl ?? "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80",
    date:        formatDateRo(gala.date ?? ""),
    time:        gala.endTime ? `${gala.time} – ${gala.endTime}` : gala.time,
    venue:       gala.venue,
    tags:        ["Gală AFF"],
  };

  return (
    <EventPageLayout event={event}>
      {/* ── Programul Galei ───────────────────────────────────── */}
      {hasProgram && (
        <section className="flex flex-col md:flex-row gap-6 md:gap-12 items-start pb-10 md:pb-16 pt-5 px-5 md:px-16">
          {/* Left: heading */}
          <div className="flex-1 min-w-0">
            <h2 className="text-[24px] md:text-[48px] font-bold font-['Barlow_Semi_Condensed'] leading-none text-[#231F20]">
              Programul Galei
            </h2>
          </div>
          {/* Right: cards */}
          <div className="flex flex-col gap-5 md:gap-8 w-full md:w-[800px]">
            {gala.childEvents.map((child, i) => (
              <GalaProgramRow key={child.id} event={child} />
            ))}
          </div>
        </section>
      )}

      {/* ── Description when no program ───────────────────────── */}
      {!hasProgram && gala.description && (
        <ContentBlock title="Despre gală" maxWidth="max-w-[800px]">
          <div
            dangerouslySetInnerHTML={{
              __html: gala.description.replace(/<[^>]+>/g, m =>
                ["<p>", "</p>", "<br>", "<br/>"].includes(m) ? m : "",
              ),
            }}
          />
        </ContentBlock>
      )}

      {/* ── Invitați ─────────────────────────────────────────── */}
      {people.length > 0 && (
        <ContentBlock title="Invitați" className="bg-af-light-gray" maxWidth="max-w-none">
          <div className="flex flex-col gap-10">
            {hosts.length > 0 && (
              <div>
                <p className="font-body text-[14px] md:text-[16px] text-af-dark/60 mb-5">Prezintă:</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {hosts.map(p => <PersonCard key={p.id} person={p} role={gala.people.find(r => r.id === p.id)?.relationship} />)}
                </div>
              </div>
            )}
            {guests.length > 0 && (
              <div>
                {hosts.length > 0 && (
                  <p className="font-body text-[14px] md:text-[16px] text-af-dark/60 mb-5">Invitați speciali:</p>
                )}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {guests.map(p => <PersonCard key={p.id} person={p} role={gala.people.find(r => r.id === p.id)?.relationship} />)}
                </div>
              </div>
            )}
          </div>
        </ContentBlock>
      )}

      {/* ── Video ─────────────────────────────────────────────── */}
      {gala.videoUrl && (
        <section className="bg-white">
          <Container className="py-10 md:py-16">
            <TrailerEmbed url={gala.videoUrl} title={gala.title} />
          </Container>
        </section>
      )}
    </EventPageLayout>
  );
}

/* ── Gala program row — matches ScreeningsSection card style ── */

function GalaProgramRow({ event }: { event: GalaChildEvent }) {
  const typeLabel  = EVENT_TYPE_LABEL[event.type] ?? event.type;
  const badgeColor = eventBadgeColor(event.type);
  const filmSlug   = event.film?.slug;

  return (
    <div className="bg-[#F4F2F2] flex flex-col md:flex-row gap-4 md:gap-10 md:items-center p-5 md:p-8">

      {/* Time + venue */}
      <div className="flex flex-col justify-center w-full md:w-[210px] md:flex-shrink-0">
        <p className="text-[18px] md:text-[24px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20]">
          {event.time}{event.endTime ? ` – ${event.endTime}` : ""}
        </p>
        {event.venue && event.venue !== "—" && (
          <p className="text-[14px] md:text-[16px] font-bold font-['Barlow_Semi_Condensed'] leading-[1.3] text-[#231F20] mt-1">
            {event.venue}
          </p>
        )}
      </div>

      {/* Vertical divider — desktop */}
      <div className="hidden md:block self-stretch w-px bg-[#231F20] flex-shrink-0" />
      {/* Horizontal divider — mobile */}
      <div className="md:hidden h-px w-full bg-[#231F20]" />

      {/* Content + ticket */}
      <div className="flex flex-1 gap-4 md:gap-6 items-center min-w-0">
        <div className="flex-1 min-w-0">
          <span
            className="self-start inline-block px-[8px] py-[7px] font-heading font-bold text-[11px] leading-[1.2] text-white"
            style={{ backgroundColor: badgeColor }}
          >
            {typeLabel}
          </span>
          {filmSlug ? (
            <Link
              href={`/festival/film/${filmSlug}`}
              className="block mt-1 text-[15px] md:text-[16px] font-heading font-bold leading-[1.3] text-[#231F20] hover:text-[#D22729] transition-colors"
            >
              {event.film!.title}
            </Link>
          ) : (
            <p className="mt-1 text-[15px] md:text-[16px] font-['Barlow'] leading-[1.5] text-[#231F20]">
              {event.title}
            </p>
          )}
          {event.film?.director && (
            <p className="text-[11px] font-['Barlow'] text-[#231F20] leading-[1.5] mt-0.5">
              {[event.film.director, event.film.country, event.film.year, event.film.duration ? `${event.film.duration} min` : null]
                .filter(Boolean).join(" · ")}
            </p>
          )}
          {event.speakers.length > 0 && (
            <p className="text-[11px] font-['Barlow'] text-[#231F20] leading-[1.5] mt-0.5">
              {event.speakers.map(s => `${s.name}${s.role ? ` (${s.role})` : ""}`).join(", ")}
            </p>
          )}
        </div>

        {event.ticketsUrl && (
          <a
            href={event.ticketsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 bg-[#D22729] text-white text-[14px] md:text-[16px] font-semibold font-['Barlow'] px-4 md:px-5 py-2 md:py-3 hover:bg-red-700 transition-colors whitespace-nowrap"
          >
            Cumpără Bilet
          </a>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
/*  GENERIC EVENT PAGE                                          */
/* ─────────────────────────────────────────────────────────── */

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Try gala first
  const gala = await getGalaBySlug(slug).catch(() => null);
  if (gala) return <GalaPage gala={gala} />;

  // Fall back to generic event
  const entry = await getEventBySlugFromEventival(slug).catch(() => null);
  if (!entry) notFound();

  const people = entry.people.length > 0
    ? await getPeopleByIds(entry.people.map(p => p.id))
    : [];

  const eventTypeMap: Record<string, Event["type"]> = {
    concert:    "concert",
    expozitie:  "exhibition",
    expo:       "exhibition",
    exhibition: "exhibition",
    doctalk:    "doctalk",
    workshop:   "workshop",
  };

  const event: Event = {
    id:          entry.id,
    slug:        entry.slug,
    title:       entry.title,
    type:        eventTypeMap[entry.eventKind.toLowerCase()] ?? "concert",
    description: entry.description,
    imageUrl:    entry.imageUrl ?? "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80",
    date:        formatDateRo(entry.date),
    time:        entry.endTime ? `${entry.time} – ${entry.endTime}` : entry.time,
    venue:       entry.venue,
    tags:        entry.tags,
  };

  return (
    <EventPageLayout event={event}>
      {entry.description && (
        <ContentBlock title="Despre eveniment">
          <div
            dangerouslySetInnerHTML={{
              __html: entry.description.replace(/<[^>]+>/g, m =>
                ["<p>", "</p>", "<br>", "<br/>"].includes(m) ? m : "",
              ),
            }}
          />
        </ContentBlock>
      )}
      {people.length > 0 && (
        <ContentBlock title="Invitați">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {people.map(person => {
              const role = entry.people.find(p => p.id === person.id)?.relationship;
              return <PersonCard key={person.id} person={person} role={role} />;
            })}
          </div>
        </ContentBlock>
      )}
      {entry.videoUrl && (
        <section className="bg-white px-5 md:px-16 pb-10 md:pb-16">
          <TrailerEmbed url={entry.videoUrl} title={entry.title} />
        </section>
      )}
    </EventPageLayout>
  );
}

/* ── Shared helpers ──────────────────────────────────────── */

function PersonCard({ person, role }: { person: EvPerson; role?: string }) {
  const name = [person.first_name, person.last_name].filter(Boolean).join(" ");
  const bio  = person.biography_local || person.biography || "";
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
        {role && (
          <p className="font-body text-[13px] text-aff-red font-semibold uppercase tracking-wide mt-0.5">{role}</p>
        )}
        {bio && (
          <p className="font-body text-[13px] leading-[1.5] text-af-dark/70 mt-2 line-clamp-4">{bio.replace(/<[^>]+>/g, " ").trim()}</p>
        )}
      </div>
    </div>
  );
}

function formatDateRo(dateStr: string) {
  const d = new Date(`${dateStr}T12:00:00`);
  const day   = d.getDate().toString().padStart(2, "0");
  const month = d.toLocaleDateString("ro-RO", { month: "short" }).toUpperCase();
  const year  = d.getFullYear();
  return `${day} ${month} ${year}`;
}
