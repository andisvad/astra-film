"use client";

import { ListPageLayout } from "@/layouts/ListPageLayout";
import { MOCK_FILMS } from "@/lib/api/mock-data";

export default function ExhibitionsPage() {
  return (
    <ListPageLayout
      title="Expozitii"
      breadcrumbs={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "Expozitii" },
      ]}
      items={MOCK_FILMS.slice(0, 8)}
      basePath="/festival/event"
      perPage={8}
    />
  );
}
