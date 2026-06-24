/**
 * Eventival → Internal types mappers
 * Bazate pe structura reală a API-ului (verificată pe datele ediției 2025)
 */

import { slugify } from "@/lib/utils";
import type { Film, Screening, CalendarEvent } from "@/lib/types";
import type { EvFilm, EvPrintScreening, EvSection, EvDirector } from "./types";

/* ── Helpers ─────────────────────────────────────────────── */

function directorFullName(d: EvDirector): string {
  return [d.name, d.surname].filter(Boolean).join(" ");
}

function directorsString(directors?: EvDirector[]): string {
  if (!directors?.length) return "";
  return directors.map(directorFullName).join(", ");
}

function primarySection(sections?: EvSection[]): string {
  return sections?.[0]?.name ?? "";
}

/** Preferă titlul local (RO), altfel english, altfel original */
function filmTitle(film: EvFilm): string {
  return film.title_local || film.title_english || film.title_original;
}

/** Posterul principal din câmpul `poster.normal` */
function posterUrl(film: EvFilm): string {
  if (film.poster?.normal) return film.poster.normal;
  // Fallback: caută în materials_files un fișier de tip "Poster"
  const poster = film.materials_files?.find(f => f.type === "Poster");
  if (poster) return poster.file;
  const POSTER_FALLBACKS = [
    "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80",
    "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80",
    "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80",
    "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80",
  ];
  return POSTER_FALLBACKS[film.id % 4];
}

/** Stills din materials_files */
export function filmStills(film: EvFilm): string[] {
  return film.materials_files
    ?.filter(f => f.type === "Stills")
    .map(f => f.file) ?? [];
}

/** Foto director din materials_files sau profile_photo */
export function directorPhoto(film: EvFilm): string | undefined {
  const f = film.materials_files?.find(f => f.type === "Director's Photo");
  return f?.file ?? film.profile_photo ?? undefined;
}

/** Runtime în secunde → minute */
function runtimeMinutes(film: EvFilm): number {
  // Eventival stochează runtime în secunde în `prints[0].runtime`
  // și în `runtime_seconds` la nivel de film
  if (film.runtime_seconds) return Math.round(film.runtime_seconds / 60);
  const firstPrint = film.prints?.[0];
  if (firstPrint?.runtime) return Math.round(firstPrint.runtime / 60);
  return 0;
}

/** Slug consistent: folosim id-ul global pentru URL-uri (funcționează cu getFilmById) */
function filmSlug(film: EvFilm): string {
  const base = filmTitle(film);
  return slugify(`${base}-${film.id}`);
}

/** Trailer: preferă publication.online_trailer_url, altfel youtube, altfel online_trailer_url */
function trailerUrl(film: EvFilm): string | undefined {
  return film.publication?.online_trailer_url ||
    film.youtube_url ||
    film.online_trailer_url ||
    undefined;
}

/** Synopsis lung în română */
function synopsis(film: EvFilm): string {
  return film.publication?.synopsis_long || film.synopsis_long || "";
}

/** Synopsis scurt în română (pentru header) */
function synopsisShort(film: EvFilm): string {
  return film.publication?.synopsis_short || film.synopsis_short || "";
}

/* ── Crew helpers ─────────────────────────────────────────── */

function crewByActivity(ev: EvFilm, ...activities: string[]): string {
  const lower = activities.map(a => a.toLowerCase());
  return (ev.relations?.crew ?? [])
    .filter(p => p.activity && lower.includes(p.activity.toLowerCase()))
    .map(p => [p.name, p.surname].filter(Boolean).join(" "))
    .join(", ");
}

function producersString(ev: EvFilm): string {
  return (ev.relations?.producers ?? [])
    .map(p => [p.name, p.surname].filter(Boolean).join(" "))
    .join(", ");
}

