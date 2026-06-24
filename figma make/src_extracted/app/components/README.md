# Astra Film Festival - Reusable Components

This directory contains all reusable React components for the Astra Film Festival website. These components are designed to replace the Figma imports and create a maintainable, scalable codebase.

## 🎨 Design System

- **Primary Red**: `#C9302C`
- **Primary Orange**: `#F39200`
- **Font**: Barlow Condensed
- **Categories Colors**:
  - Red: Competitive sections
  - Orange: DocSchool, Film Junior
  - Teal: Exhibitions, Author Portraits
  - Purple: Concerts, Thematic sections
  - Blue: DocTalks
  - Green: Nature/Environment sections

## 📦 Available Components

### Layout Components

#### `PageLayout`
Main layout wrapper with header, footer, newsletter, and donation sections.

```tsx
import { PageLayout } from '@/app/components';

<PageLayout showNewsletter={true} showDonation={true} maxWidth="container">
  {children}
</PageLayout>
```

**Props:**
- `children`: ReactNode - Page content
- `showNewsletter?`: boolean - Show newsletter section (default: true)
- `showDonation?`: boolean - Show donation section (default: true)
- `maxWidth?`: 'full' | 'container' - Content width (default: 'container')

---

#### `Header`
Main navigation header with logo and menu.

```tsx
import { Header } from '@/app/components';

<Header />
```

Auto-detects active route and highlights navigation items.

---

#### `Footer`
Site footer with logo, navigation links, and social media.

```tsx
import { Footer } from '@/app/components';

<Footer />
```

---

### Hero & Headers

#### `PageHero`
Hero section for page headers with optional image and category badge.

```tsx
import { PageHero } from '@/app/components';

<PageHero
  title="Sezonierii - Expoziție"
  subtitle="Expoziții"
  description="O expoziție de fotografie documentară..."
  image="https://..."
  category="Expoziții"
  categoryVariant="teal"
  overlay={true}
/>
```

**Props:**
- `title`: string - Main heading
- `subtitle?`: string - Small text above title
- `description?`: string - Description text
- `image?`: string - Background image URL
- `category?`: string - Category badge text
- `categoryVariant?`: 'red' | 'orange' | 'teal' | 'purple' | 'blue' | 'green'
- `overlay?`: boolean - Dark overlay on image (default: true)

---

#### `SectionHeader`
Section heading with optional link.

```tsx
import { SectionHeader } from '@/app/components';

<SectionHeader
  title="Filme recomandate"
  subtitle="Cele mai bune documentare ale anului"
  linkText="Vezi tot programul"
  linkHref="/program"
  centered={false}
/>
```

**Props:**
- `title`: string - Section title
- `subtitle?`: string - Section subtitle
- `linkText?`: string - Link text
- `linkHref?`: string - Link URL
- `centered?`: boolean - Center align (default: false)

---

### Navigation

#### `Breadcrumb`
Breadcrumb navigation trail.

```tsx
import { Breadcrumb } from '@/app/components';

<Breadcrumb
  items={[
    { label: 'AFF', href: '/aff' },
    { label: 'Arhiva', href: '/arhiva' },
    { label: 'Astra Film Festival 2025' }
  ]}
/>
```

**Props:**
- `items`: BreadcrumbItem[] - Array of breadcrumb items
  - `label`: string - Item text
  - `href?`: string - Item link (omit for current page)

---

### Cards & Content

#### `FilmCard`
Reusable card for films and events.

```tsx
import { FilmCard } from '@/app/components';

<FilmCard
  id="1"
  title="Alice On & Off"
  image="https://..."
  category="Competiție internațională"
  categoryVariant="red"
  director="Isabel Herguera"
  duration="85 min"
  country="Spania"
  year="2024"
  href="/film/1"
  aspectRatio="poster"
/>
```

**Props:**
- `id`: string - Unique identifier
- `title`: string - Film/event title
- `image`: string - Poster image URL
- `category`: string - Category text
- `categoryVariant?`: 'red' | 'orange' | 'teal' | 'purple' | 'blue' | 'green'
- `date?`: string - Event date
- `time?`: string - Event time
- `location?`: string - Event location
- `director?`: string - Film director
- `duration?`: string - Film duration
- `country?`: string - Production country
- `year?`: string - Release year
- `href`: string - Link URL
- `aspectRatio?`: 'poster' | 'landscape' - Image ratio (default: 'poster')

---

#### `EventDetailsCard`
Event information sidebar card.

```tsx
import { EventDetailsCard } from '@/app/components';

<EventDetailsCard
  dates="21 OCT - 24 OCT"
  time="19:00"
  location="Filarmonica de Stat Sibiu"
  buttonText="Acces gratuit"
  buttonVariant="white"
  onButtonClick={() => {}}
/>
```

**Props:**
- `dates?`: string - Event dates
- `time?`: string - Event time
- `location?`: string - Event location
- `buttonText?`: string - CTA button text
- `buttonVariant?`: 'primary' | 'secondary' | 'white'
- `onButtonClick?`: () => void - Button click handler

---

#### `CategoryBadge`
Color-coded category badge.

