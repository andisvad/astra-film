/**
 * Program pages — server-side data fetching
 * Shared helpers pentru toate paginile de program.
 */

import {
  getFilms,
  getFilmById,
  getFilmPackageById,
  getEventById,
  getVenues,
  getFilmCategorization,
  getFilmPackages,
  getEvents,
} from "@/lib/eventival";
import { mapFilm, mapFilmToCalendarEvent } from "@/lib/eventival/mappers";
import type { EvFilm, EvFilmPackage, EvFilmPackageScreening, EvEvent, EvEventRelation } from "@/lib/eventival/types";
import { DOCTALK_TYPE_ID } from "@/lib/eventival/types";
import type { Film, CalendarEvent, CalendarChildEvent, FestivalDay } from "@/lib/types";
import {
  SECTION_IDS,
  THEMATIC_SECTION_IDS,
  VENUE_MAP,
  SIBIU_VENUE_IDS,
  FESTIVAL_START,
  FESTIVAL_END,
  isSibiuScreening,
  hasSibiuScreening,
  isPublicFilm,
} from "@/app/festival/data";
import { slugify } from "@/lib/utils";

/* ── Constante ───────────────────────────────────────────── */

export const revalidate = 300;

/**
 * Mapare ID secțiune Eventival → numele folosit în filtrele din UI
 * (trebuie să coincidă cu `id`-urile din FILTER_GROUPS din filter-data.ts)
 */
export const SECTION_TO_FILTER_NAME: Record<number, string> = {
  [SECTION_IDS.ROMANIA]:    "Competiția România",
  [SECTION_IDS.EASTERN_EU]: "Competiția Central și Est-Europeană",
  [SECTION_IDS.NEW_VOICES]: "Voci emergente",
  [SECTION_IDS.DOCSCHOOL]:  "DocSchool",
  [SECTION_IDS.DOCSHORT]:   "DocShort",
  [SECTION_IDS.THEMATIC]:   "Sectiuni tematice",
  [SECTION_IDS.AFF_ONLINE]: "AFF Online",
};

/**
 * Culori fallback pentru fiecare secțiune (matching filter-data.ts)
 */
export const SECTION_COLORS: Record<string, string> = {
  "Competiția România":                   "#D22729",
  "Competiția Central și Est-Europeană":  "#1E90FF",
  "Voci emergente":                       "#FF9819",
  "DocSchool":                            "#A31A1C",
  "DocShort":                             "#565252",
  "DocTalks":                             "#FF9891",
  "Concerte":                             "#5452F6",
  "Expoziții":                            "#24B59D",
  "Gala AFF":                             "#231F20",
  "default":                              "#231F20",
};

/* ── Helpers ─────────────────────────────────────────────── */

function filmTitle(f: EvFilm): string {
  return f.title_local || f.title_english || f.title_original;
}

/**
 * Slug-ul canonical folosește ID-ul global al filmului (f.id),
 * nu edition_specific_id — astfel getFilmById(id) funcționează direct.
 */
function filmSlug(f: EvFilm): string {
  return slugify(`${filmTitle(f)}-${f.id}`);
}

const POSTER_FALLBACKS = [
  "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80",
  "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80",
  "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80",
  "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80",
];

function posterUrl(f: EvFilm): string {
  return f.poster?.normal ?? POSTER_FALLBACKS[f.id % 4];
}

/** Extrage edition_specific_id din slug (ultimul segment numeric) */
export function parseEditionIdFromSlug(slug: string): number | null {
  const parts = slug.split("-");
  const last = parts[parts.length - 1];
  const id = parseInt(last, 10);
  return isNaN(id) ? null : id;
}

/** Mapare EvFilm → ListPageLayout item */
export function toListItem(f: EvFilm) {
  return {
    slug:     filmSlug(f),
    title:    filmTitle(f),
    subtitle: [
      f.relations?.directors?.map(d => [d.name, d.surname].filter(Boolean).join(" ")).join(", "),
      f.countries?.map(c => c.name).join(", "),
      f.completion_year,
    ].filter(Boolean).join(" / "),
    posterUrl:    posterUrl(f),
    filmSections: (f.sections ?? []).map(s => ({
      id:    s.id,
      name:  s.name,
      color: s.color || SECTION_COLORS[s.name] || SECTION_COLORS.default,
      slug:  slugify(s.name),
    })),
    tags: f.tags ?? [],
  };
}

/** Rezolvă numele secțiunii unui film (normalizat pentru filtre) */
function resolveSection(f: EvFilm): string {
  for (const s of f.sections ?? []) {
    const name = SECTION_TO_FILTER_NAME[s.id];
    if (name) return name;
  }
  return f.sections?.[0]?.name ?? "";
}

/** Rezolvă culoarea secțiunii */
function resolveSectionColor(sectionName: string): string {
  return SECTION_COLORS[sectionName] ?? SECTION_COLORS.default;
}

/* ── List page data ──────────────────────────────────────── */

/** Filmele dintr-o secțiune, ca items pentru ListPageLayout (doar Sibiu + date complete) */
export async function getSectionListItems(
  sectionId: number,
  maxResult = 50,
) {
  const films = await getFilms({
    sectionIds:      [sectionId],
    hasScreening:    true,
    skipCustomForms: true,
    maxResult,
  });
  return films.filter(isPublicFilm).map(toListItem);
}

/** Filmele din mai multe secțiuni combinate (doar Sibiu + date complete) */
export async function getMultiSectionListItems(
  sectionIds: number[],
  maxResult = 50,
) {
  const all = await Promise.all(sectionIds.map(id =>
    getFilms({ sectionIds: [id], hasScreening: true, skipCustomForms: true, maxResult }),
  ));
  return all.flat().filter(isPublicFilm).map(toListItem);
}

/** List item extended with the resolved section name (for client-side tab filtering) */
export interface ListItemWithSection {
  slug: string;
  title: string;
  subtitle?: string;
  posterUrl: string;
  /** Normalized section label — matches values in SECTION_TO_FILTER_NAME */
  sectionName: string;
  /** Eventival sections — used by FilmBadges to render linked category badges */
  filmSections?: Array<{ id: number; name: string; color: string; slug: string }>;
  /** Film tags (already filtered of internal ones) — used by FilmBadges */
  tags?: string[];
  /**
   * Optional full link override.  When set, FilmCard uses this href directly
   * instead of constructing `${basePath}/${slug}`.
   * Used for packages (DocSchool / DocShort) whose routes differ from films.
   */
  href?: string;
}

function toListItemWithSection(f: EvFilm): ListItemWithSection {
  const sectionId = f.sections?.[0]?.id;
  const sectionName = sectionId ? (SECTION_TO_FILTER_NAME[sectionId] ?? f.sections?.[0]?.name ?? "") : "";
  return { ...toListItem(f), sectionName };
}

/**
 * Like getMultiSectionListItems but each item includes the `sectionName`
 * so a client component can filter without a server round-trip.
 */
export async function getMultiSectionListItemsWithSection(
  sectionIds: number[],
  maxResult = 50,
): Promise<ListItemWithSection[]> {
  const all = await Promise.all(sectionIds.map(id =>
    getFilms({ sectionIds: [id], hasScreening: true, skipCustomForms: true, maxResult }),
  ));
  return all.flat().filter(isPublicFilm).map(toListItemWithSection);
}

/**
 * Fetches film packages for a given section and maps them to `ListItemWithSection`
 * so they can be mixed into the competition page grid alongside regular films.
 *
 * @param sectionId   – Eventival section ID (e.g. SECTION_IDS.DOCSCHOOL)
 * @param sectionName – Tab filter value used in CompetitionFiltersClient
 * @param basePath    – Route prefix for the package detail page
 *                      (e.g. "/festival/program/docschool")
 */
