"use client";

import { use } from "react";
import { FilmPageLayout } from "@/layouts/FilmPageLayout";
import { ContentBlock } from "@/components/sections";
import { getMockFilm, getMockRelatedFilms } from "@/lib/api/mock-detail";

/**
 * Film detail page — Figma: AFF-filmpage-basic / DocSchool / PortretAutor / DocTalk variants
 *
 * Uses FilmPageLayout (composable template) with variant-specific content in the children slot.
 * The film's section/type determines which extra content blocks are shown.
 *
 * Route: /festival/film/[slug]
 */
export default function FilmPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const film = getMockFilm(slug);
  const relatedFilms = getMockRelatedFilms();

  return (
    <FilmPageLayout film={film} relatedFilms={relatedFilms}>
      {/* About section — shown on all film pages */}
      <ContentBlock title="Despre film">
        <p>{film.synopsis}</p>
        <p>
          Filmul a fost selectat in competitia oficiala la mai multe festivaluri
          internationale de film documentar si a primit premiul pentru cel mai bun
          debut la editia anterioara a festivalului.
        </p>
      </ContentBlock>
    </FilmPageLayout>
  );
}
