/* ============================================================
   Astra Film Festival 2025 — Core Type Definitions
   ============================================================ */

/** Sub-brand within the Astra Film ecosystem */
export type Brand = "af" | "aff" | "afj";

/** Festival operational phase */
export type FestivalPhase = "prefestival" | "live";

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
  posterUrl: string;
  trailerUrl?: string;
  section?: string;
  tags: string[];
  screenings: Screening[];
}

/** Screening data structure */
export interface Screening {
  id: string;
  date: string;
  time: string;
  venue: string;
  format?: string;
  soldOut?: boolean;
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
  type: "exhibition" | "concert" | "doctalk" | "screening" | "workshop";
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
