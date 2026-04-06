import { cn } from "@/lib/utils";

type BadgeVariant = "new" | "recommended" | "category" | "tag";

type BadgeProps = {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
};

const variantStyles: Record<BadgeVariant, string> = {
  new: "bg-yellow-400 text-black",
  recommended: "bg-black text-white",
  category: "bg-gray-100 text-gray-700",
  tag: "bg-gray-100 text-gray-600 hover:bg-gray-200",
};

export function Badge({ variant = "tag", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-bold px-2 py-0.5 rounded-sm tracking-wide",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
