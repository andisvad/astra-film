/**
 * Eventival API — Raw response types
 * Verificate pe datele reale ale ediției 2025 (astrafilmfestival)
 */

/* ── Shared ─────────────────────────────────────────────── */

export interface EvCodeName {
  code: string;
  name: string;
}

export interface EvPoster {
  normal: string;
  small: string;
  tiny: string;
}

/* ── Person (în relații) ─────────────────────────────────── */

export interface EvDirector {
  id: number;
  name: string;        // prenume
  surname: string;     // nume de familie
  gender: EvCodeName;
  emails: string[];
  phones: string[];
  directing_status: string;
  note: string;
  order: number | null;
  /** URL foto profil (opțional, apare la unii regizori) */
  profile_photo?: string;
  biography?: string;
  filmography?: string;
}

export interface EvRelatedPerson {
  as_text?: number;
  id: number;
  name: string;
  surname: string;
  gender: EvCodeName;
  company: null;
  emails: string[];
  phones: string[];
  nationality?: EvCodeName | null;
  biography?: string | null;
  filmography?: string | null;
  note?: string | null;
  order?: number | null;
  /** Tipul de contact (ex: "Production Company") */
  contact_type?: string;
  contact_type_note?: string | null;
  /** Activitate tehnică (ex: "Sound", "Cinematographer") */
  activity?: string;
}

export interface EvQandAGuest {
  id: number;
  name: string;
  relations: unknown[];
}

/* ── Venue ───────────────────────────────────────────────── */

export interface EvVenue {
  id: number;
  name: string;
  name_full: string;
  name_local: string;
  abbreviation: string;
  location_note: string;
  location_note_local: string;
  geographic_coordinates: string;
  capacity: number;
  note: string;
  photo?: string;
  company?: { id: number; name: string };
}

/* ── Section / Category ─────────────────────────────────── */

export interface EvSection {
  id: number;
  name: string;
  color?: string;       // hex, ex: "#6dbcde" — din /films/categorization
  description?: string;
  file?: string | null;
}

export interface EvCategory {
  id: number;
  name: string;
}

/* ── Screening (nested în print) ────────────────────────── */

export interface EvPrintScreening {
  id: number;
  venue_id: number;
  /** ISO 8601 cu timezone: "2025-10-23T16:00:00+02:00" */
  time_start: string;
  total_duration_minutes: number;
  screening_duration_minutes: number;
  code: string;
  print_note: string;
  type_of_screening: string;
  ticketing_url: string;
  is_custom_ticketing: boolean;
  send_to_external_ticketing: boolean;
  custom_forms: Record<string, unknown>;
  additional_info: string;
  film: { id: number; print_id: number };
  subtitles: unknown[];
  translations: unknown[];
  other_related_people: unknown[];
}

/* ── Print (copy de proiecție) ──────────────────────────── */

export interface EvPrint {
  id: number;
  name: string;
  /** Durata în secunde (3660 = 61 min) */
  runtime: number;
  format: string;
  sound: string;
  ratio: string;
  color: string;
  languages: EvCodeName[];
  subtitles: EvCodeName[];
  screenings: EvPrintScreening[];
}

/* ── Screening (din /api/screenings) ────────────────────── */

export interface EvScreening {
  id: number;
  venue_id: number;
  /** ISO 8601: "2025-10-20T16:00:00+02:00" */
  time_start: string;
  total_duration_minutes: number;
  screening_duration_minutes: number;
  code: string;
  ticketing_url: string;
  is_custom_ticketing: boolean;
  send_to_external_ticketing: boolean;
  custom_forms: Record<string, unknown>;
  additional_info: string;
  /** Film individual (undefined dacă e film_package) */
  film?: { id: number; print_id: number };
  /** Pachet de filme scurte */
  film_package?: {
    id: number;
    films: Array<{ id: number; print_id: number }>;
  };
  q_and_a?: {
    duration: number;
    presenters: EvQandAGuest[];
    guests: EvQandAGuest[];
  };
  subtitles: unknown[];
  translations: unknown[];
  other_related_people: unknown[];
}

/* ── Film ────────────────────────────────────────────────── */

export interface EvFilm {
  id: number;
  edition_specific_id: number;
  poster: EvPoster;
  custom_id: string;

  title_english: string;
  title_original: string;
  title_local: string;     // titlul în limba cerută (ro)

  languages: EvCodeName[];
  subtitle_languages: EvCodeName[];
  countries: EvCodeName[];

  genres: unknown[];
  types: string;
  types_array: string[];

  sections: EvSection[];
  categories: EvCategory[];
  tags: string[];

  /** Durata în secunde */
  runtime_seconds: number;
  length_type: string;     // "Feature", "Short", "Medium"
  premiere_type: string;   // "World Premiere", "National Premiere", etc.

  completion_year: number;
  completion_month: number;
  release_date: string;    // "2024-01-01"

  synopsis_short: string;  // EN
  synopsis_long: string;   // EN

  online_trailer_url: string;
  youtube_url: string;
  website_official_url: string;

  /** Foto director (webp) */
  profile_photo: string;

  /** Fișiere materiale: Poster, Stills, Director's Photo, etc. */
  materials_files: Array<{
    file: string;
    type: string;
    description: string;
  }>;

  materials_links: Array<{
    url: string;
    type: string;
    description: string;
  }>;

  relations: {
    directors: EvDirector[];
    producers: EvRelatedPerson[];
    writers: EvRelatedPerson[];
    people: EvRelatedPerson[];
    companies: EvRelatedPerson[];
    crew: EvRelatedPerson[];
    cast: EvRelatedPerson[];
    events: unknown[];
    films: unknown[];
  };

  /** Copii de proiecție — conțin screening-urile */
  prints: EvPrint[];

  selection_status: { id: number; name: string };

