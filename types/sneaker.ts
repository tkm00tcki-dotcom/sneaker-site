export type AffiliateLink = {
  shopName: string;
  url: string;
  label: string;
};

export type Sneaker = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  releaseDate: string;
  price: number;
  image: string;
  description: string;
  isRecommended: boolean;
  isNew: boolean;
  tags: string[];
  affiliateLinks: AffiliateLink[];
  relatedArticleIds: string[];
};
