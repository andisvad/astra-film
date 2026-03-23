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
 * NewsBlogSection — Figma: Blog / 45 /
 *
 * Desktop (153472:8080): px=64, pt=20, pb=64, gap=36
 *   - 2-column card row, 48px gap between cards
 *
 * Mobile (153472:7822): px=20, pt=24, pb=30, gap=30
 *   - single column, 30px gap between cards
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
      <Container className="pt-6 pb-[30px] md:pt-5 md:pb-16 flex flex-col gap-[30px] md:gap-9">
        {/* Section header */}
        <SectionTitle title={title} linkText={linkText} linkHref={linkHref} />

        {/* Cards: 1 col mobile / 2 col desktop, 48px desktop gap */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] md:gap-12">
          {articles.slice(0, 2).map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
    </section>
  );
}
