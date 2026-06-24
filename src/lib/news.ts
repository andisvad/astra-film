/**
 * News data — static for now.
 * Replace with CMS/API calls when a headless CMS is integrated.
 */

import type { NewsArticle } from "@/lib/types";

const NEWS_DATA: NewsArticle[] = [
  {
    id: "1",
    slug: "inscrieri-astra-film-2025",
    title: "S-au deschis înscrierile pentru Astra Film Festival 2025.",
    excerpt:
      "Festivalul Internațional de Film Documentar Astra Film de la Sibiu a deschis sesiunea de înscrieri pentru ediția 2025.",
    content: `
      <h2>S-au deschis înscrierile pentru Astra Film Festival 2025</h2>
      <p>Festivalul Internațional de Film Documentar Astra Film de la Sibiu a deschis sesiunea de înscrieri pentru ediția a 32-a, care va avea loc în perioada 19–26 octombrie 2025.</p>
      <p>Cineaști din întreaga lume sunt invitați să înscrie producții documentare realizate după 1 ianuarie 2024. Festivalul acceptă înscrierea filmelor de lungmetraj, scurtmetraj și animație documentară.</p>
      <h2>Secțiuni competitive</h2>
      <p>Ediția din acest an include cinci secțiuni competitive principale: Competiția România, Competiția Central și Est-Europeană, Voci Emergente ale Filmului Documentar, DocShort și DocSchool.</p>
      <blockquote>Astra Film Festival este unul dintre cele mai importante festivaluri de film documentar din Europa de Est, aducând anual la Sibiu cele mai valoroase producții ale genului.</blockquote>
      <p>Înscrierile se pot face exclusiv prin platforma Eventival până pe 15 mai 2025. Taxa de înscriere este de 30 EUR pentru lungmetraje și 20 EUR pentru scurtmetraje.</p>
      <h2>Concluzie</h2>
      <p>Astra Film Festival 2025 promite să fie o ediție specială, cu o selecție diversă de producții documentare din întreaga lume și o serie de evenimente conexe dedicate publicului și profesioniștilor din industrie.</p>
    `,
    imageUrl: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&q=80",
    tag: "Festival",
    publishedAt: "2025-01-12",
  },
  {
    id: "2",
    slug: "proiectie-ana-blandiana",
    title: "Proiecție specială de ziua poetei Ana Blandiana la Astra Film Cinema",
    excerpt:
      `Filmul documentar despre viața și literatura Anei Blandiana, „Între tăcere și păcat”, de Diana Nicolae, va fi proiectat la Astra Film Cinema marți, 25 martie.`,
    content: `
      <h2>Un eveniment dedicat uneia dintre cele mai importante voci ale literaturii române</h2>
      <p>Cu ocazia zilei de naștere a poetei Ana Blandiana, Astra Film Cinema organizează o proiecție specială a documentarului „Între tăcere și păcat", semnat de regizoarea Diana Nicolae.</p>
      <p>Filmul explorează viața și opera Anei Blandiana, una dintre cele mai importante voci ale poeziei românești contemporane, cunoscute atât pentru creația literară cât și pentru implicarea civică.</p>
      <h2>Despre film</h2>
      <p>„Între tăcere și păcat" este un documentar intimist care urmărește poetesa în locurile care au marcat-o — Cluj-Napoca, unde a copilărit, și Bălcești, locul retragerii sale. Regizoarea Diana Nicolae a realizat filmul de-a lungul mai multor ani, reușind să surprindă o portretizare profundă și nuanțată.</p>
      <blockquote>„Ana Blandiana este vocea care a transformat tăcerea în rezistență și cuvântul în act de curaj." — Diana Nicolae, regizoare</blockquote>
      <p>Proiecția va fi urmată de o discuție cu regizoarea Diana Nicolae și va include și un scurt moment poetic dedicat operei Anei Blandiana.</p>
      <h2>Detalii practice</h2>
      <p>Proiecția are loc marți, 25 martie 2025, ora 19:00, la Astra Film Cinema din Sibiu. Intrarea este liberă în limita locurilor disponibile.</p>
    `,
    imageUrl: "https://images.unsplash.com/photo-1723723467478-eb4667116137?w=800&q=80",
    tag: "Proiecție specială",
    publishedAt: "2025-01-12",
  },
  {
    id: "3",
    slug: "parteneri-astra-film-2025",
    title: "Astra Film Festival anunță partenerii principali pentru ediția 2025",
    excerpt:
      "Festivalul a semnat acorduri de parteneriat cu instituții culturale și media de prim rang pentru ediția din octombrie 2025.",
    content: `
      <h2>Parteneriate strategice pentru cea de-a 32-a ediție</h2>
      <p>Astra Film Festival 2025 anunță o serie de parteneriate strategice care vor contribui la consolidarea poziției festivalului ca eveniment de referință în peisajul cultural european.</p>
      <p>Printre partenerii principali se numără instituții de cultură, televiziuni publice și private, platforme de streaming și organizații internaționale cu activitate în domeniul cinematografiei documentare.</p>
      <h2>Concluzie</h2>
      <p>Aceste parteneriate reflectă încrederea pe care comunitatea culturală și media o acordă Astra Film Festival și contribuie la amplificarea impactului festivalului atât la nivel național cât și internațional.</p>
    `,
    imageUrl: "https://images.unsplash.com/photo-1619229666372-3c26c399a4cb?w=800&q=80",
    tag: "Parteneri",
    publishedAt: "2025-01-12",
  },
  {
    id: "4",
    slug: "selectia-oficiala-2025",
    title: "Prima parte a selecției oficiale Astra Film Festival 2025",
    excerpt:
      "Au fost anunțate primele 20 de filme din selecția oficială a celei de-a 32-a ediții a festivalului.",
    content: `
      <h2>Selecția oficială — prima tranșă</h2>
      <p>Comitetul de selecție al Astra Film Festival a anunțat primele 20 de titluri incluse în selecția oficială a ediției 2025. Filmele provin din 15 țări și acoperă o gamă diversă de teme și stiluri documentare.</p>
      <p>Selecția reflectă angajamentul festivalului față de diversitate cinematografică și reprezentarea echilibrată a vocilor din întreaga lume.</p>
      <h2>Concluzie</h2>
      <p>Selecția completă va fi anunțată la finalul lunii septembrie 2025. Festivalul va include proiecții în competiție, secțiuni speciale și proiecții extraconcurs.</p>
    `,
    imageUrl: "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=800&q=80",
    tag: "Selecție",
    publishedAt: "2025-01-12",
  },
  {
    id: "5",
    slug: "invitat-special-2025",
    title: "Invitat special la Astra Film Festival 2025: regizor internațional premiat",
    excerpt:
      "Astra Film Festival anunță prezența unui regizor internațional premiat la marile festivaluri, care va susține un masterclass.",
    content: `
      <h2>Masterclass și retrospectivă</h2>
      <p>Astra Film Festival 2025 va găzdui un masterclass susținut de unul dintre cei mai importanți regizori de film documentar ai momentului, laureat al marilor festivaluri internaționale.</p>
      <p>Pe lângă masterclass, festivalul va prezenta o retrospectivă a operei sale, cu proiecții zilnice pe parcursul întregii săptămâni de festival.</p>
      <h2>Concluzie</h2>
      <p>Detalii complete despre identitatea invitatului special vor fi anunțate în luna septembrie 2025. Masterclass-ul va fi deschis publicului larg, cu acreditare gratuită.</p>
    `,
    imageUrl: "https://images.unsplash.com/photo-1607872863060-fb85bd7229c4?w=800&q=80",
    tag: "Invitați",
    publishedAt: "2025-01-12",
  },
  {
    id: "6",
    slug: "program-docstudent-hub",
    title: "DocStudentHub — programul dedicat studenților la film revine în 2025",
    excerpt:
      "Programul dedicat tinerilor cinești documentariști se extinde cu noi workshop-uri și sesiuni de pitching.",
    content: `
      <h2>DocStudentHub — ediția 2025</h2>
      <p>DocStudentHub, programul Astra Film Festival dedicat studenților la film și tinerilor documentariști, revine în 2025 cu un format extins și o serie de noi activități.</p>
      <p>Programul include workshop-uri practice, sesiuni de pitching în fața unor producători și distribuitori internaționali, proiecții urmate de discuții și oportunități de networking.</p>
      <h2>Concluzie</h2>
      <p>Înscrierile pentru DocStudentHub 2025 se deschid în luna august. Locurile sunt limitate, participarea este gratuită pentru studenții înmatriculați în programe de film și media.</p>
    `,
    imageUrl: "https://images.unsplash.com/photo-1596040078821-9b5f50e71ea5?w=800&q=80",
    tag: "DocStudentHub",
    publishedAt: "2025-01-12",
  },
];

export function getNewsArticles(): NewsArticle[] {
  return NEWS_DATA;
}

export function getNewsArticleBySlug(slug: string): NewsArticle | undefined {
  return NEWS_DATA.find(a => a.slug === slug);
}

export function getRelatedNews(currentSlug: string, count = 3): NewsArticle[] {
  return NEWS_DATA.filter(a => a.slug !== currentSlug).slice(0, count);
}
