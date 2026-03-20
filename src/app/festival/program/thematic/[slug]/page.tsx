"use client";

import { use } from "react";
import { ListPageLayout } from "@/layouts/ListPageLayout";
import { MOCK_FILMS } from "@/lib/api/mock-data";

export default function ThematicSectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <ListPageLayout
      title={title}
      breadcrumbs={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "Sectiuni tematice", href: "/festival/program/thematic" },
        { label: title },
      ]}
      items={MOCK_FILMS.slice(0, 12)}
      basePath="/festival/film"
    />
  );
}
