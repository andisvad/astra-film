import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/components/ui/icons";

interface SectionTitleProps {
  title: string;
  linkText?: string;
  linkHref?: string;
  className?: string;
}

/**
 * SectionTitle — Figma: "Știri  Vezi toate știrile →" / "Media  Vezi galeria →"
 * 40px bold heading + 16px semibold link with 17×16 arrow, 24px gap, aligned center.
 */
export function SectionTitle({
  title,
  linkText,
  linkHref,
  className,
}: SectionTitleProps) {
  return (
    <div className={cn("flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6", className)}>
      <h2 className="text-h1 text-af-dark whitespace-nowrap">{title}</h2>
      {linkText && linkHref && (
        <a
          href={linkHref}
          className="flex items-center gap-[10px] pt-3 sm:pt-0 text-link text-af-dark hover:opacity-70 transition-opacity"
        >
          <span>{linkText}</span>
          <ArrowRightIcon />
        </a>
      )}
    </div>
  );
}
