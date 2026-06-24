import { Footer } from '../components/Footer';
import { HeroCarousel } from '../components/HeroCarousel';
import { TodaySchedule } from '../components/TodaySchedule';
import { DocTalksSection } from '../components/DocTalksSection';
import { ThematicSectionCard } from '../components/ThematicSectionCard';
import { ConcertExhibitionCards } from '../components/ConcertExhibitionCards';
import { CompetitionSection } from '../components/CompetitionSection';
import { TicketsSubscriptionsSection } from '../components/TicketsSubscriptionsSection';
import { NewsSection } from '../components/NewsSection';
import { MediaGallery } from '../components/MediaGallery';
import { PartnersJurySection } from '../components/PartnersJurySection';

export function AffPage() {
  // Hero Carousel Data
  const carouselSlides = [
    {
      id: '1',
      title: 'Documentare care schimbă perspective',
      subtitle: 'Explorează realități neașteptate',
      description: 'Peste 100 de filme documentare din întreaga lume, selectate special pentru a provoca gândirea și a inspira schimbarea.',
      imageUrl: 'https://images.unsplash.com/photo-1681893206312-caf3e53dcf44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG0lMjBmZXN0aXZhbCUyMGNpbmVtYSUyMGF1ZGllbmNlfGVufDF8fHx8MTc3MzgxNzE4NHww&ixlib=rb-4.1.0&q=80&w=1080',
      ctaText: 'Vezi programul',
      ctaLink: '/program',
      tags: ['Premiere', 'Competiție'],
    },
    {
      id: '2',
      title: 'Povești care contează',
      subtitle: 'Documentare premiate internațional',
      description: 'Filmele care au cucerit festivalurile internaționale vin acum la Sibiu pentru a te inspira și a te provoca.',
      imageUrl: 'https://images.unsplash.com/photo-1769693315413-74be314eff1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG1tYWtlciUyMGNhbWVyYSUyMHByb2R1Y3Rpb258ZW58MXx8fHwxNzczODE3MTg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      ctaText: 'Descoperă filmele',
      ctaLink: '/filme',
      tags: ['Premiere'],
    },
    {
      id: '3',
      title: 'Cinematografie documentară de excepție',
      subtitle: 'O săptămână dedicată realității',
      description: 'De la biografii inspiraționale la investigații jurnalistice profunde, fiecare film îți oferă o fereastră către lumi nesuspectate.',
      imageUrl: 'https://images.unsplash.com/photo-1765188987985-6a9a0769b79b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwcHJvamVjdG9yJTIwdmludGFnZSUyMGNpbmVtYXxlbnwxfHx8fDE3NzM4MTcxODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      ctaText: 'Află mai multe',
      ctaLink: '/festival',
      tags: ['Festival'],
    },
  ];

  // Today's Schedule Data
  const todayEvents = [
    {
      id: '1',
      title: 'Lecții de zbor',
      time: '18:00',
      venue: 'Filarmonica de Stat Sibiu - Sala Thalia',
      imageUrl: 'https://images.unsplash.com/photo-1681893206312-caf3e53dcf44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG0lMjBmZXN0aXZhbCUyMGNpbmVtYSUyMGF1ZGllbmNlfGVufDF8fHx8MTc3MzgxNzE4NHww&ixlib=rb-4.1.0&q=80&w=1080',
      detailLink: '/film/1',
      hasTickets: true,
      ticketsLink: '/bilete',
    },
    {
      id: '2',
      title: 'În umbra verdictului',
      time: '20:00',
      venue: 'Cinema Astra Film',
      imageUrl: 'https://images.unsplash.com/photo-1769693315413-74be314eff1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG1tYWtlciUyMGNhbWVyYSUyMHByb2R1Y3Rpb258ZW58MXx8fHwxNzczODE3MTg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      detailLink: '/film/2',
      hasTickets: true,
      ticketsLink: '/bilete',
    },
    {
      id: '3',
      title: 'Vocea pădurii',
      time: '19:30',
      venue: 'Casa de Cultură',
      imageUrl: 'https://images.unsplash.com/photo-1765188987985-6a9a0769b79b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwcHJvamVjdG9yJTIwdmludGFnZSUyMGNpbmVtYXxlbnwxfHx8fDE3NzM4MTcxODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      detailLink: '/film/3',
      hasTickets: true,
      ticketsLink: '/bilete',
    },
    {
      id: '4',
      title: 'Generația de aur',
      time: '21:00',
      venue: 'Filarmonica de Stat Sibiu - Sala Mare',
      imageUrl: 'https://images.unsplash.com/photo-1593940256067-fb4acd831804?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjB0aGVhdGVyJTIwc2VhdHMlMjByZWR8ZW58MXx8fHwxNzczODE3MTg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      detailLink: '/film/4',
      hasTickets: true,
      ticketsLink: '/bilete',
    },
  ];

  // DocTalks Events Data
  const docTalksEvents = [
    {
      id: '1',
      title: 'DocTalk Estici în Vest',
      date: '29 OCT 2025',
      time: '18:00',
      venue: 'Filarmonica de Stat Sibiu - Sala Thalia',
      imageUrl: 'https://images.unsplash.com/photo-1759659334772-c3a05b8178e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGludGVydmlldyUyMG1pY3JvcGhvbmV8ZW58MXx8fHwxNzczODE3MTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      detailLink: '/doctalks/1',
      hasTickets: true,
      ticketsLink: '/bilete',
    },
    {
      id: '2',
      title: 'DocTalk Viitorul Educației',
      date: '30 OCT 2025',
      time: '19:00',
      venue: 'Cinema Astra Film',
      imageUrl: 'https://images.unsplash.com/photo-1760822400484-d7e9e2c6aacc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZXN0aXZhbCUyMGNyb3dkJTIwb3V0ZG9vciUyMGV2ZW50fGVufDF8fHx8MTc3MzgxNzE4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      detailLink: '/doctalks/2',
      hasTickets: true,
      ticketsLink: '/bilete',
    },
    {
      id: '3',
      title: 'DocTalk Climă și Mediu',
      date: '31 OCT 2025',
      time: '18:30',
      venue: 'Casa de Cultură',
      imageUrl: 'https://images.unsplash.com/photo-1691071666279-58adb714d0b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwZmVzdGl2YWwlMjBhd2FyZHMlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzM4MTcxODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      detailLink: '/doctalks/3',
      hasTickets: true,
      ticketsLink: '/bilete',
    },
  ];

  // Thematic Section Data
  const thematicSection = {
    title: 'Estici în Vest',
    description: 'Povești despre identitate, migrație și căutarea locului în lume.',
    imageUrl: 'https://images.unsplash.com/photo-1644390756677-3a0b2604d621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG0lMjB0aGVtYXRpYyUyMHNlY3Rpb24lMjBtaWdyYXRpb24lMjBpZGVudGl0eXxlbnwxfHx8fDE3NzM4NDU2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    link: '/sectiuni/estici-in-vest',
  };

  // Concerts Data
  const concerts = [
    {
      id: '1',
      type: 'concert' as const,
      title: 'Concert Simfonic de Gală',
      description: 'Un film și o discuție care dezvăluie privirea și viziunea din spatele poveștilor sale.',
      imageUrl: 'https://images.unsplash.com/photo-1767969457898-51d5e9cf81d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZlJTIwbXVzaWMlMjBjb25jZXJ0JTIwc3RhZ2UlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NzM4MzY0MTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      link: '/concerte/1',
    },
  ];

  // Exhibitions Data
  const exhibitions = [
    {
      id: '1',
      type: 'exhibition' as const,
      title: 'Fotografii din Lumea Documentarului',
      description: 'Un film și o discuție care dezvăluie privirea și viziunea din spatele poveștilor sale.',
      imageUrl: 'https://images.unsplash.com/photo-1723721229325-b286656e768a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwZ2FsbGVyeSUyMGNvbnRlbXBvcmFyeXxlbnwxfHx8fDE3NzM3NTk5MjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      link: '/expozitii/1',
    },
  ];

  // Competition Sections Data
  const competitions = [
    {
      id: '1',
      title: 'Competiția România',
      description: 'Documentare realizate de cineaști români — perspective personale și viziuni autentice asupra lumii de azi.',
      backgroundColor: '#d22729',
      link: '/competitie/romania',
    },
    {
      id: '2',
      title: 'DocSchool',
      description: 'Spațiu liber pentru încercări, idei și cinema în formare.',
      backgroundColor: '#a31a1c',
      link: '/competitie/docschool',
    },
    {
      id: '3',
      title: 'DocShort',
      description: 'Frânturi de realitate care să te țină pe gânduri.',
      backgroundColor: '#7c1315',
      link: '/competitie/docshort',
    },
    {
      id: '4',
      title: 'Competiția Central și Est-Europeană',
      description: 'Documentare din spațiul central și est-european — voci diverse, perspective comune și realități interconectate.',
      backgroundColor: '#ff9819',
      link: '/competitie/central-est-europeana',
    },
    {
      id: '5',
      title: 'Voci emergente ale Filmului Documentar',
      description: 'Cineaști aflați la început de drum, cu stiluri proaspete și povești care merită descoperite.',
      backgroundColor: '#1e90ff',
      link: '/competitie/voci-emergente',
    },
  ];

  // News Data
  const newsItems = [
    {
      id: '1',
      title: 'Astra Film Festival anunță selecția oficială 2025',
      description: 'Peste 100 de filme documentare din 40 de țări vor fi prezentate în cadrul celei de-a 30-a ediții.',
      imageUrl: 'https://images.unsplash.com/photo-1691071666279-58adb714d0b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwZmVzdGl2YWwlMjBtZWRpYSUyMHBob3RvcyUyMGdhbGxlcnl8ZW58MXx8fHwxNzczODQ1Njc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tag: 'PROGRAM',
      link: '/stiri/1',
    },
    {
      id: '2',
      title: 'Invitați speciali: regizorii Werner Herzog și Agnieszka Holland',
      description: 'Doi dintre cei mai importanți documentariști contemporani vor fi prezenți la festival.',
      imageUrl: 'https://images.unsplash.com/photo-1768041439749-03c792b0ebb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZXN0aXZhbCUyMGF1ZGllbmNlJTIwY3Jvd2QlMjB3YXRjaGluZ3xlbnwxfHx8fDE3NzM4NDU2NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tag: 'INVITAȚI',
      link: '/stiri/2',
    },
  ];

  // Media Gallery Data
  const mediaItems = [
    {
      id: '1',
      imageUrl: 'https://images.unsplash.com/photo-1691071666279-58adb714d0b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwZmVzdGl2YWwlMjBtZWRpYSUyMHBob3RvcyUyMGdhbGxlcnl8ZW58MXx8fHwxNzczODQ1Njc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Ceremonia de Deschidere 2024',
      link: '/media/1',
    },
    {
      id: '2',
      imageUrl: 'https://images.unsplash.com/photo-1768041439749-03c792b0ebb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZXN0aXZhbCUyMGF1ZGllbmNlJTIwY3Jvd2QlMjB3YXRjaGluZ3xlbnwxfHx8fDE3NzM4NDU2NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Publicul la Filarmonica de Stat',
      link: '/media/2',
    },
    {
      id: '3',
      imageUrl: 'https://images.unsplash.com/photo-1623556607706-2997713b0d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGNpbmVtYSUyMHByb2plY3Rpb24lMjBzY3JlZW5pbmd8ZW58MXx8fHwxNzczODQ1Njc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Proiecție în Sala Cinema',
      link: '/media/3',
    },
    {
      id: '4',
      imageUrl: 'https://images.unsplash.com/photo-1767969457898-51d5e9cf81d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZlJTIwbXVzaWMlMjBjb25jZXJ0JTIwc3RhZ2UlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NzM4MzY0MTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Concert Simfonic',
      link: '/media/4',
    },
    {
      id: '5',
      imageUrl: 'https://images.unsplash.com/photo-1723721229325-b286656e768a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwZ2FsbGVyeSUyMGNvbnRlbXBvcmFyeXxlbnwxfHx8fDE3NzM3NTk5MjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Expoziție Fotografică',
      link: '/media/5',
    },
    {
      id: '6',
      imageUrl: 'https://images.unsplash.com/photo-1644390756677-3a0b2604d621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG0lMjB0aGVtYXRpYyUyMHNlY3Rpb24lMjBtaWdyYXRpb24lMjBpZGVudGl0eXxlbnwxfHx8fDE3NzM4NDU2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Q&A cu Regizori',
      link: '/media/6',
    },
  ];

  // Partners Data
  const partners = [
    {
      id: '1',
      name: 'Ministerul Culturii',
      logoUrl: 'https://images.unsplash.com/photo-1704213684422-cd2543e560d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYW55JTIwbG9nbyUyMGJyYW5kJTIwbWluaW1hbHxlbnwxfHx8fDE3NzM4NDU2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      link: 'https://cultura.gov.ro',
    },
    {
      id: '2',
      name: 'Primăria Sibiu',
      logoUrl: 'https://images.unsplash.com/photo-1761625424632-c6adc86211d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbml6YXRpb24lMjBsb2dvJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3Mzg0NTY4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      link: 'https://primariasibiu.ro',
    },
    {
      id: '3',
      name: 'Institutul Cultural Român',
      logoUrl: 'https://images.unsplash.com/photo-1773714566755-e2fbf60f9d8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGluc3RpdHV0aW9uJTIwbG9nb3xlbnwxfHx8fDE3NzM4NDU2ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      link: 'https://icr.ro',
    },
    {
      id: '4',
      name: 'Filarmonica de Stat Sibiu',
      logoUrl: 'https://images.unsplash.com/photo-1704213684422-cd2543e560d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYW55JTIwbG9nbyUyMGJyYW5kJTIwbWluaW1hbHxlbnwxfHx8fDE3NzM4NDU2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: '5',
      name: 'Consiliul Județean Sibiu',
      logoUrl: 'https://images.unsplash.com/photo-1761625424632-c6adc86211d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbml6YXRpb24lMjBsb2dvJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3Mzg0NTY4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: '6',
      name: 'Creative Europe',
      logoUrl: 'https://images.unsplash.com/photo-1773714566755-e2fbf60f9d8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGluc3RpdHV0aW9uJTIwbG9nb3xlbnwxfHx8fDE3NzM4NDU2ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="bg-white content-stretch flex flex-col items-start w-full">
      {/* Hero Carousel */}
      <HeroCarousel slides={carouselSlides} autoPlayInterval={6000} />

      {/* Today's Schedule Section */}
      <TodaySchedule events={todayEvents} maxEvents={4} />

      {/* DocTalks Section */}
      <DocTalksSection events={docTalksEvents} maxEvents={2} />

      {/* Thematic Section Card */}
      <ThematicSectionCard 
        title={thematicSection.title}
        description={thematicSection.description}
        imageUrl={thematicSection.imageUrl}
        link={thematicSection.link}
      />

      {/* Concert Exhibition Cards */}
      <ConcertExhibitionCards concerts={concerts} exhibitions={exhibitions} />

      {/* Competition Section */}
      <CompetitionSection competitions={competitions} />

      {/* Tickets Subscriptions Section */}
      <TicketsSubscriptionsSection />

      {/* News Section */}
      <NewsSection newsItems={newsItems} />

      {/* Media Gallery */}
      <MediaGallery mediaItems={mediaItems} />

      {/* Partners/Jury Section */}
      <PartnersJurySection />

      {/* Global Footer */}
      <Footer />
    </div>
  );
}