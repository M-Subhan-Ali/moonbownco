import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "sale",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "sale" | "muted" | "gold";
}) {
  const tones = {
    sale: "bg-sale text-white",
    muted: "bg-black/70 text-white",
    gold: "bg-secondary text-white",
  };
  return (
    <span
      className={cn(
        "inline-block px-2 py-1 text-[10px] font-semibold uppercase tracking-wider",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