export async function getPackageListItemsWithSection(
  sectionId: number,
  sectionName: string,
  basePath: string,
): Promise<ListItemWithSection[]> {
  const packages = await getPackageListItems(sectionId);
  return packages.map((pkg) => ({
    slug:       pkg.slug,
    title:      pkg.title,
    subtitle:   pkg.filmCount > 0 ? `${pkg.filmCount} filme · ${pkg.duration} min` : undefined,
    posterUrl:  pkg.posterUrl ?? "https://images.unsplash.com/photo-1619229666372-3c26c399a4cb?w=1200&q=80",
    sectionName,
    href:       `${basePath}/${pkg.slug}`,
  }));
}

/* ── Thematic sections ───────────────────────────────────── */

export interface ThematicSectionMeta {
  id: number;
  name: string;
  /** URL-safe slug derived from the section name — used for [slug] route */
  slug: string;
  description: string;
  filmCount: number;
  /** Up to 8 poster URLs (poster.normal) from films in this section */
  posters: string[];
}

/**
 * Static metadata for all 11 thematic sub-sections.
 * Slugs mirror what generateStaticParams() produces in [slug]/page.tsx:
 * name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
 */
export const THEMATIC_SECTIONS_META = [
  { id: 23811, name: "Femeie/Mamă - Cu ce preț?",                     slug: "femeie-mam-cu-ce-pre",                       description: "Despre costul ascuns al rolurilor pe care societatea le impune femeilor — și prețul plătit pentru a fi altceva." },
  { id: 23812, name: "#occident - o privire critică",                  slug: "occident-o-privire-critic",                  description: "Iluzii și contradicții ale modelului occidental — privit din interior și din afară." },
  { id: 23813, name: "Dictaturi - ghid de supraviețuire",              slug: "dictaturi-ghid-de-supravie-uire",             description: "Cum supraviețuiesc oamenii în sisteme care îi reduc la tăcere, obediență sau frică." },
  { id: 23814, name: "Pe ambele părți ale frontului sângeros",         slug: "pe-ambele-p-r-i-ale-frontului-s-ngeros",     description: "Război văzut de cei prinși la mijloc — soldați, civili, martori. Fără eroi și fără răufăcători simpli." },
  { id: 23815, name: "Masculinitatea în criză",                        slug: "masculinitatea-n-criz",                      description: "Bărbații în fața unor roluri care se schimbă mai repede decât pot ține pasul." },
  { id: 23816, name: "Arta ca unealtă de autoexplorare și vindecare",  slug: "arta-ca-unealt-de-autoexplorare-i-vindecare", description: "Creația ca formă de rezistență, de terapie și de regăsire de sine." },
  { id: 23817, name: "Neo-fascism Online și Offline",                  slug: "neo-fascism-online-i-offline",               description: "Cum se organizează și se răspândește extremismul în lumea de azi — în stradă și pe ecran." },
  { id: 23818, name: "Cum devii adult, cum devii părinte",             slug: "cum-devii-adult-cum-devii-p-rinte",          description: "Momente de trecere, responsabilitate și autentică neputință — filmată cu grijă." },
  { id: 23819, name: "Când presa devine o fabrică de știri false",     slug: "c-nd-presa-devine-o-fabric-de-tiri-false",   description: "Jurnalismul sub asalt: cum se fabrică realitatea și ce se pierde când informația devine armă." },
  { id: 23820, name: "Viețile noastre online",                         slug: "vie-ile-noastre-online",                     description: "Ecranele ca oglindă — intimitate, dependență, identitate și singurătate în rețea." },
  { id: 23821, name: "Weekend film pentru familie",                    slug: "weekend-film-pentru-familie",                description: "Selecție pentru toate vârstele: documentare care deschid conversații între generații." },
] satisfies Omit<ThematicSectionMeta, "filmCount" | "posters">[];

/** Fetch film counts + poster URLs for all thematic sections in parallel */
export async function getThematicSections(): Promise<ThematicSectionMeta[]> {
  const results = await Promise.all(
    THEMATIC_SECTIONS_META.map(async (s) => {
      const films = await getFilms({
        sectionIds:      [s.id],
        hasScreening:    true,
        skipCustomForms: true,
        maxResult:       100,
      });
      const publicFilms = films.filter(isPublicFilm);
      const posters = publicFilms
        .slice(0, 8)
        .map(f => f.poster?.normal)
        .filter((url): url is string => Boolean(url));
      return { ...s, filmCount: publicFilms.length, posters };
    }),
  );
  return results;
}

/* ── Film detail data ────────────────────────────────────── */

export interface FilmDetailData {
  film: Film;
  relatedFilms: Array<{ slug: string; title: string; subtitle: string; posterUrl: string }>;
  /** DocTalk-ul asociat acestui film (dacă există) */
  associatedDocTalk?: {
    slug: string;
    title: string;
    date: string;
    time: string;
    venue: string;
    posterUrl?: string;
  };
  /** Pachetul DocSchool sau DocShort din care face parte filmul (dacă există) */
  associatedPackage?: {
    slug: string;
    title: string;
    section: "DocSchool" | "DocShort";
    packageUrl: string;
    posterUrl?: string;
    date?: string;
    time?: string;
    venue?: string;
  };
}

export async function getFilmDetailData(slug: string): Promise<FilmDetailData | null> {
  const editionId = parseEditionIdFromSlug(slug);
  if (!editionId) return null;

  // Fetch film direct după ID
  let evFilm = await getFilmById(editionId);

  // Fallback: caută în lista de filme după edition_specific_id
  if (!evFilm) {
    const all = await getFilms({ skipCustomForms: true, maxResult: 200 });
    evFilm = all.find(f => f.edition_specific_id === editionId) ?? null;
  }

  if (!evFilm) return null;

  // Map EvFilm → Film; păstrăm DOAR proiecțiile Sibiu din perioada festivalului
  const rawFilm = mapFilm(evFilm);
  const film: Film = {
    ...rawFilm,
    screenings: evFilm.prints
      ?.flatMap(p => p.screenings ?? [])
      .filter(isSibiuScreening)
      .map(s => {
        const dt = new Date(s.time_start);
        return {
          id:         String(s.id),
          date:       s.time_start.slice(0, 10),
          time:       dt.toLocaleTimeString("ro-RO", {
            hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
          }),
          venue:      VENUE_MAP[s.venue_id] ?? String(s.venue_id),
          ticketsUrl: s.ticketing_url || undefined,
        };
      }) ?? [],
  };

  // Related films: din aceeași secțiune, max 4
  let relatedFilms: FilmDetailData["relatedFilms"] = [];
  const primarySectionId = evFilm.sections?.[0]?.id;
  if (primarySectionId) {
    const sameSection = await getFilms({
      sectionIds:      [primarySectionId],
      hasScreening:    true,
      skipCustomForms: true,
      maxResult:       8,
    });
    relatedFilms = sameSection
      .filter(f => f.id !== editionId && isPublicFilm(f))
      .slice(0, 4)
      .map(f => ({
        slug:      filmSlug(f),
        title:     filmTitle(f),
        subtitle:  [
          f.relations?.directors?.map(d => [d.name, d.surname].filter(Boolean).join(" ")).join(", "),
          f.countries?.map(c => c.name).join(", "),
          f.completion_year,
        ].filter(Boolean).join(" / "),
        posterUrl: posterUrl(f),
      }));
  }

  // DocTalk asociat — caută un DocTalk care are acest film ca associatedFilm
  let associatedDocTalk: FilmDetailData["associatedDocTalk"] = undefined;
  try {
    const allDocTalks = await getDocTalkEvents();
    const dt = allDocTalks.find(t => t.associatedFilm?.id === editionId);
    if (dt) {
      associatedDocTalk = {
        slug:      dt.slug,
        title:     dt.title,
        date:      dt.date,
        time:      dt.time,
        venue:     dt.venue,
        posterUrl: dt.posterUrl,
      };
    }
  } catch { /* non-critical — pagina se afișează fără */ }

  // Pachet DocSchool / DocShort asociat
  let associatedPackage: FilmDetailData["associatedPackage"] = undefined;
  try {
    const [docSchoolPackages, docShortPackages] = await Promise.all([
      getPackageListItems(SECTION_IDS.DOCSCHOOL),
      getPackageListItems(SECTION_IDS.DOCSHORT),
    ]);
    const docSchoolPkg = docSchoolPackages.find(p => p.filmIds.includes(editionId));
    if (docSchoolPkg) {
      associatedPackage = {
        slug:       docSchoolPkg.slug,
        title:      docSchoolPkg.title,
        section:    "DocSchool",
        packageUrl: `/festival/program/docschool/${docSchoolPkg.slug}`,
        posterUrl:  docSchoolPkg.posterUrl,
        date:       docSchoolPkg.date,
        time:       docSchoolPkg.time,
        venue:      docSchoolPkg.venue,
      };
    } else {
      const docShortPkg = docShortPackages.find(p => p.filmIds.includes(editionId));
      if (docShortPkg) {
        associatedPackage = {
          slug:       docShortPkg.slug,
          title:      docShortPkg.title,
          section:    "DocShort",
          packageUrl: `/festival/program/docshort/${docShortPkg.slug}`,
          posterUrl:  docShortPkg.posterUrl,
          date:       docShortPkg.date,
          time:       docShortPkg.time,
          venue:      docShortPkg.venue,
        };
      }
    }
  } catch { /* non-critical */ }

  return { film, relatedFilms, associatedDocTalk, associatedPackage };
}

