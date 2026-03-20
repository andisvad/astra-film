"use client";

import { ListPageLayout } from "@/layouts/ListPageLayout";
import { MOCK_FILMS } from "@/lib/api/mock-data";

export default function ConcertsPage() {
  return (
    <ListPageLayout
      title="Concerte"
      breadcrumbs={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "Concerte" },
      ]}
      items={MOCK_FILMS.slice(0, 6)}
      basePath="/festival/event"
      perPage={6}
    />
  );
}
