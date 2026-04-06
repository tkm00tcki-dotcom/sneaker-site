import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "SNKRBASEについて。スニーカー好きのためのメディアサイトの紹介とコンセプトをご説明します。",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      {/* Hero */}
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
          About
        </p>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900 mb-4">
          SNKRBASE とは
        </h1>
        <p className="text-base text-gray-600 leading-relaxed">
          SNKRBASEは、スニーカーを愛するすべての人のために作られたメディアサイトです。
          最新モデルの情報から、購入ガイド、スタイリング術まで、スニーカーにまつわるあらゆる情報を発信しています。
        </p>
      </div>

      {/* Mission */}
      <section className="mb-12 pb-12 border-b border-gray-100">
        <h2 className="text-lg font-black uppercase tracking-tight text-gray-900 mb-4">
          Mission
        </h2>
        <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
          <p>
            スニーカーは単なる靴ではなく、文化であり、自己表現のひとつです。
            SNKRBASEは、スニーカーカルチャーの面白さをより多くの人に伝えることを使命としています。
          </p>
          <p>
            「どのスニーカーを買えばいいかわからない」という人も、「コレクションをさらに深めたい」というコアファンも、
            SNKRBASEで必要な情報が見つかるよう、丁寧にコンテンツを作っています。
          </p>
        </div>
      </section>

      {/* What We Offer */}
      <section className="mb-12 pb-12 border-b border-gray-100">
        <h2 className="text-lg font-black uppercase tracking-tight text-gray-900 mb-6">
          What We Offer
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "スニーカー情報",
              description:
                "Nike、Adidas、New Balanceなど人気ブランドの最新モデルから定番まで幅広く掲載。",
            },
            {
              title: "購入ガイド",
              description:
                "公式サイト、楽天市場、Amazonなど、複数のショップへのリンクをまとめて掲載。",
            },
            {
              title: "読み物コンテンツ",
              description:
                "スニーカーの歴史、お手入れ方法、スタイリング術など、読んで役立つ記事を執筆。",
            },
            {
              title: "おすすめキュレーション",
              description:
                "編集部が厳選したおすすめモデルを「おすすめ」バッジで分かりやすく表示。",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-5 border border-gray-200 rounded-sm"
            >
              <h3 className="text-sm font-black text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="mb-12 pb-12 border-b border-gray-100">
        <h2 className="text-lg font-black uppercase tracking-tight text-gray-900 mb-4">
          Disclaimer
        </h2>
        <div className="text-sm text-gray-500 leading-relaxed space-y-3 bg-gray-50 p-5 rounded-sm">
          <p>
            本サイトに掲載している購入リンクの一部には、アフィリエイト広告（成果報酬型広告）が含まれています。
            リンク経由でご購入いただいた場合、当サイトに報酬が発生することがあります。
          </p>
          <p>
            掲載している商品情報・価格は記事執筆時点のものです。最新の情報は各ショップにてご確認ください。
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <h2 className="text-lg font-black text-gray-900 mb-3">
          さっそく探してみる
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          スニーカー一覧から、あなたの次の一足を見つけよう。
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <LinkButton href="/sneakers" size="lg">
            スニーカーを探す
          </LinkButton>
          <LinkButton href="/articles" size="lg" variant="secondary">
            記事を読む
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