/* ── Video URL helper ────────────────────────────────────── */

/**
 * Extrage primul URL video (YouTube / Vimeo / orice link) din materials_links.
 * Prioritizează tipurile "Trailer", "Video", "YouTube", "Vimeo".
 */
function extractVideoUrl(
  links?: Array<{ url: string; type: string; description: string }>,
): string | undefined {
  if (!links?.length) return undefined;
  const priority = ["trailer", "video", "youtube", "vimeo"];
  const sorted = [...links].sort((a, b) => {
    const ai = priority.findIndex(p => a.type?.toLowerCase().includes(p));
    const bi = priority.findIndex(p => b.type?.toLowerCase().includes(p));
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
  return sorted[0]?.url || undefined;
}

/* ── DocTalks data ───────────────────────────────────────── */

export interface DocTalkEntry {
  id: string;
  slug: string;          // "doctalk-{id}"
  title: string;
  description: string;
  date: string;          // "2025-10-20"
  time: string;          // "18:00"
  endTime: string;       // "20:30"
  venue: string;
  duration: number;      // total minutes
  ticketsUrl?: string;
  posterUrl?: string;
  /** Filmul asociat (din relations.films[0]), cu detalii complete */
  associatedFilm?: {
    id: number;
    title: string;
    slug: string;
    duration?: number;   // minutes
    director?: string;
    country?: string;
    year?: string | number;
    posterUrl?: string;
  };
  /** Speakeri/Host/Moderator */
  speakers: Array<{ name: string; role: string }>;
  /** URL trailer/video (YouTube, Vimeo) din materials_links */
  videoUrl?: string;
}

export async function getDocTalkEvents(): Promise<DocTalkEntry[]> {
  const events = await getEvents({ maxResult: 50 });

  const filtered = events.filter(ev => {
    if (!ev.types?.some(t => t.id === DOCTALK_TYPE_ID)) return false;
    if (!ev.start) return false;
    const date = ev.start.slice(0, 10);
    if (date < FESTIVAL_START || date > FESTIVAL_END) return false;
    if (ev.venue?.id && !SIBIU_VENUE_IDS.has(ev.venue.id)) return false;
    return true;
  });

  // Fetch detalii film asociat în paralel (pentru poster și metadate)
  const relFilmIds = filtered
    .map(ev => ev.relations?.films?.[0]?.id)
    .filter((id): id is number => id != null);

  const filmDetails = await Promise.all(
    relFilmIds.map(id => getFilmById(id).catch(() => null)),
  );

  // Map id → detalii film
  const filmMap = new Map<number, {
    posterUrl: string;
    duration: number;
    director: string;
    country: string;
    year: string | number;
  }>();
  filmDetails.forEach(f => {
    if (!f) return;
    filmMap.set(f.id, {
      posterUrl: f.poster?.normal ?? POSTER_FALLBACKS[f.id % 4],
      duration:  f.runtime_seconds ? Math.round(f.runtime_seconds / 60) : 0,
      director:  f.relations?.directors?.map(d => `${d.name} ${d.surname}`.trim()).join(", ") || "",
      country:   f.countries?.map(c => c.name).join(", ") || "",
      year:      f.completion_year || "",
    });
  });

  return filtered.map(ev => {
    const dt    = new Date(ev.start);
    const dtEnd = new Date(ev.end);
    const time  = dt.toLocaleTimeString("ro-RO", {
      hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
    });
    const endTime = dtEnd.toLocaleTimeString("ro-RO", {
      hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
    });
    const duration = Math.round((dtEnd.getTime() - dt.getTime()) / 60_000);

    const relFilm  = ev.relations?.films?.[0];
    const filmInfo = relFilm ? filmMap.get(relFilm.id) : undefined;
    const filmSlugBase = relFilm?.title
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const associatedFilm = relFilm ? {
      id:       relFilm.id,
      title:    relFilm.title,
      slug:     filmSlugBase ? `${filmSlugBase}-${relFilm.id}` : `film-${relFilm.id}`,
      duration: filmInfo?.duration,
      director: filmInfo?.director,
      country:  filmInfo?.country,
      year:     filmInfo?.year,
      posterUrl: filmInfo?.posterUrl,
    } : undefined;

    // Poster: preferă podul evenimentului, fallback la film
    const posterFile = ev.materials_files?.find(f => f.type === "Poster");
    const posterUrl  = posterFile?.file ?? filmInfo?.posterUrl;

    const speakers = (ev.relations?.people ?? [])
      .filter(p => ["Speaker", "Host", "Moderator", "Guest"].includes(p.relationship))
      .map(p => ({ name: p.name, role: p.relationship }));

    const videoUrl = extractVideoUrl(ev.materials_links);

    return {
      id:             String(ev.id),
      slug:           `doctalk-${ev.id}`,
      title:          ev.name_local || ev.name,
      description:    ev.short_description_local || ev.description_local || ev.short_description || "",
      date:           ev.start.slice(0, 10),
      time,
      endTime,
      venue:          VENUE_MAP[ev.venue?.id] ?? ev.venue?.name ?? "—",
      duration,
      ticketsUrl:     ev.ticketing_url || undefined,
      posterUrl,
      associatedFilm,
      speakers,
      videoUrl,
    };
  });
}

/** Returnează un DocTalk după slug "doctalk-{id}" */
export async function getDocTalkBySlug(slug: string): Promise<DocTalkEntry | null> {
  const talks = await getDocTalkEvents();
  return talks.find(t => t.slug === slug) ?? null;
}

/* ── Concert / Expoziție events ──────────────────────────── */

export interface SimpleEventEntry {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;        // "2025-10-21"
  time: string;        // "20:00"
  endTime: string;     // "22:00"
  venue: string;
  imageUrl?: string;
  ticketsUrl?: string;
  tags: string[];
  /** "concert" | "exhibition" | "gala" | "other" */
  eventKind: string;
  /** URL trailer/video (YouTube, Vimeo) din materials_links */
  videoUrl?: string;
  /** People attached to the event from Eventival relations */
  people: Array<{ id: number; name: string; relationship: string }>;
}

function mapEvEventToSimple(ev: EvEvent, kind: string): SimpleEventEntry {
  const dt    = new Date(ev.start);
  const dtEnd = new Date(ev.end);
  const time  = dt.toLocaleTimeString("ro-RO", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
  });
  const endTime = dtEnd.toLocaleTimeString("ro-RO", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
  });

  const posterFile = ev.materials_files?.find(f => f.type === "Poster" || f.type === "Image");
  const imageUrl   = posterFile?.file;

  return {
    id:          String(ev.id),
    slug:        `event-${ev.id}`,
    title:       ev.name_local || ev.name,
    description: ev.short_description_local || ev.description_local || ev.short_description || "",
    date:        ev.start.slice(0, 10),
    time,
    endTime,
    venue:       VENUE_MAP[ev.venue?.id] ?? ev.venue?.name ?? "—",
    imageUrl,
    ticketsUrl:  ev.ticketing_url || undefined,
    tags:        ev.tags ?? [],
    eventKind:   kind,
    videoUrl:    extractVideoUrl(ev.materials_links),
    people:      (ev.relations?.people ?? []).map(p => ({
      id:           p.id,
      name:         p.name,
      relationship: p.relationship,
    })),
  };
}

