import type { Film, Event } from "@/lib/types";

/** Mock film detail data - lookup by slug */
export function getMockFilm(slug: string): Film {
  return {
    id: slug,
    slug,
    title: "Lectii de zbor",
    director: "Elizabeth Nichols",
    year: 2024,
    duration: 84,
    country: "United States",
    synopsis:
      "Un portret al iconului cultural boem Philly Abe, un star al cinemaului underground, artista si muziciana punk No Wave, care vorbeste despre spirit contestatar, ireverenta si fragilitate.",
    posterUrl: "/images/placeholders/poster-1.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=example",
    section: "Competitia Romania",
    tags: ["Competitia Romania", "Voci emergente ale Filmului Documentar"],
    screenings: [
      {
        id: "s1",
        date: "21 OCT",
        time: "18:00",
        venue: "Astra Film Cinema",
        format: "DCP",
        soldOut: false,
      },
      {
        id: "s2",
        date: "23 OCT",
        time: "14:00",
        venue: "Sala Thalia",
        format: "DCP",
        soldOut: false,
      },
      {
        id: "s3",
        date: "25 OCT",
        time: "20:00",
        venue: "Astra Film Cinema",
        format: "DCP",
        soldOut: true,
      },
    ],
  };
}

/** Mock related films */
export function getMockRelatedFilms() {
  return Array.from({ length: 4 }, (_, i) => ({
    slug: `related-film-${i + 1}`,
    title: ["Alice On & Off", "Acasa", "Colectiv", "Tata muta muntii"][i],
    subtitle: [
      "Isabela Tent / Romania / 2024 / 86 min",
      "Radu Ciorniciuc / Romania / 2020 / 86 min",
      "Alexander Nanau / Romania / 2019 / 109 min",
      "Andra Tarara / Romania / 2021 / 78 min",
    ][i],
    posterUrl: `/images/placeholders/poster-${(i % 4) + 1}.jpg`,
  }));
}

/** Mock event data */
export function getMockEvent(slug: string): Event {
  return {
    id: slug,
    slug,
    title: "Expozitie: Lumea vazuta prin lentila documentarului",
    type: "exhibition",
    description:
      "O calatorie vizuala prin cele mai marcante momente surprinse de cineasti documentaristi din intreaga lume. Expozitia reuneste fotografii de pe platourile de filmare ale productiilor selectate la Astra Film Festival.",
    imageUrl: "/images/placeholders/hero-festival-lp.jpg",
    date: "19-26 OCT 2025",
    time: "10:00 - 20:00",
    venue: "Muzeul Astra, Sibiu",
    tags: ["Expozitie", "Fotografie"],
  };
}
