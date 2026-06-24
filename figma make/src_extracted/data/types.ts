src/data/types.ts
Copy
export type Brand = "af" | "aff" | "afj";
export type FestivalPhase = "prefestival" | "live";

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

export interface Screening {
  id: string;
  date: string;
  time: string;
  venue: string;
  format?: string;
  soldOut?: boolean;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  tag: string;
  publishedAt: string;
}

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

export interface CalendarEntry {
  id: string;
  title: string;
  time: string;
  venue: string;
  type: string;
  date: string;
}

export interface DayPass {
  id: string;
  name: string;
  date: string;
  price: number;
  currency: string;
  description: string;
  available: boolean;
}