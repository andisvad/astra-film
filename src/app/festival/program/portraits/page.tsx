"use client";

import { ListPageLayout } from "@/layouts/ListPageLayout";
import { MOCK_FILMS } from "@/lib/api/mock-data";

export default function PortraitsPage() {
  return (
    <ListPageLayout
      title="Portret de autor"
      breadcrumbs={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "Portret de autor" },
      ]}
      items={MOCK_FILMS.slice(0, 4)}
      basePath="/festival/film"
      perPage={4}
    />
  );
}
