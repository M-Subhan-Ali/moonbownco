import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  value,
  size = 16,
  className,
}: {
  value: number;
  size?: number;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex", className)} aria-label={`${value} stars`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = value >= i - 0.25;
        return (
          <Star
            key={i}
            size={size}
            className={filled ? "text-accent" : "text-border"}
            fill={filled ? "currentColor" : "none"}
            strokeWidth={1.5}
          />
        );
      })}
    </span>
  );
}
