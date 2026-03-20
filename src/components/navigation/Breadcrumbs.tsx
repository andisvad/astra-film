import Link from "next/link";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Breadcrumbs — Figma: 1440×78 breadcrumb bar (node 153472:10311)
 * Positioned below navbar, 64px left padding, text at y=60 (14px Barlow).
 *
 * Example: Acasă / Festival / Program / Calendar
 */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "w-full py-5 md:py-7",
        className
      )}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        <ol className="flex items-center gap-2 text-small text-af-dark/60">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <li key={i} className="flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden="true" className="text-af-dark/30">/</span>
                )}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="hover:text-af-dark transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={cn(isLast && "text-af-dark")}>
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
