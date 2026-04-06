"use client";

import { cn } from "@/lib/utils";

type SneakerFilterProps = {
  brands: string[];
  selectedBrand: string;
  onBrandChange: (brand: string) => void;
  showRecommendedOnly: boolean;
  onRecommendedChange: (value: boolean) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
};

export function SneakerFilter({
  brands,
  selectedBrand,
  onBrandChange,
  showRecommendedOnly,
  onRecommendedChange,
  searchQuery,
  onSearchChange,
}: SneakerFilterProps) {
  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <input
          type="search"
          placeholder="スニーカーを検索..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-gray-400 bg-white"
          aria-label="スニーカー検索"
        />
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      {/* Recommended Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => onRecommendedChange(false)}
          className={cn(
            "flex-1 py-2 text-sm font-semibold rounded-sm border transition-colors",
            !showRecommendedOnly
              ? "bg-black text-white border-black"
              : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
          )}
        >
          すべて
        </button>
        <button
          onClick={() => onRecommendedChange(true)}
          className={cn(
            "flex-1 py-2 text-sm font-semibold rounded-sm border transition-colors",
            showRecommendedOnly
              ? "bg-black text-white border-black"
              : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
          )}
        >
          おすすめのみ
        </button>
      </div>

      {/* Brand Filter */}
      <div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
          ブランド
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onBrandChange("")}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-sm border transition-colors",
              selectedBrand === ""
                ? "bg-black text-white border-black"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
            )}
          >
            すべて
          </button>
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => onBrandChange(brand)}
              className={cn(
                "px-3 py-1.5 text-xs font-semibold rounded-sm border transition-colors",
                selectedBrand === brand
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
              )}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
