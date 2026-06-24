/**
 * Festival page — server-side data fetching
 * Rulează exclusiv pe server (Next.js Server Component / ISR)
 */

import { getFilms } from "@/lib/eventival";
import type { EvFilm, EvPrintScreening } from "@/lib/eventival";

/* ── Section IDs (din /api/films/categorization) ─────────── */
export const SECTION_IDS = {
  ROMANIA:      22362,
  NEW_VOICES:   22366,
  DOCSCHOOL:    22367,
  DOCSHORT:     22363,
  EASTERN_EU:   22911,
  AFF_ONLINE:   24110,
  /** Secțiunea părinte — nu conține filme direct, folosiți THEMATIC_SUBS */
  THEMATIC:     23810,
  AFF_CHISINAU: 24132,
} as const;

/** Cele 11 sub-secțiuni tematice (filme reale sunt aici, nu în THEMATIC parent) */
export const THEMATIC_SECTION_IDS = [
  23811, // Femeie/Mamă - Cu ce preț?
  23812, // #occident - o privire critică
  23813, // Dictaturi - ghid de supraviețuire
  23814, // Pe ambele părți ale frontului sângeros
  23815, // Masculinitatea în criză
  23816, // Arta ca unealtă de autoexplorare și vindecare
  23817, // Neo-fascism Online și Offline
  23818, // Cum devii adult, cum devii părinte
  23819, // Când presa devine o fabrică de știri false
  23820, // Viețile noastre online
  23821, // Weekend film pentru familie
] as const;

/* ── Venue map (din /api/venues) ────────────────────────── */
/**
 * TOATE venue-urile din Eventival, inclusiv Loteanu (Chișinău).
 * Folosit DOAR pentru rezolvarea numelui; pentru afișare AFF Sibiu
 * folosi SIBIU_VENUE_IDS ca filtru.
 */
export const VENUE_MAP: Record<number, string> = {
  23974: "Sala Thalia",
  23975: "Astra Film Cinema",
  23978: "Cinegold 5",
  23979: "Cinegold 7",
  24460: "CineGold",
  24829: "Chimniță",
  25057: "Loteanu",           // AF Chișinău — EXCLUS din AFF Sibiu
};

/* ── Filtre AFF Sibiu ────────────────────────────────────── */

/**
 * Venue-urile din Sibiu (exclude Loteanu = Chișinău).
 * Sursa de adevăr pentru toate filtrele din aplicație.
 */
export const SIBIU_VENUE_IDS = new Set<number>([
  23974, // Sala Thalia
  23975, // Astra Film Cinema
  23978, // Cinegold 5
  23979, // Cinegold 7
  24460, // CineGold
  24829, // Chimniță
]);

/** Perioada oficială AFF 2025 */
export const FESTIVAL_START = "2025-10-17";
export const FESTIVAL_END   = "2025-10-26";

/** Returnează true dacă proiecția e la Sibiu și în intervalul festivalului */
export function isSibiuScreening(s: EvPrintScreening): boolean {
  if (!SIBIU_VENUE_IDS.has(s.venue_id)) return false;
  const date = s.time_start.slice(0, 10); // "2025-10-20"
  return date >= FESTIVAL_START && date <= FESTIVAL_END;
}

/** Returnează true dacă filmul are cel puțin o proiecție Sibiu în perioada festivalului */
export function hasSibiuScreening(f: EvFilm): boolean {
  return f.prints?.some(p => p.screenings?.some(isSibiuScreening)) ?? false;
}

/**
 * Returnează true dacă cel puțin un print al filmului are traffic completat.
 * "Print Traffic Completed" e un status la nivel de print în Eventival —
 * câmpul exact urmează să fie confirmat din debug (posibil p.traffic_completed).
 * Momentan dezactivat (returnează true) până confirmăm câmpul.
 */
export function hasTrafficCompleted(_f: EvFilm): boolean {
  // TODO: implementează după ce confirmăm câmpul din debug page
  // Opțiuni: f.tags?.includes("Print Traffic Completed")
  //           f.prints?.some(p => (p as any).traffic_completed)
  //           f.publication?.locked
  return true;
}

/**
 * Filtru complet pentru afișarea unui film în AFF Sibiu:
 * - are proiecție la Sibiu în perioada festivalului
 * - are datele complete (TBD după confirmare câmp din debug)
 */
export function isPublicFilm(f: EvFilm): boolean {
  return hasSibiuScreening(f) && hasTrafficCompleted(f);
}

/* ── Tipuri pentru props ─────────────────────────────────── */

export interface TodayFilmEntry {
  id: string;
  slug: string;
  title: string;
  time: string;          // "16:00"
  venue: string;         // "Sala Thalia"
  posterUrl: string;
  ticketsUrl?: string;
}

export interface CompetitionFilmCard {
  id: string;
  slug: string;
  title: string;
  director: string;
  country: string;
  posterUrl: string;
  year: number;
}

export interface FestivalPageData {
  todayFilms: TodayFilmEntry[];
  doctalksFilms: CompetitionFilmCard[];
  competitionRomania: CompetitionFilmCard[];
  competitionCEE: CompetitionFilmCard[];
  competitionNewVoices: CompetitionFilmCard[];
}

/* ── Helpers ─────────────────────────────────────────────── */

function filmTitle(f: EvFilm): string {
  return f.title_local || f.title_english || f.title_original;
}

