"use client";

import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icons";
import type { FilterGroup } from "@/lib/filter-data";

/* ─── Single chip ────────────────────────────────────────────── */
// Figma: h-[28px] pl-[12px] pr-[6px] py-[12px] gap-[4px] overflow-clip items-center
// Active  → solid bg with section colour, text white, CancelIcon visible
// Inactive → 1.5px border in section colour, text af-dark, no icon

interface FilterChipProps {
  item: { id: string; label: string; color: string };
  active: boolean;
  onToggle: (id: string) => void;
}

function FilterChip({ item, active, onToggle }: FilterChipProps) {
  return (
    <button
      onClick={() => onToggle(item.id)}
      aria-pressed={active}
      className={cn(
        "h-[28px] inline-flex items-center gap-[4px] overflow-hidden shrink-0",
        "font-heading font-semibold text-[12px] leading-[1.5] whitespace-nowrap",
        "transition-opacity hover:opacity-80",
        active
          ? "pl-[12px] pr-[6px] text-white"
          : "pl-[12px] pr-[12px] border-[1.5px] text-af-dark"
      )}
      style={
        active
          ? { backgroundColor: item.color }
          : { borderColor: item.color }
      }
    >
      {item.label}
      {active && (
        <span className="shrink-0 size-[24px] flex items-center justify-center">
          <Icon name="close" size={20} />
        </span>
      )}
    </button>
  );
}

/* ─── Helpers to render chips in the exact Figma row layout ─── */
// Figma splits each group's chips into explicit rows.
// Each inner row is: flex gap-[14px] items-center

function ChipRow({ items, activeFilters, onToggle }: {
  items: { id: string; label: string; color: string }[];
  activeFilters: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-[14px] items-center">
      {items.map((item) => (
        <FilterChip
          key={item.id}
          item={item}
          active={activeFilters.includes(item.id)}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

/* ─── Props ──────────────────────────────────────────────────── */

interface ProgramFilterPanelProps {
  groups: FilterGroup[];
  activeFilters: string[];
  onFilterItemToggle: (id: string) => void;
  onClearAll: () => void;
}

/**
 * ProgramFilterPanel — Figma 157229:39444 "Filtre"
 *
 * Desktop layout (exact Figma structure):
 *   Outer row: flex gap-[24px] items-center
 *   ├─ "Sect comp"  shrink-0 flex-col gap-[14px] items-start justify-center
 *   │    header h-[28px] "Secțiuni competiționale"
 *   │    row1: [Comp România] [Comp CEE]
 *   │    row2: [Voci emergente] [DocSchool] [DocShort]
 *   ├─ "Sect tematice"  shrink-0 flex-col gap-[14px] items-start justify-center
 *   │    header h-[28px] "Secțiuni tematice"
 *   │    row1: [DocTalks] [Concerte]
 *   │    row2: [Expoziții] [Gala AFF]
 *   └─ "Locație"  flex-[1_0_0] min-w-0 flex-col gap-[14px] items-start justify-center
 *        header h-[28px] "Locație"
 *        row1: [Astra Film Cinema] [Fil - Sala Thalia] [Astra Dome] [Cinegold 5]
 *        row2: [Cinegold 7] [Fil - Chimniță] [Forumul German - Sala Oglinzilor]
 *
 * Active chip  → solid bg (section colour) + white text + 24×24 × icon
 * Inactive chip → 1.5px border (section colour) + dark text, no icon
 *
 * Mobile: groups stacked vertically.
 */
export function ProgramFilterPanel({
  groups,
  activeFilters,
  onFilterItemToggle,
  onClearAll,
}: ProgramFilterPanelProps) {
  const hasActive = activeFilters.length > 0;

  // Split groups into their Figma row structure
  const [compGroup, thematicGroup, venueGroup] = groups;

  // Sect comp rows: [România, CEE] | [Voci, DocSchool, DocShort]
  const compRow1 = compGroup?.items.slice(0, 2) ?? [];
  const compRow2 = compGroup?.items.slice(2) ?? [];

  // Sect tematice rows: [DocTalks, Concerte] | [Expoziții, Gala AFF]
  const thematicRow1 = thematicGroup?.items.slice(0, 2) ?? [];
  const thematicRow2 = thematicGroup?.items.slice(2) ?? [];

  // Locatie rows: [first 4] | [remaining]
  const venueRow1 = venueGroup?.items.slice(0, 4) ?? [];
  const venueRow2 = venueGroup?.items.slice(4) ?? [];

  return (
    <div className="pb-[20px]">

      {/* ══ Desktop layout ══════════════════════════════════════ */}
      <div className="hidden lg:flex gap-[24px] items-center w-full">

        {/* Group 1 — Secțiuni competiționale */}
        {compGroup && (
          <div className="flex flex-col gap-[14px] items-start justify-center shrink-0">
            <div className="h-[28px] flex items-center">
              <p className="font-heading font-semibold text-[14px] leading-[1.5] text-af-dark whitespace-nowrap">
                {compGroup.label}
              </p>
            </div>
            <ChipRow items={compRow1} activeFilters={activeFilters} onToggle={onFilterItemToggle} />
            <ChipRow items={compRow2} activeFilters={activeFilters} onToggle={onFilterItemToggle} />
          </div>
        )}

        {/* Group 2 — Secțiuni tematice */}
        {thematicGroup && (
          <div className="flex flex-col gap-[14px] items-start justify-center shrink-0">
            <div className="h-[28px] flex items-center">
              <p className="font-heading font-semibold text-[14px] leading-[1.5] text-af-dark whitespace-nowrap">
                {thematicGroup.label}
              </p>
            </div>
            <ChipRow items={thematicRow1} activeFilters={activeFilters} onToggle={onFilterItemToggle} />
            <ChipRow items={thematicRow2} activeFilters={activeFilters} onToggle={onFilterItemToggle} />
          </div>
        )}

        {/* Group 3 — Locație (takes remaining space) */}
        {venueGroup && (
          <div className="flex flex-col gap-[14px] items-start justify-center flex-[1_0_0] min-w-0">
            <div className="h-[28px] flex items-center">
              <p className="font-heading font-semibold text-[14px] leading-[1.5] text-af-dark whitespace-nowrap">
                {venueGroup.label}
              </p>
            </div>
            <ChipRow items={venueRow1} activeFilters={activeFilters} onToggle={onFilterItemToggle} />
            <ChipRow items={venueRow2} activeFilters={activeFilters} onToggle={onFilterItemToggle} />
          </div>
        )}

      </div>

      {/* ══ Mobile layout ═══════════════════════════════════════ */}
      <div className="lg:hidden flex flex-col gap-5">
        {groups.map((group) => (
          <div key={group.id} className="flex flex-col gap-[10px]">
            <p className="font-heading font-semibold text-[12px] leading-none text-af-dark/60 uppercase tracking-wide">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-[10px]">
              {group.items.map((item) => (
                <FilterChip
                  key={item.id}
                  item={item}
                  active={activeFilters.includes(item.id)}
                  onToggle={onFilterItemToggle}
                />
              ))}
            </div>
          </div>
        ))}
        {hasActive && (
          <button
            onClick={onClearAll}
            className="self-start font-heading font-semibold text-[13px] leading-none text-af-dark/50 hover:text-aff-red transition-colors"
          >
            Resetează filtrele
          </button>
        )}
      </div>

    </div>
  );
}
