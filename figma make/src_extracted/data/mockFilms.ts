import type { NewsArticle } from "./types";

/** Mock news articles for the homepage */
export const MOCK_NEWS: NewsArticle[] = [
  {
    id: "1",
    slug: "inscrieri-2025",
    title: "S-au deschis inscrierile pentru Astra Film Festival 2025.",
    excerpt: "Festivalului International de Film Documentar Astra Film de la Sibiu a deschis sesiunea de inscrieri petru editia 2025.",
    content: "",
    imageUrl: "https://placehold.co/632x300/231F20/fff?text=News+1",
    tag: "Eticheta",
    publishedAt: "2025-03-15",
  },
  {
    id: "2",
    slug: "ana-blandiana",
    title: "Proiectie speciala de ziua poetei Ana Blandiana la Astra Film Cinema",
    excerpt: "Filmul documentar despre viata si literatura Anei Blandiana va fi proiectat la Astra Film Cinema marti, 25 martie",
    content: "",
    imageUrl: "https://placehold.co/632x300/231F20/fff?text=News+2",
    tag: "Eticheta",
    publishedAt: "2025-03-20",
  },
];

/** Mock gallery images */
export const MOCK_GALLERY = Array.from({ length: 8 }, (_, i) => ({
  id: `gallery-${i + 1}`,
  src: `https://placehold.co/304x304/231F20/fff?text=Gallery+${i + 1}`,
  alt: `Galerie foto Astra Film ${i + 1}`,
}));

/** Mock film data — used by film grids, archive lists, recommendations */
export const MOCK_FILMS = Array.from({ length: 24 }, (_, i) => ({
  slug: `film-${i + 1}`,
  title: [
    "Colectiv",
    "Acasa, bine te-am gasit",
    "Tata muta muntii",
    "Romania neimblanzita",
    "Copilul din mina",
    "Noaptea cea mai lunga",
    "Drumul spre libertate",
    "Ecouri din padure",
  ][i % 8],
  subtitle: [
    "Regia: Alexander Nanau",
    "Regia: Radu Ciorniciuc",
    "Regia: Andra Tarara",
    "Regia: Tom Barton-Humphreys",
    "Regia: Lina Vdovii",
    "Regia: Ana Dumitrescu",
    "Regia: Maria Popescu",
    "Regia: Ion Ionescu",
  ][i % 8],
  posterUrl: `https://placehold.co/301x401/D22729/fff?text=Film+${i + 1}`,
}));

/** Mock past editions for archive grid */
export const MOCK_EDITIONS = Array.from({ length: 18 }, (_, i) => ({
  year: 2024 - i,
  thumbnailUrl: undefined,
}));

/** Discover section cards for Festival LP */
export const MOCK_DISCOVER_CARDS = [
  {
    id: "1",
    title: "Documentare care schimba perspective",
    description: "Peste 200 de filme din toate colturile lumii. Povesti care conteaza, ecrane care inspira.",
    linkHref: "/festival/program",
  },
  {
    id: "2",
    title: "Sectiuni tematice noi",
    description: "Descopera temele anului: clima, identitate, tehnologie, comunitate si rezilienta.",
    linkHref: "/festival/program/thematic",
  },
  {
    id: "3",
    title: "DocTalks & Masterclass",
    description: "Conversatii cu cineasti din toata lumea. Lectii din spatele camerei.",
    linkHref: "/festival/program/doctalks",
  },
];

/** Mock screenings — used by calendar and film detail pages */
export const MOCK_SCREENINGS = Array.from({ length: 40 }, (_, i) => ({
  id: `screening-${i + 1}`,
  filmSlug: `film-${(i % 24) + 1}`,
  date: `${20 + Math.floor(i / 8)} OCT`,
  time: `${10 + (i % 5) * 2}:00`,
  venue: ["Astra Film Cinema", "Sala Thalia", "Casa de Cultura", "Astra Dome"][i % 4],
  format: "DCP",
  soldOut: i % 7 === 0,
}));