import Link from "next/link";
import { SneakerCard } from "@/components/sneakers/SneakerCard";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { LinkButton } from "@/components/ui/Button";
import {
  sneakers,
  getNewSneakers,
  getRecommendedSneakers,
  brands,
} from "@/data/sneakers";
import { getLatestArticles, getRecommendedArticles } from "@/data/articles";

export default function HomePage() {
  const newSneakers = getNewSneakers().slice(0, 4);
  const recommendedSneakers = getRecommendedSneakers().slice(0, 4);
  const latestArticles = getLatestArticles(3);
  const recommendedArticles = getRecommendedArticles().slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-black text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
            Sneaker Media
          </p>
          <h1 className="text-4xl sm:text-6xl font-black leading-none tracking-tight mb-6">
            YOUR NEXT
            <br />
            <span className="text-gray-400">SNEAKER</span>
            <br />
            STARTS HERE.
          </h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed mb-8">
            最新のスニーカー情報、おすすめモデル、購入ガイドをまとめて発信するスニーカーメディア。
            あなたの次の一足を見つけよう。
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/sneakers" size="lg">
              スニーカーを探す
            </LinkButton>
            <LinkButton
              href="/articles"
              variant="outline"
              size="lg"
              className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              記事を読む
            </LinkButton>
          </div>
        </div>
      </section>

      {/* New Sneakers */}
      {newSneakers.length > 0 && (
        <section className="py-12 sm:py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionTitle
              title="New Arrivals"
              subtitle="新着スニーカー"
              href="/sneakers"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {newSneakers.map((sneaker) => (
                <SneakerCard key={sneaker.id} sneaker={sneaker} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recommended Sneakers */}
      {recommendedSneakers.length > 0 && (
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionTitle
              title="Recommended"
              subtitle="おすすめスニーカー"
              href="/sneakers?filter=recommended"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {recommendedSneakers.map((sneaker) => (
                <SneakerCard key={sneaker.id} sneaker={sneaker} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Brand Navigation */}
      <section className="py-12 sm:py-16 bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <h2 className="text-xl font-black tracking-tight text-white uppercase">
              Browse by Brand
            </h2>
            <p className="text-sm text-gray-500 mt-1">ブランドから探す</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {brands.map((brand) => (
              <Link
                key={brand}
                href={`/sneakers?brand=${encodeURIComponent(brand)}`}
                className="px-5 py-2.5 border border-gray-700 text-gray-300 text-sm font-semibold rounded-sm hover:bg-white hover:text-black hover:border-white transition-colors"
              >
                {brand}
              </Link>
            ))}
            <Link
              href="/sneakers"
              className="px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-sm hover:bg-gray-100 transition-colors"
            >
              すべて見る →
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-10 pt-10 border-t border-gray-800">
            <div>
              <p className="text-2xl font-black text-white">{sneakers.length}</p>
              <p className="text-xs text-gray-500 mt-0.5">掲載スニーカー</p>
            </div>
            <div>
              <p className="text-2xl font-black text-white">{brands.length}</p>
              <p className="text-xs text-gray-500 mt-0.5">ブランド</p>
            </div>
            <div>
              <p className="text-2xl font-black text-white">
                {getRecommendedSneakers().length}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">おすすめモデル</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      {latestArticles.length > 0 && (
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionTitle
              title="Latest Articles"
              subtitle="新着記事"
              href="/articles"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {latestArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recommended Articles */}
      {recommendedArticles.length > 0 && (
        <section className="py-12 sm:py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionTitle
              title="Featured Articles"
              subtitle="おすすめ記事"
              href="/articles"
            />
            <div className="flex flex-col gap-3">
              {recommendedArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  layout="horizontal"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-14 sm:py-20 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
            まだ迷ってる？
          </h2>
          <p className="text-gray-500 text-sm mb-8 max-w-sm mx-auto">
            全モデルの一覧から絞り込んで、あなたにぴったりの一足を見つけよう。
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <LinkButton href="/sneakers" size="lg">
              スニーカー一覧を見る
            </LinkButton>
            <LinkButton href="/articles" size="lg" variant="secondary">
              記事を読む
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
