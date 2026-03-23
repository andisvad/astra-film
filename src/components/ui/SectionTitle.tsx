import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/components/ui/icons";

interface SectionTitleProps {
  title: string;
  linkText?: string;
  linkHref?: string;
  className?: string;
}

/**
 * SectionTitle — Figma: Blog / 45 / → Section Title
 *
 * Desktop: heading 40px + link in same row, 24px gap, items-center
 * Mobile:  heading 36px + link right-aligned in same row, 20px gap, items-start
 *
 * The link sits slightly lower than the heading (pt-[12px]) to optically align
 * with the heading's cap-height baseline.
 */
export function SectionTitle({
  title,
  linkText,
  linkHref,
  className,
}: SectionTitleProps) {
  return (
    <div className={cn("flex items-start gap-5 md:gap-6", className)}>
      {/* Heading: 36px mobile / 40px desktop */}
      <h2 className="font-heading font-bold text-[36px] md:text-[40px] leading-[1.2] text-af-dark whitespace-nowrap shrink-0">
        {title}
      </h2>

      {linkText && linkHref && (
        <Link
          href={linkHref}
          className="flex flex-1 items-center justify-end gap-[10px] pt-3 text-link text-af-dark hover:opacity-70 transition-opacity"
        >
          <span className="font-body font-semibold text-[16px] leading-[1.5] whitespace-nowrap">
            {linkText}
          </span>
          <ArrowRightIcon className="shrink-0" />
        </Link>
      )}
    </div>
  );
}
