import type { Film, Event } from "./types";

export function getMockFilm(slug: string): Film {
  return {
    id: slug,
    slug,
    title: "Lectii de zbor",
    director: "Elizabeth Nichols",
    year: 2024,
    duration: 84,
    country: "United States",
    synopsis: "Un portret al iconului cultural boem Philly Abe, un star al cinemaului underground, artista si muziciana punk No Wave.",
    posterUrl: "https://placehold.co/480x640/D22729/fff?text=Film+Poster",
    tags: ["Competitia Romania", "Voci emergente"],
    screenings: [
      { id: "s1", date: "21 OCT", time: "18:00", venue: "Astra Film Cinema", format: "DCP", soldOut: false },
      { id: "s2", date: "23 OCT", time: "14:00", venue: "Sala Thalia", format: "DCP", soldOut: false },
      { id: "s3", date: "25 OCT", time: "20:00", venue: "Astra Film Cinema", format: "DCP", soldOut: true },
    ],
  };
}

export function getMockRelatedFilms() {
  return Array.from({ length: 4 }, (_, i) => ({
    slug: `related-film-${i + 1}`,
    title: ["Alice On & Off", "Acasa", "Colectiv", "Tata muta muntii"][i],
    subtitle: ["Isabela Tent / Romania / 2024", "Radu Ciorniciuc / Romania / 2020", "Alexander Nanau / Romania / 2019", "Andra Tarara / Romania / 2021"][i],
    posterUrl: `https://placehold.co/301x401/231F20/fff?text=Film+${i + 1}`,
  }));
}

export function getMockEvent(slug: string): Event {
  return {
    id: slug, slug,
    title: "Expozitie: Lumea vazuta prin lentila documentarului",
    type: "exhibition",
    description: "O calatorie vizuala prin cele mai marcante momente surprinse de cineasti documentaristi din intreaga lume.",
    imageUrl: "https://placehold.co/1312x500/231F20/fff?text=Event",
    date: "19-26 OCT 2025", time: "10:00 - 20:00",
    venue: "Muzeul Astra, Sibiu", tags: ["Expozitie", "Fotografie"],
  };
}