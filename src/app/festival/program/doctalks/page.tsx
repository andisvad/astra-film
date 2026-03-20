"use client";

import { ListPageLayout } from "@/layouts/ListPageLayout";
import { MOCK_FILMS } from "@/lib/api/mock-data";

export default function DocTalksPage() {
  return (
    <ListPageLayout
      title="DocTalks"
      breadcrumbs={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "DocTalks" },
      ]}
      items={MOCK_FILMS.slice(0, 12)}
      basePath="/festival/film"
      perPage={12}
    />
  );
}