function isEventInPeriod(ev: EvEvent): boolean {
  if (!ev.start) return false;
  const date = ev.start.slice(0, 10);
  return date >= FESTIVAL_START && date <= FESTIVAL_END;
}

export async function getConcertEvents(): Promise<SimpleEventEntry[]> {
  const events = await getEvents({ maxResult: 100 });
  return events
    .filter(ev => {
      if (!isEventInPeriod(ev)) return false;
      return ev.types?.some(t => ["Concert", "Concerte"].includes(t.name));
    })
    .sort((a, b) => a.start.localeCompare(b.start))
    .map(ev => mapEvEventToSimple(ev, "concert"));
}

export async function getExhibitionEvents(): Promise<SimpleEventEntry[]> {
  const events = await getEvents({ maxResult: 100 });
  return events
    .filter(ev => {
      if (!isEventInPeriod(ev)) return false;
      return ev.types?.some(t => ["Expozitie", "Expo", "Exhibition"].includes(t.name));
    })
    .sort((a, b) => a.start.localeCompare(b.start))
    .map(ev => mapEvEventToSimple(ev, "exhibition"));
}

/** Returnează un eveniment după slug "event-{id}" — pentru pagina de detaliu */
export async function getEventBySlugFromEventival(slug: string): Promise<SimpleEventEntry | null> {
  const idStr = slug.replace(/^event-/, "");
  const id    = parseInt(idStr, 10);
  if (isNaN(id)) return null;

  const ev = await getEventById(id).catch(() => null);
  if (!ev) return null;

  const kind = ev.types?.[0]?.name?.toLowerCase() ?? "other";
  return mapEvEventToSimple(ev, kind);
}

/* ── Gală events ─────────────────────────────────────────── */

export interface GalaChildEvent {
  id: string;
  slug: string;
  title: string;
  type: string;
  time: string;
  endTime: string;
  venue: string;
  /** Film proiectat în cadrul copil-evenimentului */
  film?: {
    id: number;
    title: string;
    slug: string;
    director?: string;
    country?: string;
    year?: string;
    duration?: number;
    posterUrl?: string;
    relationship?: string;
  };
  speakers: Array<{ name: string; role: string }>;
  ticketsUrl?: string;
}

export interface GalaEntry extends SimpleEventEntry {
  /** Evenimentele copil ale galei (direction="from") */
  childEvents: GalaChildEvent[];
  /** Filmele direct asociate galei (relations.films) */
  films: Array<{
    id: number;
    title: string;
    slug: string;
    director?: string;
    country?: string;
    year?: string;
    duration?: number;
    posterUrl?: string;
    relationship?: string;
  }>;
}

function isGalaType(ev: EvEvent): boolean {
  return ev.types?.some(t => ["Public", "Gala", "Gală"].includes(t.name)) ?? false;
}

export async function getGalaBySlug(slug: string): Promise<GalaEntry | null> {
  const idStr = slug.replace(/^event-/, "");
  const id    = parseInt(idStr, 10);
  if (isNaN(id)) return null;

  const ev = await getEventById(id).catch(() => null);
  if (!ev || !isGalaType(ev)) return null;

  // Fetch all child events in parallel
  const fromRelations = (ev.relations?.events ?? []).filter(r => r.direction === "from");
  const childEvResults = await Promise.all(
    fromRelations.map(r => getEventById(r.id).catch(() => null))
  );
  const childEvs = childEvResults.filter((c): c is EvEvent => c !== null);

  // For each child event, also fetch Introduction/End-screening films in parallel
  type FilmRelWithParent = { filmId: number; relationship: string; parentEv: EvEvent };
  const filmRels: FilmRelWithParent[] = [];
  for (const c of childEvs) {
    for (const rel of c.relations?.films ?? []) {
      const isIntro = rel.relationship?.toLowerCase().includes("introduction");
      const isEnd   = rel.relationship?.toLowerCase().includes("end");
      if (isIntro || isEnd) filmRels.push({ filmId: rel.id, relationship: rel.relationship, parentEv: c });
    }
  }
  const filmResults = await Promise.all(
    filmRels.map(({ filmId }) => getFilmById(filmId).catch(() => null))
  );

  function toTime(iso: string) {
    return new Date(iso).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest" });
  }

  const childEvents: GalaChildEvent[] = [];

  // Prepend the gala parent event itself as the first programme slot (e.g. 19:00–19:30 opening)
  childEvents.push({
    id:        String(ev.id),
    slug:      `event-${ev.id}`,
    title:     ev.name_local || ev.name,
    type:      ev.types?.[0]?.name ?? "Public",
    time:      toTime(ev.start),
    endTime:   toTime(ev.end),
    venue:     VENUE_MAP[ev.venue?.id] ?? ev.venue?.name ?? "—",
    film:      undefined,
    speakers:  (ev.relations?.people ?? []).map(p => ({ name: p.name, role: p.relationship })),
    ticketsUrl: ev.ticketing_url || undefined,
  });

  for (const c of childEvs.sort((a, b) => a.start.localeCompare(b.start))) {
    // Row for the child event itself
    childEvents.push({
      id:       String(c.id),
      slug:     `event-${c.id}`,
      title:    c.name_local || c.name,
      type:     c.types?.[0]?.name ?? "Event",
      time:     toTime(c.start),
      endTime:  toTime(c.end),
      venue:    VENUE_MAP[c.venue?.id] ?? c.venue?.name ?? "—",
      film:     undefined,
      speakers: (c.relations?.people ?? []).map(p => ({ name: p.name, role: p.relationship })),
      ticketsUrl: c.ticketing_url || undefined,
    });

    // Rows for Introduction/End screenings attached to this child event
    for (let i = 0; i < filmRels.length; i++) {
      if (filmRels[i].parentEv.id !== c.id) continue;
      const film = filmResults[i];
      if (!film) continue;

      // Find the actual screening on the same day as the child event
      const day = c.start.slice(0, 10);
      let screening = null;
      for (const print of film.prints ?? []) {
        for (const s of print.screenings ?? []) {
          if (s.time_start.slice(0, 10) === day) { screening = s; break; }
        }
        if (screening) break;
      }

      const filmTitle = film.title_local || film.title_english || film.title_original || String(film.id);
      const director  = film.relations?.directors?.map((d: { name: string; surname: string }) => [d.name, d.surname].filter(Boolean).join(" ")).join(", ");
      const country   = film.countries?.map((c: { name: string }) => c.name).join(", ");
      const posterFile = film.materials_files?.find((f: { type: string; file: string }) => f.type === "Poster" || f.type === "Image");

      childEvents.push({
        id:      `film-${film.id}`,
        slug:    `film-${film.id}`,
        title:   filmTitle,
        type:    "Screening",
        time:    screening ? toTime(screening.time_start) : toTime(c.end),
        endTime: screening ? new Date(new Date(screening.time_start).getTime() + (screening.total_duration_minutes ?? 0) * 60_000)
                               .toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest" })
                           : "—",
        venue:   screening ? (VENUE_MAP[screening.venue_id] ?? c.venue?.name ?? "—") : (VENUE_MAP[c.venue?.id] ?? c.venue?.name ?? "—"),
        film: {
          id:          film.id,
          title:       filmTitle,
          slug:        `film-${film.id}`,
          director,
          country,
          year:        film.completion_year != null ? String(film.completion_year) : undefined,
          duration:    screening?.total_duration_minutes,
          posterUrl:   posterFile?.file,
          relationship: filmRels[i].relationship,
        },
        speakers:   [],
        ticketsUrl: screening?.ticketing_url || c.ticketing_url || undefined,
      });
    }
  }

  // Films directly on the gala event
  const films = (ev.relations?.films ?? []).map(f => ({
    id:           f.id,
    title:        f.title,
    slug:         `film-${f.id}`,
    relationship: f.relationship,
  }));

  const base = mapEvEventToSimple(ev, "gala");
  return { ...base, childEvents, films };
}

