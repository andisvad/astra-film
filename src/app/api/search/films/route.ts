import { NextResponse } from "next/server";
import { getFilms, getFilmCategorization } from "@/lib/eventival";
import { slugify } from "@/lib/utils";

export interface SearchFilmEntry {
  slug: string;
  title: string;
  titleEn?: string;
  director?: string;
  country?: string;
  year?: number;
  section?: string;
  sectionColor?: string;
  posterUrl?: string;
}

export const revalidate = 300;

export async function GET() {
  try {
    const [films, categorization] = await Promise.all([
      getFilms({ hasScreening: true, skipCustomForms: true, maxResult: 200 }),
      getFilmCategorization().catch(() => null),
    ]);

    const sectionColorMap: Record<string, string> = {};
    for (const s of categorization?.sections ?? []) {
      if (s.color) sectionColorMap[s.name] = s.color;
    }

    const data: SearchFilmEntry[] = films.map(f => {
      const titleLocal = f.title_local || f.title_english || f.title_original || "";
      const slug = slugify(`${titleLocal}-${f.id}`);

      const directors = (f.relations?.directors ?? [])
        .map(d => [d.name, d.surname].filter(Boolean).join(" "))
        .join(", ");

      const section = f.sections?.[0]?.name;

      return {
        slug,
        title:        titleLocal,
        titleEn:      f.title_english || undefined,
        director:     directors || undefined,
        country:      f.countries?.map(c => c.name).join(", ") || undefined,
        year:         f.completion_year || undefined,
        section,
        sectionColor: section ? sectionColorMap[section] : undefined,
        posterUrl:    f.poster?.small || f.poster?.normal || undefined,
      };
    });

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "s-maxage=300, stale-while-revalidate=60",
      },
    });
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}
