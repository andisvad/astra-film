import type { NewsArticle } from "@/lib/types";

/** Mock news articles for the homepage */
export const MOCK_NEWS: NewsArticle[] = [
  {
    id: "1",
    slug: "inscrieri-2025",
    title: "S-au deschis înscrierile pentru Astra Film Festival 2025.",
    excerpt:
      "Festivalului Internațional de Film Documentar Astra Film de la Sibiu a deschis sesiunea de înscrieri petru ediția 2025.",
    content: "",
    imageUrl: "/images/placeholders/news-1.jpg",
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
    imageUrl: "/images/placeholders/news-2.jpg",
    tag: "Etichetă",
    publishedAt: "2025-03-20",
  },
];

/** Mock gallery images */
export const MOCK_GALLERY = Array.from({ length: 8 }, (_, i) => ({
  id: `gallery-${i + 1}`,
  src: `/images/placeholders/gallery-${(i % 4) + 1}.jpg`,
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
  posterUrl: `/images/placeholders/poster-${(i % 4) + 1}.jpg`,
}));

/** Mock past editions for archive */
export const MOCK_EDITIONS = Array.from({ length: 18 }, (_, i) => ({
  year: 2024 - i,
  thumbnailUrl: undefined, // Will show red background with year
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