/* ── Film Packages (DocSchool / DocShort) data ───────────── */

export interface PackageListItem {
  id: string;
  slug: string;
  title: string;
  filmCount: number;
  duration: number;      // minutes (runtime_seconds / 60)
  date: string;          // prima proiecție
  time: string;
  venue: string;
  ticketsUrl?: string;
  posterUrl?: string;
  filmIds: number[];
}

export async function getPackageListItems(sectionId: number): Promise<PackageListItem[]> {
  const packages = await getFilmPackages({ sectionIds: [sectionId], hasScreening: true });

  return packages
    .filter(pkg => {
      // Verifică că pachetul aparține exact secțiunii cerute (API poate returna pachete cross-section)
      if (!pkg.sections?.some(s => s.id === sectionId)) return false;
      // Păstrează doar pachete cu cel puțin o proiecție în perioada AFF Sibiu
      return pkg.screenings?.some(s =>
        SIBIU_VENUE_IDS.has(s.venue_id) &&
        s.time_start.slice(0, 10) >= FESTIVAL_START &&
        s.time_start.slice(0, 10) <= FESTIVAL_END,
      );
    })
    .map(pkg => {
      // Prima proiecție Sibiu
      const firstScreening = pkg.screenings
        ?.filter(s =>
          SIBIU_VENUE_IDS.has(s.venue_id) &&
          s.time_start.slice(0, 10) >= FESTIVAL_START &&
          s.time_start.slice(0, 10) <= FESTIVAL_END,
        )
        .sort((a, b) => a.time_start.localeCompare(b.time_start))[0];

      const dt = firstScreening ? new Date(firstScreening.time_start) : null;
      const time = dt ? dt.toLocaleTimeString("ro-RO", {
        hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
      }) : "—";

      const posterFile = pkg.materials_files?.find(f => f.type === "Poster");
      const runtimeSec = typeof pkg.runtime_seconds === "string"
        ? parseInt(pkg.runtime_seconds, 10)
        : (pkg.runtime_seconds ?? 0);

      return {
        id:         String(pkg.id),
        slug:       `pachet-${pkg.id}`,
        title:      pkg.title_local || pkg.title_english || `Pachet #${pkg.id}`,
        filmCount:  pkg.film_package?.films?.length ?? 0,
        duration:   Math.round(runtimeSec / 60),
        date:       firstScreening?.time_start.slice(0, 10) ?? "",
        time,
        venue:      firstScreening ? (VENUE_MAP[firstScreening.venue_id] ?? String(firstScreening.venue_id)) : "—",
        ticketsUrl: firstScreening?.ticketing_url || undefined,
        posterUrl:  posterFile?.file,
        filmIds:    pkg.film_package?.films?.map(f => f.id) ?? [],
      };
    });
}

/* ── Package detail data ─────────────────────────────────── */

export interface PackageDetailData {
  id: string;
  title: string;
  section: string;
  duration: number;
  posterUrl?: string;
  screenings: Array<{
    date: string;
    time: string;
    endTime: string;
    venue: string;
    ticketsUrl?: string;
    guests: string[];
    presenters: string[];
  }>;
  films: Array<{
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    posterUrl: string;
    duration: number;
  }>;
}

/** Parsează ID-ul numeric din slug "pachet-12062" */
function parsePackageIdFromSlug(slug: string): number | null {
  const match = slug.match(/(\d+)$/);
  return match ? parseInt(match[1], 10) : null;
}

export async function getPackageDetail(slug: string): Promise<PackageDetailData | null> {
  const pkgId = parsePackageIdFromSlug(slug);
  if (!pkgId) return null;

  const pkg = await getFilmPackageById(pkgId);
  if (!pkg) return null;

  // Fetch filmele individuale din pachet în paralel
  const filmIds = pkg.film_package?.films?.map(f => f.id) ?? [];
  const evFilms = await Promise.all(filmIds.map(id => getFilmById(id)));
  const validFilms = evFilms.filter((f): f is NonNullable<typeof f> => f !== null);

  // Poster pachet
  const posterFile = pkg.materials_files?.find(f => f.type === "Poster");
  const runtimeSec = typeof pkg.runtime_seconds === "string"
    ? parseInt(pkg.runtime_seconds, 10)
    : (pkg.runtime_seconds ?? 0);

  // Proiecții
  const screenings = (pkg.screenings ?? [])
    .filter(s =>
      SIBIU_VENUE_IDS.has(s.venue_id) &&
      s.time_start.slice(0, 10) >= FESTIVAL_START &&
      s.time_start.slice(0, 10) <= FESTIVAL_END,
    )
    .map(s => {
      const dt    = new Date(s.time_start);
      const endDt = new Date(dt.getTime() + s.total_duration_minutes * 60_000);
      return {
        date:      s.time_start.slice(0, 10),
        time:      dt.toLocaleTimeString("ro-RO", {
          hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
        }),
        endTime:   endDt.toLocaleTimeString("ro-RO", {
          hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
        }),
        venue:     VENUE_MAP[s.venue_id] ?? String(s.venue_id),
        ticketsUrl: s.ticketing_url || undefined,
        guests:    s.q_and_a?.guests?.map(g => g.name) ?? [],
        presenters: s.q_and_a?.presenters?.map(p => p.name) ?? [],
      };
    });

  // Filme componente mapate
  const films = validFilms.map(f => {
    const title = f.title_local || f.title_english || f.title_original;
    const base  = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const rts = f.runtime_seconds ? Math.round(f.runtime_seconds / 60) : 0;
    return {
      id:       String(f.id),
      slug:     `${base}-${f.id}`,
      title,
      subtitle: [
        f.relations?.directors?.map(d => `${d.name} ${d.surname}`.trim()).join(", "),
        f.countries?.map(c => c.name).join(", "),
        f.completion_year,
      ].filter(Boolean).join(" / "),
      posterUrl: f.poster?.normal ?? POSTER_FALLBACKS[f.id % 4],
      duration:  rts,
    };
  });

  return {
    id:       String(pkg.id),
    title:    pkg.title_local || pkg.title_english || `Pachet #${pkg.id}`,
    section:  pkg.sections?.[0]?.name ?? "",
    duration: Math.round(runtimeSec / 60),
    posterUrl: posterFile?.file,
    screenings,
    films,
  };
}

