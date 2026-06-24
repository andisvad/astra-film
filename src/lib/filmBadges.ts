/**
 * Film badge classification utility.
 *
 * Determines which badges to show for a film based on its Eventival sections
 * and tags. Only 4 categories are surfaced to the user:
 *   1. Competition section (România, Central+Est, Voci emergente, DocSchool, DocShort)
 *   2. Thematic section(s)
 *   3. Award-winner tags
 *   4. AFF Online (UScreen link)
 */

import { ROUTES, AFF_ONLINE_URL } from "@/lib/constants";

/* ── Eventival section IDs (stable, from /api/films/categorization) ─── */

const DOCSCHOOL_ID  = 22367;
const DOCSHORT_ID   = 22363;
const AFF_ONLINE_ID = 24110;

/** Pinned brand colors per competition section ID — override whatever Eventival returns. */
const COMPETITION_COLORS: Record<number, string> = {
  22362: "#D22729",  // Competiția România
  22911: "#1E90FF",  // Competiția Central și Est-Europeană
  22366: "#FF9819",  // Voci emergente
  [DOCSCHOOL_ID]: "#A31A1C",
  [DOCSHORT_ID]:  "#565252",
};

/** Maps section ID → ?tab= slug accepted by /program/competition */
const COMPETITION_TAB: Record<number, string> = {
  22362: "romania",
  22911: "est",
  22366: "voci",
};

const COMPETITION_IDS = new Set(Object.keys(COMPETITION_COLORS).map(Number));

/** Maps thematic sub-section Eventival ID → URL slug used by /program/thematic/[slug] */
const THEMATIC_SLUGS: Record<number, string> = {
  23811: "femeie-mam-cu-ce-pre",
  23812: "occident-o-privire-critic",
  23813: "dictaturi-ghid-de-supravie-uire",
  23814: "pe-ambele-p-r-i-ale-frontului-s-ngeros",
  23815: "masculinitatea-n-criz",
  23816: "arta-ca-unealt-de-autoexplorare-i-vindecare",
  23817: "neo-fascism-online-i-offline",
  23818: "cum-devii-adult-cum-devii-p-rinte",
  23819: "c-nd-presa-devine-o-fabric-de-tiri-false",
  23820: "vie-ile-noastre-online",
  23821: "weekend-film-pentru-familie",
};

/** Keywords (lowercase) that identify an award-winner tag */
const AWARD_KEYWORDS = [
  "premiu", "award", "grand prix", "prize",
  "câștig", "castig", "winner", "special mention", "mention speciale",
];

/* ── Badge descriptor ───────────────────────────────────────────────── */

export type BadgeType = "competition" | "thematic" | "award" | "online";

export interface FilmBadge {
  type:       BadgeType;
  label:      string;
  href:       string;
  color:      string;
  /** Text colour — defaults to white when omitted. */
  textColor?: string;
  /** True for external links (UScreen) — adds target="_blank" */
  external?:  boolean;
}

/* ── Builder ────────────────────────────────────────────────────────── */

/**
 * Build the ordered list of badges for a film.
 * Order: competition → thematic → awards → online.
 */
export function buildFilmBadges(
  filmSections: Array<{ id: number; name: string; color: string }>,
  tags: string[],
): FilmBadge[] {
  const badges: FilmBadge[] = [];
  const seenSectionIds = new Set<number>();

  for (const s of filmSections) {
    if (seenSectionIds.has(s.id)) continue;
    seenSectionIds.add(s.id);

    const competitionColor = COMPETITION_COLORS[s.id];
    if (competitionColor !== undefined) {
      const tab = COMPETITION_TAB[s.id];
      const href = s.id === DOCSCHOOL_ID
        ? ROUTES.festival.docschool
        : s.id === DOCSHORT_ID
          ? ROUTES.festival.docshort
          : tab
            ? `${ROUTES.festival.competition}?tab=${tab}`
            : ROUTES.festival.competition;
      badges.push({ type: "competition", label: s.name, href, color: competitionColor });

    } else if (THEMATIC_SLUGS[s.id]) {
      badges.push({
        type:  "thematic",
        label: s.name,
        href:  `${ROUTES.festival.thematic}/${THEMATIC_SLUGS[s.id]}`,
        color: "#231F20",
      });

    } else if (s.id === AFF_ONLINE_ID) {
      badges.push({
        type:      "online",
        label:     "AF Online",
        href:      AFF_ONLINE_URL,
        color:     "#231F20",
        textColor: "#D22729",
        external:  true,
      });
    }
    // All other sections (AFF Chișinău, parent Thematic, etc.) are silently skipped
  }

  // Award tags — shown after section badges
  for (const tag of tags) {
    const lower = tag.toLowerCase();
    if (AWARD_KEYWORDS.some(kw => lower.includes(kw))) {
      badges.push({ type: "award", label: tag, href: ROUTES.festival.awards, color: "#B8860B" });
    }
  }

  return badges;
}
