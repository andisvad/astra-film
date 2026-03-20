import { cn } from "@/lib/utils";
import { ArchiveCard } from "@/components/cards";
import { Container } from "@/components/layout";

interface ArchiveItem {
  year: number;
  thumbnailUrl?: string;
}

interface ArchiveGridSectionProps {
  title?: string;
  editions: ArchiveItem[];
  className?: string;
}

/**
 * ArchiveGridSection — Figma: Event / 31 / in Arhiva page (node 153472:10337)
 *
 * Desktop: 6-column grid, ~188×188 squares, 36px gap
 * Title: "Edițiile trecute" in Barlow Semi Condensed Bold 70px
 * Content padding: 64px horizontal, 64px gap between title and grid
 *
 * Mobile: 3-column grid, ~98×100 squares, 18px gap
 * Title: 40px on mobile
 */
export function ArchiveGridSection({
  title = "Edițiile trecute",
  editions,
  className,
}: ArchiveGridSectionProps) {
  return (
    <section className={cn("bg-white", className)}>
      <Container className="pt-5 pb-16 flex flex-col gap-10 md:gap-16">
        {/* Title */}
        <h2 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark">
          {title}
        </h2>

        {/* Archive grid — 6 columns desktop, 3 mobile */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-[18px] md:gap-9">
          {editions.map((edition) => (
            <ArchiveCard
              key={edition.year}
              year={edition.year}
              thumbnailUrl={edition.thumbnailUrl}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
