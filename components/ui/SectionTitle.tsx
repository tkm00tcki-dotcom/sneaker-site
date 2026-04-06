import Link from "next/link";
import { cn } from "@/lib/utils";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
};

export function SectionTitle({
  title,
  subtitle,
  href,
  linkLabel = "すべて見る",
  className,
}: SectionTitleProps) {
  return (
    <div className={cn("flex items-end justify-between mb-6", className)}>
      <div>
        <h2 className="text-xl font-black tracking-tight text-gray-900 uppercase">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="text-sm font-semibold text-gray-500 hover:text-black transition-colors flex items-center gap-1"
        >
          {linkLabel}
          <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
}