  /** Versiunile publicate (pentru site public) */
  publication: {
    locked: boolean;
    synopsis_short: string;  // RO publicat
    synopsis_long: string;   // RO publicat
    logline: string;
    online_trailer_url: string;
    directors: string;
    directors_bio: string;
    directors_filmography: string;
    [key: string]: unknown;
  };
}

/* ── Categorization response ─────────────────────────────── */

export interface EvFilmCategorization {
  categories: EvCategory[];
  ratings_and_warnings: Array<{ id: number; name: string }>;
  sections: EvSection[];
}

/* ── Film Package ────────────────────────────────────────── */

export interface EvFilmPackageFilm {
  /** ID global film */
  id: number;
  /** ID print asociat */
  print_id: number;
}

export interface EvFilmPackageScreening {
  id: number;
  venue_id: number;
  /** ISO 8601: "2025-10-20T16:00:00+02:00" */
  time_start: string;
  total_duration_minutes: number;
  screening_duration_minutes: number;
  code: string;
  ticketing_url: string;
  is_custom_ticketing: boolean;
  send_to_external_ticketing: boolean;
  custom_forms: Record<string, unknown>;
  additional_info: string;
  /** Referință înapoi la pachet + filme */
  film_package: {
    id: number;
    films: EvFilmPackageFilm[];
  };
  q_and_a?: {
    duration: number;
    presenters: Array<{ id: number; name: string; relations: unknown[] }>;
    guests:     Array<{ id: number; name: string; relations: unknown[] }>;
  };
  subtitles: unknown[];
  translations: unknown[];
  other_related_people: unknown[];
}

export interface EvFilmPackage {
  id: number;
  edition_specific_id: number;

  /** Titlul pachetului (ex. "Pachet DocSchool 1") */
  title_english: string;
  title_local?: string;
  title_original?: string;

  /** Durata totală în secunde — vine ca string din API! */
  runtime_seconds: string | number;

  sections: EvSection[];
  tags: string[];

  /** Filmele componente — atenție: sunt în film_package.films, nu films */
  film_package: {
    films: EvFilmPackageFilm[];
  };

  /** Proiecțiile pachetului — DIRECT la nivel top, nu în prints! */
  screenings: EvFilmPackageScreening[];

  materials_files: Array<{ file: string; type: string; description: string }>;
  materials_links: Array<{ url: string; type: string; description: string }>;
  custom_forms: Record<string, unknown>;
}

/* ── Events (din /api/events) ────────────────────────────── */

export interface EvEventVenue {
  id: number;
  name: string;
  note?: string;
  note_local?: string;
  company?: { id: number; name: string };
}

export interface EvEventRelatedFilm {
  id: number;
  title: string;
  /** "Introduction screening", "End screening", "Screening" etc. */
  relationship: string;
}

/**
 * Relation between two events.
 * direction="from" on event A means A is the umbrella/parent of the related event.
 * direction="to"   on event B means B is a child of some umbrella.
 */
export interface EvEventRelation {
  id: number;
  name: string;
  name_local?: string;
  /** e.g. "similar event" */
  relationship: string;
  /** "from" = this event is the umbrella; "to" = this event is the child */
  direction: "from" | "to";
}

export interface EvEventPerson {
  id: number;
  name: string;
  /** "Host", "Speaker", "Moderator" etc. */
  relationship: string;
}

export interface EvEvent {
  id: number;
  edition_specific_id: number;

  /** ISO 8601: "2025-10-20T19:33:00+02:00" */
  start: string;
  /** ISO 8601: "2025-10-20T20:33:00+02:00" */
  end: string;

  /** Venue complet (nu doar ID!) */
  venue: EvEventVenue;

  /** Titlu în limba engleză */
  name: string;
  /** Titlu localizat (română) */
  name_local: string;

  description?: string;
  description_local?: string;
  short_description?: string;
  short_description_local?: string;

  ticketing_url?: string;
  send_to_external_ticketing: boolean;

  /**
   * Tipul evenimentului — sursa de adevăr pentru identificare
   * Ex: [{ id: 3521, name: "DocTalk" }]
   */
  types: Array<{ id: number; name: string }>;

  categories: EvCategory[];
  tags: string[];

  materials_files: Array<{ file: string; type: string; description: string }>;
  materials_links: Array<{ url: string; type: string; description: string }>;

  custom_forms: Record<string, unknown>;
  confirmation_status: string;
  invitations: unknown[];

  relations: {
    /** Filme asociate evenimentului (ex. filmul dintr-un DocTalk) */
    films: EvEventRelatedFilm[];
    /** Speakeri, moderatori, invitați */
    people: EvEventPerson[];
    screenings: unknown[];
    /** Relații event↔event: direction="from" = acest event e umbrella */
    events: EvEventRelation[];
  };
}

/** ID-ul tipului DocTalk în Eventival (confirmat din API) */
export const DOCTALK_TYPE_ID = 3521;

/* ── People (Staff / Jury) ───────────────────────────────── */

export interface EvPerson {
  id: number;
  eventival_specific_id: number;
  first_name: string;
  last_name: string;
  profile_photo?: string | null;
  biography_local?: string | null;
  biography?: string | null;
  nationality?: EvCodeName | null;
  country?: EvCodeName | null;
  /** Professions (ex: [{id, name}]) */
  professions_object?: Array<{ id: number; name: string }>;
  /** Festival groups with subgroups — source of truth for role/section */
  groups: Array<{
    group: { id: number; name: string };
    subgroup: { id: number; name: string };
  }>;
  tags: string[];
  contacts: Array<{
    company?: { id: number; name: string; role?: string | null };
    emails?: Array<{ email: string }>;
  }>;
  custom_forms: Record<string, unknown>;
  relations: { films: unknown[] };
}
