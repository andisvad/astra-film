import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/ui/Tag";
import type { NewsArticle } from "@/lib/types";

interface NewsCardProps {
  article: NewsArticle;
  className?: string;
}

function formatDateRo(dateStr: string): string {
  const d = new Date(`${dateStr}T12:00:00`);
  return d.toLocaleDateString("ro-RO", { day: "numeric", month: "short", year: "numeric" });
}

/** NewsCard — Figma: 3-col grid card with image, tag, date, title, excerpt */
export function NewsCard({ article, className }: NewsCardProps) {
  return (
    <Link
      href={`/festival/news/${article.slug}`}
      className={cn("group flex flex-col gap-4 w-full", className)}
    >
      {/* Image with tag overlay */}
      <div className="relative w-full overflow-hidden">
        <div className="relative w-full aspect-[335/221] md:aspect-[420/280]">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        {article.tag && (
          <Tag className="absolute top-0 left-0">{article.tag}</Tag>
        )}
      </div>

      {/* Text content */}
      <div className="flex flex-col gap-2 text-af-dark">
        <p className="font-body text-[12px] text-af-dark/60">{formatDateRo(article.publishedAt)}</p>
        <h3 className="font-heading font-bold text-[18px] md:text-[22px] leading-[1.35] group-hover:text-aff-red transition-colors">
          {article.title}
        </h3>
        <p className="font-body text-[14px] md:text-[16px] leading-[1.5] text-af-dark/70 line-clamp-3">{article.excerpt}</p>
      </div>
    </Link>
  );
}
