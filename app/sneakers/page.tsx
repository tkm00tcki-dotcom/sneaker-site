import { Suspense } from "react";
import { SneakersContent } from "./SneakersContent";
import { sneakers } from "@/data/sneakers";

export const metadata = {
  title: "スニーカー一覧",
  description: "Nike、Adidas、New Balanceなど人気ブランドのスニーカーを一覧で探せます。",
};

export default function SneakersPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900 uppercase">
          Sneakers
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          全{sneakers.length}モデルを掲載
        </p>
      </div>

      <Suspense fallback={<div className="text-sm text-gray-400">読み込み中...</div>}>
        <SneakersContent />
      </Suspense>
    </div>
  );
}
