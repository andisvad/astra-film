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
 * NewsCard — Figma: Blog / 45 / Card (node 153472:8089)
 *
 * Desktop: flex-1 in 2-col row with 48px gap
 * - Image: full-width, 300px height
 * - Tag: absolute top-left red badge
 * - Title: Barlow Semi Condensed Bold 24px, line-height 1.4
 * - Excerpt: Barlow Regular 16px, line-height 1.5
 * - Gap between image and text: 24px
 * - Gap between title and excerpt: 8px
 *
 * Mobile: single column, same structure.
 */
export function NewsCard({ article, className }: NewsCardProps) {
  return (
    <Link
      href={`/festival/news/${article.slug}`}
      className={cn(
        "group flex flex-col gap-6 w-full",
        className
      )}
    >
      {/* Image container with tag overlay */}
      <div className="relative w-full aspect-[632/300] overflow-hidden">
        <Image
          src={article.imageUrl}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {article.tag && (
          <Tag className="absolute top-0 left-0">{article.tag}</Tag>
        )}
      </div>

      {/* Text content */}
      <div className="flex flex-col gap-2 text-af-dark">
        <h3 className="text-h3 group-hover:text-aff-red transition-colors">
          {article.title}
        </h3>
        <p className="text-body">{article.excerpt}</p>
      </div>
    </Link>
  );
}
