export interface Screening {
  id: string;
  filmId: string;
  filmTitle: string;
  filmImage: string;
  director: string;
  duration: string;
  category: string;
  categoryVariant: 'red' | 'orange' | 'teal' | 'purple' | 'blue' | 'green';
  date: string; // ISO date string
  time: string;
  venue: string;
  venueShort: string;
  hasQA?: boolean;
  hasDocTalk?: boolean;
  isDocSchool?: boolean;
}

export interface Venue {
  id: string;
  name: string;
  shortName: string;
  capacity?: number;
  address?: string;
}

// Festival venues
export const venues: Venue[] = [
  { id: 'thalia', name: 'Filarmonica de Stat Sibiu - Sala Thalia', shortName: 'Thalia', capacity: 300 },
  { id: 'radu', name: 'Teatrul Radu Stanca - Sala Mare', shortName: 'Radu Stanca', capacity: 450 },
  { id: 'gong', name: 'Teatrul Gong', shortName: 'Gong', capacity: 200 },
  { id: 'cultura', name: 'Casa de Cultură', shortName: 'Casa Cultură', capacity: 150 },
  { id: 'astra', name: 'Muzeul Astra - Sala de proiecții', shortName: 'ASTRA', capacity: 100 },
];

// Mock screening schedule for festival week (Oct 21-27, 2024)
export const mockScreenings: Screening[] = [
  // Monday, Oct 21
  {
    id: 's1',
    filmId: '1',
    filmTitle: 'Alice On & Off',
    filmImage: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
    director: 'Isabel Herguera',
    duration: '85 min',
    category: 'Competiție internațională',
    categoryVariant: 'red',
    date: '2024-10-21',
    time: '18:00',
    venue: 'Filarmonica de Stat Sibiu - Sala Thalia',
    venueShort: 'Thalia',
    hasQA: true,
  },
  {
    id: 's2',
    filmId: '3',
    filmTitle: 'Four Daughters',
    filmImage: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=400&h=600&fit=crop',
    director: 'Kaouther Ben Hania',
    duration: '107 min',
    category: 'DocSchool',
    categoryVariant: 'orange',
    date: '2024-10-21',
    time: '20:00',
    venue: 'Teatrul Radu Stanca - Sala Mare',
    venueShort: 'Radu Stanca',
    isDocSchool: true,
  },
  {
    id: 's3',
    filmId: '2',
    filmTitle: 'The Eternal Memory',
    filmImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop',
    director: 'Maite Alberdi',
    duration: '84 min',
    category: 'Secțiuni tematice',
    categoryVariant: 'purple',
    date: '2024-10-21',
    time: '20:30',
    venue: 'Teatrul Gong',
    venueShort: 'Gong',
  },
  
  // Tuesday, Oct 22
  {
    id: 's4',
    filmId: '4',
    filmTitle: 'Beyond the Visible',
    filmImage: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop',
    director: 'Halina Dyrschka',
    duration: '95 min',
    category: 'Portret de autor',
    categoryVariant: 'teal',
    date: '2024-10-22',
    time: '17:00',
    venue: 'Casa de Cultură',
    venueShort: 'Casa Cultură',
  },
  {
    id: 's5',
    filmId: '1',
    filmTitle: 'Alice On & Off',
    filmImage: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
    director: 'Isabel Herguera',
    duration: '85 min',
    category: 'Competiție internațională',
    categoryVariant: 'red',
    date: '2024-10-22',
    time: '19:00',
    venue: 'Filarmonica de Stat Sibiu - Sala Thalia',
    venueShort: 'Thalia',
  },
  {
    id: 's6',
    filmId: '3',
    filmTitle: 'Four Daughters',
    filmImage: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=400&h=600&fit=crop',
    director: 'Kaouther Ben Hania',
    duration: '107 min',
    category: 'DocSchool',
    categoryVariant: 'orange',
    date: '2024-10-22',
    time: '21:00',
    venue: 'Muzeul Astra - Sala de proiecții',
    venueShort: 'ASTRA',
    isDocSchool: true,
    hasDocTalk: true,
  },
  
  // Wednesday, Oct 23
  {
    id: 's7',
    filmId: '2',
    filmTitle: 'The Eternal Memory',
    filmImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop',
    director: 'Maite Alberdi',
    duration: '84 min',
    category: 'Secțiuni tematice',
    categoryVariant: 'purple',
    date: '2024-10-23',
    time: '16:00',
    venue: 'Teatrul Gong',
    venueShort: 'Gong',
  },
  {
    id: 's8',
    filmId: '4',
    filmTitle: 'Beyond the Visible',
    filmImage: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop',
    director: 'Halina Dyrschka',
    duration: '95 min',
    category: 'Portret de autor',
    categoryVariant: 'teal',
    date: '2024-10-23',
    time: '18:30',
    venue: 'Filarmonica de Stat Sibiu - Sala Thalia',
    venueShort: 'Thalia',
    hasQA: true,
  },
  {
    id: 's9',
    filmId: '1',
    filmTitle: 'Alice On & Off',
    filmImage: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
    director: 'Isabel Herguera',
    duration: '85 min',
    category: 'Competiție internațională',
    categoryVariant: 'red',
    date: '2024-10-23',
    time: '20:00',
    venue: 'Teatrul Radu Stanca - Sala Mare',
    venueShort: 'Radu Stanca',
  },
  
  // Thursday, Oct 24
  {
    id: 's10',
    filmId: '3',
    filmTitle: 'Four Daughters',
    filmImage: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=400&h=600&fit=crop',
    director: 'Kaouther Ben Hania',
    duration: '107 min',
    category: 'DocSchool',
    categoryVariant: 'orange',
    date: '2024-10-24',
    time: '17:30',
    venue: 'Casa de Cultură',
    venueShort: 'Casa Cultură',
    isDocSchool: true,
  },
  {
    id: 's11',
    filmId: '2',
    filmTitle: 'The Eternal Memory',
    filmImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop',
    director: 'Maite Alberdi',
    duration: '84 min',
    category: 'Secțiuni tematice',
    categoryVariant: 'purple',
    date: '2024-10-24',
    time: '19:00',
    venue: 'Teatrul Gong',
    venueShort: 'Gong',
  },
  {
    id: 's12',
    filmId: '4',
    filmTitle: 'Beyond the Visible',
    filmImage: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop',
    director: 'Halina Dyrschka',
    duration: '95 min',
    category: 'Portret de autor',
    categoryVariant: 'teal',
    date: '2024-10-24',
    time: '21:00',
    venue: 'Filarmonica de Stat Sibiu - Sala Thalia',
    venueShort: 'Thalia',
  },
  
  // Friday, Oct 25
  {
    id: 's13',
    filmId: '1',
    filmTitle: 'Alice On & Off',
    filmImage: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
    director: 'Isabel Herguera',
    duration: '85 min',
    category: 'Competiție internațională',
    categoryVariant: 'red',
    date: '2024-10-25',
    time: '16:00',
    venue: 'Teatrul Radu Stanca - Sala Mare',
    venueShort: 'Radu Stanca',
  },
  {
    id: 's14',
    filmId: '3',
    filmTitle: 'Four Daughters',
    filmImage: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=400&h=600&fit=crop',
    director: 'Kaouther Ben Hania',
    duration: '107 min',
    category: 'DocSchool',
    categoryVariant: 'orange',
    date: '2024-10-25',
    time: '18:30',
    venue: 'Muzeul Astra - Sala de proiecții',
    venueShort: 'ASTRA',
    isDocSchool: true,
  },
  {
    id: 's15',
    filmId: '2',
    filmTitle: 'The Eternal Memory',
    filmImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop',
    director: 'Maite Alberdi',
    duration: '84 min',
    category: 'Secțiuni tematice',
    categoryVariant: 'purple',
    date: '2024-10-25',
    time: '20:00',
    venue: 'Filarmonica de Stat Sibiu - Sala Thalia',
    venueShort: 'Thalia',
  },
  {
    id: 's16',
    filmId: '4',
    filmTitle: 'Beyond the Visible',
    filmImage: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop',
    director: 'Halina Dyrschka',
    duration: '95 min',
    category: 'Portret de autor',
    categoryVariant: 'teal',
    date: '2024-10-25',
    time: '21:30',
    venue: 'Casa de Cultură',
    venueShort: 'Casa Cultură',
  },
  
  // Saturday, Oct 26
  {
    id: 's17',
    filmId: '1',
    filmTitle: 'Alice On & Off',
    filmImage: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
    director: 'Isabel Herguera',
    duration: '85 min',
    category: 'Competiție internațională',
    categoryVariant: 'red',
    date: '2024-10-26',
    time: '14:00',
    venue: 'Teatrul Gong',
    venueShort: 'Gong',
  },
  {
    id: 's18',
    filmId: '3',
    filmTitle: 'Four Daughters',
    filmImage: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=400&h=600&fit=crop',
    director: 'Kaouther Ben Hania',
    duration: '107 min',
    category: 'DocSchool',
    categoryVariant: 'orange',
    date: '2024-10-26',
    time: '16:30',
    venue: 'Filarmonica de Stat Sibiu - Sala Thalia',
    venueShort: 'Thalia',
    isDocSchool: true,
  },
  {
    id: 's19',
    filmId: '2',
    filmTitle: 'The Eternal Memory',
    filmImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop',
    director: 'Maite Alberdi',
    duration: '84 min',
    category: 'Secțiuni tematice',
    categoryVariant: 'purple',
    date: '2024-10-26',
    time: '19:00',
    venue: 'Teatrul Radu Stanca - Sala Mare',
    venueShort: 'Radu Stanca',
  },
  {
    id: 's20',
    filmId: '4',
    filmTitle: 'Beyond the Visible',
    filmImage: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop',
    director: 'Halina Dyrschka',
    duration: '95 min',
    category: 'Portret de autor',
    categoryVariant: 'teal',
    date: '2024-10-26',
    time: '21:00',
    venue: 'Muzeul Astra - Sala de proiecții',
    venueShort: 'ASTRA',
  },
  
  // Sunday, Oct 27 - Final day
  {
    id: 's21',
    filmId: '1',
    filmTitle: 'Alice On & Off',
    filmImage: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
    director: 'Isabel Herguera',
    duration: '85 min',
    category: 'Competiție internațională',
    categoryVariant: 'red',
    date: '2024-10-27',
    time: '18:00',
    venue: 'Filarmonica de Stat Sibiu - Sala Thalia',
    venueShort: 'Thalia',
    hasQA: true,
  },
  {
    id: 's22',
    filmId: '2',
    filmTitle: 'The Eternal Memory',
    filmImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop',
    director: 'Maite Alberdi',
    duration: '84 min',
    category: 'Secțiuni tematice',
    categoryVariant: 'purple',
    date: '2024-10-27',
    time: '20:30',
    venue: 'Teatrul Radu Stanca - Sala Mare',
    venueShort: 'Radu Stanca',
  },
];

// Helper function to get screenings by date
export function getScreeningsByDate(date: string): Screening[] {
  return mockScreenings.filter(s => s.date === date);
}

// Helper function to get unique dates
export function getFestivalDates(): string[] {
  const dates = [...new Set(mockScreenings.map(s => s.date))];
  return dates.sort();
}

// Helper function to format date
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const days = ['Duminică', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă'];
  const months = ['Ian', 'Feb', 'Mar', 'Apr', 'Mai', 'Iun', 'Iul', 'Aug', 'Sep', 'Oct', 'Noi', 'Dec'];
  
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
}

// Helper function to format short date
export function formatShortDate(dateString: string): string {
  const date = new Date(dateString);
  const days = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  return `${days[date.getDay()]} ${date.getDate()}`;
}
