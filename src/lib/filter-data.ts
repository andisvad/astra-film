/**
 * Filter groups for the program calendar filter panel.
 * Source: Figma node 157229:39444 "Filtre"
 *
 * IMPORTANT: filter item `id` MUST match exactly the `section` or `venue`
 * field values used in CalendarEvent (set in data.ts / VENUE_MAP).
 *
 * Venue IDs = values from VENUE_MAP in festival/data.ts
 * Section IDs = values from SECTION_TO_FILTER_NAME + EVENT_TYPE_DISPLAY in data.ts
 */

export interface FilterItem {
  id: string;
  label: string;
  /** Pill background colour when active (hex) */
  color: string;
}

export interface FilterGroup {
  id: string;
  label: string;
  items: FilterItem[];
}

export const FILTER_GROUPS: FilterGroup[] = [
  {
    id: "competitive",
    label: "Secțiuni competiționale",
    items: [
      // IDs match SECTION_TO_FILTER_NAME values in data.ts
      { id: "Competiția România",                  label: "Competiția România",                  color: "#D22729" },
      { id: "Competiția Central și Est-Europeană", label: "Competiția Central și Est-Europeană", color: "#1E90FF" },
      { id: "Voci emergente",                      label: "Voci emergente",                      color: "#FF9819" },
      { id: "DocSchool",                           label: "DocSchool",                           color: "#A31A1C" },
      { id: "DocShort",                            label: "DocShort",                            color: "#565252" },
    ],
  },
  {
    id: "thematic",
    label: "Secțiuni tematice",
    items: [
      // IDs match EVENT_TYPE_DISPLAY output values in data.ts
      { id: "DocTalks",  label: "DocTalks",  color: "#FF9891" },
      { id: "Concerte",  label: "Concerte",  color: "#5452F6" },
      { id: "Expoziții", label: "Expoziții", color: "#24B59D" },
      { id: "Gală",      label: "Gală AFF",  color: "#231F20" },
    ],
  },
  {
    id: "venue",
    label: "Locație",
    items: [
      // IDs match VENUE_MAP values in festival/data.ts
      { id: "Astra Film Cinema", label: "Astra Film Cinema",               color: "#231F20" },
      { id: "Sala Thalia",       label: "Filarmonica - Sala Thalia",        color: "#231F20" },
      { id: "Cinegold 5",        label: "Promenada Mall - Cinegold 5",      color: "#231F20" },
      { id: "Cinegold 7",        label: "Promenada Mall - Cinegold 7",      color: "#231F20" },
      { id: "CineGold",          label: "CineGold",                         color: "#231F20" },
      { id: "Chimniță",          label: "Filarmonica - Chimniță",           color: "#231F20" },
    ],
  },
];

/** Set of all venue IDs — used to split activeFilters into section vs venue buckets */
export const VENUE_FILTER_IDS = new Set(
  FILTER_GROUPS.find((g) => g.id === "venue")?.items.map((i) => i.id) ?? []
);
