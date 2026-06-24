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
    posterUrl: "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80",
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
    posterUrl: [
      "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80",
      "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80",
      "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80",
      "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80",
    ][i % 4],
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
    imageUrl: "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80",
    date: "19-26 OCT 2025",
    time: "10:00 - 20:00",
    venue: "Muzeul Astra, Sibiu",
    tags: ["Expozitie", "Fotografie"],
  };
}
