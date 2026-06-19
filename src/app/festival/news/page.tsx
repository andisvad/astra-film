import { PageWrapper } from "@/components/layout";
import { NewsCard } from "@/components/cards";
import { getNewsArticles } from "@/lib/news";
import Link from "next/link";

export const metadata = {
  title: "Știri | Astra Film Festival",
};

export default function NewsListPage() {
  const articles = getNewsArticles();

  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        {/* Breadcrumb */}
        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <nav className="font-body text-[12px] text-af-dark flex flex-wrap gap-1">
            <Link href="/" className="hover:underline">AFF</Link>
            <span className="mx-1">{">"}</span>
            <Link href="/festival" className="hover:underline">Arhivă</Link>
            <span className="mx-1">{">"}</span>
            <span>Știri</span>
          </nav>
        </div>

        {/* Heading */}
        <div className="px-5 lg:px-16 pt-6 lg:pt-8 pb-8 lg:pb-12 max-w-[1440px] mx-auto">
          <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark">
            Știri
          </h1>
        </div>

        {/* 3-col grid */}
        <section className="px-5 lg:px-16 pb-16 lg:pb-24 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {articles.map(article => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </section>

      </main>
    </PageWrapper>
  );
}
