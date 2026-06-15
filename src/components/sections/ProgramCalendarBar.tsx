import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowActionIcon } from "@/components/ui";
import { CalendarIcon } from "@/components/ui/icons";
import { ROUTES } from "@/lib/constants";

interface ProgramCalendarBarProps {
  /** Destination URL. Defaults to ROUTES.festival.calendar */
  href?: string;
  /** Bar label. Defaults to "Vezi tot programul" */
  label?: string;
  className?: string;
}

/**
 * ProgramCalendarBar — full-width light-gray bar linking to the program calendar.
 *
 * Canonical spec (AFF LP CompetitionSection reference):
 *   h-[82px] mobile / h-[100px] desktop
 *   bg-af-light-gray  |  px-6 lg:px-12  |  gap-4 lg:gap-6
 *   CalendarIcon left  |  label (flex-1, 24px→40px BSC Bold)  |  ArrowActionIcon right
 *   hover: bg-[#eae8e8]
 *
 * Breakpoints: lg: (1024px) throughout — consistent with competition section.
 */
export function ProgramCalendarBar({
  href,
  label = "Vezi tot programul",
  className,
}: ProgramCalendarBarProps) {
  return (
    <Link
      href={href ?? ROUTES.festival.calendar}
      className={cn(
        "flex items-center bg-af-light-gray",
        "h-[82px] lg:h-[100px]",
        "px-6 lg:px-12 gap-4 lg:gap-6",
        "w-full hover:bg-[#eae8e8] transition-colors",
        className,
      )}
    >
      <span
        className="material-symbols-sharp shrink-0 select-none leading-none text-[24px] lg:text-[40px]"
        style={{ fontVariationSettings: `'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24` }}
        aria-hidden="true"
      >
        calendar_today
      </span>
      <span className="flex-1 font-heading font-bold text-[24px] lg:text-[40px] leading-[1.2] text-af-dark">
        {label}
      </span>
      <ArrowActionIcon className="shrink-0 text-af-dark w-[22px] lg:w-8" />
    </Link>
  );
}
