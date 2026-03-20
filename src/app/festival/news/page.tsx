"use client";

import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { NewsCard } from "@/components/cards";
import { MOCK_NEWS } from "@/lib/api/mock-data";

export default function NewsListPage() {
  // Duplicate mock articles to fill the page
  const allArticles = [...MOCK_NEWS, ...MOCK_NEWS, ...MOCK_NEWS, ...MOCK_NEWS];

  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Stiri" },
      ]} />
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[70px] leading-[1.2] text-af-dark mb-10">
            Stiri
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {allArticles.map((article, i) => (
              <NewsCard key={`${article.id}-${i}`} article={article} />
            ))}
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
