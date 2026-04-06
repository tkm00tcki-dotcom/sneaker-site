"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SneakerCard } from "@/components/sneakers/SneakerCard";
import { SneakerFilter } from "@/components/sneakers/SneakerFilter";
import { sneakers, brands } from "@/data/sneakers";

export function SneakersContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState(
    searchParams.get("brand") ?? ""
  );
  const [showRecommendedOnly, setShowRecommendedOnly] = useState(
    searchParams.get("filter") === "recommended"
  );

  useEffect(() => {
    setSelectedBrand(searchParams.get("brand") ?? "");
    setShowRecommendedOnly(searchParams.get("filter") === "recommended");
  }, [searchParams]);

  const filtered = useMemo(() => {
    return sneakers.filter((sneaker) => {
      const matchesBrand =
        selectedBrand === "" || sneaker.brand === selectedBrand;
      const matchesRecommended =
        !showRecommendedOnly || sneaker.isRecommended;
      const matchesSearch =
        searchQuery === "" ||
        sneaker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sneaker.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sneaker.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesBrand && matchesRecommended && matchesSearch;
    });
  }, [selectedBrand, showRecommendedOnly, searchQuery]);

  function handleBrandChange(brand: string) {
    setSelectedBrand(brand);
    const params = new URLSearchParams(searchParams.toString());
    if (brand) {
      params.set("brand", brand);
    } else {
      params.delete("brand");
    }
    router.replace(`/sneakers?${params.toString()}`, { scroll: false });
  }

  function handleRecommendedChange(value: boolean) {
    setShowRecommendedOnly(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("filter", "recommended");
    } else {
      params.delete("filter");
    }
    router.replace(`/sneakers?${params.toString()}`, { scroll: false });
  }

  return (
    <>
      {/* Filter */}
      <div className="mb-8">
        <SneakerFilter
          brands={brands}
          selectedBrand={selectedBrand}
          onBrandChange={handleBrandChange}
          showRecommendedOnly={showRecommendedOnly}
          onRecommendedChange={handleRecommendedChange}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <>
          <p className="text-xs text-gray-400 mb-4">
            {filtered.length}件表示
            {selectedBrand && ` ／ ブランド: ${selectedBrand}`}
            {showRecommendedOnly && " ／ おすすめのみ"}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {filtered.map((sneaker) => (
              <SneakerCard key={sneaker.id} sneaker={sneaker} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <p className="text-4xl mb-4" aria-hidden>
            👟
          </p>
          <p className="text-gray-500 font-semibold">
            条件に合うスニーカーが見つかりませんでした
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedBrand("");
              setShowRecommendedOnly(false);
              router.replace("/sneakers");
            }}
            className="mt-4 text-sm text-gray-400 hover:text-black underline transition-colors"
          >
            フィルターをリセット
          </button>
        </div>
      )}
    </>
  );
}
