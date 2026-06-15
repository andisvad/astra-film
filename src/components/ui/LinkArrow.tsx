import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/components/ui/icons";

/**
 * LinkArrow — standardized "text + arrow" inline link.
 *
 * Design System spec: Barlow SemiBold 16px / 1.5, hover opacity-70.
 * Toate linkurile de tip "Vezi tot programul →", "Vezi galeria →" etc.
 * folosesc această componentă pentru consistență vizuală.
 *
 * Sizes:
 *   sm  — 14px, icon 16 — contexte compacte (metadata, carduri mici)
 *   md  — 16px, icon 20 — standard (SectionTitle, inline links)  ← default
 *   lg  — 24px, icon 24 — CTA-uri mari (DocTalks section, carduri dark)
 */

interface LinkArrowProps {
  href: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Dacă true, folosește <span> în loc de <Link> — util când e deja în interiorul unui <a> */
  asSpan?: boolean;
}

const SIZE_CLASSES = {
  sm: "text-[14px]",
  md: "text-[16px]",
  lg: "text-[24px]",
} as const;

const ICON_SIZE = {
  sm: 16,
  md: 20,
  lg: 24,
} as const;

const BASE =
  "inline-flex items-center gap-[10px] font-body font-semibold leading-[1.5] text-current hover:opacity-70 transition-opacity whitespace-nowrap";

export function LinkArrow({
  href,
  children,
  size = "md",
  className,
  asSpan = false,
}: LinkArrowProps) {
  const content = (
    <>
      <span>{children}</span>
      <ArrowRightIcon size={ICON_SIZE[size]} className="shrink-0" />
    </>
  );

  if (asSpan) {
    return (
      <span className={cn(BASE, SIZE_CLASSES[size], className)}>
        {content}
      </span>
    );
  }

  return (
    <Link href={href} className={cn(BASE, SIZE_CLASSES[size], className)}>
      {content}
    </Link>
  );
}
