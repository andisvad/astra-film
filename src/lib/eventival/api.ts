/**
 * Eventival API — Funcții tipizate
 * Răspunsul e un array direct (nu {films: [...]})
 * Toate funcțiile sunt async server-side cu ISR revalidate.
 */

import { eventivalFetch } from "./client";
import type {
  EvFilm,
  EvScreening,
  EvEvent,
  EvVenue,
  EvFilmCategorization,
  EvFilmPackage,
} from "./types";

/* ── TTL-uri cache ───────────────────────────────────────── */

const TTL = {
  films:     300,    // 5 min
  screenings: 120,   // 2 min — sold-out se poate schimba rapid
  events:    300,
  venues:    3600,   // 1 oră
  sections:  3600,
  team:      3600,   // 1 oră — jury/team changes infrequently
} as const;

/* ── Films ───────────────────────────────────────────────── */

/**
 * Toate filmele din ediția curentă.
 * Paginare: max-result + from-id
 */
export async function getFilms(params: {
  sectionIds?: number[];
  categoryIds?: number[];
  hasScreening?: boolean;
  publicationsLocked?: boolean;
  maxResult?: number;
  fromId?: number;
  skipRelations?: boolean;
  skipCustomForms?: boolean;
} = {}): Promise<EvFilm[]> {
  const q: Record<string, string> = {};
  if (params.sectionIds?.length)   q["section_ids"]         = params.sectionIds.join(",");
  if (params.categoryIds?.length)  q["category_ids"]        = params.categoryIds.join(",");
  if (params.hasScreening != null) q["has_screening"]       = String(params.hasScreening);
  if (params.publicationsLocked)   q["publications_locked"] = "true";
  if (params.maxResult)            q["max-result"]          = String(params.maxResult);
  if (params.fromId)               q["from-id"]             = String(params.fromId);
  if (params.skipRelations)        q["skip_relations"]      = "true";
  if (params.skipCustomForms)      q["skip_custom_forms"]   = "true";

  // Răspunsul e un array direct
  return eventivalFetch<EvFilm[]>("films", q, { revalidate: TTL.films });
}

/** Toate filmele cu proiecții programate (pentru program/calendar) */
export async function getProgramFilms(): Promise<EvFilm[]> {
  return getFilms({ hasScreening: true, publicationsLocked: true });
}

/** Un singur film după ID */
export async function getFilmById(id: number): Promise<EvFilm | null> {
  try {
    return await eventivalFetch<EvFilm>(`films/${id}`, {}, { revalidate: TTL.films });
  } catch {
    return null;
  }
}

/** Filmele dintr-o secțiune (după section ID) */
export async function getFilmsBySection(sectionId: number): Promise<EvFilm[]> {
  return getFilms({ sectionIds: [sectionId], hasScreening: true });
}

/** Filmele din arhivă (ediție anterioară) */
export async function getArchiveFilms(year: number): Promise<EvFilm[]> {
  return eventivalFetch<EvFilm[]>("films", { "has_screening": "true" }, {
    revalidate: 86400,
    edition: String(year),
  });
}

/* ── Screenings ──────────────────────────────────────────── */

/** Toate proiecțiile din ediție */
export async function getScreenings(params: {
  sendToExternalTicketing?: boolean;
  maxResult?: number;
  fromId?: number;
} = {}): Promise<EvScreening[]> {
  const q: Record<string, string> = {};
  if (params.sendToExternalTicketing != null)
    q["send_to_external_ticketing"] = String(params.sendToExternalTicketing);
  if (params.maxResult) q["max-result"] = String(params.maxResult);
  if (params.fromId)    q["from-id"]    = String(params.fromId);

  return eventivalFetch<EvScreening[]>("screenings", q, { revalidate: TTL.screenings });
}

/** Un singur screening după ID */
export async function getScreeningById(id: number): Promise<EvScreening | null> {
  try {
    return await eventivalFetch<EvScreening>(`screenings/${id}`, {}, { revalidate: TTL.screenings });
  } catch {
    return null;
  }
}

/**
 * Toate proiecțiile grupate pe zile.
 * Cheile sunt date ISO: "2025-10-20", "2025-10-21", ...
 */
export async function getFullProgram(): Promise<Record<string, EvScreening[]>> {
  const all = await getScreenings();
  return all.reduce<Record<string, EvScreening[]>>((acc, s) => {
    const day = s.time_start.slice(0, 10); // "2025-10-20T16:00:00+02:00" → "2025-10-20"
    acc[day] ??= [];
    acc[day].push(s);
    return acc;
  }, {});
}

/* ── Events ──────────────────────────────────────────────── */