```tsx
import { CategoryBadge } from '@/app/components';

<CategoryBadge
  category="Competiție internațională"
  variant="red"
  size="md"
/>
```

**Props:**
- `category`: string - Badge text
- `variant?`: 'red' | 'orange' | 'teal' | 'purple' | 'blue' | 'green' (default: 'red')
- `size?`: 'sm' | 'md' | 'lg' (default: 'md')

---

### Sections

#### `NewsletterSection`
Newsletter signup form.

```tsx
import { NewsletterSection } from '@/app/components';

<NewsletterSection />
```

---

#### `DonationSection`
Donation CTA section.

```tsx
import { DonationSection } from '@/app/components';

<DonationSection />
```

---

### UI Elements

#### `FilterTabs`
Tab navigation for filtering content.

```tsx
import { FilterTabs } from '@/app/components';

const tabs = [
  { id: 'all', label: 'Toate' },
  { id: 'competitive', label: 'Competiționale' },
  { id: 'thematic', label: 'Tematice' }
];

<FilterTabs
  tabs={tabs}
  activeTab={activeTab}
  onChange={setActiveTab}
/>
```

**Props:**
- `tabs`: FilterTab[] - Array of tab items
  - `id`: string - Tab identifier
  - `label`: string - Tab label
- `activeTab`: string - Currently active tab ID
- `onChange`: (tabId: string) => void - Tab change handler

---

#### `FilmGrid`
Responsive grid container for film cards.

```tsx
import { FilmGrid } from '@/app/components';

<FilmGrid columns={4}>
  {films.map(film => <FilmCard key={film.id} {...film} />)}
</FilmGrid>
```

**Props:**
- `children`: ReactNode - Grid items
- `columns?`: 2 | 3 | 4 - Number of columns (default: 4)

---

## 📊 Mock Data

Mock data is available in `/src/data/mockFilms.ts`:

```tsx
import { mockFilms, mockEvents, competitiveSections, thematicSections } from '@/data/mockFilms';
```

### Data Types:

```typescript
interface Film {
  id: string;
  title: string;
  image: string;
  category: string;
  categoryVariant: 'red' | 'orange' | 'teal' | 'purple' | 'blue' | 'green';
  director?: string;
  duration?: string;
  country?: string;
  year?: string;
  description?: string;
  section?: string;
  hasQA?: boolean;
  hasDocTalk?: boolean;
  isDocSchool?: boolean;
}

interface Event {
  id: string;
  title: string;
  image: string;
  category: string;
  categoryVariant: 'red' | 'orange' | 'teal' | 'purple' | 'blue' | 'green';
  date?: string;
  time?: string;
  location?: string;
  description?: string;
  type: 'concert' | 'exhibition' | 'doctalk' | 'author-portrait';
}
```

---

## 🚀 Usage Example

Here's how to convert a page from Figma imports to React components:

### Before (Figma Import):
```tsx
import ExhibitionDesktop from '../../imports/ExhibitionDesktop';
import ExhibitionMobile from '../../imports/ExhibitionMobile';

export function ExhibitionPage() {
  return (
    <>
      <div className="hidden lg:block">
        <ExhibitionDesktop />
      </div>
      <div className="block lg:hidden">
        <ExhibitionMobile />
      </div>
    </>
  );
}
```

### After (React Components):
```tsx
import { PageLayout, PageHero, Breadcrumb, EventDetailsCard, SectionHeader, FilmGrid, FilmCard } from '@/app/components';
import { mockEvents, mockFilms } from '@/data/mockFilms';

export function ExhibitionPage() {
  const exhibition = mockEvents[0];
  
  return (
    <PageLayout>
      <div className="px-4 lg:px-16 py-8">
        <Breadcrumb
          items={[
            { label: 'AFF', href: '/aff' },
            { label: 'Expoziții', href: '/aff/expozitii' },
            { label: exhibition.title }
          ]}
        />
      </div>

      <PageHero
        title={exhibition.title}
        image={exhibition.image}
        category={exhibition.category}
        categoryVariant={exhibition.categoryVariant}
      />

      <div className="px-4 lg:px-16 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <p className="text-lg text-gray-700 leading-relaxed">
              {exhibition.description}
            </p>
          </div>
          
          <div>
            <EventDetailsCard
              dates={exhibition.date}
              location={exhibition.location}
              buttonText="Acces gratuit"
              buttonVariant="white"
            />
          </div>
        </div>

        <div className="mt-16">
          <SectionHeader
            title="Alte evenimente recomandate"
            linkText="Vezi tot programul"
            linkHref="/program"
          />
          
          <FilmGrid columns={4}>
            {mockFilms.slice(0, 4).map(film => (
              <FilmCard
                key={film.id}
                {...film}
                href={`/film/${film.id}`}
              />
            ))}
          </FilmGrid>
        </div>
      </div>
    </PageLayout>
  );
}
```

---

## 📝 Next Steps

1. Convert pages one by one starting with the most important
2. Add real data integration (replace mock data)
3. Implement festival phase switching (pre/live/post)
4. Add search and filtering functionality
5. Integrate with a CMS or API for content management
