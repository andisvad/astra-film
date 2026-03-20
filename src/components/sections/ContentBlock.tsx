import { cn } from "@/lib/utils";
import { Container } from "@/components/layout";

interface ContentBlockProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  /** Max width for the content area */
  maxWidth?: string;
}

/**
 * ContentBlock — Figma: About / Content blocks inside film and event pages
 *
 * Renders a titled rich-text content section with consistent padding.
 * Used for film synopsis, event descriptions, article bodies.
 */
export function ContentBlock({
  title,
  children,
  className,
  maxWidth = "max-w-[800px]",
}: ContentBlockProps) {
  return (
    <section className={cn("bg-white", className)}>
      <Container className="py-10 md:py-16">
        {title && (
          <h2 className="text-h1 text-af-dark mb-8">{title}</h2>
        )}
        <div
          className={cn(
            "prose prose-lg max-w-none",
            "font-body text-[16px] md:text-[18px] leading-[1.5] text-af-dark",
            "[&_h3]:font-heading [&_h3]:font-bold [&_h3]:text-[24px] [&_h3]:leading-[1.4] [&_h3]:mb-4",
            "[&_p]:mb-4 [&_p]:last:mb-0",
            "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4",
            "[&_blockquote]:border-l-4 [&_blockquote]:border-aff-red [&_blockquote]:pl-6 [&_blockquote]:italic",
            maxWidth
          )}
        >
          {children}
        </div>
      </Container>
    </section>
  );
}
