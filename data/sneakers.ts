import { Sneaker } from "@/types/sneaker";

export const sneakers: Sneaker[] = [
  {
    id: "1",
    slug: "nike-air-max-90",
    name: "Nike Air Max 90",
    brand: "Nike",
    releaseDate: "2024-03-15",
    price: 17600,
    image: "https://placehold.co/600x600/111111/ffffff?text=Air+Max+90",
    description:
      "1990年の登場以来、スニーカーカルチャーを象徴し続けるAir Max 90。ビジブルエアユニットとボールドなデザインは今もなお色褪せない。クラシックなフォルムとモダンな素材感が融合した一足。",
    isRecommended: true,
    isNew: false,
    tags: ["クラシック", "ランニング", "ストリート"],
    affiliateLinks: [
      {
        shopName: "Nike公式",
        url: "https://www.nike.com/jp/",
        label: "Nike公式で見る",
      },
      {
        shopName: "楽天市場",
        url: "https://www.rakuten.co.jp/",
        label: "楽天市場で探す",
      },
      {
        shopName: "Amazon",
        url: "https://www.amazon.co.jp/",
        label: "Amazonで探す",
      },
    ],
    relatedArticleIds: ["1", "2"],
  },
  {
    id: "2",
    slug: "nike-dunk-low-retro",
    name: "Nike Dunk Low Retro",
    brand: "Nike",
    releaseDate: "2024-05-01",
    price: 13200,
    image: "https://placehold.co/600x600/222222/ffffff?text=Dunk+Low",
    description:
      "80年代にバスケットボールシューズとして誕生し、今やストリートの定番へ。ローカットのシルエットとカラフルなカラーウェイが魅力。幅広いスタイリングに対応できる汎用性の高い一足。",
    isRecommended: true,
    isNew: true,
    tags: ["バスケ", "ストリート", "レトロ"],
    affiliateLinks: [
      {
        shopName: "Nike公式",
        url: "https://www.nike.com/jp/",
        label: "Nike公式で見る",
      },
      {
        shopName: "SNKRS",
        url: "https://www.nike.com/jp/launch/",
        label: "SNKRSで確認",
      },
      {
        shopName: "楽天市場",
        url: "https://www.rakuten.co.jp/",
        label: "楽天市場で探す",
      },
    ],
    relatedArticleIds: ["3"],
  },
  {
    id: "3",
    slug: "adidas-stan-smith",
    name: "Adidas Stan Smith",
    brand: "Adidas",
    releaseDate: "2024-02-10",
    price: 14300,
    image: "https://placehold.co/600x600/f5f5f5/333333?text=Stan+Smith",
    description:
      "テニスコートから生まれた永遠のクラシック。クリーンなレザーアッパーとシンプルな3ストライプが特徴。どんなコーデにも合わせやすく、世代を超えて愛されるアイコニックなスニーカー。",
    isRecommended: false,
    isNew: false,
    tags: ["テニス", "クラシック", "ホワイト"],
    affiliateLinks: [
      {
        shopName: "Adidas公式",
        url: "https://www.adidas.co.jp/",
        label: "Adidas公式で見る",
      },
      {
        shopName: "楽天市場",
        url: "https://www.rakuten.co.jp/",
        label: "楽天市場で探す",
      },
      {
        shopName: "Amazon",
        url: "https://www.amazon.co.jp/",
        label: "Amazonで探す",
      },
    ],
    relatedArticleIds: ["2"],
  },
  {
    id: "4",
    slug: "adidas-ultraboost-24",
    name: "Adidas Ultraboost 24",
    brand: "Adidas",
    releaseDate: "2024-06-20",
    price: 25300,
    image: "https://placehold.co/600x600/333333/ffffff?text=Ultraboost+24",
    description:
      "BOOSTフォームが生み出す圧倒的なエネルギーリターン。ランニングパフォーマンスを追求しつつも、デイリーユースにも対応するスタイリッシュなデザイン。長時間の着用でも疲れにくい機能性が魅力。",
    isRecommended: true,
    isNew: true,
    tags: ["ランニング", "ハイテク", "快適性"],
    affiliateLinks: [
      {
        shopName: "Adidas公式",
        url: "https://www.adidas.co.jp/",
        label: "Adidas公式で見る",
      },
      {
        shopName: "楽天市場",
        url: "https://www.rakuten.co.jp/",
        label: "楽天市場で探す",
      },
      {
        shopName: "Amazon",
        url: "https://www.amazon.co.jp/",
        label: "Amazonで探す",
      },
    ],
    relatedArticleIds: ["4"],
  },
  {
    id: "5",
    slug: "new-balance-574",
    name: "New Balance 574",
    brand: "New Balance",
    releaseDate: "2024-01-20",
    price: 11000,
    image: "https://placehold.co/600x600/444444/ffffff?text=NB+574",
    description:
      "1988年に誕生したニューバランスを代表するライフスタイルシューズ。EVAミッドソールによる快適なクッショニングと、ENCAP技術による安定性が魅力。カジュアルからスポーツまで対応する万能モデル。",
    isRecommended: false,
    isNew: false,
    tags: ["ライフスタイル", "クラシック", "快適性"],
    affiliateLinks: [
      {
        shopName: "New Balance公式",
        url: "https://www.newbalance.co.jp/",
        label: "NB公式で見る",
      },
      {
        shopName: "楽天市場",
        url: "https://www.rakuten.co.jp/",
        label: "楽天市場で探す",
      },
      {
        shopName: "Amazon",
        url: "https://www.amazon.co.jp/",
        label: "Amazonで探す",
      },
    ],
    relatedArticleIds: ["5"],
  },
  {
    id: "6",
    slug: "new-balance-990v6",
    name: "New Balance 990v6",
    brand: "New Balance",
    releaseDate: "2024-04-12",
    price: 35200,
    image: "https://placehold.co/600x600/555555/ffffff?text=NB+990v6",
    description:
      "Made in USAの誇りを持つニューバランスのフラッグシップモデル。上質なスエードとメッシュを組み合わせたアッパーと、精密なENCAPクッショニングシステムが特徴。プレミアムなクオリティを求める人へ。",
    isRecommended: true,
    isNew: true,
    tags: ["MadeInUSA", "プレミアム", "グレー"],
    affiliateLinks: [
      {
        shopName: "New Balance公式",
        url: "https://www.newbalance.co.jp/",
        label: "NB公式で見る",
      },
      {
        shopName: "楽天市場",
        url: "https://www.rakuten.co.jp/",
        label: "楽天市場で探す",
      },
      {
        shopName: "ATMOS",
        url: "https://www.atmos-tokyo.com/",
        label: "atmosで見る",
      },
    ],
    relatedArticleIds: ["5"],
  },
  {
    id: "7",
    slug: "nike-air-force-1-low",
    name: "Nike Air Force 1 Low",
    brand: "Nike",
    releaseDate: "2024-01-05",
    price: 12100,
    image: "https://placehold.co/600x600/eeeeee/111111?text=Air+Force+1",
    description:
      "1982年のバスケットボールシューズとして誕生し、今やストリートの永遠のアイコン。純白のレザーアッパーとビジブルエアユニットのシンプルな組み合わせが、コーデを引き立てる。",
    isRecommended: false,
    isNew: false,
    tags: ["クラシック", "ホワイト", "バスケ"],
    affiliateLinks: [
      {
        shopName: "Nike公式",
        url: "https://www.nike.com/jp/",
        label: "Nike公式で見る",
      },
      {
        shopName: "楽天市場",
        url: "https://www.rakuten.co.jp/",
        label: "楽天市場で探す",
      },
      {
        shopName: "Amazon",
        url: "https://www.amazon.co.jp/",
        label: "Amazonで探す",
      },
    ],
    relatedArticleIds: ["1", "3"],
  },
  {
    id: "8",
    slug: "adidas-gazelle",
    name: "Adidas Gazelle",
    brand: "Adidas",
    releaseDate: "2024-03-01",
    price: 13200,
    image: "https://placehold.co/600x600/1a1a2e/ffffff?text=Gazelle",
    description:
      "1960年代に誕生したスポーツシューズが、ストリートカルチャーと融合した名作。スエードアッパーとゴールドのロゴが醸し出すクラシックな雰囲気。ヴィンテージな魅力とモダンな感性が共存する一足。",
    isRecommended: true,
    isNew: false,
    tags: ["ヴィンテージ", "スエード", "ストリート"],
    affiliateLinks: [
      {
        shopName: "Adidas公式",
        url: "https://www.adidas.co.jp/",
        label: "Adidas公式で見る",
      },
      {
        shopName: "楽天市場",
        url: "https://www.rakuten.co.jp/",
        label: "楽天市場で探す",
      },
      {
        shopName: "Amazon",
        url: "https://www.amazon.co.jp/",
        label: "Amazonで探す",
      },
    ],
    relatedArticleIds: ["2"],
  },
  {
    id: "9",
    slug: "nike-air-jordan-1-retro-high-og",
    name: "Nike Air Jordan 1 Retro High OG",
    brand: "Nike",
    releaseDate: "2024-06-01",
    price: 19800,
    image: "https://placehold.co/600x600/c41e3a/ffffff?text=Jordan+1",
    description:
      "マイケル・ジョーダンとともに1985年に誕生した伝説のバスケットボールシューズ。ハイカットのシルエットとウイングロゴがアイコニック。スニーカーカルチャーの頂点に立ち続ける不朽の名作。",
    isRecommended: true,
    isNew: true,
    tags: ["バスケ", "ハイカット", "レジェンド"],
    affiliateLinks: [
      {
        shopName: "Nike公式",
        url: "https://www.nike.com/jp/",
        label: "Nike公式で見る",
      },
      {
        shopName: "SNKRS",
        url: "https://www.nike.com/jp/launch/",
        label: "SNKRSで確認",
      },
      {
        shopName: "楽天市場",
        url: "https://www.rakuten.co.jp/",
        label: "楽天市場で探す",
      },
      {
        shopName: "StockX",
        url: "https://stockx.com/",
        label: "StockXで相場を見る",
      },
    ],
    relatedArticleIds: ["3", "6"],
  },
  {
    id: "10",
    slug: "asics-gel-lyte-iii",
    name: "ASICS Gel-Lyte III",
    brand: "ASICS",
    releaseDate: "2024-02-28",
    price: 16500,
    image: "https://placehold.co/600x600/2d5a27/ffffff?text=Gel-Lyte+III",
    description:
      "1990年に登場したアシックスの傑作。スプリットタングという独特のデザインとGELクッショニングが特徴。日本が誇るスポーツテクノロジーとストリートの美学が融合した、コレクター垂涎の一足。",
    isRecommended: false,
    isNew: false,
    tags: ["日本製", "テクニカル", "コレクター"],
    affiliateLinks: [
      {
        shopName: "ASICS公式",
        url: "https://www.asics.com/jp/",
        label: "ASICS公式で見る",
      },
      {
        shopName: "楽天市場",
        url: "https://www.rakuten.co.jp/",
        label: "楽天市場で探す",
      },
      {
        shopName: "Amazon",
        url: "https://www.amazon.co.jp/",
        label: "Amazonで探す",
      },
    ],
    relatedArticleIds: ["4"],
  },
];

export const brands = [...new Set(sneakers.map((s) => s.brand))].sort();

export function getSneakerBySlug(slug: string): Sneaker | undefined {
  return sneakers.find((s) => s.slug === slug);
}

export function getRecommendedSneakers(): Sneaker[] {
  return sneakers.filter((s) => s.isRecommended);
}

export function getNewSneakers(): Sneaker[] {
  return sneakers.filter((s) => s.isNew);
}

export function getSneakersByBrand(brand: string): Sneaker[] {
  return sneakers.filter((s) => s.brand === brand);
}

export function getSneakersByIds(ids: string[]): Sneaker[] {
  return sneakers.filter((s) => ids.includes(s.id));
}
