import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { getArticleBySlug, articles } from "@/data/articles";
import { getSneakersByIds } from "@/data/sneakers";
import { SneakerCard } from "@/components/sneakers/SneakerCard";
import { Badge } from "@/components/ui/Badge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { formatDate } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const relatedSneakers = getSneakersByIds(article.relatedSneakerIds);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 mb-6" aria-label="パンくずリスト">
        <ol className="flex items-center gap-1.5">
          <li>
            <a href="/" className="hover:text-black transition-colors">
              Home
            </a>
          </li>
          <li aria-hidden>/</li>
          <li>
            <a href="/articles" className="hover:text-black transition-colors">
              Articles
            </a>
          </li>
          <li aria-hidden>/</li>
          <li className="text-gray-600 truncate max-w-48">{article.title}</li>
        </ol>
      </nav>

      {/* Article Header */}
      <header className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="category">{article.category}</Badge>
          {article.isRecommended && (
            <Badge variant="recommended">おすすめ</Badge>
          )}
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight mb-4">
          {article.title}
        </h1>
        <p className="text-sm text-gray-500">{formatDate(article.publishedAt)}</p>
      </header>

      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-100 rounded-sm overflow-hidden mb-8">
        <Image
          src={article.thumbnail}
          alt={article.title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 768px"
        />
      </div>

      {/* Excerpt */}
      <p className="text-base text-gray-600 leading-relaxed mb-8 pb-8 border-b border-gray-100 font-medium">
        {article.excerpt}
      </p>

      {/* Article Content */}
      <div
        className="article-content"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      {/* Related Sneakers */}
      {relatedSneakers.length > 0 && (
        <section className="mt-16 pt-12 border-t border-gray-100">
          <SectionTitle
            title="Related Sneakers"
            subtitle="この記事で紹介したスニーカー"
            href="/sneakers"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {relatedSneakers.map((sneaker) => (
              <SneakerCard key={sneaker.id} sneaker={sneaker} />
            ))}
          </div>
        </section>
      )}

      {/* Back to Articles */}
      <div className="mt-12 pt-8 border-t border-gray-100 text-center">
        <a
          href="/articles"
          className="text-sm font-semibold text-gray-500 hover:text-black transition-colors"
        >
          ← 記事一覧に戻る
        </a>
      </div>
    </div>
  );
}
