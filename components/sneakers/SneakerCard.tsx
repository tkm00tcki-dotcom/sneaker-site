import Image from "next/image";
import Link from "next/link";
import { Sneaker } from "@/types/sneaker";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";

type SneakerCardProps = {
  sneaker: Sneaker;
};

export function SneakerCard({ sneaker }: SneakerCardProps) {
  return (
    <Link
      href={`/sneakers/${sneaker.slug}`}
      className="group block bg-white border border-gray-200 rounded-sm overflow-hidden hover:border-gray-400 transition-colors"
    >
      {/* Image */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <Image
          src={sneaker.image}
          alt={sneaker.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {sneaker.isNew && <Badge variant="new">NEW</Badge>}
          {sneaker.isRecommended && (
            <Badge variant="recommended">おすすめ</Badge>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
          {sneaker.brand}
        </p>
        <h3 className="text-sm font-bold text-gray-900 mt-0.5 line-clamp-2 leading-snug">
          {sneaker.name}
        </h3>
        <p className="text-sm font-bold text-gray-900 mt-2">
          {formatPrice(sneaker.price)}
        </p>
        {/* Tags */}
        <div className="flex flex-wrap gap-1 mt-2">
          {sneaker.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="tag">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Link>
  );
}