function productionCompanyString(ev: EvFilm): string {
  return (ev.relations?.companies ?? [])
    .map(p => p.name || [p.name, p.surname].filter(Boolean).join(" "))
    .join(", ");
}

function pressKitUrl(ev: EvFilm): string | undefined {
  const link = ev.materials_links?.find(l =>
    l.type?.toLowerCase().includes("press") || l.description?.toLowerCase().includes("press kit"),
  );
  if (link) return link.url;
  const file = ev.materials_files?.find(f =>
    f.type?.toLowerCase().includes("press") || f.description?.toLowerCase().includes("press kit"),
  );
  return file?.file;
}

/* ── Section + tag helpers ───────────────────────────────── */

/**
 * Strips diacritics and lowercases — used for deduplication comparisons.
 * "Pe ambele părți" → "pe ambele parti"
 */
function norm(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Tags that are internal Eventival metadata — never shown to end-users */
const INTERNAL_TAGS = new Set([
  "print traffic completed",
]);

/**
 * Semantic aliases: if a section with the aliased name exists, the tag
 * is considered a duplicate and removed.
 * e.g. tag "Online" is redundant when section "AFF ONLINE" is already shown.
 */
const TAG_SECTION_ALIASES: Record<string, string> = {
  "online": "aff online",
};

/**
 * Filter tags against the already-mapped sections.
 * Removes:
 *  1. Internal Eventival metadata tags ("Print traffic completed", …)
 *  2. Tags whose normalized name exactly matches a section (case/diacritic-insensitive)
 *  3. Tags that are semantic aliases for a present section ("Online" ↔ "AFF ONLINE")
 */
function filterTags(
  tags: string[],
  mappedSections: Array<{ name: string }>,
): string[] {
  const sectionNorms = new Set(mappedSections.map(s => norm(s.name)));

  return tags.filter(t => {
    const n = norm(t);
    if (INTERNAL_TAGS.has(n)) return false;          // internal → drop
    if (sectionNorms.has(n)) return false;            // exact duplicate → drop
    const alias = TAG_SECTION_ALIASES[n];
    if (alias && sectionNorms.has(alias)) return false; // semantic alias → drop
    return true;
  });
}

/** Section fallback colors keyed by normalized name */
const SECTION_COLOR_FALLBACKS: Record<string, string> = {
  "competitie":                   "#D22729",
  "competition":                  "#D22729",
  "competitia internationala":    "#D22729",
  "competitia romana":            "#D22729",
  "new voices":                   "#6DBCDE",
  "voci emergente":               "#6DBCDE",
  "eastern europe":               "#AF9AD6",
  "europa de est":                "#AF9AD6",
  "romania":                      "#92EBA5",
  "docschool":                    "#A31A1C",
  "aff online":                   "#231F20",
};
const DEFAULT_SECTION_COLOR = "#D22729";

function mapSections(
  sections?: EvSection[],
): Array<{ id: number; name: string; color: string; slug: string }> {
  if (!sections?.length) return [];
  return sections.map(s => ({
    id:    s.id,
    name:  s.name,
    color: s.color || SECTION_COLOR_FALLBACKS[norm(s.name)] || DEFAULT_SECTION_COLOR,
    slug:  norm(s.name).replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
  }));
}

/* ── Film mapper ─────────────────────────────────────────── */

export function mapFilm(ev: EvFilm): Film {
  const producers = producersString(ev);
  const productionCompany = productionCompanyString(ev);
  const editor = crewByActivity(ev, "editor", "film editor");
  const sound = crewByActivity(ev, "sound", "sound design", "sound designer", "sound recordist");
  const cinematography = crewByActivity(ev, "cinematographer", "director of photography", "dop", "camera");
  const pkUrl = pressKitUrl(ev);

  return {
    id: String(ev.id),
    slug: filmSlug(ev),
    title: filmTitle(ev),
    director: directorsString(ev.relations?.directors),
    year: ev.completion_year ?? 0,
    duration: runtimeMinutes(ev),
    country: ev.countries?.map(c => c.name).join(", ") ?? "",
    synopsis: synopsis(ev),
    synopsisShort: synopsisShort(ev) || undefined,
    posterUrl: posterUrl(ev),
    trailerUrl: trailerUrl(ev),
    section: primarySection(ev.sections),
    filmSections: mapSections(ev.sections),
    tags: filterTags(ev.tags ?? [], mapSections(ev.sections)),
    screenings: ev.prints?.flatMap(p => p.screenings.map(s => mapPrintScreening(s))) ?? [],
    ...(producers && { producers }),
    ...(productionCompany && { productionCompany }),
    ...(editor && { editor }),
    ...(sound && { sound }),
    ...(cinematography && { cinematography }),
    ...(pkUrl && { pressKitUrl: pkUrl }),
  };
}

export function mapFilms(films: EvFilm[]): Film[] {
  return films.map(mapFilm);
}

/* ── Screening mapper ────────────────────────────────────── */

export function mapPrintScreening(s: EvPrintScreening): Screening {
  // time_start: "2025-10-23T16:00:00+02:00"
  const dt = new Date(s.time_start);
  const date = s.time_start.slice(0, 10);           // "2025-10-23"
  const time = dt.toLocaleTimeString("ro-RO", {     // "16:00"
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Bucharest",
  });

  return {
    id: String(s.id),
    date,
    time,
    venue: String(s.venue_id), // va fi înlocuit cu numele venueului via lookup
    ticketsUrl: s.ticketing_url || undefined,
  };
}

/* ── CalendarEvent mapper ────────────────────────────────── */

/**
 * Culori reale din Eventival (/films/categorization).
 * Sunt populate automat de `buildSectionColorMap()` de mai jos.
 * Fallback la design system colors dacă secțiunea nu e găsită.
 */
const FALLBACK_SECTION_COLORS: Record<string, string> = {
  "competition":    "#D22729",
  "new voices":     "#6dbcde",
  "eastern europe": "#af9ad6",
  "romania":        "#92eba5",
  "docschool":      "#A31A1C",
  "aff online":     "#231F20",
  "default":        "#231F20",
};

export function buildSectionColorMap(
  sections: Array<{ id: number; name: string; color?: string }>
): Record<string, string> {
  const map: Record<string, string> = {};
  for (const s of sections) {
    if (s.color) map[s.name.toLowerCase()] = s.color;
  }
  return map;
}

export function mapFilmToCalendarEvent(
  film: EvFilm,
  screening: EvPrintScreening,
  venueMap: Record<number, string> = {},
  sectionColorMap: Record<string, string> = {}
): CalendarEvent {
  const dt = new Date(screening.time_start);
  const day = screening.time_start.slice(8, 10);  // "20" din "2025-10-20"
  const startTime = dt.toLocaleTimeString("ro-RO", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
  });
  const endTime = new Date(dt.getTime() + screening.total_duration_minutes * 60_000)
    .toLocaleTimeString("ro-RO", {
      hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
    });

  const section = primarySection(film.sections);
  const sectionKey = section.toLowerCase();
  const color =
    sectionColorMap[sectionKey] ??
    FALLBACK_SECTION_COLORS[sectionKey] ??
    FALLBACK_SECTION_COLORS.default;

  return {
    eventType:    "film" as const,
    id:           String(screening.id),
    slug:         filmSlug(film),
    title:        filmTitle(film),
    director:     directorsString(film.relations?.directors),
    country:      film.countries?.map(c => c.name).join(", "),
    day,
    startTime,
    endTime,
    venue:        venueMap[screening.venue_id] ?? String(screening.venue_id),
    posterUrl:    posterUrl(film),
    section,
    sectionColor: color,
    duration:     screening.total_duration_minutes,
    ticketsUrl:   screening.ticketing_url || undefined,
  };
}
