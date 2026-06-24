/* ============================================================
   Global Constants — Astra Film Festival 2025
   ============================================================ */

/** Site-wide route definitions */
export const ROUTES = {
  home: "/",
  festival: {
    root: "/festival",
    program: "/festival/program",
    calendar: "/festival/program/calendar/list",
    calendarTable: "/festival/program/calendar",
    competition: "/festival/program/competition",
    thematic: "/festival/program/thematic",
    exhibitions: "/festival/program/exhibitions",
    concerts: "/festival/program/concerts",
    doctalks: "/festival/program/doctalks",
    docschool: "/festival/program/docschool",
    docshort: "/festival/program/docshort",
    portraits: "/festival/program/portraits",
    film: (slug: string) => `/festival/film/${slug}`,
    event: (slug: string) => `/festival/event/${slug}`,
    news: "/festival/news",
    newsArticle: (slug: string) => `/festival/news/${slug}`,
    tickets: "/festival/tickets",
    awards: "/festival/awards",
    about: "/festival/about",
    team: "/festival/team",
    jury: "/festival/jury",
    partners: "/festival/partners",
    volunteers: "/festival/volunteers",
    accreditation: "/festival/accreditation",
    media: "/festival/media",
    contact: "/festival/contact",
    archive: "/festival/archive",
    archiveEdition: (year: number) => `/festival/archive/${year}`,
    docStudentHub: "/festival/special/doc-student-hub",
    docTank: "/festival/special/doc-tank",
    docTankProgram: "/festival/special/doc-tank/program",
  },
  junior: {
    root: "/junior",
    calendar: "/junior/program/calendar",
    calendarList: "/junior/program/list",
    competition: "/junior/program/competition",
    film: (slug: string) => `/junior/film/${slug}`,
    astraDome: "/junior/astra-dome",
    tickets: "/junior/tickets",
  },
  chisinau: {
    root: "/chisinau",
    program: "/chisinau/program",
    film: (slug: string) => `/chisinau/film/${slug}`,
    tickets: "/chisinau/tickets",
  },
  dome: {
    root: "/dome",
    program: "/dome/program",
    film: (slug: string) => `/dome/film/${slug}`,
    tickets: "/dome/tickets",
  },
  tickets: {
    film: (slug: string) => `/tickets/${slug}`,
    cart: "/tickets/cart",
  },
} as const;

/**
 * Festival phase — the single production toggle.
 * Flip this when the festival transitions between states:
 *   "prefestival"  → teaser homepage, program/tickets/jury/awards hidden
 *   "live"         → full site, all sections active
 *   "postfestival" → tickets hidden, program read-only, awards highlighted
 */
export const FESTIVAL_PHASE: "prefestival" | "live" | "postfestival" = "live";

/**
 * Brand visibility flags — set to true when that edition goes live.
 * Controls the navbar band and burger menu section for each sub-brand.
 */
export const BRAND_LIVE = {
  chisinau: false,
  dome:     false,
  affOnline: false,
} as const;

/**
 * AF Online — UScreen streaming platform URL.
 * Films in section AFF_ONLINE (id: 24110) link here.
 * Update this to the per-film URL pattern when UScreen provides one.
 */
export const AFF_ONLINE_URL = "https://astrafilm.uscreen.tv" as const;

/**
 * Eventival VP — industry newsletter signup form.
 * Shown in the footer in place of the donation block.
 */
export const INDUSTRY_NEWSLETTER_URL = "https://vp.eventival.com/astrafilmfestival/2025/custom-form/abonare-newsletter-site/edit" as const;

/** Layout dimensions (px) matching Figma exactly */
export const LAYOUT = {
  navbar: {
    desktop: { height: 82, logoAFWidth: 82 },
    mobile: { height: 64 },
  },
  container: {
    maxWidth: 1312,
    paddingDesktop: 64,
    paddingMobile: 20,
  },
  grid: {
    gapDesktop: 32,
    gapMobile: 16,
    filmColumns: { desktop: 4, mobile: 2 },
    archiveColumns: { desktop: 6, mobile: 3 },
  },
  card: {
    paddingDesktop: 48,
    paddingMobile: 24,
    borderWidth: 1.5,
  },
  footer: {
    heightDesktop: 777,
    heightMobile: 1458,
  },
} as const;

/** Brand configuration */
export const BRANDS = {
  af: {
    name: "Astra Film",
    color: "#231F20",
    bgColor: "#231F20",
    textColor: "#FFFFFF",
  },
  aff: {
    name: "Astra Film Festival",
    color: "#D22729",
    bgColor: "#D22729",
    textColor: "#FFFFFF",
  },
  afj: {
    name: "Astra Film Junior",
    color: "#FF9819",
    bgColor: "#FF9819",
    textColor: "#231F20",
  },
} as const;

/** Social media links */
export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/astrafilm",
  instagram: "https://instagram.com/astrafilm",
  tiktok: "https://tiktok.com/@astrafilm",
  youtube: "https://youtube.com/astrafilm",
} as const;
