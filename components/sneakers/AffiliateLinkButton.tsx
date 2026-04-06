import { AffiliateLink } from "@/types/sneaker";

type AffiliateLinkButtonProps = {
  link: AffiliateLink;
  index: number;
};

const shopStyles: Record<string, string> = {
  "Nike公式": "bg-black text-white hover:bg-gray-800",
  SNKRS: "bg-black text-white hover:bg-gray-800",
  "Adidas公式": "bg-black text-white hover:bg-gray-800",
  "New Balance公式": "bg-black text-white hover:bg-gray-800",
  "ASICS公式": "bg-black text-white hover:bg-gray-800",
  楽天市場: "bg-red-600 text-white hover:bg-red-700",
  Amazon: "bg-yellow-400 text-black hover:bg-yellow-500",
  StockX: "bg-green-700 text-white hover:bg-green-800",
  ATMOS: "bg-gray-800 text-white hover:bg-gray-900",
};

function getShopStyle(shopName: string, index: number): string {
  if (shopStyles[shopName]) return shopStyles[shopName];
  const fallbacks = [
    "bg-gray-800 text-white hover:bg-gray-900",
    "bg-gray-600 text-white hover:bg-gray-700",
    "bg-gray-500 text-white hover:bg-gray-600",
  ];
  return fallbacks[index % fallbacks.length];
}

export function AffiliateLinkButton({ link, index }: AffiliateLinkButtonProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className={`
        flex items-center justify-between w-full px-4 py-3 rounded-sm font-semibold text-sm
        transition-colors
        ${getShopStyle(link.shopName, index)}
      `}
    >
      <span>{link.label}</span>
      <svg
        className="w-4 h-4 flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
        />
      </svg>
    </a>
  );
}