/* ── Calendar data ───────────────────────────────────────── */

export interface CalendarPageData {
  events:       CalendarEvent[];
  festivalDays: FestivalDay[];
  venueNames:   string[];
}

const WEEKDAYS_RO = ["Dum", "Lun", "Mar", "Mie", "Joi", "Vin", "Sâm"];

/** Normalizează un ISO timestamp + durată → { day, startTime, endTime } */
function parseEventTime(timeStart: string, durationMinutes: number) {
  const dt = new Date(timeStart);
  const day = timeStart.slice(8, 10);
  const startTime = dt.toLocaleTimeString("ro-RO", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
  });
  const endTime = new Date(dt.getTime() + durationMinutes * 60_000)
    .toLocaleTimeString("ro-RO", {
      hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
    });
  return { day, startTime, endTime };
}

/** Normalizează start + end ISO → { day, startTime, endTime, duration } */
function parseStartEnd(start: string, end: string) {
  const dt  = new Date(start);
  const dtE = new Date(end);
  const day = start.slice(8, 10);
  const startTime = dt.toLocaleTimeString("ro-RO", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
  });
  const endTime = dtE.toLocaleTimeString("ro-RO", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
  });
  const duration = Math.round((dtE.getTime() - dt.getTime()) / 60_000);
  return { day, startTime, endTime, duration };
}

/** Verifică dacă un ISO timestamp (film screening) e în perioada AFF Sibiu cu venue_id */
function isInFestivalPeriod(timeStart: string, venueId?: number): boolean {
  const date = timeStart.slice(0, 10);
  if (date < FESTIVAL_START || date > FESTIVAL_END) return false;
  if (venueId != null && !SIBIU_VENUE_IDS.has(venueId)) return false;
  return true;
}

/** Verifică dacă un eveniment Eventival e în perioada AFF Sibiu (folosește câmpul `start` și `venue.id`) */
function isEventInFestivalPeriod(ev: EvEvent): boolean {
  if (!ev.start) return false;
  const date = ev.start.slice(0, 10);
  if (date < FESTIVAL_START || date > FESTIVAL_END) return false;
  // venue e obiect — verificăm dacă e la Sibiu (dacă nu e Loteanu)
  if (ev.venue?.id != null && !SIBIU_VENUE_IDS.has(ev.venue.id)) return false;
  return true;
}

/** Mapează un FilmPackage + screening → CalendarEvent */
function mapPackageToCalendarEvent(
  pkg: EvFilmPackage,
  screening: EvFilmPackageScreening,
  venueMap: Record<number, string>,
  sectionColorMap: Record<string, string>,
): CalendarEvent {
  const sectionName = pkg.sections?.[0]?.name ?? "DocSchool";
  const sectionKey  = sectionName.toLowerCase();
  const sectionColor =
    sectionColorMap[sectionKey] ??
    SECTION_COLORS[sectionName] ??
    SECTION_COLORS.default;

  const { day, startTime, endTime } = parseEventTime(
    screening.time_start,
    screening.total_duration_minutes,
  );

  // Poster din materials_files
  const posterFile = pkg.materials_files?.find(f => f.type === "Poster");
  const posterUrl  = posterFile?.file ?? "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80";

  // Filmele componente sunt în film_package.films
  const filmIds = pkg.film_package?.films?.map(f => f.id) ?? [];

  // Ruta corectă per tip de pachet
  const packageSlug = `pachet-${pkg.id}`;
  const sectionLower = sectionKey;
  const detailHref = sectionLower.includes("docschool")
    ? `/festival/program/docschool/${packageSlug}`
    : sectionLower.includes("docshort")
      ? `/festival/program/docshort/${packageSlug}`
      : `/festival/event/${packageSlug}`;

  return {
    eventType:      "package",
    id:             `pkg-${screening.id}`,
    slug:           packageSlug,
    title:          pkg.title_local || pkg.title_english || `Pachet #${pkg.id}`,
    day,
    startTime,
    endTime,
    venue:          venueMap[screening.venue_id] ?? String(screening.venue_id),
    posterUrl,
    section:        sectionName,
    sectionColor,
    duration:       screening.total_duration_minutes,
    ticketsUrl:     screening.ticketing_url || undefined,
    packageFilmIds: filmIds,
    detailHref,
  };
}

/* ── Compound event helpers ──────────────────────────────── */

