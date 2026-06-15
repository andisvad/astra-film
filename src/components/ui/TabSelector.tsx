"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/components/ui/icons";

export interface TabItem {
  /** The display label */
  label: string;
  /**
   * Unique value — matched against the `value` prop for the active highlight.
   * Also used as the React key.
   */
  value: string;
  /**
   * Background color applied when this tab is active.
   * Accepts any valid CSS color string.  Defaults to `#231F20` (af-dark).
   */
  color?: string;
  /**
   * When provided the tab renders as a `<Link>` that navigates to this URL
   * instead of calling `onChange`.  Also shows a → icon to signal navigation.
   */
  href?: string;
  /**
   * Short description text for this section.
   * Desktop: shown below the tab bar when this tab is active.
   * Mobile: shown below the accordion trigger when collapsed.
   * Figma: AffListNavi Default — node 154691:24157 (desktop),
   *        AffListNavi mobile — node 154743:19680 (mobile).
   */
  description?: string;
  /**
   * Optional film / item count shown as "(n)" next to the label.
   * Pass 0 to show "(0)".  Omit to hide the count entirely.
   */
  count?: number;
}

interface TabSelectorProps {
  tabs: TabItem[];
  /** Currently selected value — used to highlight the matching tab */
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

/**
 * TabSelector — standard program-filter tabs.
 *
 * Figma:
 *   Desktop → AffListNavi / Variant6  (node 153689:11550)
 *   Mobile  → AffListNavi mobile list (node I157229:39274;153439:9929)
 *
 * Desktop:
 * - Horizontal scrollable tab bar with 1.5px bottom border
 * - 24px BSC Bold; active tab gets `tab.color` background + white text
 * - href tabs show a → indicator to signal they navigate away
 * - Active tab's `description` shown in a secondary row below the bar
 *
 * Mobile (accordion):
 * - Single collapsed trigger showing the active tab label + ▼ chevron
 * - Tap to expand the full vertical list (h-[50px] rows, 18px centered)
 * - Selecting a tab closes the accordion and shows that tab's description
 * - href tabs show → to signal navigation
 * - Last tab has 1.5px bottom border as list terminator
 */
export function TabSelector({ tabs, value, onChange, className }: TabSelectorProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeTab = tabs.find((t) => t.value === value) ?? tabs[0];
  const activeDescription = activeTab?.description;
  const activeBgColor = activeTab?.color ?? "#231F20";

  /** Select a tab and close the mobile accordion */
  const handleChange = (newValue: string) => {
    onChange(newValue);
    setMobileOpen(false);
  };

  /** Label with optional count suffix — used only for mobile trigger */
  const labelWithCount = (tab: TabItem) =>
    tab.count !== undefined ? `${tab.label} (${tab.count})` : tab.label;

  /* ─── Desktop tab class ────────────────────────────────────── */
  const desktopTabClass = (isActive: boolean) =>
    cn(
      // shrink-0 + natural width: each tab sizes to its content, no wrapping
      "shrink-0 h-[56px] px-6",
      "flex items-center gap-2.5",
      "transition-colors cursor-pointer",
      isActive ? "text-white" : "text-af-dark hover:bg-af-light-gray",
    );

  /* ─── Desktop count badge ───────────────────────────────────── */
  const desktopCountBadge = (isActive: boolean, count: number) => (
    <span
      className={cn(
        "inline-flex items-center justify-center",
        "min-w-[26px] h-[20px] px-[6px] rounded-[3px]",
        "font-body font-semibold text-[11px] leading-none tabular-nums",
        isActive
          ? "bg-white/25 text-white"
          : "bg-af-dark/10 text-af-dark",
      )}
    >
      {count}
    </span>
  );

  return (
    <div className={cn("w-full", className)}>

      {/* ══ DESKTOP ═══════════════════════════════════════════════ */}
      <div className="hidden md:block w-full">

        {/* Tab bar — tabs centered; scrolls horizontally only if they overflow */}
        <div className="w-full overflow-x-auto border-b-[1.5px] border-af-dark">
          <div className="flex items-stretch justify-center w-full min-w-max">
          {tabs.map((tab) => {
            const isActive = tab.value === value;
            const style = isActive
              ? { backgroundColor: tab.color ?? "#231F20" }
              : undefined;

            if (tab.href) {
              return (
                <Link
                  key={tab.value}
                  href={tab.href}
                  className={desktopTabClass(isActive)}
                  style={style}
                >
                  <span className="font-heading font-bold text-[18px] leading-none whitespace-nowrap">
                    {tab.label}
                  </span>
                  <ArrowRightIcon
                    size={13}
                    className={cn(isActive ? "text-white" : "text-af-dark")}
                    aria-hidden="true"
                  />
                  {tab.count !== undefined && desktopCountBadge(isActive, tab.count)}
                </Link>
              );
            }

            return (
              <button
                key={tab.value}
                onClick={() => handleChange(tab.value)}
                className={desktopTabClass(isActive)}
                style={style}
                aria-pressed={isActive}
              >
                <span className="font-heading font-bold text-[18px] leading-none whitespace-nowrap">
                  {tab.label}
                </span>
                {tab.count !== undefined && desktopCountBadge(isActive, tab.count)}
              </button>
            );
          })}
          </div>
        </div>

        {/* Section description — shown below tab bar when a section is active */}
        {/* Figma: AffListNavi Default, node 154691:24157 */}
        {activeDescription && (
          <div className="w-full max-w-[1440px] mx-auto px-5 md:px-16 py-6">
            <p className="font-body text-[18px] leading-[1.5] text-af-dark w-full">
              {activeDescription}
            </p>
          </div>
        )}
      </div>

      {/* ══ MOBILE — accordion ════════════════════════════════════ */}
      {/* UX improvement: collapses to a single active-tab trigger to avoid  */}
      {/* pushing films below the fold with 6 stacked 50px rows (~300px).   */}
      <div className="md:hidden w-full">
        <div className="max-w-[1440px] mx-auto px-5">

          {/* ── Collapsed trigger ─────────────────────────────── */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="h-[50px] w-full px-[12px] flex items-center justify-between font-heading font-bold text-[18px] leading-[1.5] text-white border-b-[1.5px] border-af-dark transition-colors"
            style={{ backgroundColor: activeBgColor }}
            aria-expanded={mobileOpen}
            aria-haspopup="listbox"
          >
            <span>{labelWithCount(activeTab)}</span>
            <span
              className={cn(
                "text-[13px] transition-transform duration-200 leading-none",
                mobileOpen ? "rotate-180" : "rotate-0",
              )}
              aria-hidden="true"
            >
              ▼
            </span>
          </button>

          {/* ── Expanded list ─────────────────────────────────── */}
          {mobileOpen && (
            <div className="flex flex-col" role="listbox">
              {tabs.map((tab, index) => {
                const isActive = tab.value === value;
                const isLast = index === tabs.length - 1;
                const style = isActive
                  ? { backgroundColor: tab.color ?? "#231F20" }
                  : undefined;

                const rowClass = cn(
                  "h-[50px] w-full px-[12px]",
                  "flex items-center justify-center gap-2",
                  "font-heading font-bold text-[18px] leading-[1.5]",
                  "transition-colors cursor-pointer",
                  isLast && "border-b-[1.5px] border-af-dark",
                  isActive ? "text-white" : "text-af-dark hover:bg-af-light-gray",
                );

                if (tab.href) {
                  return (
                    <Link
                      key={tab.value}
                      href={tab.href}
                      className={rowClass}
                      style={style}
                      role="option"
                    >
                      {labelWithCount(tab)}
                      <ArrowRightIcon
                        size={12}
                        className={cn(isActive ? "text-white" : "text-af-dark")}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                }

                return (
                  <button
                    key={tab.value}
                    onClick={() => handleChange(tab.value)}
                    className={rowClass}
                    style={style}
                    aria-pressed={isActive}
                    role="option"
                  >
                    {labelWithCount(tab)}
                  </button>
                );
              })}
            </div>
          )}

          {/* ── Description — visible when accordion is collapsed ─ */}
          {!mobileOpen && activeDescription && (
            <p className="py-[20px] font-body text-[14px] leading-[1.5] text-af-dark">
              {activeDescription}
            </p>
          )}

        </div>
      </div>

    </div>
  );
}
