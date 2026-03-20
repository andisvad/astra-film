import { cn } from "@/lib/utils";
import { SectionTitle } from "@/components/ui";
import { NewsCard } from "@/components/cards";
import { Container } from "@/components/layout";
import type { NewsArticle } from "@/lib/types";

interface NewsBlogSectionProps {
  title?: string;
  linkText?: string;
  linkHref?: string;
  articles: NewsArticle[];
  className?: string;
}

/**
 * NewsBlogSection — Figma: Blog / 45 / (node 153472:8080)
 *
 * Desktop: 64px horizontal padding, pt=20px, pb=64px, 36px gap
 * - Section title row with "See all" link
 * - 2-column card row with 48px gap
 *
 * Mobile: 20px padding, stacked single column
 */
export function NewsBlogSection({
  title = "Știri",
  linkText = "Vezi toate știrile",
  linkHref = "/festival/news",
  articles,
  className,
}: NewsBlogSectionProps) {
  return (
    <section className={cn("bg-white", className)}>
      <Container className="pt-5 pb-16 flex flex-col gap-9">
        {/* Section header */}
        <SectionTitle title={title} linkText={linkText} linkHref={linkHref} />

        {/* Cards grid — 2 columns on desktop, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {articles.slice(0, 2).map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
    </section>
  );
}
