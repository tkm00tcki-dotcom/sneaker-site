import Image from "next/image";
import Link from "next/link";
import { Article } from "@/types/article";
import { Badge } from "@/components/ui/Badge";
import { formatDateShort } from "@/lib/utils";

type ArticleCardProps = {
  article: Article;
  layout?: "vertical" | "horizontal";
};

export function ArticleCard({ article, layout = "vertical" }: ArticleCardProps) {
  if (layout === "horizontal") {
    return (
      <Link
        href={`/articles/${article.slug}`}
        className="group flex gap-4 bg-white border border-gray-200 rounded-sm overflow-hidden hover:border-gray-400 transition-colors p-3"
      >
        {/* Thumbnail */}
        <div className="relative w-28 h-20 flex-shrink-0 bg-gray-50 overflow-hidden rounded-sm">
          <Image
            src={article.thumbnail}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="112px"
          />
        </div>
        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="category">{article.category}</Badge>
            {article.isRecommended && (
              <Badge variant="recommended">おすすめ</Badge>
            )}
          </div>
          <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-snug">
            {article.title}
          </h3>
          <p className="text-xs text-gray-400 mt-1.5">
            {formatDateShort(article.publishedAt)}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block bg-white border border-gray-200 rounded-sm overflow-hidden hover:border-gray-400 transition-colors"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-50 overflow-hidden">
        <Image
          src={article.thumbnail}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {article.isRecommended && (
          <div className="absolute top-2 left-2">
            <Badge variant="recommended">おすすめ</Badge>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="category">{article.category}</Badge>
        </div>
        <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-snug">
          {article.title}
        </h3>
        <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
          {article.excerpt}
        </p>
        <p className="text-xs text-gray-400 mt-3">
          {formatDateShort(article.publishedAt)}
        </p>
      </div>
    </Link>
  );
}
