import type { EvFilm } from "@/lib/eventival";

export function filmTitle(film: EvFilm): string {
  return film.title_local || film.title_english || film.title_original;
}

export function filmDirector(film: EvFilm): string {
  return film.relations?.directors
    ?.map(d => [d.name, d.surname].filter(Boolean).join(" "))
    .join(", ") ?? "";
}

const POSTER_FALLBACKS = [
  "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80",
  "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80",
  "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80",
  "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80",
];

export function posterUrl(film: EvFilm): string {
  if (film.poster?.normal) return film.poster.normal;
  const poster = film.materials_files?.find(f => f.type === "Poster");
  if (poster) return poster.file;
  return POSTER_FALLBACKS[film.id % 4];
}
