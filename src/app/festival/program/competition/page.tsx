"use client";

import { ListPageLayout } from "@/layouts/ListPageLayout";
import { MOCK_FILMS } from "@/lib/api/mock-data";

export default function CompetitionPage() {
  return (
    <ListPageLayout
      title="Sectiuni competitionale"
      breadcrumbs={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "Sectiuni competitionale" },
      ]}
      items={MOCK_FILMS.slice(0, 24)}
      basePath="/festival/film"
    />
  );
}