/** Toate evenimentele (concerte, talks, expoziții...) */
export async function getEvents(params: {
  sectionIds?: number[];
  sendToExternalTicketing?: boolean;
  hasScreening?: boolean;
  maxResult?: number;
  fromId?: number;
} = {}): Promise<EvEvent[]> {
  const q: Record<string, string> = {};
  if (params.sectionIds?.length)          q["section_ids"]              = params.sectionIds.join(",");
  if (params.sendToExternalTicketing != null)
    q["send_to_external_ticketing"] = String(params.sendToExternalTicketing);
  if (params.hasScreening != null)        q["has_screening"]            = String(params.hasScreening);
  if (params.maxResult) q["max-result"]   = String(params.maxResult);
  if (params.fromId)    q["from-id"]      = String(params.fromId);

  return eventivalFetch<EvEvent[]>("events", q, { revalidate: TTL.events });
}

/** Un singur event după ID */
export async function getEventById(id: number): Promise<EvEvent | null> {
  try {
    return await eventivalFetch<EvEvent>(`events/${id}`, {}, { revalidate: TTL.events });
  } catch {
    return null;
  }
}

/* ── Venues ──────────────────────────────────────────────── */

/** Toate locațiile de proiecție */
export async function getVenues(): Promise<EvVenue[]> {
  return eventivalFetch<EvVenue[]>("venues", {}, { revalidate: TTL.venues });
}

/* ── Categorization (secțiuni + categorii) ───────────────── */

/**
 * Secțiunile festivalului cu culori și descrieri.
 * Folosit pentru filtrare în program și pentru culorile din calendar.
 */
export async function getFilmCategorization(): Promise<EvFilmCategorization> {
  return eventivalFetch<EvFilmCategorization>("films/categorization", {}, {
    revalidate: TTL.sections,
  });
}

/* ── Film Packages ───────────────────────────────────────── */

/**
 * Pachetele de filme (DocSchool, DocShort) din ediția curentă.
 */
export async function getFilmPackages(params: {
  sectionIds?: number[];
  hasScreening?: boolean;
  maxResult?: number;
} = {}): Promise<EvFilmPackage[]> {
  const q: Record<string, string> = {};
  if (params.sectionIds?.length) q["section_ids"]   = params.sectionIds.join(",");
  if (params.hasScreening != null) q["has_screening"] = String(params.hasScreening);
  if (params.maxResult)           q["max-result"]    = String(params.maxResult);

  return eventivalFetch<EvFilmPackage[]>("film_packages", q, { revalidate: TTL.films });
}

/** Un singur pachet după ID */
export async function getFilmPackageById(id: number): Promise<EvFilmPackage | null> {
  try {
    return await eventivalFetch<EvFilmPackage>(`film_packages/${id}`, {}, { revalidate: TTL.films });
  } catch {
    return null;
  }
}

/** Fetch ALL people from Eventival (API ignores all filter params).
 *  Cached for 1 hour — callers filter in-memory by group name. */
async function getAllPeople(): Promise<import("./types").EvPerson[]> {
  try {
    const data = await eventivalFetch<
      { people?: import("./types").EvPerson[]; items?: import("./types").EvPerson[] }
      | import("./types").EvPerson[]
    >("people", {}, { revalidate: TTL.team });
    if (Array.isArray(data)) return data;
    if ("people" in data && Array.isArray(data.people)) return data.people;
    if ("items" in data && Array.isArray(data.items)) return data.items;
    return [];
  } catch {
    return [];
  }
}

/** All jury members, grouped by section (subgroup name). */
export async function getJuryMembers(): Promise<import("./types").EvPerson[]> {
  const all = await getAllPeople();
  return all.filter(p =>
    p.groups?.some(g => g.group?.name === "Jury")
  );
}

/** All festival team members. */
export async function getTeamMembers(): Promise<import("./types").EvPerson[]> {
  const all = await getAllPeople();
  return all.filter(p =>
    p.groups?.some(g => g.group?.name === "Festival team")
  );
}

/** Fetch a single person by ID — lightweight call for event pages. */
export async function getPersonById(id: number): Promise<import("./types").EvPerson | null> {
  try {
    return await eventivalFetch<import("./types").EvPerson>(
      `people/${id}`,
      {},
      { revalidate: TTL.films }
    );
  } catch {
    return null;
  }
}

/** Fetch multiple people by ID in parallel. Skips nulls. */
export async function getPeopleByIds(ids: number[]): Promise<import("./types").EvPerson[]> {
  const results = await Promise.all(ids.map(id => getPersonById(id)));
  return results.filter((p): p is import("./types").EvPerson => p !== null);
}
