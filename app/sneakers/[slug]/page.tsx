import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { getSneakerBySlug, sneakers, getSneakersByIds } from "@/data/sneakers";
import { getArticlesByIds } from "@/data/articles";
import { AffiliateLinkButton } from "@/components/sneakers/AffiliateLinkButton";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { SneakerCard } from "@/components/sneakers/SneakerCard";
import { Badge } from "@/components/ui/Badge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { formatPrice, formatDate } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return sneakers.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sneaker = getSneakerBySlug(slug);
  if (!sneaker) return {};
  return {
    title: sneaker.name,
    description: sneaker.description,
  };
}

export default async function SneakerDetailPage({ params }: Props) {
  const { slug } = await params;
  const sneaker = getSneakerBySlug(slug);

  if (!sneaker) notFound();

  const relatedArticles = getArticlesByIds(sneaker.relatedArticleIds);

  // Other sneakers from same brand (excluding current)
  const sameBrandSneakers = sneakers
    .filter((s) => s.brand === sneaker.brand && s.id !== sneaker.id)
    .slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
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
            <a href="/sneakers" className="hover:text-black transition-colors">
              Sneakers
            </a>
          </li>
          <li aria-hidden>/</li>
          <li className="text-gray-600 truncate max-w-48">{sneaker.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div className="relative aspect-square bg-gray-50 rounded-sm overflow-hidden">
          <Image
            src={sneaker.image}
            alt={sneaker.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {sneaker.isNew && <Badge variant="new">NEW</Badge>}
            {sneaker.isRecommended && (
              <Badge variant="recommended">おすすめ</Badge>
            )}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
            {sneaker.brand}
          </p>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight mb-3">
            {sneaker.name}
          </h1>

          {/* Price & Release */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-2xl font-black text-gray-900">
              {formatPrice(sneaker.price)}
            </span>
            <span className="text-sm text-gray-400">
              発売日: {formatDate(sneaker.releaseDate)}
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {sneaker.tags.map((tag) => (
              <Badge key={tag} variant="tag">
                #{tag}
              </Badge>
            ))}
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 leading-relaxed mb-8">
            {sneaker.description}
          </p>

          {/* Affiliate Links */}
          {sneaker.affiliateLinks.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-3">
                購入する
              </p>
              <div className="flex flex-col gap-2">
                {sneaker.affiliateLinks.map((link, index) => (
                  <AffiliateLinkButton
                    key={link.shopName}
                    link={link}
                    index={index}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">
                ※ 上記リンクはアフィリエイト広告を含む場合があります
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="mt-16 pt-12 border-t border-gray-100">
          <SectionTitle
            title="Related Articles"
            subtitle="関連記事"
            href="/articles"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Same Brand Sneakers */}
      {sameBrandSneakers.length > 0 && (
        <section className="mt-16 pt-12 border-t border-gray-100">
          <SectionTitle
            title={`More from ${sneaker.brand}`}
            subtitle={`${sneaker.brand}の他のモデル`}
            href={`/sneakers?brand=${encodeURIComponent(sneaker.brand)}`}
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {sameBrandSneakers.map((s) => (
              <SneakerCard key={s.id} sneaker={s} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