/** HH:MM → total minutes since midnight */
function timeToMin(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

/** minutes since midnight → HH:MM */
function minToTime(total: number): string {
  const hh = Math.floor(total / 60) % 24;
  const mm = total % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

/**
 * Find a film's actual print screening on a given calendar day.
 * Tries same-venue match first, then falls back to any venue on that day.
 */
function findFilmScreeningOnDay(
  film: EvFilm,
  day: string,
  preferVenueId?: number,
): import("@/lib/eventival/types").EvPrintScreening | null {
  let fallback: import("@/lib/eventival/types").EvPrintScreening | null = null;
  for (const print of film.prints ?? []) {
    for (const s of print.screenings ?? []) {
      if (s.time_start.slice(0, 10) !== day) continue;
      if (preferVenueId != null && s.venue_id === preferVenueId) return s;
      fallback ??= s;
    }
  }
  return fallback;
}

/**
 * Build a CalendarChildEvent for a film using the real print-screening time.
 * The screening gives us the authoritative startTime/endTime/duration.
 */
function buildFilmChildFromScreening(
  film: EvFilm,
  screening: import("@/lib/eventival/types").EvPrintScreening,
  filmSlugMap: Map<number, string>,
  sectionColorMap: Record<string, string>,
): CalendarChildEvent {
  const dt = new Date(screening.time_start);
  const startTime = dt.toLocaleTimeString("ro-RO", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
  });
  const endTime = new Date(dt.getTime() + screening.total_duration_minutes * 60_000)
    .toLocaleTimeString("ro-RO", {
      hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
    });
  const slug        = filmSlugMap.get(film.id) ?? `film-${film.id}`;
  const title       = film.title_local || film.title_english || film.title_original;
  const sectionName = film.sections?.[0]?.name ?? "";

  return {
    id:          `film-${film.id}`,
    eventType:   "film",
    slug,
    title,
    startTime,
    endTime,
    duration:    screening.total_duration_minutes,
    director:    film.relations?.directors
                   ?.map(d => [d.name, d.surname].filter(Boolean).join(" ")).join(", "),
    country:     film.countries?.map(c => c.name).join(", "),
    year:        film.completion_year,
    section:     sectionName,
    sectionColor: sectionColorMap[sectionName.toLowerCase()] ?? SECTION_COLORS.default,
  };
}

/**
 * Build the panel/talk child for a DocTalk (the discussion portion).
 * Uses the DocTalk event's own start→end which IS only the talk.
 */
function buildTalkChild(ev: EvEvent, startTime: string, endTime: string): CalendarChildEvent {
  const duration = Math.max(0, timeToMin(endTime) - timeToMin(startTime));
  return {
    id:        `panel-${ev.id}`,
    eventType: "event",
    slug:      `event-${ev.id}`,
    title:     "Discuție Panel",
    startTime,
    endTime,
    duration,
    speakers:  (ev.relations?.people ?? []).map(p => ({
      name: p.name,
      role: p.relationship ?? "Speaker",
    })),
  };
}

/**
 * Scan all events and return the set of print-screening IDs that are
 * consumed as children of compound events (DocTalk-linked films).
 * These IDs must be skipped when building standalone film calendar entries.
 */
function collectConsumedScreeningIds(
  evEvents: EvEvent[],
  filmMap: Map<number, EvFilm>,
  eventMap: Map<number, EvEvent>,
  childEventIds: Set<number>,
): Set<number> {
  const consumed = new Set<number>();

  for (const ev of evEvents) {
    // Process both top-level events AND child events (for umbrella children)
    const day = ev.start?.slice(0, 10);
    if (!day) continue;

    for (const rel of ev.relations?.films ?? []) {
      const isIntro = rel.relationship?.toLowerCase().includes("introduction");
      const isEnd   = rel.relationship?.toLowerCase().includes("end");
      if (!isIntro && !isEnd) continue;

      const film = filmMap.get(rel.id);
      if (!film) continue;

      const screening = findFilmScreeningOnDay(film, day, ev.venue?.id);
      if (screening) consumed.add(screening.id);
    }

    // For umbrella events, also scan their child events' films
    for (const r of ev.relations?.events ?? []) {
      if (r.direction !== "from") continue;
      const childEv = eventMap.get(r.id);
      if (!childEv) continue;
      const childDay = childEv.start?.slice(0, 10);
      if (!childDay) continue;

      for (const rel of childEv.relations?.films ?? []) {
        const isIntro = rel.relationship?.toLowerCase().includes("introduction");
        const isEnd   = rel.relationship?.toLowerCase().includes("end");
        if (!isIntro && !isEnd) continue;
        const film = filmMap.get(rel.id);
        if (!film) continue;
        const screening = findFilmScreeningOnDay(film, childDay, childEv.venue?.id);
        if (screening) consumed.add(screening.id);
      }
    }
  }

  return consumed;
}

/** Mapează un Event Eventival (DocTalk, Gală etc.) → CalendarEvent */
function mapEvEventToCalendarEvent(
  ev: EvEvent,
  venueMap: Record<number, string>,
  sectionColorMap: Record<string, string>,
  filmSlugMap: Map<number, string>,
  filmMap: Map<number, EvFilm>,
  eventMap: Map<number, EvEvent>,
): CalendarEvent {
  const rawTypeName = ev.types?.[0]?.name ?? "Event";
  // Map Eventival type names → section values that match filter-data.ts IDs exactly.
  // Keys = raw Eventival type names, values = filter IDs from FILTER_GROUPS.
  const EVENT_TYPE_DISPLAY: Record<string, string> = {
    "Public":     "Gală",       // Opening/Closing Gala → matches filter id "Gală" (label "Gală AFF")
    "DocTalk":    "DocTalks",   // Singular Eventival → plural filter ID
    "Concert":    "Concerte",   // Romanian plural
    "Concerte":   "Concerte",
    "Expozitie":  "Expoziții",  // Romanian singular → plural filter ID
    "Expo":       "Expoziții",
    "Exhibition": "Expoziții",
  };
  const typeName = EVENT_TYPE_DISPLAY[rawTypeName] ?? rawTypeName;
  const sectionColor =
    sectionColorMap[typeName.toLowerCase()] ??
    sectionColorMap[rawTypeName.toLowerCase()] ??
    SECTION_COLORS[typeName] ??
    SECTION_COLORS[rawTypeName] ??
    SECTION_COLORS["DocTalks"] ??
    SECTION_COLORS.default;

  // Talk's own start/end — for DocTalks this is ONLY the talk segment
  const { day, startTime: talkStart, endTime: talkEnd, duration: talkDuration } =
    parseStartEnd(ev.start, ev.end);
  // Full ISO date (YYYY-MM-DD) needed for film screening lookup — day is just "DD"
  const fullDate = ev.start.slice(0, 10);

  const title      = ev.name_local || ev.name || `Event #${ev.id}`;
  const venueName  = venueMap[ev.venue?.id] ?? ev.venue?.name ?? "—";
  const posterFile = ev.materials_files?.find(f => f.type === "Poster");
  const posterUrl  = posterFile?.file ?? "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80";
  const relatedFilm = ev.relations?.films?.[0];
  const associatedFilmSlug = relatedFilm ? filmSlugMap.get(relatedFilm.id) : undefined;

  // ── Build children ────────────────────────────────────────────

  let children: CalendarChildEvent[] | undefined;
  let extraBadges: Array<{ name: string; color: string }> | undefined;
  // Compound card may extend beyond the event's own end (e.g. DocTalk + End screening)
  let compoundStart = talkStart;
  let compoundEnd   = talkEnd;

  // A) Umbrella event: direction="from" relations point to child events
  const fromRelations = (ev.relations?.events ?? []).filter(r => r.direction === "from");
  if (fromRelations.length > 0) {
    const flat: CalendarChildEvent[] = [];

    // For gala umbrella events, prepend the gala itself as the first programme slot
    const isGala = ev.types?.some(t => ["Public", "Gala", "Gală"].includes(t.name)) ?? false;
    if (isGala) {
      flat.push({
        id:          `ev-${ev.id}`,
        eventType:   "event",
        slug:        `event-${ev.id}`,
        title:       title,
        startTime:   talkStart,
        endTime:     talkEnd,
        duration:    talkDuration,
        speakers:    (ev.relations?.people ?? []).map(p => ({
                       name: p.name, role: p.relationship ?? "Host",
                     })),
        section:     typeName,
        sectionColor,
      });
    }

    for (const r of fromRelations) {
      const childEv = eventMap.get(r.id);
      if (!childEv) continue;
      const { startTime: cs, endTime: ce, duration: cd } = parseStartEnd(childEv.start, childEv.end);
      const childSection = childEv.types?.[0]?.name ?? "";

      // Child event itself (the DocTalk talk segment)
      flat.push({
        id:          `ev-${childEv.id}`,
        eventType:   "event",
        slug:        `event-${childEv.id}`,
        title:       childEv.name_local || childEv.name,
        startTime:   cs,
        endTime:     ce,
        duration:    cd,
        speakers:    (childEv.relations?.people ?? []).map(p => ({
                       name: p.name, role: p.relationship ?? "Speaker",
                     })),
        section:     childSection,
        sectionColor: sectionColorMap[childSection.toLowerCase()] ?? SECTION_COLORS["DocTalks"] ?? SECTION_COLORS.default,
      });

      // Films linked to this child event (Introduction / End screening)
      // Use the child event's own full date for the screening lookup
      const childFullDate = childEv.start.slice(0, 10);
      for (const rel of childEv.relations?.films ?? []) {
        const isIntro = rel.relationship?.toLowerCase().includes("introduction");
        const isEnd   = rel.relationship?.toLowerCase().includes("end");
        if (!isIntro && !isEnd) continue;
        const film = filmMap.get(rel.id);
        if (!film) continue;
        const screening = findFilmScreeningOnDay(film, childFullDate, childEv.venue?.id);
        if (!screening) continue;
        flat.push(buildFilmChildFromScreening(film, screening, filmSlugMap, sectionColorMap));
      }
    }

    // Sort by start time, then compute the real compound span
    children = flat.sort((a, b) => a.startTime.localeCompare(b.startTime));
    if (children.length > 0) {
      compoundStart = children[0].startTime;
      compoundEnd   = children[children.length - 1].endTime;
    }

    // Collect unique child event types as extra badges (e.g. "DocTalks" on Opening Gala)
    const childTypeMap = new Map<string, string>(); // typeName → color
    for (const r of fromRelations) {
      const childEv = eventMap.get(r.id);
      if (!childEv) continue;
      const ct = childEv.types?.[0]?.name;
      if (!ct || childTypeMap.has(ct)) continue;
      const ctColor =
        sectionColorMap[ct.toLowerCase()] ??
        SECTION_COLORS[ct] ??
        SECTION_COLORS["DocTalks"] ??
        SECTION_COLORS.default;
      childTypeMap.set(ct, ctColor);
    }
    if (childTypeMap.size > 0) {
      extraBadges = [...childTypeMap.entries()].map(([name, color]) => ({ name, color }));
    }
  }

  // B) Standalone DocTalk / event with linked film
  if (!children) {
    const filmRels = (ev.relations?.films ?? []).filter(rel => {
      const r = rel.relationship?.toLowerCase() ?? "";
      return r.includes("introduction") || r.includes("end");
    });

    if (filmRels.length > 0) {
      const flat: CalendarChildEvent[] = [];

      // The talk segment (DocTalk event own time)
      flat.push(buildTalkChild(ev, talkStart, talkEnd));

      for (const rel of filmRels) {
        const film = filmMap.get(rel.id);
        if (!film) continue;
        const screening = findFilmScreeningOnDay(film, fullDate, ev.venue?.id);
        if (!screening) continue;
        flat.push(buildFilmChildFromScreening(film, screening, filmSlugMap, sectionColorMap));
      }

      children = flat.sort((a, b) => a.startTime.localeCompare(b.startTime));
      if (children.length > 0) {
        compoundStart = children[0].startTime;
        compoundEnd   = children[children.length - 1].endTime;
      }
    }
  }

  // Compound duration = real span covering all children
  const compoundDuration = Math.max(
    talkDuration,
    timeToMin(compoundEnd) - timeToMin(compoundStart),
  );

  // Ruta corectă per tip de eveniment
  const typeNameLower = typeName.toLowerCase();
  const rawTypeNameLower = rawTypeName.toLowerCase();
  const isDocTalk = typeNameLower.includes("doctalk") || rawTypeNameLower.includes("doctalk");
  const detailHref = isDocTalk
    ? `/festival/program/doctalks/doctalk-${ev.id}`
    : `/festival/event/event-${ev.id}`;

  return {
    eventType:           "event",
    id:                  `ev-${ev.id}`,
    slug:                associatedFilmSlug ?? `event-${ev.id}`,
    title,
    day,
    startTime:           compoundStart,
    endTime:             compoundEnd,
    venue:               venueName,
    posterUrl,
    section:             typeName,
    sectionColor,
    duration:            compoundDuration,
    ticketsUrl:          ev.ticketing_url || undefined,
    associatedFilmSlug,
    detailHref,
    ...(children    && children.length    > 0 && { children }),
    ...(extraBadges && extraBadges.length > 0 && { extraBadges }),
  };
}

export async function getCalendarPageData(): Promise<CalendarPageData> {
  // Fetch în paralel: filme + pachete + evenimente + categorization
  const [programFilms, filmPackages, evEvents, categorization] = await Promise.all([
    getFilms({ hasScreening: true, skipCustomForms: true, maxResult: 200 }),
    getFilmPackages({ hasScreening: true }).catch(() => [] as EvFilmPackage[]),
    // Fetch ALL events without maxResult cap so we see all relations
    getEvents({ maxResult: 500 }).catch(() => [] as EvEvent[]),
    getFilmCategorization().catch(() => null),
  ]);

  const venueMap: Record<number, string> = { ...VENUE_MAP };

  // Section color map din Eventival
  const sectionColorMap: Record<string, string> = {};
  for (const s of categorization?.sections ?? []) {
    if (s.color) sectionColorMap[s.name.toLowerCase()] = s.color;
  }

  // Map film id → slug (pentru legătura eveniment↔film în DocTalks)
  const filmSlugMap = new Map<number, string>();
  // Map film id → EvFilm (pentru metadata film în compuse DocTalk)
  const filmMap = new Map<number, EvFilm>();
  for (const f of programFilms) {
    const base = (f.title_local || f.title_english || f.title_original)
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    filmSlugMap.set(f.id, `${base}-${f.id}`);
    filmMap.set(f.id, f);
  }

  // Map event id → EvEvent (pentru umbrella → children lookup)
  const eventMap = new Map<number, EvEvent>();
  for (const ev of evEvents) eventMap.set(ev.id, ev);

  // Identify child event IDs: events referenced as direction="from" by some umbrella
  // → these are sub-events and should NOT appear as standalone calendar entries
  const childEventIds = new Set<number>();
  for (const ev of evEvents) {
    for (const rel of ev.relations?.events ?? []) {
      if (rel.direction === "from") childEventIds.add(rel.id);
    }
  }

  // Identify which film print-screening IDs are consumed by compound events
  // (DocTalk-linked films). These must NOT appear as standalone film entries.
  const consumedScreeningIds = collectConsumedScreeningIds(
    evEvents, filmMap, eventMap, childEventIds,
  );

  const calendarEvents: CalendarEvent[] = [];

  // ── 1. Filme individuale (filtrare Sibiu + date complete) ──
  for (const film of programFilms) {
    if (!isPublicFilm(film)) continue;
    let sectionName  = resolveSection(film);
    let sectionColor = resolveSectionColor(sectionName);

    // AFF Online: înlocuiește tagul cu categoria tematică a filmului (dacă există).
    // Filmele AFF Online sunt simultane în secțiunea 24110 (AFF Online) și în una din
    // cele 11 sub-secțiuni tematice (23811–23821). Afișăm tema în loc de "AFF Online".
    if (sectionName === "AFF Online") {
      const thematic = film.sections?.find(s =>
        (THEMATIC_SECTION_IDS as readonly number[]).includes(s.id as never)
      );
      if (thematic) {
        sectionName  = thematic.name;
        sectionColor = sectionColorMap[thematic.name.toLowerCase()] ?? SECTION_COLORS.default;
      }
    }

    for (const print of film.prints ?? []) {
      for (const screening of print.screenings ?? []) {
        if (!isSibiuScreening(screening)) continue;
        if (consumedScreeningIds.has(screening.id)) continue; // part of a compound event
        const ev = mapFilmToCalendarEvent(film, screening, venueMap, sectionColorMap);
        calendarEvents.push({
          ...ev,
          eventType:    "film",
          section:      sectionName || ev.section,
          sectionColor: sectionColor || ev.sectionColor,
          ticketsUrl:   screening.ticketing_url || undefined,
        });
      }
    }
  }

  // ── 2. Pachete (DocSchool, DocShort) — screenings direct la nivel top ──
  for (const pkg of filmPackages) {
    for (const screening of pkg.screenings ?? []) {
      if (!isInFestivalPeriod(screening.time_start, screening.venue_id)) continue;
      calendarEvents.push(
        mapPackageToCalendarEvent(pkg, screening, venueMap, sectionColorMap),
      );
    }
  }

  // ── 3. Evenimente (DocTalks și altele) ──
  // Skip events that are children of an umbrella (they'll be nested inside it)
  for (const ev of evEvents) {
    if (!isEventInFestivalPeriod(ev)) continue;
    if (childEventIds.has(ev.id)) continue; // nested inside an umbrella
    calendarEvents.push(
      mapEvEventToCalendarEvent(ev, venueMap, sectionColorMap, filmSlugMap, filmMap, eventMap),
    );
  }

  // ── Zile festival ──
  const daySet = new Set(calendarEvents.map(e => e.day));
  const festivalDays: FestivalDay[] = Array.from(daySet)
    .sort()
    .map(day => {
      const date = new Date(`2025-10-${day.padStart(2, "0")}T12:00:00`);
      return { day, label: `${day} OCT`, weekday: WEEKDAYS_RO[date.getDay()] };
    });

  // ── Venue names (ordine fixă din VENUE_MAP) ──
  const activeVenueSet = new Set(calendarEvents.map(e => e.venue));
  const venueNames = Object.values(VENUE_MAP).filter(v => activeVenueSet.has(v));
  for (const v of activeVenueSet) {
    if (!venueNames.includes(v)) venueNames.push(v);
  }

  return { events: calendarEvents, festivalDays, venueNames };
}
