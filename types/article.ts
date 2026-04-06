export type ArticleCategory =
  | "レビュー"
  | "まとめ"
  | "ハウツー"
  | "ニュース"
  | "コラム";

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  thumbnail: string;
  publishedAt: string;
  isRecommended: boolean;
  relatedSneakerIds: string[];
  category: ArticleCategory;
};
