/* ============================================================
   Astra Film Festival 2025 — Core Type Definitions
   ============================================================ */

/** Sub-brand within the Astra Film ecosystem */
export type Brand = "af" | "aff" | "afj";

/** Festival operational phase */
export type FestivalPhase = "prefestival" | "live" | "postfestival";

/** Brand color mapping */
export const BRAND_COLORS: Record<Brand, string> = {
  af: "#231F20",
  aff: "#D22729",
  afj: "#FF9819",
};

/** Navigation variant identifiers matching Figma component variants */
export type NavbarVariant =
  | "af-v0" | "af-v1" | "af-v2"
  | "aff-v0" | "aff-v1" | "aff-v2"
  | "afj-v0" | "afj-v1" | "afj-v2";

/** Button visual variants */
export type ButtonVariant = "primary" | "secondary" | "outline" | "text" | "ghost";

/** Button sizes */
export type ButtonSize = "sm" | "md" | "lg";

/** Festival day descriptor */
export interface FestivalDay {
  day: string;      // "19"
  label: string;    // "19 OCT"
  weekday: string;  // "Dum"
}

/**
 * A child entry nested inside a compound CalendarEvent.
 * Used for:
 *  - The film screening inside a DocTalk card (Introduction/End screening)
 *  - Sub-events inside an umbrella (e.g. DocTalk inside Opening Gala)
 *  - The talk/panel segment of a DocTalk
 */
export interface CalendarChildEvent {
  id: string;
  /** "film" = linked film screening; "event" = sub-event or talk panel */
  eventType: "film" | "event";
  slug: string;
  title: string;
  startTime: string;
  endTime: string;
  duration: number; // minutes
  /** Film metadata */
  director?: string;
  country?: string;
  year?: number;
  /** Talk/panel metadata */
  speakers?: Array<{ name: string; role: string }>;
  section?: string;
  sectionColor?: string;
}

/** Calendar event (screening or programme event) */
export interface CalendarEvent {
  id: string;
  /** Tipul de intrare în calendar */
  eventType: "film" | "package" | "event";
  slug: string;
  title: string;
  director?: string;
  country?: string;
  day: string;       // "19" … "26"
  startTime: string; // "10:00"
  endTime: string;   // "12:00"
  venue: string;
  posterUrl: string;
  section: string;
  sectionColor: string;
  duration: number;  // minutes
  ticketsUrl?: string;
  /** Doar pentru eventType="package": slugurile filmelor componente */
  packageFilmIds?: number[];
  /** Doar pentru eventType="event": slug-ul filmului asociat (DocTalk) */
  associatedFilmSlug?: string;
  /**
   * Compound event children (DocTalk film + panel, or umbrella sub-events).
   * When present the card renders as a grouped/nested entry.
   */
  children?: CalendarChildEvent[];
  /**
   * Extra type badges for compound events.
   * e.g. Opening Gala umbrella gets a "DocTalks" badge from its child events.
   */
  extraBadges?: Array<{ name: string; color: string }>;
  /**
   * URL corectă pentru pagina de detaliu a evenimentului.
   * Calculat la fetch time în data.ts — evită logica de routing duplicată în UI.
   * Ex: "/festival/program/doctalks/doctalk-50257"
   */
  detailHref?: string;
}

/** Film data structure */
export interface Film {
  id: string;
  slug: string;
  title: string;
  director: string;
  year: number;
  duration: number;
  country: string;
  synopsis: string;
  /** Synopsis scurt — apare în header (MovieTitleSection) */
  synopsisShort?: string;
  posterUrl: string;
  trailerUrl?: string;
  section?: string;
  /** All sections this film belongs to, with display color and Eventival ID */
  filmSections?: Array<{ id: number; name: string; color: string; slug: string }>;
  tags: string[];
  screenings: Screening[];
  /** Metadata suplimentar pentru pagina de detaliu */
  producers?: string;
  productionCompany?: string;
  editor?: string;
  sound?: string;
  cinematography?: string;
  pressKitUrl?: string;
}

/** Screening data structure */
export interface Screening {
  id: string;
  date: string;
  time: string;
  endTime?: string;
  venue: string;
  format?: string;
  soldOut?: boolean;
  /** URL cumpărare bilete (din Eventival) */
  ticketsUrl?: string;
  /** URL rezervare loc (opțional) */
  reserveUrl?: string;
  /** Prezentatori Q&A */
  presenters?: string[];
  /** Invitați Q&A */
  guests?: string[];
}

/** News article */
export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  tag: string;
  publishedAt: string;
  author?: string;
}

/** Event (exhibition, concert, etc.) */
export interface Event {
  id: string;
  slug: string;
  title: string;
  type: "exhibition" | "concert" | "doctalk" | "screening" | "workshop" | "gala";
  description: string;
  imageUrl: string;
  date: string;
  time: string;
  venue: string;
  tags: string[];
}

/** Team member */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  bio?: string;
}

/** Calendar event entry */
export interface CalendarEntry {
  id: string;
  filmId?: string;
  eventId?: string;
  title: string;
  time: string;
  endTime: string;
  venue: string;
  type: string;
  date: string;
}

/** Past festival edition */
export interface Edition {
  year: number;
  slug: string;
  thumbnailUrl: string;
  filmCount: number;
}

/** Ticket / Day pass */
export interface DayPass {
  id: string;
  name: string;
  date: string;
  price: number;
  currency: string;
  description: string;
  available: boolean;
  variant: number;
}
