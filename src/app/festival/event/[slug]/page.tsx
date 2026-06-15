import { notFound } from "next/navigation";
import { EventPageLayout } from "@/layouts/EventPageLayout";
import { ContentBlock } from "@/components/sections";
import { TrailerEmbed } from "@/components/ui/TrailerEmbed";
import { getEventBySlugFromEventival } from "@/app/festival/program/data";
import type { Event } from "@/lib/types";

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
      {entry.videoUrl && (
        <section className="bg-white px-5 md:px-16 pb-10 md:pb-16">
          <TrailerEmbed url={entry.videoUrl} title={entry.title} />
        </section>
      )}
    </EventPageLayout>
  );
}

function formatDateRo(dateStr: string) {
  const d = new Date(`${dateStr}T12:00:00`);
  const day   = d.getDate().toString().padStart(2, "0");
  const month = d.toLocaleDateString("ro-RO", { month: "short" }).toUpperCase();
  const year  = d.getFullYear();
  return `${day} ${month} ${year}`;
}
