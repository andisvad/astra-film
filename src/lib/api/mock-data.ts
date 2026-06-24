import type { NewsArticle, CalendarEvent, FestivalDay } from "@/lib/types";

/** Mock news articles for the homepage */
export const MOCK_NEWS: NewsArticle[] = [
  {
    id: "1",
    slug: "inscrieri-2025",
    title: "S-au deschis înscrierile pentru Astra Film Festival 2025.",
    excerpt:
      "Festivalului Internațional de Film Documentar Astra Film de la Sibiu a deschis sesiunea de înscrieri petru ediția 2025.",
    content: "",
    imageUrl: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&q=80",
    tag: "Etichetă",
    publishedAt: "2025-03-15",
  },
  {
    id: "2",
    slug: "ana-blandiana",
    title:
      "Proiecție specială de ziua poetei Ana Blandiana la Astra Film Cinema",
    excerpt:
      "Filmul documentar despre viața și literatura Anei Blandiana va fi proiectat la Astra Film Cinema marți, 25 martie",
    content: "",
    imageUrl: "https://images.unsplash.com/photo-1723723467478-eb4667116137?w=800&q=80",
    tag: "Etichetă",
    publishedAt: "2025-03-20",
  },
];

/** Mock gallery images */
export const MOCK_GALLERY = Array.from({ length: 8 }, (_, i) => ({
  id: `gallery-${i + 1}`,
  src: [
    "https://images.unsplash.com/photo-1619229666372-3c26c399a4cb?w=800&q=80",
    "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=800&q=80",
    "https://images.unsplash.com/photo-1607872863060-fb85bd7229c4?w=800&q=80",
    "https://images.unsplash.com/photo-1596040078821-9b5f50e71ea5?w=800&q=80",
  ][i % 4],
  alt: `Galerie foto Astra Film ${i + 1}`,
}));

/** Mock film data */
export const MOCK_FILMS = Array.from({ length: 24 }, (_, i) => ({
  slug: `film-${i + 1}`,
  title: [
    "Colectiv",
    "Acasă, bine te-am găsit",
    "Tata mută munții",
    "România neîmblânzită",
    "Copilul din mină",
    "Noaptea cea mai lungă",
    "Drumul spre libertate",
    "Ecouri din pădure",
  ][i % 8],
  subtitle: [
    "Regia: Alexander Nanau",
    "Regia: Radu Ciorniciuc",
    "Regia: Andra Tarara",
    "Regia: Tom Barton-Humphreys",
    "Regia: Lina Vdovîi",
    "Regia: Ana Dumitrescu",
    "Regia: Maria Popescu",
    "Regia: Ion Ionescu",
  ][i % 8],
  posterUrl: [
    "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80",
    "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80",
    "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80",
    "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80",
  ][i % 4],
}));

/** Mock past editions for archive */
export const MOCK_EDITIONS = Array.from({ length: 18 }, (_, i) => ({
  year: 2024 - i,
  thumbnailUrl: undefined, // Will show red background with year
}));

/* ──────────────────────────────────────────────────────────────
   PROGRAM / CALENDAR
────────────────────────────────────────────────────────────── */

export const FESTIVAL_DAYS: FestivalDay[] = [
  { day: "19", label: "19 OCT", weekday: "Dum" },
  { day: "20", label: "20 OCT", weekday: "Lun" },
  { day: "21", label: "21 OCT", weekday: "Mar" },
  { day: "22", label: "22 OCT", weekday: "Mie" },
  { day: "23", label: "23 OCT", weekday: "Joi" },
  { day: "24", label: "24 OCT", weekday: "Vin" },
  { day: "25", label: "25 OCT", weekday: "Sâm" },
  { day: "26", label: "26 OCT", weekday: "Dum" },
];

export const FESTIVAL_VENUES = [
  "Astra Film Cinema",
  "Filarmonica - Sala Thalia",
  "Astra Dome",
  "Promenada Mall - Cinegold 5",
  "Promenada Mall - Cinegold 7",
  "Filarmonica - Chimniță",
  "Forumul German - Sala Oglinzilor",
];

export const PROGRAM_SECTIONS = [
  { label: "Voci emergente",      color: "#FF9819", textColor: "#231F20" },
  { label: "Competiția România",  color: "#D22729", textColor: "#FFFFFF" },
  { label: "Competiția CEE",      color: "#1E90FF", textColor: "#FFFFFF" },
  { label: "DocTalks",            color: "#231F20", textColor: "#FFFFFF" },
  { label: "DocSchool",           color: "#A31A1C", textColor: "#FFFFFF" },
  { label: "DocShort",            color: "#565252", textColor: "#FFFFFF" },
  { label: "Secțiuni tematice",   color: "#D22729", textColor: "#FFFFFF" },
];

