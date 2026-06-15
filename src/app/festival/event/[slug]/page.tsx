import { notFound } from "next/navigation";
import Image from "next/image";
import { EventPageLayout } from "@/layouts/EventPageLayout";
import { ContentBlock } from "@/components/sections";
import { TrailerEmbed } from "@/components/ui/TrailerEmbed";
import { getEventBySlugFromEventival } from "@/app/festival/program/data";
import { getPeopleByIds } from "@/lib/eventival";
import type { Event } from "@/lib/types";
import type { EvPerson } from "@/lib/eventival";

export const revalidate = 300;

/**
 * Event detail page — Figma: AFF-eventpage-expo / AFF-eventpage-concert
 * Route: /festival/event/[slug]  (slug = "event-{id}")
 */
export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await getEventBySlugFromEventival(slug).catch(() => null);

  if (!entry) notFound();

  const people = entry.people.length > 0
    ? await getPeopleByIds(entry.people.map(p => p.id))
    : [];

  const eventTypeMap: Record<string, Event["type"]> = {
    concert:     "concert",
    expozitie:   "exhibition",
    expo:        "exhibition",
    exhibition:  "exhibition",
    doctalk:     "doctalk",
    workshop:    "workshop",
  };

  const event: Event = {
    id:          entry.id,
    slug:        entry.slug,
    title:       entry.title,
    type:        eventTypeMap[entry.eventKind.toLowerCase()] ?? "concert",
    description: entry.description,
    imageUrl:    entry.imageUrl ?? "/images/placeholders/hero-festival-lp.jpg",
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

function PersonCard({ person, role }: { person: EvPerson; role?: string }) {
  const name = [person.first_name, person.last_name].filter(Boolean).join(" ");
  const bio  = person.biography_local || person.biography || "";
  return (
    <div className="flex flex-col gap-3">
      <div className="relative w-full aspect-[3/4] bg-af-light-gray overflow-hidden">
        {person.profile_photo ? (
          <Image
            src={person.profile_photo}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 25vw"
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
