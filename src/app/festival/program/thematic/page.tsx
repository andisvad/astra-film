"use client";

import { ListPageLayout } from "@/layouts/ListPageLayout";
import { MOCK_FILMS } from "@/lib/api/mock-data";

const THEMATIC_SECTIONS = [
  { slug: "clima-si-mediu", title: "Clima si mediu", count: 8 },
  { slug: "identitate", title: "Identitate", count: 6 },
  { slug: "tehnologie", title: "Tehnologie si societate", count: 5 },
  { slug: "comunitate", title: "Comunitate si rezilienta", count: 7 },
];

export default function ThematicPage() {
  return (
    <ListPageLayout
      title="Sectiuni tematice"
      breadcrumbs={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "Sectiuni tematice" },
      ]}
      items={MOCK_FILMS.slice(0, 16)}
      basePath="/festival/film"
      perPage={16}
    />
  );
}
