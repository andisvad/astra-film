"use client";

import { use } from "react";
import { EventPageLayout } from "@/layouts/EventPageLayout";
import { ContentBlock } from "@/components/sections";
import { getMockEvent, getMockRelatedFilms } from "@/lib/api/mock-detail";

/**
 * Event detail page — Figma: AFF-eventpage-expo / AFF-eventpage-concert
 *
 * Route: /festival/event/[slug]
 */
export default function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const event = getMockEvent(slug);
  const relatedFilms = getMockRelatedFilms();

  return (
    <EventPageLayout event={event} relatedFilms={relatedFilms}>
      <ContentBlock title="Despre eveniment">
        <p>{event.description}</p>
        <p>
          Evenimentul face parte din programul oficial al Astra Film Festival 2025
          si este deschis publicului larg. Intrarea se face pe baza de bilet sau
          abonament festival.
        </p>
      </ContentBlock>
    </EventPageLayout>
  );
}
