import type { Metadata } from "next";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { Badge } from "@/components/ui/Badge";
import { articles, getRecommendedArticles, getLatestArticles } from "@/data/articles";

export const metadata: Metadata = {
  title: "記事一覧",
  description:
    "スニーカーに関するレビュー、まとめ、ハウツー記事を掲載しています。",
};

export default function ArticlesPage() {
  const recommended = getRecommendedArticles();
  const latest = getLatestArticles();
  const categories = [...new Set(articles.map((a) => a.category))];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 uppercase">
          Articles
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          全{articles.length}記事を掲載
        </p>
        {/* Category badges */}
        <div className="flex flex-wrap gap-2 mt-4">
          {categories.map((cat) => (
            <Badge key={cat} variant="category">
              {cat}
            </Badge>
          ))}
        </div>
      </div>

      {/* Recommended */}
      {recommended.length > 0 && (
        <section className="mb-12">
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="text-lg font-black tracking-tight text-gray-900 uppercase">
                Featured
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">おすすめ記事</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommended.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* All Articles */}
      <section>
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-lg font-black tracking-tight text-gray-900 uppercase">
              All Articles
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">すべての記事</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {latest.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