function directorString(f: EvFilm): string {
  return f.relations?.directors
    ?.map(d => [d.name, d.surname].filter(Boolean).join(" "))
    .join(", ") ?? "";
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

function filmSlug(f: EvFilm): string {
  const base = filmTitle(f).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `${base}-${f.id}`;
}

function toCompetitionCard(f: EvFilm): CompetitionFilmCard {
  return {
    id:        String(f.id),
    slug:      filmSlug(f),
    title:     filmTitle(f),
    director:  directorString(f),
    country:   f.countries?.map(c => c.name).join(", ") ?? "",
    posterUrl: posterUrl(f),
    year:      f.completion_year ?? 0,
  };
}

/**
 * Prima proiecție Sibiu a unui film pe o dată specifică.
 * Excude automat Loteanu și datele din afara festivalului.
 */
function firstSibiuScreeningOnDate(
  f: EvFilm,
  date: string,
): { time: string; venue: string; ticketsUrl?: string } | null {
  for (const print of f.prints ?? []) {
    for (const s of print.screenings ?? []) {
      if (!isSibiuScreening(s)) continue;
      if (!s.time_start.startsWith(date)) continue;
      const dt = new Date(s.time_start);
      const time = dt.toLocaleTimeString("ro-RO", {
        hour: "2-digit", minute: "2-digit",
        timeZone: "Europe/Bucharest",
      });
      return {
        time,
        venue:     VENUE_MAP[s.venue_id] ?? String(s.venue_id),
        ticketsUrl: s.ticketing_url || undefined,
      };
    }
  }
  return null;
}

/**
 * Prima proiecție Sibiu a unui film (fallback când nu e ziua curentă).
 * Excude Loteanu și datele din afara festivalului.
 */
function anyFirstSibiuScreening(
  f: EvFilm,
): { time: string; venue: string; ticketsUrl?: string } | null {
  for (const print of f.prints ?? []) {
    for (const s of print.screenings ?? []) {
      if (!isSibiuScreening(s)) continue;
      const dt = new Date(s.time_start);
      const time = dt.toLocaleTimeString("ro-RO", {
        hour: "2-digit", minute: "2-digit",
        timeZone: "Europe/Bucharest",
      });
      return {
        time,
        venue:     VENUE_MAP[s.venue_id] ?? String(s.venue_id),
        ticketsUrl: s.ticketing_url || undefined,
      };
    }
  }
  return null;
}

/* ── Main data loader ────────────────────────────────────── */

export async function getFestivalPageData(): Promise<FestivalPageData> {
  // Fetch toate secțiunile în paralel
  const [allFilms, romaniaFilms, ceeFilms, newVoicesFilms, docschoolFilms] = await Promise.all([
    getFilms({ hasScreening: true, skipCustomForms: true, maxResult: 50 }),
    getFilms({ sectionIds: [SECTION_IDS.ROMANIA],    hasScreening: true, skipCustomForms: true }),
    getFilms({ sectionIds: [SECTION_IDS.EASTERN_EU], hasScreening: true, skipCustomForms: true }),
    getFilms({ sectionIds: [SECTION_IDS.NEW_VOICES], hasScreening: true, skipCustomForms: true }),
    getFilms({ sectionIds: [SECTION_IDS.DOCSCHOOL],  hasScreening: true, skipCustomForms: true, maxResult: 4 }),
  ]);

  /* "Urmează astăzi" — doar filme cu proiecție Sibiu în ziua curentă/vizibilă */
  const TODAY = "2025-10-20";
  const todayFilms: TodayFilmEntry[] = [];

  // Filtrăm filmele care au proiecție Sibiu și date complete
  const sibiuFilms = allFilms.filter(isPublicFilm);

  for (const f of sibiuFilms) {
    if (todayFilms.length >= 4) break;
    const screening = firstSibiuScreeningOnDate(f, TODAY);
    if (screening) {
      todayFilms.push({
        id:         String(f.id),
        slug:       filmSlug(f),
        title:      filmTitle(f),
        time:       screening.time,
        venue:      screening.venue,
        posterUrl:  posterUrl(f),
        ticketsUrl: screening.ticketsUrl,
      });
    }
  }

  // Fallback: primele filme Sibiu cu orice proiecție din festival
  if (todayFilms.length < 4) {
    for (const f of sibiuFilms) {
      if (todayFilms.length >= 4) break;
      if (todayFilms.find(t => t.id === String(f.id))) continue;
      const screening = anyFirstSibiuScreening(f);
      if (screening) {
        todayFilms.push({
          id:         String(f.id),
          slug:       filmSlug(f),
          title:      filmTitle(f),
          time:       screening.time,
          venue:      screening.venue,
          posterUrl:  posterUrl(f),
          ticketsUrl: screening.ticketsUrl,
        });
      }
    }
  }

  // Secțiunile competitive: doar filme cu date complete la Sibiu
  return {
    todayFilms,
    doctalksFilms:         docschoolFilms.filter(isPublicFilm).slice(0, 2).map(toCompetitionCard),
    competitionRomania:    romaniaFilms.filter(isPublicFilm).slice(0, 8).map(toCompetitionCard),
    competitionCEE:        ceeFilms.filter(isPublicFilm).slice(0, 8).map(toCompetitionCard),
    competitionNewVoices:  newVoicesFilms.filter(isPublicFilm).slice(0, 8).map(toCompetitionCard),
  };
}
