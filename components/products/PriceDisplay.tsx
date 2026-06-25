import { cn, formatPrice } from "@/lib/utils";

export function PriceDisplay({
  price,
  compareAt,
  className,
}: {
  price: number;
  compareAt?: number | null;
  className?: string;
}) {
  const onSale = compareAt != null && compareAt > price;
  return (
    <span
      className={cn(
        "flex flex-wrap items-baseline gap-x-2 gap-y-0.5",
        className
      )}
    >
      <span className="font-medium whitespace-nowrap text-secondary">
        {formatPrice(price)}
      </span>
      {onSale && (
        <span className="text-muted line-through whitespace-nowrap text-[0.85em]">
          {formatPrice(compareAt!)}
        </span>
      )}
    </span>
  );
}
