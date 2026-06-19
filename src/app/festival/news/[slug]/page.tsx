import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PageWrapper } from "@/components/layout";
import { NewsCard } from "@/components/cards";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { getNewsArticleBySlug, getRelatedNews } from "@/lib/news";

function formatDateRo(dateStr: string): string {
  const d = new Date(`${dateStr}T12:00:00`);
  return d.toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" });
}

/* ── Page ─────────────────────────────────────────────────── */

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedNews(slug, 3);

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
            <Link href="/festival/news" className="hover:underline">Știri</Link>
          </nav>
        </div>

        {/* ── Hero: title (left) + image (right) ─────────────── */}
        <section className="px-5 lg:px-16 pt-8 lg:pt-10 pb-8 lg:pb-12 max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">

            {/* Left: title + date + share */}
            <div className="flex-1 min-w-0 flex flex-col gap-6">
              <h1 className="font-heading font-bold text-[32px] lg:text-[56px] leading-[1.15] text-af-dark">
                {article.title}
              </h1>
              <div className="flex flex-col gap-4">
                <p className="font-body text-[14px] text-af-dark/60">
                  {formatDateRo(article.publishedAt)}
                </p>
                <ShareButtons title={article.title} />
              </div>
            </div>

            {/* Right: hero image */}
            <div className="w-full lg:w-[640px] lg:shrink-0">
              <div className="relative w-full aspect-[4/3] lg:aspect-[640/420] bg-af-light-gray overflow-hidden">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 640px"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Article content ─────────────────────────────────── */}
        <section className="px-5 lg:px-16 pb-12 lg:pb-20 max-w-[1440px] mx-auto">
          <div className="lg:max-w-[800px] lg:ml-0">
            <div
              className="
                font-body text-[16px] lg:text-[18px] leading-[1.6] text-af-dark
                [&_h2]:font-heading [&_h2]:font-bold [&_h2]:text-[24px] [&_h2]:lg:text-[36px]
                [&_h2]:leading-[1.3] [&_h2]:text-af-dark [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:first:mt-0
                [&_p]:mb-5
                [&_blockquote]:border-l-[3px] [&_blockquote]:border-aff-red
                [&_blockquote]:pl-6 [&_blockquote]:my-8 [&_blockquote]:italic
                [&_blockquote]:text-af-dark/80 [&_blockquote]:font-body
                [&_strong]:font-semibold [&_strong]:text-af-dark
              "
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </section>

        {/* ── Related news ────────────────────────────────────── */}
        {related.length > 0 && (
          <section className="px-5 lg:px-16 pb-16 lg:pb-24 max-w-[1440px] mx-auto border-t border-af-dark/10 pt-10">
            <h2 className="font-heading font-bold text-[28px] lg:text-[40px] leading-[1.2] text-af-dark mb-8">
              Mai multe știri
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {related.map(a => (
                <NewsCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        )}

      </main>
    </PageWrapper>
  );
}