// Helper — parse "HH:MM" → minutes since midnight
function toMin(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RAW_EVENTS: any[] = [
  // Day 19
  { slug: "film-1", title: "Colectiv",                  director: "Alexander Nanau",  country: "România",  day: "19", startTime: "10:00", endTime: "12:00", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },
  { slug: "film-2", title: "Acasă, bine te-am găsit",   director: "Radu Ciorniciuc",  country: "România",  day: "19", startTime: "10:30", endTime: "12:00", venue: "Filarmonica - Sala Thalia",  posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },
  { slug: "film-3", title: "Tata mută munții",           director: "Andra Tarara",     country: "România",  day: "19", startTime: "14:00", endTime: "15:30", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80", section: "Voci emergente",      sectionColor: "#FF9819" },
  { slug: "film-4", title: "România neîmblânzită",       director: "Tom Barton",       country: "România",  day: "19", startTime: "14:30", endTime: "16:00", venue: "Promenada Mall - Cinegold 5",                 posterUrl: "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80", section: "Voci emergente",      sectionColor: "#FF9819" },
  { slug: "film-5", title: "Copilul din mină",           director: "Lina Vdovîi",      country: "Moldova",  day: "19", startTime: "17:00", endTime: "18:30", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția Central și Est-Europeană", sectionColor: "#1E90FF" },
  { slug: "film-6", title: "Noaptea cea mai lungă",      director: "Ana Dumitrescu",   country: "România",  day: "19", startTime: "17:00", endTime: "18:45", venue: "Filarmonica - Chimniță",     posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "DocSchool",           sectionColor: "#A31A1C" },
  { slug: "film-7", title: "Drumul spre libertate",      director: "Maria Popescu",    country: "Polonia",  day: "19", startTime: "20:00", endTime: "22:00", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80", section: "DocShort",            sectionColor: "#565252" },
  { slug: "film-8", title: "Ecouri din pădure",          director: "Ion Ionescu",      country: "România",  day: "19", startTime: "20:30", endTime: "22:00", venue: "Forumul German - Sala Oglinzilor",             posterUrl: "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80", section: "Competiția Central și Est-Europeană", sectionColor: "#1E90FF" },

  // Day 20
  { slug: "film-1", title: "Colectiv",                  director: "Alexander Nanau",  country: "România",  day: "20", startTime: "11:00", endTime: "13:00", venue: "Promenada Mall - Cinegold 7",                 posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },
  { slug: "film-3", title: "Tata mută munții",           director: "Andra Tarara",     country: "România",  day: "20", startTime: "11:00", endTime: "12:30", venue: "Astra Dome",                 posterUrl: "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80", section: "Voci emergente",      sectionColor: "#FF9819" },
  { slug: "film-5", title: "Copilul din mină",           director: "Lina Vdovîi",      country: "Moldova",  day: "20", startTime: "14:00", endTime: "15:30", venue: "Filarmonica - Sala Thalia",  posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția Central și Est-Europeană", sectionColor: "#1E90FF" },
  { slug: "film-9", title: "Pădure de munte",            director: "Sorin Mitu",       country: "România",  day: "20", startTime: "14:30", endTime: "16:00", venue: "Promenada Mall - Cinegold 5",                 posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "DocTalks",            sectionColor: "#231F20" },
  { slug: "film-2", title: "Acasă, bine te-am găsit",   director: "Radu Ciorniciuc",  country: "România",  day: "20", startTime: "16:00", endTime: "17:30", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },
  { slug: "film-7", title: "Drumul spre libertate",      director: "Maria Popescu",    country: "Polonia",  day: "20", startTime: "19:00", endTime: "21:00", venue: "Forumul German - Sala Oglinzilor",             posterUrl: "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80", section: "DocShort",            sectionColor: "#565252" },
  { slug: "film-4", title: "România neîmblânzită",       director: "Tom Barton",       country: "România",  day: "20", startTime: "21:00", endTime: "22:30", venue: "Filarmonica - Chimniță",     posterUrl: "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80", section: "Voci emergente",      sectionColor: "#FF9819" },

  // Day 21
  { slug: "film-8", title: "Ecouri din pădure",          director: "Ion Ionescu",      country: "România",  day: "21", startTime: "10:00", endTime: "11:30", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80", section: "Competiția Central și Est-Europeană", sectionColor: "#1E90FF" },
  { slug: "film-6", title: "Noaptea cea mai lungă",      director: "Ana Dumitrescu",   country: "România",  day: "21", startTime: "10:00", endTime: "11:45", venue: "Promenada Mall - Cinegold 5",                 posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "DocSchool",           sectionColor: "#A31A1C" },
  { slug: "film-3", title: "Tata mută munții",           director: "Andra Tarara",     country: "România",  day: "21", startTime: "13:00", endTime: "14:30", venue: "Filarmonica - Sala Thalia",  posterUrl: "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80", section: "Voci emergente",      sectionColor: "#FF9819" },
  { slug: "film-1", title: "Colectiv",                  director: "Alexander Nanau",  country: "România",  day: "21", startTime: "15:00", endTime: "17:00", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },
  { slug: "film-9", title: "Pădure de munte",            director: "Sorin Mitu",       country: "România",  day: "21", startTime: "16:00", endTime: "17:30", venue: "Astra Dome",                 posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "DocTalks",            sectionColor: "#231F20" },
  { slug: "film-7", title: "Drumul spre libertate",      director: "Maria Popescu",    country: "Polonia",  day: "21", startTime: "20:00", endTime: "22:00", venue: "Promenada Mall - Cinegold 7",                 posterUrl: "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80", section: "DocShort",            sectionColor: "#565252" },

  // Day 22
  { slug: "film-2", title: "Acasă, bine te-am găsit",   director: "Radu Ciorniciuc",  country: "România",  day: "22", startTime: "11:00", endTime: "12:30", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },
  { slug: "film-5", title: "Copilul din mină",           director: "Lina Vdovîi",      country: "Moldova",  day: "22", startTime: "11:30", endTime: "13:00", venue: "Promenada Mall - Cinegold 5",                 posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția Central și Est-Europeană", sectionColor: "#1E90FF" },
  { slug: "film-4", title: "România neîmblânzită",       director: "Tom Barton",       country: "România",  day: "22", startTime: "14:00", endTime: "15:30", venue: "Forumul German - Sala Oglinzilor",             posterUrl: "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80", section: "Voci emergente",      sectionColor: "#FF9819" },
  { slug: "film-8", title: "Ecouri din pădure",          director: "Ion Ionescu",      country: "România",  day: "22", startTime: "17:00", endTime: "18:30", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80", section: "Competiția Central și Est-Europeană", sectionColor: "#1E90FF" },
  { slug: "film-6", title: "Noaptea cea mai lungă",      director: "Ana Dumitrescu",   country: "România",  day: "22", startTime: "20:00", endTime: "21:45", venue: "Filarmonica - Chimniță",     posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "DocSchool",           sectionColor: "#A31A1C" },

  // Day 23
  { slug: "film-1", title: "Colectiv",                  director: "Alexander Nanau",  country: "România",  day: "23", startTime: "10:00", endTime: "12:00", venue: "Filarmonica - Sala Thalia",  posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },
  { slug: "film-9", title: "Pădure de munte",            director: "Sorin Mitu",       country: "România",  day: "23", startTime: "10:00", endTime: "11:30", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "DocTalks",            sectionColor: "#231F20" },
  { slug: "film-3", title: "Tata mută munții",           director: "Andra Tarara",     country: "România",  day: "23", startTime: "13:30", endTime: "15:00", venue: "Promenada Mall - Cinegold 7",                 posterUrl: "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80", section: "Voci emergente",      sectionColor: "#FF9819" },
  { slug: "film-7", title: "Drumul spre libertate",      director: "Maria Popescu",    country: "Polonia",  day: "23", startTime: "15:00", endTime: "17:00", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80", section: "DocShort",            sectionColor: "#565252" },
  { slug: "film-2", title: "Acasă, bine te-am găsit",   director: "Radu Ciorniciuc",  country: "România",  day: "23", startTime: "19:00", endTime: "20:30", venue: "Astra Dome",                 posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },

  // Day 24
  { slug: "film-5", title: "Copilul din mină",           director: "Lina Vdovîi",      country: "Moldova",  day: "24", startTime: "11:00", endTime: "12:30", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția Central și Est-Europeană", sectionColor: "#1E90FF" },
  { slug: "film-8", title: "Ecouri din pădure",          director: "Ion Ionescu",      country: "România",  day: "24", startTime: "11:30", endTime: "13:00", venue: "Promenada Mall - Cinegold 5",                 posterUrl: "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80", section: "Competiția Central și Est-Europeană", sectionColor: "#1E90FF" },
  { slug: "film-4", title: "România neîmblânzită",       director: "Tom Barton",       country: "România",  day: "24", startTime: "14:00", endTime: "15:30", venue: "Filarmonica - Sala Thalia",  posterUrl: "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80", section: "Voci emergente",      sectionColor: "#FF9819" },
  { slug: "film-6", title: "Noaptea cea mai lungă",      director: "Ana Dumitrescu",   country: "România",  day: "24", startTime: "17:00", endTime: "18:45", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "DocSchool",           sectionColor: "#A31A1C" },
  { slug: "film-1", title: "Colectiv",                  director: "Alexander Nanau",  country: "România",  day: "24", startTime: "20:00", endTime: "22:00", venue: "Forumul German - Sala Oglinzilor",             posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },

  // Day 25
  { slug: "film-9", title: "Pădure de munte",            director: "Sorin Mitu",       country: "România",  day: "25", startTime: "10:00", endTime: "11:30", venue: "Promenada Mall - Cinegold 7",                 posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "DocTalks",            sectionColor: "#231F20" },
  { slug: "film-3", title: "Tata mută munții",           director: "Andra Tarara",     country: "România",  day: "25", startTime: "12:00", endTime: "13:30", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80", section: "Voci emergente",      sectionColor: "#FF9819" },
  { slug: "film-7", title: "Drumul spre libertate",      director: "Maria Popescu",    country: "Polonia",  day: "25", startTime: "14:00", endTime: "16:00", venue: "Filarmonica - Chimniță",     posterUrl: "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80", section: "DocShort",            sectionColor: "#565252" },
  { slug: "film-2", title: "Acasă, bine te-am găsit",   director: "Radu Ciorniciuc",  country: "România",  day: "25", startTime: "16:30", endTime: "18:00", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },
  { slug: "film-5", title: "Copilul din mină",           director: "Lina Vdovîi",      country: "Moldova",  day: "25", startTime: "19:30", endTime: "21:00", venue: "Promenada Mall - Cinegold 5",                 posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția Central și Est-Europeană", sectionColor: "#1E90FF" },

  // Day 26
  { slug: "film-8", title: "Ecouri din pădure",          director: "Ion Ionescu",      country: "România",  day: "26", startTime: "11:00", endTime: "12:30", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80", section: "Competiția Central și Est-Europeană", sectionColor: "#1E90FF" },
  { slug: "film-4", title: "România neîmblânzită",       director: "Tom Barton",       country: "România",  day: "26", startTime: "13:00", endTime: "14:30", venue: "Forumul German - Sala Oglinzilor",             posterUrl: "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80", section: "Voci emergente",      sectionColor: "#FF9819" },
  { slug: "film-6", title: "Noaptea cea mai lungă",      director: "Ana Dumitrescu",   country: "România",  day: "26", startTime: "15:00", endTime: "16:45", venue: "Filarmonica - Sala Thalia",  posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "DocSchool",           sectionColor: "#A31A1C" },
  { slug: "film-1", title: "Colectiv",                  director: "Alexander Nanau",  country: "România",  day: "26", startTime: "18:00", endTime: "20:00", venue: "Astra Film Cinema",          posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80", section: "Competiția România",  sectionColor: "#D22729" },
  { slug: "film-9", title: "Pădure de munte",            director: "Sorin Mitu",       country: "România",  day: "26", startTime: "20:30", endTime: "22:00", venue: "Promenada Mall - Cinegold 7",                 posterUrl: "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80", section: "DocTalks",            sectionColor: "#231F20" },
];

export const MOCK_CALENDAR_EVENTS: CalendarEvent[] = RAW_EVENTS.map((e, i) => ({
  eventType: "film" as const,
  ...e,
  id: `event-${i}`,
  duration: toMin(e.endTime) - toMin(e.startTime),
}));

/** Discover section cards for Festival LP */
export const MOCK_DISCOVER_CARDS = [
  {
    id: "1",
    title: "Documentare care schimbă perspective",
    description:
      "Peste 200 de filme din toate colțurile lumii. Povești care contează, ecrane care inspiră.",
    linkHref: "/festival/program",
  },
  {
    id: "2",
    title: "Secțiuni tematice noi",
    description:
      "Descoperă temele anului: climă, identitate, tehnologie, comunit și reziliență.",
    linkHref: "/festival/program/thematic",
  },
  {
    id: "3",
    title: "DocTalks & Masterclass",
    description: "Conversații cu cineaști din toată lumea. Lecții din spatele camerei.",
    linkHref: "/festival/program/doctalks",
  },
];
