import { cn } from "@/lib/utils";
import { LinkArrow } from "./LinkArrow";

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
        <div className="flex flex-1 items-center justify-end pt-3">
          <LinkArrow href={linkHref} className="text-af-dark">
            {linkText}
          </LinkArrow>
        </div>
      )}
    </div>
  );
}
