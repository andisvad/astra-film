/**
 * Secțiune tematică individuală — Server Component
 * Filmele dintr-o subsecțiune tematică identificată prin slug.
 * Slug-ul este generat din numele secțiunii din Eventival.
 */

import { ListPageLayout } from "@/layouts/ListPageLayout";
import { getFilmCategorization } from "@/lib/eventival";
import { getFilms } from "@/lib/eventival";
import { toListItem } from "@/app/festival/program/data";

export const revalidate = 300;

/** Pre-generare rute pentru subsecțiunile tematice */
export async function generateStaticParams() {
  try {
    const cat = await getFilmCategorization();
    return cat.sections.map(s => ({
      slug: s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    }));
  } catch {
    return [];
  }
}

export default async function ThematicSectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Găsim secțiunea după slug (potrivire pe baza numelui)
  let sectionName = slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  let items: ReturnType<typeof toListItem>[] = [];

  try {
    const cat = await getFilmCategorization();
    const section = cat.sections.find(s => {
      const sSlug = s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      return sSlug === slug;
    });

    if (section) {
      sectionName = section.name;
      const films = await getFilms({
        sectionIds:      [section.id],
        hasScreening:    true,
        skipCustomForms: true,
      });
      items = films.map(toListItem);
    }
  } catch {
    // Fallback: pagina goală
  }

  return (
    <ListPageLayout
      title={sectionName}
      breadcrumbs={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "Secțiuni tematice", href: "/festival/program/thematic" },
        { label: sectionName },
      ]}
      items={items}
      basePath="/festival/film"
    />
  );
}
