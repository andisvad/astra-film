import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/ui/Tag";
import type { NewsArticle } from "@/lib/types";

interface NewsCardProps {
  article: NewsArticle;
  className?: string;
}

/**
 * NewsCard — Figma: Blog / 45 / Card
 *
 * Desktop (153472:8089):
 *   - Image: 632×300px (aspect ~2.1:1)
 *   - Tag: absolute top-left red badge
 *   - Gap image→content: 24px
 *   - Title: Barlow Semi Condensed Bold 24px, line-height 1.4
 *   - Excerpt: Barlow Regular 16px, line-height 1.5
 *   - Gap title→excerpt: 8px
 *
 * Mobile (153472:7830):
 *   - Image: 335×221px (aspect ~1.52:1)
 *   - Title: 20px (smaller than desktop)
 *   - Same gap structure
 */
export function NewsCard({ article, className }: NewsCardProps) {
  return (
    <Link
      href={`/festival/news/${article.slug}`}
      className={cn("group flex flex-col gap-6 w-full", className)}
    >
      {/* Image with tag overlay */}
      <div className="relative w-full overflow-hidden">
        {/* Mobile: 221/335 ≈ 66% padding-bottom; Desktop: 300/632 ≈ 47.5% */}
        <div className="relative w-full aspect-[335/221] md:aspect-[632/300]">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        {article.tag && (
          <Tag className="absolute top-0 left-0">{article.tag}</Tag>
        )}
      </div>

      {/* Text content */}
      <div className="flex flex-col gap-2 text-af-dark">
        {/* Title: 20px mobile / 24px desktop */}
        <h3 className="font-heading font-bold text-[20px] md:text-[24px] leading-[1.4] group-hover:text-aff-red transition-colors">
          {article.title}
        </h3>
        <p className="text-body">{article.excerpt}</p>
      </div>
    </Link>
  );
}
