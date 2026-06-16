import { PageWrapper } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import {
  MovieTitleSection,
  ScreeningsSection,
  RecommendationsSection,
} from "@/components/sections";
import type { Film } from "@/lib/types";

interface FilmPageLayoutProps {
  film: Film;
  /** Extra content slots between screenings and recommendations */
  children?: React.ReactNode;
  /** Related films for "Pe aceeasi tema" section */
  relatedFilms?: Array<{
    slug: string;
    title: string;
    subtitle?: string;
    posterUrl: string;
  }>;
  /** Breadcrumb items (auto-generated if not provided) */
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

/**
 * FilmPageLayout — composable template for all 6 film page variants.
 *
 * Structure:
 * 1. Navbar (via PageWrapper)
 * 2. Breadcrumbs
 * 3. MovieTitleSection (poster + title + meta + tags)
 * 4. ScreeningsSection (screening times)
 * 5. {children} — slot for variant-specific content (About, DocSchool info, DocTalk, etc.)
 * 6. RecommendationsSection ("Pe aceeasi tema" related films)
 * 7. Footer (via PageWrapper)
 *
 * Film template variants compose by passing different children:
 * - Basic: no children
 * - DocSchool: DocSchool about section
 * - PortretAutor: Author portrait content
 * - DocTalk: Talk details + speakers
 * - Part-of variants: parent section info + additional screenings
 */
export function FilmPageLayout({
  film,
  children,
  relatedFilms = [],
  breadcrumbs,
}: FilmPageLayoutProps) {
  const defaultBreadcrumbs = [
    { label: "Acasa", href: "/" },
    { label: "Festival", href: "/festival" },
    { label: "Program", href: "/festival/program" },
    { label: film.title },
  ];

  return (
    <PageWrapper
      brand="aff"
      navLinks={[
        { label: "Program", href: "/festival/program" },
        { label: "Calendar", href: "/festival/program/calendar/list" },
        { label: "Bilete", href: "/festival/tickets" },
      ]}
    >
      <Breadcrumbs items={breadcrumbs ?? defaultBreadcrumbs} />

      <MovieTitleSection film={film} />

      {film.screenings.length > 0 && (
        <ScreeningsSection screenings={film.screenings} />
      )}

      {/* Variant-specific content slot */}
      {children}

      {relatedFilms.length > 0 && (
        <RecommendationsSection films={relatedFilms} />
      )}
    </PageWrapper>
  );
}
